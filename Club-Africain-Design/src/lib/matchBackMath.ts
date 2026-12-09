import { MATCH_CAP_HEIGHT, MATCH_LETTERING } from "../data/matchLettering";
import { buildDistressedHoop } from "./organicPatterns";

export type RearEdition = "match" | "shop";

export interface BackNameset {
  enabled: boolean;
  name: string;
  number: string;
}

export const MATCH_BACK_PREVIEW = { name: "LEFRI9I", number: "17" } as const;

// Ratios estimated from the supplied match photo, flattened around the spine.
const REAR_NECK_Y = 81;
const REAR_HEM_Y = 581;
const rearY = (fraction: number) => REAR_NECK_Y + fraction * (REAR_HEM_Y - REAR_NECK_Y);
const FIRST_LIGHT = 0.138;
const LIGHT_PITCH = 0.198;
const LIGHT_HEIGHT = 0.092;
const HOOP_BOW = 2.4;

export const MATCH_BACK = {
  center: 300,
  mottoY: rearY(0.052),
  mottoWidth: 112,
  nameBaseline: rearY(FIRST_LIGHT + LIGHT_HEIGHT) + HOOP_BOW - 8,
  nameCapHeight: 34,
  nameWidth: 220,
  numberTop: rearY(FIRST_LIGHT + LIGHT_HEIGHT) + HOOP_BOW + 10,
  numberHeight: rearY(0.444) - REAR_NECK_Y,
  numberWidth: 229,
  shopSponsorY: rearY(FIRST_LIGHT) + 10,
  shopStilY: rearY(FIRST_LIGHT + LIGHT_PITCH * 3) + 7,
} as const;

export const AWAY_REAR_YOKE = "M130 48H470V124C415 122 360 115 300 115S186 122 130 124Z";
export const MATCH_REAR_COLLAR = "M230 68 Q300 85 370 68 L368 81 Q300 99 232 81 Z";
export const HOME_REAR_HEM = "M150 564 Q300 590 450 564 V610 H150 Z";
export const HOME_REAR_SLEEVE_CUTOFF = "M30 194 Q107 257 174 225 L184 312 H24 Z";

/** Paint the light hoops on a continuous dark shoulder/body ground. */
export function buildMatchBackHoops(amplitude: number, fleckDensity: number) {
  return Array.from({ length: 5 }, (_, i) => {
    const start = FIRST_LIGHT + i * LIGHT_PITCH;
    return buildDistressedHoop(130, 470, rearY(start), rearY(start + LIGHT_HEIGHT), {
      variant: 8 + i,
      amplitude,
      fleckDensity,
      curvedBaseline: HOOP_BOW,
      skipBot: i === 4,
    });
  });
}

export function normalizeMatchName(value: string) {
  const normalized = value.normalize("NFC").toUpperCase().replace(/[\u2018\u2019]/g, "'").trim().replace(/\s+/g, " ");
  return Array.from(normalized)
    .map((char) => MATCH_LETTERING[char] ? char : char.normalize("NFD").charAt(0))
    .filter((char) => MATCH_LETTERING[char])
    .slice(0, 14).join("");
}

interface LetterOptions {
  baseline: number;
  capHeight: number;
  maxWidth: number;
  tracking: number;
  rise?: number;
}

/** Arc letters follow y(x) = baseline + rise * ((x - center) / halfWidth)^2. */
export function layoutMatchLetters(value: string, options: LetterOptions) {
  const { baseline, capHeight, maxWidth, rise = 0, tracking } = options;
  const glyphs = Array.from(value).flatMap((char) => MATCH_LETTERING[char] ? [MATCH_LETTERING[char]] : []);
  const sy = capHeight / MATCH_CAP_HEIGHT;
  const nativeWidth = glyphs.reduce((acc, [advance]) => acc + advance, 0) + Math.max(0, glyphs.length - 1) * tracking;
  const sx = nativeWidth ? Math.min(sy, maxWidth / nativeWidth) : sy;
  const halfWidth = Math.max(1, nativeWidth * sx / 2);
  let cursor = -halfWidth;

  return glyphs.map(([advance, d]) => {
    const offset = cursor + advance * sx / 2;
    const y = baseline + rise * (offset / halfWidth) ** 2;
    const angle = Math.atan(2 * rise * offset / (halfWidth * halfWidth)) * 180 / Math.PI;
    cursor += (advance + tracking) * sx;
    return { d, advance, x: MATCH_BACK.center + offset, y, angle, sx, sy };
  });
}

type Point = readonly [number, number];
const DIGIT_HEIGHT = 180;
const DIGIT_TRACKING = 10;
const CUT_SLOPE = 1.12;
const CUT_WIDTH = 2.8;

// Chamfered sports-number outlines. The smaller loops are even-odd counters.
const digit = (width: number, foot: number, ...rings: string[]) => ({ width, foot, rings });
const DIGITS: Readonly<Record<string, ReturnType<typeof digit>>> = {
  "0": digit(94, 47, "22,0 72,0 94,22 94,157 72,180 22,180 0,157 0,22", "30,31 25,37 25,143 30,149 64,149 69,143 69,37 64,31"),
  "1": digit(62, 46, "32,0 62,0 62,180 32,180 32,40 0,53 0,23"),
  "2": digit(96, 38, "24,0 73,0 96,24 96,59 32,145 32,150 96,150 96,180 0,180 0,135 69,47 69,36 62,30 34,30 27,36 27,49 0,49 0,24"),
  "3": digit(94, 47, "0,0 72,0 94,22 94,69 79,88 94,107 94,156 72,180 0,180 0,150 61,150 68,143 68,109 62,103 20,103 20,75 62,75 68,69 68,36 62,30 0,30"),
  "4": digit(100, 72, "51,0 86,0 86,106 100,106 100,135 86,135 86,180 58,180 58,135 0,135 0,103", "58,37 24,106 58,106"),
  "5": digit(94, 47, "0,0 94,0 94,30 27,30 27,71 71,71 94,94 94,157 72,180 0,180 0,150 60,150 67,143 67,108 60,101 0,101"),
  "6": digit(94, 46, "23,0 89,0 89,30 34,30 26,38 26,69 71,69 94,92 94,157 71,180 23,180 0,157 0,23", "32,98 26,105 26,142 32,149 62,149 68,142 68,105 62,98"),
  "7": digit(92, 24, "0,0 92,0 92,26 37,180 7,180 63,31 0,31"),
  "8": digit(94, 47, "22,0 72,0 94,22 94,68 78,89 94,109 94,158 72,180 22,180 0,158 0,109 16,89 0,68 0,22", "31,29 26,35 26,67 32,74 62,74 68,67 68,35 62,29", "31,105 26,112 26,143 32,151 62,151 68,143 68,112 62,105"),
  "9": digit(94, 43, "23,0 71,0 94,23 94,157 71,180 5,180 5,150 60,150 68,142 68,111 23,111 0,88 0,23", "32,30 26,37 26,74 32,81 62,81 68,74 68,37 62,30"),
};

// Intersect each ring with both half-planes outside the diagonal slit. This
// cuts the ink itself, rather than drawing a white line over the artwork.
function clipRing(points: Point[], score: (point: Point) => number): Point[] {
  return points.flatMap((to, i) => {
    const from = points[(i + points.length - 1) % points.length];
    const a = score(from);
    const b = score(to);
    const crossing = (a >= 0) !== (b >= 0);
    const result: Point[] = [];
    if (crossing) {
      const t = a / (a - b);
      result.push([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]);
    }
    if (b >= 0) result.push(to);
    return result;
  });
}

export function digitCutDistance(x: number, y: number, width: number) {
  const intercept = 135 + (width - 92) * 0.62;
  return (y + CUT_SLOPE * x - intercept) / Math.hypot(1, CUT_SLOPE);
}

const CUT_DIGITS = Object.fromEntries(Object.entries(DIGITS).map(([key, glyph]) => {
  const contours = glyph.rings.map((ring) => ring.split(" ").map((pair): Point => {
    const [x, y] = pair.split(",").map(Number);
    return [x, y];
  }));
  const d = [-1, 1].flatMap((sign) => contours.map((ring) =>
    clipRing(ring, ([x, y]) => sign * digitCutDistance(x, y, glyph.width) - CUT_WIDTH / 2)
  )).filter((ring) => ring.length > 2).map((ring) =>
    `M${ring.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}Z`
  ).join("");
  return [key, { ...glyph, d }];
}));

export function layoutMatchNumbers(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 2);
  const glyphs = Array.from(digits, (value) => CUT_DIGITS[value]);
  const sy = MATCH_BACK.numberHeight / DIGIT_HEIGHT;
  const nativeWidth = glyphs.reduce((acc, g) => acc + g.width, 0) + Math.max(0, digits.length - 1) * DIGIT_TRACKING;
  const sx = nativeWidth ? Math.min(sy, MATCH_BACK.numberWidth / nativeWidth) : sy;
  let x = MATCH_BACK.center - nativeWidth * sx / 2;
  return glyphs.map(({ d, foot, width }, i) => {
    const result = { digit: digits[i], d, foot, width, x, y: MATCH_BACK.numberTop, sx, sy };
    x += (width + DIGIT_TRACKING) * sx;
    return result;
  });
}