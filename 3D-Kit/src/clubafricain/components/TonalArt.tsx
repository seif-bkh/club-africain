import { useId } from "react";
import { FITTED_MOTIFS, MOTIF_HEIGHT, MOTIF_WIDTH, type MotifPlacement } from "../lib/thirdPatternMath";

export {
  BACK_TONAL_ART,
  REFERENCE_TONAL_ART,
  SLEEVE_LEFT_TONAL_ART,
  SLEEVE_RIGHT_TONAL_ART,
  TORSO_TONAL_ART,
} from "../lib/thirdPatternMath";

export interface TonalInks {
  ink: string;
  echo: string;
  ground: string;
}

function tone(hex: string, towardWhite: number): string {
  const value = hex.replace("#", "");
  const channels = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16));
  const mapped = channels.map((c) => Math.round(c + (255 - c) * towardWhite));
  return `rgb(${mapped.join(",")})`;
}

/** Both ink depths follow the editable Third-kit swatches. */
export function tonalInksFor(colors: {
  primary: string;
  secondary: string;
  sleeveArtDark: string;
}): TonalInks {
  return {
    ink: tone(colors.secondary, 0.2),
    echo: tone(colors.sleeveArtDark, 0.06),
    ground: colors.primary,
  };
}

/** The source contours are drawn at native 313x488 photo coordinates.
 *  Two smooth luminance masks feather the crop on each edge. Repeated copies
 *  therefore interlock rather than showing square, stamped tile boundaries.
 */
export function TonalArtDefs({
  prefix,
  inks,
  outline = null,
}: {
  prefix: string;
  inks: TonalInks;
  outline?: string | null;
}) {
  const fadeX = `${prefix}-fade-x`;
  const fadeY = `${prefix}-fade-y`;
  const maskX = `${prefix}-mask-x`;
  const maskY = `${prefix}-mask-y`;
  const fibers = `${prefix}-fiber-strands`;

  return (
    <>
      <linearGradient id={fadeX} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={MOTIF_WIDTH} y2="0">
        <stop offset="0%" stopColor="#000" />
        <stop offset="10%" stopColor="#fff" />
        <stop offset="90%" stopColor="#fff" />
        <stop offset="100%" stopColor="#000" />
      </linearGradient>
      <linearGradient id={fadeY} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={MOTIF_HEIGHT}>
        <stop offset="0%" stopColor="#000" />
        <stop offset="8%" stopColor="#fff" />
        <stop offset="92%" stopColor="#fff" />
        <stop offset="100%" stopColor="#000" />
      </linearGradient>
      <mask id={maskX} maskUnits="userSpaceOnUse" x="0" y="0" width={MOTIF_WIDTH} height={MOTIF_HEIGHT} style={{ maskType: "luminance" }}>
        <rect width={MOTIF_WIDTH} height={MOTIF_HEIGHT} fill={`url(#${fadeX})`} />
      </mask>
      <mask id={maskY} maskUnits="userSpaceOnUse" x="0" y="0" width={MOTIF_WIDTH} height={MOTIF_HEIGHT} style={{ maskType: "luminance" }}>
        <rect width={MOTIF_WIDTH} height={MOTIF_HEIGHT} fill={`url(#${fadeY})`} />
      </mask>
      <pattern id={fibers} patternUnits="userSpaceOnUse" width="6" height="32">
        <path d="M1 2v11 M1 21v8 M4.5 0v4 M4.5 11v14" stroke={inks.ground} strokeWidth="0.8" />
      </pattern>

      {FITTED_MOTIFS.map((motif, i) => (
        <g key={i}>
          <g id={`${prefix}-shadow-${i}`} mask={`url(#${maskX})`}>
            <g mask={`url(#${maskY})`}>
              <path d={motif.shadow} fill="#fff" fillRule="evenodd" />
            </g>
          </g>
          <g id={`${prefix}-main-${i}`} mask={`url(#${maskX})`}>
            <g mask={`url(#${maskY})`}>
              <path d={motif.main} fill="#fff" fillRule="evenodd" />
            </g>
          </g>
          {outline && (
            <g id={`${prefix}-outline-${i}`} mask={`url(#${maskX})`}>
              <g mask={`url(#${maskY})`}>
                <path d={motif.main} fill="none" stroke={outline} strokeWidth="0.95" strokeLinejoin="round" />
              </g>
            </g>
          )}
        </g>
      ))}
    </>
  );
}

/** A staggered repeat of the SAME reference-derived cubic equations. */
export function TonalArt({
  prefix,
  items,
  inks,
  strength = 1,
  outline = null,
}: {
  prefix: string;
  items: readonly MotifPlacement[];
  inks: TonalInks;
  strength?: number;
  outline?: string | null;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const shadowMask = `${prefix}-${uid}-shadow-union`;
  const mainMask = `${prefix}-${uid}-main-union`;
  const fiberPattern = `${prefix}-fiber-strands`;

  const uses = (layer: "shadow" | "main" | "outline") =>
    items.map((item, i) => {
      const sx = item.scale * (item.mirror ? -1 : 1);
      const transform =
        `translate(${item.cx} ${item.cy}) rotate(${item.angle}) ` +
        `scale(${sx} ${item.scale}) translate(${-MOTIF_WIDTH / 2} ${-MOTIF_HEIGHT / 2})`;
      return (
        <use
          key={i}
          href={`#${prefix}-${layer}-${item.variant}`}
          transform={transform}
          opacity={Math.max(0, Math.min(1, item.opacity))}
        />
      );
    });

  if (outline) return <g opacity={Math.min(1, strength)}>{uses("outline")}</g>;

  return (
    <g>
      <defs>
        <mask id={shadowMask} maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="640" style={{ maskType: "luminance" }}>
          <rect width="600" height="640" fill="#000" />
          {uses("shadow")}
        </mask>
        <mask id={mainMask} maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="640" style={{ maskType: "luminance" }}>
          <rect width="600" height="640" fill="#000" />
          {uses("main")}
        </mask>
      </defs>
      {/* Union masks prevent two repeats from doubling the ink where they overlap. */}
      <rect width="600" height="640" fill={inks.echo} opacity={Math.min(0.75, 0.32 * strength)} mask={`url(#${shadowMask})`} />
      <rect width="600" height="640" fill={inks.ink} opacity={Math.min(0.75, 0.30 * strength)} mask={`url(#${mainMask})`} />
      <rect width="600" height="640" fill={`url(#${fiberPattern})`} opacity="0.22" mask={`url(#${mainMask})`} />
    </g>
  );
}
