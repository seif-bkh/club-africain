/* --------------------------------------------------------------------------
 * Route A — analytic UV unwrap for the forma-3d raglan shell.
 *
 * forma-3d emits a *closed* garment shell (outer skin, inner skin + rim) with
 * POSITION + NORMAL only. `unwrap()` would scatter islands blindly, so instead
 * we project every vertex back onto its garment parameterisation and write UVs
 * that land inside hand-placed atlas islands baked from the approved 2D
 * flat-lays.
 *
 * FRAME: the GLB comes out of forma-3d in glTF space (Y up, +Z = garment
 * front, +X = viewer's right in a front-on view, metres). All UV maths below
 * works in that frame on the raw POSITION attribute, so the same code drives the
 * browser bake, the offline GLB post-process and the rasterised proof sheet.
 *
 *   torso      (v, θ)  -> front / back island   u = projected width, v = height
 *   sleeve_l/r (s, φ)  -> front / back sleeve   u = tube angle,    v = arm length
 *   collar_rib (w, θ)  -> collar strip          u = ring angle,    v = rib height
 *   neck_tape  (w, θ)  -> tape strip            u = ring angle,    v = tape height
 *
 * The torso u uses *orthographic* projected width (x / max|x|), not arc length:
 * a flat-lay and a lookbook photo are both projections, so this keeps the
 * crest, sponsor marks and jacquard at exactly the scale the reference photos
 * show. Documented in Strategy 15 (§ "Route A projection").
 * -------------------------------------------------------------------------- */

export type KitId = "home" | "away" | "third";

export interface AtlasRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Source crop inside the 600 × 640 flat-lay viewBox (SVG user units). */
export interface AtlasCrop {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

export interface IslandDef {
  key: string;
  /** normalized placement in the square atlas (y down, origin top-left) */
  rect: AtlasRect;
  /** crop of the 2D flat-lay that dresses this island */
  crop: AtlasCrop;
  /** which flat-lay side feeds the island */
  side: "front" | "back";
}

/** Crops are shared by every kit — the three flat-lays share one silhouette. */
export const TORSO_CROP: AtlasCrop = { x0: 146, x1: 454, y0: 40, y1: 612 };
export const TORSO_CROP_BACK: AtlasCrop = { x0: 146, x1: 454, y0: 40, y1: 600 };
/**
 * Strategy A dresses a *raglan* tube, so the sleeve islands use the raglan
 * clip box (they reach the collar point at y = 76) rather than the set-in box
 * the Home / Away flat-lays draw. Same artwork, wider clip — documented in
 * Strategy 16 § "sleeve clip".
 */
export const SLEEVE_L_CROP: AtlasCrop = { x0: 40, x1: 240, y0: 68, y1: 300 };
export const SLEEVE_R_CROP: AtlasCrop = { x0: 360, x1: 560, y0: 68, y1: 300 };
/** Collar band + inner neck binding are cropped straight off the front flat-lay. */
export const COLLAR_CROP: AtlasCrop = { x0: 470, x1: 594, y0: 330, y1: 470 };
export const TAPE_CROP: AtlasCrop = { x0: 470, x1: 594, y0: 486, y1: 522 };

/**
 * Atlas plan — 2048² default. The left 2/3 carries the two torso panels at near
 * native flat-lay aspect (308 × 572 px crop) so the jacquard / dry-brush detail
 * keeps ~1:1 texel density; the right column stacks the four sleeve faces plus
 * the collar and neck-tape strips.
 */
export const ATLAS_ISLANDS: {
  torsoFront: IslandDef;
  torsoBack: IslandDef;
  sleeveFrontL: IslandDef;
  sleeveFrontR: IslandDef;
  sleeveBackL: IslandDef;
  sleeveBackR: IslandDef;
  collar: IslandDef;
  tape: IslandDef;
} = {
  torsoFront: {
    key: "torso-front",
    rect: { x: 0.008, y: 0.008, w: 0.330, h: 0.585 },
    crop: TORSO_CROP,
    side: "front",
  },
  torsoBack: {
    key: "torso-back",
    rect: { x: 0.345, y: 0.008, w: 0.330, h: 0.585 },
    crop: TORSO_CROP_BACK,
    side: "back",
  },
  sleeveFrontL: {
    key: "sleeve-front-l",
    rect: { x: 0.688, y: 0.008, w: 0.147, h: 0.160 },
    crop: SLEEVE_L_CROP,
    side: "front",
  },
  sleeveFrontR: {
    key: "sleeve-front-r",
    rect: { x: 0.843, y: 0.008, w: 0.147, h: 0.160 },
    crop: SLEEVE_R_CROP,
    side: "front",
  },
  sleeveBackL: {
    key: "sleeve-back-l",
    rect: { x: 0.688, y: 0.176, w: 0.147, h: 0.160 },
    crop: SLEEVE_L_CROP,
    side: "back",
  },
  sleeveBackR: {
    key: "sleeve-back-r",
    rect: { x: 0.843, y: 0.176, w: 0.147, h: 0.160 },
    crop: SLEEVE_R_CROP,
    side: "back",
  },
  collar: {
    key: "collar-strip",
    rect: { x: 0.688, y: 0.352, w: 0.302, h: 0.1014 },
    crop: COLLAR_CROP,
    side: "front",
  },
  tape: {
    key: "neck-tape",
    rect: { x: 0.688, y: 0.470, w: 0.302, h: 0.0614 },
    crop: TAPE_CROP,
    side: "front",
  },
};

export const ISLAND_ORDER: IslandDef[] = [
  ATLAS_ISLANDS.torsoFront,
  ATLAS_ISLANDS.torsoBack,
  ATLAS_ISLANDS.sleeveFrontL,
  ATLAS_ISLANDS.sleeveFrontR,
  ATLAS_ISLANDS.sleeveBackL,
  ATLAS_ISLANDS.sleeveBackR,
  ATLAS_ISLANDS.collar,
  ATLAS_ISLANDS.tape,
];

/* -------------------------------------------------------------------------- */
/* Atlas rect -> texture UV helpers                                            */
/* -------------------------------------------------------------------------- */

/**
 * Convert island-local (u right, v up, 0..1) to glTF texture coords.
 * glTF convention (and three.js `flipY = false`): t = 0 is the image's top row,
 * so the island's top edge sits at t = rect.y. Using this convention keeps the
 * baked atlas interchangeable with the GLB's own TEXCOORD_0 as soon as the
 * texture is embedded.
 */
export function islandUV(rect: AtlasRect, u: number, v: number): [number, number] {
  return [rect.x + u * rect.w, rect.y + (1 - v) * rect.h];
}

/* -------------------------------------------------------------------------- */
/* Landmark calibration                                                        */
/* -------------------------------------------------------------------------- */

/** z (cm, forma scene, Z-up) -> flat-lay pixel row. Front panel. */
const FRONT_ROWS: [number, number][] = [
  [0.0, 598],
  [24.5, 372],
  [48.55, 247],
  [57.0, 196],
  [65.5, 140],
  [71.4, 56],
];
/**
 * Half-width of the flat-lay torso silhouette at a given flat-lay row, in SVG
 * units around x = 300 (measured off the approved `TORSO_FRONT_D` control
 * points). The 3D chest is wider than the flat-lay's drawn chest, so mapping
 * x → crop edges would stretch background into the shell; mapping x → the
 * silhouette instead keeps the crest / sponsor marks at photo scale and keeps
 * the hoops' full-bleed satin edge exactly on the side seam.
 */
const FLAT_HALF_WIDTH: [number, number][] = [
  [112, 154],
  [140, 148],
  [200, 140],
  [248, 136],
  [372, 133],
  [424, 132],
  [500, 137],
  [568, 143],
];
/** Crop half-width (146..454 → 154). Any background the crop still carries is
 *  handled by the texture bleed in `kitTextures.ts`. */
const CROP_HALF = 154;

/** z -> flat-lay row on the back panel (drop-tail hem sits at y ≈ 576). */
const BACK_ROWS: [number, number][] = [
  [0.0, 576],
  [24.5, 372],
  [48.55, 247],
  [57.0, 194],
  [71.4, 64],
];

function piecewiseLinear(knots: [number, number][], x: number): number {
  if (x <= knots[0][0]) return knots[0][1];
  for (let i = 0; i < knots.length - 1; i++) {
    const [x0, y0] = knots[i];
    const [x1, y1] = knots[i + 1];
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return knots[knots.length - 1][1];
}

/* -------------------------------------------------------------------------- */
/* Small vector helpers                                                        */
/* -------------------------------------------------------------------------- */

type V3 = [number, number, number];
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm3 = (a: V3): V3 => {
  const L = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / L, a[1] / L, a[2] / L];
};

/** Dominant eigenvector of the position covariance (power iteration). */
function principalAxis(pts: V3[], centroid: V3): V3 {
  const m = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  for (const p of pts) {
    const d = [p[0] - centroid[0], p[1] - centroid[1], p[2] - centroid[2]];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) m[r * 3 + c] += d[r] * d[c];
  }
  let v: V3 = [0.31, 0.43, 0.85];
  for (let it = 0; it < 32; it++) {
    const nx = m[0] * v[0] + m[1] * v[1] + m[2] * v[2];
    const ny = m[3] * v[0] + m[4] * v[1] + m[5] * v[2];
    const nz = m[6] * v[0] + m[7] * v[1] + m[8] * v[2];
    v = norm3([nx, ny, nz]);
  }
  return v;
}

/* -------------------------------------------------------------------------- */
/* Part unwrap                                                                 */
/* -------------------------------------------------------------------------- */

export interface UnwrapStats {
  part: string;
  verts: number;
  uMin: number;
  uMax: number;
  vMin: number;
  vMax: number;
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** Angle [-π, π] -> bucket [0, n-1], clamped (atan2 can return exactly ±π). */
const bucketIndex = (a: number, n: number) => {
  const f = Math.floor(((a + Math.PI) / (2 * Math.PI)) * n);
  return Number.isFinite(f) ? Math.min(n - 1, Math.max(0, f)) : 0;
};

function unwrapTorso(pos: Float32Array, out: Float32Array) {
  const n = pos.length / 3;
  let aMax = 1e-6;
  let yMax = 0;
  for (let i = 0; i < n; i++) {
    const ax = Math.abs(pos[i * 3]);
    if (ax > aMax) aMax = ax;
    if (pos[i * 3 + 1] > yMax) yMax = pos[i * 3 + 1];
  }
  // Taller / shorter shells scale the row calibration with the collar-rim height.
  const zScale = yMax / 71.56;
  for (let i = 0; i < n; i++) {
    const x = pos[i * 3];
    const y = pos[i * 3 + 1];
    const z = pos[i * 3 + 2];
    // Signed angle from the front centreline: 0 = front, ±π/2 = side seam, π = back.
    const a = Math.atan2(x, z);
    const isFront = Math.abs(a) <= Math.PI / 2;
    const island = isFront ? ATLAS_ISLANDS.torsoFront : ATLAS_ISLANDS.torsoBack;
    const crop = island.crop;
    const yFlat = piecewiseLinear(isFront ? FRONT_ROWS : BACK_ROWS, y / zScale);
    // Local u within the crop: 0.5 = centre seam, 1 = flat-lay side seam.
    const frac = Math.min(1, Math.abs(x) / aMax);
    const edge = Math.min(1, piecewiseLinear(FLAT_HALF_WIDTH, yFlat) / CROP_HALF);
    const sign = x >= 0 ? 1 : -1;
    // Front island reads left→right like the flat-lay; the back island is seen
    // from behind, so its u runs against world x (no mirrored artwork).
    const u = isFront ? 0.5 + 0.5 * frac * edge * sign : 0.5 - 0.5 * frac * edge * sign;
    const v = 1 - (yFlat - crop.y0) / (crop.y1 - crop.y0);
    const [tu, tv] = islandUV(island.rect, clamp01(u), clamp01(v));
    out[i * 2] = tu;
    out[i * 2 + 1] = tv;
  }
}

/**
 * Sleeve tube unwrap. V = 1 at the raglan seam, 0 at the cuff. U wraps the tube:
 * the front hemisphere (|φ| ≤ π/2) dresses from the front sleeve crop, the back
 * hemisphere from the back crop, each spanning the full crop width.
 */
function unwrapSleeve(pos: Float32Array, out: Float32Array, side: "L" | "R") {
  const n = pos.length / 3;
  const pts: V3[] = [];
  const centroid: V3 = [0, 0, 0];
  for (let i = 0; i < n; i++) {
    const p: V3 = [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]];
    pts.push(p);
    centroid[0] += p[0];
    centroid[1] += p[1];
    centroid[2] += p[2];
  }
  centroid[0] /= n;
  centroid[1] /= n;
  centroid[2] /= n;

  const axis0 = principalAxis(pts, centroid);
  // Point the axis from the raglan seam (inboard, high) to the cuff
  // (outboard, low): larger |x| and lower y wins.
  const outward = Math.sign(centroid[0]) || (side === "R" ? 1 : -1);
  const score = axis0[0] * outward - axis0[1];
  const axis: V3 = score >= 0 ? axis0 : [-axis0[0], -axis0[1], -axis0[2]];

  // Perpendicular frame: e_f points to the garment front (+Z), e_up over the
  // shoulder (+Y), Gram–Schmidt against the tube axis.
  const project = (v: V3): V3 => {
    const d = dot3(v, axis);
    return norm3([v[0] - axis[0] * d, v[1] - axis[1] * d, v[2] - axis[2] * d]);
  };
  const eF = project([0, 0, 1]);
  const upProj = project([0, 1, 0]);
  const orth = dot3(upProj, eF);
  const eUp = norm3([
    upProj[0] - eF[0] * orth,
    upProj[1] - eF[1] * orth,
    upProj[2] - eF[2] * orth,
  ]);

  let sMin = Infinity;
  let sMax = -Infinity;
  const proj = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const d: V3 = [pts[i][0] - centroid[0], pts[i][1] - centroid[1], pts[i][2] - centroid[2]];
    const t = dot3(d, axis);
    proj[i] = t;
    if (t < sMin) sMin = t;
    if (t > sMax) sMax = t;
  }
  const span = Math.max(1e-6, sMax - sMin);

  const frontIsland = side === "L" ? ATLAS_ISLANDS.sleeveFrontL : ATLAS_ISLANDS.sleeveFrontR;
  const backIsland = side === "L" ? ATLAS_ISLANDS.sleeveBackL : ATLAS_ISLANDS.sleeveBackR;

  for (let i = 0; i < n; i++) {
    const d: V3 = [pts[i][0] - centroid[0], pts[i][1] - centroid[1], pts[i][2] - centroid[2]];
    const off: V3 = [d[0] - axis[0] * proj[i], d[1] - axis[1] * proj[i], d[2] - axis[2] * proj[i]];
    const phi = Math.atan2(dot3(off, eUp), dot3(off, eF)); // 0 = front, +π/2 = shoulder top
    const isFront = Math.abs(phi) <= Math.PI / 2;
    const psi = isFront ? phi : phi > 0 ? phi - Math.PI : phi + Math.PI;
    const u = clamp01(0.5 + psi / Math.PI);
    const s = (proj[i] - sMin) / span; // 0 = raglan seam, 1 = cuff
    const island = isFront ? frontIsland : backIsland;
    const [tu, tv] = islandUV(island.rect, u, 1 - s);
    out[i * 2] = tu;
    out[i * 2 + 1] = tv;
  }
}

/** Ring-shaped parts (collar / neck tape): u = ring angle, v = height fraction. */
function unwrapRing(pos: Float32Array, out: Float32Array, island: IslandDef, buckets = 72) {
  const n = pos.length / 3;
  // Per-angle y range so the tilted cervical collar keeps a level rib band.
  const lo = new Float32Array(buckets).fill(Infinity);
  const hi = new Float32Array(buckets).fill(-Infinity);
  const ang = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = Math.atan2(pos[i * 3], pos[i * 3 + 2]);
    ang[i] = a;
    const b = bucketIndex(a, buckets);
    const y = pos[i * 3 + 1];
    if (y < lo[b]) lo[b] = y;
    if (y > hi[b]) hi[b] = y;
  }
  for (let b = 0; b < buckets; b++) {
    if (!isFinite(lo[b])) lo[b] = 0;
    if (!isFinite(hi[b])) hi[b] = 0;
  }
  for (let i = 0; i < n; i++) {
    const a = ang[i];
    const b = bucketIndex(a, buckets);
    const y = pos[i * 3 + 1];
    const span = Math.max(1e-4, hi[b] - lo[b]);
    const w = clamp01((y - lo[b]) / span);
    const u = clamp01(0.5 + a / (2 * Math.PI));
    const [tu, tv] = islandUV(island.rect, u, w);
    out[i * 2] = tu;
    out[i * 2 + 1] = tv;
  }
}

/** Named-part dispatch — matches the forma-3d scene names. */
export function unwrapPart(name: string, pos: Float32Array): { uv: Float32Array; stats: UnwrapStats } {
  const uv = new Float32Array((pos.length / 3) * 2);
  if (name.includes("sleeve")) {
    unwrapSleeve(pos, uv, name.includes("_l") ? "L" : "R");
  } else if (name.includes("collar")) {
    unwrapRing(pos, uv, ATLAS_ISLANDS.collar, 72);
  } else if (name.includes("tape")) {
    unwrapRing(pos, uv, ATLAS_ISLANDS.tape, 48);
  } else {
    unwrapTorso(pos, uv);
  }
  let uMin = Infinity;
  let uMax = -Infinity;
  let vMin = Infinity;
  let vMax = -Infinity;
  for (let i = 0; i < uv.length; i += 2) {
    if (uv[i] < uMin) uMin = uv[i];
    if (uv[i] > uMax) uMax = uv[i];
    if (uv[i + 1] < vMin) vMin = uv[i + 1];
    if (uv[i + 1] > vMax) vMax = uv[i + 1];
  }
  return { uv, stats: { part: name, verts: uv.length / 2, uMin, uMax, vMin, vMax } };
}

/** Scatter-plot of a part's UVs (proof-sheet helper). */
export function uvPoints(name: string, pos: Float32Array, max = 4000): [number, number][] {
  const { uv } = unwrapPart(name, pos);
  const count = uv.length / 2;
  const step = Math.max(1, Math.floor(count / max));
  const pts: [number, number][] = [];
  for (let i = 0; i < count; i += step) pts.push([uv[i * 2], uv[i * 2 + 1]]);
  return pts;
}
