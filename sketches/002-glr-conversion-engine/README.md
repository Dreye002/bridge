## Variant: GLR Conversion Engine

### Design stance
Make the instant estimate feel like a transparent ecommerce checkout for a roof report: progress, package selection, sticky value summary, and lead capture only after the homeowner receives useful evidence.

### Key choices
- **Layout:** address-first hero + satellite preview + report section + sticky estimate summary.
- **Conversion mechanics:** progress bar, micro-commitment question, Good/Better/Best package cards, selected-package state, sticky “roof report cart,” trust stack, review/social-proof placeholder, and report-completeness score.
- **User friendliness:** plain-English caveats, no fake certainty, privacy/no-door-knock reassurance, visible price drivers, contact capture after value.
- **Engagement:** scan animation, package selection, urgency/chip toggles, dynamic completeness score, sticky mobile CTA.
- **Governance:** says preliminary range, not final contract quote. No external submission in demo.

### Ecommerce strategies used
- Value before lead gate.
- Micro-commitments before high-friction fields.
- Anchored package comparison.
- “Most chosen” default recommendation.
- Sticky cart-like summary.
- Progress completion psychology.
- Risk reversal/no-spam reassurance at the form.
- Price objection handling through the “why this price?” ledger.
- Trust stack near final CTA.

### Trade-offs
- Strong at: conversion clarity, trust, lead quality, mobile engagement.
- Weak at: needs live satellite/geocode/roof-measurement wiring before production.
- Risk: social proof and schedule availability must use real GLR data only. Demo copy marks placeholders.

### Best for
Next customer-facing estimator front-end prototype. Keep the existing backend pricing/lead logic, but replace the current form sequence with this value-first funnel.

### Local URL demo
Serve from this directory:

```bash
cd /Users/brain/.openclaw/workspace/projects/instant-estimate/sketches/002-glr-conversion-engine
python3 -m http.server 8892 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:8892/
```

No production estimator files were overwritten.
