# 2D Phase — Final Sign-off

**Status: COMPLETE** · Last edit: straight rear motto on Home & Away.

## Final change
`MATCH_BACK.mottoRise` was removed and `MatchBackPrint` now renders the motto through
`layoutMatchLetters` with no `rise`, so every glyph shares one baseline at
`MATCH_BACK.mottoY` with zero rotation — the same flat treatment as the Third kit.

The rear motto reads `Beyond the last breath` on all three kits, level and baseline-aligned.

## Approved deliverables
- 2026/27 Kelme Home, Away Gris and Third Noir fronts and backs, colour-accurate and editable.
- Crest Lab: 11-layer official crest with metallic star, vector and PNG export.
- True Palette with D65-calibrated swatches and CSS/JSON token export.
- Home & Away photo-fitted lion shoulders and flowing rear mane.
- Third front photo-fitted cubic knot; Third back intentionally motif-free.
- Match backs (Home/Away): continuous shoulder, level motto, name hoop, diagonal-cut numbers with CA signature, optional editable nameset; separate Shop-back edition.
- Brush Edge Roughness default pinned at the approved **60%**.

## Verification
- `scripts/verifyMatchBack.ts` — repeatable hoops, ten slit numerals, centered numbers, name fit, **level motto**.
- Render check — Home/Away fronts and Third front/back unchanged by this edit.
- `npx tsc --noEmit` and `npm run build` pass.

## Files touched in the final edit
- `src/lib/matchBackMath.ts`
- `src/components/MatchBackPrint.tsx`
- `scripts/verifyMatchBack.ts`
- `WORKFLOW.md`
- `strategies/approved/14-photo-based-match-back-layout.md`
- `strategies/README.md`

## Next phase
Phase 02 — pattern-piece UV texture atlas. No further changes to the 2D work unless requested.
