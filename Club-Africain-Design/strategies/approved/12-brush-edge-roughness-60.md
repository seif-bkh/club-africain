---
id: "12"
title: "Brush Edge Roughness locked at 60% for Home & Away hoops"
target: "home, away"
iteration: 11
status: "approved"
user_verdict: "Brush Edge Roughness = 60% is good. (home and away_"
---

# Strategy 12 — Brush Edge Roughness = 60%

## Decision
The optically traced hoop contours from `DSC00113.jpg` were correct in shape, but the
full `1.0` amplitude over-exaggerated the torn bristle edge once rendered at garment scale.
The user dialled the studio slider to **60%** and approved it.

## Implementation
`DEFAULT_PATTERN_PARAMS.brushAmplitude` in `src/components/JerseyFlatLay.tsx` is now `0.6`.

- Applies to **Home and Away** hoops only (the Third kit uses photo-fitted cubic contours).
- `Reset Pattern Defaults` in the studio returns to `0.6`, not `1.0`.
- The Kit Studio slider shows a `✓` beside the readout whenever the value sits on the
  approved `60%` baseline, so the approved state is always visible.
- `fleckDensity` (slanted tears + detached ink flecks) is unchanged at `1.0`; only the
  edge displacement amplitude was reduced.

## Effect
Hoops keep the torn, painterly character of the real shirt while the silhouette stays
calm enough to read as a football shirt rather than a paint splatter at 1:1 scale.

## User Verdict
> `"Brush Edge Roughness = 60% is good. (home and away_"` — **APPROVED / LOCKED baseline.**
