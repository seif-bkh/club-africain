---
id: "02"
title: "forma-3d Superellipse 4 mm Hollow Shell + Legacy Inverted SVG Crest (3D)"
target: "all-3d"
iteration: 2
status: "rejected"
user_verdict: "that's bad.. we are foing with another strategy. for now we are going to delete the current 3d models and add a studio section where we are going to experiment."
---

# Strategy 02 — `forma-3d` Superellipse Hollow Shell

## What Was Tried
Replaced elliptical torso cross-sections with a superellipse `|x/w|^4.6 + |y/d|^4.6 = 1`, hollowed to a 4 mm manifold shell (`WT=ok`), switched from cylindrical to planar front/back projections, added reversed back UV for name/number, and downloaded a vector crest from `logos-download.com`.

## Why It Failed
- **Still looked rigid/CAD-like:** Polyhedral CAD booleans (`forma-3d`) produced boxy mechanical seams and a floating neck ring instead of organic cloth drape (`subsurf` broke manifold invariants `NM=3, B=9`).
- **Inverted crest bug:** The downloaded 2018 vector crest had **inverted colors** (white banner with red script, sans-serif white `1920`, white-first stripes) and was **missing the silver star**.
- **Still wrong kits & straight lines:** Kept wrong mixed-season Umbro kits (sky-blue Away!) and simplified every hoop and pattern into straight lines.
- **Bundle bloat:** Inlined 4.15 MB including Three.js + `forma.wasm` before the 2D art was right.

## Lesson Learned
Get the 2D crest, true palette, and real organic details 100% approved first inside a dedicated 2D studio (`Strategy 03`), then move to UV maps and 3D only after approval. All legacy 3D files were deleted.
