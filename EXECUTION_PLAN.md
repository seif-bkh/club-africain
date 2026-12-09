# Club Africain 3D — Execution Plan (Phases 0–6)

> Branch: `arena/287a0a68-club-africain` · Source: `WORKFLOW-3D.md`  
> Strategy: **A — one raglan shell + 3 texture sets** (prototype), then B (set-in) if needed.

## Phase 0 — Freeze & align ✅
- [x] Extract `3D-Kit/` + `Club-Africain-Design/` (commit `372e377`, pushed)
- [x] Approve Strategy 15 (UV atlas) — move `pending-review/15` → `approved/`, update `strategies/README.md`
- [x] Create Strategy 16 `pending-review` (textured raglan prototype, Route A UVs)
- [x] Lock palette: `KITS_2627[].defaultColors`; rear editions: `match` + `shop`; bake res: 2048 (4096 final)

## Phase 1 — Bake textures (runtime, never re-draw)
- [x] Merge 2D artwork into `3D-Kit/src/clubafricain/` (lib + data + components + refs)
- [x] `src/lib/kitTextures.ts`: hidden `JerseyFlatLay` pool → `bakeAtlas()` → ALBEDO/NORMAL/ROUGHNESS canvases → `THREE.Texture`
- [x] Kit switcher bakes per-kit `piecesLayoutFor(kitId)` at 2048px; PNG download buttons reuse `canvasToPng`
- [ ] Verify: albedo has zero UI burn-in, normal/roughness linear, sleeve R mirrored

## Phase 2 — Adapt shell (Strategy A)
- [x] Keep raglan shell for all 3 kits (Third exact; Home/Away seam offset accepted for prototype)
- [x] Collar via texture island (`piece-*-collar`) — no new geometry; 3 collar meshes deferred to Strategy B
- [x] Drape: keep `Smooth CAD Base` (0) for UV master; presentation drape optional
- [ ] Strategy B (future): set-in sleeve loop + 3 collar geometries in `formaScript.ts`

## Phase 3 — UV mapping (Route A: parametric)
- [x] `src/lib/kitUV.ts`: per-part UVs from position + atlas rects
  - torso: cylindrical `(θ, v)` → front/back islands (split at side seams)
  - sleeves: `(φ, s)` cylindrical → sleeve L/R islands (R mirrored)
  - collar: `(θ, w)` → collar island
- [x] Apply in `ShirtViewer` after `GLTFLoader.parse()` (geometry has no UVs from forma)

## Phase 4 — Material & viewer
- [x] Replace blank white with `MeshPhysicalMaterial(map, normalMap, roughnessMap, sheen)`
- [x] `App.tsx`: Home / Away / Third switcher + match/shop + wireframe + multiview/orbit preserved
- [x] Crest/star/sponsors baked in albedo (TPU relief deferred)

## Phase 5 — Proofing
- [x] `npx tsc --noEmit` + `npm run build` in `3D-Kit/`
- [x] Live preview: front/back/3-4 vs `Club-Africain-Design/src/assets/refs/*.jpg`
- [x] Checkerboard distortion check (UV guide); watertight `WT=ok NM=0`
- [x] Strategy 16 stays `pending-review` — user verdict required before `approved/`

## Phase 6 — Export
- [x] Geometry exports preserved (STL/GLB/3MF/OBJ via forma)
- [x] Texture PNG downloads (ALBEDO/NORMAL/ROUGHNESS per kit) + UV `.json` spec
- [ ] Textured GLB via `GLTFExporter` (future — needs embedded textures)

## File map (new/changed)
```
3D-Kit/src/clubafricain/{lib,data,components,assets}/  ← merged 2D artwork (source of truth: Club-Africain-Design/)
3D-Kit/src/lib/kitTextures.ts   ← runtime atlas baker → THREE textures
3D-Kit/src/lib/kitUV.ts         ← parametric UV generator (Route A)
3D-Kit/src/components/ShirtViewer.tsx  ← textured materials + UVs
3D-Kit/src/App.tsx              ← kit switcher + texture status + downloads
3D-Kit/index.html               ← Google Fonts for SVG text
Club-Africain-Design/strategies/approved/15-uv-texture-atlas.md  ← approved
Club-Africain-Design/strategies/pending-review/16-textured-raglan-prototype.md  ← new
```
