import { forwardRef, useId } from "react";
import {
  CREST_PATHS,
  CREST_SHIELD_OFFSET_Y,
  CREST_STAR_PATH,
  CREST_VIEWBOX_NO_STAR,
  CREST_VIEWBOX_WITH_STAR,
  LEGACY_CREST_PATHS,
  LEGACY_CREST_VIEWBOX,
} from "../data/crestPaths";

export type CrestLayerKey =
  | "star"
  | "outerDieCut"
  | "shieldFrame"
  | "innerField"
  | "stripes"
  | "topRibbon"
  | "arabicText"
  | "year1920"
  | "monogramA"
  | "monogramC"
  | "monogramALeg";

export interface CrestLayerVisibility {
  star: boolean;
  outerDieCut: boolean;
  shieldFrame: boolean;
  innerField: boolean;
  stripes: boolean;
  topRibbon: boolean;
  arabicText: boolean;
  year1920: boolean;
  monogramA: boolean;
  monogramC: boolean;
  monogramALeg: boolean;
}

export const ALL_CREST_LAYERS_ON: CrestLayerVisibility = {
  star: true,
  outerDieCut: true,
  shieldFrame: true,
  innerField: true,
  stripes: true,
  topRibbon: true,
  arabicText: true,
  year1920: true,
  monogramA: true,
  monogramC: true,
  monogramALeg: true,
};

export interface ClubAfricainCrestProps {
  className?: string;
  width?: number | string;
  height?: number | string;
  red?: string;
  white?: string;
  starColor?: string;
  metallicStar?: boolean;
  showStar?: boolean;
  showOuterDieCut?: boolean;
  siliconRelief?: boolean;
  showGrid?: boolean;
  layers?: Partial<CrestLayerVisibility>;
  highlightLayer?: CrestLayerKey | null;
  title?: string;
}

export const ClubAfricainCrest = forwardRef<SVGSVGElement, ClubAfricainCrestProps>(
  function ClubAfricainCrest(
    {
      className,
      width,
      height,
      red = "#E40615",
      white = "#FFFFFF",
      starColor = "#B4BCBA",
      metallicStar = true,
      showStar = true,
      showOuterDieCut = true,
      siliconRelief = false,
      showGrid = false,
      layers,
      highlightLayer = null,
      title = "Club Africain Official Crest 1920",
    },
    ref
  ) {
    const uid = useId().replace(/:/g, "");
    const vis: CrestLayerVisibility = {
      ...ALL_CREST_LAYERS_ON,
      star: showStar,
      outerDieCut: showOuterDieCut,
      ...layers,
    };

    const op = (key: CrestLayerKey) => {
      if (!vis[key]) return 0;
      if (!highlightLayer) return 1;
      return highlightLayer === key ? 1 : 0.14;
    };

    const clipId = `ca-lower-${uid}`;
    const starGradId = `ca-star-${uid}`;
    const reliefId = `ca-relief-${uid}`;
    const viewBox = showStar ? CREST_VIEWBOX_WITH_STAR : CREST_VIEWBOX_NO_STAR;
    const shieldY = showStar ? CREST_SHIELD_OFFSET_Y : 0;

    return (
      <svg
        ref={ref}
        viewBox={viewBox}
        width={width}
        height={height}
        className={className}
        role="img"
        aria-label={title}
      >
        <title>{title}</title>
        <defs>
          <clipPath id={clipId}>
            <path d={CREST_PATHS.lowerShieldClip} />
          </clipPath>
          <linearGradient id={starGradId} x1="12%" y1="6%" x2="88%" y2="94%">
            <stop offset="0%" stopColor="#DDE2E0" />
            <stop offset="42%" stopColor={starColor} />
            <stop offset="76%" stopColor="#8E9695" />
            <stop offset="100%" stopColor="#B8C0BE" />
          </linearGradient>
          {siliconRelief && (
            <filter id={reliefId} x="-12%" y="-12%" width="124%" height="128%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000000" floodOpacity="0.28" />
            </filter>
          )}
        </defs>

        <g filter={siliconRelief ? `url(#${reliefId})` : undefined}>
          {/* 1. Metallic Silver Championship Star */}
          {showStar && (
            <g style={{ opacity: op("star"), transition: "opacity 160ms ease" }}>
              <path
                d={CREST_STAR_PATH}
                fill={metallicStar ? `url(#${starGradId})` : starColor}
                stroke={siliconRelief ? "rgba(255,255,255,0.45)" : "none"}
                strokeWidth={siliconRelief ? 2.5 : 0}
              />
            </g>
          )}

          {/* Shield Body */}
          <g transform={`translate(0.167, ${shieldY})`}>
            {/* 2. White outer die-cut badge border */}
            <path
              d={CREST_PATHS.outerDieCut}
              fill={white}
              style={{ opacity: op("outerDieCut"), transition: "opacity 160ms ease" }}
            />

            {/* 3. Inner white shield background */}
            <path
              d={CREST_PATHS.innerWhiteShield}
              fill={white}
              style={{ opacity: op("innerField"), transition: "opacity 160ms ease" }}
            />

            {/* 4. Outer curved red shield frame */}
            <path
              d={CREST_PATHS.outerRedFrame}
              fill={red}
              style={{ opacity: op("shieldFrame"), transition: "opacity 160ms ease" }}
            />

            {/* 5. Six alternating horizontal stripes (3 red + 3 white, red-first) */}
            <g style={{ opacity: op("stripes"), transition: "opacity 160ms ease" }}>
              <g clipPath={`url(#${clipId})`}>
                <path d={CREST_PATHS.stripe1} fill={red} />
                <path d={CREST_PATHS.stripe2} fill={red} />
                <path d={CREST_PATHS.stripe3} fill={red} />
              </g>
              <path
                d={CREST_PATHS.lowerShieldStroke}
                fill="none"
                stroke={red}
                strokeWidth={8}
                strokeMiterlimit={10}
              />
            </g>

            {/* 6. Arched red top ribbon + left/right folded triangular tails */}
            <g style={{ opacity: op("topRibbon"), transition: "opacity 160ms ease" }}>
              <path d={CREST_PATHS.ribbonTailLeft} fill={red} />
              <path d={CREST_PATHS.ribbonTailRight} fill={red} />
              <path d={CREST_PATHS.ribbonBanner} fill={red} />
            </g>

            {/* 7. Foundation Year 1920 (classic bold serif, red on white) */}
            <g style={{ opacity: op("year1920"), transition: "opacity 160ms ease" }}>
              <path d={CREST_PATHS.year1} fill={red} />
              <path d={CREST_PATHS.year9} fill={red} />
              <path d={CREST_PATHS.year2} fill={red} />
              <path d={CREST_PATHS.year0} fill={red} />
            </g>

            {/* 8a. Interlocked Monogram Layer 1: Letter 'A' right trunk & sharp apex */}
            <g style={{ opacity: op("monogramA"), transition: "opacity 160ms ease" }}>
              <path d={CREST_PATHS.monogramAWhite} fill={white} />
              <path d={CREST_PATHS.monogramAOutline} fill={red} />
            </g>

            {/* 8b. Interlocked Monogram Layer 2: Crescent 'C' sweeping OVER A's upper arch & lower right */}
            <g style={{ opacity: op("monogramC"), transition: "opacity 160ms ease" }}>
              <path d={CREST_PATHS.monogramCWhite} fill={white} />
              <path d={CREST_PATHS.monogramCOutline} fill={red} />
            </g>

            {/* 8c. Interlocked Monogram Layer 3: Thin left diagonal leg of 'A' weaving OVER lower 'C' */}
            <g style={{ opacity: op("monogramALeg"), transition: "opacity 160ms ease" }}>
              <path d={CREST_PATHS.monogramALegWhite} fill={white} />
              <path d={CREST_PATHS.monogramALegOutline} fill={red} />
            </g>

            {/* 9. White Arabic calligraphy: النادي الإفريقي (with hamza under alif) */}
            <g style={{ opacity: op("arabicText"), transition: "opacity 160ms ease" }}>
              <path d={CREST_PATHS.arabicCalligraphy} fill={white} />
            </g>
          </g>
        </g>

        {/* Optional technical construction grid & symmetry guidelines */}
        {showGrid && (
          <g
            pointerEvents="none"
            stroke="#0EA5E9"
            strokeWidth={1.6}
            fill="none"
            opacity={0.75}
            fontFamily="JetBrains Mono, monospace"
            fontSize={20}
          >
            {/* Outer bounds */}
            <rect
              x={8}
              y={showStar ? 6 : 2}
              width={684}
              height={showStar ? 1042 : 872}
              strokeDasharray="10 8"
              opacity={0.45}
            />
            {/* Vertical symmetry axis */}
            <line x1={350} y1={0} x2={350} y2={showStar ? 1054 : 880} strokeDasharray="12 6" />
            {/* Star clearance lines */}
            {showStar && (
              <>
                <circle cx={350} cy={74} r={68} strokeDasharray="6 6" opacity={0.65} />
                <line x1={230} y1={142} x2={470} y2={142} strokeWidth={1.2} />
                <line x1={230} y1={172} x2={470} y2={172} strokeWidth={1.2} />
                <text x={480} y={163} fill="#0284C7" stroke="none" fontWeight={700}>
                  GAP 30u
                </text>
              </>
            )}
            {/* Horizontal hoop baselines */}
            {[319, 413.5, 483.3, 577.8, 647.5, 742].map((sy, idx) => (
              <line
                key={idx}
                x1={24}
                y1={shieldY + sy}
                x2={676}
                y2={shieldY + sy}
                strokeDasharray="4 8"
                opacity={0.5}
              />
            ))}
            {/* Basket-weave crossing indicators */}
            <circle cx={351} cy={shieldY + 425} r={16} stroke="#F59E0B" strokeWidth={3} />
            <circle cx={392} cy={shieldY + 430} r={16} stroke="#F59E0B" strokeWidth={3} />
            <circle cx={312} cy={shieldY + 617} r={16} stroke="#10B981" strokeWidth={3} />
            <circle cx={434} cy={shieldY + 642} r={16} stroke="#F59E0B" strokeWidth={3} />
            <text x={18} y={shieldY + 420} fill="#D97706" stroke="none" fontSize={17} fontWeight={700}>
              ● C OVER A
            </text>
            <text x={18} y={shieldY + 625} fill="#059669" stroke="none" fontSize={17} fontWeight={700}>
              ● A OVER C
            </text>
          </g>
        )}
      </svg>
    );
  }
);

/** The rejected previous inverted crest (shown strictly in the Before/After audit). */
export function LegacyInvertedCrest({ className }: { className?: string }) {
  return (
    <svg viewBox={LEGACY_CREST_VIEWBOX} className={className} role="img" aria-label="Previous inverted crest (rejected)">
      {LEGACY_CREST_PATHS.map((p, i) => (
        <path key={i} d={p.d} fill={p.fill} />
      ))}
    </svg>
  );
}
