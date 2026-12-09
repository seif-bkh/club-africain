---
id: "08"
title: "Third Kit: Procedural Variable-Width Tapered Ribbon Field (Catmull-Rom)"
target: "third"
iteration: 8
status: "rejected"
user_verdict: "okay one last hard try to make it even closer, examine the pattern well, describe it in words then try to find a similar mathematical equation that makes it close. take the visible part [...] and try to put it and imitate it mathematically with fine geometry."
---

# Strategy 08 — Procedural Variable-Width Tapered Ribbons (Third Kit)

## What Was Tried
Built a parametric Catmull-Rom centreline + width-profile generator (`14` calligraphic ribbon primitives), packed them with a 2-pass staggered jittered grid (`~100+` strokes), and calibrated the greyscale histogram mean to match the official macro (`33.1` vs `31.3`, ground `#0B0D0F`).

## Bugs Caught During Iteration
- Initial tangent computation cancelled to zero (`h(...) - px === 0`) — fixed via finite differences.
- Width profile was normalized `0..1` without scaling by `belly` width — fixed with per-stroke `belly: 26..40`.

## Why It Still Fell Short
- Even with matching luminance mean (`33.1` vs `31.3`), **randomly scattered isolated ribbons looked like tribal curls**, missing the **coherent interlocking knots, angular diamond/triangular inner cut-outs, and counter-shapes** actually visible in the real launch photo.
- Directly motivated **Strategy 09** (photo-fitted cubic Bézier contours), which succeeded and got approved!

## Lesson Learned
Matching histogram statistics alone is never enough — **structural topology** (how bands interlock and form negative space) must be measured directly from the reference photograph.
