import { useId } from "react";
import type { KitColorOverrides } from "../lib/kits";
import {
  BACK_MANE_H,
  BACK_MANE_W,
  BACK_SLEEVE_L_MATRIX,
  FITTED_BACK_MANE,
  FITTED_FRONT_LION,
  FRONT_LION_H,
  FRONT_LION_W,
  FRONT_SLEEVE_L_MATRIX,
} from "../lib/sleeveLionMath";

export interface SleeveLionInks {
  /** Base mid-tone fur plate */
  mid: string;
  /** Highlight plate (muzzle pad, brow ridge, bright mane locks) */
  light: string;
  /** Deep shadow plate (eye socket, nostril, whisker dots, jaw, mane crevices) */
  dark: string;
  /** Subtle knit fiber tie-in color */
  fiber: string;
}

function parseHex(hex: string): [number, number, number] {
  const c = hex.replace("#", "");
  if (c.length !== 6) return [128, 128, 128];
  return [
    parseInt(c.slice(0, 2), 16),
    parseInt(c.slice(2, 4), 16),
    parseInt(c.slice(4, 6), 16),
  ];
}

function mixHex(a: string, b: string, t: number): string {
  const [ar, ag, ab] = parseHex(a);
  const [br, bg, bb] = parseHex(b);
  const k = Math.max(0, Math.min(1, t));
  const r = Math.round(ar + (br - ar) * k);
  const g = Math.round(ag + (bg - ag) * k);
  const bl = Math.round(ab + (bb - ab) * k);
  return `rgb(${r},${g},${bl})`;
}

/** Derive calibrated 3-tone lion plates from the live kit palette swatches.
 *  Matches the luminance separation measured on the neutral flat-lay photos
 *  (kids_away.jpg: L=68/113/173; kids_home.jpg: scarlet/crimson/oxblood)
 *  while staying 100% reactive to user swatch edits. */
export function sleeveLionInksFor(
  kitId: "home" | "away",
  c: Pick<KitColorOverrides, "primary" | "secondary" | "sleeveArtDark" | "sleeveArtMid">
): SleeveLionInks {
  if (kitId === "home") {
    return {
      light: mixHex(c.primary, "#EF303C", 0.22),
      mid: mixHex(c.primary, c.sleeveArtMid, 0.52),
      dark: mixHex(c.sleeveArtDark, c.sleeveArtMid, 0.22),
      fiber: c.sleeveArtDark,
    };
  }
  // Matches measured neutral flat-lay plates (L ≈ 67 / 113 / 173) while tracking live swatch edits
  return {
    light: mixHex(c.secondary, "#94A0B0", 0.48),
    mid: mixHex(c.primary, "#768090", 0.55),
    dark: mixHex(c.sleeveArtDark, "#4E5566", 0.55),
    fiber: c.sleeveArtDark,
  };
}

export type LionLayerFilter = "both" | "dark" | "light";

/** Reusable SVG artwork renderer for either the native photo frame (Pattern Lab)
 *  or registered onto the flat-lay sleeve (JerseyFlatLay). */
export function SleeveLionVector({
  variant,
  inks,
  layerFilter = "both",
  outline = null,
  includeBase = true,
  includeFibers = true,
  shadowOpacity = 1,
}: {
  variant: "front" | "back";
  inks: SleeveLionInks;
  layerFilter?: LionLayerFilter;
  outline?: string | null;
  includeBase?: boolean;
  includeFibers?: boolean;
  shadowOpacity?: number;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const isFront = variant === "front";
  const paths = isFront ? FITTED_FRONT_LION : FITTED_BACK_MANE;
  const fiberId = `lion-fib-${uid}`;
  const clipId = `lion-cap-${uid}`;
  const w = isFront ? FRONT_LION_W : BACK_MANE_W;
  const h = isFront ? FRONT_LION_H : BACK_MANE_H;
  const fibStep = isFront ? 9 : 4.5;
  const fibH = isFront ? 42 : 22;
  const sw = isFront ? 1.5 : 0.85;

  if (outline) {
    return (
      <g>
        <path
          d={isFront ? FITTED_FRONT_LION.cap : FITTED_BACK_MANE.roi}
          fill="none"
          stroke="rgba(148,163,184,0.65)"
          strokeWidth={sw * 0.9}
          strokeDasharray={isFront ? "8 5" : "4 3"}
        />
        {(layerFilter === "both" || layerFilter === "light") && (
          <path
            d={paths.light}
            fill="none"
            stroke="#38BDF8"
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        )}
        {(layerFilter === "both" || layerFilter === "dark") && (
          <path
            d={paths.dark}
            fill="none"
            stroke={outline}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        )}
      </g>
    );
  }

  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <path d={isFront ? FITTED_FRONT_LION.roi : FITTED_BACK_MANE.roi} />
        </clipPath>
        {includeFibers && (
          <pattern id={fiberId} patternUnits="userSpaceOnUse" width={fibStep} height={fibH}>
            <path
              d={`M${(fibStep * 0.2).toFixed(1)} 2v${(fibH * 0.34).toFixed(1)} M${(fibStep * 0.2).toFixed(1)} ${(fibH * 0.62).toFixed(1)}v${(fibH * 0.28).toFixed(1)} M${(fibStep * 0.72).toFixed(1)} 0v${(fibH * 0.2).toFixed(1)} M${(fibStep * 0.72).toFixed(1)} ${(fibH * 0.38).toFixed(1)}v${(fibH * 0.4).toFixed(1)}`}
              stroke={inks.fiber}
              strokeWidth={isFront ? 1.15 : 0.65}
            />
          </pattern>
        )}
      </defs>

      <g clipPath={includeBase ? `url(#${clipId})` : undefined}>
        {/* 1. Mid-tone posterized sublimation plate */}
        {includeBase && (
          <rect x={0} y={0} width={w} height={h} fill={inks.mid} />
        )}

        {/* 2. Highlight plate (bright muzzle pad, sculpted brow & cheek, luminous mane locks) */}
        {(layerFilter === "both" || layerFilter === "light") && (
          <path
            d={paths.light}
            fill={inks.light}
            fillRule="evenodd"
            opacity={0.94 * shadowOpacity}
          />
        )}

        {/* 3. Deep shadow plate (eye socket, nostril, whisker follicle dots, jaw shadow, mane crevices) */}
        {(layerFilter === "both" || layerFilter === "dark") && (
          <path
            d={paths.dark}
            fill={inks.dark}
            fillRule="evenodd"
            opacity={0.96 * shadowOpacity}
          />
        )}

        {/* 4. Subtle vertical knit micro-strands tying the sublimated plates into the fabric */}
        {includeFibers && (
          <rect
            x={0}
            y={0}
            width={w}
            height={h}
            fill={`url(#${fiberId})`}
            opacity={0.09}
          />
        )}
      </g>
    </g>
  );
}

/** Garment-space placement wrapper for Home & Away set-in sleeves in JerseyFlatLay (viewBox 0 0 600 640). */
export function SleeveLionPanel({
  kitId,
  side,
  sleeve,
  colors,
}: {
  kitId: "home" | "away";
  side: "front" | "back";
  sleeve: "left" | "right";
  colors: Pick<KitColorOverrides, "primary" | "secondary" | "sleeveArtDark" | "sleeveArtMid">;
}) {
  const inks = sleeveLionInksFor(kitId, colors);
  const matrix = side === "front" ? FRONT_SLEEVE_L_MATRIX : BACK_SLEEVE_L_MATRIX;

  // Screen-right sleeve is the exact horizontal mirror of screen-left across torso center x = 300.
  const mirrorWrap = sleeve === "right" ? "translate(600 0) scale(-1 1)" : undefined;

  return (
    <g transform={mirrorWrap}>
      {/* Fill upper-sleeve backdrop smoothly in mid-tone so there are zero micro-gaps near armscye/shoulder curve */}
      <path
        d={
          side === "front"
            ? "M28 95 L182 95 L182 232 Q112 262 30 202 Z"
            : "M28 95 L182 95 L182 246 Q112 268 30 206 Z"
        }
        fill={side === "back" && kitId === "away" ? colors.primary : inks.mid}
      />
      <g transform={matrix}>
        <SleeveLionVector
          variant={side}
          inks={inks}
          includeBase={false}
          includeFibers
          shadowOpacity={side === "front" ? 1 : 0.96}
        />
      </g>
    </g>
  );
}
