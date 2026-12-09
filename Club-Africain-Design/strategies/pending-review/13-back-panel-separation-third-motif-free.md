---
id: "13"
title: "Back-panel separation (Home & Away) + motif-free Third back"
target: "home, away, third"
iteration: 11
status: "pending-review"
user_verdict: "PENDING"
---

# Strategy 13 — Back-panel separation & motif-free Third back

> **Status:** `pending-review` — awaiting the user's verdict.

The later [match-photo version](14-photo-based-match-back-layout.md) replaces this record's Home/Away crescent construction in the studio. The Third rear remains motif-free. This is a change in implementation, not a user approval or rejection of this record.

## Reported defects
1. *"for the back on top of the home and away kits it should be fixed because it got
   mixed with the front design."*
2. *"for the third kit it shouldn't get motif for the back side."*

## Root causes found
| # | Defect | Cause |
|---|---|---|
| 1 | Home rear read as one solid red mass identical to the front | The front's full-width shoulder band (`y 52–146`, `skipTop`) was re-used on the back **and** the crescent yoke was painted over it in the same red. |
| 2 | Rear neckline looked like the front V | Both rear collar branches drew `M226 75 Q300 56 374 75` — a curve bowing **upward**, which is the front shoulder/V geometry. A back neckline must dip **down**. |
| 3 | Rear sleeves carried the front's arch band | `FRONT_SLEEVE_ARCH_CUTOFF_L/R` was applied on both sides, stamping the front's semicircular white cutoff over the rear mane. |
| 4 | Third rear carried the knot motif | `BACK_TONAL_ART` was rendered on the rear torso and both raglan sleeves at `0.54` strength. |
| 5 | Away rear motto unreadable | White ink (`L≈247`) on the silver yoke (`L≈204`) measured **1.4:1**. |

## Fixes applied
- **Rear yoke is now its own panel.** `BACK_YOKE_D` is a stitched crescent
  (`M150 58 L450 58 C446 112 382 152 300 152 C218 152 154 112 150 58 Z`) with a brushed
  edge plus a dashed topstitch seam. On the back the front's shoulder band is **omitted
  entirely** — the yoke supplies the top colour, and every hoop below it keeps the front's
  rhythm so the garment still lines up side-to-side.
- **Rear neckline rebuilt.** `BACK_NECK_BAND_D` dips down at centre
  (`M226 70 Q300 90 374 70 L374 82 Q300 102 226 82 Z`) with a ribbed fill and an inner
  neck tape. Jock tag moved to `y 104`, motto to `y 130`, both inside the yoke.
- **Rear sleeves separated.** `BACK_SLEEVE_ARCH_CUTOFF_L/R` sits ~48 px lower so the mane
  runs down the sleeve as in `4.jpg`; on Away it is filled with the sleeve's own slate so
  the locks flow straight into the cuff instead of hitting a front-style white band.
- **Third back is motif-free.** The knot renders only when `side === "front"`, on the
  torso *and* both raglan sleeves. `BACK_TONAL_ART` and `backPrintStrength` were removed
  from the render path.
- **Away motto ink** changed to `#2C313A` on the silver yoke.

## Verification (rendered, measured)
| Check | Result |
|---|---|
| Default brush amplitude | `0.6` (60%) ✓ |
| Away rear motto contrast | `1.4:1` → **`3.26:1`** |
| Third rear lower panel (`y 420–520`) | mean `L 19.8`, **std `3.70`** — jacquard + shading only, no motif |
| Home rear yoke centre (`y 130`) | `#CB2B32` red — white motto legible |
| All six panels re-rendered | front designs unchanged apart from the approved 60% edge |
| `npx tsc --noEmit` | pass |

## Known limitations
- The Home rear yoke is red like the front's shoulder area — that is correct for a hooped
  shirt; the separation now comes from the crescent seam, the downward neckline and the
  lower mane rather than from a colour change.
- The Away motto is intentionally a subtle garment print; `3.26:1` is legible at studio
  zoom but remains low-contrast at thumbnail size, matching the real shirt.

## User Verdict & Next Action
> **Status:** `pending-review` — tell me whether to move this to `approved/`, or which
> part of the rear yoke / neckline / mane length still needs adjusting.
