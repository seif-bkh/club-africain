# Strategy Archive — Club Africain 26/27 Kit Studio

This folder tracks **every modeling, branding, and pattern strategy tried across iterations** — what worked, what failed, why, exact parameters, measured metrics, and exact user verdicts.

## Governance Rule (Important)

> **Only the user decides whether a strategy is `approved` (successful) or `rejected` (failed).**

- Newly built strategies are ALWAYS added to **`pending-review/`** with `status: pending-review` and `user_verdict: PENDING`.
- Once the user responds in the next iteration (e.g., *"keep 11"*, *"11 failed, tweak the back mane"*, or *"re-open 08"*), the agent:
  1. Updates `status`, `user_verdict`, and `notes` inside that strategy's Markdown file.
  2. Moves the file into `approved/` or `rejected/` (or keeps it in `pending-review/` if further tweaks are requested).
  3. Updates the master index table below.

---

## Folder Structure

```text
strategies/
├── README.md            # This index & governance rule
├── TEMPLATE.md          # Standard template for new strategy records
├── approved/            # Strategies explicitly approved by the user
├── rejected/            # Strategies explicitly rejected/superseded by the user
└── pending-review/      # New strategies awaiting the user's verdict
```

---

## Master Index

| ID | Strategy | Target | Status | User Verdict (Verbatim Summary) | Key Outcome / Metric | File |
|---|---|---|---|---|---|---|
| `01` | Naive `forma-3d` solid loft + tube shirt | All 3 kits (3D) | `rejected` | *"the output is horribly awful"* | Inflated pill torso, wrong crest & kits | [`rejected/01-naive-forma-3d-solid-shirt.md`](rejected/01-naive-forma-3d-solid-shirt.md) |
| `02` | `forma-3d` superellipse hollow 4 mm shell | All 3 kits (3D) | `rejected` | *"that's bad.. we are foing with another strategy"* | Watertight shell, but still stiff 3D & wrong 24/25–25/26 kits | [`rejected/02-forma-3d-superellipse-hollow-shell.md`](rejected/02-forma-3d-superellipse-hollow-shell.md) |
| `03` | 2D Atelier + true 26/27 Kelme trio + silver-star crest + traced brush hoops | Crest, Palette, Home/Away hoops | `approved` | *"good, fix the texture of the third kit and generate the back of all three kits"* | Real 26/27 catalog, silver-star SVG crest, 160-pt traced hoops | [`approved/03-2d-atelier-crest-palette-brush-hoops.md`](approved/03-2d-atelier-crest-palette-brush-hoops.md) |
| `04` | Sparse HarfBuzz-shaped Amiri Arabic words | Third kit texture | `rejected` | *"the third kit's texture is still not there"* | Only ~11 words; buried under dark shading overlays | [`rejected/04-third-sparse-arabic-harfbuzz.md`](rejected/04-third-sparse-arabic-harfbuzz.md) |
| `05` | Dense allover embossed Arabic script grid | Third kit texture | `rejected` | *"the arabic letters should be well written at least..."* | Triple-offset emboss smeared small rotated glyphs into noise | [`rejected/05-third-dense-embossed-arabic.md`](rejected/05-third-dense-embossed-arabic.md) |
| `06` | Hand-composed large Arabic words + swashes | Third kit texture | `rejected` | *"forget about the arabic letters, it would be awful anyways"* | Pivot away from literal font lettering to pure graphic shapes | [`rejected/06-third-composed-arabic-script.md`](rejected/06-third-composed-arabic-script.md) |
| `07` | Small geometric ornamental shapes | Third kit texture | `rejected` | *"this one is better but it's not so close to the original design"* | Too small, sparse, and geometric vs. real shirt | [`rejected/07-third-geometric-ornamental-shapes.md`](rejected/07-third-geometric-ornamental-shapes.md) |
| `08` | Procedural variable-width tapered ribbon field | Third kit texture | `rejected` | *"okay one last hard try to make it even closer..."* | Right luminance mean (33.1 vs 31.3), wrong isolated forms | [`rejected/08-third-procedural-tapered-ribbons.md`](rejected/08-third-procedural-tapered-ribbons.md) |
| `09` | Photo-fitted corner-aware cubic Bézier knot + staggered lattice + union masks | Third kit texture | `approved` | *"i love this. keep it as is."* | **0.90 IoU**, local ΔL `23.9` vs `21.8` (LOCKED — untouched) | [`approved/09-third-photo-fitted-cubic-contours.md`](approved/09-third-photo-fitted-cubic-contours.md) |
| `10` | Hand-drawn `FELINE_DARK_SHAPES` / `FELINE_MID_SHAPES` paths | Home & Away shoulders | `rejected` | *"supposed to be a lion-like shadow. refetch... do the same as u did above"* | Generic invented arcs; looked nothing like the actual lion head | [`rejected/10-sleeve-hand-drawn-feline-paths.md`](rejected/10-sleeve-hand-drawn-feline-paths.md) |
| `11` | Photo-fitted 3-tone lion head (front) & flowing mane (back) + affine registration | Home & Away shoulders | `pending-review` | **PENDING USER DECISION** | Front **0.882 IoU** (`L 62.8/111.4/177.1` vs `67.7/113.3/173.0`), Back **0.825 IoU** | [`pending-review/11-sleeve-photo-fitted-lion-cubic-contours.md`](pending-review/11-sleeve-photo-fitted-lion-cubic-contours.md) |
| `12` | Brush Edge Roughness locked at **60%** | Home & Away hoops | `approved` | *"Brush Edge Roughness = 60% is good. (home and away_"* | Default `brushAmplitude: 0.6`, ✓ marker in studio | [`approved/12-brush-edge-roughness-60.md`](approved/12-brush-edge-roughness-60.md) |
| `13` | Back-panel separation (crescent yoke, downward rear neckline, lower rear mane) + motif-free Third back | Home, Away, Third | `pending-review` | **PENDING USER DECISION** | Away motto `1.4:1` → **3.26:1**; Third rear std **3.70** (no motif) | [`pending-review/13-back-panel-separation-third-motif-free.md`](pending-review/13-back-panel-separation-third-motif-free.md) |
| `14` | Match-photo rear hoop layout with cut numerals and level motto | Home & Away backs | `approved` | *"that's magnificent m impressed for real. now just make the back motto straight without curves (just like the third) and that would be our last edit for the 2d section and we mark it as complete."* | Shared rear proportions; level motto; distinct match and shop editions | [`approved/14-photo-based-match-back-layout.md`](approved/14-photo-based-match-back-layout.md) |
| `15` | UV Texture Atlas — production color map, mm/mirror metadata UVs, batch bake | All kits (3D readiness) | `approved` | *"execute the full plan"* | Clean albedo (no UI burn-in), `Bake All 4 Maps`, full `uv/mm/mirrored` spec | [`approved/15-uv-texture-atlas.md`](approved/15-uv-texture-atlas.md) |
| `16` | Textured raglan prototype — runtime atlas bake + parametric UVs on forma shell (Strategy A) | All kits (3D) | `pending-review` | **PENDING USER DECISION** | One shell + 3 texture sets; Route A UVs; textured viewer | [`pending-review/16-textured-raglan-prototype.md`](pending-review/16-textured-raglan-prototype.md) |

---

## 2D Phase — Complete

The 2D identity, palette, crest, kit artwork, Home & Away shoulders and all three match backs are approved for this phase. The studio moves to the planned texture-atlas phase; any later change to approved work requires an explicit request.

## Upcoming Planned Strategies (Not Started)

- **`16`** — Textured raglan prototype (Strategy A) — in progress, pending review.
- **`17`** — Set-in shell + 3 collar geometries (Strategy B) — after 16 is approved.
