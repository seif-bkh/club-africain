import type { KitParams } from "../data/kitStandard";

const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));

const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

function hermiteProfile(pts: [number, number, number][], v: number): number {
  if (v <= pts[0][0]) return pts[0][1];
  if (v >= pts[pts.length - 1][0]) return pts[pts.length - 1][1];
  for (let i = 0; i < pts.length - 1; i++) {
    const [v0, y0, m0] = pts[i];
    const [v1, y1, m1] = pts[i + 1];
    if (v <= v1) {
      const h = v1 - v0;
      const t = (v - v0) / h;
      const t2 = t * t;
      const t3 = t2 * t;
      return (
        (2 * t3 - 3 * t2 + 1) * y0 +
        (t3 - 2 * t2 + t) * h * m0 +
        (-2 * t3 + 3 * t2) * y1 +
        (t3 - t2) * h * m1
      );
    }
  }
  return pts[pts.length - 1][1];
}

/** Fritsch–Carlson monotone cubic interpolation guaranteeing zero overshoot between knots. */
function monotoneCubic(knots: [number, number][], s: number): number {
  const n = knots.length;
  if (s <= knots[0][0]) return knots[0][1];
  if (s >= knots[n - 1][0]) return knots[n - 1][1];
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((knots[i + 1][1] - knots[i][1]) / (knots[i + 1][0] - knots[i][0]));
  }
  const m = new Array<number>(n);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    m[i] = d[i - 1] * d[i] <= 0 ? 0 : 0.5 * (d[i - 1] + d[i]);
  }
  for (let i = 0; i < n - 1; i++) {
    if (Math.abs(d[i]) < 1e-12) {
      m[i] = 0;
      m[i + 1] = 0;
    } else {
      const a = m[i] / d[i];
      const b = m[i + 1] / d[i];
      const h = Math.hypot(a, b);
      if (h > 3) {
        m[i] = (3 / h) * a * d[i];
        m[i + 1] = (3 / h) * b * d[i];
      }
    }
  }
  return hermiteProfile(
    knots.map(([sv, yv], i) => [sv, yv, m[i]]),
    s
  );
}

/** Paired crest-trough Gaussian drape flute along a diagonal tension ray x_c(v). */
function drapeRay(
  x: number,
  v: number,
  xStart: number,
  xEnd: number,
  vStart: number,
  vEnd: number,
  width: number,
  amp: number
): number {
  if (v <= vStart || v >= vEnd) return 0;
  const u = (v - vStart) / (vEnd - vStart);
  const env = Math.sin(Math.PI * u) * (1 - 0.35 * u);
  const xc = xStart + (xEnd - xStart) * u;
  const d = (x - xc) / width;
  return amp * env * (Math.exp(-0.5 * d * d) - 0.42 * Math.exp(-0.5 * Math.pow(d - 1.35, 2)));
}

function formatSheet(
  name: string,
  rows: [number, number, number][][],
  thickness: number,
  closed: boolean,
  matStr: string
): string {
  const rowStrs = rows.map(
    (r) => `[${r.map(([x, y, z]) => `(${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)})`).join(",")}]`
  );
  return `${name} = sheet([\n${rowStrs.join(",\n")}\n], t=${thickness.toFixed(2)}, closed=${closed}) | smooth(angle=68) | ${matStr}`;
}

/**
 * Generates the complete watertight Forma-Pipe script for the White Kit Prototype.
 * Parts generated in Forma's Z-up scene (`cm`):
 *   - `torso`: Scalloped drop-tail hem -> tapered waist -> squircle/pectoral chest -> tilted crew-neck rim
 *   - `sleeve_r`, `sleeve_l`: Surface-coupled Raglan saddle sleeves with 20 deg shoulder slope & 2 cm cuff bands
 *   - `collar_rib`: 3D cervical-tilted ribbed crew-neck collar band
 *   - `neck_tape`: Inner back-neck woven binding tape visible inside the collar opening
 */
type V3 = [number, number, number];
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross3 = (a: V3, b: V3): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const norm3 = (a: V3): V3 => {
  const L = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / L, a[1] / L, a[2] / L];
};

function smoothstepG(e0: number, e1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}


/** Raglan seam loop constants: v(phi) = VC + VA sin(phi) spans armpit (0.722) to collar (0.993) with NO clamp. */
const RAG_VC = 0.8575;
const RAG_VA = 0.1355;
/** Loop angular span: 0.66 rad at armpit level, widening to 0.96 rad over the upper front/back faces so the
 *  seams fall diagonally down the chest and back and the sleeve saddle covers the whole shoulder top. */
const ragSpan = (sp: number) => 0.66 + 0.30 * smoothstepG(0.0, 0.65, sp);
/** Superellipse exponent: theta = -span * sgn(cos)|cos|^R gives a flat ~5 cm neck edge instead of a 1 cm-radius apex. */
/** Superellipse exponent varies along the seam: r = 1 (ellipse) at the armpit, r = 0.45 at the neck, where
 *  v_top - v ~ |theta|^(2/r) = |theta|^3.3 gives a flat ~6 cm neck edge. */
const ragR = (sp: number) => 1 - 0.40 * smoothstepG(0.2, 0.9, sp);
const sgnPow = (x: number, r: number) => Math.sign(x) * Math.pow(Math.abs(x), r);

export interface SeamContinuity {
  /** Crease angle (deg) between torso and sleeve surface normals along the raglan seam. */
  legacyMaxDeg: number;
  legacyMeanDeg: number;
  g1MaxDeg: number;
  g1MeanDeg: number;
  /** Turning angle (deg) of the worst corner in the raglan loop itself. */
  legacyLoopCornerDeg: number;
  g1LoopCornerDeg: number;
  /** Measured slope (deg) of the torso's own shoulder line at theta = 0, between v = 0.955 and 0.995. */
  torsoShoulderSlopeDeg: number;
}

export function buildShirtScript(p: KitParams): string {
  return shirtModel(p, true).script;
}

/** Measures G1 continuity of the shoulder seam without generating the full mesh. */
export function seamContinuity(p: KitParams): SeamContinuity {
  return shirtModel(p, false).continuity;
}

function shirtModel(p: KitParams, withScript: boolean): { script: string; continuity: SeamContinuity } {
  const scaleZ = p.totalHeight / 73.0;
  const scaleX = p.aChest / 19.52;
  const bUpper = p.bChest * 0.824;
  const gain = p.drapeIntensity;

  /** Height of the torso surface: harmonic drop-tail hem (v=0) blended into the tilted collar curve (v=1). */
  function zAt(v: number, th: number): number {
    const dzHem = (-0.425 * Math.sin(th) + 1.31 * Math.cos(2 * th)) * scaleZ;
    const wHem = Math.pow(clamp(1 - v / 0.30, 0, 1), 2);
    const dzNeck = (2.95 * Math.sin(th) + 0.90 * Math.cos(2 * th)) * scaleZ;
    const wNeck = Math.pow(clamp((v - 0.70) / 0.30, 0, 1), 2);
    return (1.74 + 67.61 * v) * scaleZ + dzHem * wHem + dzNeck * wNeck;
  }

  // Shoulder line through the HPS at the design slope alpha:  z_sh(x) = z(1,0) - (x - a_neck) tan(alpha)
  // inverted for the torso width:                            a_sh(v) = a_neck + (z(1,0) - z(v,0)) / tan(alpha)
  const tanSh = Math.tan((p.shoulderSlopeDeg * Math.PI) / 180);
  const zHpsLat = zAt(1, 0);
  /** Polynomial smooth minimum (C1): rounds the acromion corner with radius ~ k. */
  const smin = (x: number, y: number, k: number) => {
    const h = Math.max(k - Math.abs(x - y), 0) / k;
    return Math.min(x, y) - (h * h * k) / 4;
  };

  function evalTorsoPoint(v: number, th: number, depressArmhole = true): [number, number, number, number, number] {
    // 1. Vertical harmonic curves for scalloped drop-tail hem (v=0) and tilted cervical collar (v=1)
    const z = zAt(v, th);

    // 2. Monotone cubic cross-section semi-axes a(v), b(v) & sagittal center yc(v)
    // Width = smooth min(body profile, shoulder line). The torso's own shoulder therefore has exactly the
    // design slope, so the G1 sleeve continues it instead of bending from a 49-degree cone to 20 degrees.
    const aBody = monotoneCubic(
      [
        [0.00, p.aHem],
        [0.34, p.aWaist],
        [0.72, p.aChest],
        [1.00, p.aChest + 0.55],
      ],
      v
    );
    const aSh = p.aNeck + (zHpsLat - zAt(v, 0)) / tanSh;
    const a = smin(aBody, aSh, 7.0); // k = 7 cm: acromion rounding radius must exceed the sleeve handle reach

    const b = monotoneCubic(
      [
        [0.00, p.bHem],
        [0.34, p.bWaist],
        [0.73, p.bChest],
        [0.89, bUpper],
        [1.00, p.bNeck],
      ],
      v
    );

    const yc = monotoneCubic(
      [
        [0.00, -0.15],
        [0.45, -0.35],
        [0.74, -0.75],
        [0.90, -1.25],
        [1.00, -1.70],
      ],
      v
    );

    // 3. Cardinal-preserving harmonic squircle
    const kappa = 0.056 * (1 - smoothstep(0.80, 0.98, v));
    const C = (Math.cos(th) - kappa * Math.cos(3 * th)) / (1 - kappa);
    const S = (Math.sin(th) + kappa * Math.sin(3 * th)) / (1 - kappa);

    let x = a * C;
    let y = yc + b * S;

    const frontMask = Math.pow(Math.max(0, -Math.sin(th)), 1.3);
    const backMask = Math.pow(Math.max(0, Math.sin(th)), 1.3);
    const ax = Math.abs(x);

    // 4. Anatomical Twin Pectorals, Sternal Valley, Scapulae & Lumbar Curve
    const pecEnvV = Math.exp(-Math.pow((v - 0.72) / 0.11, 2) * 0.5);
    const pecMound = 1.18 * Math.exp(-Math.pow((ax - 7.3 * scaleX) / (4.8 * scaleX), 2) * 0.5) * pecEnvV * frontMask;
    const sternum = -0.30 * Math.exp(-Math.pow(ax / (2.3 * scaleX), 2) * 0.5) * pecEnvV * frontMask;
    y -= pecMound + sternum;

    const scapEnvV = Math.exp(-Math.pow((v - 0.79) / 0.11, 2) * 0.5);
    const scapMound = 0.82 * Math.exp(-Math.pow((ax - 7.4 * scaleX) / (5.2 * scaleX), 2) * 0.5) * scapEnvV * backMask;
    const lumbar = -0.45 * Math.exp(-Math.pow((v - 0.38) / 0.16, 2) * 0.5) * Math.pow(backMask, 1.5);
    y += scapMound + lumbar;

    // 5. Paired-Gaussian Catenary Drape Flutes
    if (gain > 0.001) {
      const fRays =
        drapeRay(ax, v, 10.6 * scaleX, 14.6 * scaleX, 0.03, 0.69, 1.15 * scaleX, 0.78 * gain) +
        drapeRay(ax, v, 5.6 * scaleX, 8.8 * scaleX, 0.03, 0.62, 1.28 * scaleX, 0.54 * gain) +
        drapeRay(ax, v, 14.6 * scaleX, 16.9 * scaleX, 0.03, 0.46, 0.98 * scaleX, 0.58 * gain) +
        drapeRay(x, v, -1.4 * scaleX, 1.6 * scaleX, 0.04, 0.54, 1.45 * scaleX, 0.36 * gain);
      y -= fRays * frontMask;

      const bRays =
        drapeRay(ax, v, 10.2 * scaleX, 13.4 * scaleX, 0.03, 0.71, 1.18 * scaleX, 0.80 * gain) +
        drapeRay(ax, v, 4.6 * scaleX, 6.5 * scaleX, 0.03, 0.67, 1.32 * scaleX, 0.58 * gain) +
        drapeRay(ax, v, 14.4 * scaleX, 16.5 * scaleX, 0.03, 0.44, 1.02 * scaleX, 0.54 * gain);
      y += bRays * backMask;
    }

    const sideOblique =
      0.32 *
      gain *
      Math.exp(-Math.pow((v - 0.17) / 0.10, 2) * 0.5) *
      Math.pow(Math.abs(Math.cos(th)), 2.2) *
      Math.abs(Math.sin(th)) *
      Math.sin(26 * v + 2.6 * Math.abs(Math.sin(th)));

    // 6. Twin-needle 2.0 cm hem band + topstitch groove + side seams
    const hemBand = 0.13 * (1 - smoothstep(0.025, 0.031, v));
    const hemStitch = -0.09 * Math.exp(-Math.pow((v - 0.031) / 0.0038, 2) * 0.5);
    const sideSeam =
      -0.08 *
      Math.exp(-Math.pow(Math.abs(Math.sin(th)) / 0.025, 2) * 0.5) *
      (1 - smoothstep(0.68, 0.72, v));

    // 7. Depress hidden lateral shoulder core beneath the Raglan Saddle.
    //    C1 window B(v) = s(v;a,b)^2 [1 - s(v;c,d)^2] has B = B' = 0 at all boundaries,
    //    eliminating the visible shoulder crease caused by the previous hard window.
    //    Loop-aligned recess: d(v,theta) = halfSpan(v) - |theta_local| is the angular depth
    //    inside the raglan loop. R = -D * smoothstep(0, w, d)^2 is identically 0 on and outside
    //    the seam (so nothing can show outside the sleeve) and has zero slope at the seam.
    let armTuck = 0;
    if (depressArmhole) {
      const sp = (v - RAG_VC) / RAG_VA;
      if (Math.abs(sp) < 1) {
        const halfSpan = ragSpan(sp) * Math.pow(Math.sqrt(1 - sp * sp), ragR(sp));
        const wrapped = Math.atan2(Math.sin(th), Math.cos(th));
        const thLocal = Math.cos(th) >= 0 ? wrapped : Math.atan2(Math.sin(Math.PI - th), Math.cos(Math.PI - th));
        const depth = halfSpan - Math.abs(thLocal);
        // Fade out beside the neck (v > 0.975), where the loop is narrow and the 0.21 cm lap already clears.
        if (depth > 0) armTuck = -1.2 * Math.pow(smoothstep(0, 0.12, depth), 2) * (1 - smoothstep(0.975, 0.993, v));
      }
    }

    const dr = sideOblique + hemBand + hemStitch + sideSeam + armTuck;
    const rLen = Math.hypot(C / a, S / b) || 1;
    const nx = C / a / rLen;
    const ny = S / b / rLen;

    x += dr * nx;
    y += dr * ny;

    return [x, y, z, nx, ny];
  }

  /**
   * Raglan seam loop in torso parameter space.
   *  smooth (new):  v = VC + VA sin(phi),            theta = -span(sin phi) cos(phi), span uses softPos  -> C-infinity
   *  legacy (old):  v = clamp(0.860 + 0.148 sin phi, 0.722, 0.995), span uses max(0, sin phi)          -> corners
   */
  function raglanParams(phi: number, side: number, legacyLoop = false): { v: number; th: number } {
    const sp = Math.sin(phi);
    const cp = Math.cos(phi);
    const v = legacyLoop ? clamp(0.860 + 0.148 * sp, 0.722, 0.995) : RAG_VC + RAG_VA * sp;
    const span = legacyLoop ? 0.66 - 0.28 * Math.max(0, sp) : ragSpan(sp);
    const thLocal = legacyLoop ? -span * cp : -span * sgnPow(cp, ragR(sp));
    return { v, th: side > 0 ? thLocal : Math.PI - thLocal };
  }

  function evalRaglanRootOnTorso(phi: number, side: number, legacyLoop = false) {
    const { v, th } = raglanParams(phi, side, legacyLoop);
    return evalTorsoPoint(v, th, true);
  }

  /** Outward unit normal of the torso surface: n = normalize(T_theta x T_v), central differences. */
  function torsoNormal(v: number, th: number): V3 {
    const h = 1e-3;
    const pv1 = evalTorsoPoint(Math.min(1, v + h), th, true);
    const pv0 = evalTorsoPoint(Math.max(0, v - h), th, true);
    const pt1 = evalTorsoPoint(v, th + h, true);
    const pt0 = evalTorsoPoint(v, th - h, true);
    const Tv: V3 = [pv1[0] - pv0[0], pv1[1] - pv0[1], pv1[2] - pv0[2]];
    const Tt: V3 = [pt1[0] - pt0[0], pt1[1] - pt0[1], pt1[2] - pt0[2]];
    let n = norm3(cross3(Tt, Tv));
    const P = evalTorsoPoint(v, th, true);
    if (dot3(n, [P[0], P[1] + 0.6, 0]) < 0) n = [-n[0], -n[1], -n[2]];
    return n;
  }

  /** Original chord-directed sleeve (C0 at the seam). Still used for s >= SB and as the "before" reference. */
  function legacySleevePoint(s: number, phi: number, side: number, legacyLoop = false): [number, number, number] {
    const sp = Math.sin(phi);
    const cp = Math.cos(phi);
    const topW = 0.5 * (sp + 1);

    const [rx, ry, rz, rnx, rny] = evalRaglanRootOnTorso(phi, side, legacyLoop);
    const rnz = 0.24 * Math.max(0, sp);
    const rnL = Math.hypot(rnx, rny, rnz) || 1;
    const rxAbs = Math.abs(rx);

    const x0 = rxAbs - 0.055 * Math.abs(rnx / rnL);
    const y0 = ry - 0.055 * (rny / rnL);
    const z0 = rz - 0.045 * (rnz / rnL);

    const ks = 0.035;
    const spS = (sp + ks * Math.sin(3 * phi)) / (1 - ks);
    const cpS = (cp - ks * Math.cos(3 * phi)) / (1 - ks);

    const x1Bot = p.aChest + 0.33;
    const x1Top = p.acromionX;
    const z1Bot = 48.55 * scaleZ;
    const z1Top = p.acromionZ;

    const x1 = (1 - topW) * x1Bot + topW * x1Top;
    const y1 = -0.65 - (7.25 * (p.bChest / 11.9) - 0.45 * topW) * cpS;
    const z1 = (1 - topW) * z1Bot + topW * z1Top;

    const cx3 = 0.5 * (p.cuffOuterX + p.cuffInnerX);
    const rx3 = 0.5 * (p.cuffOuterX - p.cuffInnerX);
    const cz3 = 0.5 * (p.cuffOuterZ + p.cuffInnerZ);
    const rz3 = 0.5 * (p.cuffOuterZ - p.cuffInnerZ);

    const x3 = cx3 + rx3 * spS;
    const y3 = -1.10 - p.cuffDepthHalf * cpS;
    const z3 = cz3 + rz3 * spS;

    const x2Bot = 0.54 * x1Bot + 0.46 * p.cuffInnerX;
    const x2Top = 0.46 * x1Top + 0.54 * p.cuffOuterX + 0.45;
    const z2Bot = 0.52 * z1Bot + 0.48 * p.cuffInnerZ;
    const z2Top = 0.54 * z1Top + 0.46 * p.cuffOuterZ + 0.65;

    const x2 = 0.5 * (x2Top + x2Bot) + 0.5 * (x2Top - x2Bot) * spS;
    const y2 = -0.88 - 6.25 * (p.bChest / 11.9) * cpS;
    const z2 = 0.5 * (z2Top + z2Bot) + 0.5 * (z2Top - z2Bot) * spS;

    const seamStep = 0.045 * smoothstep(0.0, 0.04, s) * (1 - smoothstep(0.10, 0.26, s));

    let xAbs = monotoneCubic([[0.00, x0], [0.30, x1], [0.62, x2], [1.00, x3]], s) + seamStep * Math.abs(rnx / rnL);
    let y = monotoneCubic([[0.00, y0], [0.30, y1], [0.62, y2], [1.00, y3]], s) + seamStep * (rny / rnL);
    let z = monotoneCubic([[0.00, z0], [0.30, z1], [0.62, z2], [1.00, z3]], s) + seamStep * (rnz / rnL);

    const deltoid = 0.52 * Math.exp(-Math.pow((s - 0.34) / 0.14, 2) * 0.5) * Math.pow(topW, 1.5);
    z += deltoid * 0.55;
    xAbs += deltoid * 0.45;

    const detailEnv = smoothstep(0.14, 0.26, s);
    const underDiag = Math.pow(clamp(0.60 - 0.55 * sp, 0, 1), 1.15);
    const sleeveCrease =
      gain *
      (drapeRay(s, 0.5, 0.30, 0.46, 0.0, 1.0, 0.058, 0.34) +
        drapeRay(s, 0.5, 0.48, 0.64, 0.0, 1.0, 0.065, 0.26) +
        drapeRay(s, 0.5, 0.66, 0.78, 0.0, 1.0, 0.068, 0.16)) *
      underDiag *
      (0.40 + 0.60 * Math.abs(cp));

    // (Overarm groove removed: a 3-degree Gaussian on a 6.7-degree ring grid collapses onto one vertex
    // row and renders as a hard ridge along the top of the shoulder. The prototype has no overarm seam.)
    const overSeam = 0;

    const cuffBand = 0.13 * smoothstep(0.898, 0.915, s);
    const cuffStitch = -0.09 * Math.exp(-Math.pow((s - 0.893) / 0.010, 2) * 0.5);

    const dr = detailEnv * (sleeveCrease + overSeam + cuffBand + cuffStitch);
    const nx = sp * 0.94;
    const ny = -cp;
    const nz = sp * 0.34;
    const nL = Math.hypot(nx, ny, nz) || 1;

    xAbs += (nx / nL) * dr;
    y += (ny / nL) * dr;
    z += (nz / nL) * dr;

    return [side * xAbs, y, z];
  }

  /**
   * Blend the proven root patch into the rotating cross-section frame.
   * W(s) = smoothstep(0.10, 0.46, s) has W = W' = W'' = 0 at the endpoints,
   * so the handoff is curvature-continuous rather than merely positional.
   */
  /**
   * G1 sleeve root patch, s in [0, SB]:
   *   S(s) = H(P0, P1, m0, m1; s/SB)                      (cubic Hermite)
   *   P0 = T(v(phi), theta(phi)) - delta n_T             (on the torso, delta < t/2)
   *   m0 = L * (d - lambda (d.n_T) n_T)/|...|            (tangent-plane projection  ->  dS/ds . n_T = 0  ->  G1)
   *   P1 = legacy(SB),  m1 = SB * d legacy/ds (SB)       (C1 hand-off to the rest of the sleeve)
   * lambda = 1 on the visible seam, relaxed to 0.65 deep in the armpit where a real garment folds.
   */
  const SB = 0.30;
  const TAN_MAX = Math.tan((30 * Math.PI) / 180); // transversality: sleeve lines stay >= 60 deg from the seam

  type SeamFrame = { P0: V3; P1: V3; m1: V3; n: V3; tau: V3; c: V3; d: V3; L: number };
  const frameCache = new Map<string, SeamFrame>();

  /** Per-seam-point frame: root P0 on the torso, torso normal n, seam tangent tau, conormal c = n x tau. */
  function seamFrame(phi: number, side: number): SeamFrame {
    const key = `${side}:${phi.toFixed(7)}`;
    const hit = frameCache.get(key);
    if (hit) return hit;
    const { v, th } = raglanParams(phi, side);
    const T = evalTorsoPoint(v, th, true);
    const n = torsoNormal(v, th);
    // Lapped seam: the sleeve starts (t_torso + t_sleeve)/2 = 0.21 cm ABOVE the body panel, as real sleeve
    // fabric lies over the panel edge. The shells never coincide, so no z-fighting sliver along the seam.
    const lap = 0.21;
    const P0: V3 = [T[0] + lap * n[0], T[1] + lap * n[1], T[2] + lap * n[2]];
    const P1 = legacySleevePoint(SB, phi, side) as V3;
    const h = 0.004;
    const a1 = legacySleevePoint(SB + h, phi, side);
    const a0 = legacySleevePoint(SB - h, phi, side);
    const m1: V3 = [((a1[0] - a0[0]) / (2 * h)) * SB, ((a1[1] - a0[1]) / (2 * h)) * SB, ((a1[2] - a0[2]) / (2 * h)) * SB];
    const d = sub3(P1, P0);
    const L = Math.hypot(d[0], d[1], d[2]);
    const gA = evalRaglanRootOnTorso(phi + 1e-3, side);
    const gB = evalRaglanRootOnTorso(phi - 1e-3, side);
    const tr: V3 = [gA[0] - gB[0], gA[1] - gB[1], gA[2] - gB[2]];
    const tau = norm3(sub3(tr, [n[0] * dot3(tr, n), n[1] * dot3(tr, n), n[2] * dot3(tr, n)]));
    let c = norm3(cross3(n, tau));
    if (dot3(c, d) < 0) c = [-c[0], -c[1], -c[2]];
    const f = { P0, P1, m1, n, tau, c, d, L };
    frameCache.set(key, f);
    return f;
  }

  /** Project w into the tangent plane (c, tau) and clamp its along-seam share: |a_tau| <= tan(30deg) a_c. */
  function tangentTransversal(w: V3, f: SeamFrame): V3 {
    const mag = Math.hypot(w[0], w[1], w[2]) || 1;
    const ac = Math.max(dot3(w, f.c), 0.25 * mag);
    const at = clamp(dot3(w, f.tau), -TAN_MAX * ac, TAN_MAX * ac);
    return norm3([ac * f.c[0] + at * f.tau[0], ac * f.c[1] + at * f.tau[1], ac * f.c[2] + at * f.tau[2]]);
  }

  /**
   * Direction field u(phi), Gaussian-smoothed along the seam (sigma = 8 deg, 9 taps) and then re-projected
   * into the tangent plane at phi. Smoothing bounds du/dphi, so neighbouring sleeve lines cannot bunch into
   * a pinch at the neck-edge corners; re-projection keeps dS/ds . n_T = 0 exactly (G1).
   */
  function smoothDir(phi: number, side: number): V3 {
    const acc: V3 = [0, 0, 0];
    const step = (4 * Math.PI) / 180;
    for (let k = -4; k <= 4; k++) {
      const w = Math.exp(-0.5 * Math.pow((k * 4) / 8, 2));
      const fk = seamFrame(phi + k * step, side);
      const uk = tangentTransversal(fk.d, fk);
      acc[0] += w * uk[0];
      acc[1] += w * uk[1];
      acc[2] += w * uk[2];
    }
    return tangentTransversal(acc, seamFrame(phi, side));
  }

  /**
   * G1 sleeve root patch, s in [0, SB]:
   *   S(s) = H(P0, P1, m0, m1; s/SB)          cubic Hermite
   *   m0 = kappa0 L u(phi)                    u in the torso tangent plane  ->  dS/ds . n_T = 0  (G1)
   *   P1 = legacy(SB), m1 = SB legacy'(SB)    C1 hand-off to the rest of the sleeve
   */
  function g1SleevePoint(s: number, phi: number, side: number): V3 {
    if (s >= SB) return legacySleevePoint(s, phi, side);
    const f = seamFrame(phi, side);
    const sp = Math.sin(phi);
    let u = smoothDir(phi, side);
    // Hidden armpit fold only (sin phi < -0.55): allow a real fold by blending toward the chord direction,
    // whose lines diverge and cannot cross. The visible seam keeps exact tangency.
    const wFold = smoothstep(-0.45, -0.78, sp);
    if (wFold > 0) {
      const dHat = norm3(f.d);
      u = norm3([u[0] * (1 - wFold) + dHat[0] * wFold, u[1] * (1 - wFold) + dHat[1] * wFold, u[2] * (1 - wFold) + dHat[2] * wFold]);
    }
    // Offsets of a convex curve self-intersect once reach > radius of curvature: shorter handle at the
    // tight neck edge, longer on the flat front/back seams.
    const kappa0 = 0.75 - 0.22 * smoothstep(0.35, 0.9, sp) - 0.25 * smoothstep(-0.5, -0.9, sp);
    const m0: V3 = [u[0] * f.L * kappa0, u[1] * f.L * kappa0, u[2] * f.L * kappa0];
    // Hermite loop-free bound: |m1| <= 1.1 L. Direction kept, so the hand-off stays G1 (only speed changes).
    const m1Len = Math.hypot(f.m1[0], f.m1[1], f.m1[2]) || 1;
    const m1Scale = Math.min(1, (1.1 * f.L) / m1Len);
    const m1: V3 = [f.m1[0] * m1Scale, f.m1[1] * m1Scale, f.m1[2] * m1Scale];

    const t = s / SB;
    const t2 = t * t, t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1, h10 = t3 - 2 * t2 + t, h01 = -2 * t3 + 3 * t2, h11 = t3 - t2;
    return [
      h00 * f.P0[0] + h10 * m0[0] + h01 * f.P1[0] + h11 * m1[0],
      h00 * f.P0[1] + h10 * m0[1] + h01 * f.P1[1] + h11 * m1[1],
      h00 * f.P0[2] + h10 * m0[2] + h01 * f.P1[2] + h11 * m1[2],
    ];
  }

  function evalSleevePoint(s: number, phi: number, side: number): [number, number, number] {
    return g1SleevePoint(s, phi, side);
  }

  /** Crease angle along the seam: angle between n_T and the sleeve normal S_phi x S_s at s -> 0. */
  function creaseStats(sleeve: (s: number, phi: number) => V3, legacyLoop: boolean) {
    const N = 96;
    const eps = 0.006;
    const dphi = (2 * Math.PI) / N;
    let maxDeg = 0;
    let sum = 0;
    let count = 0;
    for (let i = 0; i < N; i++) {
      const phi = i * dphi;
      if (Math.sin(phi) < -0.55) continue; // deep armpit fold is hidden; measure the visible seam
      const { v, th } = raglanParams(phi, 1, legacyLoop);
      const nT = torsoNormal(v, th);
      const S0 = sleeve(0.0015, phi);
      const Ss = sub3(sleeve(0.0015 + eps, phi), S0);
      const Sp = sub3(sleeve(0.0015, phi + 0.5 * dphi), sleeve(0.0015, phi - 0.5 * dphi));
      let nS = norm3(cross3(Sp, Ss));
      if (dot3(nS, nT) < 0) nS = [-nS[0], -nS[1], -nS[2]];
      const deg = (Math.acos(clamp(dot3(nS, nT), -1, 1)) * 180) / Math.PI;
      maxDeg = Math.max(maxDeg, deg);
      sum += deg;
      count++;
    }
    return { max: maxDeg, mean: sum / Math.max(1, count) };
  }

  /** Worst turning angle between consecutive chords of the seam loop in 3D (a corner = large angle). */
  function loopCorner(legacyLoop: boolean) {
    const N = 192;
    const pts: V3[] = [];
    for (let i = 0; i < N; i++) {
      const r = evalRaglanRootOnTorso((2 * Math.PI * i) / N, 1, legacyLoop);
      pts.push([r[0], r[1], r[2]]);
    }
    let worst = 0;
    for (let i = 0; i < N; i++) {
      const a = norm3(sub3(pts[i], pts[(i - 1 + N) % N]));
      const b = norm3(sub3(pts[(i + 1) % N], pts[i]));
      worst = Math.max(worst, (Math.acos(clamp(dot3(a, b), -1, 1)) * 180) / Math.PI);
    }
    return worst;
  }

  const legacyCrease = creaseStats((s, phi) => legacySleevePoint(s, phi, 1, true) as V3, true);
  const g1Crease = creaseStats((s, phi) => g1SleevePoint(s, phi, 1), false);
  const continuity: SeamContinuity = {
    legacyMaxDeg: legacyCrease.max,
    legacyMeanDeg: legacyCrease.mean,
    g1MaxDeg: g1Crease.max,
    g1MeanDeg: g1Crease.mean,
    legacyLoopCornerDeg: loopCorner(true),
    g1LoopCornerDeg: loopCorner(false),
    torsoShoulderSlopeDeg: (() => {
      const A = evalTorsoPoint(0.955, 0, false);
      const B = evalTorsoPoint(0.995, 0, false);
      return (Math.atan2(B[2] - A[2], A[0] - B[0]) * 180) / Math.PI;
    })(),
  };
  if (!withScript) return { script: "", continuity };

  function evalCollarPoint(w: number, th: number): [number, number, number] {
    const [tx, ty, tz, nx, ny] = evalTorsoPoint(0.992, th, false);
    const height = p.collarHeight;
    const inward = 0.68 * w + 0.14 * w * w;
    const upY = -0.34;
    const upZ = 0.94;
    const ribBulk = 0.19 * smoothstep(0.0, 0.18, w) * (1 - 0.25 * smoothstep(0.84, 1.0, w));
    const out = ribBulk - inward;

    const x = tx + nx * out;
    const y = ty + ny * out + upY * height * (w - 0.06);
    const z = tz + upZ * height * (w - 0.06);
    return [x, y, z];
  }

  const hi = p.meshQuality === "high";
  const NT_TH = hi ? 100 : 72;
  const NT_V = hi ? 72 : 52;
  const NS_PHI = hi ? 72 : 48;
  const NS_S = hi ? 30 : 22;
  const NC_TH = hi ? 64 : 48;
  const NC_W = 8;

  // Non-uniform rows: the shoulder top now spans only v in [0.90, 1] but ~13 cm of width, so it gets
  // its own dense band of rows instead of 4 coarse ones.
  const vRows: number[] = [];
  const nLow = Math.round(NT_V * 0.75);
  const nTop = NT_V - nLow;
  for (let j = 0; j <= nLow; j++) vRows.push((0.9 * j) / nLow);
  for (let j = 1; j <= nTop; j++) vRows.push(0.9 + (0.1 * j) / nTop);
  const torsoRows: [number, number, number][][] = [];
  for (const v of vRows) {
    const ring: [number, number, number][] = [];
    for (let i = 0; i < NT_TH; i++) {
      const th = (2 * Math.PI * i) / NT_TH;
      const [x, y, z] = evalTorsoPoint(v, th);
      ring.push([x, y, z]);
    }
    torsoRows.push(ring);
  }

  const buildSleeveRows = (side: number) => {
    const rows: [number, number, number][][] = [];
    for (let j = 0; j <= NS_S; j++) {
      const s = j / NS_S;
      const ring: [number, number, number][] = [];
      for (let i = 0; i < NS_PHI; i++) {
        const phi = side > 0 ? (2 * Math.PI * i) / NS_PHI : (2 * Math.PI * (NS_PHI - i)) / NS_PHI;
        ring.push(evalSleevePoint(s, phi, side));
      }
      rows.push(ring);
    }
    return rows;
  };

  const collarRows: [number, number, number][][] = [];
  for (let j = 0; j <= NC_W; j++) {
    const w = j / NC_W;
    const ring: [number, number, number][] = [];
    for (let i = 0; i < NC_TH; i++) {
      const th = (2 * Math.PI * i) / NC_TH;
      ring.push(evalCollarPoint(w, th));
    }
    collarRows.push(ring);
  }

  const tapeRows: [number, number, number][][] = [];
  const NTAPE_U = 26;
  const NTAPE_V = 4;
  for (let j = 0; j <= NTAPE_V; j++) {
    const tv = j / NTAPE_V;
    const vTorso = 0.960 + 0.022 * tv;
    const row: [number, number, number][] = [];
    for (let i = 0; i <= NTAPE_U; i++) {
      const th = Math.PI * 0.16 + (Math.PI * 0.68 * i) / NTAPE_U;
      const [tx, ty, tz, nx, ny] = evalTorsoPoint(vTorso, th, false);
      row.push([tx - nx * 0.24, ty - ny * 0.24, tz]);
    }
    tapeRows.push(row);
  }

  const matBody = `mat("kit_white", color=(0.965, 0.965, 0.970), roughness=0.64, metallic=0.0)`;
  const matTrim = `mat("kit_rib", color=(0.952, 0.952, 0.958), roughness=0.74, metallic=0.0)`;

  const script = [
    `# Forma-Pipe Parametric Football Shirt (Adult M Raglan Prototype, Z-up cm)`,
    `# Shoulder seam G1 crease: max ${continuity.g1MaxDeg.toFixed(1)} deg (legacy ${continuity.legacyMaxDeg.toFixed(1)} deg)`,
    `units("cm")`,
    formatSheet("torso", torsoRows, 0.26, true, matBody),
    formatSheet("sleeve_r", buildSleeveRows(1), 0.16, true, matBody),
    formatSheet("sleeve_l", buildSleeveRows(-1), 0.16, true, matBody),
    formatSheet("collar_rib", collarRows, 0.36, true, matTrim),
    formatSheet("neck_tape", tapeRows, 0.12, false, matTrim),
  ].join("\n");
  return { script, continuity };
}
