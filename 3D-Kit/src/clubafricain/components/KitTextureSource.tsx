/* --------------------------------------------------------------------------
 * KitTextureSource — the approved 2D flat-lay, re-framed as a *texture sprite*
 * for the 3D UV baker.
 *
 * The flat-lay paints the Home / Away hoops on a full-width rect and then clips
 * two set-in sleeve panels *over* it, so the visible sleeve is mostly solid
 * colour. On the 3D raglan shell (Strategy A) the sleeve is a full tube, and a
 * straight crop therefore left flat sleeve faces.
 *
 * This component re-renders the SAME artwork — same hoop math
 * (`buildDistressedHoop`), same side-panel gussets, same crest, sponsor marks
 * and back print — but clips the sleeves with the raglan path and offsets them
 * into their own crop boxes, so the sleeve island carries the real hoop rhythm
 * + lion + cuff instead of background. Every offset is 2× the original so 1 px
 * of sprite = 1 px of flat-lay at 600 units wide.
 * -------------------------------------------------------------------------- */

import { forwardRef, useId, useMemo } from "react";
import {
  FULL_SILHOUETTE_D,
  RAGLAN_L_D,
  RAGLAN_R_D,
  type KitColorOverrides,
  type KitSpec,
} from "../lib/kits";
import { buildDistressedHoop, JACQUARD_RECTS, JACQUARD_TILE_SIZE } from "../lib/organicPatterns";
import {
} from "../lib/sleeveLionMath";
import { buildMatchBackHoops, HOME_REAR_HEM } from "../lib/matchBackMath";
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
import { MatchBackPrint } from "./MatchBackPrint";
import { BogaBadge, JiiMark, KelmeMark, NatilaitBadge, OoredooMark } from "./PartnerMarks";
import {
  DEFAULT_JERSEY_LAYERS,
  DEFAULT_PATTERN_PARAMS,
  type JerseyLayerFlags,
  type JerseyPatternParams,
} from "./JerseyFlatLay";
import { MATCH_BACK_PREVIEW } from "../lib/matchBackMath";

export interface KitTextureSourceProps {
  kit: KitSpec;
  side: "front" | "back";
  colors?: KitColorOverrides;
  layers?: Partial<JerseyLayerFlags>;
  params?: Partial<JerseyPatternParams>;
}

/** Flat-lay geometry (identical to JerseyFlatLay.tsx). */
const TORSO_FRONT_D =
  "M232 76 C210 88 176 102 146 116 C153 158 160 202 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 590 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C440 202 447 158 454 116 C424 102 390 88 368 76 Q300 112 232 76 Z";
const TORSO_BACK_D =
  "M232 74 C210 86 176 101 146 116 C153 158 160 202 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 594 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C440 202 447 158 454 116 C424 101 390 86 368 74 Q300 88 232 74 Z";
const SIDE_PANEL_L_D =
  "M164 247 L186 260 C189 322 190 385 186 446 C183 494 179 534 176 571 L157 568 C162 524 166 476 168 424 C171 365 168 308 164 247 Z";
const SIDE_PANEL_R_D =
  "M436 247 L414 260 C411 322 410 385 414 446 C417 494 421 534 424 571 L443 568 C438 524 434 476 432 424 C429 365 432 308 436 247 Z";
const CUFF_L_D = "M44 238 L56 221 L130 277 L119 294 Z";
const CUFF_L_MID_D = "M50 229.5 L124.5 285.5";
const CUFF_R_D = "M556 238 L544 221 L470 277 L481 294 Z";
const CUFF_R_MID_D = "M550 229.5 L475.5 285.5";

/**
 * Sprite sleeve boxes in flat-lay units. The original sleeve geometry lives at
 * x ≈ 40..240 (left) / 360..560 (right); each box reproduces the atlas crop
 * (40..240 and 360..560, y 68..300) so sprite pixels land 1:1 with the crop.
 */
/**
 * Collar / neck-tape swatch boxes. The collar ribbon and inner binding are
 * wrapped tubes, not part of the neck opening artwork, so the sprite paints
 * dedicated strips (rib ground + accent) in the free lower-right corner of the
 * canvas. `COLLAR_CROP` / `TAPE_CROP` in kitUV.ts point at exactly these boxes.
 */
export const COLLAR_BOX = { x: 470, y: 330, w: 124, h: 140 };
export const TAPE_BOX = { x: 470, y: 486, w: 124, h: 36 };

const SLEEVE_BOX = {
  left: { x: 40, y: 0, w: 200, h: 232 },
  right: { x: 360, y: 0, w: 200, h: 232 },
};


export const KitTextureSource = forwardRef<SVGSVGElement, KitTextureSourceProps>(
  function KitTextureSource(
    { kit, side, colors: colorProp, layers: layerProp, params: paramProp },
    ref
  ) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const c = colorProp ?? kit.defaultColors;
    const L: JerseyLayerFlags = { ...DEFAULT_JERSEY_LAYERS, ...layerProp };
    const P: JerseyPatternParams = { ...DEFAULT_PATTERN_PARAMS, ...paramProp };

    const amp = L.brushEdges ? P.brushAmplitude : 0;
    const flecks = L.brushEdges ? P.fleckDensity : 0;
    const isHoopedRear = side === "back" && kit.patternType === "brush-hoops";
    const showSleeveBadges = L.sleeveSponsors && (side === "front" || true);
    const isThird = kit.id === "third";
    const isHome = kit.id === "home";
    const isAway = kit.id === "away";

    /** The approved hoop rhythm, reused by torso and sleeves. */
    const hoops = useMemo(() => {
      if (kit.patternType !== "brush-hoops") return null;
      if (isHoopedRear) return buildMatchBackHoops(amp, flecks);
      const specs = isHome
        ? [
            { y0: 52, y1: 146, variant: 0, skipTop: true, skipBot: false },
            { y0: 202, y1: 251, variant: 1 },
            { y0: 304, y1: 355, variant: 2 },
            { y0: 407, y1: 456, variant: 3 },
            { y0: 506, y1: 548, variant: 4 },
            { y0: 571, y1: 602, variant: 5, skipTop: false, skipBot: true },
          ]
        : [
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
    }, [kit.patternType, isHoopedRear, isHome, amp, flecks]);

    const torsoClip = `ts-torso-${uid}`;
    const sleeveLClip = `ts-sl-${uid}`;
    const sleeveRClip = `ts-sr-${uid}`;
    const jacqPat = `ts-jacq-${uid}`;
    const jacqLightPat = `ts-jacqL-${uid}`;
    const meshPat = `ts-mesh-${uid}`;
    const collarRib = `ts-rib-${uid}`;
    const sleeveFade = `ts-fade-${uid}`;
    const shadeHoriz = `ts-shH-${uid}`;
    const artInks = tonalInksFor(c);
    const artStrength = Math.min(1.6, Math.max(0.45, P.tonalContrast)) / 1.15;
    const torsoD = side === "front" ? TORSO_FRONT_D : TORSO_BACK_D;
    const sleeveBase = isThird ? "#101113" : isHome ? c.secondary : "#EDEEF0";
    const jacqOpacityDark = Math.min(0.42, 0.14 * P.jacquardStrength);
    const jacqOpacityLight = Math.min(0.32, 0.085 * P.jacquardStrength);

    /** buildDistressedHoop returns three sub-paths (main / flecks / notches). */
    const renderHoop = (h: { mainPath: string; flecksPath?: string; notchesPath?: string }, key: number) => (
      <g key={key}>
        <path d={h.mainPath} fill={isHoopedRear ? c.secondary : c.primary} />
        {h.flecksPath && <path d={h.flecksPath} fill={isHoopedRear ? c.secondary : c.primary} />}
        {h.notchesPath && <path d={h.notchesPath} fill={isHoopedRear ? c.primary : c.secondary} />}
      </g>
    );

    return (
      <svg
        ref={ref}
        viewBox="0 0 600 640"
        role="img"
        aria-label={`Club Africain ${kit.officialName} — ${side} texture source`}
      >
        <defs>
          {isThird && <TonalArtDefs prefix={uid} inks={artInks} />}
          <clipPath id={torsoClip}>
            <path d={torsoD} />
          </clipPath>
          <clipPath id={sleeveLClip}>
            <path d={RAGLAN_L_D} />
          </clipPath>
          <clipPath id={sleeveRClip}>
            <path d={RAGLAN_R_D} />
          </clipPath>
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
          <pattern
            id={jacqLightPat}
            width={JACQUARD_TILE_SIZE}
            height={JACQUARD_TILE_SIZE}
            patternUnits="userSpaceOnUse"
            patternTransform="scale(0.62) translate(1, 0)"
          >
            {JACQUARD_RECTS.map((r, i) => (
              <rect
                key={i}
                x={r.x}
                y={r.y}
                width={r.w * 0.85}
                height={r.h}
                rx={0.4}
                fill="#FFFFFF"
                opacity={r.op * 0.65}
              />
            ))}
          </pattern>
          <pattern id={meshPat} width={6} height={6} patternUnits="userSpaceOnUse">
            <circle cx={1.8} cy={1.8} r={0.85} fill="#000000" opacity={isThird ? 0.35 : 0.13} />
            <circle cx={4.8} cy={4.8} r={0.85} fill="#000000" opacity={isThird ? 0.35 : 0.13} />
          </pattern>
          <pattern id={collarRib} width={3.2} height={8} patternUnits="userSpaceOnUse">
            <line x1={0} y1={0} x2={0} y2={8} stroke="#000000" strokeWidth={0.7} opacity={0.14} />
          </pattern>
          <linearGradient id={sleeveFade} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={sleeveBase} stopOpacity={0} />
            <stop offset="100%" stopColor={sleeveBase} stopOpacity={1} />
          </linearGradient>
          <linearGradient id={shadeHoriz} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#000000" stopOpacity={isThird ? 0.22 : 0.14} />
            <stop offset="12%" stopColor="#000000" stopOpacity={0.04} />
            <stop offset="32%" stopColor="#FFFFFF" stopOpacity={isThird ? 0.028 : 0.06} />
            <stop offset="52%" stopColor="#FFFFFF" stopOpacity={isThird ? 0.042 : 0.08} />
            <stop offset="76%" stopColor="#000000" stopOpacity={0.02} />
            <stop offset="90%" stopColor="#000000" stopOpacity={0.06} />
            <stop offset="100%" stopColor="#000000" stopOpacity={isThird ? 0.22 : 0.15} />
          </linearGradient>
        </defs>

        {/* ================= 1. SLEEVES =================
            Drawn first and pushed into their own crop boxes (left 40..240,
            right 360..560) so the sleeve islands get a clean, hoop-carrying
            face. Translate keeps the cuff band inside the crop. */}
        {[0, 1].map((k) => {
          const isLeft = k === 0;
          const box = isLeft ? SLEEVE_BOX.left : SLEEVE_BOX.right;
          const dx = box.x - (isLeft ? 40 : 360);
          return (
            <g key={k} transform={`translate(${dx}, 0)`}>
              <g clipPath={`url(#${isLeft ? sleeveLClip : sleeveRClip})`}>
                <rect
                  x={isLeft ? 30 : 370}
                  y={60}
                  width={200}
                  height={260}
                  fill={sleeveBase}
                />
                {hoops && !isThird && (
                  <g>{hoops.map((h, i) => renderHoop(h, i))}</g>
                )}
                {isThird && (
                  <TonalArt
                    prefix={uid}
                    inks={artInks}
                    items={isLeft ? SLEEVE_LEFT_TONAL_ART : SLEEVE_RIGHT_TONAL_ART}
                    strength={artStrength}
                  />
                )}
                {/* Lion panel. The flat-lay masks it with a hard set-in "arch
                    cutoff" at the armhole seam; a raglan tube has no seam there,
                    so the sprite fades the mane into the cuff instead. */}
                {L.sleeveArt && !isThird && (
                  <g>
                    <SleeveLionPanel
                      kitId={isHome ? "home" : "away"}
                      side={side}
                      sleeve={isLeft ? "left" : "right"}
                      colors={c}
                    />
                    <rect
                      x={isLeft ? 20 : 360}
                      y={182}
                      width={220}
                      height={72}
                      fill={`url(#${sleeveFade})`}
                    />
                  </g>
                )}
                {L.jacquard && (
                  <rect
                    x={isLeft ? 30 : 370}
                    y={60}
                    width={200}
                    height={260}
                    fill={`url(#${jacqPat})`}
                    opacity={isThird ? jacqOpacityDark * 0.7 : jacqOpacityLight * 0.8}
                  />
                )}
                <path d={isLeft ? CUFF_L_D : CUFF_R_D} fill={c.cuffMain} />
                <path d={isLeft ? CUFF_L_D : CUFF_R_D} fill={`url(#${collarRib})`} />
                <path
                  d={isLeft ? CUFF_L_MID_D : CUFF_R_MID_D}
                  stroke={c.cuffStripe}
                  strokeWidth={isHome ? 3.2 : 2.6}
                />
                {showSleeveBadges &&
                  (isLeft ? (
                    side === "front" ? (
                      <g transform="translate(150, 206) rotate(36)">
                        <NatilaitBadge x={-23} y={-14} width={44} monochrome={false} />
                      </g>
                    ) : (
                      <g transform="translate(154, 212) rotate(36)">
                        <BogaBadge x={-22} y={-22} size={44} monochrome={false} idSuffix={`${uid}-bl`} />
                      </g>
                    )
                  ) : side === "front" ? (
                    <g transform="translate(446, 212) rotate(-36)">
                      <BogaBadge x={-21} y={-21} size={42} monochrome idSuffix={`${uid}-tfr`} />
                    </g>
                  ) : (
                    <g transform="translate(450, 208) rotate(-36)">
                      <NatilaitBadge x={-22} y={-13} width={42} monochrome />
                    </g>
                  ))}
              </g>
            </g>
          );
        })}

        {/* ================= 2. TORSO ================= */}
        <g clipPath={`url(#${torsoClip})`}>
          <rect x="130" y="40" width="340" height="570" fill={c.primary} />
          {/* base: white field for the hooped kits, exactly like the flat-lay */}
          {kit.patternType === "brush-hoops" && !isHoopedRear && (
            <rect x="130" y="40" width="340" height="570" fill={c.secondary} />
          )}
          {isHoopedRear && <rect x="130" y="40" width="340" height="570" fill={c.primary} />}
          {isHoopedRear && isAway && <rect x="130" y="40" width="340" height="570" fill={c.secondary} />}
          {hoops && <g>{hoops.map((h, i) => renderHoop(h, i))}</g>}
          {isHoopedRear && isHome && <path d={HOME_REAR_HEM} fill={c.primary} />}
          {isThird && L.sleeveArt && side === "front" && (
            <TonalArt prefix={uid} inks={artInks} items={TORSO_TONAL_ART} strength={artStrength} />
          )}
          {L.jacquard && (
            <>
              <rect
                x="130"
                y="40"
                width="340"
                height="570"
                fill={`url(#${jacqPat})`}
                opacity={isThird ? jacqOpacityDark * 0.7 : jacqOpacityLight}
              />
              {isThird && (
                <rect
                  x="130"
                  y="40"
                  width="340"
                  height="570"
                  fill={`url(#${jacqLightPat})`}
                  opacity={Math.min(0.18, 0.065 * P.jacquardStrength)}
                />
              )}
            </>
          )}

          {/* side-panel eyelet mesh gussets */}
          {L.seamsAndMesh && (
            <g>
              <path d={SIDE_PANEL_L_D} fill={c.sidePanel} />
              <path d={SIDE_PANEL_R_D} fill={c.sidePanel} />
              <path d={SIDE_PANEL_L_D} fill={`url(#${meshPat})`} />
              <path d={SIDE_PANEL_R_D} fill={`url(#${meshPat})`} />
            </g>
          )}

          {L.fabricShading && (
            <rect x="130" y="40" width="340" height="570" fill={`url(#${shadeHoriz})`} />
          )}

          {/* front chest marks — exact flat-lay coordinates */}
          {side === "front" && (
            <g>
              <KelmeMark x={206} y={152} width={42} color={isHome ? c.primary : "#F8F8F7"} />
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

          {/* back print */}
          {side === "back" && (
            <MatchBackPrint
              edition="match"
              motto={kit.mottoText}
              mottoInk={c.mottoColor}
              namesetInk={isThird ? "#F8F8F7" : "#171819"}
              monogramInk={isHome ? c.primary : "#D81520"}
              monogramBodyFill={isThird ? "#171819" : undefined}
              monogramStarFill={isThird ? "#D81520" : undefined}
              monochromeShopSponsor={isThird}
              showBackMarks={L.backSponsors}
              showStil={kit.hasStilLowerBack}
              showNameset
              name={MATCH_BACK_PREVIEW.name}
              number={MATCH_BACK_PREVIEW.number}
            />
          )}

          {/* collars, copied verbatim from the flat-lay */}
          {kit.collarType === "v-insert" && side === "front" && (
            <g>
              <path
                d="M222 76 L236 66 Q300 50 364 66 L378 76 C362 96 346 112 332 120 L325 109 C340 99 351 87 360 74 Q300 60 240 74 C249 87 260 99 275 109 L268 120 C254 112 238 96 222 76 Z"
                fill={c.collarMain}
              />
              <path d="M222 76 L240 74 L274 108 L260 116 Z" fill={c.collarMain} />
              <path d="M378 76 L360 74 L326 108 L340 116 Z" fill={c.collarMain} />
              <path
                d="M256 104 L273 106 L300 120 L327 106 L344 104 L300 133 Z"
                fill={c.collarAccent}
                stroke="rgba(0,0,0,0.12)"
                strokeWidth={0.7}
              />
              <path d="M256 104 L273 106 L300 120 L327 106 L344 104 L300 133 Z" fill={`url(#${collarRib})`} />
            </g>
          )}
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
            </g>
          )}
          {kit.collarType === "polo-tipped" &&
            (side === "front" ? (
              <g>
                <path d="M254 96 L266 96 L300 120 L334 96 L346 96 L300 133 Z" fill="#16181B" />
                <path d="M236 62 Q300 44 364 62 L359 78 Q300 64 241 78 Z" fill="#9E0D16" />
                <path d="M234 59 L210 92 L222 117 L270 107 L254 81 L243 66 Z" fill={c.collarAccent} />
                <path d="M237 59 L218 89 L230 112 L270 106 L254 81 L243 64 Z" fill={c.collarMain} />
                <path d="M366 59 L390 92 L378 117 L330 107 L346 81 L357 66 Z" fill={c.collarAccent} />
                <path d="M363 59 L382 89 L370 112 L330 106 L346 81 L357 64 Z" fill={c.collarMain} />
                <path d="M234 59 L210 92 L222 117 L270 107 L254 81 Z" fill={`url(#${collarRib})`} />
                <path d="M366 59 L390 92 L378 117 L330 107 L346 81 Z" fill={`url(#${collarRib})`} />
              </g>
            ) : (
              <g>
                <path d="M234 58 Q300 44 366 58 L382 86 Q300 72 218 86 Z" fill={c.collarMain} />
                <path d="M221 81 Q300 67 379 81 L383 89 Q300 75 217 89 Z" fill={c.collarAccent} />
                <path d="M234 58 Q300 44 366 58 L383 89 Q300 75 217 89 Z" fill={`url(#${collarRib})`} />
              </g>
            ))}
        </g>

        {/* ===== 3. COLLAR + NECK-TAPE SWATCHES =====
            Dedicated strips for the two wrapped tube parts. */}
        <g>
          <rect x={COLLAR_BOX.x} y={COLLAR_BOX.y} width={COLLAR_BOX.w} height={COLLAR_BOX.h} fill={c.collarMain} />
          <rect x={COLLAR_BOX.x} y={COLLAR_BOX.y} width={COLLAR_BOX.w} height={COLLAR_BOX.h} fill={`url(#${collarRib})`} />
          <rect x={COLLAR_BOX.x} y={COLLAR_BOX.y + 72} width={COLLAR_BOX.w} height={9} fill={c.collarAccent} />
          <rect x={COLLAR_BOX.x} y={COLLAR_BOX.y + 88} width={COLLAR_BOX.w} height={3.5} fill={c.cuffStripe} opacity={0.85} />
          <rect
            x={COLLAR_BOX.x}
            y={COLLAR_BOX.y + COLLAR_BOX.h - 10}
            width={COLLAR_BOX.w}
            height={10}
            fill={c.collarAccent}
          />
        </g>
        <g>
          <rect x={TAPE_BOX.x} y={TAPE_BOX.y} width={TAPE_BOX.w} height={TAPE_BOX.h} fill={c.collarAccent} />
          <rect x={TAPE_BOX.x} y={TAPE_BOX.y} width={TAPE_BOX.w} height={TAPE_BOX.h} fill={`url(#${collarRib})`} />
          <rect x={TAPE_BOX.x} y={TAPE_BOX.y} width={TAPE_BOX.w} height={5} fill={c.collarMain} opacity={0.9} />
        </g>

        {/* outline so the sprite trims cleanly on light grounds */}
        <path
          d={FULL_SILHOUETTE_D}
          fill="none"
          stroke={isThird ? "rgba(255,255,255,0.10)" : "rgba(17,18,20,0.16)"}
          strokeWidth={0.8}
          strokeLinejoin="round"
        />
      </svg>
    );
  }
);

/** Alpha of the sprite at a flat-lay point (QA helper, used by the proof tool). */
export const SPRITE_MARKERS = { sleeveBox: SLEEVE_BOX };
