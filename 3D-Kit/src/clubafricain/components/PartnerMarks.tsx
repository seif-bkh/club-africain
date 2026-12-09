/* Authentic 2026/27 Club Africain kit brand & sponsor vector marks.
 * Modeled directly from the official macro photographs at clubafricain.com/shop.
 */

import { OOREDOO_PATHS, OOREDOO_VIEWBOX } from "../data/ooredooPaths";

/** Authentic Kelme paw mark (curved main pad + 4 tilted teardrop toes) + bold italic wordmark. */
export function KelmeMark({
  x = 0,
  y = 0,
  width = 48,
  color = "#C81018",
}: {
  x?: number;
  y?: number;
  width?: number;
  color?: string;
}) {
  const scale = width / 100;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} fill={color}>
      {/* Main metacarpal paw pad — iconic pinched top, twin rounded bottom lobes */}
      <path d="M50 32 C41 32 33 42 30 50 C27 57 31 64 38 64 C43 64 46 61.5 50 61.5 C54 61.5 57 64 62 64 C69 64 73 57 70 50 C67 42 59 32 50 32 Z" />
      {/* Far-left angled teardrop claw pad */}
      <path d="M23 30 C18 28 13 33 15 40 C16.8 46 23 48 26.5 44.5 C29.5 41.5 28 32 23 30 Z" />
      {/* Center-left vertical-angled toe pad */}
      <path d="M39 14 C33.5 13.5 30 20 32 27.5 C33.6 33 39.5 34.5 43 30 C46.2 25.8 44.5 14.5 39 14 Z" />
      {/* Center-right vertical-angled toe pad */}
      <path d="M61 14 C66.5 13.5 70 20 68 27.5 C66.4 33 60.5 34.5 57 30 C53.8 25.8 55.5 14.5 61 14 Z" />
      {/* Far-right angled teardrop claw pad */}
      <path d="M77 30 C82 28 87 33 85 40 C83.2 46 77 48 73.5 44.5 C70.5 41.5 72 32 77 30 Z" />
      {/* Sharp tiny claw tips on the two inner & outer toes (signature Kelme detail) */}
      <circle cx="15" cy="27.5" r="1.4" opacity={0.85} />
      <circle cx="36.5" cy="10.5" r="1.5" opacity={0.85} />
      <circle cx="63.5" cy="10.5" r="1.5" opacity={0.85} />
      <circle cx="85" cy="27.5" r="1.4" opacity={0.85} />
      {/* KELME bold condensed geometric italic wordmark */}
      <text
        x="50"
        y="88"
        textAnchor="middle"
        fontFamily="Archivo, sans-serif"
        fontWeight="900"
        fontStyle="italic"
        fontSize="21.5"
        letterSpacing="1.6"
      >
        KELME
      </text>
    </g>
  );
}

/** Main chest sponsor "JII" — slanted italic bold J + II with optional black 3D drop-shadow
 *  (as worn on Home [red fill + black shadow], Away [silver-white fill + black shadow], Third [flat white]). */
export function JiiMark({
  x = 0,
  y = 0,
  width = 138,
  fill = "#C81018",
  shadow = "#111214",
  hasShadow = true,
}: {
  x?: number;
  y?: number;
  width?: number;
  fill?: string;
  shadow?: string;
  hasShadow?: boolean;
}) {
  const scale = width / 220;
  // Carefully profiled slanted J + two slanted parallelogram I bars matching DSC00476 / 5.jpg / 1.jpg
  const jShape =
    "M82 6 L116 6 L96 63 C89 83 72 91 44 91 C14 91 3 82 6 65 L10 51 L43 51 L40 61 C38.5 66.5 41.5 69 49 69 C57 69 61 65.5 63.5 58 Z";
  const i1Shape = "M127 6 L162 6 L134 89 L99 89 Z";
  const i2Shape = "M173 6 L208 6 L180 89 L145 89 Z";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {hasShadow && (
        <g transform="translate(-4.5, 5.5)" fill={shadow} stroke={shadow} strokeWidth={4} strokeLinejoin="round">
          <path d={jShape} />
          <path d={i1Shape} />
          <path d={i2Shape} />
        </g>
      )}
      <g
        fill={fill}
        stroke={hasShadow ? shadow : "none"}
        strokeWidth={hasShadow ? 2.4 : 0}
        strokeLinejoin="round"
      >
        <path d={jShape} />
        <path d={i1Shape} />
        <path d={i2Shape} />
      </g>
    </g>
  );
}

/** Authentic Ooredoo lowercase rounded wordmark extracted directly from public/brand/ooredoo.svg. */
export function OoredooMark({
  x = 0,
  y = 0,
  width = 148,
  color = "#F8F8F7",
}: {
  x?: number;
  y?: number;
  width?: number;
  color?: string;
}) {
  const height = width * (30.108 / 154);
  return (
    <svg x={x} y={y} width={width} height={height} viewBox={OOREDOO_VIEWBOX}>
      {OOREDOO_PATHS.map((p, idx) => (
        <path key={idx} d={p.d} transform={p.transform} fill={color} />
      ))}
    </svg>
  );
}

/** Boga ("DEPUIS 1947") left-sleeve circular badge — full color on Home/Away (DSC00089.jpg),
 *  monochrome crisp white on Third kit (Footy Headlines close-up). */
export function BogaBadge({
  x = 0,
  y = 0,
  size = 44,
  monochrome = false,
  idSuffix = "a",
}: {
  x?: number;
  y?: number;
  size?: number;
  monochrome?: boolean;
  idSuffix?: string;
}) {
  const scale = size / 100;
  const ringId = `boga-ring-${idSuffix}`;
  const aquaId = `boga-aqua-${idSuffix}`;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {!monochrome && (
        <defs>
          <linearGradient id={ringId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#65A30D" />
            <stop offset="48%" stopColor="#D99B08" />
            <stop offset="100%" stopColor="#E5A50A" />
          </linearGradient>
          <linearGradient id={aquaId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8EC5C8" />
            <stop offset="50%" stopColor="#D8ECEE" />
            <stop offset="100%" stopColor="#72B5BF" />
          </linearGradient>
        </defs>
      )}
      {monochrome ? (
        <g fill="none" stroke="#F8F8F7">
          <circle cx="50" cy="50" r="41" strokeWidth="4.5" />
          <circle cx="50" cy="50" r="34" strokeWidth="1.5" opacity="0.8" />
          <text
            x="48"
            y="29"
            textAnchor="middle"
            fill="#F8F8F7"
            stroke="none"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="7.4"
            fontWeight="700"
            letterSpacing="0.8"
          >
            DEPUIS 1947
          </text>
          <g transform="rotate(-14 50 53)">
            <text
              x="50"
              y="63"
              textAnchor="middle"
              fill="#F8F8F7"
              stroke="none"
              fontFamily="Archivo, sans-serif"
              fontWeight="900"
              fontStyle="italic"
              fontSize="31"
              letterSpacing="-1"
            >
              Boga
            </text>
          </g>
          {/* Effervescent fizz bubbles above the 'o' */}
          <circle cx="46" cy="40" r="2.2" fill="#F8F8F7" stroke="none" />
          <circle cx="44" cy="34.5" r="1.5" fill="#F8F8F7" stroke="none" />
          <circle cx="48" cy="36" r="1.2" fill="#F8F8F7" stroke="none" />
          <path d="M35 72 Q58 76 74 58 Q58 68 35 72 Z" fill="#F8F8F7" stroke="none" opacity="0.7" />
        </g>
      ) : (
        <g>
          {/* White die-cut outer halo */}
          <circle cx="50" cy="50" r="47" fill="#FFFFFF" />
          {/* Green-to-gold outer border ring */}
          <circle cx="50" cy="50" r="42" fill={`url(#${ringId})`} />
          {/* Soft aqua inner ring */}
          <circle cx="50" cy="50" r="36.5" fill={`url(#${aquaId})`} />
          {/* Bright inner disc */}
          <circle cx="50" cy="50" r="30.5" fill="#EAF2F3" />
          {/* Citrus smile swoosh */}
          <path d="M34 73 Q58 76 75 56 Q58 67 34 73 Z" fill="none" stroke="#D99B08" strokeWidth="1.6" />
          {/* DEPUIS 1947 header */}
          <text
            x="47"
            y="29"
            textAnchor="middle"
            fill="#0B2E6B"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="7.4"
            fontWeight="700"
            letterSpacing="0.5"
            transform="rotate(-11 47 29)"
          >
            DEPUIS 1947
          </text>
          {/* White die-cut extension behind tilted wordmark */}
          <g transform="rotate(-16 50 53)">
            <text
              x="50"
              y="63"
              textAnchor="middle"
              fill="#FFFFFF"
              stroke="#FFFFFF"
              strokeWidth="9"
              strokeLinejoin="round"
              fontFamily="Archivo, sans-serif"
              fontWeight="900"
              fontStyle="italic"
              fontSize="31"
              letterSpacing="-1"
            >
              Boga
            </text>
            <text
              x="50"
              y="63"
              textAnchor="middle"
              fill="#0B2E6B"
              stroke="#D99B08"
              strokeWidth="1.8"
              paintOrder="stroke"
              fontFamily="Archivo, sans-serif"
              fontWeight="900"
              fontStyle="italic"
              fontSize="31"
              letterSpacing="-1"
            >
              Boga
            </text>
          </g>
          {/* Effervescent bubbles */}
          <circle cx="44.5" cy="40.5" r="2.6" fill="#0B2E6B" />
          <circle cx="43.5" cy="35" r="1.8" fill="#0B2E6B" />
          <circle cx="46.5" cy="32" r="1.2" fill="#0B2E6B" />
        </g>
      )}
    </g>
  );
}

/** Natilait right-sleeve badge — full color on Home/Away, monochrome white on Third. */
export function NatilaitBadge({
  x = 0,
  y = 0,
  width = 44,
  monochrome = false,
}: {
  x?: number;
  y?: number;
  width?: number;
  monochrome?: boolean;
}) {
  const scale = width / 100;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {monochrome ? (
        <g>
          <rect
            x="2"
            y="8"
            width="96"
            height="48"
            rx="6"
            fill="none"
            stroke="#F8F8F7"
            strokeWidth="3.5"
          />
          <text
            x="50"
            y="38"
            textAnchor="middle"
            fill="#F8F8F7"
            fontFamily="Archivo, sans-serif"
            fontWeight="900"
            fontStyle="italic"
            fontSize="21"
          >
            Natilait
          </text>
          <path d="M12 48 Q50 41 88 48" fill="none" stroke="#F8F8F7" strokeWidth="2.5" opacity="0.85" />
        </g>
      ) : (
        <g>
          <rect x="0" y="6" width="100" height="52" rx="7" fill="#FFFFFF" />
          <rect x="4" y="10" width="92" height="44" rx="4.5" fill="#0F3B82" />
          {/* Curved green & lime dairy-meadow swoosh at bottom */}
          <path d="M4 44 Q48 35 96 45 L96 51 C96 52.8 94.6 54 92.8 54 L7.2 54 C5.4 54 4 52.8 4 51 Z" fill="#65A30D" />
          <path d="M4 44 Q48 34 96 45" fill="none" stroke="#FACC15" strokeWidth="2" />
          <text
            x="50"
            y="36.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Archivo, sans-serif"
            fontWeight="900"
            fontStyle="italic"
            fontSize="20.5"
            letterSpacing="-0.4"
          >
            Natilait
          </text>
        </g>
      )}
    </g>
  );
}

/** Upper back sponsor: بنك الوفاق / WIFAK BANK + 3-ribbon curved flame/sail mark.
 *  Blue+Red on Home & Away (4.jpg); pure White on Third (3.jpg). */
export function WifakBankMark({
  x = 0,
  y = 0,
  width = 160,
  monochromeWhite = false,
}: {
  x?: number;
  y?: number;
  width?: number;
  monochromeWhite?: boolean;
}) {
  const scale = width / 260;
  const textFill = monochromeWhite ? "#F8F8F7" : "#004B8D";
  const accentFill = monochromeWhite ? "#F8F8F7" : "#D81520";
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Arabic line: بنك الوفاق */}
      <text
        x="104"
        y="32"
        textAnchor="middle"
        fill={textFill}
        fontFamily="Cairo, sans-serif"
        fontWeight="900"
        fontSize="29"
      >
        بنك الوفاق
      </text>
      {/* Latin line: WIFAK BANK */}
      <text
        x="104"
        y="61"
        textAnchor="middle"
        fill={textFill}
        fontFamily="Archivo, sans-serif"
        fontWeight="900"
        fontSize="24"
        letterSpacing="1.2"
      >
        WIFAK BANK
      </text>
      {/* Signature triple-sail flame icon on right */}
      <g transform="translate(212, 4)">
        {/* Outer large curved blade */}
        <path
          d="M28 2 C40 16 40 42 18 59 C26 42 26 20 20 8 Z"
          fill={textFill}
        />
        {/* Middle curved blade (red on Home/Away, white on Third) */}
        <path
          d="M14 14 C22 25 21 44 7 58 C13 44 13 28 9 19 Z"
          fill={accentFill}
        />
        {/* Small inner accent blade */}
        <path
          d="M3 28 C8 36 8 48 0 57 C4 48 4 38 1 32 Z"
          fill={textFill}
          opacity={monochromeWhite ? 0.88 : 1}
        />
      </g>
    </g>
  );
}

/** Lower back hem sponsor "Stil" modeled directly from macro photo DSC00017.jpg:
 *  Deep forest green tall serif wordmark + golden 7-pointed sunburst star w/ green center dot. */
export function StilMark({
  x = 0,
  y = 0,
  width = 74,
  monochromeWhite = false,
}: {
  x?: number;
  y?: number;
  width?: number;
  monochromeWhite?: boolean;
}) {
  const scale = width / 120;
  // 7-point sunburst star dotting the 'i' (center at 80, 26)
  const cx = 80,
    cy = 25;
  const starPts: string[] = [];
  for (let i = 0; i < 14; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 7;
    const isOuter = i % 2 === 0;
    // slightly taller vertical rays just like DSC00017.jpg
    const rx = isOuter ? (i === 0 || i === 14 ? 9 : 12.5) : 4.2;
    const ry = isOuter ? (i === 0 || i === 6 || i === 8 ? 16 : 12.5) : 4.8;
    starPts.push(`${(cx + rx * Math.cos(a)).toFixed(1)},${(cy + ry * Math.sin(a)).toFixed(1)}`);
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* 7-point sunburst star (golden on Home/Away, monochrome white on Third) */}
      <polygon points={starPts.join(" ")} fill={monochromeWhite ? "#F8F8F7" : "#E5A00D"} />
      <circle cx={cx} cy={cy} r="5.2" fill={monochromeWhite ? "#101214" : "#F7F6F3"} />
      <ellipse cx={cx} cy={cy} rx="2.7" ry="3.8" fill={monochromeWhite ? "#F8F8F7" : "#0A5A2A"} />
      {/* Tall graceful custom vector "Stil" modeled directly on DSC00017.jpg (angled stem terminals, font-independent) */}
      <g fill={monochromeWhite ? "#F8F8F7" : "#0A5A2A"}>
        {/* Flowing calligraphic S */}
        <path d="M51 39 C44 33 35 30 27 32 C18 34 14 41 16 49 C18 57 27 60 36 63 C46 67 54 71 53 81 C52 90 42 96 29 96 C20 96 12 92 7 86 L12 78 C17 85 24 89 32 89 C40 89 45 85 45 80 C45 74 39 71 30 67 C20 63 9 59 8 48 C7 36 16 26 30 26 C39 26 48 29 55 34 Z" />
        {/* Stylized 't' with angled top terminal & crisp crossbar */}
        <path d="M62 43 L68 38 L68 50 L74 51 L74 56 L68 55 L68 83 C68 87 70 89 74 88 L74 94 C66 96 61 92 61 83 L61 55 L56 54 L56 49 L61 49 Z" />
        {/* Dotless 'i' with slanted calligraphy bevel (topped by golden 7-point sunburst star) */}
        <path d="M77 57 L84 52 L84 94 L77 94 Z" />
        {/* Tall 'l' with slanted calligraphy top bevel */}
        <path d="M90 36 L98 31 L98 94 L90 94 Z" />
      </g>
    </g>
  );
}
