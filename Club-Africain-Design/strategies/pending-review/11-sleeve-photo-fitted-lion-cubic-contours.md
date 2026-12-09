---
id: "11"
title: "Home & Away Shoulders: Photo-Fitted 3-Tone Lion Head (Front) & Flowing Mane (Back) via Affine Registration"
target: "home, away"
iteration: 10
status: "pending-review"
user_verdict: "PENDING"
source_references:
  - "https://clubafricain.com/shop (maillot-exterieur-gris-26-27-kids -> 3-01M8EWGHHVCRDN7TS365G9KQT3.jpg, 864x864 neutral flat-lay)"
  - "https://clubafricain.com/shop (maillot-officiel-26-27-kids -> 2-01M8EWG4WGF64Z1HXRTNF2J1YY.jpg, 864x864 neutral flat-lay)"
  - "https://clubafricain.com/shop (maillot-exterieur-gris-26-27 -> 1791283416957-4.jpg, 1600x1600 adult back sleeve)"
  - "https://clubafricain.com/shop (maillot-officiel-cerclee-26-27 -> 1791283258297-DSC00089.jpg, 1600x1600 macro verification)"
files_touched:
  - "scripts/traceSleeveLionReference.py"
  - "src/assets/refs/away-flatlay-lion.jpg"
  - "src/assets/refs/home-flatlay-lion.jpg"
  - "src/assets/refs/away-back-mane.jpg"
  - "src/data/sleeveLionContours.ts"
  - "src/lib/sleeveLionMath.ts"
  - "src/components/SleeveLionArt.tsx"
  - "src/components/JerseyFlatLay.tsx"
  - "src/components/PatternLabView.tsx"
  - "src/lib/kits.ts"
---

# Strategy 11 — Photo-Fitted 3-Tone Lion Shoulder & Back Mane (Home & Away)

> **Status:** `pending-review` — awaiting the user's verdict to move into `approved/` or `rejected/`.

## Hypothesis & Approach
Apply the exact same photo-to-cubic-vector methodology proven in Strategy 09 (`WORKFLOW.md`) to the **Home and Away upper sleeves**. During refetching from `clubafricain.com/shop`, inspecting the kids listings uncovered **dead-flat, white-background, unwrinkled neutral studio flat-lays** (`864×864`) with zero crimson cyclorama lighting bounce — revealing the complete, unobstructed **half-profile lion head** facing inward toward the chest seam on both shoulders (exact horizontal mirror symmetry). Meanwhile, adult rear photo `4.jpg` (`1600×1600`) revealed that the **back of each sleeve** is NOT a second lion face, but **long jagged flowing flame-like lion mane locks** descending behind the sleeve badge.

## What the Original Refetched Photos Show
- **Front sleeve (`away-flatlay-lion.jpg` & `home-flatlay-lion.jpg`):**
  - Strictly **3 flat posterized sublimation ink plates** (verified via clean trimodal luminance histogram):
    - **Peak 1 — Deep Shadow Ink:** `64–71` (eye socket, furrowed brow scar, nostril, 3 rows of angled teardrop whisker follicle dots, jaw/chin shadow, mane crevices)
    - **Peak 2 — Mid Base Plate:** `112–119` (continuous mid-slate on Away / deep crimson on Home)
    - **Peak 3 — Highlight Plate:** `168–175` (bright rounded whisker pad, sculpted cheek, brow ridge, luminous mane locks)
  - Smooth concave lower-sleeve arch separating the lion shoulder cap from the solid lower band (`#F7F6F3` white on Home; `#585C64` charcoal slate on Away).
- **Back sleeve (`away-back-mane.jpg` from `4.jpg`):**
  - Same 3 posterized plates forming vertical, spiky flame-like mane tufts streaming down from the shoulder seam past the `Boga`/`Natilait` patch.

## Mathematical / Technical Details
1. **Front lion extraction (`scripts/traceSleeveLionReference.py`):**
   - `170×180` neutral flat-lay crop upscaled `3×` (`510×540`, `INTER_CUBIC`) + `bilateralFilter(d=7, σc=24, σs=18)`.
   - Spatial wedge polygon masks out `Natilait` badge (avoiding blind HSV thresholding, which accidentally drops cool blue-grey charcoal shadow pixels!).
   - Thresholded directly at the two deep histogram valleys: **`t_dark = 88`**, **`t_light = 145`**.
   - `RETR_TREE` + `approxPolyDP(eps=1.05)` (`~0.35 px` native), low minimum area (`14 px²` at `3×`) to retain every individual whisker follicle dot → **39 dark + 25 light contours (1,093 pts)**.
2. **Back mane extraction (`4.jpg`):**
   - **Red studio bounce removed** via green/blue-weighted luminance: `L = 0.55·G + 0.45·B`.
   - Slow vertical illumination normalization: `norm = filt / GaussianBlur(filt, σ=55) * 110`.
   - Thresholded at **`t_dark = 84`**, **`t_light = 134`**, `approxPolyDP(eps=0.75)` → **12 dark + 17 light contours (764 pts)**.
3. **Runtime cubic Bézier fitting (`src/lib/sleeveLionMath.ts`):**
   - `B(t) = (1-t)³ P₀ + 3(1-t)²t (P₀+T₀) + 3(1-t)t² (P₁-T₁) + t³ P₁`
   - `T_i = clamp((cos θ_i - 0.12) / 0.78, 0, 1) · (P_(i+1) - P_(i-1)) / 6`
4. **3-Point Affine Seam Registration (`solveAffineSvgMatrix`):**
   - Maps `(shoulder apex, outer bicep above sponsor, lower armscye arch)` → exact landmarks on `SLEEVE_L_D` via 3×3 matrix inversion:
     - `FRONT_SLEEVE_L_MATRIX`: `matrix(0.2738 -0.0697 0.0166 0.2772 36.84 133.96)`
     - `BACK_SLEEVE_L_MATRIX`: maps foreshortened adult arm smoothly while keeping mane spikes slender.
   - Screen-right sleeve uses exact mirror transform `translate(600 0) scale(-1 1)` across `x = 300`.
5. **Palette reactivity & knit integration (`src/components/SleeveLionArt.tsx`):**
   - Both Home (`scarlet / crimson / oxblood`) and Away (`silver / slate / graphite`) ink plates mix live from `KitColorOverrides`, overlaid with subtle vertical knit micro-strands (`opacity: 0.09`).

## Objective Metrics
- **Front Lion Silhouette IoU:** dark **`0.875`** | light **`0.889`** | combined **`0.882`**
- **Back Mane Silhouette IoU:** dark **`0.828`** | light **`0.820`** | combined **`0.825`**
- **Away Front Luminance (dark / mid / light):**
  - Official neutral photo: **`67.7 / 113.3 / 173.0`**
  - Fitted vector SVG: **`62.8 / 111.4 / 177.1`** *(within ≤ 4.9 luminance levels on all 3 plates)*
- **Plate Area Coverage:**
  - Front: dark `26.4%` · mid `47.4%` · light `26.2%`
  - Back: dark `29.1%` · mid `44.7%` · light `26.2%`
- **Cubic Bézier Segments:** Front `587` dark + `506` light (`1,093` total); Back `384` dark + `380` light (`764` total) — zero `NaN`/`Infinity`.
- **Affine Matrices:**
  - `FRONT_SLEEVE_L_MATRIX`: `matrix(0.2738 -0.0697 0.0166 0.2772 36.84 133.96)`
  - `BACK_SLEEVE_L_MATRIX`: `matrix(0.7698 -0.0011 -0.1270 0.4542 76.35 102.12)`
- **Asset Sizes:** `src/data/sleeveLionContours.ts` (`15.8 KB`); 3 committed reference crops (`67 KB` total).
- **Determinism (`sha256sum`):** `31e649e48e0be06c02ca4f28ca8027913a44c47b652c0f44fa83957c8ef58567`
- **Third Kit Regression:** **Zero change** (`thirdPhotoContours.ts` SHA-256 `59fff243dafe0177d7d42fa94bb0e5993ed9d602b893575f1b93ac95e4038e56`; rendered PNGs `411,410 B` front / `391,175 B` back — byte-for-byte identical).

## Known Limitations / Things To Check On Review
1. On the front sleeve, a small lower-left wedge directly underneath the `Natilait` / `Boga` sponsor sticker is hidden in the official flat-lay; when `Sleeve Badges` are toggled ON it's completely covered, and when toggled OFF that tiny corner smoothly falls back to the mid-tone base cap.
2. On the back sleeve (`4.jpg`), a gentle curved bite behind `Boga` is likewise occluded on the real photo; if you want that gap filled out with cloned mane spikes for sponsor-less previews, we can synthesize/mirror two locks there in the next iteration.
3. On Home specifically, if you want the oxblood shadow plate either **darker/bolder** (closer to red-lit macro `DSC00089.jpg`) or **softer/subtler** (closer to bright daylight `fh_home_2.jpg`), it's a single mix factor tweak in `sleeveLionInksFor()`.

## User Verdict & Next Action
> **Status:** `pending-review` — **YOU DECIDE!**  
> Tell me in the next iteration whether to mark Strategy 11 `approved` (move to `strategies/approved/`), tweak specific parts (contrast, back mane, sponsor-less corner, arch depth), or mark it `rejected` and try another approach.
