---
id: "14"
title: "Photo-based match back with shared light-hoop registration and split numerals"
target: "home, away"
iteration: 13
status: "approved"
user_verdict: "that's magnificent m impressed for real. now just make the back motto straight without curves (just like the third) and that would be our last edit for the 2d section and we mark it as complete."
---

# Strategy 14: Home and Away match backs

## Approved outcome

The Home and Away rear now share the layout from the supplied match photo while keeping each kit's own cloth. Home uses its red shoulder above the first white hoop; Away keeps the silver shoulder panel and slate hoops. Both have:

- a small, level motto wordmark below the rear collar, baseline-aligned with no per-glyph rotation, matching the Third kit treatment;
- a full light hoop for the player name;
- tall near-black numbers with real diagonal ink cuts and the small CA monogram and star at each foot.

`Match back` is the default and exposes the editable shared nameset. `Shop back` keeps retail sponsor artwork separate instead of mixing it with the match print.

## Reference interpretation

- **Home match photo supplied by the user:** clean red shoulder, shallow rear collar, small white motto, condensed black names on the first light hoop and tall chamfered numbers. Visible red sleeve mane ends above a broad white sleeve band.
- **Away shop photograph `src/assets/refs/away-back.jpg`:** authoritative for the silver shoulder panel, first slate band, hoop rhythm and rear sleeve print. It is not used as proof of an Away match nameset; the requested transfer of the Home match layout determines that.
- The photo is angled, folded and partially occluded, so the layout is a normalized visual estimate. `LEFRI9I` / `17` are editable preview values. The outlined lettering comes from Barlow Condensed Bold (SIL OFL, license at `public/licenses/barlow-condensed-OFL.txt`) and is not claimed to be the manufacturer's proprietary font.

## Reproducible construction

1. **Rear spine.** `src/lib/matchBackMath.ts` maps normalized height `v` onto `y = 81 + 500v`. Five light hoops begin at `v = 0.138 + 0.198i` and are `0.092` high. Approved brush amplitude is `0.6`, with a gentle `2.4 sin(pi u)` back bow. Home paints white over red; Away paints silver over slate beneath its shoulder panel.
2. **Name.** Name cap height `34`, baseline `190.4`, maximum width `220`, centered at `x = 300`. Letter spacing uses each glyph's advance, and horizontal scaling only kicks in if the word exceeds the safe width.
3. **Numbers.** Height `222`, width limit `229`, top `208.4`. Each chamfered number outline is intersected with both half-planes outside `abs(y + 1.12x - b) / hypot(1, 1.12) < 1.4`, producing a true fabric-showing slit rather than a white overprint. The signature uses the crest's existing CA monogram paths plus a foil star.
4. **Motto.** Set as a level wordmark at `MATCH_BACK.mottoY`; no curved baseline and no tangent rotation.

## Verification

![Rendered Home match back on the left and Away match back on the right](../proofs/14-match-backs.jpg)

- Rendered Home/Away match backs and inspected them against the photo.
- Byte-identical render checks for Home front, Away front, Third front, and Third back.
- Browser check covers match/shop switching, shared nameset edits, nameset on/off, SVG/PNG downloads, Third isolation, and a 390 px viewport without document overflow.
- `scripts/verifyMatchBack.ts` checks deterministic hoops, ten slit silhouettes, centered editable numbers, name width fitting and the level motto.
- TypeScript and the production build pass.

## User verdict

> **Approved.** *"that's magnificent m impressed for real. now just make the back motto straight without curves (just like the third) and that would be our last edit for the 2d section and we mark it as complete."*

The straight-motto request was applied in this iteration. This closes the 2D phase.
