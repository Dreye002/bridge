# GLR Instant Estimate Portal

**Auto-Proposal Agent** — customer-facing instant estimate generator.

A standalone portal where prospects fill out a form and receive an AI-generated estimate range in real-time. The agent uses GLR's Fat Skills playbooks (`screen-lead`, `quote-residential`, `quote-commercial`, `inspect-property`, `draft-proposal`) to score the lead, calculate pricing, generate a narrative, and notify David for follow-up.

**Designed to be standalone — does NOT modify FORGE or LATCH.** Lives at its own port (`8888` by default). Reads skills read-only.

---

## Quick start

```bash
cd /Users/brain/.openclaw/workspace/projects/instant-estimate
npm install
cp .env.example .env  # edit with your API keys
npm start
```

Open http://localhost:8888 — fill out the form — get an instant estimate.

---

## Architecture

```
┌────────────────────────────────────────────────────────────────┐
│  Customer (browser)                                             │
│       │                                                          │
│       ▼  POST /api/estimate                                      │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Node.js server (server.js, port 8888)                   │   │
│  │                                                          │   │
│  │  1. screen-lead.md → score lead (HOT/WARM/COLD)         │   │
│  │  2. quote-residential.md or quote-commercial.md         │   │
│  │     → calculate pricing range from material/sqft/adj    │   │
│  │  3. AI narrative (Anthropic Opus or OpenAI fallback)    │   │
│  │     uses inspect-property + draft-proposal as context   │   │
│  │  4. SQLite save (data/estimates.db)                     │   │
│  │  5. Notify David (webhook + console)                    │   │
│  └─────────────────────────────────────────────────────────┘   │
│       │                                                          │
│       ▼                                                          │
│  Customer sees: estimate range + narrative + next-steps         │
│  David sees: full estimate in admin queue, ready to follow up   │
└────────────────────────────────────────────────────────────────┘
```

---

## Files

| File | Purpose |
|---|---|
| `server.js` | Node.js HTTP server. Handles form POST, runs lead scoring, pricing, AI narrative, DB save, notifications |
| `public/index.html` | Customer-facing form (mobile-responsive, brand-consistent green) |
| `data/estimates.db` | SQLite store for all submissions |
| `package.json` | Deps: better-sqlite3, dotenv |
| `.env.example` | Required env vars |

---

## Environment variables

```bash
# Required for AI narratives (one of these)
ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=sk-...

# Optional
PORT=8888
ESTIMATE_MODEL=claude-opus-4-5-20250513
ADMIN_PASSWORD=GreenLadder2026     # for /admin/* basic auth
NOTIFY_WEBHOOK=https://...         # POST notifications here (Discord/Slack)
NOTIFY_EMAIL=david@greenladderroofinginc.com
```

If no AI key is set, the agent uses a static fallback narrative (still functional, just less personalized).

---

## API endpoints

### `POST /api/estimate`
Customer form submission. Body: JSON with all form fields.

Response:
```json
{
  "ok": true,
  "estimate_id": "est_abc123...",
  "estimate_low": 9800,
  "estimate_high": 14200,
  "estimate_recommended": 12000,
  "narrative": "Thanks for reaching out...",
  "lead_tier": "HOT",
  "next_steps": "A GLR specialist will contact you within 1 hour."
}
```

### `GET /admin/estimates`
Admin list (basic auth: `david` + ADMIN_PASSWORD). Returns last 100 estimates.

### `GET /admin/estimate/:id`
Single estimate details.

### `GET /healthz`
Health check.

---

## Lead scoring (from `screen-lead.md`)

The agent applies the S/A/B rubric to every submission:

- **HOT (9+ points)** → routed to specialist immediately
  - Commercial / >4,500 SF → David
  - Tile / fire-zone / solar → Eric
  - Insurance claim → Justine
  - Standard residential → next rotation rep
- **WARM (5-8 points)** → next-day rep assignment
- **COLD (0-4 points)** → automated nurture sequence

Signals scored: urgency language, insurance mentions, budget indication, timeline, property size, specialty match, decision-maker status.

---

## Pricing engine

Uses the exact tables from `quote-residential.md` and `quote-commercial.md`:

### Residential ($/SQ)
| Material | Low | Target | High |
|---|---|---|---|
| Shingle | $120 | $130 | $145 |
| Tile reset | $85 | $95 | $110 |
| Concrete tile | $240 | $265 | $290 |
| Clay tile | $300 | $340 | $385 |
| Torch | $225 | $250 | $275 |
| TPO | $250 | $280 | $310 |
| Metal | $450 | $500 | $550 |

### Commercial ($/SF)
| System | Low | Target | High |
|---|---|---|---|
| TPO | $9 | $11 | $13 |
| Torch | $8 | $10 | $12 |
| Metal | $11 | $13 | $17 |

### Adjustments
- Fire zone (XFR underlayment): +6%
- 2+ stories: +4%
- Steep pitch >9/12: +8%
- Solar present (section split + boots): +5%

---

## Skills integration

Loaded from `/Users/brain/.openclaw/workspace/skills/glr-playbooks/`:
- `screen-lead.md`
- `quote-residential.md`
- `quote-commercial.md`
- `inspect-property.md`
- `draft-proposal.md`

If you update a skill file, send `SIGHUP` to the server to reload:
```bash
kill -HUP $(lsof -ti :8888)
```

---

## Deployment

This portal is designed to run **locally** at first to validate the funnel. Once proven:

1. **Cloudflare Tunnel** → expose `localhost:8888` at `estimate.greenladderroofinginc.com`
2. **Or Railway / Vercel** — copy this folder + push to a new repo
3. **Or embed the form** at `greenladderroofinginc.com/estimate` via iframe

The database stays at localhost (the dev source-of-truth pattern from FORGE).

---

## Privacy & security

- Customer data stored in local SQLite only
- Body size cap: 2 MB
- Basic auth on `/admin/*`
- No external sharing
- No invoicing — this portal NEVER sends invoices (per GLR hard rule)
- Future: add reCAPTCHA, email verification, rate limiting per IP

---

## Roadmap

**V1 (today):**
- ✅ Customer form
- ✅ Lead scoring
- ✅ Pricing engine
- ✅ AI narrative
- ✅ DB save
- ✅ David notification (console + webhook)

**V2 (next week):**
- [ ] Google Maps roof-area auto-detect
- [ ] NOAA storm-history lookup
- [ ] Property record lookup (parcel API)
- [ ] Photo upload + vision AI
- [ ] Admin dashboard UI
- [ ] Email/SMS follow-up automation

**V3 (next month):**
- [ ] Auto-Proposal: take estimate → generate PandaDoc proposal in one click
- [ ] Cross-business: instant estimate for Hackk fields, Elevation Nation
- [ ] Multi-language (Spanish)
- [ ] White-label for affiliate/partner referral

---

## Related

- Fat Skills library: `/Users/brain/.openclaw/workspace/skills/glr-playbooks/`
- Memory: `memory/2026-05-25-fat-skills-library-v1.md`
- Inspired by: [YC Lightcone "Tokenmaxxing"](https://youtu.be/57lDpTwiW6g) — Garry's-List pattern
