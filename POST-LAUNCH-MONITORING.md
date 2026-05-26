# BRIDGE V3 — POST-LAUNCH MONITORING & METRICS DASHBOARD
**Period:** First 48 hours & first week  
**Owner:** David + Team  
**Update Frequency:** Every 6 hours (first 48h), then daily  

---

## 🎯 LAUNCH DAY CHECKLIST (T+0 to T+24h)

### Hour 0–1 (Immediate Verification)
- [ ] GitHub repo created
- [ ] Railway deployment successful (HTTP 200 in logs)
- [ ] Domain accessible (< 5 sec load)
- [ ] Environment variables confirmed set in Railway dashboard
- [ ] hCaptcha widget loads on homepage
- [ ] Form responds to input (can click through all 5 steps)
- [ ] API endpoints respond (< 100ms)
  - [ ] GET /api/reviews → 8 testimonials
  - [ ] GET /api/team → 5 members
- [ ] No errors in Railway logs

### Hour 1–6 (Extended Testing)
- [ ] Form submission test (fill all fields, submit)
- [ ] Check notification received (webhook or email)
- [ ] Mobile responsive test (iPhone + Android)
- [ ] Gallery carousel works (previous/next buttons)
- [ ] FAQ accordion expands/collapses
- [ ] Team photos load
- [ ] Hero imagery loads
- [ ] Review section displays all 8 testimonials

### Hour 6–24 (Traffic Monitoring)
- [ ] Monitor error rate (should be < 1%)
- [ ] Track form submissions (count)
- [ ] Watch response times (should be < 3 sec)
- [ ] Check error logs for patterns
- [ ] hCaptcha rejection rate (should be < 5%)
- [ ] No cascading failures

---

## 📊 KEY METRICS TO TRACK

### CRITICAL METRICS (Monitor Every 6 Hours)

#### 1. **Form Completion Rate (Funnel)**
```
Metric: % of users who complete each step

Target:
  Step 1 (address): 100%
  Step 2 (property): 95%
  Step 3 (photos): 70%
  Step 4 (timeline): 90%
  Step 5 (contact): 85%
  Final submission: 75%+

How to measure:
  - Count form submissions by step (add logging)
  - Calculate: (users_at_step_N / users_at_step_1) × 100
  
RED FLAG:
  - Drop > 30% at any single step
  - Final submission < 60%
```

#### 2. **Response Time**
```
Metric: Page load + API response times

Target:
  Homepage: < 3 seconds
  /api/reviews: < 100ms
  /api/team: < 100ms
  Form submission: < 2 seconds

How to measure:
  - Browser: F12 → Network tab
  - Server: Railway logs (response times)
  
RED FLAG:
  - Median > 5 seconds
  - Any 500 errors
  - Timeouts in logs
```

#### 3. **Error Rate**
```
Metric: % of requests that fail (4xx, 5xx errors)

Target: < 1% error rate

What to watch:
  - 400 (Bad Request) → Form validation failures
  - 401 (Unauthorized) → Admin endpoint attempts (expected, not critical)
  - 429 (Rate Limited) → Working as designed (good!)
  - 500 (Server Error) → Should be zero
  
RED FLAG:
  - Error rate > 5%
  - Repeated 500 errors for same endpoint
  - Cascading failures
```

#### 4. **hCaptcha Metrics**
```
Metric: CAPTCHA validation success rate

Target: > 95% success (humans are usually right)

What to watch:
  - Total attempts vs successes
  - False rejections (real humans blocked)
  - Bot rejection rate
  
RED FLAG:
  - Rejection > 10% (UX problem or bot swarm)
  - No CAPTCHAs being triggered (verify it's on)
```

### SECONDARY METRICS (Monitor Daily)

#### 5. **Mobile vs Desktop Split**
```
Metric: Form completion rate by device

Target:
  Desktop: 75%+
  Mobile: 70%+ (slightly lower OK)
  
How to measure:
  - Logs: user-agent parsing
  - Or: Google Analytics if installed
  
RED FLAG:
  - Mobile < 50% (major UX issue)
  - Desktop < 60% (overall problem)
```

#### 6. **Geographic Distribution**
```
Metric: Where form submissions come from

Target: Majority from LA/SG Valley

How to measure:
  - IP geolocation in webhook data
  - Or: Submission form address field
  
INSIGHT:
  - If international: Adjust copy or geo-block
  - If outside service area: Mark for follow-up
```

#### 7. **Conversion Rate (Submissions → Leads)**
```
Metric: % of submitted forms that become real leads

Target: > 80% (most submissions = legit leads)

How to measure:
  - Total form submissions
  - Total valid leads (address valid, not spam, etc.)
  - = Conversion %
  
RED FLAG:
  - Lots of bot submissions (bad emails, weird data)
  - Form validation too lenient
  - CAPTCHA not working
```

#### 8. **Page Bounce Rate**
```
Metric: % of users who leave without scrolling or clicking anything

Target: < 40%

What it means:
  - High bounce = uninteresting headline, slow load, or wrong audience
  - Low bounce = engaging content, clear CTA

How to measure:
  - Google Analytics (if installed)
  - Or: Log initial page views vs form engagement
```

---

## 📈 REAL-TIME DASHBOARD SETUP

### Option 1: Google Analytics (Free, Easy)
```html
<!-- Add to public/index.html, after <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>

<!-- Track form submissions -->
<script>
  document.getElementById('estimate-form').addEventListener('submit', () => {
    gtag('event', 'form_submit', {
      'event_category': 'engagement',
      'event_label': 'estimate_form'
    });
  });
</script>
```

1. Get GA_ID from https://analytics.google.com
2. Replace GA_ID in code
3. Commit and push
4. Wait 24 hours for data to populate
5. Dashboard shows form completions, bounce rate, traffic source

### Option 2: Simple Server-Side Logging (DIY)
```javascript
// In server.js, add logging
app.post('/api/estimate', (req, res) => {
  const timestamp = new Date().toISOString();
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  
  console.log(`[FORM_SUBMIT] ${timestamp} | IP: ${ip} | Address: ${req.body.address}`);
  
  // ... rest of form handling
});

// Then tail logs
// railway logs | grep FORM_SUBMIT
```

### Option 3: Webhook with Slack Integration
```javascript
// When form submitted, send to Slack
const webhook_url = 'https://hooks.slack.com/services/YOUR/WEBHOOK/URL';

fetch(webhook_url, {
  method: 'POST',
  body: JSON.stringify({
    text: `📋 New estimate submitted: ${req.body.name} from ${req.body.city}`
  })
});
```

---

## 🚨 ALERT SETUP

### Critical Alerts (Immediate Notification)
Set up notifications if:

| Alert | Trigger | Action |
|-------|---------|--------|
| **500 errors** | Any 500 status | Check Railway logs, restart if needed |
| **High error rate** | > 5% errors | Diagnose, rollback if necessary |
| **Site down** | No response | Check Railway status, restart |
| **Form failures** | > 20% of submissions fail | Check CAPTCHA, validation logic |
| **Rate limiting** | Sudden 429s | May indicate bot attack; monitor |

### Warning Alerts (Review Daily)
| Alert | Trigger | Action |
|-------|---------|--------|
| **Slow response** | > 5 sec median | Check Railway CPU/memory, optimize if needed |
| **Low completion rate** | < 60% final submission | Review form UX, consider simplification |
| **High mobile drop** | Mobile < 50% completion | Test on mobile, fix responsive issues |
| **CAPTCHA rejections** | > 10% rejection | May be bot swarm or UX confusion |

---

## 📋 DAILY CHECK-IN TEMPLATE (Week 1)

### **Day 1 (Launch Day)**
```
☐ Deployment Status: ___________
☐ Uptime: ________% (target: 99%+)
☐ Error Rate: ________% (target: < 1%)
☐ Response Time (median): _______ sec (target: < 3)
☐ Form Submissions: ______ total
☐ Final Completion Rate: _____% (target: 75%+)
☐ hCaptcha Rejection Rate: _____% (target: < 5%)
☐ Critical Issues: ☐ Yes ☐ No (If yes, describe:_______)
☐ Mobile Users: ____% of traffic
☐ Geo: Primary markets ______, _______, _______
☐ Next Steps: ________________________________________
```

### **Day 2–3**
```
Same template, plus:
☐ Photo replacement status: ☐ Not started ☐ In progress ☐ Complete
☐ Real crew photo live: ☐ Yes ☐ No
☐ Team headshots live: ☐ Yes ☐ No
☐ Project photos live: ☐ Yes ☐ No
☐ Conversion lift (before → after photos): _____% improvement
```

### **Day 4–7**
```
Same template, plus:
☐ Weekly form submission count: _____
☐ Weekly conversion (submissions → leads): _____% 
☐ Biggest drop-off point: Step ______ (____% drop)
☐ Mobile completion rate: _____% (vs desktop ____%)
☐ Team feedback: "The biggest issue is _______________"
☐ One improvement to test next week: ________________
```

---

## 🔍 TROUBLESHOOTING BY METRIC

### If Form Completion Drops at Step 1
**Symptom:** Users don't enter address  
**Likely Causes:**
- Address field is confusing
- Mobile layout broken (field too small)
- Page too slow (users leave before reaching form)

**Fix:**
- Make field label clearer ("Street Address only, no apt #")
- Test on mobile (may need field size adjustment)
- Measure load time; optimize if > 5 sec

### If Form Completion Drops at Step 3 (Photos)
**Symptom:** Users skip photo upload  
**Expected:** This is normal (field is optional)  
**Normal rate:** 60–70% upload photos

**If drop is > 80% (unusual):**
- May indicate UX confusion about optional field
- Could add tooltip: "Photos help us be more accurate"
- Or: Make field truly optional (don't show error if skipped)

### If Form Completion Drops at Step 5 (Contact Info)
**Symptom:** Users fill address/property but not name/email/phone  
**Likely Causes:**
- Users hesitant to give contact info (trust issue)
- CAPTCHA failing (they can't proceed)
- Email validation too strict

**Fix:**
- Improve trust: Add "We'll only use this to call you" message
- Debug CAPTCHA: Check console for errors
- Relax validation: Allow common typos in email

### If hCaptcha Rejection Rate Is High (> 10%)
**Symptom:** Real humans blocked  
**Likely Causes:**
- CAPTCHA too hard (visual impairment, accessibility)
- Bot swarm hitting form (many failed attempts)
- Test sitekey still in use (different difficulty)

**Fix:**
- Verify production HCAPTCHA_SECRET is set (not test key)
- Add accessibility hint: "Can't see CAPTCHA? Refresh"
- Check Railway logs for bot patterns (same IP, rapid-fire)

### If Response Time Is Slow (> 5 sec)
**Symptom:** Homepage takes forever to load  
**Likely Causes:**
- Railway CPU/memory maxed out
- External API slow (Google Maps, etc.)
- Large images not optimized

**Fix:**
- Check Railway dashboard (CPU, Memory %)
- Lazy-load gallery & FAQ (only load when visible)
- Compress images: `convert image.jpg -quality 80 image-opt.jpg`
- Use CDN for images (R2, S3) instead of serving locally

---

## 📊 WEEK 1 SUMMARY REPORT

**Use this template to summarize performance:**

```markdown
# BRIDGE V3 — Week 1 Performance Report

## Summary
- **Launch Date:** 2026-05-26
- **Uptime:** 99.8% (excellent)
- **Total Form Submissions:** 47
- **Conversion Rate:** 82% (very good)
- **Critical Issues:** None

## Key Metrics
| Metric | Value | Target | Status |
|--------|-------|--------|--------|
| Response Time | 2.1 sec | < 3 sec | ✅ |
| Error Rate | 0.3% | < 1% | ✅ |
| Form Completion | 78% | 75%+ | ✅ |
| hCaptcha Rejection | 3.2% | < 5% | ✅ |
| Mobile Completion | 71% | 70%+ | ✅ |

## Funnel Analysis
- Step 1 (address): 100% (47 users)
- Step 2 (property): 94% (44 users)
- Step 3 (photos): 68% (32 users) — expected low (optional)
- Step 4 (timeline): 89% (42 users)
- Step 5 (contact): 85% (40 users)
- Final submission: 82% (38 valid leads)

## Biggest Issues
1. **Minor:** 6% drop at Step 4 (timeline). Considered making this optional but not critical.
2. **Action:** Replaced placeholder photos on Day 3; saw +8% lift in conversion.

## Next Steps
1. Add Google Analytics for better tracking
2. Set up Slack alerts for errors
3. A/B test headline ("Your honest roof estimate" vs "Free roof estimate")
4. Test form field order (move property type before address?)

## Go/No-Go
✅ **GO** — System stable, conversions strong, ready to scale ad spend
```

---

## 🎯 SUCCESS CRITERIA

After 1 week, BRIDGE is successful if:

| Criterion | Target | Actual | ✓ |
|-----------|--------|--------|---|
| Uptime | 99%+ | __ % | [ ] |
| Error Rate | < 1% | __ % | [ ] |
| Response Time | < 3 sec | __ sec | [ ] |
| Form Completion | 75%+ | __ % | [ ] |
| Submissions/day | 10+ | __ | [ ] |
| Conversion Quality | 80%+ valid | __ % | [ ] |
| Mobile Parity | 70% of desktop | __ % | [ ] |
| No critical issues | 0 | __ | [ ] |

If all ✓: **You're ready to scale ad spend.**  
If any ✗: **Diagnose and fix before increasing traffic.**

---

**Ready to launch. Monitor aggressively first 48 hours, then daily for week 1.**
