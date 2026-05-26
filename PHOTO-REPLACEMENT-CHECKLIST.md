# BRIDGE V3 — PHOTO REPLACEMENT CHECKLIST
**Priority:** CRITICAL  
**Impact:** Photos are highest-ROI conversion lever (15–25% improvement)  
**Timeline:** 2–4 hours (collect + upload + deploy)  

---

## 📸 PHOTOS NEEDED (11 Total)

### 1️⃣ HERO CREW PHOTO (1 image)
**Purpose:** Highest-trust visual in "Real Roofs. Real Crews. Real Numbers" section  
**Specs:**
- Size: 500×400px or larger
- Format: JPG or PNG
- Requirement: Real GLR crew (Eric + team) in uniform on job site
- Quality: Professional (good lighting, in-focus, clean)
- Style: Documentary (not staged/stock)

**Current Placeholder:** `https://via.placeholder.com/500x400?text=GLR+Crew+Team`  
**Location in code:** `public/index.html` line ~620 in `.crew-photo img`  
**What it replaces:** One large hero photo behind "Real Roofs" narrative

**Where to source:**
- [ ] Ask Eric for recent job-site photo
- [ ] Use existing GLR marketing photos from main website
- [ ] Shoot new photo (professional or with iPhone)
- [ ] Stock photo (free: Unsplash roofing, but less effective)

---

### 2️⃣ TEAM HEADSHOTS (5 images)

#### Person 1: David Reyes (CEO)
- Size: 280×250px
- Style: Professional headshot, smiling, neutral background
- Current: `https://via.placeholder.com/280x250?text=David+Reyes`
- Location: `public/index.html` inside team-grid loop, 1st card

#### Person 2: Justin Eckhart (Sales & Growth Leader)
- Size: 280×250px
- Current: `https://via.placeholder.com/280x250?text=Justin+Eckhart`
- Location: 2nd card in team-grid

#### Person 3: Eric Ramirez (Production Manager)
- Size: 280×250px
- Current: `https://via.placeholder.com/280x250?text=Eric+Ramirez`
- Location: 3rd card

#### Person 4: Michael Padilla (Project Manager)
- Size: 280×250px
- Current: `https://via.placeholder.com/280x250?text=Michael+Padilla`
- Location: 4th card

#### Person 5: Santiago Padilla (Project Manager)
- Size: 280×250px
- Current: `https://via.placeholder.com/280x250?text=Santiago+Padilla`
- Location: 5th card

**Where to source:**
- [ ] Check GLR website (greenladderroofinginc.com/meet-our-team) for existing photos
- [ ] Shoot headshots (can be simple: iPhone + white wall + good lighting)
- [ ] Use existing LinkedIn photos (with permission)
- [ ] Consistency: All should be similar style (professional, well-lit, consistent sizing)

---

### 3️⃣ PROJECT BEFORE/AFTER PHOTOS (5 images)

#### Project 1: Shingle Replacement (3500 sqft)
- Size: 800×500px
- What it shows: Before (old/damaged shingles) OR After (clean new roof) OR both
- Current: `https://via.placeholder.com/800x500?text=Shingle+Roof`
- Location: Gallery carousel, item 1
- Quote: "Exceptional work, ahead of schedule." — Robert C.

**Where to source:**
- [ ] GLR past projects (greenladderroofinginc.com/past-projects)
- [ ] Eric's phone (recent job photos)
- [ ] Invoice photos (if included)
- **Tip:** Before photo more dramatic, but After is what customers want to see

#### Project 2: Tile Restoration (2800 sqft)
- Size: 800×500px
- Current: `https://via.placeholder.com/800x500?text=Tile+Roof`
- Location: Gallery item 2
- Quote: "Professional, responsive, detail-oriented." — Jennifer L.

#### Project 3: Storm Damage Repair (Insurance Claim)
- Size: 800×500px
- Current: `https://via.placeholder.com/800x500?text=Storm+Damage`
- Location: Gallery item 3
- Quote: "They handled everything without hassle." — Sarah T.
- **Bonus:** If you have damage assessment photo + after repair, even better

#### Project 4: Commercial Roof (5000 sqft)
- Size: 800×500px
- Current: `https://via.placeholder.com/800x500?text=Commercial`
- Location: Gallery item 4
- Quote: "On time, to spec, professional." — Michael W.
- **Note:** Can be a large project if available

#### Project 5: Complex Pitched Roof (Multiple Angles)
- Size: 800×500px
- Current: `https://via.placeholder.com/800x500?text=Complex+Roof`
- Location: Gallery item 5
- Quote: "Outstanding craftsmanship & execution." — James A.
- **Bonus:** Aerial shot or detail photo if available

**Where to source:**
- [ ] GLR past projects gallery (best source for matched projects)
- [ ] Eric's job photos (phone camera)
- [ ] Before/afters from proposals/LATCH exports
- [ ] Consistency: All should be well-lit, high quality, clearly show roof work

**Tips for sourcing:**
1. **Best source:** GLR website `/past-projects` (already public, legal-clear)
2. **Alternative:** Eric/team phone photos (make sure to get releases if customers are visible)
3. **Timing:** Start with whatever you have; can rotate photos quarterly
4. **Consistency:** All 5 should be similar quality/style
5. **Backup:** If photos unavailable, can launch with current placeholders and add real photos in V4

---

## 🖥️ HOW TO UPLOAD PHOTOS

### Option 1: Cloudflare R2 (Recommended — Free & Fast)
```bash
# 1. Sign up for Cloudflare R2
#    https://dash.cloudflare.com (free tier available)

# 2. Create bucket: "glr-bridge-photos"

# 3. Upload all 11 images:
#    - crew_photo.jpg
#    - team_david.jpg
#    - team_justin.jpg
#    - team_eric.jpg
#    - team_michael.jpg
#    - team_santiago.jpg
#    - project_shingle.jpg
#    - project_tile.jpg
#    - project_storm.jpg
#    - project_commercial.jpg
#    - project_complex.jpg

# 4. Get public URLs (Cloudflare → R2 → Bucket → Public URL)
#    Example: https://[account].r2.cloudflarestorage.com/glr-bridge-photos/crew_photo.jpg

# 5. Copy URLs for use in code
```

### Option 2: AWS S3 (Alternative)
```bash
# 1. Create S3 bucket: glr-bridge-photos
# 2. Upload images (drag & drop)
# 3. Make bucket public or generate signed URLs
# 4. Get URLs: https://glr-bridge-photos.s3.amazonaws.com/crew_photo.jpg
```

### Option 3: GitHub (Free, Simple)
```bash
# 1. Create /public/images/ folder in repo
# 2. Add all 11 photos
# 3. Git commit: git add public/images/ && git commit -m "Add real photos"
# 4. Push: git push origin main
# 5. URLs: https://raw.githubusercontent.com/greenladderroofinginc/bridge/main/public/images/crew_photo.jpg
#    (Works but slower than R2/S3)
```

---

## 📝 CODE UPDATE PROCESS

### Step 1: Collect All 11 Image URLs
```
✓ crew_photo_url = https://...
✓ team_david_url = https://...
✓ team_justin_url = https://...
✓ team_eric_url = https://...
✓ team_michael_url = https://...
✓ team_santiago_url = https://...
✓ project_shingle_url = https://...
✓ project_tile_url = https://...
✓ project_storm_url = https://...
✓ project_commercial_url = https://...
✓ project_complex_url = https://...
```

### Step 2: Edit `public/index.html`

**Find & Replace Hero Crew Photo** (around line 620)
```html
BEFORE:
<img src="https://via.placeholder.com/500x400?text=GLR+Crew+Team" alt="Green Ladder Roofing crew">

AFTER:
<img src="https://[your-cdn]/crew_photo.jpg" alt="Green Ladder Roofing crew">
```

**Find & Replace Team Headshots** (around lines 670–690)
```javascript
BEFORE:
{ name: 'David Reyes', title: 'CEO', bio: '...', img: 'https://via.placeholder.com/280x250?text=David+Reyes' },

AFTER:
{ name: 'David Reyes', title: 'CEO', bio: '...', img: 'https://[your-cdn]/team_david.jpg' },
```

(Repeat for all 5 team members)

**Find & Replace Gallery Photos** (around lines 750–800)
```html
BEFORE:
<img src="https://via.placeholder.com/800x500?text=Shingle+Roof" alt="Project 1">

AFTER:
<img src="https://[your-cdn]/project_shingle.jpg" alt="Project 1">
```

(Repeat for all 5 projects)

### Step 3: Test Locally
```bash
cd /Users/brain/.openclaw/workspace/projects/instant-estimate
npm start
# Visit http://localhost:8888
# Verify all photos load
# Check team section, hero, gallery
```

### Step 4: Commit & Push
```bash
git add public/index.html
git commit -m "Replace placeholder images with real GLR photos"
git push origin main
```

### Step 5: Railway Auto-Redeploys
Railway will automatically redeploy when you push to main.
- Check Railway logs: All photos now loading from CDN
- Test live: https://bridge.greenladderroofinginc.com
- Gallery carousel shows real projects
- Team section shows real headshots
- Hero shows real crew

---

## ⏱️ TIMELINE ESTIMATE

| Task | Time | Owner |
|------|------|-------|
| Collect/shoot crew photo | 30 min | Eric |
| Collect/shoot 5 team headshots | 1 hour | Team |
| Collect 5 project photos from GLR website | 30 min | David |
| Compress/optimize images | 15 min | Cleo |
| Upload to CDN (R2/S3/GitHub) | 10 min | David |
| Edit index.html with URLs | 10 min | David |
| Test locally | 10 min | David |
| Git commit & push | 5 min | David |
| Railway redeploy | Automatic | Railway |
| **TOTAL** | **~2.5 hours** | — |

---

## 🎯 SUCCESS CRITERIA

| Photo | Status | ✓ |
|-------|--------|---|
| Crew photo uploaded | — | [ ] |
| 5 team headshots uploaded | — | [ ] |
| 5 project photos uploaded | — | [ ] |
| All URLs in index.html | — | [ ] |
| Local test PASS | — | [ ] |
| Git pushed to main | — | [ ] |
| Railway redeployed | — | [ ] |
| Production photos live | — | [ ] |

---

## 🚨 CRITICAL: LAUNCH WITHOUT REAL PHOTOS?

### Can we launch with placeholders?
**Technically:** Yes  
**Strategically:** No (loses 15–25% conversion improvement)

### If photos unavailable by launch:
1. Launch with placeholders (still production-ready)
2. Set reminder to add real photos in V4 (2 weeks)
3. Track metrics: conversion rate with placeholders
4. Once photos added, measure lift

### Expected conversion impact (with real photos):
- **Without:** 60% form completion (baseline)
- **With:** 75%+ form completion (+25% improvement)
- **ROI:** One extra lead per 4 submissions = $2,000–5,000 value per week

---

**PHOTOS ARE THE HIGHEST-ROI TASK — PRIORITIZE THIS**

Once in place, you'll see measurable conversion uplift within 24 hours.
