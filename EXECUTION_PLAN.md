# Club Africain 3D — Execution Plan (Phases 0–6)

> Branch: `arena/287a0a68-club-africain` · Source: `WORKFLOW-3D.md`
> Strategy: **A — one raglan shell + 3 texture sets** (prototype), then B (set-in) if needed.

Status legend: ✅ done and verified · 🟡 done, needs a user verdict · ⬜ not started

---

## Phase 0 — Freeze & align ✅

- [x] Extract `3D-Kit/` + `Club-Africain-Design/` (commit `372e377`, pushed)
- [x] Approve Strategy 15 (UV atlas) — `pending-review/15` → `approved/`, `strategies/README.md`
- [x] Create Strategy 16 `pending-review` (textured raglan prototype, Route A UVs)
- [x] Lock palette: `KITS_2627[].defaultColors`; rear editions `match` + `shop`; bake 2048 (4096 final)

## Phase 1 — Bake textures (runtime, never re-draw) ✅

- [x] Merge 2D artwork into `3D-Kit/src/clubafricain/` (lib + data + components + refs)
- [x] `components/SpritePool.tsx` — hidden `KitTextureSource` pair per kit, mounted in
      `App.tsx`; **the single source of truth for the bake**
- [x] `lib/kitTextures.ts` — `bakedKit(kitId, 2048)` → serialize → rasterise → island
      composite → albedo / normal / roughness canvases → `THREE.Texture`; memoised per
      kit so orbiting never re-bakes
- [x] `lib/fontEmbed.ts` — brand faces inlined as `data:` URIs. **This was a real bug**:
      an SVG rasterised through `<img>` cannot fetch `@import`/`url()` fonts, so the
      Kelme / ooredoo / J.I / LEFRI91 lettering silently fell back to system faces
- [x] Sleeve R is a true mirror of L (shared `RAGLAN_*_D` clips in `clubafricain/lib/kits.ts`)

## Phase 2 — Adapt shell (Strategy A) ✅

- [x] Keep the raglan shell for all 3 kits (Third exact; Home/Away seam offset accepted)
- [x] Collar via texture island — no new geometry
- [ ] Strategy B (future): set-in sleeve loop + 3 collar geometries in `formaScript.ts`

## Phase 3 — UV mapping (Route A: parametric) ✅

- [x] `lib/kitUV.ts` — per-part UVs from raw POSITION, no dependency on forma UVs
  - torso: front/back islands split at the side seams, `u` from **orthographic width
    scaled to the flat-lay silhouette** (not arc length), so crest / sponsors keep
    photo scale and the hoop edge lands on the seam
  - sleeves: principal-axis unwrap, `v` 1 at the raglan seam → 0 at the cuff
  - collar + neck tape: ring-angle `u`, per-angle height band `v`
- [x] `lib/glbUV.ts` — `injectParametricUVs()` rewrites a GLB copy's TEXCOORD_0
- [x] `bucketIndex()` clamp guard: `atan2` returns exactly `-π` at the collar seam
      vertex, which produced index `n` → `undefined` → NaN UVs (fixed)
- [x] Sleeve crops widened to the **raglan** box `{40,240,68,300}` / `{360,560,68,300}`
      so the island no longer samples the flat-lay's set-in panel
- [x] Collar / tape crops retargeted at dedicated sprite swatches (they used to sample
      torso hoops, which is why the collar looked like a striped scarf)

## Phase 4 — Material & viewer ✅

- [x] `ShirtViewer` — texture-aware material factory: one atlas, **per-part** fabric
      tuning (matte rib collar, twill tape, satin dry-brush body), plus normal +
      roughness maps and `normalScale` for the jacquard relief
- [x] `App.tsx` — Home / Away / Third switcher, "Club Africain artwork" toggle
      (clay preview fallback), parametric UV injection re-run on every forma rebuild,
      live `UV n parts · n verts` + bake stats readout
- [x] Untextured geometry still feeds the STL / 3MF / OBJ exports unchanged
- [ ] Textured GLB export via `GLTFExporter` (needs the atlas embedded)

## Phase 5 — Proofing 🟡

- [x] `npx tsc --noEmit` clean; `npm run build` clean
- [x] `tools/` offline harness — `run-proof.mjs` (esbuild bundle) → `proof.mjs`
      (resvg atlas composite + orthographic z-buffer rasteriser, checker-atlas debug
      mode) → `proof/<kit>-proof.png` 4-view sheet + `proof/<kit>-atlas.png`
- [x] Checker-UV pass confirmed the mapping is geometrically right (hoops horizontal on
      front/back, wrapping the sides; sleeve frame upright)
- [ ] Live preview sign-off against `Club-Africain-Design/src/assets/refs/*.jpg`
      (no browser in the sandbox — needs the user's eyes)
- [ ] Strategy 16 stays `pending-review` until the user approves the textured raglan

## Phase 6 — Export ⬜

- [x] Geometry exports preserved (STL / GLB / 3MF / OBJ via forma)
- [x] Atlas PNG download + UV `.json` spec
- [ ] Textured GLB (embedded atlas, separate from the geometry exports)

---

## Known limitations (accepted for the prototype)

1. **Home / Away wear the raglan shell** — the approved flat-lays draw set-in sleeves,
   so the sleeve art is re-framed for a raglan tube rather than copied 1:1.
2. **Side seam** — the torso islands meet at the side seam; a real jersey has a seam
   there too, but the sprite's hoop phase is continuous across it, so a hairline
   mismatch is possible at high zoom. Mitigated by the silhouette-scaled `u`.
3. **Trim geometry** — collar and neck tape are still the forma ribbons; the visible
   collar *shape* is Strategy B work.
4. **No live browser check in this environment** — `proof/*.png` is the visual gate.

## File map (new / changed)

```
3D-Kit/src/clubafricain/{lib,data,components,assets}/  ← merged 2D artwork (truth: Club-Africain-Design/)
3D-Kit/src/clubafricain/components/KitTextureSource.tsx ← approved artwork, re-framed as a bakeable sprite
3D-Kit/src/lib/kitUV.ts         ← Route A parametric UVs + atlas islands / crops
3D-Kit/src/lib/glbUV.ts         ← writes TEXCOORD_0 into a GLB copy
3D-Kit/src/lib/kitTextures.ts   ← hidden pool → atlas → THREE textures (memoised)
3D-Kit/src/lib/fontEmbed.ts     ← brand faces as data URIs for the rasteriser
3D-Kit/src/components/SpritePool.tsx   ← off-screen SVG pool
3D-Kit/src/components/ShirtViewer.tsx  ← per-part fabric material factory
3D-Kit/src/App.tsx             ← kit switcher, UV injection, bake status
3D-Kit/tools/                  ← offline proof harness + probes
3D-Kit/proof/                  ← proof sheets, atlases, UV'd GLB
Club-Africain-Design/strategies/approved/15-uv-texture-atlas.md
Club-Africain-Design/strategies/pending-review/16-textured-raglan-prototype.md  ← awaits verdict
```
