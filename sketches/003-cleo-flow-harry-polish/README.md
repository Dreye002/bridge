## Variant: Cleo Flow + Harry Polish

### Design stance
Keep Cleo’s direct homeowner journey — address first, roof proof, quick price path — but make it feel more premium, more visual, and less fragile.

### What was kept from Cleo
- “Skip the sales visit” positioning.
- Address-first entry point.
- Satellite/roof visual beside the form.
- Trust badges: GAF Master Elite, license, local/family-owned proof.
- Monthly usage/social-proof stat.
- Traditional roofer vs GLR comparison table.
- Fast-flow feeling.

### What was improved
- More professional visual hierarchy and typography.
- More roof/material pictures to make the experience tangible.
- Address autocomplete fallback: user is not trapped if suggestions fail.
- Value-before-contact sequence.
- Sticky package/price summary.
- Good / Better / Best package cards with images.
- Clear preliminary-range language, not final-quote language.
- Visible price-driver caveats.

### Main recommendation
Use this hybrid direction as the production target: Cleo’s flow is the customer journey; Harry’s polish is the trust layer.

### Local preview
Serve from the project root so image paths work:

```bash
cd /Users/brain/.openclaw/workspace/projects/instant-estimate
python3 -m http.server 8894 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:8894/sketches/003-cleo-flow-harry-polish/
```

No production files were overwritten.
