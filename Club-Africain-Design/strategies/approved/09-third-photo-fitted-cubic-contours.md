---
id: "09"
title: "Third Kit: Photo-Fitted Corner-Aware Cubic Bézier Knot + Staggered Lattice + Union Masks"
target: "third"
iteration: 9
status: "approved"
user_verdict: "i love this. keep it as is."
locked: true
source_references:
  - "https://www.footyheadlines.com/static/img/post/2026/10/04/QEjBHZNURcaqlWh/club-africain-26-27-third-kit-released.jpg"
files_touched:
  - "scripts/traceThirdReference.py"
  - "src/assets/refs/third-footy-detail.jpg"
  - "src/data/thirdPhotoContours.ts"
  - "src/lib/thirdPatternMath.ts"
  - "src/components/TonalArt.tsx"
  - "src/components/JerseyFlatLay.tsx"
  - "src/components/PatternLabView.tsx"
---

# Strategy 09 — Photo-Fitted Cubic Bézier Knot (Third Kit) — LOCKED

## Hypothesis & Approach
Stop inventing abstract curves or typesetting raw fonts. Enhance the exact unobstructed `313×488 px` torso knot from the linked 1080×1440 photograph (`x=258..622, y=740..1309`), trace its nested outer & hole contours with illumination normalization, fit them smoothly in runtime TypeScript using corner-aware cubic Bézier splines, and spread that **same fitted knot** across the front, back, and raglan sleeves using a staggered lattice with edge feathering and union masks.

## Mathematical / Technical Details
1. **Offline illumination removal (`scripts/traceThirdReference.py`):**
   - `normalized = gray / GaussianBlur(gray, σ=30) * 105` → `CLAHE(clipLimit=2.5)` → `GaussianBlur(σ=2.5)`.
   - Two local adaptive threshold depths (`blockSize=61`): `C = -9` (`shadowContours`, 48 loops / 1028 pts) and `C = -18` (`mainContours`, 65 loops / 1075 pts).
   - Polygon simplification `eps = 1.15`, preserving nested holes via `RETR_TREE` + `fillRule="evenodd"`.
2. **Runtime cubic Hermite/Bézier fit (`src/lib/thirdPatternMath.ts`):**
   - `B(t) = (1-t)³ P₀ + 3(1-t)²t (P₀+T₀) + 3(1-t)t² (P₁-T₁) + t³ P₁`
   - `T_i = clamp((cos θ_i - 0.1) / 0.8, 0, 1) · (P_(i+1) - P_(i-1)) / 6`
3. **Anti-stamp low-amplitude warp (zero on boundary):**
   - `dx = 4.2 · sin(2πv + 1.13) · sin²(πu)`
   - `dy = 3.2 · sin(2πu + 0.77) · sin²(πv)`
4. **Union-mask compositing (`src/components/TonalArt.tsx`):**
   - Collects all staggered, feathered `<use>` instances into a single luminance `<mask>` before drawing one uniform `<rect fill={ink}>`, preventing overlapping repeats from double-brightening.
   - Adds vertical knit fiber micro-strands (`opacity: 0.22`) so print fuses into Kelme's jacquard.

## Objective Metrics
- **Silhouette IoU (isolated crop vs. traced source mask):** **`0.90`**
- **Local ink contrast (ΔL above surrounding cloth):** **`23.9`** vs. **`21.8`** in the real photo
- **Ornament coverage:** **`35.6%`** (`measuredCoverage: 0.3557`)
- **Asset sizes:** `src/data/thirdPhotoContours.ts` (`16.3 KB`), `src/assets/refs/third-footy-detail.jpg` (`47.8 KB`)
- **Determinism (`sha256sum`):** `59fff243dafe0177d7d42fa94bb0e5993ed9d602b893575f1b93ac95e4038e56`
- **Regression check (Iteration 10):** Rendered Third front (`411,410 B`) and back (`391,175 B`) remain **byte-for-byte identical**.

## Key Lesson
**Photo-derived hierarchical contours + corner-aware cubic fitting + union masks + numeric ΔL calibration** became the master reusable pipeline documented in `WORKFLOW.md`.

## User Verdict
> `"i love this. keep it as is."` — **LOCKED (do not modify unless explicitly requested).**
