# LEFRI9I Atelier — Photo-to-Vector Kit Reconstruction Workflow

This document captures the exact reproducible workflow developed and proven on the **Club Africain 2026/27 Kelme** match jerseys (`Officiel`, `Extérieur Gris`, and `Third Noir`). It replaces guesswork, hand-drawn abstractions, and raw font dumps with **mathematically fitted, palette-driven, lossless SVG geometry derived directly from official garment photography**.

---

## Core Principle

> Never invent a textile motif from memory when official photography exists, and never ship raw raster photos where clean vector paths can be fitted.

Each motif follows an **8-stage offline-trace → runtime-fit pipeline**:
- **Offline (authoring time only):** Python + OpenCV/NumPy extracts clean polygon contours and saves compact TypeScript arrays (`src/data/*.ts`). Neither Python nor OpenCV is ever shipped to the browser.
- **Runtime (browser):** Pure TypeScript fits those control points with corner-aware cubic Bézier splines (`B(t)`), registers or tiles them mathematically onto the garment flat-lay, and tints them dynamically from the live kit palette swatches.

---

## Stage 1 — Reference Acquisition & Audit

1. **Fetch directly from the live official source** (`https://clubafricain.com/shop`) before trusting third-party summaries or prior-season archives.
   - Check **adult AND kids listings** (`maillot-officiel-26-27-kids`, `maillot-exterieur-gris-26-27-kids`). Kids listings frequently expose **dead-flat, white-background, unwrinkled studio flat-lays** with neutral lighting and zero perspective distortion.
   - Check secondary editorial sources (e.g., Footy Headlines launch galleries) for unobstructed torso/back macro angles.
2. **Download full-resolution originals** into a temporary working folder (`tmp-*/`, deleted before final build).
3. **Commit only tight, Q95–Q97 reference crops** under `src/assets/refs/` so the Pattern Lab can render 1:1 visual proofs side-by-side while keeping the single-file bundle small.
4. **Describe the pattern in plain words** before writing code:
   - What is the silhouette hierarchy? (Single anchored emblem/figure vs. repeating allover knot?)
   - How many printed ink plates exist? (1 tonal plate, 2 nested depths, or 3 flat posterized sublimation plates?)
   - What happens on the **front vs. back**? Third has no rear motif; Home and Away have a **lion head on the front sleeve** and **flowing jagged mane locks on the back sleeve**.
   - What lighting cast is present? (e.g., `clubafricain.com/shop` shoots inside a crimson cyclorama `#8D0812` that casts strong red bounce onto grey and white cloth.)

---

## Stage 2 — Color-Cast Removal & Illumination Normalization

Pick the normalization step matching the photograph's lighting:

| Photo Condition | Method | Example |
|---|---|---|
| **Neutral flat-lay (no cast, no folds)** | Upscale `3×` with `INTER_CUBIC` + edge-preserving `cv2.bilateralFilter(d=7, σc=24, σs=18)` to strip JPEG ringing while keeping sharp ink edges. | Front lion head (`away-flatlay-lion.jpg`, `170×180 → 510×540`) |
| **Red studio bounce on neutral grey cloth** | Replace standard grayscale with **green/blue-weighted luminance**: `L = 0.55·G + 0.45·B`, ignoring the contaminated red channel. | Back flowing lion mane (`away-back-mane.jpg`, `190×380`) |
| **Uneven shadows & fabric folds** | Divide by a large Gaussian background: `norm = gray / GaussianBlur(gray, σ=30..55) * 105..110`, optionally followed by mild `CLAHE(clipLimit=2.5)`. | Third kit interlocking scroll (`third-footy-detail.jpg`, `365×570`) and hanging back sleeve |

---

## Stage 3 — Spatial ROI & Foreground Exclusion

Never feed background studio walls, skin, torso hoops, or sewn sponsor patches into the contour tracer:
1. Render a numbered **coordinate grid overlay** over the zoomed crop and visually read exact seam coordinates.
2. Build a tight **polygon ROI mask** tracing the garment seam boundary (shoulder edge, armscye seam, lower arch).
3. Exclude overlapping foreground sponsor badges (e.g., `Natilait`, `Boga`) using a **spatial wedge/polygon mask** rather than blind HSV saturation thresholds (cool blue-grey dark charcoal has non-zero HSV saturation and will be mistakenly dropped if thresholded globally!).

---

## Stage 4 — Ink-Plate Segmentation

Choose thresholding by inspecting the **1D luminance histogram strictly inside the valid ROI**:

- **Case A — Posterized multi-plate print (multimodal histogram):**
  - Example: Home/Away front lion has **3 clean peaks** (`64–71`, `112–119`, `168–175`) and **2 deep valleys** (`88` and `145`).
  - Segment directly at the histogram valleys:
    - `dark_mask = (gray < t_dark) & valid`
    - `light_mask = (gray > t_light) & valid`
    - `mid` forms the continuous base plate underneath.
- **Case B — Low-contrast tonal print on folded cloth:**
  - Use Gaussian local adaptive thresholding (`cv2.adaptiveThreshold(..., blockSize=61, C=offset)`) at two offsets (e.g., `C = -9` for softer shadow contour, `C = -18` for main bright contour).
- Clean 1–2 px JPEG dust with a `3×3` elliptical morphological opening (`MORPH_OPEN`).

---

## Stage 5 — Hierarchical Contour Extraction & Simplification

1. Extract **both outer boundaries AND nested interior holes** via `cv2.findContours(mask, cv2.RETR_TREE, cv2.CHAIN_APPROX_NONE)`.
2. Filter micro-specks using separate minimum areas for outer contours vs. holes (keep threshold small enough to preserve tiny real features like the **lion's whisker follicle dots**!).
3. Simplify polygons with Douglas–Peucker (`cv2.approxPolyDP(contour, eps, closed=True)`):
   - Third scroll (`313×488`): `eps = 1.15` → 65 main + 48 shadow contours (`~16.2 KB`).
   - Front lion (`510×540` at `3×`): `eps = 1.05` (`0.35 px` native) → 39 dark + 25 light contours.
   - Back lion mane (`190×380`): `eps = 0.75` → 12 dark + 17 light contours (`~15.7 KB` combined).
4. Serialize flat integer point arrays `[x0, y0, x1, y1, ...]` into `src/data/<motif>Contours.ts` using a **deterministic script** under `scripts/`.

---

## Stage 6 — Runtime Corner-Aware Cubic Bézier Fitting

Convert each closed integer polygon `(P_0, ..., P_{n-1})` into a smooth cubic SVG path in TypeScript:

```text
B(t) = (1 - t)³ P_i + 3(1 - t)² t (P_i + T_i) + 3(1 - t) t² (P_{i+1} - T_{i+1}) + t³ P_{i+1}
```

With **corner-clamped Hermite tangents** that round organic arcs while keeping sharp spikes, triangular cuts, and eye corners crisp:

```text
cos(θ_i)      = ((P_i - P_{i-1}) · (P_{i+1} - P_i)) / (‖P_i - P_{i-1}‖ · ‖P_{i+1} - P_i‖)
cornerClamp_i = clamp((cos(θ_i) - c_min) / (c_max - c_min), 0, 1)
T_i           = cornerClamp_i · (P_{i+1} - P_{i-1}) / 6
```

- Render nested contours inside a single `<path>` with `fillRule="evenodd"` so counter-shapes and openings stay cleanly knocked out.
- Validate programmatically that **zero** generated paths contain `NaN` or `Infinity`.

---

## Stage 7 — Garment Registration & Compositing

Choose one of two mathematical placement modes:

1. **Allover repeating pattern (Third kit — `src/lib/thirdPatternMath.ts`):**
   - Staggered 2D lattice `L_(i,j) = (i·pitchX + shift_j, j·pitchY)`.
   - Zero-boundary low-amplitude sinusoidal warp (`dx, dy = 0` on crop edges) so repeats don't look stamped.
   - `8–10%` luminance edge feather masks on X & Y axes.
   - **Union mask compositing** (`<mask>` gathering all `<use>` instances before applying one single `<rect fill={ink} opacity={α}>`) so overlapping copies **never double-brighten** where they intersect.
2. **Seam-anchored placement (Home & Away sleeves — `src/lib/sleeveLionMath.ts`):**
   - Solve the **exact 2D affine matrix `M`** mapping 3 source seam landmarks `(shoulder apex, outer bicep edge, lower armscye)` → 3 target flat-lay sleeve landmarks via 3×3 matrix inversion.
   - Apply `translate(600 0) scale(-1 1)` for exact horizontal symmetry onto the opposite shoulder across `x = 300`.
   - Overlay subtle vertical knit micro-strands (`<pattern>`) so flat plates fuse with Kelme's engineered jacquard weave.
3. **Palette reactivity:** Always compute ink tones via `mixHex` / `tone` from the kit's live `KitColorOverrides` so editing any swatch in the studio updates the artwork immediately.

---

## Stage 7b: Match Backs From Landmarks

Separate the match photograph from the shop photographs before tracing. The supplied Home match shot shows a continuous red shoulder, a shallow rear collar with a small white motto, a full white name hoop, and tall near-black numbers cut by a diagonal line. It does not show a contrasting crescent across the rear shoulders or retail sponsor marks competing with the nameset. The Away shop back supplies the silver shoulder panel and slate/grey palette, not the number layout.

1. **Flatten the rhythm rather than copying the folds.** Visually estimate positions along the jersey's spine, then map normalized height `v` onto the drawing with `y = 81 + 500v`. In `src/lib/matchBackMath.ts`, the light hoops start at `v = 0.138 + 0.198i` for `i = 0..4` and are `0.092` high. Reuse the existing brush contour trace with `brushAmplitude = 0.6`, the approved setting, and a gentle `2.4 sin(pi u)` bow across the back. Home paints white over red; Away paints silver over slate, with a small silver shoulder panel above the first dark band.
2. **Register print to that geometry.** Set the name baseline near `y = 190` within the first light hoop. Start the number near `y = 208` and size its height to `222` drawing units (about 4.5 half-hoops). Both word and number groups are centered at `x = 300` and shrink horizontally only if they exceed their safe width. The motto is a level, baseline-aligned wordmark just below the rear collar, matching the Third kit.
3. **Cut the ink, not the sleeve.** For each chamfered number outline, keep both regions outside `abs(y + 1.12x - b) / sqrt(1 + 1.12^2) < 1.4`. A polygon intersection produces a true 2.8-unit knockout; the jersey shows through. Reuse the crest monogram paths at the foot of each numeral. Lettering is baked into vector paths for portable SVG/PNG output, with no font requests at export time.
4. **Keep editions separate.** `Match back` uses the editable nameset, and `Shop back` shows sponsor artwork instead. Both use the same cloth geometry. The existing front artwork, rear mane traces, and the Third kit's motif-free back remain distinct. Preserve approved views with a before/after render comparison.

These measurements are a normalized estimate from oblique match views, not an exact pattern or font transfer from a manufacturer file. See [Strategy 14](strategies/pending-review/14-photo-based-match-back-layout.md) for the reference interpretation and proof.

---

## Stage 8 — Quantitative + Visual Proofing, Reproducibility & Cleanup

1. **Offline raster verification** using temporary `@resvg/resvg-js` (`npm install --no-save @resvg/resvg-js`):
   - *Gotcha:* `@resvg/resvg-js` can panic on non-zero-origin cropped `viewBox` attributes — render full `0 0 600 640` flat-lays at high resolution (`1500px`) and crop zoomed panels with OpenCV.
   - Visually inspect **1:1 side-by-side proofs** (`official photo | isolated cubic vector | applied on garment sleeve/torso`) AND **all 6 full kit panels** (checking that previously approved kits stay byte-for-byte unchanged!).
2. **Measure objective fidelity metrics:**
   - **Silhouette IoU** (Intersection-over-Union) between rasterized cubic vector mask and traced reference mask — target **`≥ 0.82–0.90`**.
   - **Plate luminance / ΔL contrast** against the photo's real neutral plates — tune ink opacity/mix until within **`~2–5` luminance levels**.
3. **Verify script determinism:** Run the Python script twice and confirm identical `sha256sum` on the generated `src/data/*.ts`.
4. **Update Pattern Lab (`src/components/PatternLabView.tsx`):** Always include Column A (exact photo crop), Column B (isolated fitted cubic vector + `Shape Outlines` wireframe toggle), and Column C (applied on garment), plus measured metrics.
5. **Log strategy under `strategies/pending-review/`:** Never self-approve! Wait for the user's verdict before moving a strategy into `strategies/approved/` or `strategies/rejected/`.
6. **Clean up & build:**
   - Delete `tmp-*/` directories.
   - Run `npm prune --no-audit --no-fund` so `@resvg/resvg-js` is removed and `package.json` stays clean.
   - Run `npx tsc --noEmit` and `npm run build`.

---

---

## Phase 02 — UV Texture Atlas

Bake square UV atlases directly from the approved 2D SVG layers (`src/lib/atlasLayout.ts`,
`src/components/AtlasView.tsx`) — never re-draw textures:

1. Serialize the live `<svg>` of a mounted `JerseyFlatLay` (`XMLSerializer`) and rasterize
   it through a data-URL `<img>`; composite with `CanvasRenderingContext2D`.
2. Aspect-preserving placement: `scale = min(cellW/srcW, cellH/srcH)`, placement `px = rect·S`.
   `mmPerPx = (730/640)/scale` (garment: 640 units = 730 mm). Sleeve R uses
   `translate(+w,0)·scale(-1,1)` mirror correction.
3. Outputs at 1024/2048/4096 px: color atlas, UV guide (u/v ranges + `⇋ MIRRORED` flags),
   tangent-space normal map from color luminance (Sobel gradient,
   `N = normalize((h(x-1)-h(x+1))·s, (h(y+1)-h(y-1))·s, 1)`), roughness map
   (`R = 232 − 60·lum`), checkerboard validation map, and a UV `.json` spec.
4. Layouts: six-panel (2×3, all kits front/back) and pattern pieces (torso `130 60 340 580`,
   sleeve L/R, collar, crest zone, fabric + jacquard tiles).

---

## Current Authoring Scripts

| Script | Inputs | Output | Status |
|---|---|---|---|
| `scripts/traceThirdReference.py` | `src/assets/refs/third-footy-detail.jpg` | `src/data/thirdPhotoContours.ts` | Approved (Third Kit) |
| `scripts/traceSleeveLionReference.py` | `src/assets/refs/away-flatlay-lion.jpg`, `src/assets/refs/away-back-mane.jpg` | `src/data/sleeveLionContours.ts` | Pending user review |
| `scripts/outlineMatchLettering.py` | Barlow Condensed Bold source TTF (OFL) | `src/data/matchLettering.ts` | Match-back implementation, pending user review |
