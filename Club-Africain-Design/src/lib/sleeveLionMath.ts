/* --------------------------------------------------------------------------
 * Photo-fitted cubic Bezier geometry for the 2026/27 Home & Away shoulder
 * lion (front) and flowing lion mane (back).
 *
 * Uses the exact same corner-aware cubic Hermite/Bezier fitting equation as
 * the approved Third kit (src/lib/thirdPatternMath.ts):
 *   B(t) = (1-t)^3 P0 + 3(1-t)^2 t (P0 + T0) + 3(1-t) t^2 (P1 - T1) + t^3 P1
 *   T_i  = clamp((cos(theta_i) - 0.12) / 0.78, 0, 1) * (P_(i+1) - P_(i-1)) / 6
 *
 * Unlike the Third kit's repeating lattice, the lion is anchored to each
 * set-in sleeve by solving the exact 2D affine matrix M mapping 3 traced
 * garment-seam landmarks (shoulder apex, outer bicep edge, lower armscye)
 * directly onto SLEEVE_L_D, then mirrored across x = 300 for SLEEVE_R_D.
 * -------------------------------------------------------------------------- */

import { SLEEVE_LION_CONTOURS } from "../data/sleeveLionContours";

type Point = readonly [number, number];

export const FRONT_LION_W = SLEEVE_LION_CONTOURS.front.width;
export const FRONT_LION_H = SLEEVE_LION_CONTOURS.front.height;
export const BACK_MANE_W = SLEEVE_LION_CONTOURS.back.width;
export const BACK_MANE_H = SLEEVE_LION_CONTOURS.back.height;

function cornerClamp(prev: Point, cur: Point, next: Point): number {
  const ax = cur[0] - prev[0];
  const ay = cur[1] - prev[1];
  const bx = next[0] - cur[0];
  const by = next[1] - cur[1];
  const denom = Math.hypot(ax, ay) * Math.hypot(bx, by);
  if (denom < 1e-4) return 0;
  const cosTheta = (ax * bx + ay * by) / denom;
  // Preserve pointed flame-mane tips, sharp eye corners, and whisker notches
  // while smoothly rounding the muzzle, brow ridge, and cheek curves.
  return Math.max(0, Math.min(1, (cosTheta - 0.12) / 0.78));
}

const fmt = (n: number) => n.toFixed(1);

/** Fit a list of flat closed polygons with corner-aware cubic Bezier curves. */
export function fitLionContours(
  contours: readonly (readonly number[])[],
  smoothness = 1.0
): string {
  const out: string[] = [];
  for (const flat of contours) {
    const pts: Point[] = [];
    for (let i = 0; i < flat.length - 1; i += 2) {
      pts.push([flat[i], flat[i + 1]]);
    }
    if (pts.length < 3) continue;

    const n = pts.length;
    const tangents: Point[] = pts.map((p, i) => {
      const prev = pts[(i - 1 + n) % n];
      const next = pts[(i + 1) % n];
      const k = (cornerClamp(prev, p, next) * smoothness) / 6;
      return [(next[0] - prev[0]) * k, (next[1] - prev[1]) * k];
    });

    let d = `M${fmt(pts[0][0])} ${fmt(pts[0][1])}`;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const a = pts[i];
      const b = pts[j];
      const ta = tangents[i];
      const tb = tangents[j];
      d += `C${fmt(a[0] + ta[0])} ${fmt(a[1] + ta[1])} `;
      d += `${fmt(b[0] - tb[0])} ${fmt(b[1] - tb[1])} `;
      d += `${fmt(b[0])} ${fmt(b[1])}`;
    }
    out.push(`${d}Z`);
  }
  return out.join("");
}

/** Pre-fitted cubic SVG paths computed once from committed photo contours. */
export const FITTED_FRONT_LION = {
  cap: fitLionContours([SLEEVE_LION_CONTOURS.front.capPolygon], 0.85),
  roi: fitLionContours([SLEEVE_LION_CONTOURS.front.roiPolygon], 0.65),
  dark: fitLionContours(SLEEVE_LION_CONTOURS.front.darkContours),
  light: fitLionContours(SLEEVE_LION_CONTOURS.front.lightContours),
} as const;

export const FITTED_BACK_MANE = {
  roi: fitLionContours([SLEEVE_LION_CONTOURS.back.roiPolygon], 0.55),
  dark: fitLionContours(SLEEVE_LION_CONTOURS.back.darkContours),
  light: fitLionContours(SLEEVE_LION_CONTOURS.back.lightContours),
} as const;

/** Solve exact 2D affine matrix mapping 3 source points -> 3 target points.
 *  Returns an SVG `matrix(a b c d e f)` string. */
export function solveAffineSvgMatrix(
  src: readonly [Point, Point, Point],
  dst: readonly [Point, Point, Point]
): string {
  const [[x1, y1], [x2, y2], [x3, y3]] = src;
  const [[u1, v1], [u2, v2], [u3, v3]] = dst;

  const det = x1 * (y2 - y3) - y1 * (x2 - x3) + (x2 * y3 - x3 * y2);
  if (Math.abs(det) < 1e-6) return "matrix(1 0 0 1 0 0)";

  const inv = [
    [(y2 - y3) / det, (y3 - y1) / det, (y1 - y2) / det],
    [(x3 - x2) / det, (x1 - x3) / det, (x2 - x1) / det],
    [(x2 * y3 - x3 * y2) / det, (x3 * y1 - x1 * y3) / det, (x1 * y2 - x2 * y1) / det],
  ];

  const a = inv[0][0] * u1 + inv[0][1] * u2 + inv[0][2] * u3;
  const c = inv[1][0] * u1 + inv[1][1] * u2 + inv[1][2] * u3;
  const e = inv[2][0] * u1 + inv[2][1] * u2 + inv[2][2] * u3;

  const b = inv[0][0] * v1 + inv[0][1] * v2 + inv[0][2] * v3;
  const d = inv[1][0] * v1 + inv[1][1] * v2 + inv[1][2] * v3;
  const f = inv[2][0] * v1 + inv[2][1] * v2 + inv[2][2] * v3;

  return `matrix(${a.toFixed(4)} ${b.toFixed(4)} ${c.toFixed(4)} ${d.toFixed(4)} ${e.toFixed(2)} ${f.toFixed(2)})`;
}

/** Affine seam registration from 510x540 front lion photo coords -> SLEEVE_L_D (600x640 flat-lay).
 *  Landmarks: shoulder apex, outer bicep just above Natilait, lower armscye arch junction. */
export const FRONT_SLEEVE_L_MATRIX = solveAffineSvgMatrix(
  [
    [408, 27],   // shoulder-armscye apex in away-flatlay-lion (3x)
    [129, 231],  // outer sleeve upper-bicep edge right at Natilait border
    [438, 435],  // armscye seam at lower arch cutoff
  ],
  [
    [149, 113],  // SLEEVE_L_D shoulder-armscye apex (with 2px bleed under seam)
    [76, 189],   // SLEEVE_L_D outer bicep just above Natilait patch
    [164, 224],  // SLEEVE_L_D armscye arch junction (~82% down toward armpit)
  ]
);

/** Affine seam registration from 190x380 back mane photo coords -> SLEEVE_L_D (600x640 flat-lay).
 *  Note: Slightly widens the foreshortened adult arm profile to sit naturally across the flat sleeve. */
export const BACK_SLEEVE_L_MATRIX = solveAffineSvgMatrix(
  [
    [98, 22],    // shoulder-armscye apex in away-back-mane
    [40, 198],   // outer sleeve curve right above Boga badge
    [164, 304],  // lower inner armscye mane tips
  ],
  [
    [149, 112],  // SLEEVE_L_D shoulder-armscye apex
    [82, 192],   // SLEEVE_L_D outer bicep curve (keeps mane locks slender & spiky)
    [164, 240],  // SLEEVE_L_D lower armscye seam
  ]
);

/** Lower sleeve concave arch cutoff path matching kids_home.jpg / kids_away.jpg & DSC00089.jpg. */
export const FRONT_SLEEVE_ARCH_CUTOFF_L =
  "M30 196 Q112 257 172 222 L180 310 L24 310 Z";
export const FRONT_SLEEVE_ARCH_CUTOFF_R =
  "M570 196 Q488 257 428 222 L420 310 L576 310 Z";

/** Rear sleeve: per 4.jpg the mane continues well past the front's arch line,
 *  so the boundary sits lower and looser. On Away it is filled with the same
 *  slate as the sleeve, letting the locks run straight into the cuff. */
export const BACK_SLEEVE_ARCH_CUTOFF_L =
  "M30 244 Q112 282 172 254 L180 310 L24 310 Z";
export const BACK_SLEEVE_ARCH_CUTOFF_R =
  "M570 244 Q488 282 428 254 L420 310 L576 310 Z";

export const LION_METRICS = {
  frontDarkCount: SLEEVE_LION_CONTOURS.front.darkContours.length,
  frontLightCount: SLEEVE_LION_CONTOURS.front.lightContours.length,
  frontDarkCov: SLEEVE_LION_CONTOURS.front.darkCoverage,
  frontLightCov: SLEEVE_LION_CONTOURS.front.lightCoverage,
  backDarkCount: SLEEVE_LION_CONTOURS.back.darkContours.length,
  backLightCount: SLEEVE_LION_CONTOURS.back.lightContours.length,
  backDarkCov: SLEEVE_LION_CONTOURS.back.darkCoverage,
  backLightCov: SLEEVE_LION_CONTOURS.back.lightCoverage,
} as const;
