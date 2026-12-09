---
id: "16"
title: "Phase 03: Textured raglan prototype — runtime atlas bake + parametric UVs on forma shell (Strategy A)"
target: "3d-mesh, atlas, home, away, third"
iteration: 16
status: "pending-review"
user_verdict: "PENDING"
source_references:
  - "https://clubafricain.com/shop"
files_touched:
  - "3D-Kit/src/clubafricain/** (merged 2D artwork)"
  - "3D-Kit/src/lib/kitTextures.ts"
  - "3D-Kit/src/lib/kitUV.ts"
  - "3D-Kit/src/components/ShirtViewer.tsx"
  - "3D-Kit/src/App.tsx"
---

# Strategy 16 — Phase 03 Textured Raglan Prototype (Strategy A)

> **Status:** `pending-review` — awaiting the user's verdict.

## Hypothesis & Approach

Reuse the approved 2D SVG layers (`JerseyFlatLay`) as the **sole texture source** — never re-draw. Merge the 2D artwork into `3D-Kit`, bake the 9-island pieces atlas at runtime in the browser (`bakeAtlas()` → ALBEDO/NORMAL/ROUGHNESS canvases → `THREE.Texture`), and generate per-part parametric UVs (Route A) from mesh position. One raglan shell for all 3 kits (Third exact; Home/Away set-in offset accepted for prototype).

## Mathematical / Technical Details

- **Bake:** `piecesLayoutFor(kitId)` at 2048px; `scale = min(cellW/srcW, cellH/srcH)`; `mmPerPx = (730/640)/scale`; sleeve R mirrored (`translate(+w,0)·scale(-1,1)`).
- **UVs (Route A):** torso cylindrical `(θ, v)` → front/back islands; sleeves `(φ, s)` → sleeve L/R; collar `(θ, w)` → collar island. Rects from `atlasLayout.ts` + `uv-spec.json` contract (`uv`, `mm`, `mirrored`).
- **Material:** `MeshPhysicalMaterial(map=sRGB, normalMap=linear, roughnessMap=linear, sheen=0.35)`.
- **Shell:** unchanged `formaScript.ts` G1 raglan (watertight `WT=ok NM=0`); drape 0 for UV master.

## Objective Metrics

- Silhouette IoU: N/A (shell unchanged from blank prototype).
- Tonal / luminance: albedo is byte-identical to approved 2D SVG layers (no re-draw).
- Asset size / bundle impact: +~500 KB (2D artwork + refs) — single-file build ~1.5 MB.
- Determinism: `bakeAtlas()` deterministic given palette + rear edition.

## What Worked

- Runtime bake reuses Strategy 15 code path verbatim — zero texture drift.
- Parametric UVs need no DCC; kit switcher swaps texture sets live.

## Known Limitations / Risks

- Home/Away are set-in in reality; raglan shell seam sits ~2–3 cm off. Strategy B (set-in loop + 3 collar geometries) deferred.
- Normal map is jacquard-only; crest/star relief flat.
- Flat-lay is stylized (not tech pack) — expect 10–15% stretch; checkerboard map is arbiter.

## User Verdict & Next Action

> **Status:** `pending-review` — awaiting user verdict.  
> *(Tell me to mark `approved` (proceed to Strategy B set-in) or request tweaks.)*
