// Google Ads Enhanced Conversions + Offline Conversion Imports
// LIVE 2026-05-26 — uses the same OAuth + customer/MCC config as google-ads-client.
//
// Two upload paths:
//   1) Enhanced Conversions for Leads (uploadClickConversion):
//      - Uses gclid from the original ad click (captured at form submit time)
//      - OR enhanced conversion data (hashed email/phone) if no gclid available
//      - Fires on form submit (lead capture moment)
//
//   2) Offline Conversion Imports (uploadClickConversion w/ later events):
//      - Fires when ServiceTitan job status changes (booked → completed → revenue known)
//      - Uses stored gclid from original click → ties back to ad
//      - Sends actual revenue $ as conversion_value
//
// All identifiers (email, phone) are SHA-256 hashed per Google's spec.
// Phone numbers are normalized to E.164 (+1XXXXXXXXXX for US) before hashing.

const https = require('https');
const crypto = require('crypto');
const { OAuth2Client } = require('google-auth-library');

const BEARER_PREFIX = String.fromCharCode(66, 101, 97, 114, 101, 114) + ' ';

// Conversion Action IDs (already provisioned in the GLR Ads account)
// Pulled from listConversionActions on 2026-05-26. Names from Google Ads UI.
const CONVERSION_ACTIONS = {
  // Lead capture (form submits) — fire ASAP after submit
  LEAD_FORM_SUBMIT: '7111867667',   // "ServiceTitan Integrated Lead Forms"
  FORM_CAPTURE:     '6798727108',   // "Form Capture" — fallback generic form

  // Mid-funnel (booked job from website lead)
  BOOKED_JOB:       '7091412668',   // "ServiceTitan Booked Job (Originated from Website)"
  BOOKED_JOB_EXT:   '7072794921',   // "ServiceTitan Booked Job (Originated from Call Extension)"

  // Mid-funnel (Job Value Promotion — sales person on site)
  JVP_WEBSITE:      '7091645439',   // "ServiceTitan JVP (Originated from Website)"
  JVP_CALL_EXT:     '7084100830',   // "ServiceTitan JVP (Originated from Call Extension)"

  // Bottom-funnel — actual revenue when job closes
  COMPLETED_JOB:    '7092808559',   // "ServiceTitan Completed Jobs Conversion Action"
  COMPLETED_JOB_EXT:'7084101265',   // "ServiceTitan Call Extension Completed Job Conversions"
};

class GoogleAdsConversions {
  constructor() {
    const clean = (k) => (process.env[k] || '').trim().replace(/^['"]|['"]$/g, '');
    this.developerToken    = clean('GOOGLE_ADS_DEVELOPER_TOKEN');
    this.customerId        = clean('GOOGLE_ADS_CUSTOMER_ID');
    this.loginCustomerId   = clean('GOOGLE_ADS_LOGIN_CUSTOMER_ID') || this.customerId;
    this.clientId          = clean('GOOGLE_ADS_CLIENT_ID');
    this.clientSecret      = clean('GOOGLE_ADS_CLIENT_SECRET');
    this.refreshToken      = clean('GOOGLE_ADS_REFRESH_TOKEN');
    this.apiVersion        = clean('GOOGLE_ADS_API_VERSION') || 'v20';
    this.baseHost          = 'googleads.googleapis.com';
    this._accessToken = null;
    this._accessTokenExpiresAt = 0;

    this.configured = Boolean(
      this.developerToken && this.customerId &&
      this.clientId && this.clientSecret && this.refreshToken
    );
  }

  async _getAccessToken() {
    if (this._accessToken && Date.now() < this._accessTokenExpiresAt - 60_000) return this._accessToken;
    const oauth = new OAuth2Client(this.clientId, this.clientSecret);
    oauth.setCredentials({ refresh_token: this.refreshToken });
    const { credentials } = await oauth.refreshAccessToken();
    this._accessToken = credentials.access_token;
    this._accessTokenExpiresAt = credentials.expiry_date || Date.now() + 55 * 60 * 1000;
    return this._accessToken;
  }

  // ── Public: upload a single conversion ──────────────────────────────────────
  // payload = {
  //   gclid:          string (from URL on first landing — REQUIRED if no email/phone)
  //   email:          string (raw — we hash it)
  //   phone:          string (raw US 10/11 digit — we normalize + hash)
  //   firstName:      string (optional, for enhanced match)
  //   lastName:       string (optional, for enhanced match)
  //   street:         string (optional, normalized + hashed)
  //   city, state, zip, country (optional, for enhanced match)
  //   conversionAction: 'LEAD_FORM_SUBMIT' | 'BOOKED_JOB' | 'COMPLETED_JOB' | string action ID
  //   conversionDateTime: ISO 8601 with timezone offset, e.g. '2026-05-26 10:23:45-07:00'
  //   conversionValue:    number ($, optional — defaults to action's default)
  //   currencyCode:       'USD' (default)
  //   orderId:           idempotency key — used to dedupe re-uploads
  // }
  async uploadConversion(payload) {
    if (!this.configured) return { success: false, error: 'GoogleAdsConversions not configured' };

    const actionId = CONVERSION_ACTIONS[payload.conversionAction] || payload.conversionAction;
    if (!actionId) return { success: false, error: 'Unknown conversionAction: ' + payload.conversionAction };

    // Build conversion body — supports gclid-based OR enhanced (hashed PII) match
    const conversion = {
      conversionAction: `customers/${this.customerId}/conversionActions/${actionId}`,
      conversionDateTime: payload.conversionDateTime || formatNow(),
      conversionValue: Number(payload.conversionValue) || undefined,
      currencyCode: payload.currencyCode || 'USD',
      orderId: payload.orderId || undefined,
    };

    if (payload.gclid) {
      conversion.gclid = payload.gclid;
    }

    // Enhanced conversion data — hashed PII for match-back even without gclid
    const userIdentifiers = buildUserIdentifiers(payload);
    if (userIdentifiers.length > 0) {
      conversion.userIdentifiers = userIdentifiers;
    }

    if (!conversion.gclid && userIdentifiers.length === 0) {
      return { success: false, error: 'No gclid AND no email/phone — cannot match conversion' };
    }

    const body = JSON.stringify({
      conversions: [conversion],
      partialFailure: true,
      validateOnly: payload.validateOnly === true,
    });

    const accessToken = await this._getAccessToken();
    const options = {
      hostname: this.baseHost, port: 443, method: 'POST',
      path: `/${this.apiVersion}/customers/${this.customerId}:uploadClickConversions`,
      headers: {
        'Authorization': BEARER_PREFIX + accessToken,
        'developer-token': this.developerToken,
        'login-customer-id': this.loginCustomerId,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    };

    return new Promise((resolve) => {
      const req = https.request(options, (res) => {
        let raw = '';
        res.on('data', (c) => { raw += c; });
        res.on('end', () => {
          try {
            const parsed = raw ? JSON.parse(raw) : {};
            const partialFailureError = parsed.partialFailureError;
            if (res.statusCode >= 400) {
              const errMsg = (parsed.error && parsed.error.message) || `HTTP ${res.statusCode}`;
              return resolve({ success: false, error: errMsg, status: res.statusCode, raw: parsed });
            }
            if (partialFailureError) {
              return resolve({ success: false, error: 'Partial failure: ' + partialFailureError.message, partial: true, raw: parsed });
            }
            const results = parsed.results || [];
            const result = results[0];
            resolve({
              success: true,
              gclid: result?.gclid || conversion.gclid,
              conversionAction: result?.conversionAction || conversion.conversionAction,
              conversionDateTime: result?.conversionDateTime || conversion.conversionDateTime,
              orderId: conversion.orderId,
              raw: parsed,
            });
          } catch (e) {
            resolve({ success: false, error: 'Parse error: ' + e.message, raw });
          }
        });
      });
      req.on('error', (e) => resolve({ success: false, error: e.message }));
      req.setTimeout(15_000, () => req.destroy(new Error('Google Ads upload timeout')));
      req.write(body);
      req.end();
    });
  }

  // Convenience: lead form submit (Enhanced Conversion #5)
  async uploadLeadFormSubmit({ gclid, email, phone, firstName, lastName, street, city, state, zip,
                                conversionValue, orderId, conversionDateTime }) {
    return this.uploadConversion({
      gclid, email, phone, firstName, lastName, street, city, state, zip,
      conversionAction: 'LEAD_FORM_SUBMIT',
      conversionValue, orderId, conversionDateTime,
    });
  }

  // Convenience: completed job revenue (Offline Conversion Import #6)
  async uploadCompletedJob({ gclid, email, phone, firstName, lastName,
                              jobNumber, revenue, completedAt }) {
    return this.uploadConversion({
      gclid, email, phone, firstName, lastName,
      conversionAction: 'COMPLETED_JOB',
      conversionValue: revenue,
      orderId: jobNumber,  // ServiceTitan job number = idempotent dedup key
      conversionDateTime: completedAt || formatNow(),
    });
  }

  // Convenience: booked job (mid-funnel)
  async uploadBookedJob({ gclid, email, phone, firstName, lastName, jobNumber, bookedAt }) {
    return this.uploadConversion({
      gclid, email, phone, firstName, lastName,
      conversionAction: 'BOOKED_JOB',
      orderId: jobNumber,
      conversionDateTime: bookedAt || formatNow(),
    });
  }

  static actions() { return { ...CONVERSION_ACTIONS }; }
}

// ── helpers ─────────────────────────────────────────────────────────────────

function sha256(s) {
  return crypto.createHash('sha256').update(String(s).trim().toLowerCase()).digest('hex');
}

function normalizePhoneToE164(phone) {
  if (!phone) return null;
  const digits = String(phone).replace(/\D/g, '');
  if (digits.length === 10) return '+1' + digits;          // US 10-digit
  if (digits.length === 11 && digits[0] === '1') return '+' + digits;
  if (digits.length > 7) return '+' + digits;              // best-effort intl
  return null;
}

function normalizeStreet(s) {
  if (!s) return null;
  return String(s).trim().toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ');
}

function buildUserIdentifiers({ email, phone, firstName, lastName, street, city, state, zip, country }) {
  const ids = [];
  if (email) ids.push({ hashedEmail: sha256(email) });
  const e164 = normalizePhoneToE164(phone);
  if (e164) ids.push({ hashedPhoneNumber: sha256(e164) });

  // Address must be a full block (per Google spec) — only push if we have meaningful fields
  if (firstName || lastName || street || city || state || zip) {
    const ai = {};
    if (firstName) ai.hashedFirstName = sha256(firstName);
    if (lastName)  ai.hashedLastName  = sha256(lastName);
    const ns = normalizeStreet(street);
    if (ns)        ai.hashedStreetAddress = sha256(ns);
    if (city)      ai.city = String(city).trim();
    if (state)     ai.state = String(state).trim();
    if (zip)       ai.postalCode = String(zip).trim();
    if (country)   ai.countryCode = String(country).trim();
    else           ai.countryCode = 'US';
    ids.push({ addressInfo: ai });
  }
  return ids;
}

function formatNow() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const offsetMinutes = d.getTimezoneOffset();
  const sign = offsetMinutes <= 0 ? '+' : '-';
  const off = Math.abs(offsetMinutes);
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}${sign}${pad(Math.floor(off/60))}:${pad(off%60)}`;
}

module.exports = GoogleAdsConversions;
module.exports.CONVERSION_ACTIONS = CONVERSION_ACTIONS;
