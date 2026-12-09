---
id: "04"
title: "Third Kit: Sparse HarfBuzz-Shaped Amiri Arabic Words"
target: "third"
iteration: 4
status: "rejected"
user_verdict: "the third kit's texture is still not there"
---

# Strategy 04 — Sparse HarfBuzz Arabic Words (Third Kit)

## What Was Tried
Shaped 5 Arabic words (`الأفريقي`, `النادي`, `حروفية`, `لفريقي`, `آخر نفس`) with HarfBuzz from `Amiri-Bold.ttf` into pure SVG paths and placed ~11–12 scattered words across the Third torso plus 2 per sleeve.

## Why It Failed
- **Too sparse:** Isolated floating words left huge blank black voids between them; the real Third shirt is covered edge-to-edge in dense interlocking tonal forms.
- **Killed by dark overlays:** Strong horizontal black edge-shading (`stopOpacity: 0.42`) and jacquard darkening buried the low-contrast words so the shirt read as flat black.
- **Wrong back assumption:** Incorrectly treated the back torso as nearly blank instead of carrying a softer tonal pass.

## Lesson Learned
Always inspect rendered contrast numerically on the *final* composited garment (including shading overlays), not just on isolated vector layers.
