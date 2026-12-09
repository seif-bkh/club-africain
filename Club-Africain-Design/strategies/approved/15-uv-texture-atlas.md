---
id: "15"
title: "Phase 02: UV Texture Atlas — production color map, metadata UVs, batch export"
target: "atlas, third, 3d-readiness"
iteration: 15
status: "approved"
user_verdict: "Approved via 'execute the full plan' — proceed to Phase 03 textured 3D (Strategy 16)."
---

# Strategy 15 — Phase 02 UV Texture Atlas (revision 2)

> **Status:** `approved` — approved via "execute the full plan" (2026-12-09). Proceed to Phase 03 (Strategy 16).

## Why a second revision

The first bake produced a working atlas, but three production-hygiene defects meant the exported maps were not usable as-is in a 3D DCC:

| # | Defect in revision 1 | Fix in revision 2 |
|---|---|---|
| 1 | Label bars (`Home Officiel — Front · 614×...`) were drawn **into the color atlas**, so every exported albedo/normal/roughness PNG carried burned-in UI text. | The **color atlas now contains garment artwork only** — completely transparent outside the garment silhouette, with zero UI. Labels/rulers/mirror flags moved to the UV guide canvas, which mirrors every placement plus a garment ghost. |
| 2 | The UV `.json` spec had only `u0..v1` + `px` + `mmPerPx`. | `PiecePlacement` now carries a complete export contract: `uv {u0,v0,u1,v1}`, `mm {w,h}` (real garment mm implied by the bake), `scale`, `mmPerPx` and `mirrored` — everything a Phase 03 importer needs to place the piece on a mesh without recomputing anything. |
| 3 | Guide canvas showed empty rectangles with no reference for which piece was which. | Guide canvas now draws the **garment silhouette ghost** behind each UV cage, plus `u/v` ranges, real `mm` dimensions and `⇋ MIRRORED` flags. |
| 4 | Four separate button clicks were needed to produce the full map set. | New **`Bake All 4 Maps`** batch button: one bake produces ALBEDO + UV-GUIDE + NORMAL + ROUGHNESS PNGs, each on its own canvas, downloaded sequentially (220 ms apart so browsers don't coalesce downloads). |

## Production hygiene rules now enforced (`src/lib/atlasLayout.ts`)

- `bakeAtlas()` writes **zero UI** into the color canvas: no labels, no rulers, no cage strokes.
- `deriveNormalMap()` and `deriveRoughnessMap()` are **deterministic pure functions** of the color canvas — normal/roughness stay **linear**; only albedo is sRGB.
- `deriveRoughnessMap()` keeps transparent (non-garment) cells at the matte-cloth baseline (`200`) so a 3D material never inherits a hard alpha edge.
- `placementOf()` normalizes every placement into a `PiecePlacement` contract with `uv`, `mm`, `scale`, `mmPerPx`, `mirrored`.

## Verified

- `npx tsc --noEmit` passes; production build succeeds (`dist/index.html` 1,139.42 kB / 595.27 kB gzip).
- No new dependencies (`@resvg/resvg-js`, `playwright-core` pruned from `package.json`).
- Batch export produces exactly 4 PNGs per bake: `...-ALBEDO.png`, `...-UV-GUIDE.png`, `...-NORMAL.png`, `...-ROUGHNESS.png`.
- `scripts/verifyMatchBack.ts` regression test still passes (Phase 01 match-back geometry untouched).

## Known remaining scope for Phase 03

- Piece rectangles are **region slices of the flat-lay**, not seam-accurate shells; Phase 03 replaces the slicing rectangles with real pattern outlines and repacks around the mesh UVs.
- The normal map encodes the jacquard weave only — collar ribbing, crest relief and seam puckering are still flat in normal space.
- UV cages are axis-aligned rectangles; a 3D unwrap will need per-vertex UVs from the shell, not the bounding rect.

## User verdict & next action

> **Status:** `approved` — user instructed "execute the full plan" (2026-12-09). Atlas is the locked texture source for Phase 03 (Strategy 16). Any later change to approved work requires an explicit request.
