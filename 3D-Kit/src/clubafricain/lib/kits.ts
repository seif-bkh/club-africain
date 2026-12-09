/* --------------------------------------------------------------------------
 * Official Club Africain 2026/27 Kelme Kit Specifications
 * Sourced directly from https://clubafricain.com/shop ("Tenues de match")
 * -------------------------------------------------------------------------- */

import homeFrontRef from "../assets/refs/home-front.jpg";
import homeDaylightRef from "../assets/refs/home-daylight.jpg";
import homeMacroHoopRef from "../assets/refs/home-macro-hoop.jpg";
import homeMacroCrestRef from "../assets/refs/home-macro-crest.jpg";
import homeMacroSleeveRef from "../assets/refs/home-macro-sleeve.jpg";
import homeMacroCollarRef from "../assets/refs/home-macro-collar.jpg";
import homeMacroStilRef from "../assets/refs/home-macro-stil.jpg";
import awayFrontRef from "../assets/refs/away-front.jpg";
import awayBackRef from "../assets/refs/away-back.jpg";
import awayFlatlayLionRef from "../assets/refs/away-flatlay-lion.jpg";
import homeFlatlayLionRef from "../assets/refs/home-flatlay-lion.jpg";
import awayBackManeRef from "../assets/refs/away-back-mane.jpg";
import thirdFrontRef from "../assets/refs/third-front.jpg";
import thirdBackRef from "../assets/refs/third-back.jpg";
import thirdMacroCalligRef from "../assets/refs/third-macro-callig.jpg";
import thirdFootyDetailRef from "../assets/refs/third-footy-detail.jpg";
import thirdMacroCollarRef from "../assets/refs/third-macro-collar.jpg";
import crestOfficialPng from "../assets/refs/ca-crest-official.png";

export type KitId = "home" | "away" | "third";

/**
 * Patterned artwork clips, shared by the approved 2D flat-lays and the 3D UV
 * baker (`src/lib/kitUV.ts`). Both consumers MUST use these paths so a texture
 * island is a pixel-exact copy of the artwork it dresses.
 *
 * NOTE for the 3D-UV step: the Home / Away flat-lays draw their hoops on an
 * un-clipped rect behind a set-in sleeve panel, so the two front-lay sleeves
 * only show sponsor marks + lion art there. The 3D baker composes its own
 * sleeve faces from these same clips (see `kitTextureSources`).
 */
export const RAGLAN_L_D =
  "M234 76 C206 90 174 103 146 116 C113 140 78 184 44 238 L119 294 C138 272 152 256 166 247 C184 185 207 128 234 76 Z";

export const RAGLAN_R_D =
  "M366 76 C394 90 426 103 454 116 C487 140 522 184 556 238 L481 294 C462 272 448 256 434 247 C416 185 393 128 366 76 Z";

export const SLEEVE_L_D =
  "M148 115 C115 138 78 184 44 238 L119 294 C138 272 152 256 166 247 C161 200 155 157 148 115 Z";

export const SLEEVE_R_D =
  "M452 115 C485 138 522 184 556 238 L481 294 C462 272 448 256 434 247 C439 200 445 157 452 115 Z";

/** Whole silhouette union — used to trim sleeve texture islands to the panel. */
export const FULL_SILHOUETTE_D =
  "M232 75 C210 87 176 101 146 116 C113 140 78 184 44 238 L119 294 C138 272 152 256 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 592 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C448 256 462 272 481 294 L556 238 C522 184 487 140 454 116 C424 101 390 87 368 75 Q300 94 232 75 Z";

export interface SwatchDef {
  id: string;
  name: string;
  role: string;
  hex: string;
  pantone: string;
  finish: string;
  ratio?: number; // percentage weight in kit composition
  roughness: number;
  note?: string;
  editableKey?: keyof KitColorOverrides;
}

export interface KitColorOverrides {
  primary: string;
  secondary: string;
  sleeveArtDark: string;
  sleeveArtMid: string;
  collarMain: string;
  collarAccent: string;
  cuffMain: string;
  cuffStripe: string;
  sidePanel: string;
  sponsorPrimary: string;
  mottoColor: string;
}

export interface DetailCallout {
  id: string;
  index: string;
  label: string;
  side: "front" | "back";
  /** Percentage position inside the 600x640 flat-lay SVG */
  xPct: number;
  yPct: number;
  /** SVG viewBox crop when inspected in 2.6x macro loupe */
  macroViewBox: string;
  refPhoto: string;
  refCaption: string;
  summary: string;
  vsOldMistake: string;
}

export interface KitSpec {
  id: KitId;
  shopHandle: string;
  shopUrl: string;
  officialName: string;
  shortLabel: string;
  subtitle: string;
  season: string;
  supplier: "KELME";
  priceTnd: number;
  kidsPriceTnd: number;
  releaseMonth: string;
  collarType: "v-insert" | "v-rib" | "polo-tipped";
  sleeveConstruction: "set-in" | "raglan";
  patternType: "brush-hoops" | "tonal-graphic";
  monochromeSleeveSponsors: boolean;
  hasStilLowerBack: boolean;
  mottoText: string;
  description: string;
  correctionSummary: string;
  defaultColors: KitColorOverrides;
  swatches: SwatchDef[];
  refs: {
    front: string;
    back?: string;
    daylight?: string;
    macros: { img: string; caption: string }[];
  };
  callouts: DetailCallout[];
}

export const OFFICIAL_ASSETS = {
  crestOfficialPng,
  homeMacroCrestRef,
  homeMacroHoopRef,
  homeMacroSleeveRef,
  homeMacroCollarRef,
  homeMacroStilRef,
  homeDaylightRef,
  homeFlatlayLionRef,
  awayFlatlayLionRef,
  awayBackManeRef,
  thirdMacroCalligRef,
  thirdFootyDetailRef,
  thirdMacroCollarRef,
};

export const CORE_CLUB_SWATCHES: SwatchDef[] = [
  {
    id: "ca-brand-red",
    name: "Rouge Club Africain (Vector)",
    role: "Primary official crest & identity ink",
    hex: "#E40615",
    pantone: "PMS 485 C / 185 C",
    finish: "Flat identity standard / heat-transfer film",
    roughness: 0.45,
    note: "Normalized official brand red matching the vectorized crest standard.",
  },
  {
    id: "ca-shirt-red",
    name: "Écarlate Bab Jedid (Match Dye)",
    role: "26/27 Home polyester jacquard dye",
    hex: "#C81018",
    pantone: "PMS 186 C",
    finish: "Matte engineered jacquard knit",
    roughness: 0.84,
    note: "Daylight-calibrated textile red (appears darker ~#9C060E in red-lit studio shots).",
  },
  {
    id: "ca-web-red",
    name: "Web Crest Signal Red",
    role: "Official clubafricain.com/ca-crest.png",
    hex: "#FF2E17",
    pantone: "RGB / Digital sRGB",
    finish: "Emissive screen asset only",
    roughness: 0.4,
    note: "Raw sampled pixel from clubafricain.com/ca-crest.png (brighter than dyed cloth).",
  },
  {
    id: "ca-white",
    name: "Blanc Optique",
    role: "Home hoops, crest bands & typography",
    hex: "#F7F6F3",
    pantone: "Bright White 11-0601 TCX",
    finish: "Optical knit polyester",
    roughness: 0.86,
    note: "Slightly warm optical white under D65 light so ribs & highlights stay legible.",
  },
  {
    id: "ca-star-silver",
    name: "Étoile Argent (1920 Star)",
    role: "3D metallic championship star above crest",
    hex: "#B4BCBA",
    pantone: "PMS 877 C (Cool Silver)",
    finish: "Brushed satin TPU / raised silicon",
    roughness: 0.32,
    note: "Positioned centered above the shield arch. Previously missing on our old crest.",
  },
];

export const SPONSOR_INK_SWATCHES: SwatchDef[] = [
  {
    id: "sp-jii-red",
    name: "JII Crimson",
    role: "Main chest mark (Home)",
    hex: "#C81018",
    pantone: "PMS 186 C",
    finish: "Matte plastisol w/ #141416 offset drop-shadow",
    roughness: 0.55,
  },
  {
    id: "sp-ooredoo",
    name: "Ooredoo Knock-out White",
    role: "Secondary chest wordmark (All 3 kits)",
    hex: "#F8F8F7",
    pantone: "PMS White",
    finish: "Flex heat-transfer vinyl",
    roughness: 0.48,
  },
  {
    id: "sp-wifak-blue",
    name: "Wifak Bank Cobalt",
    role: "Upper back wordmark (Home & Away)",
    hex: "#004B8D",
    pantone: "PMS 2945 C",
    finish: "Sublimated back print (white on Third)",
    roughness: 0.55,
  },
  {
    id: "sp-stil-green",
    name: "Stil Forest Green",
    role: "Lower back serif mark (Home & Away)",
    hex: "#0A5A2A",
    pantone: "PMS 349 C",
    finish: "Sublimated dye on white/silver lower hoop",
    roughness: 0.72,
  },
  {
    id: "sp-stil-gold",
    name: "Stil Sunburst Gold",
    role: "7-point star dot above 'i'",
    hex: "#E5A00D",
    pantone: "PMS 1235 C",
    finish: "Sublimated dye",
    roughness: 0.72,
  },
  {
    id: "sp-boga-navy",
    name: "Boga Deep Navy",
    role: "Left sleeve badge (Dep. 1947)",
    hex: "#0B2E6B",
    pantone: "PMS 287 C",
    finish: "Full-color on Home/Away · mono white on Third",
    roughness: 0.5,
  },
  {
    id: "sp-natilait-blue",
    name: "Natilait Royal Blue",
    role: "Right sleeve badge",
    hex: "#0F3B82",
    pantone: "PMS 286 C",
    finish: "Full-color on Home/Away · mono white on Third",
    roughness: 0.5,
  },
];

export const KITS_2627: KitSpec[] = [
  {
    id: "home",
    shopHandle: "maillot-officiel-cerclee-26-27",
    shopUrl: "https://clubafricain.com/shop/maillot-officiel-cerclee-26-27",
    officialName: "Maillot Officiel 26/27",
    shortLabel: "Officiel (Home)",
    subtitle: "Domicile · Cerclé Brush-Stroke",
    season: "2026–27",
    supplier: "KELME",
    priceTnd: 159,
    kidsPriceTnd: 145,
    releaseMonth: "Aug 2026",
    collarType: "v-insert",
    sleeveConstruction: "set-in",
    patternType: "brush-hoops",
    monochromeSleeveSponsors: false,
    hasStilLowerBack: true,
    mottoText: "Beyond the last breath",
    description:
      "The 2026/27 Kelme home jersey updates Club Africain's iconic red-and-white horizontal hoops with torn, painterly dry-brush edges — never straight lines. Engineered vertical-bar jacquard knit runs across both stripes, framed by solid white mesh side gussets, a red V-neck with a white front chevron insert, and roaring dark-maroon feline graphics arcing across the upper sleeves.",
    correctionSummary:
      "Replaced wrong 24/25 Umbro kit & flat straight stripes with authentic 26/27 Kelme jersey, optically traced brush-stroke hoop edges, lion sleeve artwork, white V-tip collar insert, white side panels, JII + Ooredoo dual chest marks, Boga/Natilait sleeves, Wifak Bank + Stil back.",
    defaultColors: {
      primary: "#C81018",
      secondary: "#F7F6F3",
      sleeveArtDark: "#630409",
      sleeveArtMid: "#9B0A12",
      collarMain: "#C81018",
      collarAccent: "#F7F6F3",
      cuffMain: "#F7F6F3",
      cuffStripe: "#C81018",
      sidePanel: "#F1F0EC",
      sponsorPrimary: "#C81018",
      mottoColor: "#F7F6F3",
    },
    swatches: [
      {
        id: "h-red",
        name: "Club Scarlet",
        role: "Yoke, distressed hoops & collar wings",
        hex: "#C81018",
        pantone: "PMS 186 C",
        finish: "Engineered jacquard polyester",
        ratio: 44,
        roughness: 0.84,
        editableKey: "primary",
        note: "True daylight tone from outdoor launch photography.",
      },
      {
        id: "h-white",
        name: "Optical Knit White",
        role: "Alternating hoops, lower sleeve & V-insert",
        hex: "#F7F6F3",
        pantone: "11-0601 TCX",
        finish: "Engineered jacquard polyester",
        ratio: 38,
        roughness: 0.86,
        editableKey: "secondary",
      },
      {
        id: "h-maroon",
        name: "Oxblood Mane",
        role: "Roaring feline upper-sleeve shadows",
        hex: "#630409",
        pantone: "PMS 188 C",
        finish: "Sublimated tonal print",
        ratio: 8,
        roughness: 0.82,
        editableKey: "sleeveArtDark",
      },
      {
        id: "h-crimson-mid",
        name: "Deep Crimson Mid",
        role: "Feline sleeve mid-tone fur contours",
        hex: "#9B0A12",
        pantone: "PMS 187 C",
        finish: "Sublimated tonal print",
        ratio: 4,
        roughness: 0.82,
        editableKey: "sleeveArtMid",
      },
      {
        id: "h-mesh",
        name: "Mesh Gusset White",
        role: "Perforated underarm-to-hem side panels",
        hex: "#F1F0EC",
        pantone: "11-4800 TCX",
        finish: "Open eyelet mesh knit",
        ratio: 4,
        roughness: 0.9,
        editableKey: "sidePanel",
      },
      {
        id: "h-star",
        name: "Metallic Silver Star",
        role: "Raised 3D star above CA shield",
        hex: "#B4BCBA",
        pantone: "PMS 877 C",
        finish: "Brushed satin TPU badge",
        ratio: 2,
        roughness: 0.32,
      },
    ],
    refs: {
      front: homeFrontRef,
      daylight: homeDaylightRef,
      macros: [
        { img: homeMacroCrestRef, caption: "Crest + raised silver star (DSC09982)" },
        { img: homeMacroHoopRef, caption: "Torn brush-stroke hoop edges (DSC00113)" },
        { img: homeMacroSleeveRef, caption: "Feline sleeve arc + Boga + cuff (DSC00089)" },
        { img: homeMacroCollarRef, caption: "White V-chevron collar insert (DSC00484)" },
        { img: homeMacroStilRef, caption: "Vertical-bar jacquard + Stil (DSC00017)" },
      ],
    },
    callouts: [
      {
        id: "h-c1",
        index: "01",
        label: "White Mitered V-Insert Collar",
        side: "front",
        xPct: 50,
        yPct: 16.5,
        macroViewBox: "205 55 190 120",
        refPhoto: homeMacroCollarRef,
        refCaption: "clubafricain.com/shop · DSC00484.jpg",
        summary:
          "Overlapping ribbed V-neck in scarlet along the sides and back, intersecting a crisp white mitered chevron insert at the front point.",
        vsOldMistake: "Previously simplified into a plain solid white circular ring/torus.",
      },
      {
        id: "h-c2",
        index: "02",
        label: "Crest Patch & Metallic Silver Star",
        side: "front",
        xPct: 62.5,
        yPct: 26,
        macroViewBox: "312 108 130 130",
        refPhoto: homeMacroCrestRef,
        refCaption: "clubafricain.com/shop · DSC09982.jpg",
        summary:
          "Heat-pressed TPU crest with outer white die-cut keyline, red top ribbon with white Arabic script, bold serif red 1920, red-first hoops, and raised metallic silver star sitting up on the red shoulder yoke.",
        vsOldMistake: "Previously used an inverted old crest (white ribbon, red script, sans-serif 1920) with NO star.",
      },
      {
        id: "h-c3",
        index: "03",
        label: "Torn Brush-Stroke Hoop Edges",
        side: "front",
        xPct: 37,
        yPct: 64.5,
        macroViewBox: "155 345 290 140",
        refPhoto: homeMacroHoopRef,
        refCaption: "clubafricain.com/shop · DSC00113.jpg",
        summary:
          "Optically traced directly from the real macro photograph: organic slanted bristle notches, feathered tears, micro-splatters, and irregular wavy baseline.",
        vsOldMistake: "Previously drawn as ruler-flat horizontal rectangles.",
      },
      {
        id: "h-c4",
        index: "04",
        label: "Photo-Fitted Lion Shadow Shoulder & Cuff",
        side: "front",
        xPct: 16,
        yPct: 28,
        macroViewBox: "22 104 166 184",
        refPhoto: homeFlatlayLionRef,
        refCaption: "clubafricain.com/shop · 2-01M8EWG4... (official flat-lay)",
        summary:
          "Three-tone posterized lion-head shadow (scarlet highlight, deep crimson mid, oxblood shadow) traced from the official neutral flat-lay with corner-aware cubic Bezier curves — preserving the almond eye, furrowed brow, whisker pad with 3 rows of follicle dots, jaw shadow, and mane tufts — plus flowing jagged back-mane locks on the rear sleeve.",
        vsOldMistake: "Previously drawn with rough hand-guessed curves instead of tracing the actual shoulder lion silhouette.",
      },
      {
        id: "h-c5",
        index: "05",
        label: "Vertical-Bar Jacquard & Stil Mark",
        side: "back",
        xPct: 50,
        yPct: 84,
        macroViewBox: "195 450 210 145",
        refPhoto: homeMacroStilRef,
        refCaption: "clubafricain.com/shop · DSC00017.jpg",
        summary:
          "Staggered vertical micro-bars woven into the polyester base. The shop edition shows the forest-green Stil mark; the supplied match photo has no lower-back sponsor.",
        vsOldMistake: "Previously omitted both the engineered jacquard weave and rear partner marks.",
      },
    ],
  },
  {
    id: "away",
    shopHandle: "maillot-exterieur-gris-26-27",
    shopUrl: "https://clubafricain.com/shop/maillot-exterieur-gris-26-27",
    officialName: "Maillot Extérieur Gris 26/27",
    shortLabel: "Extérieur Gris (Away)",
    subtitle: "Extérieur · Deux Tons Gris Cerclé",
    season: "2026–27",
    supplier: "KELME",
    priceTnd: 159,
    kidsPriceTnd: 145,
    releaseMonth: "Aug 2026",
    collarType: "v-rib",
    sleeveConstruction: "set-in",
    patternType: "brush-hoops",
    monochromeSleeveSponsors: false,
    hasStilLowerBack: true,
    mottoText: "Beyond the last breath",
    description:
      "Silver-grey and charcoal-slate brush hoops with graphite lion sleeves. The match back transfers the Home photo's name hoop and diagonal-cut numbers while keeping the Away kit's silver shoulders, dark top band and slate side panels.",
    correctionSummary:
      "Completely corrected from the wrong 2025/26 sky-blue Umbro kit to the true 2026/27 Kelme Extérieur Gris (two-tone cool silver-grey & charcoal slate with distressed brush hoops, monochrome lion sleeves, and curved crescent back yoke).",
    defaultColors: {
      primary: "#585C64",
      secondary: "#C6CAD0",
      sleeveArtDark: "#1E2025",
      sleeveArtMid: "#3F434B",
      collarMain: "#C6CAD0",
      collarAccent: "#E5E7EB",
      cuffMain: "#C6CAD0",
      cuffStripe: "#F2F3F5",
      sidePanel: "#4A4E56",
      sponsorPrimary: "#ECEEF1",
      mottoColor: "#FFFFFF",
    },
    swatches: [
      {
        id: "a-silver",
        name: "Cool Silver-Grey",
        role: "Shoulder yoke, collar, cuffs & light hoops",
        hex: "#C6CAD0",
        pantone: "PMS Cool Gray 3 C",
        finish: "Engineered jacquard polyester",
        ratio: 43,
        roughness: 0.84,
        editableKey: "secondary",
        note: "Appears slightly pinkish only under the shop's red studio backdrop.",
      },
      {
        id: "a-charcoal",
        name: "Charcoal Slate",
        role: "Dark distressed brush hoops & lower sleeve",
        hex: "#585C64",
        pantone: "PMS Cool Gray 10 C",
        finish: "Engineered jacquard polyester",
        ratio: 38,
        roughness: 0.85,
        editableKey: "primary",
      },
      {
        id: "a-obsidian",
        name: "Graphite Mane",
        role: "Monochrome feline upper-sleeve ink",
        hex: "#1E2025",
        pantone: "PMS 433 C",
        finish: "Sublimated tonal print",
        ratio: 8,
        roughness: 0.82,
        editableKey: "sleeveArtDark",
      },
      {
        id: "a-ash",
        name: "Mid Slate Fur",
        role: "Feline sleeve mid-tone contours",
        hex: "#3F434B",
        pantone: "PMS Cool Gray 11 C",
        finish: "Sublimated tonal print",
        ratio: 5,
        roughness: 0.82,
        editableKey: "sleeveArtMid",
      },
      {
        id: "a-mesh",
        name: "Perforated Slate Mesh",
        role: "Breathable underarm-to-hem side gussets",
        hex: "#4A4E56",
        pantone: "PMS 431 C",
        finish: "Open eyelet mesh knit",
        ratio: 4,
        roughness: 0.9,
        editableKey: "sidePanel",
      },
      {
        id: "a-crest-red",
        name: "Crest Scarlet Pop",
        role: "Full-color Club Africain shield on left chest",
        hex: "#E40615",
        pantone: "PMS 485 C",
        finish: "Heat-pressed TPU crest",
        ratio: 2,
        roughness: 0.45,
      },
    ],
    refs: {
      front: awayFrontRef,
      back: awayBackRef,
      macros: [
        { img: awayFrontRef, caption: "Two-tone cool grey hoops & JII (5.jpg)" },
        { img: awayBackRef, caption: "Shop back: silver shoulder panel, Wifak Bank and Stil (4.jpg)" },
        { img: homeMacroHoopRef, caption: "Shared Kelme 26/27 brush contour" },
      ],
    },
    callouts: [
      {
        id: "a-c1",
        index: "01",
        label: "Solid Silver-Grey Ribbed V-Neck",
        side: "front",
        xPct: 50,
        yPct: 16,
        macroViewBox: "200 50 200 125",
        refPhoto: awayFrontRef,
        refCaption: "clubafricain.com/shop · 5.jpg",
        summary:
          "Unlike the Home kit's two-tone V-insert, the Away kit uses a continuous light silver-grey ribbed V-collar seated over a light silver shoulder yoke and charcoal top hoop.",
        vsOldMistake: "Previously colored sky blue with a generic white collar.",
      },
      {
        id: "a-c2",
        index: "02",
        label: "White/Silver JII w/ Black Drop-Shadow",
        side: "front",
        xPct: 50,
        yPct: 43,
        macroViewBox: "185 215 230 135",
        refPhoto: awayFrontRef,
        refCaption: "clubafricain.com/shop · 5.jpg",
        summary:
          "The slanted JII chest emblem sits centered on the middle light silver hoop with a crisp light-silver/white face and bold black offset contour shadow, right above the white Ooredoo mark on the charcoal hoop.",
        vsOldMistake: "Previously completely missing the JII primary sponsor.",
      },
      {
        id: "a-c3",
        index: "03",
        label: "Photo-Fitted Monochrome Lion Shadow",
        side: "front",
        xPct: 16,
        yPct: 28,
        macroViewBox: "22 104 166 184",
        refPhoto: awayFlatlayLionRef,
        refCaption: "clubafricain.com/shop · 3-01M8EWGHH... (official flat-lay)",
        summary:
          "Exact 3-tone posterized lion head traced directly from the dead-flat neutral studio photo (histogram valleys at 88 & 145: graphite shadow, slate mid, cool silver highlight), registered to the shoulder seam via a 3-point affine matrix, and paired with the jagged flowing lion mane traced from 4.jpg on the back.",
        vsOldMistake: "Previously drawn with invented feline arcs instead of the actual 3-plate lion shadow.",
      },
      {
        id: "a-c4",
        index: "04",
        label: "Silver shoulder panel and name hoop",
        side: "back",
        xPct: 50,
        yPct: 24,
        macroViewBox: "165 65 270 185",
        refPhoto: awayBackRef,
        refCaption: "clubafricain.com/shop (4.jpg, shop edition)",
        summary:
          "The silver shoulder panel ends above the first slate stripe. Match backs put the player name on the first light hoop; switch to Shop back to compare the sponsor placement in this reference photo.",
        vsOldMistake: "The old contrast crescent cut through the stripes and did not match the reference.",
      },
    ],
  },
  {
    id: "third",
    shopHandle: "maillot-third-26-27",
    shopUrl: "https://clubafricain.com/shop/maillot-third-26-27",
    officialName: "Maillot Third Noir 26/27",
    shortLabel: "Third Noir (Third)",
    subtitle: "Third · Graphisme Tonal & Col Polo",
    season: "2026–27",
    supplier: "KELME",
    priceTnd: 159,
    kidsPriceTnd: 145,
    releaseMonth: "Oct 2026",
    collarType: "polo-tipped",
    sleeveConstruction: "raglan",
    patternType: "tonal-graphic",
    monochromeSleeveSponsors: true,
    hasStilLowerBack: true,
    mottoText: "Beyond the last breath",
    description:
      "Stealth obsidian black with a layered, interlocking scroll print: broad open loops, paired hooked bands, angular inner cuts and fine vertical jacquard marks. The master ornament is fitted from the visible 26/27 shirt photograph and repeated with small staggered distortions across the panels. The motif is printed on the front panel and raglan sleeves only — the entire back stays clean jacquard black. Finished with a white-tipped red fold-over collar, black V-insert and red cuffs.",
    correctionSummary:
      "The texture now follows curved contours extracted from the linked garment photograph. Corner-aware cubic Bezier fits preserve nested loops and sharp cut-outs; a staggered lattice carries the fitted ornament across torso and sleeves rather than scattering unrelated ribbons.",
    defaultColors: {
      primary: "#0B0D0F",
      secondary: "#262A2E",
      sleeveArtDark: "#191C1F",
      sleeveArtMid: "#2D3136",
      collarMain: "#D81520",
      collarAccent: "#F7F7F5",
      cuffMain: "#D81520",
      cuffStripe: "#101214",
      sidePanel: "#0C0E10",
      sponsorPrimary: "#F8F8F7",
      mottoColor: "#E01622",
    },
    swatches: [
      {
        id: "t-black",
        name: "Carbon Obsidian",
        role: "Base fabric & motif-free back panel",
        hex: "#0B0D0F",
        pantone: "PMS Black 6 C",
        finish: "Matte engineered jacquard knit",
        ratio: 62,
        roughness: 0.88,
        editableKey: "primary",
      },
      {
        id: "t-graphic",
        name: "Graphic Charcoal",
        role: "Photo-fitted interlocking scroll and hooked bands",
        hex: "#262A2E",
        pantone: "PMS 432 C",
        finish: "Satin-matte sublimated tonal ink",
        ratio: 19,
        roughness: 0.72,
        editableKey: "secondary",
      },
      {
        id: "t-jacq",
        name: "Anthracite Shadow",
        role: "Secondary shadow contour and jacquard relief",
        hex: "#191C1F",
        pantone: "PMS 433 C",
        finish: "Deep tonal jacquard weave",
        ratio: 7,
        roughness: 0.82,
        editableKey: "sleeveArtDark",
      },
      {
        id: "t-red",
        name: "Polo Crimson",
        role: "Fold-over collar, cuffs & captain trim",
        hex: "#D81520",
        pantone: "PMS 186 C",
        finish: "Heavy flat-knit ribbed collar/cuff",
        ratio: 7,
        roughness: 0.86,
        editableKey: "collarMain",
      },
      {
        id: "t-white",
        name: "Tipping & Print White",
        role: "Collar outer edge, JII, Ooredoo & mono badges",
        hex: "#F7F7F5",
        pantone: "PMS White",
        finish: "Ribbed knit tipping / matte flex print",
        ratio: 4,
        roughness: 0.55,
        editableKey: "collarAccent",
      },
      {
        id: "t-motto",
        name: "Motto Signal Red",
        role: "'Beyond the last breath' back-neck print",
        hex: "#E01622",
        pantone: "PMS 185 C",
        finish: "Heat-transfer matte ink",
        ratio: 1,
        roughness: 0.5,
        editableKey: "mottoColor",
      },
    ],
    refs: {
      front: thirdFrontRef,
      back: thirdBackRef,
      macros: [
        { img: thirdFootyDetailRef, caption: "Interlocking scroll detail (Footy Headlines 26/27 photo)" },
        { img: thirdMacroCollarRef, caption: "Red polo collar, white tipping & motto (7.jpg)" },
        { img: thirdBackRef, caption: "Raglan back, solid black & white Wifak Bank (3.jpg)" },
      ],
    },
    callouts: [
      {
        id: "t-c1",
        index: "01",
        label: "White-Tipped Red Fold-Over Polo Collar",
        side: "front",
        xPct: 50,
        yPct: 14,
        macroViewBox: "185 38 230 135",
        refPhoto: thirdMacroCollarRef,
        refCaption: "clubafricain.com/shop · 7.jpg",
        summary:
          "Structured crimson fold-over polo collar bordered by a crisp white outer tipping stripe, opening cleanly over a buttonless black ribbed V-neck inset.",
        vsOldMistake: "Previously simplified to a plain red round ring tube.",
      },
      {
        id: "t-c2",
        index: "02",
        label: "Interlocking Scroll & Cut-Out Geometry",
        side: "front",
        xPct: 37,
        yPct: 67,
        macroViewBox: "155 340 270 175",
        refPhoto: thirdFootyDetailRef,
        refCaption: "Footy Headlines · 26/27 Third visible detail",
        summary:
          "A photographed 313 x 488 px knot is traced as two nested contour layers. Cubic curves follow its paired hooks, looping outside band and angular cut-outs; subtly warped, staggered repeats cover the garment.",
        vsOldMistake: "Previously a random field of small unrelated flourishes instead of one coherent knot system.",
      },
      {
        id: "t-c3",
        index: "03",
        label: "Monochrome White Sleeve Badges",
        side: "front",
        xPct: 84,
        yPct: 29,
        macroViewBox: "420 110 165 175",
        refPhoto: thirdFrontRef,
        refCaption: "clubafricain.com/shop · 1.jpg",
        summary:
          "Both Boga (left sleeve) and Natilait (right sleeve) switch to pure monochrome white on the Third jersey to preserve the stealth black-red-white hierarchy, above solid crimson ribbed cuffs.",
        vsOldMistake: "Previously omitted sleeve badges entirely.",
      },
      {
        id: "t-c4",
        index: "04",
        label: "Red Back-Neck Motto & Raglan Panel",
        side: "back",
        xPct: 50,
        yPct: 17,
        macroViewBox: "175 50 250 155",
        refPhoto: thirdBackRef,
        refCaption: "clubafricain.com/shop · 3.jpg",
        summary:
          "Curved raglan flatlock seams frame a completely motif-free back panel — clean engineered jacquard black from collar to hem. 'Beyond the last breath' is stamped in bright red right beneath the white-tipped polo collar.",
        vsOldMistake: "Previously printed full stripes/graphics blindly across the back with wrong raglan shape.",
      },
    ],
  },
];

export const INSPECTION_MATS = [
  { id: "d65", label: "D65 Grey", bg: "#E5E5E0", dark: false, note: "Standard neutral textile proofing mat" },
  { id: "paper", label: "Paper", bg: "#F7F6F2", dark: false, note: "Warm archival white" },
  { id: "slate", label: "Slate", bg: "#32353B", dark: true, note: "Balanced mid-tone contrast" },
  { id: "obsidian", label: "Obsidian", bg: "#101114", dark: true, note: "Dark studio backdrop" },
  { id: "crimson", label: "Shop Red", bg: "#6F0810", dark: true, note: "Matches clubafricain.com/shop backdrop" },
] as const;

export type MatId = (typeof INSPECTION_MATS)[number]["id"];
