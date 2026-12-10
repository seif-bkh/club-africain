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

## Phase 7 — Dimension alignment ✅ (correction pass, `e726da6`)

The user rejected the first textured render: *"the dimensions of both design and 3d kit
should be aligned"*. Diagnosing it properly found three faults, only one geometric.

### What was measured

| | design (flat-lay) | shell (built) |
|---|---|---|
| W/H of the whole outline | 1.010 | 0.831 |
| torso half-width ÷ height | 0.271 | 0.274 |
| chest half-width | 18.32 cm | 19.70 cm |
| front-to-back depth | 25.5 cm | 25.4 cm |

The **torso was already within 1.4 %**, so the silhouette gap is not a width defect: the
flat-lay splays the sleeves out flat from the armpit, the shell hangs them at 18.8°
abduction. Inflating the chest to match the outline needs +23 % width (a 125 cm jersey),
which wrecks the torso *and* breaks the forma shell maths
(`self-intersecting surface on sleeve_r` above ~+28 %).

The real defects were in the artwork plumbing:

| island | u/cm | v/cm | verdict |
|---|---|---|---|
| torso-front | 7.10 | 7.53 | ~2× too wide vs its height |
| collar-strip | 13.38 | 17.97 | 34 % stretched |
| neck-tape | 9.43 | 17.87 | 89 % stretched |
| sleeve | 9.32 | 8.30 | 12 % off |

### What changed

- [x] **`src/lib/kitScale.ts`** — one scale for both files, anchored on the body length
      both already state: hem row 598 and HPS row 56 over 73.0 cm ⇒ **7.4247 units/cm**.
      Islands are packed from crops by one constant, so `rect` aspect equals crop aspect.
- [x] **Isotropy** — torso artwork now measures **1.00** (was 1.89–2.01). Every island
      is derived from its crop instead of hand-typed, so the compositor's aspect-fit is
      an identity and nothing can stretch.
- [x] **Collar / tape un-rotated** — ring angle now drives the long axis, band height the
      short one. The old mapping fed angle→u and height→v, turning the print 90°, which
      is what read as a smeared scarf.
- [x] **Sleeve hoops** — `v` comes from **world height** (the torso's own calibration),
      not from distance along the tilted sleeve axis, and the sleeve samples the torso's
      flank band. A hoop now lands at the same `v` on both, so stripes continue across
      the raglan seam by construction. The old mapping produced a sunburst.
- [x] **Chest 50.2 → 48.6 cm flat** so the projected half-width matches the drawing.
- [x] **`tools/conformance.mjs`** — the acceptance test. Fails outside 8 %.
- [x] **`tools/uv-audit.mjs`** — per-island artwork density, the check that would have
      caught this the first time.

### Conformance

```
DIMENSION              DESIGN      SHELL     ERROR
chest half-width         18.5 cm   19.1 cm     3.3%
front-to-back depth      25.5 cm   24.6 cm    -3.4%
body width @ 40cm        35.8 cm   38.1 cm     6.4%
                                          -> PASS (tol 8%)
```

Integrity unchanged: all five parts `WT=ok NM=0`, UVs NaN-free and in range.

### Still open

- [ ] **Sleeve silhouette convention.** The drawing's splayed-sleeve outline cannot be
      reproduced by a hanging garment without lying about the chest. Confirmed with the
      user that a shared real-world scale wins over a matched outline. A second "laid
      flat" render would let the two outlines be diffed 1:1 if wanted.
- [ ] Collar band is 7.8 cm against ~9.7 cm of print in its crop (rib stretch, accepted).
- [ ] Neck tape is 2.0 cm against 4.8 cm of print — the forma ribbon is thin; widening it
      is geometry work in `formaScript.ts`, not UV work.

---

## Known limitations (accepted for the prototype)

1. **Home / Away wear the raglan shell** — the approved flat-lays draw set-in sleeves,
   so the sleeve art is re-framed for a raglan tube rather than copied 1:1.
2. **Side seam** — the torso islands meet at the side seam; a real jersey has a seam
   there too, but the sprite's hoop phase is continuous across it, so a hairline
   mismatch is possible at high zoom. Mitigated by the silhouette-scaled `u`.
3. **Trim geometry** — collar and neck tape are still the forma ribbons; the visible
   collar *shape* is Strategy B work. The tape is 2.0 cm where the print offers 4.8 cm,
   because the ribbon itself is that thin.
5. **Sleeve outline** — the flat-lay draws the sleeves splayed out flat; the shell hangs
   them at their abduction angle, so the two outlines differ by ~18 % in W/H while the
   torso, chest and depth agree within a few percent. Deliberate: see Phase 7.
4. **No live browser check in this environment** — `proof/*.png` is the visual gate.

## File map (new / changed)

```
3D-Kit/src/clubafricain/{lib,data,components,assets}/  ← merged 2D artwork (truth: Club-Africain-Design/)
3D-Kit/src/clubafricain/components/KitTextureSource.tsx ← approved artwork, re-framed as a bakeable sprite
3D-Kit/src/lib/kitScale.ts      ← THE shared scale (drawing units ⇄ cm ⇄ atlas)
3D-Kit/src/lib/kitUV.ts         ← Route A parametric UVs + atlas islands / crops
3D-Kit/src/lib/glbUV.ts         ← writes TEXCOORD_0 into a GLB copy
3D-Kit/src/lib/kitTextures.ts   ← hidden pool → atlas → THREE textures (memoised)
3D-Kit/src/lib/fontEmbed.ts     ← brand faces as data URIs for the rasteriser
3D-Kit/src/components/SpritePool.tsx   ← off-screen SVG pool
3D-Kit/src/components/ShirtViewer.tsx  ← per-part fabric material factory
3D-Kit/src/App.tsx             ← kit switcher, UV injection, bake status
3D-Kit/tools/conformance.mjs   ← acceptance test: shell vs drawing, 8% tolerance
3D-Kit/tools/uv-audit.mjs      ← per-island artwork density (catches stretching)
3D-Kit/tools/                  ← offline proof harness + probes
3D-Kit/proof/                  ← proof sheets, atlases, UV'd GLB
Club-Africain-Design/strategies/approved/15-uv-texture-atlas.md
Club-Africain-Design/strategies/pending-review/16-textured-raglan-prototype.md  ← awaits verdict
```
