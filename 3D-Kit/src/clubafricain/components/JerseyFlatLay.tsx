import { forwardRef, useId, useMemo } from "react";
import type { KitColorOverrides, KitSpec } from "../lib/kits";
import {
  buildDistressedHoop,
  JACQUARD_RECTS,
  JACQUARD_TILE_SIZE,
} from "../lib/organicPatterns";
import {
  BACK_SLEEVE_ARCH_CUTOFF_L,
  BACK_SLEEVE_ARCH_CUTOFF_R,
  FRONT_SLEEVE_ARCH_CUTOFF_L,
  FRONT_SLEEVE_ARCH_CUTOFF_R,
} from "../lib/sleeveLionMath";
import {
  AWAY_REAR_YOKE,
  buildMatchBackHoops,
  HOME_REAR_HEM,
  HOME_REAR_SLEEVE_CUTOFF,
  MATCH_BACK_PREVIEW,
  MATCH_REAR_COLLAR,
  type RearEdition,
} from "../lib/matchBackMath";
import { MatchBackPrint } from "./MatchBackPrint";
import { SleeveLionPanel } from "./SleeveLionArt";
import {
  SLEEVE_LEFT_TONAL_ART,
  SLEEVE_RIGHT_TONAL_ART,
  TORSO_TONAL_ART,
  TonalArt,
  TonalArtDefs,
  tonalInksFor,
} from "./TonalArt";
import { ClubAfricainCrest } from "./ClubAfricainCrest";
import {
  BogaBadge,
  JiiMark,
  KelmeMark,
  NatilaitBadge,
  OoredooMark,
} from "./PartnerMarks";

export interface JerseyLayerFlags {
  brushEdges: boolean;
  jacquard: boolean;
  sleeveArt: boolean;
  chestSponsors: boolean;
  sleeveSponsors: boolean;
  backSponsors: boolean;
  seamsAndMesh: boolean;
  fabricShading: boolean;
  specGrid: boolean;
}

export const DEFAULT_JERSEY_LAYERS: JerseyLayerFlags = {
  brushEdges: true,
  jacquard: true,
  sleeveArt: true,
  chestSponsors: true,
  sleeveSponsors: true,
  backSponsors: true,
  seamsAndMesh: true,
  fabricShading: true,
  specGrid: false,
};

export interface JerseyPatternParams {
  /** 0 = straight line, 0.6 = approved Home/Away brush edge, up to 1.8 */
  brushAmplitude: number;
  /** 0..1.6 density of diagonal dry-brush paint flecks & tear notches */
  fleckDensity: number;
  /** 0..2 intensity multiplier for vertical-bar jacquard knit */
  jacquardStrength: number;
  /** 0.6..3.2 contrast multiplier for Third kit tonal graphic artwork */
  tonalContrast: number;
}

export const DEFAULT_PATTERN_PARAMS: JerseyPatternParams = {
  // 60% — approved brush-edge roughness for the Home & Away hoops.
  brushAmplitude: 0.6,
  fleckDensity: 1.0,
  jacquardStrength: 1.0,
  tonalContrast: 1.15,
};

export interface JerseyFlatLayProps {
  kit: KitSpec;
  side: "front" | "back";
  colors?: KitColorOverrides;
  layers?: Partial<JerseyLayerFlags>;
  params?: Partial<JerseyPatternParams>;
  viewBoxOverride?: string;
  className?: string;
  showShadow?: boolean;
  rearEdition?: RearEdition;
  playerNumber?: string;
  playerName?: string;
  showBackNumber?: boolean;
}

/* Tailored flat-lay anatomical vector contours (viewBox 0 0 600 640) */
const TORSO_FRONT_D =
  "M232 76 C210 88 176 102 146 116 C153 158 160 202 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 590 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C440 202 447 158 454 116 C424 102 390 88 368 76 Q300 112 232 76 Z";

const TORSO_BACK_D =
  "M232 74 C210 86 176 101 146 116 C153 158 160 202 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 594 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C440 202 447 158 454 116 C424 101 390 86 368 74 Q300 88 232 74 Z";

// Left sleeve on screen (wearer's right arm in front view, wearer's left arm in back view)
const SLEEVE_L_D =
  "M148 115 C115 138 78 184 44 238 L119 294 C138 272 152 256 166 247 C161 200 155 157 148 115 Z";

// Right sleeve on screen (wearer's left arm in front view, wearer's right arm in back view)
const SLEEVE_R_D =
  "M452 115 C485 138 522 184 556 238 L481 294 C462 272 448 256 434 247 C439 200 445 157 452 115 Z";

// Raglan sleeves for Third kit (extend up directly to collar points!)
const RAGLAN_L_D =
  "M234 76 C206 90 174 103 146 116 C113 140 78 184 44 238 L119 294 C138 272 152 256 166 247 C184 185 207 128 234 76 Z";

const RAGLAN_R_D =
  "M366 76 C394 90 426 103 454 116 C487 140 522 184 556 238 L481 294 C462 272 448 256 434 247 C416 185 393 128 366 76 Z";

// Ribbed cuff strips at the end of each sleeve
const CUFF_L_D = "M44 238 L56 221 L130 277 L119 294 Z";
const CUFF_L_MID_D = "M50 229.5 L124.5 285.5";

const CUFF_R_D = "M556 238 L544 221 L470 277 L481 294 Z";
const CUFF_R_MID_D = "M550 229.5 L475.5 285.5";

// Breathable side-panel mesh gussets (visible in fh_home_1, fh_home_2, away_4)
const SIDE_PANEL_L_D =
  "M164 247 L186 260 C189 322 190 385 186 446 C183 494 179 534 176 571 L157 568 C162 524 166 476 168 424 C171 365 168 308 164 247 Z";
const SIDE_PANEL_R_D =
  "M436 247 L414 260 C411 322 410 385 414 446 C417 494 421 534 424 571 L443 568 C438 524 434 476 432 424 C429 365 432 308 436 247 Z";

// Whole silhouette union for drop shadow / full clip
const FULL_SILHOUETTE_D =
  "M232 75 C210 87 176 101 146 116 C113 140 78 184 44 238 L119 294 C138 272 152 256 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 592 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C448 256 462 272 481 294 L556 238 C522 184 487 140 454 116 C424 101 390 87 368 75 Q300 94 232 75 Z";

export const JerseyFlatLay = forwardRef<SVGSVGElement, JerseyFlatLayProps>(function JerseyFlatLay(
  {
    kit,
    side,
    colors: colorProp,
    layers: layerProp,
    params: paramProp,
    viewBoxOverride,
    className,
    showShadow = true,
    rearEdition = "match",
    playerNumber,
    playerName,
    showBackNumber,
  },
  ref
) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const c = colorProp ?? kit.defaultColors;
  const L: JerseyLayerFlags = { ...DEFAULT_JERSEY_LAYERS, ...layerProp };
  const P: JerseyPatternParams = { ...DEFAULT_PATTERN_PARAMS, ...paramProp };

  const amp = L.brushEdges ? P.brushAmplitude : 0;
  const flecks = L.brushEdges ? P.fleckDensity : 0;
  const isHoopedRear = side === "back" && kit.patternType === "brush-hoops";
  const showSleeveBadges = L.sleeveSponsors && (side === "front" || rearEdition === "shop");

  // Compute distressed brush-stroke horizontal hoops for Home & Away
  const hoops = useMemo(() => {
    if (kit.patternType !== "brush-hoops") return [];
    if (isHoopedRear) return buildMatchBackHoops(amp, flecks);
    const isHome = kit.id === "home";

    if (isHome) {
      // Exact rhythm verified against fh_home_1.jpg & fh_home_2.jpg:
      // Red shoulder yoke + 4 bold red hoops + torn thin red hem trim.
      const specs = [
        { y0: 52, y1: 146, variant: 0, skipTop: true, skipBot: false },
        { y0: 202, y1: 251, variant: 1 },
        { y0: 304, y1: 355, variant: 2 },
        { y0: 407, y1: 456, variant: 3 },
        { y0: 506, y1: 548, variant: 4 },
        // Thin distressed red edge visible along bottom hem of Home kit!
        { y0: 571, y1: 602, variant: 5, skipTop: false, skipBot: true },
      ];
      return specs.map((s) =>
        buildDistressedHoop(130, 470, s.y0, s.y1, {
          variant: s.variant,
          amplitude: amp,
          fleckDensity: flecks,
          curvedBaseline: 4.5,
          skipTop: s.skipTop,
          skipBot: s.skipBot,
        })
      );
    } else {
      // Exact rhythm verified against away_3.jpg & away_4.jpg:
      // Light silver-grey yoke -> Charcoal Hoop 0 -> alternating Silver/Charcoal hoops
      const specs = [
        { y0: 112, y1: 150, variant: 6 },
        { y0: 202, y1: 251, variant: 1 },
        { y0: 304, y1: 355, variant: 2 },
        { y0: 407, y1: 456, variant: 3 },
        { y0: 503, y1: 545, variant: 4 },
        { y0: 570, y1: 602, variant: 5, skipTop: false, skipBot: true },
      ];
      return specs.map((s) =>
        buildDistressedHoop(130, 470, s.y0, s.y1, {
          variant: s.variant,
          amplitude: amp,
          fleckDensity: flecks,
          curvedBaseline: 4.5,
          skipTop: s.skipTop,
          skipBot: s.skipBot,
        })
      );
    }
  }, [kit.id, kit.patternType, isHoopedRear, amp, flecks]);

  const torsoClip = `torso-${uid}`;
  const sleeveLClip = `sl-${uid}`;
  const sleeveRClip = `sr-${uid}`;
  const fullClip = `full-${uid}`;
  const jacqPat = `jacq-${uid}`;
  const jacqLightPat = `jacqL-${uid}`;
  const meshPat = `mesh-${uid}`;
  const shadeHoriz = `shH-${uid}`;
  const shadeVert = `shV-${uid}`;
  const sleeveShadeL = `ssL-${uid}`;
  const sleeveShadeR = `ssR-${uid}`;
  const dropShadow = `ds-${uid}`;
  const collarRib = `crib-${uid}`;

  // Cubic contours fitted to the linked photograph; no rendered lettering.
  const artInks = tonalInksFor(c);
  const artStrength = Math.min(1.6, Math.max(0.45, P.tonalContrast)) / 1.15;

  const torsoD = side === "front" ? TORSO_FRONT_D : TORSO_BACK_D;
  const isRaglan = kit.sleeveConstruction === "raglan";
  const isThird = kit.id === "third";
  const isHome = kit.id === "home";
  const isAway = kit.id === "away";

  const jacqOpacityDark = Math.min(0.42, 0.14 * P.jacquardStrength);
  const jacqOpacityLight = Math.min(0.32, 0.085 * P.jacquardStrength);

  return (
    <svg
      ref={ref}
      viewBox={viewBoxOverride ?? "0 0 600 640"}
      className={className}
      role="img"
      aria-label={`Club Africain ${kit.officialName} — ${side} 2D technical flat-lay`}
    >
      <title>{`${kit.officialName} (${side}) — Club Africain 2026/27 Kelme`}</title>

      <defs>
        {kit.id === "third" && <TonalArtDefs prefix={uid} inks={artInks} />}
        <clipPath id={torsoClip}>
          <path d={torsoD} />
        </clipPath>
        <clipPath id={sleeveLClip}>
          <path d={isRaglan ? RAGLAN_L_D : SLEEVE_L_D} />
        </clipPath>
        <clipPath id={sleeveRClip}>
          <path d={isRaglan ? RAGLAN_R_D : SLEEVE_R_D} />
        </clipPath>
        <clipPath id={fullClip}>
          <path d={FULL_SILHOUETTE_D} />
        </clipPath>

        {/* Subtle flat-lay studio drop shadow */}
        {showShadow && (
          <filter id={dropShadow} x="-12%" y="-8%" width="124%" height="122%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#0B0C0E" floodOpacity="0.22" />
            <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#0B0C0E" floodOpacity="0.12" />
          </filter>
        )}

        {/* Kelme 26/27 vertical-bar staggered engineered jacquard knit (dark relief) */}
        <pattern
          id={jacqPat}
          width={JACQUARD_TILE_SIZE}
          height={JACQUARD_TILE_SIZE}
          patternUnits="userSpaceOnUse"
          patternTransform="scale(0.62)"
        >
          {JACQUARD_RECTS.map((r, i) => (
            <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} rx={0.4} fill="#000000" opacity={r.op} />
          ))}
        </pattern>

        {/* Jacquard highlight edge for dark fabrics (Third kit 6.jpg macro!) */}
        <pattern
          id={jacqLightPat}
          width={JACQUARD_TILE_SIZE}
          height={JACQUARD_TILE_SIZE}
          patternUnits="userSpaceOnUse"
          patternTransform="scale(0.62) translate(1, 0)"
        >
          {JACQUARD_RECTS.map((r, i) => (
            <rect key={i} x={r.x} y={r.y} width={r.w * 0.85} height={r.h} rx={0.4} fill="#FFFFFF" opacity={r.op * 0.65} />
          ))}
        </pattern>

        {/* Perforated eyelet mesh side-panel gusset pattern */}
        <pattern id={meshPat} width={6} height={6} patternUnits="userSpaceOnUse">
          <circle cx={1.8} cy={1.8} r={0.85} fill="#000000" opacity={isThird ? 0.35 : 0.13} />
          <circle cx={4.8} cy={4.8} r={0.85} fill="#000000" opacity={isThird ? 0.35 : 0.13} />
        </pattern>

        {/* Ribbed knit micro-lines for collar & cuffs */}
        <pattern id={collarRib} width={3.2} height={8} patternUnits="userSpaceOnUse">
          <line x1={0} y1={0} x2={0} y2={8} stroke="#000000" strokeWidth={0.7} opacity={0.14} />
        </pattern>

        {/* Soft volumetric flat-lay textile shading across chest & flanks */}
        <linearGradient id={shadeHoriz} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" stopOpacity={isThird ? 0.24 : 0.17} />
          <stop offset="12%" stopColor="#000000" stopOpacity={0.05} />
          <stop offset="32%" stopColor="#FFFFFF" stopOpacity={isThird ? 0.028 : 0.08} />
          <stop offset="52%" stopColor="#FFFFFF" stopOpacity={isThird ? 0.042 : 0.11} />
          <stop offset="76%" stopColor="#000000" stopOpacity={0.02} />
          <stop offset="90%" stopColor="#000000" stopOpacity={0.07} />
          <stop offset="100%" stopColor="#000000" stopOpacity={isThird ? 0.24 : 0.18} />
        </linearGradient>

        <linearGradient id={shadeVert} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isThird ? 0.022 : 0.08} />
          <stop offset="18%" stopColor="#000000" stopOpacity={0} />
          <stop offset="82%" stopColor="#000000" stopOpacity={0.02} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0.14} />
        </linearGradient>

        <linearGradient id={sleeveShadeL} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.1} />
          <stop offset="48%" stopColor="#000000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0.22} />
        </linearGradient>

        <linearGradient id={sleeveShadeR} x1="85%" y1="0%" x2="15%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.1} />
          <stop offset="48%" stopColor="#000000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0.22} />
        </linearGradient>
      </defs>

      {/* Main Garment Group */}
      <g filter={showShadow ? `url(#${dropShadow})` : undefined}>
        {/* ===== 1. INNER BACK-NECK CAVITY (visible when viewing FRONT) ===== */}
        {side === "front" && (
          <g>
            <path
              d="M227 72 Q300 54 373 72 L364 102 Q300 132 236 102 Z"
              fill={isThird ? "#08090B" : isHome ? "#8F090F" : "#7C8088"}
            />
            {/* Subtle interior ribbed neck tape strip */}
            <path
              d="M238 77 Q300 63 362 77 L358 84 Q300 71 242 84 Z"
              fill={isThird ? c.collarMain : isHome ? "#E8E7E3" : "#444850"}
              opacity={0.78}
            />
            {/* Tiny printed Kelme neck size mark inside rear neck */}
            <text
              x="300"
              y="95"
              textAnchor="middle"
              fill={isHome ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.45)"}
              fontFamily="JetBrains Mono, monospace"
              fontSize="6.5"
              letterSpacing="1.2"
            >
              KELME · L · 1920
            </text>
          </g>
        )}

        {/* ===== 2. LEFT & RIGHT SLEEVES (behind torso on set-in) ===== */}
        {!isRaglan && (
          <g>
            {/* Left Sleeve (screen left) */}
            <g clipPath={`url(#${sleeveLClip})`}>
              {/* Lower sleeve solid color (white on Home, charcoal on Away) */}
              <rect x="30" y="100" width="150" height="210" fill={isHome ? c.secondary : c.primary} />
              {/* Photo-fitted 3-tone lion head (front) & flowing mane (back) from official 26/27 shop photos */}
              {L.sleeveArt ? (
                <g>
                  <SleeveLionPanel
                    kitId={isHome ? "home" : "away"}
                    side={side}
                    sleeve="left"
                    colors={c}
                  />
                  {/* Match photo: Home rear mane sits above a broad white sleeve band. */}
                  <path
                    d={side === "front" ? FRONT_SLEEVE_ARCH_CUTOFF_L : isHome ? HOME_REAR_SLEEVE_CUTOFF : BACK_SLEEVE_ARCH_CUTOFF_L}
                    fill={isHome ? c.secondary : c.primary}
                  />
                </g>
              ) : (
                <path
                  d="M32 95 L180 95 L180 221 Q106 248 30 198 Z"
                  fill={isHome ? c.primary : "#737780"}
                />
              )}
              {/* Jacquard knit overlay on sleeve */}
              {L.jacquard && (
                <rect x="30" y="100" width="150" height="210" fill={`url(#${jacqPat})`} opacity={jacqOpacityLight} />
              )}
              {/* Sleeve sponsor: Front screen-left = wearer's RIGHT (Natilait); Back screen-left = wearer's LEFT (Boga) */}
              {showSleeveBadges &&
                (side === "front" ? (
                  <g transform="translate(88, 206) rotate(36)">
                    <NatilaitBadge x={-23} y={-14} width={44} monochrome={false} />
                  </g>
                ) : (
                  <g transform="translate(94, 212) rotate(36)">
                    <BogaBadge x={-22} y={-22} size={44} monochrome={false} idSuffix={`${uid}-bl`} />
                  </g>
                ))}
              {/* Ribbed cuff with authentic pinstripe */}
              <path d={CUFF_L_D} fill={c.cuffMain} />
              <path d={CUFF_L_D} fill={`url(#${collarRib})`} />
              <path
                d={CUFF_L_MID_D}
                stroke={c.cuffStripe}
                strokeWidth={isHome ? 3.2 : 2.6}
                strokeLinecap="butt"
              />
              {isAway && (
                <path
                  d={CUFF_L_MID_D}
                  stroke="#585C64"
                  strokeWidth={0.9}
                  transform="translate(2.5, -3.2)"
                />
              )}
              {/* Soft sleeve seam line above cuff */}
              <path d="M56 221 L130 277" stroke="#000000" strokeOpacity={0.18} strokeWidth={0.9} />
              {L.fabricShading && <rect x="30" y="100" width="150" height="210" fill={`url(#${sleeveShadeL})`} />}
            </g>

            {/* Right Sleeve (screen right) */}
            <g clipPath={`url(#${sleeveRClip})`}>
              <rect x="420" y="100" width="150" height="210" fill={isHome ? c.secondary : c.primary} />
              {L.sleeveArt ? (
                <g>
                  <SleeveLionPanel
                    kitId={isHome ? "home" : "away"}
                    side={side}
                    sleeve="right"
                    colors={c}
                  />
                  <path
                    d={side === "front" ? FRONT_SLEEVE_ARCH_CUTOFF_R : isHome ? HOME_REAR_SLEEVE_CUTOFF : BACK_SLEEVE_ARCH_CUTOFF_R}
                    transform={isHoopedRear && isHome ? "translate(600 0) scale(-1 1)" : undefined}
                    fill={isHome ? c.secondary : c.primary}
                  />
                </g>
              ) : (
                <path
                  d="M420 95 L568 95 L570 198 Q494 248 428 221 Z"
                  fill={isHome ? c.primary : "#737780"}
                />
              )}
              {L.jacquard && (
                <rect x="420" y="100" width="150" height="210" fill={`url(#${jacqPat})`} opacity={jacqOpacityLight} />
              )}
              {/* Sleeve sponsor: Front screen-right = wearer's LEFT (Boga); Back screen-right = wearer's RIGHT (Natilait) */}
              {showSleeveBadges &&
                (side === "front" ? (
                  <g transform="translate(506, 212) rotate(-36)">
                    <BogaBadge x={-22} y={-22} size={44} monochrome={false} idSuffix={`${uid}-fr`} />
                  </g>
                ) : (
                  <g transform="translate(512, 206) rotate(-36)">
                    <NatilaitBadge x={-23} y={-14} width={44} monochrome={false} />
                  </g>
                ))}
              {/* Ribbed cuff with authentic pinstripe */}
              <path d={CUFF_R_D} fill={c.cuffMain} />
              <path d={CUFF_R_D} fill={`url(#${collarRib})`} />
              <path
                d={CUFF_R_MID_D}
                stroke={c.cuffStripe}
                strokeWidth={isHome ? 3.2 : 2.6}
                strokeLinecap="butt"
              />
              {isAway && (
                <path
                  d={CUFF_R_MID_D}
                  stroke="#585C64"
                  strokeWidth={0.9}
                  transform="translate(-2.5, -3.2)"
                />
              )}
              <path d="M544 221 L470 277" stroke="#000000" strokeOpacity={0.18} strokeWidth={0.9} />
              {L.fabricShading && <rect x="420" y="100" width="150" height="210" fill={`url(#${sleeveShadeR})`} />}
            </g>
          </g>
        )}

        {/* ===== 3. MAIN TORSO PANEL ===== */}
        <g clipPath={`url(#${torsoClip})`}>
          {/* Base fabric fill */}
          <rect
            x="130"
            y="50"
            width="340"
            height="560"
            fill={kit.patternType === "brush-hoops" && !isHoopedRear ? c.secondary : c.primary}
          />

          {isHoopedRear && isAway && <path d={AWAY_REAR_YOKE} fill={c.secondary} />}

          {/* HOME & AWAY: Optically traced distressed brush-stroke horizontal hoops */}
          {kit.patternType === "brush-hoops" && (
            <g data-match-back-hoops={isHoopedRear ? "true" : undefined}>
              {hoops.map((h, idx) => (
                <g key={idx}>
                  <path d={h.mainPath} fill={isHoopedRear ? c.secondary : c.primary} />
                  {h.flecksPath && <path d={h.flecksPath} fill={isHoopedRear ? c.secondary : c.primary} />}
                  {h.notchesPath && <path d={h.notchesPath} fill={isHoopedRear ? c.primary : c.secondary} />}
                </g>
              ))}
            </g>
          )}
          {isHoopedRear && isHome && <path d={HOME_REAR_HEM} fill={c.primary} />}

          {/* Photo-fitted cubic contours. FRONT ONLY — the Third kit's back
              panel is clean engineered jacquard black with no motif. */}
          {isThird && L.sleeveArt && side === "front" && (
            <TonalArt
              prefix={uid}
              inks={artInks}
              items={TORSO_TONAL_ART}
              strength={artStrength}
            />
          )}

          {/* Engineered vertical-bar staggered jacquard knit across ENTIRE torso */}
          {L.jacquard && (
            <g>
              <rect
                x="130"
                y="50"
                width="340"
                height="560"
                fill={`url(#${jacqPat})`}
                opacity={isThird ? jacqOpacityDark * 0.7 : jacqOpacityLight}
              />
              {isThird && (
                <rect
                  x="130"
                  y="50"
                  width="340"
                  height="560"
                  fill={`url(#${jacqLightPat})`}
                  opacity={Math.min(0.18, 0.065 * P.jacquardStrength)}
                />
              )}
            </g>
          )}

          {/* Side-panel breathable eyelet mesh gussets */}
          {L.seamsAndMesh && (
            <g>
              <path d={SIDE_PANEL_L_D} fill={c.sidePanel} />
              <path d={SIDE_PANEL_R_D} fill={c.sidePanel} />
              <path d={SIDE_PANEL_L_D} fill={`url(#${meshPat})`} />
              <path d={SIDE_PANEL_R_D} fill={`url(#${meshPat})`} />
              {/* Vertical flatlock panel stitch lines */}
              <path
                d="M186 260 C189 322 190 385 186 446 C183 494 179 534 176 571"
                fill="none"
                stroke={isThird ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.16)"}
                strokeWidth={1}
                strokeDasharray="3 2"
              />
              <path
                d="M414 260 C411 322 410 385 414 446 C417 494 421 534 424 571"
                fill="none"
                stroke={isThird ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.16)"}
                strokeWidth={1}
                strokeDasharray="3 2"
              />
            </g>
          )}

          {/* Rear hem side vents (small tailored slits) */}
          {side === "back" && (
            <g stroke={isThird ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.22)"} strokeWidth={1.2} fill="none">
              <path d="M176 540 L176 574" />
              <path d="M424 540 L424 574" />
            </g>
          )}

          {/* Double-needle bottom hem coverstitch */}
          {L.seamsAndMesh && (
            <g fill="none" stroke={isThird ? "rgba(255,255,255,0.13)" : "rgba(0,0,0,0.18)"} strokeWidth={0.85}>
              <path d="M155 556 Q300 578 445 556" strokeDasharray="3 2" />
              <path d="M155 560 Q300 582 445 560" strokeDasharray="3 2" />
            </g>
          )}

          {/* ===== FRONT LOGOS & SPONSORS ===== */}
          {side === "front" && (
            <g>
              {/* Authentic Kelme paw + wordmark (right chest = viewer left) */}
              <KelmeMark
                x={206}
                y={152}
                width={42}
                color={isHome ? c.primary : "#F8F8F7"}
              />

              {/* Authentic Club Africain official crest + metallic silver 5-pointed star (left chest = viewer right) */}
              {/* Exact alignment from DSC00484 / DSC09982: star rides up on the dark upper hoop, shield anchors inside the light hoop */}
              <g transform="translate(351, 128)">
                <ClubAfricainCrest
                  width={48}
                  height={72}
                  red={isHome ? "#C81018" : "#DF0B17"}
                  white="#FFFFFF"
                  starColor="#B4BCBA"
                  metallicStar
                  showStar
                  showOuterDieCut
                  siliconRelief
                />
              </g>

              {/* Main dual chest sponsors: JII + Ooredoo */}
              {L.chestSponsors && (
                <g>
                  <JiiMark
                    x={isThird ? 233 : 238}
                    y={isThird ? 236 : 254}
                    width={isThird ? 134 : 122}
                    fill={c.sponsorPrimary}
                    shadow="#121316"
                    hasShadow={!isThird}
                  />
                  <OoredooMark
                    x={isThird ? 224 : 227}
                    y={isThird ? 304 : 316}
                    width={isThird ? 152 : 146}
                    color="#F8F8F7"
                  />
                </g>
              )}
            </g>
          )}

          {/* Unified Match / Shop back print across all three kits (Home, Away & Third).
              Third uses white (#F8F8F7) for the name & diagonal-cut numbers, red motto,
              and monochrome white Wifak Bank on the Shop edition. */}
          {side === "back" && (
            <MatchBackPrint
              edition={rearEdition}
              motto={kit.mottoText}
              mottoInk={c.mottoColor}
              namesetInk={isThird ? "#F8F8F7" : "#171819"}
              monogramInk={isHome ? c.primary : "#D81520"}
              monogramBodyFill={isThird ? "#171819" : undefined}
              monogramStarFill={isThird ? "#D81520" : undefined}
              monochromeShopSponsor={isThird}
              showBackMarks={L.backSponsors}
              showStil={kit.hasStilLowerBack}
              showNameset={showBackNumber ?? true}
              name={playerName ?? MATCH_BACK_PREVIEW.name}
              number={playerNumber ?? MATCH_BACK_PREVIEW.number}
            />
          )}

          {/* Soft fabric drape fold hints & volumetric lighting */}
          {L.fabricShading && (
            <g pointerEvents="none">
              <rect x="130" y="50" width="340" height="560" fill={`url(#${shadeHoriz})`} />
              <rect x="130" y="50" width="340" height="560" fill={`url(#${shadeVert})`} />
              {/* Subtle natural flat-lay tension folds radiating from armpits */}
              <path
                d="M164 248 Q196 270 214 316"
                fill="none"
                stroke="#000000"
                strokeOpacity={isThird ? 0.14 : 0.07}
                strokeWidth={5}
                strokeLinecap="round"
              />
              <path
                d="M436 248 Q404 270 386 316"
                fill="none"
                stroke="#000000"
                strokeOpacity={isThird ? 0.14 : 0.07}
                strokeWidth={5}
                strokeLinecap="round"
              />
              <path
                d="M167 458 Q182 510 176 565"
                fill="none"
                stroke="#000000"
                strokeOpacity={isThird ? 0.12 : 0.045}
                strokeWidth={6}
              />
              <path
                d="M433 458 Q418 510 424 565"
                fill="none"
                stroke="#000000"
                strokeOpacity={isThird ? 0.12 : 0.045}
                strokeWidth={6}
              />
            </g>
          )}
        </g>

        {/* ===== 4. RAGLAN SLEEVES FOR THIRD KIT (same fitted motif at sleeve scale) ===== */}
        {isRaglan && (
          <g>
            {/* Left raglan sleeve */}
            <g clipPath={`url(#${sleeveLClip})`}>
              <rect x="30" y="65" width="215" height="240" fill={c.primary} />
              {L.sleeveArt && side === "front" && (
                <TonalArt
                  prefix={uid}
                  inks={artInks}
                  items={SLEEVE_LEFT_TONAL_ART}
                  strength={artStrength}
                />
              )}
              {L.jacquard && (
                <>
                  <rect x="30" y="65" width="215" height="240" fill={`url(#${jacqPat})`} opacity={jacqOpacityDark * 0.7} />
                  <rect
                    x="30"
                    y="65"
                    width="215"
                    height="240"
                    fill={`url(#${jacqLightPat})`}
                    opacity={Math.min(0.16, isThird ? 0.028 * P.jacquardStrength : 0.06 * P.jacquardStrength)}
                  />
                </>
              )}
              {/* Monochrome white sleeve sponsor */}
              {showSleeveBadges &&
                (side === "front" ? (
                  <g transform="translate(90, 208) rotate(36)">
                    <NatilaitBadge x={-22} y={-13} width={42} monochrome />
                  </g>
                ) : (
                  <g transform="translate(94, 212) rotate(36)">
                    <BogaBadge x={-21} y={-21} size={42} monochrome idSuffix={`${uid}-tbl`} />
                  </g>
                ))}
              {/* Solid crimson red ribbed cuff */}
              <path d={CUFF_L_D} fill={c.cuffMain} />
              <path d={CUFF_L_D} fill={`url(#${collarRib})`} />
              <path d="M44 238 L119 294" stroke={c.cuffStripe} strokeWidth={3.2} />
              {L.fabricShading && <rect x="30" y="65" width="215" height="240" fill={`url(#${sleeveShadeL})`} />}
            </g>

            {/* Right raglan sleeve */}
            <g clipPath={`url(#${sleeveRClip})`}>
              <rect x="355" y="65" width="215" height="240" fill={c.primary} />
              {L.sleeveArt && side === "front" && (
                <TonalArt
                  prefix={uid}
                  inks={artInks}
                  items={SLEEVE_RIGHT_TONAL_ART}
                  strength={artStrength}
                />
              )}
              {L.jacquard && (
                <>
                  <rect x="355" y="65" width="215" height="240" fill={`url(#${jacqPat})`} opacity={jacqOpacityDark * 0.7} />
                  <rect
                    x="355"
                    y="65"
                    width="215"
                    height="240"
                    fill={`url(#${jacqLightPat})`}
                    opacity={Math.min(0.16, isThird ? 0.028 * P.jacquardStrength : 0.06 * P.jacquardStrength)}
                  />
                </>
              )}
              {/* Monochrome white sleeve sponsor */}
              {showSleeveBadges &&
                (side === "front" ? (
                  <g transform="translate(506, 212) rotate(-36)">
                    <BogaBadge x={-21} y={-21} size={42} monochrome idSuffix={`${uid}-tfr`} />
                  </g>
                ) : (
                  <g transform="translate(510, 208) rotate(-36)">
                    <NatilaitBadge x={-22} y={-13} width={42} monochrome />
                  </g>
                ))}
              {/* Solid crimson red ribbed cuff */}
              <path d={CUFF_R_D} fill={c.cuffMain} />
              <path d={CUFF_R_D} fill={`url(#${collarRib})`} />
              <path d="M556 238 L481 294" stroke={c.cuffStripe} strokeWidth={3.2} />
              {L.fabricShading && <rect x="355" y="65" width="215" height="240" fill={`url(#${sleeveShadeR})`} />}
            </g>

            {/* Crisp diagonal raglan flatlock seams */}
            {L.seamsAndMesh && (
              <g fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth={1.15} strokeDasharray="3.2 2">
                <path d="M234 76 C207 128 184 185 166 247" />
                <path d="M366 76 C393 128 416 185 434 247" />
              </g>
            )}
          </g>
        )}

        {/* Set-in sleeve armscye seam stitching (Home & Away) */}
        {!isRaglan && L.seamsAndMesh && (
          <g fill="none" stroke="rgba(0,0,0,0.22)" strokeWidth={1.05}>
            <path d="M148 115 C155 157 161 200 164 248" />
            <path d="M452 115 C445 157 439 200 436 248" />
            <path d="M151 116 C158 158 164 200 167 247" strokeDasharray="2.5 2" strokeOpacity={0.5} strokeWidth={0.75} />
            <path d="M449 116 C442 158 436 200 433 247" strokeDasharray="2.5 2" strokeOpacity={0.5} strokeWidth={0.75} />
          </g>
        )}

        {isHoopedRear && (
          <g>
            <path d={MATCH_REAR_COLLAR} fill={c.collarMain} stroke="rgba(0,0,0,0.18)" strokeWidth="0.8" />
            <path d={MATCH_REAR_COLLAR} fill={`url(#${collarRib})`} />
            {L.seamsAndMesh && (
              <path d="M232 81 Q300 99 368 81" fill="none" stroke="rgba(0,0,0,0.28)" strokeWidth="0.7" />
            )}
          </g>
        )}

        {/* ===== 5. AUTHENTIC COLLAR CONSTRUCTIONS ===== */}
        {/* 5A. HOME: Red ribbed V-neck with WHITE MITERED FRONT CHEVRON INSERT (DSC00484.jpg!) */}
        {kit.collarType === "v-insert" && side === "front" && (
            <g>
              {/* Back/side red ribbed wings */}
              <path
                d="M222 76 L236 66 Q300 50 364 66 L378 76 C362 96 346 112 332 120 L325 109 C340 99 351 87 360 74 Q300 60 240 74 C249 87 260 99 275 109 L268 120 C254 112 238 96 222 76 Z"
                fill={c.collarMain}
              />
              {/* Left & right angled red side collar strips */}
              <path d="M222 76 L240 74 L274 108 L260 116 Z" fill={c.collarMain} />
              <path d="M378 76 L360 74 L326 108 L340 116 Z" fill={c.collarMain} />
              {/* Crisp WHITE mitered V-tip chevron front insert! */}
              <path
                d="M256 104 L273 106 L300 120 L327 106 L344 104 L300 133 Z"
                fill={c.collarAccent}
                stroke="rgba(0,0,0,0.12)"
                strokeWidth={0.7}
              />
              {/* Subtle miter center seam at apex of V */}
              <line x1={300} y1={120} x2={300} y2={133} stroke="rgba(0,0,0,0.16)" strokeWidth={0.75} />
              {/* Rib micro-texture */}
              <path
                d="M256 104 L273 106 L300 120 L327 106 L344 104 L300 133 Z"
                fill={`url(#${collarRib})`}
              />
            </g>
        )}

        {/* 5B. AWAY: Continuous light cool silver-grey ribbed V-neck (5.jpg / 6.jpg!) */}
        {kit.collarType === "v-rib" && side === "front" && (
            <g>
              <path
                d="M222 76 L236 66 Q300 50 364 66 L378 76 C356 102 330 122 300 134 C270 122 244 102 222 76 Z M240 75 C255 93 275 109 300 119 C325 109 345 93 360 75 Q300 61 240 75 Z"
                fill={c.collarMain}
                fillRule="evenodd"
                stroke="rgba(0,0,0,0.16)"
                strokeWidth={0.8}
              />
              <path
                d="M222 76 L236 66 Q300 50 364 66 L378 76 C356 102 330 122 300 134 C270 122 244 102 222 76 Z M240 75 C255 93 275 109 300 119 C325 109 345 93 360 75 Q300 61 240 75 Z"
                fill={`url(#${collarRib})`}
                fillRule="evenodd"
              />
              {/* Overlapping V center miter crease */}
              <line x1={300} y1={119} x2={300} y2={134} stroke="rgba(0,0,0,0.18)" strokeWidth={0.85} />
            </g>
        )}

        {/* 5C. THIRD: Classic fold-over CRIMSON RED polo collar w/ crisp WHITE outer tipping + black ribbed V-insert (7.jpg!) */}
        {kit.collarType === "polo-tipped" &&
          (side === "front" ? (
            <g>
              {/* Open black ribbed V-placket insert beneath the polo collar */}
              <path
                d="M254 96 L266 96 L300 120 L334 96 L346 96 L300 133 Z"
                fill="#16181B"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth={0.8}
              />
              {/* Rear interior red collar stand */}
              <path
                d="M236 62 Q300 44 364 62 L359 78 Q300 64 241 78 Z"
                fill="#9E0D16"
              />
              {/* Left folded polo wing — white outer tipping base */}
              <path
                d="M234 59 L210 92 L222 117 L270 107 L254 81 L243 66 Z"
                fill={c.collarAccent}
                stroke="rgba(0,0,0,0.22)"
                strokeWidth={0.7}
              />
              {/* Left folded polo wing — crimson red inner blade */}
              <path
                d="M237 59 L218 89 L230 112 L270 106 L254 81 L243 64 Z"
                fill={c.collarMain}
              />
              {/* Right folded polo wing — white outer tipping base */}
              <path
                d="M366 59 L390 92 L378 117 L330 107 L346 81 L357 66 Z"
                fill={c.collarAccent}
                stroke="rgba(0,0,0,0.22)"
                strokeWidth={0.7}
              />
              {/* Right folded polo wing — crimson red inner blade */}
              <path
                d="M363 59 L382 89 L370 112 L330 106 L346 81 L357 64 Z"
                fill={c.collarMain}
              />
              {/* Rib micro-texture over both polo wings */}
              <path d="M234 59 L210 92 L222 117 L270 107 L254 81 Z" fill={`url(#${collarRib})`} />
              <path d="M366 59 L390 92 L378 117 L330 107 L346 81 Z" fill={`url(#${collarRib})`} />
              {/* Soft shadow cast under folded lapels */}
              <path
                d="M222 117 L270 107 M378 117 L330 107"
                stroke="#000000"
                strokeWidth={2.2}
                strokeOpacity={0.32}
              />
            </g>
          ) : (
            <g>
              {/* Back view of fold-over red polo collar w/ crisp white lower tipping edge (matching 7.jpg bottom macro!) */}
              <path
                d="M234 58 Q300 44 366 58 L382 86 Q300 72 218 86 Z"
                fill={c.collarMain}
                stroke="rgba(0,0,0,0.25)"
                strokeWidth={0.8}
              />
              {/* Crisp white ribbed lower tipping bar wrapping full back collar */}
              <path
                d="M221 81 Q300 67 379 81 L383 89 Q300 75 217 89 Z"
                fill={c.collarAccent}
                stroke="rgba(0,0,0,0.2)"
                strokeWidth={0.6}
              />
              <path d="M234 58 Q300 44 366 58 L383 89 Q300 75 217 89 Z" fill={`url(#${collarRib})`} />
            </g>
          ))}

        {/* Crisp outer garment outline so light kits pop honestly even on white paper mat */}
        <path
          d={FULL_SILHOUETTE_D}
          fill="none"
          stroke={isThird ? "rgba(255,255,255,0.14)" : "rgba(17,18,20,0.2)"}
          strokeWidth={1.15}
          strokeLinejoin="round"
        />
      </g>

      {/* ===== 6. OPTIONAL TECHNICAL SPEC RULER OVERLAY (Size L dimensions) ===== */}
      {L.specGrid && (
        <g
          pointerEvents="none"
          stroke="#0284C7"
          fill="#0284C7"
          strokeWidth={0.95}
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          fontWeight="600"
        >
          {/* Center axis */}
          <line x1={300} y1={32} x2={300} y2={608} strokeDasharray="6 5" opacity={0.55} />
          {/* Total height: 73 cm */}
          <line x1={572} y1={66} x2={572} y2={580} />
          <line x1={566} y1={66} x2={578} y2={66} />
          <line x1={566} y1={580} x2={578} y2={580} />
          <text x={564} y={328} textAnchor="middle" stroke="none" transform="rotate(-90 564 328)">
            LENGTH 73.0 cm
          </text>
          {/* Chest width: 54 cm */}
          <line x1={164} y1={264} x2={436} y2={264} strokeDasharray="4 3" />
          <circle cx={164} cy={264} r={2.5} />
          <circle cx={436} cy={264} r={2.5} />
          <rect x={254} y={248} width={92} height={14} rx={3} fill="#FFFFFF" fillOpacity={0.88} stroke="none" />
          <text x={300} y={258} textAnchor="middle" stroke="none" fontSize="8.5">
            CHEST 54.0 cm
          </text>
          {/* Shoulder span: 45 cm */}
          <line x1={146} y1={42} x2={454} y2={42} />
          <line x1={146} y1={36} x2={146} y2={108} strokeDasharray="3 3" opacity={0.45} />
          <line x1={454} y1={36} x2={454} y2={108} strokeDasharray="3 3" opacity={0.45} />
          <text x={300} y={36} textAnchor="middle" stroke="none">
            SHOULDER 45.0 cm
          </text>
          {/* Hem width */}
          <line x1={157} y1={610} x2={443} y2={610} />
          <line x1={157} y1={576} x2={157} y2={616} strokeDasharray="3 3" opacity={0.45} />
          <line x1={443} y1={576} x2={443} y2={616} strokeDasharray="3 3" opacity={0.45} />
          <text x={300} y={625} textAnchor="middle" stroke="none">
            HEM 53.5 cm (CURVED DROP-TAIL)
          </text>
        </g>
      )}
    </svg>
  );
});
