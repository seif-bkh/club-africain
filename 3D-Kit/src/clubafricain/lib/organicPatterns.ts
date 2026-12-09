/* Organic, non-linear vector pattern generators derived directly from the
 * official Club Africain 2026/27 Kelme macro photography (DSC00113, DSC00017,
 * DSC00089, and Third kit macro 6.jpg).
 */

import { BRUSH_BAND_A, BRUSH_BAND_B } from "../data/brushContours";

export interface DistressedHoopGeometry {
  /** Closed SVG path for the main torn brush-stroke hoop */
  mainPath: string;
  /** Tiny slanted dry-brush paint flecks floating just outside top/bottom edges */
  flecksPath: string;
  /** Narrow slanted gaps/tears biting just inside top/bottom edges (filled w/ alternate color) */
  notchesPath: string;
}

/** Deterministic pseudo-random in [-1, 1] */
function hash(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return (s - Math.floor(s)) * 2 - 1;
}

/** Build a distressed brush-stroke horizontal hoop using the real traced profiles
 *  from DSC00113.jpg plus signature ~42° slanted dry-brush bristle tears & flecks.
 *  When amplitude === 0, yields a clean straight rectangle (useful for comparison!).
 */
export function buildDistressedHoop(
  x0: number,
  x1: number,
  yTop: number,
  yBot: number,
  options: {
    variant?: number;
    amplitude?: number; // 0 = straight line, 1 = authentic 26/27 Kelme macro
    fleckDensity?: number; // 0..1.6
    curvedBaseline?: number; // subtle chest drape curve (px)
    skipTop?: boolean; // true for top shoulder yoke
    skipBot?: boolean; // true for bottom hem trim edge
  } = {}
): DistressedHoopGeometry {
  const {
    variant = 0,
    amplitude = 1.0,
    fleckDensity = 1.0,
    curvedBaseline = 0,
    skipTop = false,
    skipBot = false,
  } = options;

  const w = x1 - x0;
  const h = Math.max(12, yBot - yTop);

  if (amplitude <= 0.01) {
    const mainPath = `M${x0.toFixed(1)},${yTop.toFixed(1)} L${x1.toFixed(1)},${yTop.toFixed(
      1
    )} L${x1.toFixed(1)},${yBot.toFixed(1)} L${x0.toFixed(1)},${yBot.toFixed(1)} Z`;
    return { mainPath, flecksPath: "", notchesPath: "" };
  }

  const profile = variant % 2 === 0 ? BRUSH_BAND_A : BRUSH_BAND_B;
  const N = profile.top.length; // 160 samples across width
  const flip = Math.floor(variant / 2) % 2 === 1;
  const shift = (variant * 37) % N;

  const sampleEdge = (arr: readonly number[], i: number, isTop: boolean): number => {
    const rawIdx = flip ? N - 1 - ((i + shift) % N) : (i + shift) % N;
    const base = arr[rawIdx]; // real optical trace offset fraction of band height
    // Blend subtle diagonal bristle serration observed in DSC00113 macro
    const spikeSeed = rawIdx + variant * 19 + (isTop ? 0 : 500);
    const r = hash(spikeSeed);
    const fineBristle = Math.abs(r) > 0.72 ? Math.sign(r) * 0.055 * (Math.abs(r) - 0.65) * 2.8 : 0;
    // Macro organic swell along the hoop (real printed hoops dip gently ~2-3px)
    const t = i / (N - 1);
    const swell =
      0.018 * Math.sin(t * Math.PI * 3.2 + variant * 1.9) +
      0.011 * Math.cos(t * Math.PI * 6.7 - variant * 1.1);
    return (base * 1.38 + fineBristle + swell) * h * amplitude;
  };

  const drape = (t: number) => Math.sin(t * Math.PI) * curvedBaseline;

  const topPts: string[] = [];
  const botPts: string[] = [];
  const step = 1;

  if (skipTop) {
    topPts.push(`${x0.toFixed(1)},${yTop.toFixed(1)}`);
    topPts.push(`${x1.toFixed(1)},${yTop.toFixed(1)}`);
  } else {
    for (let i = 0; i < N; i += step) {
      const t = i / (N - 1);
      const x = x0 + t * w;
      const dy = sampleEdge(profile.top, i, true);
      // Slight diagonal shear on jagged teeth so bristles slant dynamically like DSC00113
      const dx = dy < -1.8 ? Math.min(2.6, Math.abs(dy) * 0.42) * (flip ? -1 : 1) : 0;
      topPts.push(`${(x + dx).toFixed(1)},${(yTop + dy + drape(t)).toFixed(1)}`);
    }
  }

  if (skipBot) {
    botPts.push(`${x1.toFixed(1)},${yBot.toFixed(1)}`);
    botPts.push(`${x0.toFixed(1)},${yBot.toFixed(1)}`);
  } else {
    for (let i = N - 1; i >= 0; i -= step) {
      const t = i / (N - 1);
      const x = x0 + t * w;
      const dy = sampleEdge(profile.bot, i, false);
      const dx = dy > 1.8 ? -Math.min(2.8, Math.abs(dy) * 0.48) * (flip ? -1 : 1) : 0;
      botPts.push(`${(x + dx).toFixed(1)},${(yBot + dy + drape(t)).toFixed(1)}`);
    }
  }

  const mainPath = `M${topPts[0]} L${topPts.slice(1).join(" L")} L${botPts.join(" L")} Z`;

  // Detached diagonal dry-brush ink flecks & interior slanted white tear slashes (matching DSC00113!)
  const flecks: string[] = [];
  const notches: string[] = [];
  const count = Math.round(28 * fleckDensity);

  for (let k = 0; k < count; k++) {
    const seed = variant * 113 + k * 29;
    const t = ((hash(seed) + 1) * 0.48) + 0.02;
    const x = x0 + t * w;
    const slant = (3.2 + Math.abs(hash(seed + 1)) * 5.2) * (k % 3 === 0 ? -1 : 1);
    const thick = (0.9 + Math.abs(hash(seed + 2)) * 1.45) * Math.min(1.5, amplitude);
    const reach = (2.2 + Math.abs(hash(seed + 3)) * 5.0) * amplitude;
    const dr = drape(t);

    if (!skipTop && k % 2 === 0) {
      // Slanted detached ink sliver just above top edge
      const yBase = yTop + dr - (1.1 + Math.abs(hash(seed + 4)) * 3.1) * amplitude;
      flecks.push(
        `M${x.toFixed(1)},${yBase.toFixed(1)} L${(x + slant).toFixed(1)},${(yBase - reach).toFixed(
          1
        )} L${(x + slant + thick * 1.4).toFixed(1)},${(yBase - reach + thick * 0.7).toFixed(
          1
        )} L${(x + thick * 1.1).toFixed(1)},${(yBase + thick * 0.5).toFixed(1)} Z`
      );
      // Matching white dry-brush notch cutting slightly into the top of the stripe
      if (k % 4 === 0) {
        const ny = yTop + dr + 0.4;
        notches.push(
          `M${(x - 1.5).toFixed(1)},${(ny - 1.2).toFixed(1)} L${(x + slant * 0.85).toFixed(
            1
          )},${(ny + reach * 0.85).toFixed(1)} L${(x + slant * 0.85 + thick * 1.3).toFixed(
            1
          )},${(ny + reach * 0.4).toFixed(1)} L${(x + thick * 1.9).toFixed(1)},${(
            ny - 1.2
          ).toFixed(1)} Z`
        );
      }
    }

    if (!skipBot && k % 2 === 1) {
      // Slanted ink flick hanging beneath bottom edge (distinctive in DSC00113 center!)
      const yBase = yBot + dr + (0.9 + Math.abs(hash(seed + 5)) * 2.8) * amplitude;
      flecks.push(
        `M${x.toFixed(1)},${yBase.toFixed(1)} L${(x - slant).toFixed(1)},${(yBase + reach).toFixed(
          1
        )} L${(x - slant + thick * 1.5).toFixed(1)},${(yBase + reach - thick * 0.5).toFixed(
          1
        )} L${(x + thick * 1.2).toFixed(1)},${(yBase - thick * 0.4).toFixed(1)} Z`
      );
      // Slanted white tear cutting UP into bottom of stripe (iconic DSC00113 signature!)
      if (k % 3 === 1) {
        const ny = yBot + dr - 0.3;
        notches.push(
          `M${x.toFixed(1)},${(ny + 1.5).toFixed(1)} L${(x + slant * 0.9).toFixed(1)},${(
            ny - reach * 1.05
          ).toFixed(1)} L${(x + slant * 0.9 + thick * 1.55).toFixed(1)},${(
            ny - reach * 0.5
          ).toFixed(1)} L${(x + thick * 2.1).toFixed(1)},${(ny + 1.5).toFixed(1)} Z`
        );
      }
    }
  }

  return {
    mainPath,
    flecksPath: flecks.join(" "),
    notchesPath: notches.join(" "),
  };
}

/** Deterministic staggered vertical-bar jacquard knit tiles matching Kelme's 26/27
 *  engineered fabric visible in DSC00017.jpg, DSC00113.jpg, and Third macro 6.jpg. */
export interface JacquardRect {
  x: number;
  y: number;
  w: number;
  h: number;
  op: number;
}

export const JACQUARD_TILE_SIZE = 72;

export const JACQUARD_RECTS: readonly JacquardRect[] = (() => {
  const out: JacquardRect[] = [];
  const cols = 24;
  for (let c = 0; c < cols; c++) {
    const x = c * 3;
    // Diagonal organic wave envelope matching real jacquard clusters
    let y = ((c * 11) % 13);
    let idx = 0;
    while (y < JACQUARD_TILE_SIZE - 2) {
      const wave = Math.sin((c / cols) * Math.PI * 2 + (y / JACQUARD_TILE_SIZE) * Math.PI * 2);
      const r = hash(c * 41 + idx * 17);
      if (wave > -0.25 && r > -0.15) {
        const h = 3.5 + Math.floor(((r + 1) * 0.5) * 11);
        out.push({
          x: Number(x.toFixed(1)),
          y: Number(y.toFixed(1)),
          w: 1.45,
          h: Number(Math.min(h, JACQUARD_TILE_SIZE - y - 1).toFixed(1)),
          op: Number((0.42 + (wave + 0.25) * 0.42).toFixed(2)),
        });
        y += h + 3 + (idx % 3) * 2;
      } else {
        y += 6.5;
      }
      idx++;
    }
  }
  return out;
})();

/* Shoulder lion-head (front) & flowing lion-mane (back) geometry moved to
 * src/lib/sleeveLionMath.ts + src/data/sleeveLionContours.ts (photo-fitted). */
