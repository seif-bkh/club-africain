# Club Africain — 2D → 3D Kit Workflow

> **Source of truth:** `Club-Africain-Design/` (approved 2D artwork + UV atlas)  
> **3D shell:** `3D-Kit/` (blank parametric watertight shirt, forma-3d)  
> **Goal:** textured, watertight 3D model of the 2026/27 Kelme trio — Home Officiel, Away Gris, Third Noir.

---

## 1. What you have now (after extraction)

| Folder | Zip | What it is | Stack |
|---|---|---|---|
| `Club-Africain-Design/` | `generate-club-africain-2d-shirts.zip` (1.8 MB, 83 files) | **Phase 01 complete + Phase 02 UV atlas.** 3 kits, crest, palette, brush hoops, lion sleeves, match/shop backs, `AtlasView` baker. | React + Vite + Tailwind, `forma-3d` present but unused for 3D |
| `3D-Kit/` | `3d-football-kit-design.zip` (191 KB, 16 files) | **Blank parametric shell.** Adult M raglan shirt, watertight manifold, 5 parts, multiview + orbit viewer, STL/GLB/3MF/OBJ export. No artwork, no UVs yet. | React + Vite + `forma-3d` WASM + Three.js |

Both zips are still at the repo root. Both folders are untracked (`git status` shows `?? 3D-Kit/` and `?? Club-Africain-Design/`).

### Key files

**2D side (`Club-Africain-Design/`)**
- `WORKFLOW.md` — the 8-stage photo-to-vector pipeline + Phase 02 atlas spec
- `src/lib/kits.ts` — `KITS_2627`: official colors, collars, sleeve construction, swatches, refs
- `src/components/JerseyFlatLay.tsx` — 600×640 flat-lay SVG (torso + sleeves + collar + sponsors)
- `src/lib/atlasLayout.ts` — atlas packing, `fitPiece`, `bakeAtlas`, normal/roughness derivation
- `src/components/AtlasView.tsx` — live UV sheet + **Bake All 4 Maps** + UV `.json` export
- `strategies/` — governance log (01–15). **15 (UV atlas) is `pending-review`.**

**3D side (`3D-Kit/`)**
- `src/lib/formaScript.ts` — parametric shirt math (torso `(v,θ)`, sleeve `(s,φ)`, G1 raglan seam)
- `src/data/kitStandard.ts` — Adult M standard (73.0 cm tall, 50.2 cm flat chest) + Ramanujan 2D→3D solver
- `src/lib/shirtModel.ts` — `buildShirt()` → GLB + watertight invariants
- `src/components/ShirtViewer.tsx` — Three.js viewer (currently forces blank white `MeshPhysicalMaterial`)
- `src/components/FlatPattern.tsx` — 5-piece raglan flat pattern (cm, for UV planning)

---

## 2. The one hard problem: UV mapping

The two projects don't share a coordinate system yet:

| | 2D artwork | 3D shell |
|---|---|---|
| Space | SVG units, `0 0 600 640`, **640 units = 730 mm** (`atlasLayout.ts`: `mmPerPx = (730/640)/scale`) | Forma scene, **Z-up, cm**, `totalHeight = 73.0 cm` ✅ same height |
| Parts | Torso front/back, sleeve L/R, collar, crest, fabric tiles (rect slices) | `torso`, `sleeve_r`, `sleeve_l`, `collar_rib`, `neck_tape` (watertight sheets) |
| UVs | Atlas islands with `uv {u0,v0,u1,v1}`, `mm`, `mirrored` in JSON | **None** — GLB exports geometry only |
| Construction | Home/Away = **set-in**, Third = **raglan** (`kits.ts`) | **Raglan only** ⚠️ mismatch for Home/Away |

Strategy 15 already lists this gap: *"Piece rectangles are region slices of the flat-lay, not seam-accurate shells; Phase 03 replaces the slicing rectangles with real pattern outlines and repacks around the mesh UVs."*

**Everything below is about closing that gap without re-drawing artwork.**

---

## 3. Recommended workflow (6 phases)

### Phase 0 — Freeze & align (no code, ~30 min)

1. **Approve Strategy 15** (or request tweaks) so the atlas is the locked texture source. Lock:
   - Palette: `KITS_2627[].defaultColors` in `kits.ts`
   - Rear edition: `match` vs `shop` (`RearEditionSelect`) — bake both if unsure
   - Resolution: **2048 px** for iteration, 4096 px for final
2. **Decide shell strategy** (pick one, record as Strategy 16):
   - **A — One raglan shell for all 3 kits (prototype, fastest).** Third matches exactly; Home/Away shoulder seams will sit slightly wrong but textures still read correctly. Good for first textured render.
   - **B — Two shells: raglan (Third) + set-in (Home/Away) (production).** Requires a new sleeve-root loop in `formaScript.ts`. More work, correct silhouette.
   - Recommendation: **A first, then B** if the prototype proves the texture pipeline.
3. **Accept the scale contract:** mesh measurements (`kitStandard.ts`) are truth for shape; 2D artwork is truth for print. The flat-lay torso (~286 units ≈ 326 mm wide) is stylized, not a tech pack — artwork will stretch ~10–15% to fit the 50.2 cm chest. Budget for it; verify with the checkerboard map (Phase 5).

### Phase 1 — Bake textures from 2D (already built, no new code)

```bash
cd Club-Africain-Design
npm install
npm run dev        # open the app → "Atlas" tab (default)
```

1. Choose **Pattern Pieces (9 Islands)** → kit (Home / Away / Third) → rear edition → **2048 px**.
2. Click **Bake All 4 Maps** → downloads:
   - `…-ALBEDO.png` — garment artwork only, transparent outside silhouette (sRGB)
   - `…-UV-GUIDE.png` — cages + `u/v` + `mm` + `⇋ MIRRORED` flags (do not apply to mesh)
   - `…-NORMAL.png` — Sobel jacquard normal (linear)
   - `…-ROUGHNESS.png` — cloth roughness, baseline 200 outside garment (linear)
3. Click **UV .json** → `…-uv-spec.json` with per-piece `uv`, `mm {w,h}`, `scale`, `mmPerPx`, `mirrored`.
4. Repeat for all 3 kits. Also bake **Six-Panel Atlas** once as a fallback (front/back full panels).

> Do not re-draw textures. The baker serializes the live `JerseyFlatLay` SVG — any palette edit in Kit Studio flows into the next bake automatically.

### Phase 2 — Adapt the 3D shell to Kelme construction

In `3D-Kit/src/lib/formaScript.ts` + `src/data/kitStandard.ts`:

1. **Collars (3 types, `kits.ts: collarType`):**
   - Home `v-insert` — red V + white mitered chevron insert
   - Away `v-rib` — solid silver-grey ribbed V
   - Third `polo-tipped` — red fold-over polo + white tipping
   - `collar_rib` is already a separate part — extend it to 3 variants (or 3 separate meshes swapped per kit).
2. **Sleeves (if Strategy B):** add a set-in seam loop (armhole chord, not raglan saddle) for Home/Away. Keep the G1 tangent-plane math — it generalizes.
3. **Keep watertight:** `buildShirt()` runs `strict: true` and reports `WT=ok NM=0`. Any new part must pass the same invariant check in `App.tsx`.
4. **Keep drape low for UV master:** use the existing **Smooth CAD Base** preset (`drapeIntensity: 0`) for the texture shell, then optionally re-enable drape for presentation. Drape distorts UVs.

### Phase 3 — Generate UVs (the bridge — pick one route)

**Route A — In-browser parametric UVs (recommended for prototype, no DCC):**

The shell already has clean parameters: torso `(v, θ)` and sleeve `(s, φ)` in `formaScript.ts`. Generate UVs from them:

- **Torso:** split at `θ = 0 / π` → front island + back island. Map `(v, θ)` → atlas `uv` rect from the JSON (`piece-*-front` / `piece-*-back`). Front/back meet at side seams.
- **Sleeves:** cylindrical unwrap `(s, φ)` → `piece-*-sleeveL/R` rects. Apply the **`mirrored` flip** for sleeve R (`translate(+w,0)·scale(-1,1)` in `atlasLayout.ts`).
- **Collar:** `(w, θ)` → `piece-*-collar` rect.
- **Scale:** use `mmPerPx` from the JSON so crest/sponsor sizes stay true in mm.

Implementation sketch: after `GLTFLoader.parse()` in `ShirtViewer.tsx`, assign `geometry.attributes.uv` per part from the same `(v,θ)/(s,φ)` grids used to build the sheets, then load the baked ALBEDO/NORMAL/ROUGHNESS as `THREE.Texture`s. No Blender needed.

**Route B — DCC unwrap (production quality):**

1. Export GLB from `3D-Kit` (`.glb` button in header).
2. Open in Blender → Smart UV Project / manual seams at side seams + underarm → apply `…-ALBEDO.png` (sRGB) + NORMAL/ROUGHNESS (linear, Non-Color).
3. Re-export GLB with textures embedded.

Route B gives cleaner seams but breaks the live parametric loop. Do A first; do B only if seams/stretch fail proofing.

### Phase 4 — Material & viewer integration

In `3D-Kit/src/components/ShirtViewer.tsx`, replace `applyFabricMaterial()` (currently blank white):

```ts
new THREE.MeshPhysicalMaterial({
  map: albedoTex,          // sRGB
  normalMap: normalTex,    // linear, normalScale ~1.0
  roughnessMap: roughTex,  // linear
  roughness: 1.0,          // modulated by map
  sheen: 0.35,             // keep existing knit sheen
  sheenRoughness: 0.72,
  side: THREE.DoubleSide,
})
```

- **Kit switcher:** Home / Away / Third buttons → swap texture set (3× ALBEDO/NORMAL/ROUGHNESS). Geometry stays; collar mesh swaps if Phase 2 produced 3 collars.
- **Crest & star:** baked in albedo for prototype. Later: separate TPU crest mesh + metallic star (`roughness 0.32`, `kits.ts` swatch) for real relief — normal map currently only encodes jacquard weave.
- **Keep** the studio rig (RoomEnvironment + key/fill/rim), multiview 4-up, and orbit controls — they already match the proofing needs.

### Phase 5 — Proofing (gates, not vibes)

1. **Visual 1:1:** 3D front/back/3-4 renders vs `Club-Africain-Design/src/assets/refs/*.jpg` (home-front, away-front, third-front, backs). Check: hoop continuity across side seams, lion head alignment across shoulder seam, numbers/motto not stretched, sleeve R not mirrored text.
2. **UV distortion:** apply the **Checker** map (`checkerboardCanvas`, 16×16) — squares must stay square; stretch > ~20% means re-seam or re-pack.
3. **Invariants:** `WT=ok NM=0`, `npx tsc --noEmit`, `npm run build` in both folders.
4. **Governance:** log as **Strategy 16** in `Club-Africain-Design/strategies/pending-review/` (template: `strategies/TEMPLATE.md`). **Do not self-approve** — wait for user verdict, then move to `approved/` or `rejected/`.

### Phase 6 — Export

- **Textured GLB** (web/AR): embedded ALBEDO + NORMAL + ROUGHNESS.
- **Geometry-only** STL/3MF/OBJ (print/CAD): existing header buttons, unchanged.
- **Turntable PNGs** from multiview for catalog proofing.

---

## 4. Per-kit checklist

| Kit | Shell | Collar | Texture notes |
|---|---|---|---|
| **Home Officiel** | Set-in (B) / raglan (A) | `v-insert` white chevron | Brush hoops (roughness 60%), lion front + mane back, JII + Ooredoo, Boga/Natilait, Wifak + Stil (shop) or nameset (match) |
| **Away Gris** | Set-in (B) / raglan (A) | `v-rib` silver | Silver/charcoal hoops, mono lion, silver shoulder panel on back |
| **Third Noir** | Raglan ✅ matches blank shell | `polo-tipped` red/white | Tonal scroll front + sleeves only, **back motif-free**, mono white badges, red motto |

---

## 5. Risks & known limits

1. **Raglan vs set-in** — biggest silhouette risk. Prototype with A, commit to B if shoulder seams look wrong.
2. **Flat-lay ≠ tech pack** — 2D artwork is stylized; expect mild stretch. Checkerboard map is the arbiter.
3. **Normal map is jacquard-only** — collar ribbing, crest relief, seam puckering are flat. Add relief meshes later if needed.
4. **Rejected paths to avoid:** Strategies 01/02 (naive forma solid/superellipse shells) — the current `formaScript.ts` G1 shell already supersedes them. Don't regress.
5. **Single-file builds** (`vite-plugin-singlefile`) — baked PNGs (2048 px × 4 maps × 3 kits) are too large to inline. Load them as external assets in `3D-Kit/public/textures/`, not via `?url` inlining.

---

## 6. Suggested next actions (in order)

1. Approve Strategy 15 → bake 2048 px pieces atlases for all 3 kits + JSON specs.
2. Strategy A prototype: parametric UVs (Route A) + textured `ShirtViewer` + kit switcher.
3. Proof (Phase 5) → Strategy 16 pending-review → user verdict.
4. If approved: Strategy B set-in shell + 3 collars → 4096 px final bake → GLB export.

*See `Club-Africain-Design/WORKFLOW.md` for the 2D pipeline and `3D-Kit/src/data/kitStandard.ts` for the 3D standard.*
