---
id: "10"
title: "Home & Away Shoulders: Hand-Drawn FELINE_DARK_SHAPES / FELINE_MID_SHAPES Paths"
target: "home, away"
iteration: 3
status: "rejected"
user_verdict: "now for the home and away kit on the shoulders, that motif is supposed to be a lion-like shadow. refetch the original kits and do the same as u did above."
---

# Strategy 10 — Hand-Drawn `FELINE_*_SHAPES` Shoulder Paths (Home & Away)

## What Was Tried
Eyeballed ~26 dark SVG paths (`FELINE_DARK_SHAPES`) and ~10 mid-tone paths (`FELINE_MID_SHAPES`) inside `src/lib/organicPatterns.ts` on a `0..160 × 0..140` box, rotated `±37°` onto both front AND back sleeves of the Home and Away flat-lays.

## Why It Failed
- Looked like vague abstract dark slashes rather than the unmistakable **half-profile roaring/staring lion head** on the actual 26/27 jersey shoulders.
- Incorrectly reused the same lion-head paths on the **back** sleeves, whereas the real rear sleeve (`4.jpg`) carries **long, spiky, flowing flame-like mane locks** rather than a second face.
- Missed discovering the dead-flat neutral white-background studio flat-lays (`kids_home.jpg`, `kids_away.jpg`) available directly on `clubafricain.com/shop`.

## Replaced By
- **Strategy 11** (`pending-review/11-sleeve-photo-fitted-lion-cubic-contours.md`) — awaiting user review.
- Unused `FELINE_DARK_SHAPES` and `FELINE_MID_SHAPES` arrays were removed from `src/lib/organicPatterns.ts`.
