---
id: "01"
title: "Naive forma-3d Solid Elliptical Loft + Tube Sleeves (3D)"
target: "all-3d"
iteration: 1
status: "rejected"
user_verdict: "nice try but the output is horribly awful.. make sure you do the right math to get a shirt and make sure the logo is correct and the details as well.. m disappointed"
---

# Strategy 01 — Naive `forma-3d` Solid Loft Shirt

## What Was Tried
Built a solid elliptical `loft()` torso (16 segments, inflated pillow cross-section), intersected angled `tube()` cylinders for sleeves, dropped a `torus()` ring at the neck, and wrapped a canvas texture cylindrically in a Three.js `onBeforeCompile` shader.

## Why It Failed
- **Geometry:** Looked like an inflated solid mannequin/bottle with stuck-on pipes, not a tailored football shirt (no flat chest/back panels, closed bottom, capped sleeves, chunky torus collar).
- **Wrong crest:** Invented a fake shield with a Tunisian crescent & star and plain `"CA"` text instead of the real striped shield with `النادي الإفريقي`, `1920`, and basket-weave `CA`.
- **Wrong kits & sponsors:** Mixed 24/25 Home, 25/26 sky-blue Away, and 26/27 Third; omitted `JII`, `Boga`, `Natilait`, `Wifak Bank`, and `Stil`.
- **Distortion:** Cylindrical UV wrapping stretched chest badges and drew ruler-straight hoops.

## Lesson Learned
Never attempt 3D modeling or cylindrical decal wrapping before pulling actual live product photos from `clubafricain.com/shop` and verifying the true 2D design assets.
