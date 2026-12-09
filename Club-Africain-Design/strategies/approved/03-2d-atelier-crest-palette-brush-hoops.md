---
id: "03"
title: "2D Brand & Kit Atelier: True 26/27 Kelme Trio, Silver-Star Crest & Optically Traced Brush Hoops"
target: "crest, palette, home, away, studio-architecture"
iteration: 3
status: "approved"
user_verdict: "good, fix the texture of the third kit and generate the back of all three kits"
source_references:
  - "https://clubafricain.com/shop (maillot-officiel-cerclee-26-27, maillot-exterieur-gris-26-27, maillot-third-26-27)"
  - "https://clubafricain.com/ca-crest.png"
  - "DSC09982.jpg, DSC00113.jpg, DSC00017.jpg, DSC00484.jpg, 4.jpg, 5.jpg"
files_touched:
  - "src/components/ClubAfricainCrest.tsx"
  - "src/data/crestPaths.ts"
  - "public/brand/club-africain.svg"
  - "src/data/brushContours.ts"
  - "src/lib/organicPatterns.ts"
  - "src/components/PartnerMarks.tsx"
  - "src/components/JerseyFlatLay.tsx"
  - "src/components/CrestLabView.tsx"
  - "src/components/PaletteView.tsx"
  - "src/components/PatternLabView.tsx"
  - "src/components/KitPrintPack.tsx"
---

# Strategy 03 — 2D Atelier, Official Crest, True Palette & Traced Brush Hoops

## Hypothesis & Approach
Pause 3D modeling completely (remove broken `forma-3d` models and drop bundle size from 4.15 MB → ~873 KB) and build a dedicated **4-tab 2D proofing workbench** grounded directly in live `clubafricain.com/shop` photography before ever unwrapping to 3D.

## Key Fixes Achieved
1. **Corrected actual 2026/27 Kelme lineup (all 159 DT):**
   - `Maillot Officiel 26/27` (scarlet & white brushed hoops)
   - `Maillot Extérieur Gris 26/27` (**two-tone cool silver-grey & charcoal slate**, NOT sky blue!)
   - `Maillot Third Noir 26/27` (obsidian black + white-tipped red polo collar)
2. **Authentic 11-layer official crest (`ClubAfricainCrest.tsx`):**
   - Replaced inverted legacy SVG (white banner / red script / sans-serif 1920 / no star) with verified red ribbon, white `النادي الإفريقي` (with hamza `إ`), bold serif red `1920`, 6 red-first hoops, 3-layer basket-weave `CA` monogram, outer white die-cut keyline, and metallic silver 5-pointed star.
3. **Optically traced dry-brush hoops (`brushContours.ts`):**
   - 160 horizontal edge samples per hoop traced from macro `DSC00113.jpg` plus ~42° slanted tears and detached ink flecks.
4. **Full authentic sponsor marks & D65 lighting calibration:**
   - Added Kelme paw, `JII` (3D black shadow on Home/Away, flat white on Third), `ooredoo` vector, `Boga` & `Natilait` sleeve badges (mono white on Third), `بنك الوفاق / WIFAK BANK`, font-independent vector `Stil` with 7-point golden star, and `Beyond the last breath` motto.
   - Compensated raw shop photo colors for the crimson cyclorama (`#8D0812`) bounce using daylight launch photography.

## Why It Succeeded
- Separated 2D design accuracy from 3D geometry errors.
- Neutral D65 grey proofing mat allowed honest visual verification alongside real macro crops.

## What Remained To Fix (Follow-ups)
- Third kit texture → later solved & approved in **Strategy 09**.
- Home & Away back flat-lays + print pack → added in iteration 4.
- Home & Away shoulder lion motif → superseded hand-drawn version (`Strategy 10`) with **Strategy 11** (`pending-review`).

## User Verdict
> `"good, fix the texture of the third kit and generate the back of all three kits"`
