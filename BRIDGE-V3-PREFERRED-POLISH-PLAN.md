# BRIDGE V3 — PREFERRED VISUAL POLISH
**Status:** BACKLOG (Next Sprint)  
**Trigger:** Post-V2 production launch data  
**Priority:** High (conversion optimization)  
**Effort:** 2–3 days (1 sprint)  

---

## 🎯 OBJECTIVE

Fold Preferred Roofing's visual DNA + form discipline into BRIDGE while maintaining our **tech moat** (instant estimate, damage detection, honesty).

**End state:**
> "The modern roofing estimate with a trusted, professional face."  
> Cleo's journey + Preferred's suit + Harry's honesty.

---

## 🎨 VISUAL LAYER — PALETTE & TYPOGRAPHY

### Color Shift
```css
/* V2 (Current GLR Green) */
Primary: #1a472a
Light: #2d6a47

/* V3 (Preferred Forest Green) */
Primary: #194331 (more grounded, premium)
Light: #13583F
Cream: #F5EAD7 (premium warmth)
Tan: #ECE8DF
Tan border: #E0DBD1
Button text: #F8F6F1
Body: #122B21 (dark) / #555 (muted)
```

### Typography Upgrade
- **Body:** DM Sans 400/500/600/700 (cleaner than system fonts)
- **Hero emphasis:** Playfair Display italic (premium without cold)

### Form Card Refinement
```css
/* V3 Form */
border-radius: 12px
box-shadow: 0 4px 24px rgba(0,0,0,0.12)
padding: 28px
credentials INSIDE (above form fields)

/* Input styling */
border-radius: 8px
padding: 10.4px 12px
border: 1px solid #d1d5db

/* CTA */
background: #194331
color: white
font-weight: 600
border-radius: 8px
```

---

## 🏗️ CONVERSION LAYER — FORM DISCIPLINE

### 1. Credential Stamp (Inside Form Card)
**Current:** Buried in footer  
**V3:** Move to top of form card, above all fields

```html
<div class="credential-stamp">
  🛡 Licensed CSLB #1077296 · Fully Insured · 30+ Years
</div>
<form>
  <!-- fields here -->
</form>
```

### 2. Response Promise (Bolded Above Form)
**Current:** Generic text somewhere on page  
**V3:** Prominent, above form card

```html
<div class="response-promise">
  ✓ Available today — we respond within 1 hour
</div>
```

### 3. Trust Bullets (Consolidated Under Hero)
**Current:** Spread across page  
**V3:** 3-bullet strip directly under headline

```
Licensed & Insured · 160+ Five-Star Reviews · 8,000+ Homeowners Served
```

### 4. Urgency Badge (Hero Inline)
**Current:** In offers section (buried)  
**V3:** Gold/green badge inline in hero

```
🌟 Spring Special: $750 Off Your New Roof — Limited Time
```

### 5. Real Crew Photo (Trust Asset)
**Current:** Team placeholders  
**V3:** One real GLR crew photo with headline

```
"Real Roofs. Real Crews. Real Numbers."
[Photo: Eric + team in front of truck, uniforms, professional]
```

### 6. Process Ribbon (Visual Clarity)
**Current:** 5-step form flow (internal)  
**V3:** Visible 3-step strip above/beside form

```
STEP 1: SCAN        STEP 2: RANGE       STEP 3: INSPECT
[icon]              [icon]              [icon]
Address + property  Pricing preview     Your call
3 fields            Damage assessment   Within 1 hour
```

### 7. TCPA Consent (Already have it, reinforce)
✓ Checkbox required, visible, professional

### 8. Dynamic Phone (GHL Integration)
**Current:** Static phone number  
**V3:** CallRail-equivalent via GHL — track which ads drive calls

```html
<script>
  // GHL dynamic number swap
  // Tracks ad source → phone attribution
</script>
```

---

## 💎 HONESTY LAYER — WHERE WE STAY OURSELVES

### Keep These (Our Moat)
1. ✅ **Instant satellite estimate** — Preferred can't do this
2. ✅ **Damage detection** — Vision AI + photo analysis
3. ✅ **NOAA storm intelligence** — Show if homeowner is in wind zone
4. ✅ **Price drivers visible** — Show "layers · pitch · age · permit" before form
5. ✅ **Honest pricing** — Never bait with $9,600 for a $12K roof
6. ✅ **POST form** — Not GET (security, PII protection)
7. ✅ **hCaptcha verified** — Bot protection (they have none)
8. ✅ **Preliminary range disclaimer** — "Not a final contract, estimate only"

### Messages to Reinforce
- "Your honest roof estimate" (hero tagline, Playfair italic)
- "Preliminary range, not a final quote" (small text under estimate)
- "All W-2 crew, no subcontractors" (competitive defense)
- "We'll show you the math" (transparency)

---

## 📋 IMPLEMENTATION CHECKLIST

### Phase 1: Design & Validation (1 day)
- [ ] Create design mockup (Figma or HTML sketch)
- [ ] Review with Hermes (Harry) — does it match Preferred DNA?
- [ ] Confirm Preferred's exact hex values (spot-check from live site)
- [ ] Get real GLR crew photo + organize 5 project photos

### Phase 2: Frontend Build (1.5 days)
- [ ] Update color palette in CSS
- [ ] Import DM Sans + Playfair Display fonts
- [ ] Redesign form card (credential stamp inside, shadow update)
- [ ] Move response promise above form (bold, prominent)
- [ ] Consolidate trust bullets under hero
- [ ] Add urgency badge to hero
- [ ] Add crew photo section
- [ ] Build 3-step visual ribbon
- [ ] Update button styling (#194331)
- [ ] Test responsive (mobile to desktop)

### Phase 3: Backend & Integration (0.5 days)
- [ ] Set up GHL dynamic phone number swap
- [ ] Test phone attribution tracking
- [ ] Verify form still posts correctly
- [ ] Check /api/reviews, /api/team still work

### Phase 4: Testing & QA (0.5 days)
- [ ] Smoke test form (all 5 steps)
- [ ] Mobile responsive check
- [ ] Browser compatibility (Chrome, Safari, Firefox)
- [ ] Accessibility audit (WCAG 2.1)
- [ ] Performance test (Lighthouse)

### Phase 5: Deploy (0.5 days)
- [ ] Git commit + push
- [ ] Railway staging test
- [ ] Production deploy
- [ ] Monitor error logs
- [ ] Gather team feedback

---

## 📊 SUCCESS METRICS

### Post-V3 Launch, Track:
- **Form completion rate** (goal: 70%+ vs V2)
- **Conversion rate** (submissions → leads)
- **Time to first page paint** (should stay fast)
- **Mobile conversion** (vs desktop)
- **Crew photo engagement** (scroll depth, section time)
- **Phone call attribution** (GHL tracking)
- **Error rate** (logs, broken flows)

---

## 🚨 RISKS & MITIGATIONS

| Risk | Mitigation |
|------|-----------|
| Color change breaks existing brand | Use transition period, announce to team |
| Form card redesign breaks mobile | Test at 320px, 768px, 1440px |
| New fonts slow down load | Use system font fallbacks, preload |
| GHL phone swap has delays | Test thoroughly in staging first |
| Crew photo size bloats page | Optimize image (WebP, lazy load) |

---

## 📅 TIMELINE

**Start:** Post-V2 production launch (when you have data)  
**Duration:** 2–3 days (1 full sprint)  
**Blocker:** Real GLR crew photo (must have)  
**Dependency:** Preferred site still accessible for reference  

---

## 🎁 DELIVERABLES

### Before
- V2 homepage (current, basic visual)

### After
- V3 homepage (Preferred-inspired visual, form discipline, crew photo)
- Updated CSS (color palette, typography, form card)
- GHL phone integration (call attribution)
- Documentation (V3 release notes)

---

## 💬 STAKEHOLDERS

- **David Reyes** — Approval on crew photo, confirm color palette
- **Eric Ramirez** — Verify crew availability for photo shoot
- **Hermes (Harry)** — Design feedback, ensure visual alignment with Preferred
- **Sales team** — Get feedback on form changes + response promise

---

## 🔐 SECURITY

No changes to security posture. All 9 Hermes fixes maintained:
- ✅ hCaptcha verification
- ✅ Rate limiting
- ✅ PII logging safe
- ✅ Admin hardened
- ✅ DELETE authenticated
- ✅ Prompt injection guarded
- ✅ Sub-processor disclosed
- ✅ Notification URLs dynamic
- ✅ Shingle pricing floor

---

## 📝 REFERENCE MATERIALS

**Preferred Roofing Design Tokens** (from Hermes analysis):
- Primary green: #194331
- Light green: #13583F
- Cream: #F5EAD7
- Form card: border-radius 12px, shadow 0 4px 24px rgba(0,0,0,0.12)
- Typography: DM Sans 400/500/600/700 + Playfair Display italic
- Page load: 596ms (tiny, 10 images, zero iframes)

**BRIDGE V2 Current State:**
- `/Users/brain/.openclaw/workspace/projects/instant-estimate/public/index.html`
- Color: #1a472a (current GLR green)
- Form card: Basic styling
- Load time: ~2–3 seconds (can optimize)

---

## ✅ READY TO START

This task is backlog-ready. When you want to begin V3 (recommend after V2 has 1 week of production data), create a new session with this plan and we'll execute.

**Estimated ROI:** +15–25% form completion rate (based on Preferred's conversion efficiency).

---

**Created by Cleo**  
**Date: 2026-05-26 09:08 PDT**
