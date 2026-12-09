import { THIRD_PHOTO_CONTOURS } from "../data/thirdPhotoContours";

type Point = readonly [number, number];

export const MOTIF_WIDTH = THIRD_PHOTO_CONTOURS.width;
export const MOTIF_HEIGHT = THIRD_PHOTO_CONTOURS.height;

export interface MotifPlacement {
  cx: number;
  cy: number;
  scale: number;
  angle: number;
  mirror: boolean;
  variant: 0 | 1;
  opacity: number;
}

// Low-amplitude, smooth deformation preserves the photographed knots but
// prevents adjacent repeats from looking like identical stamps. It is zero
// at the crop boundary, where the repeat fades into the next motif.
function warp([x, y]: Point, variant: 0 | 1): Point {
  if (variant === 0) return [x, y];
  const u = x / MOTIF_WIDTH;
  const v = y / MOTIF_HEIGHT;
  const dx = 4.2 * Math.sin(2 * Math.PI * v + 1.13) * Math.sin(Math.PI * u) ** 2;
  const dy = 3.2 * Math.sin(2 * Math.PI * u + 0.77) * Math.sin(Math.PI * v) ** 2;
  return [x + dx, y + dy];
}

function cornerFactor(previous: Point, point: Point, next: Point): number {
  const ax = point[0] - previous[0];
  const ay = point[1] - previous[1];
  const bx = next[0] - point[0];
  const by = next[1] - point[1];
  const lengths = Math.hypot(ax, ay) * Math.hypot(bx, by);
  if (lengths < 0.0001) return 0;
  const alignment = (ax * bx + ay * by) / lengths;
  // Round the organic edges; retain the sharp triangular cuts visible inside
  // the scroll rather than rounding every corner of the photo trace.
  return Math.max(0, Math.min(1, (alignment - 0.1) / 0.8));
}

const fmt = (value: number) => value.toFixed(1);

/** Fit each photographed contour with corner-aware cubic Hermite/Bezier curves.
 *  The segment between P_i and P_(i+1) has tangent
 *  T_i = cornerFactor_i * (P_(i+1) - P_(i-1)) / 6,
 *  then control points P_i + T_i and P_(i+1) - T_(i+1).
 *  This interpolates the source silhouette instead of inventing new strokes.
 */
export function fitContours(
  contours: readonly (readonly number[])[],
  variant: 0 | 1 = 0
): string {
  const result: string[] = [];
  for (const flat of contours) {
    const points: Point[] = [];
    for (let i = 0; i < flat.length - 1; i += 2) {
      points.push(warp([flat[i], flat[i + 1]], variant));
    }
    if (points.length < 3) continue;

    const n = points.length;
    const tangents: Point[] = points.map((p, i) => {
      const prev = points[(i - 1 + n) % n];
      const next = points[(i + 1) % n];
      const k = cornerFactor(prev, p, next) / 6;
      return [(next[0] - prev[0]) * k, (next[1] - prev[1]) * k];
    });

    let path = `M${fmt(points[0][0])} ${fmt(points[0][1])}`;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const a = points[i];
      const b = points[j];
      const ta = tangents[i];
      const tb = tangents[j];
      path += `C${fmt(a[0] + ta[0])} ${fmt(a[1] + ta[1])} `;
      path += `${fmt(b[0] - tb[0])} ${fmt(b[1] - tb[1])} `;
      path += `${fmt(b[0])} ${fmt(b[1])}`;
    }
    result.push(`${path}Z`);
  }
  // The nested contours describe the photographed openings and counter-shapes.
  // Render the combined path with fillRule="evenodd" to keep them transparent.
  return result.join("");
}

export const FITTED_MOTIFS: readonly { main: string; shadow: string }[] = [0, 1].map((v) => ({
  main: fitContours(THIRD_PHOTO_CONTOURS.mainContours, v as 0 | 1),
  shadow: fitContours(THIRD_PHOTO_CONTOURS.shadowContours, v as 0 | 1),
}));

const placement = (
  cx: number,
  cy: number,
  scale: number,
  angle: number,
  variant: 0 | 1,
  mirror = false,
  opacity = 1
): MotifPlacement => ({ cx, cy, scale, angle, variant, mirror, opacity });

// A two-dimensional staggered lattice: L_(i,j) = (i * pitchX + shift_j,
// j * pitchY). Each instance uses the SAME fitted equations with a slight
// affine rotation and one of two low-frequency warp phases.
export const TORSO_TONAL_ART: readonly MotifPlacement[] = [
  placement(205, 144, 0.69, -5, 0),
  placement(400, 155, 0.68, 5, 1, true, 0.94),
  placement(107, 402, 0.68, 6, 1, true, 0.95),
  placement(296, 405, 0.73, -2, 0),
  placement(485, 402, 0.69, 7, 1),
  placement(212, 659, 0.66, 4, 1, true, 0.92),
  placement(407, 660, 0.67, -4, 0, false, 0.92),
];

export const BACK_TONAL_ART: readonly MotifPlacement[] = TORSO_TONAL_ART.map((item, i) => ({
  ...item,
  cx: 600 - item.cx + (i % 2 === 0 ? 8 : -8),
  angle: -item.angle,
  mirror: !item.mirror,
  variant: (1 - item.variant) as 0 | 1,
}));

export const SLEEVE_LEFT_TONAL_ART: readonly MotifPlacement[] = [
  placement(111, 144, 0.48, 24, 0),
  placement(203, 242, 0.40, -12, 1, true, 0.84),
];

export const SLEEVE_RIGHT_TONAL_ART: readonly MotifPlacement[] = SLEEVE_LEFT_TONAL_ART.map(
  (item) => ({ ...item, cx: 600 - item.cx, angle: -item.angle, mirror: !item.mirror })
);

/** The untransformed photographed fragment for one-to-one lab comparison. */
export const REFERENCE_TONAL_ART: readonly MotifPlacement[] = [
  placement(MOTIF_WIDTH / 2, MOTIF_HEIGHT / 2, 1, 0, 0),
];