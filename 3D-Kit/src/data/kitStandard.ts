/**
 * Anthropometric Standard & Mathematical Deductions for the Adult M Football Shirt.
 *
 * Bridges 2D flat garment tech-pack measurements (laid flat on a table) to
 * 3D worn/ghost-mannequin surface coordinates via Ramanujan's perimeter
 * conservation law, harmonic boundary-value curves, surface-coupled raglan
 * seam loops, monotone cubic shoulder-sleeve rails, and Gaussian drape rays.
 */

export const IN = 2.54;

export type Metric =
  | "pit"
  | "length"
  | "shoulder"
  | "sleeveLen"
  | "sleeveOpen"
  | "neckWidth"
  | "frontDrop"
  | "backDrop"
  | "armhole";

export const METRICS: Metric[] = [
  "pit",
  "length",
  "shoulder",
  "sleeveLen",
  "sleeveOpen",
  "neckWidth",
  "frontDrop",
  "backDrop",
  "armhole",
];

export const METRIC_LABEL: Record<Metric, string> = {
  pit: "Pit-to-pit (flat chest width)",
  length: "Body length (HPS to back hem)",
  shoulder: "Across shoulder (acromion to acromion)",
  sleeveLen: "Overarm sleeve length (acromion to cuff)",
  sleeveOpen: "Sleeve cuff opening (laid flat)",
  neckWidth: "Neck seam width (laid flat)",
  frontDrop: "Front neck drop (HPS to front seam)",
  backDrop: "Back neck drop (HPS to back seam)",
  armhole: "Armhole straight chord",
};

export interface Source {
  short: string;
  name: string;
  kind: "football" | "generic";
  detail: string;
  values: Partial<Record<Metric, number>>;
}

export const SOURCES: Source[] = [
  {
    short: "AIFF/Nivia",
    name: "AIFF / Nivia National Replica, Size 38 (M)",
    kind: "football",
    detail: "Official replica football shirt spec table (inches converted to cm)",
    values: {
      pit: 20 * IN,
      length: 29 * IN,
      neckWidth: 7.5 * IN,
      frontDrop: 4.125 * IN,
      backDrop: 0.75 * IN,
      sleeveOpen: 6.25 * IN,
      armhole: 9.5 * IN,
    },
  },
  {
    short: "Umbro SA",
    name: "Umbro Teamwear Soccer Top, Adult M",
    kind: "football",
    detail: "Flat garment chart: half-chest 2 cm below armhole, centre-back length, overarm sleeve",
    values: { pit: 52.0, length: 72.0, sleeveLen: 22.0 },
  },
  {
    short: "Adidas Player",
    name: "Adidas Authentic Player-Fit Jersey, Adult M",
    kind: "football",
    detail: "Player-issue athletic cut (19.5 in pit-to-pit, 72.0 cm length)",
    values: { pit: 19.5 * IN, length: 72.0 },
  },
  {
    short: "Nike Replica",
    name: "Nike Modern Stadium Replica, Adult M",
    kind: "football",
    detail: "Midpoint of 19–20 in pit-to-pit, 28 in length",
    values: { pit: 19.5 * IN, length: 28.0 * IN },
  },
  {
    short: "New Balance",
    name: "New Balance Modern Replica, Adult M",
    kind: "football",
    detail: "Midpoint of 19.5–20.5 in pit-to-pit, 28 in length",
    values: { pit: 20.0 * IN, length: 28.0 * IN },
  },
  {
    short: "Size-Charts",
    name: "Men's Soccer Jersey Reference Chart, Adult M",
    kind: "football",
    detail: "Body width 20 in, length 29 in, short sleeve 8.25 in",
    values: { pit: 20.0 * IN, length: 29.0 * IN, sleeveLen: 8.25 * IN },
  },
  {
    short: "Weekend Off.",
    name: "Weekend Offender Football Casual Shirt, M",
    kind: "football",
    detail: "Flat chest (outlier casual cut), length, shoulder width, sleeve",
    values: { pit: 59.5, length: 74.0, shoulder: 48.0, sleeveLen: 23.5 },
  },
  {
    short: "Tech Pack M",
    name: "Collective Studio Garment Spec Sheet, M",
    kind: "generic",
    detail: "Cross-check reference for bicep/neck/armhole tolerances",
    values: { armhole: 22.0, sleeveLen: 21.0, sleeveOpen: 17.0, neckWidth: 18.0, frontDrop: 9.0, backDrop: 2.0 },
  },
];

export const OUTLIER_BAND_CM = 5.0;

export interface MetricStat {
  value: number;
  median: number;
  kept: { short: string; v: number }[];
  rejected: { short: string; v: number }[];
}

function calcMedian(xs: number[]): number {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : 0.5 * (s[m - 1] + s[m]);
}

export function metricStats(): Record<Metric, MetricStat> {
  const out = {} as Record<Metric, MetricStat>;
  for (const m of METRICS) {
    let pts = SOURCES.filter((s) => s.kind === "football" && s.values[m] !== undefined).map((s) => ({
      short: s.short,
      v: s.values[m] as number,
    }));
    if (pts.length === 0) {
      pts = SOURCES.filter((s) => s.values[m] !== undefined).map((s) => ({
        short: s.short,
        v: s.values[m] as number,
      }));
    }
    const med = calcMedian(pts.map((p) => p.v));
    const kept = pts.filter((p) => Math.abs(p.v - med) <= OUTLIER_BAND_CM);
    const rejected = pts.filter((p) => Math.abs(p.v - med) > OUTLIER_BAND_CM);
    const value = kept.reduce((acc, p) => acc + p.v, 0) / kept.length;
    out[m] = { value, median: med, kept, rejected };
  }
  return out;
}

export function standard(): Record<Metric, number> {
  const s = metricStats();
  const out = {} as Record<Metric, number>;
  for (const m of METRICS) out[m] = s[m].value;
  return out;
}

/**
 * Solves Ramanujan's second ellipse perimeter equation for the 3D semi-major
 * frontal half-width `a` given flat garment width `wFlat` (so circumference C = 2 * wFlat)
 * and 3D sagittal half-depth `b`:
 *   C = pi * [3(a + b) - sqrt((3a + b)(a + 3b))] = 2 * wFlat
 */
export function solvePerimeterAxis(wFlat: number, b: number): number {
  const targetC = 2 * wFlat;
  let lo = b * 0.55;
  let hi = wFlat;
  for (let it = 0; it < 36; it++) {
    const mid = 0.5 * (lo + hi);
    const c = Math.PI * (3 * (mid + b) - Math.sqrt((3 * mid + b) * (mid + 3 * b)));
    if (c < targetC) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

export function ramanujanPerimeter(a: number, b: number): number {
  return Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)));
}

export interface Overrides {
  flatChest: number;     // cm, flat pit-to-pit width (default 50.2 cm athletic M)
  waistTaper: number;    // cm, flat waist reduction relative to chest (default 4.4 cm)
  bodyLength: number;    // cm, total height from back drop-tail hem to collar rim (default 73.0 cm)
  shoulderSlope: number; // deg, clavicle/acromion slope from horizontal (default 20.4 deg)
  sleeveAbduct: number;  // deg, upper-arm hang angle from vertical (default 18.8 deg -> 71.2 deg below horiz)
  drapeIntensity: number; // multiplier 0.0 .. 1.5 for catenary drape flutes (default 1.0)
  meshQuality: "standard" | "high";
}

/**
 * The shell is built FROM the drawing, so these are not arbitrary "size M"
 * numbers: `flatChest` is set so the projected chest half-width matches the
 * flat-lay's 18.32 cm at the shared scale (`src/lib/kitScale.ts`), which needs
 * 48.6 cm flat. The residual 1% is the shell's pectoral relief; it is inside the
 * conformance tolerance. See `tools/conformance.mjs`.
 */
export const DEFAULT_OVERRIDES: Overrides = {
  flatChest: 48.6,
  waistTaper: 4.4,
  bodyLength: 73.0,
  shoulderSlope: 20.4,
  sleeveAbduct: 18.8,
  drapeIntensity: 1.0,
  meshQuality: "high",
};

export const FIT_PRESETS: { id: string; label: string; sub: string; overrides: Overrides }[] = [
  {
    id: "prototype",
    label: "Prototype Match (M)",
    sub: "Exact photogrammetric match",
    overrides: DEFAULT_OVERRIDES,
  },
  {
    id: "player",
    label: "Player Issue (Pro M)",
    sub: "96 cm chest, deeper V-taper",
    overrides: {
      ...DEFAULT_OVERRIDES,
      flatChest: 48.2,
      waistTaper: 5.4,
      sleeveAbduct: 17.5,
      drapeIntensity: 0.75,
    },
  },
  {
    id: "replica",
    label: "Stadium Replica (Fan M)",
    sub: "104 cm chest, relaxed waist",
    overrides: {
      ...DEFAULT_OVERRIDES,
      flatChest: 52.2,
      waistTaper: 2.6,
      sleeveAbduct: 20.5,
      drapeIntensity: 1.15,
    },
  },
  {
    id: "clean_cad",
    label: "Smooth CAD Base",
    sub: "Zero-wrinkle UV master shell",
    overrides: {
      ...DEFAULT_OVERRIDES,
      drapeIntensity: 0.0,
    },
  },
];

export interface KitParams {
  flatChest: number;
  flatWaist: number;
  flatHem: number;
  flatSleeveOpen: number;
  flatNeckWidth: number;
  totalHeight: number;
  // Solved 3D semi-axes (cm)
  aChest: number;
  bChest: number;
  aWaist: number;
  bWaist: number;
  aHem: number;
  bHem: number;
  aNeck: number;
  bNeck: number;
  // Landmarks & angles
  acromionX: number;
  acromionZ: number;
  shoulderSlopeDeg: number;
  sleeveAbductDeg: number;
  sleeveOverarmLen: number;
  cuffOuterX: number;
  cuffOuterZ: number;
  cuffInnerX: number;
  cuffInnerZ: number;
  cuffDepthHalf: number;
  hemBackZ: number;
  hemFrontZ: number;
  hemSideZ: number;
  neckBackSeamZ: number;
  neckFrontSeamZ: number;
  neckHpsSeamZ: number;
  collarHeight: number;
  drapeIntensity: number;
  meshQuality: "standard" | "high";
}

export function buildParams(o: Overrides): KitParams {
  const std = standard();
  const scaleZ = o.bodyLength / 73.0;
  const flatChest = o.flatChest;
  const flatWaist = flatChest - o.waistTaper;
  const flatHem = flatChest - o.waistTaper * 0.5;

  // Sagittal half-depths scaled gently with chest size
  const depthScale = flatChest / 50.2;
  const bChest = 11.9 * depthScale;
  const bWaist = 10.5 * depthScale;
  const bHem = 11.2 * depthScale;
  const bNeck = 5.85;

  // Solve 3D semi-major axes via Ramanujan's Perimeter Conservation Law
  const aChest = solvePerimeterAxis(flatChest, bChest);
  const aWaist = solvePerimeterAxis(flatWaist, bWaist);
  const aHem = solvePerimeterAxis(flatHem, bHem);
  const aNeck = 7.45 * (0.65 + 0.35 * depthScale);

  const neckBackSeamZ = 71.4 * scaleZ;
  const neckFrontSeamZ = 65.5 * scaleZ;
  const neckHpsSeamZ = 70.25 * scaleZ;
  const collarHeight = 2.05;

  const acromionX = aChest + 0.85;
  const slopeRad = (o.shoulderSlope * Math.PI) / 180;
  const acromionZ = neckHpsSeamZ - (acromionX - aNeck) * Math.tan(slopeRad);

  // Sleeve kinematics from acromion & armpit along abduction angle alpha
  const alphaRad = (o.sleeveAbduct * Math.PI) / 180;
  const sleeveOverarmLen = 20.6 * scaleZ;
  const cuffDiamXZ = 8.55;
  const cuffDepthHalf = 5.55;
  const flatSleeveOpen = 0.5 * ramanujanPerimeter(0.5 * cuffDiamXZ, cuffDepthHalf);

  const armpitX = aChest + 0.30;
  const armpitZ = 48.55 * scaleZ;
  const underarmLen = 6.25 * scaleZ;

  const cuffInnerX = armpitX + underarmLen * Math.sin(alphaRad);
  const cuffInnerZ = armpitZ - underarmLen * Math.cos(alphaRad);
  const cuffOuterX = cuffInnerX + cuffDiamXZ * Math.cos(alphaRad);
  const cuffOuterZ = cuffInnerZ + cuffDiamXZ * Math.sin(alphaRad);

  return {
    flatChest,
    flatWaist,
    flatHem,
    flatSleeveOpen,
    flatNeckWidth: std.neckWidth,
    totalHeight: o.bodyLength,
    aChest,
    bChest,
    aWaist,
    bWaist,
    aHem,
    bHem,
    aNeck,
    bNeck,
    acromionX,
    acromionZ,
    shoulderSlopeDeg: o.shoulderSlope,
    sleeveAbductDeg: o.sleeveAbduct,
    sleeveOverarmLen,
    cuffOuterX,
    cuffOuterZ,
    cuffInnerX,
    cuffInnerZ,
    cuffDepthHalf,
    hemBackZ: 0.0,
    hemFrontZ: 0.85 * scaleZ,
    hemSideZ: 3.05 * scaleZ,
    neckBackSeamZ,
    neckFrontSeamZ,
    neckHpsSeamZ,
    collarHeight,
    drapeIntensity: o.drapeIntensity,
    meshQuality: o.meshQuality,
  };
}

import type { SeamContinuity } from "../lib/formaScript";

export interface DeductionItem {
  index: string;
  title: string;
  equation: string;
  evaluated: string;
  deduction: string;
}

export function mathematicalDeductions(p: KitParams, c?: SeamContinuity): DeductionItem[] {
  const chestRatio = (2 * p.aChest) / p.totalHeight;
  const spanRatio = (2 * p.cuffOuterX) / p.totalHeight;
  const cervicalDeg = (Math.atan2(p.neckBackSeamZ - p.neckFrontSeamZ, 2 * p.bNeck + 2.95) * 180) / Math.PI;
  return [
    {
      index: "01",
      title: "Ramanujan 2D-to-3D Isometric Perimeter Conservation",
      equation: "2 W_flat = pi * [3(a + b) - sqrt((3a + b)(a + 3b))]",
      evaluated: `W_flat = ${p.flatChest.toFixed(1)} cm, 2b = ${(2 * p.bChest).toFixed(1)} cm  =>  2a_3D = ${(2 * p.aChest).toFixed(1)} cm  (2a/H = ${chestRatio.toFixed(3)})`,
      deduction:
        "A shirt with 50.2 cm flat pit-to-pit (100.4 cm circumference) does NOT project to 50.2 cm width in 3D: wrapping around a 23.8 cm deep ribcage contracts the frontal 3D width to 39.0 cm (0.534 of height), matching the lean silhouette in FRONT & BACK VIEW.",
    },
    {
      index: "02",
      title: "3-Term Harmonic Boundary Solution for Drop-Tail Hem",
      equation: "z_hem(theta) = z_0 - c_1 sin(theta) + c_2 cos(2 theta)",
      evaluated: `Back = ${p.hemBackZ.toFixed(2)} cm | Front = ${p.hemFrontZ.toFixed(2)} cm | Side Arch = ${p.hemSideZ.toFixed(2)} cm`,
      deduction:
        "Solving simultaneously for the three orthographic landmarks visible across FRONT, BACK, and SIDE VIEW yields z_0 = 1.74 cm, c_1 = 0.425 cm, c_2 = 1.31 cm—capturing both the rear footballer drop-tail and lateral hip arch in a single C-infinity loop.",
    },
    {
      index: "03",
      title: "Tilted 3D Cervical Collar Space Curve & Ribbed Offset",
      equation: "z_neck(theta) = 69.35 + 2.95 sin(theta) + 0.90 cos(2 theta)",
      evaluated: `2a_neck = ${(2 * p.aNeck).toFixed(1)} cm | Cervical Tilt = ${cervicalDeg.toFixed(1)} deg | Rib = ${p.collarHeight.toFixed(2)} cm`,
      deduction:
        "Measured from SIDE VIEW, the crew-neck plane pitches forward ~34 deg while projecting to a 0.43 collar-to-chest width ratio in FRONT VIEW, exposing the inner back-neck binding tape across z = 68..70 cm.",
    },
    {
      index: "04",
      title: "Cardinal-Preserving Harmonic Squircle & Pectoral Gaussians",
      equation: "C(theta) = (cos theta - kappa cos 3theta)/(1 - kappa),  dy_pec = -A exp(-(|x|-x_p)^2/2s_x^2 - (v-v_p)^2/2s_v^2)",
      evaluated: `kappa = 0.056 (+11.8% diagonal ribcage fullness) | Pec Peak = 1.18 cm @ |x| = 7.3 cm`,
      deduction:
        "Normalizing by (1 - kappa) preserves exact cardinal widths (a, b) while squaring the diagonal chest/back corners, superposed with twin pectoral mounds, sternal valley, scapular convexity, and lumbar S-curve.",
    },
    {
      index: "05",
      title: "G1 Shoulder Seam: Sleeve Tangent to the Body (dS/ds . n_T = 0)",
      equation:
        "S(s,phi) = H(P0, P1, m0, m1; s/SB),  P0 = T(v(phi),theta(phi)) + 0.21 n_T,  m0 = kappa0 L u,  u = proj_{T}(d) with |a_tau| <= tan30 a_c",
      evaluated: c
        ? `Seam crease angle: ${c.legacyMaxDeg.toFixed(1)} deg -> ${c.g1MaxDeg.toFixed(1)} deg max | ${c.legacyMeanDeg.toFixed(1)} deg -> ${c.g1MeanDeg.toFixed(1)} deg mean (measured, live)`
        : "Seam crease angle measured live",
      deduction:
        "The old sleeve left the body along the chord to its next station, so body and sleeve met at up to 66-88 deg: the shoulder read as a tube stuck on. Now the start tangent is projected into the torso tangent plane (G1), kept >= 60 deg across the seam (no sheared slivers), Gaussian-smoothed along the seam (sigma 8 deg, no pinch), with handle and end-tangent bounds (kappa0 L, |m1| <= 1.1 L) so no line can cross another. The sleeve starts 0.21 cm above the panel: a lapped seam, as real fabric lies over the panel edge.",
    },
    {
      index: "06",
      title: "Shoulder Slope & Orthogonal Cuff Abduction Kinematics",
      equation: "theta_cuff = alpha_arm = arctan(dz_cuff / dx_cuff),  monotone Fritsch-Carlson Hermite",
      evaluated: `Shoulder Slope = ${p.shoulderSlopeDeg.toFixed(1)} deg | Arm Abduction = ${p.sleeveAbductDeg.toFixed(1)} deg | Span/H = ${spanRatio.toFixed(3)}`,
      deduction:
        "Because the cuff rim is perpendicular to the humerus axis, the 18.8 deg upward tilt of the cuff in FRONT VIEW directly reveals the 18.8 deg arm abduction angle (71.2 deg below horizontal). Monotone cubic slopes ensure det(J) > 0 everywhere.",
    },
    {
      index: "07",
      title: "Zero-Mean Paired-Gaussian Catenary Drape Flutes",
      equation: "F_k(x, v) = A_k sin(pi u)(1 - 0.35u) [exp(-d^2/2) - 0.42 exp(-(d - 1.35)^2/2)]",
      evaluated: `Drape Gain = ${p.drapeIntensity.toFixed(2)}x | 4 Front + 3 Back + 3 Bicep Catenary Rays`,
      deduction:
        "Projecting paired crest-trough Gaussian rays along gravity tension lines from the lower outer pectorals, scapulae, and armpit creases creates realistic fabric flutes while preserving sleek lateral X-silhouettes.",
    },
    {
      index: "08",
      title: "Torso Shoulder Obeys the Shoulder-Slope Equation",
      equation: "a_sh(v) = a_neck + (z(1,0) - z(v,0)) / tan(alpha),   a(v) = smin(a_body(v), a_sh(v); k = 7 cm)",
      evaluated: c
        ? `Measured torso shoulder slope ${c.torsoShoulderSlopeDeg.toFixed(1)} deg vs design ${p.shoulderSlopeDeg.toFixed(1)} deg (old torso: 49 deg cone)`
        : `Design shoulder slope ${p.shoulderSlopeDeg.toFixed(1)} deg`,
      deduction:
        "The old torso narrowed to the neck as a 49-31 deg cone while the sleeve was aimed along a 20 deg shoulder line, so any smooth join had to bend: that bend was the 'tent' at the shoulder. Inverting the shoulder line z_sh(x) for the width makes the torso's own shoulder follow the design slope; a polynomial smooth-min rounds the acromion with radius k = 7 cm, which must exceed the sleeve handle reach or the tangent lines cross over the corner.",
    },
    {
      index: "09",
      title: "Corner-Free Raglan Loop with a Flat Neck Edge",
      equation: "v = VC + VA sin(phi),  theta = -span(sin phi) sgn(cos phi)|cos phi|^r(sin phi),  r: 1 (armpit) -> 0.6 (neck)",
      evaluated: c
        ? `Worst loop corner ${c.legacyLoopCornerDeg.toFixed(1)} deg -> ${c.g1LoopCornerDeg.toFixed(1)} deg | span 0.66 -> 0.96 rad over the upper chest/back`
        : "Smooth raglan loop",
      deduction:
        "clamp(v) and max(0, sin phi) put corners into the old seam loop; each corner was carried down the sleeve as a ridge along the top of the shoulder. The loop is now C-infinity: no clamp, a smoothstep span that widens so the front and back seams fall diagonally down the chest and back (the sleeve saddle covers the whole shoulder top), and a superellipse whose exponent drops to 0.6 at the neck so v_top - v ~ |theta|^3.3, a flat ~6 cm neck edge, as in a real raglan pattern. The hidden recess under the sleeve uses the same loop: R = -1.2 smoothstep(0, 0.12, d)^2, exactly 0 on and outside the seam.",
    },
  ];
}
