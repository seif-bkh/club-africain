"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/clubafricain/assets/refs/home-front.jpg
var require_home_front = __commonJS({
  "src/clubafricain/assets/refs/home-front.jpg"() {
    "use strict";
  }
});

// src/clubafricain/assets/refs/home-daylight.jpg
var require_home_daylight = __commonJS({
  "src/clubafricain/assets/refs/home-daylight.jpg"() {
    "use strict";
  }
});

// src/clubafricain/assets/refs/home-macro-hoop.jpg
var require_home_macro_hoop = __commonJS({
  "src/clubafricain/assets/refs/home-macro-hoop.jpg"() {
    "use strict";
  }
});

// src/clubafricain/assets/refs/home-macro-crest.jpg
var require_home_macro_crest = __commonJS({
  "src/clubafricain/assets/refs/home-macro-crest.jpg"() {
    "use strict";
  }
});

// src/clubafricain/assets/refs/home-macro-sleeve.jpg
var require_home_macro_sleeve = __commonJS({
  "src/clubafricain/assets/refs/home-macro-sleeve.jpg"() {
    "use strict";
  }
});

// src/clubafricain/assets/refs/home-macro-collar.jpg
var require_home_macro_collar = __commonJS({
  "src/clubafricain/assets/refs/home-macro-collar.jpg"() {
    "use strict";
  }
});

// src/clubafricain/assets/refs/home-macro-stil.jpg
var require_home_macro_stil = __commonJS({
  "src/clubafricain/assets/refs/home-macro-stil.jpg"() {
    "use strict";
  }
});

// src/clubafricain/assets/refs/away-front.jpg
var require_away_front = __commonJS({
  "src/clubafricain/assets/refs/away-front.jpg"() {
    "use strict";
  }
});

// src/clubafricain/assets/refs/away-back.jpg
var require_away_back = __commonJS({
  "src/clubafricain/assets/refs/away-back.jpg"() {
    "use strict";
  }
});

// src/clubafricain/assets/refs/away-flatlay-lion.jpg
var require_away_flatlay_lion = __commonJS({
  "src/clubafricain/assets/refs/away-flatlay-lion.jpg"() {
    "use strict";
  }
});

// src/clubafricain/assets/refs/home-flatlay-lion.jpg
var require_home_flatlay_lion = __commonJS({
  "src/clubafricain/assets/refs/home-flatlay-lion.jpg"() {
    "use strict";
  }
});

// src/clubafricain/assets/refs/third-front.jpg
var require_third_front = __commonJS({
  "src/clubafricain/assets/refs/third-front.jpg"() {
    "use strict";
  }
});

// src/clubafricain/assets/refs/third-back.jpg
var require_third_back = __commonJS({
  "src/clubafricain/assets/refs/third-back.jpg"() {
    "use strict";
  }
});

// src/clubafricain/assets/refs/third-footy-detail.jpg
var require_third_footy_detail = __commonJS({
  "src/clubafricain/assets/refs/third-footy-detail.jpg"() {
    "use strict";
  }
});

// src/clubafricain/assets/refs/third-macro-collar.jpg
var require_third_macro_collar = __commonJS({
  "src/clubafricain/assets/refs/third-macro-collar.jpg"() {
    "use strict";
  }
});

// tools/render-flatlay.tsx
var import_node_fs = require("node:fs");
var import_react6 = require("react");
var import_server = require("react-dom/server");

// src/clubafricain/components/JerseyFlatLay.tsx
var import_react4 = require("react");

// src/clubafricain/lib/kits.ts
var import_home_front = __toESM(require_home_front(), 1);
var import_home_daylight = __toESM(require_home_daylight(), 1);
var import_home_macro_hoop = __toESM(require_home_macro_hoop(), 1);
var import_home_macro_crest = __toESM(require_home_macro_crest(), 1);
var import_home_macro_sleeve = __toESM(require_home_macro_sleeve(), 1);
var import_home_macro_collar = __toESM(require_home_macro_collar(), 1);
var import_home_macro_stil = __toESM(require_home_macro_stil(), 1);
var import_away_front = __toESM(require_away_front(), 1);
var import_away_back = __toESM(require_away_back(), 1);
var import_away_flatlay_lion = __toESM(require_away_flatlay_lion(), 1);
var import_home_flatlay_lion = __toESM(require_home_flatlay_lion(), 1);
var import_third_front = __toESM(require_third_front(), 1);
var import_third_back = __toESM(require_third_back(), 1);
var import_third_footy_detail = __toESM(require_third_footy_detail(), 1);
var import_third_macro_collar = __toESM(require_third_macro_collar(), 1);
var RAGLAN_L_D = "M234 76 C206 90 174 103 146 116 C113 140 78 184 44 238 L119 294 C138 272 152 256 166 247 C184 185 207 128 234 76 Z";
var RAGLAN_R_D = "M366 76 C394 90 426 103 454 116 C487 140 522 184 556 238 L481 294 C462 272 448 256 434 247 C416 185 393 128 366 76 Z";
var SLEEVE_L_D = "M148 115 C115 138 78 184 44 238 L119 294 C138 272 152 256 166 247 C161 200 155 157 148 115 Z";
var SLEEVE_R_D = "M452 115 C485 138 522 184 556 238 L481 294 C462 272 448 256 434 247 C439 200 445 157 452 115 Z";
var FULL_SILHOUETTE_D = "M232 75 C210 87 176 101 146 116 C113 140 78 184 44 238 L119 294 C138 272 152 256 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 592 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C448 256 462 272 481 294 L556 238 C522 184 487 140 454 116 C424 101 390 87 368 75 Q300 94 232 75 Z";
var KITS_2627 = [
  {
    id: "home",
    shopHandle: "maillot-officiel-cerclee-26-27",
    shopUrl: "https://clubafricain.com/shop/maillot-officiel-cerclee-26-27",
    officialName: "Maillot Officiel 26/27",
    shortLabel: "Officiel (Home)",
    subtitle: "Domicile \xB7 Cercl\xE9 Brush-Stroke",
    season: "2026\u201327",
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
    description: "The 2026/27 Kelme home jersey updates Club Africain's iconic red-and-white horizontal hoops with torn, painterly dry-brush edges \u2014 never straight lines. Engineered vertical-bar jacquard knit runs across both stripes, framed by solid white mesh side gussets, a red V-neck with a white front chevron insert, and roaring dark-maroon feline graphics arcing across the upper sleeves.",
    correctionSummary: "Replaced wrong 24/25 Umbro kit & flat straight stripes with authentic 26/27 Kelme jersey, optically traced brush-stroke hoop edges, lion sleeve artwork, white V-tip collar insert, white side panels, JII + Ooredoo dual chest marks, Boga/Natilait sleeves, Wifak Bank + Stil back.",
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
      mottoColor: "#F7F6F3"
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
        note: "True daylight tone from outdoor launch photography."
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
        editableKey: "secondary"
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
        editableKey: "sleeveArtDark"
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
        editableKey: "sleeveArtMid"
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
        editableKey: "sidePanel"
      },
      {
        id: "h-star",
        name: "Metallic Silver Star",
        role: "Raised 3D star above CA shield",
        hex: "#B4BCBA",
        pantone: "PMS 877 C",
        finish: "Brushed satin TPU badge",
        ratio: 2,
        roughness: 0.32
      }
    ],
    refs: {
      front: import_home_front.default,
      daylight: import_home_daylight.default,
      macros: [
        { img: import_home_macro_crest.default, caption: "Crest + raised silver star (DSC09982)" },
        { img: import_home_macro_hoop.default, caption: "Torn brush-stroke hoop edges (DSC00113)" },
        { img: import_home_macro_sleeve.default, caption: "Feline sleeve arc + Boga + cuff (DSC00089)" },
        { img: import_home_macro_collar.default, caption: "White V-chevron collar insert (DSC00484)" },
        { img: import_home_macro_stil.default, caption: "Vertical-bar jacquard + Stil (DSC00017)" }
      ]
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
        refPhoto: import_home_macro_collar.default,
        refCaption: "clubafricain.com/shop \xB7 DSC00484.jpg",
        summary: "Overlapping ribbed V-neck in scarlet along the sides and back, intersecting a crisp white mitered chevron insert at the front point.",
        vsOldMistake: "Previously simplified into a plain solid white circular ring/torus."
      },
      {
        id: "h-c2",
        index: "02",
        label: "Crest Patch & Metallic Silver Star",
        side: "front",
        xPct: 62.5,
        yPct: 26,
        macroViewBox: "312 108 130 130",
        refPhoto: import_home_macro_crest.default,
        refCaption: "clubafricain.com/shop \xB7 DSC09982.jpg",
        summary: "Heat-pressed TPU crest with outer white die-cut keyline, red top ribbon with white Arabic script, bold serif red 1920, red-first hoops, and raised metallic silver star sitting up on the red shoulder yoke.",
        vsOldMistake: "Previously used an inverted old crest (white ribbon, red script, sans-serif 1920) with NO star."
      },
      {
        id: "h-c3",
        index: "03",
        label: "Torn Brush-Stroke Hoop Edges",
        side: "front",
        xPct: 37,
        yPct: 64.5,
        macroViewBox: "155 345 290 140",
        refPhoto: import_home_macro_hoop.default,
        refCaption: "clubafricain.com/shop \xB7 DSC00113.jpg",
        summary: "Optically traced directly from the real macro photograph: organic slanted bristle notches, feathered tears, micro-splatters, and irregular wavy baseline.",
        vsOldMistake: "Previously drawn as ruler-flat horizontal rectangles."
      },
      {
        id: "h-c4",
        index: "04",
        label: "Photo-Fitted Lion Shadow Shoulder & Cuff",
        side: "front",
        xPct: 16,
        yPct: 28,
        macroViewBox: "22 104 166 184",
        refPhoto: import_home_flatlay_lion.default,
        refCaption: "clubafricain.com/shop \xB7 2-01M8EWG4... (official flat-lay)",
        summary: "Three-tone posterized lion-head shadow (scarlet highlight, deep crimson mid, oxblood shadow) traced from the official neutral flat-lay with corner-aware cubic Bezier curves \u2014 preserving the almond eye, furrowed brow, whisker pad with 3 rows of follicle dots, jaw shadow, and mane tufts \u2014 plus flowing jagged back-mane locks on the rear sleeve.",
        vsOldMistake: "Previously drawn with rough hand-guessed curves instead of tracing the actual shoulder lion silhouette."
      },
      {
        id: "h-c5",
        index: "05",
        label: "Vertical-Bar Jacquard & Stil Mark",
        side: "back",
        xPct: 50,
        yPct: 84,
        macroViewBox: "195 450 210 145",
        refPhoto: import_home_macro_stil.default,
        refCaption: "clubafricain.com/shop \xB7 DSC00017.jpg",
        summary: "Staggered vertical micro-bars woven into the polyester base. The shop edition shows the forest-green Stil mark; the supplied match photo has no lower-back sponsor.",
        vsOldMistake: "Previously omitted both the engineered jacquard weave and rear partner marks."
      }
    ]
  },
  {
    id: "away",
    shopHandle: "maillot-exterieur-gris-26-27",
    shopUrl: "https://clubafricain.com/shop/maillot-exterieur-gris-26-27",
    officialName: "Maillot Ext\xE9rieur Gris 26/27",
    shortLabel: "Ext\xE9rieur Gris (Away)",
    subtitle: "Ext\xE9rieur \xB7 Deux Tons Gris Cercl\xE9",
    season: "2026\u201327",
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
    description: "Silver-grey and charcoal-slate brush hoops with graphite lion sleeves. The match back transfers the Home photo's name hoop and diagonal-cut numbers while keeping the Away kit's silver shoulders, dark top band and slate side panels.",
    correctionSummary: "Completely corrected from the wrong 2025/26 sky-blue Umbro kit to the true 2026/27 Kelme Ext\xE9rieur Gris (two-tone cool silver-grey & charcoal slate with distressed brush hoops, monochrome lion sleeves, and curved crescent back yoke).",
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
      mottoColor: "#FFFFFF"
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
        note: "Appears slightly pinkish only under the shop's red studio backdrop."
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
        editableKey: "primary"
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
        editableKey: "sleeveArtDark"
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
        editableKey: "sleeveArtMid"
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
        editableKey: "sidePanel"
      },
      {
        id: "a-crest-red",
        name: "Crest Scarlet Pop",
        role: "Full-color Club Africain shield on left chest",
        hex: "#E40615",
        pantone: "PMS 485 C",
        finish: "Heat-pressed TPU crest",
        ratio: 2,
        roughness: 0.45
      }
    ],
    refs: {
      front: import_away_front.default,
      back: import_away_back.default,
      macros: [
        { img: import_away_front.default, caption: "Two-tone cool grey hoops & JII (5.jpg)" },
        { img: import_away_back.default, caption: "Shop back: silver shoulder panel, Wifak Bank and Stil (4.jpg)" },
        { img: import_home_macro_hoop.default, caption: "Shared Kelme 26/27 brush contour" }
      ]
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
        refPhoto: import_away_front.default,
        refCaption: "clubafricain.com/shop \xB7 5.jpg",
        summary: "Unlike the Home kit's two-tone V-insert, the Away kit uses a continuous light silver-grey ribbed V-collar seated over a light silver shoulder yoke and charcoal top hoop.",
        vsOldMistake: "Previously colored sky blue with a generic white collar."
      },
      {
        id: "a-c2",
        index: "02",
        label: "White/Silver JII w/ Black Drop-Shadow",
        side: "front",
        xPct: 50,
        yPct: 43,
        macroViewBox: "185 215 230 135",
        refPhoto: import_away_front.default,
        refCaption: "clubafricain.com/shop \xB7 5.jpg",
        summary: "The slanted JII chest emblem sits centered on the middle light silver hoop with a crisp light-silver/white face and bold black offset contour shadow, right above the white Ooredoo mark on the charcoal hoop.",
        vsOldMistake: "Previously completely missing the JII primary sponsor."
      },
      {
        id: "a-c3",
        index: "03",
        label: "Photo-Fitted Monochrome Lion Shadow",
        side: "front",
        xPct: 16,
        yPct: 28,
        macroViewBox: "22 104 166 184",
        refPhoto: import_away_flatlay_lion.default,
        refCaption: "clubafricain.com/shop \xB7 3-01M8EWGHH... (official flat-lay)",
        summary: "Exact 3-tone posterized lion head traced directly from the dead-flat neutral studio photo (histogram valleys at 88 & 145: graphite shadow, slate mid, cool silver highlight), registered to the shoulder seam via a 3-point affine matrix, and paired with the jagged flowing lion mane traced from 4.jpg on the back.",
        vsOldMistake: "Previously drawn with invented feline arcs instead of the actual 3-plate lion shadow."
      },
      {
        id: "a-c4",
        index: "04",
        label: "Silver shoulder panel and name hoop",
        side: "back",
        xPct: 50,
        yPct: 24,
        macroViewBox: "165 65 270 185",
        refPhoto: import_away_back.default,
        refCaption: "clubafricain.com/shop (4.jpg, shop edition)",
        summary: "The silver shoulder panel ends above the first slate stripe. Match backs put the player name on the first light hoop; switch to Shop back to compare the sponsor placement in this reference photo.",
        vsOldMistake: "The old contrast crescent cut through the stripes and did not match the reference."
      }
    ]
  },
  {
    id: "third",
    shopHandle: "maillot-third-26-27",
    shopUrl: "https://clubafricain.com/shop/maillot-third-26-27",
    officialName: "Maillot Third Noir 26/27",
    shortLabel: "Third Noir (Third)",
    subtitle: "Third \xB7 Graphisme Tonal & Col Polo",
    season: "2026\u201327",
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
    description: "Stealth obsidian black with a layered, interlocking scroll print: broad open loops, paired hooked bands, angular inner cuts and fine vertical jacquard marks. The master ornament is fitted from the visible 26/27 shirt photograph and repeated with small staggered distortions across the panels. The motif is printed on the front panel and raglan sleeves only \u2014 the entire back stays clean jacquard black. Finished with a white-tipped red fold-over collar, black V-insert and red cuffs.",
    correctionSummary: "The texture now follows curved contours extracted from the linked garment photograph. Corner-aware cubic Bezier fits preserve nested loops and sharp cut-outs; a staggered lattice carries the fitted ornament across torso and sleeves rather than scattering unrelated ribbons.",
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
      mottoColor: "#E01622"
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
        editableKey: "primary"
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
        editableKey: "secondary"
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
        editableKey: "sleeveArtDark"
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
        editableKey: "collarMain"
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
        editableKey: "collarAccent"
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
        editableKey: "mottoColor"
      }
    ],
    refs: {
      front: import_third_front.default,
      back: import_third_back.default,
      macros: [
        { img: import_third_footy_detail.default, caption: "Interlocking scroll detail (Footy Headlines 26/27 photo)" },
        { img: import_third_macro_collar.default, caption: "Red polo collar, white tipping & motto (7.jpg)" },
        { img: import_third_back.default, caption: "Raglan back, solid black & white Wifak Bank (3.jpg)" }
      ]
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
        refPhoto: import_third_macro_collar.default,
        refCaption: "clubafricain.com/shop \xB7 7.jpg",
        summary: "Structured crimson fold-over polo collar bordered by a crisp white outer tipping stripe, opening cleanly over a buttonless black ribbed V-neck inset.",
        vsOldMistake: "Previously simplified to a plain red round ring tube."
      },
      {
        id: "t-c2",
        index: "02",
        label: "Interlocking Scroll & Cut-Out Geometry",
        side: "front",
        xPct: 37,
        yPct: 67,
        macroViewBox: "155 340 270 175",
        refPhoto: import_third_footy_detail.default,
        refCaption: "Footy Headlines \xB7 26/27 Third visible detail",
        summary: "A photographed 313 x 488 px knot is traced as two nested contour layers. Cubic curves follow its paired hooks, looping outside band and angular cut-outs; subtly warped, staggered repeats cover the garment.",
        vsOldMistake: "Previously a random field of small unrelated flourishes instead of one coherent knot system."
      },
      {
        id: "t-c3",
        index: "03",
        label: "Monochrome White Sleeve Badges",
        side: "front",
        xPct: 84,
        yPct: 29,
        macroViewBox: "420 110 165 175",
        refPhoto: import_third_front.default,
        refCaption: "clubafricain.com/shop \xB7 1.jpg",
        summary: "Both Boga (left sleeve) and Natilait (right sleeve) switch to pure monochrome white on the Third jersey to preserve the stealth black-red-white hierarchy, above solid crimson ribbed cuffs.",
        vsOldMistake: "Previously omitted sleeve badges entirely."
      },
      {
        id: "t-c4",
        index: "04",
        label: "Red Back-Neck Motto & Raglan Panel",
        side: "back",
        xPct: 50,
        yPct: 17,
        macroViewBox: "175 50 250 155",
        refPhoto: import_third_back.default,
        refCaption: "clubafricain.com/shop \xB7 3.jpg",
        summary: "Curved raglan flatlock seams frame a completely motif-free back panel \u2014 clean engineered jacquard black from collar to hem. 'Beyond the last breath' is stamped in bright red right beneath the white-tipped polo collar.",
        vsOldMistake: "Previously printed full stripes/graphics blindly across the back with wrong raglan shape."
      }
    ]
  }
];

// src/clubafricain/data/brushContours.ts
var BRUSH_BAND_A = { "top": [0.0255, 0.0167, 79e-4, 79e-4, 0.0167, 0.0167, 79e-4, 0.0255, 0.0343, 0.0255, 0.0167, 0.0167, 0.0167, 0.0343, 0.0255, 0.0167, 0.0167, -9e-4, 79e-4, 79e-4, 0.0167, 0.0255, -9e-4, -9e-4, -9e-4, -97e-4, -0.0185, -0.0272, -0.0185, -0.0185, -0.0185, 79e-4, 0.0343, 0.0431, 0.0431, 0.0519, 0.0607, 0.0343, 0.0343, 0.0431, 0.0431, 0.0431, 0.0519, 0.0519, 0.0343, 0.0343, 0.0343, 0.0343, 0.0343, 0.0167, 79e-4, -9e-4, -97e-4, -97e-4, -97e-4, 0.0167, -0.0185, -0.036, -0.0185, -97e-4, -97e-4, -97e-4, -97e-4, 79e-4, 79e-4, -9e-4, 79e-4, 79e-4, 79e-4, 0.0167, 0.0167, 0.0167, 0.0167, 0.0167, 0.0167, 0.0167, 0.0255, 0.0343, 0.0343, 0.0255, 0.0255, 0.0167, 79e-4, 0.0343, 0.0255, 79e-4, 0.0255, 0.0255, 0.0167, 79e-4, -9e-4, -97e-4, -9e-4, -9e-4, -0.0272, -0.0448, -0.0272, -0.0185, -97e-4, -97e-4, -97e-4, -97e-4, -0.0185, -0.0272, -0.0272, -0.0272, -97e-4, -97e-4, -9e-4, 79e-4, 79e-4, -0.0185, -0.0185, -0.0272, -0.0272, -0.0448, -0.0448, -0.0536, -0.0536, -0.0536, -0.0536, -0.0448, -0.036, -0.0272, -0.0272, -0.0272, -97e-4, -97e-4, -0.0272, -0.0272, -0.0272, -0.0185, -97e-4, -97e-4, -97e-4, -97e-4, -97e-4, -0.0185, -0.0185, -0.0272, -0.036, -0.036, -0.0272, -0.0272, -0.0272, -0.0185, -0.036, 79e-4, 79e-4, -0.036, -0.036, -0.0272, -0.0272, -0.0448, -0.0272, -0.0272, 79e-4, 0.0431, 0.0431, 0.0343], "bot": [0.0364, -76e-4, 0.0627, 0.0188, 0.01, 0.0627, 0.0452, 0.0452, 0.0364, 0.0364, 0.0276, 0.0188, 0.0276, 0.01, 0.0364, 12e-4, 0.01, 12e-4, 0.01, 0.01, 12e-4, 0.0188, 0.0276, 0.0188, 0.0364, 0.054, 0.0627, 0.0715, 0.0188, 0.0627, 0.0364, 0.0276, 0.0188, 0.0452, 0.0188, 0.0188, 0.0188, 0.01, 12e-4, 0.0188, 12e-4, -0.0164, -0.034, -0.0252, -0.0164, -76e-4, 12e-4, 12e-4, -0.0164, -0.0252, -0.0427, -0.034, -0.0691, -0.034, -0.0427, -0.0252, -0.0164, -76e-4, -0.0164, -0.034, -0.0427, -76e-4, -0.0164, -0.0252, -76e-4, -76e-4, -0.034, -0.0164, -0.0164, -0.0427, -0.0427, -0.0427, -0.0252, -0.0252, -0.0252, -0.0252, -0.0252, -0.034, -0.0427, -0.0252, -0.0427, -76e-4, -0.0164, -76e-4, -76e-4, -0.034, -0.0252, -0.034, -0.0252, -0.0427, -76e-4, -76e-4, -76e-4, -0.0252, -0.034, 0.0188, -0.0691, -0.0252, -0.034, -76e-4, -0.0955, 0.0276, 0.0276, 0.0276, -0.0515, -76e-4, -0.0164, -76e-4, -76e-4, -0.0164, -0.0164, -76e-4, 0.01, 12e-4, 12e-4, 12e-4, 12e-4, -76e-4, 12e-4, 12e-4, 12e-4, 12e-4, 0.01, 0.01, 0.01, 0.0188, 0.0188, 0.0188, 0.01, 12e-4, 12e-4, 0.01, 0.01, 0.0188, 0.0276, 0.01, 0.01, 0.0364, 0.0364, 0.0364, 0.0276, 0.0188, 0.0276, 0.0276, 0.0276, 0.0188, 0.0188, 0.0188, 0.0188, 0.01, 0.01, -76e-4, -76e-4, -76e-4, -76e-4, -76e-4, -76e-4, -0.0164, 0.01, 0.01], "flecksTop": [[0.983, -0.036]], "flecksBot": [[0.033, 0.045], [0.167, 0.063]], "notchesBot": [[0.383, -0.06, 0.026], [0.392, -0.069, 0.026], [0.517, -0.087, 0.053], [0.592, -0.043, 0.026], [0.6, -0.069, 0.053], [0.625, -0.095, 0.044], [0.633, -0.095, 0.018], [0.642, -0.025, 0.018], [0.65, -0.052, 0.035], [0.658, -0.052, 0.026]] };
var BRUSH_BAND_B = { "top": [69e-4, -15e-4, -15e-4, 69e-4, 69e-4, 69e-4, 0.0236, 0.032, 0.0236, 0.0152, 0.0152, 0.0152, 0.032, 0.0236, 0.0152, 0.0152, -15e-4, 69e-4, 69e-4, 0.0152, 0.0236, 69e-4, -15e-4, -15e-4, -15e-4, -0.0183, -0.0183, -0.0183, 69e-4, -0.0183, -99e-4, 0.0236, 0.0487, 0.0404, 0.0487, 0.0571, 0.0655, 0.032, 0.0404, 0.0404, 0.0404, 0.0487, 0.0487, 0.0487, 0.032, 0.032, 0.032, 0.032, 0.0236, 0.0152, 69e-4, -15e-4, -99e-4, -99e-4, -99e-4, 69e-4, -0.0183, -0.0266, -0.0183, -99e-4, -99e-4, -99e-4, -99e-4, 69e-4, 69e-4, 69e-4, 69e-4, 69e-4, 0.0152, 0.0152, 0.0152, 0.0152, 0.0152, 0.0152, 0.0152, 0.0236, 0.0236, 0.032, 0.032, 0.032, 0.032, 0.0236, 0.0152, 69e-4, 0.032, 0.0152, 0.032, 0.032, 0.0236, 0.0152, 69e-4, -15e-4, 69e-4, 69e-4, 69e-4, -0.035, -0.0266, -99e-4, -15e-4, -15e-4, 69e-4, -15e-4, -15e-4, -99e-4, -99e-4, -0.0183, -99e-4, -15e-4, 69e-4, 69e-4, 0.0152, -15e-4, -0.0183, -0.0183, -0.0183, -0.035, -0.0434, -0.0434, -0.0434, -0.0518, -0.0518, -0.0434, -0.035, -0.035, -0.035, -0.0266, -0.0266, -99e-4, -99e-4, -0.0266, -0.0266, -0.0266, -0.0183, -99e-4, -99e-4, -0.0183, -0.0183, -0.0183, -0.0183, -0.0266, -0.0266, -0.035, -0.035, -0.035, -0.0266, -0.0266, -0.0183, -0.035, 69e-4, 69e-4, -0.035, -0.035, -0.0266, -0.0266, -0.0434, -0.0266, -0.0266, -0.0266, -0.0183, -0.035], "bot": [-0.0133, 0.0536, 0.0118, 34e-4, 34e-4, 0.0453, 0.0369, 0.0285, 0.0285, 0.0285, 0.0118, 0.0202, 34e-4, 0.0285, -5e-3, 34e-4, -5e-3, 34e-4, 34e-4, -5e-3, -0.0217, 0.0202, 0.0118, 0.0285, 0.0453, 0.0536, 0.062, 0.0118, 0.0202, 0.0285, 0.0285, 0.0118, 0.0369, 0.0453, 0.0118, 0.0118, 0.0118, 34e-4, -5e-3, 0.0118, 34e-4, -0.0217, -0.0301, -0.0217, -0.0133, -0.0133, 34e-4, 34e-4, -0.0133, -0.0217, -0.0301, -0.0217, -0.0552, -0.0301, -0.0301, -5e-3, 34e-4, 34e-4, -5e-3, -0.0217, -0.0301, 34e-4, -5e-3, -0.0133, 34e-4, -5e-3, -0.0217, -5e-3, -5e-3, -0.0301, -0.0301, -0.0301, -0.0217, -0.0133, -0.0133, -0.0133, -0.0217, -0.0217, -0.0301, -0.0217, -0.0301, -5e-3, -5e-3, 34e-4, 34e-4, -0.0301, -0.0217, -0.0133, -0.0133, -0.0217, -0.0133, 34e-4, 34e-4, -5e-3, -0.0217, 0.0202, -0.0552, 0.0118, -0.0133, -0.0385, -0.0636, 0.0285, 0.0369, 0.0369, -0.0385, 34e-4, -0.0552, -5e-3, 34e-4, -5e-3, -0.0133, -0.0133, -5e-3, 0.0118, 34e-4, 34e-4, -5e-3, -5e-3, -5e-3, 34e-4, 34e-4, 34e-4, 34e-4, 34e-4, 0.0118, 0.0118, 0.0118, 0.0202, 0.0202, 0.0118, 34e-4, 34e-4, 34e-4, 34e-4, 34e-4, 0.0202, 0.0118, 34e-4, 0.0369, 0.0369, 0.0285, 0.0202, 0.0202, 0.0118, 0.0118, 0.0118, 0.0118, 0.0118, 0.0118, 0.0118, 34e-4, 34e-4, -5e-3, -0.0217, -0.0217, -0.0133, -0.0133, -0.0133, -0.0217, -0.0217], "flecksTop": [], "flecksBot": [[0.025, 0.045], [0.083, 0.029], [0.158, 0.045], [0.175, 0.045]], "notchesBot": [[0.383, -0.047, 0.025], [0.392, -0.064, 0.033], [0.517, -0.089, 0.075], [0.6, -0.055, 0.042], [0.608, -0.013, 0.017], [0.625, -0.064, 0.033], [0.633, -0.089, 0.033], [0.65, -0.038, 0.033], [0.658, -0.047, 0.033]] };

// src/clubafricain/lib/organicPatterns.ts
function hash(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return (s - Math.floor(s)) * 2 - 1;
}
function buildDistressedHoop(x0, x1, yTop, yBot, options = {}) {
  const {
    variant = 0,
    amplitude = 1,
    fleckDensity = 1,
    curvedBaseline = 0,
    skipTop = false,
    skipBot = false
  } = options;
  const w = x1 - x0;
  const h = Math.max(12, yBot - yTop);
  if (amplitude <= 0.01) {
    const mainPath2 = `M${x0.toFixed(1)},${yTop.toFixed(1)} L${x1.toFixed(1)},${yTop.toFixed(
      1
    )} L${x1.toFixed(1)},${yBot.toFixed(1)} L${x0.toFixed(1)},${yBot.toFixed(1)} Z`;
    return { mainPath: mainPath2, flecksPath: "", notchesPath: "" };
  }
  const profile = variant % 2 === 0 ? BRUSH_BAND_A : BRUSH_BAND_B;
  const N = profile.top.length;
  const flip = Math.floor(variant / 2) % 2 === 1;
  const shift = variant * 37 % N;
  const sampleEdge = (arr, i, isTop) => {
    const rawIdx = flip ? N - 1 - (i + shift) % N : (i + shift) % N;
    const base = arr[rawIdx];
    const spikeSeed = rawIdx + variant * 19 + (isTop ? 0 : 500);
    const r = hash(spikeSeed);
    const fineBristle = Math.abs(r) > 0.72 ? Math.sign(r) * 0.055 * (Math.abs(r) - 0.65) * 2.8 : 0;
    const t = i / (N - 1);
    const swell = 0.018 * Math.sin(t * Math.PI * 3.2 + variant * 1.9) + 0.011 * Math.cos(t * Math.PI * 6.7 - variant * 1.1);
    return (base * 1.38 + fineBristle + swell) * h * amplitude;
  };
  const drape = (t) => Math.sin(t * Math.PI) * curvedBaseline;
  const topPts = [];
  const botPts = [];
  const step = 1;
  if (skipTop) {
    topPts.push(`${x0.toFixed(1)},${yTop.toFixed(1)}`);
    topPts.push(`${x1.toFixed(1)},${yTop.toFixed(1)}`);
  } else {
    for (let i = 0; i < N; i += step) {
      const t = i / (N - 1);
      const x = x0 + t * w;
      const dy = sampleEdge(profile.top, i, true);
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
  const flecks = [];
  const notches = [];
  const count = Math.round(28 * fleckDensity);
  for (let k = 0; k < count; k++) {
    const seed = variant * 113 + k * 29;
    const t = (hash(seed) + 1) * 0.48 + 0.02;
    const x = x0 + t * w;
    const slant = (3.2 + Math.abs(hash(seed + 1)) * 5.2) * (k % 3 === 0 ? -1 : 1);
    const thick = (0.9 + Math.abs(hash(seed + 2)) * 1.45) * Math.min(1.5, amplitude);
    const reach = (2.2 + Math.abs(hash(seed + 3)) * 5) * amplitude;
    const dr = drape(t);
    if (!skipTop && k % 2 === 0) {
      const yBase = yTop + dr - (1.1 + Math.abs(hash(seed + 4)) * 3.1) * amplitude;
      flecks.push(
        `M${x.toFixed(1)},${yBase.toFixed(1)} L${(x + slant).toFixed(1)},${(yBase - reach).toFixed(
          1
        )} L${(x + slant + thick * 1.4).toFixed(1)},${(yBase - reach + thick * 0.7).toFixed(
          1
        )} L${(x + thick * 1.1).toFixed(1)},${(yBase + thick * 0.5).toFixed(1)} Z`
      );
      if (k % 4 === 0) {
        const ny = yTop + dr + 0.4;
        notches.push(
          `M${(x - 1.5).toFixed(1)},${(ny - 1.2).toFixed(1)} L${(x + slant * 0.85).toFixed(
            1
          )},${(ny + reach * 0.85).toFixed(1)} L${(x + slant * 0.85 + thick * 1.3).toFixed(
            1
          )},${(ny + reach * 0.4).toFixed(1)} L${(x + thick * 1.9).toFixed(1)},${(ny - 1.2).toFixed(1)} Z`
        );
      }
    }
    if (!skipBot && k % 2 === 1) {
      const yBase = yBot + dr + (0.9 + Math.abs(hash(seed + 5)) * 2.8) * amplitude;
      flecks.push(
        `M${x.toFixed(1)},${yBase.toFixed(1)} L${(x - slant).toFixed(1)},${(yBase + reach).toFixed(
          1
        )} L${(x - slant + thick * 1.5).toFixed(1)},${(yBase + reach - thick * 0.5).toFixed(
          1
        )} L${(x + thick * 1.2).toFixed(1)},${(yBase - thick * 0.4).toFixed(1)} Z`
      );
      if (k % 3 === 1) {
        const ny = yBot + dr - 0.3;
        notches.push(
          `M${x.toFixed(1)},${(ny + 1.5).toFixed(1)} L${(x + slant * 0.9).toFixed(1)},${(ny - reach * 1.05).toFixed(1)} L${(x + slant * 0.9 + thick * 1.55).toFixed(1)},${(ny - reach * 0.5).toFixed(1)} L${(x + thick * 2.1).toFixed(1)},${(ny + 1.5).toFixed(1)} Z`
        );
      }
    }
  }
  return {
    mainPath,
    flecksPath: flecks.join(" "),
    notchesPath: notches.join(" ")
  };
}
var JACQUARD_TILE_SIZE = 72;
var JACQUARD_RECTS = (() => {
  const out2 = [];
  const cols = 24;
  for (let c = 0; c < cols; c++) {
    const x = c * 3;
    let y = c * 11 % 13;
    let idx = 0;
    while (y < JACQUARD_TILE_SIZE - 2) {
      const wave = Math.sin(c / cols * Math.PI * 2 + y / JACQUARD_TILE_SIZE * Math.PI * 2);
      const r = hash(c * 41 + idx * 17);
      if (wave > -0.25 && r > -0.15) {
        const h = 3.5 + Math.floor((r + 1) * 0.5 * 11);
        out2.push({
          x: Number(x.toFixed(1)),
          y: Number(y.toFixed(1)),
          w: 1.45,
          h: Number(Math.min(h, JACQUARD_TILE_SIZE - y - 1).toFixed(1)),
          op: Number((0.42 + (wave + 0.25) * 0.42).toFixed(2))
        });
        y += h + 3 + idx % 3 * 2;
      } else {
        y += 6.5;
      }
      idx++;
    }
  }
  return out2;
})();

// src/clubafricain/data/sleeveLionContours.ts
var SLEEVE_LION_CONTOURS = { "front": { "width": 510, "height": 540, "nativeWidth": 170, "nativeHeight": 180, "sourceCrop": "x=125..294, y=160..339 from 864x864 flat-lay (3-01M8EWGHHVCRDN7TS365G9KQT3.jpg)", "thresholds": [88, 145], "darkCoverage": 0.264, "lightCoverage": 0.2616, "capPolygon": [408, 24, 348, 66, 270, 123, 186, 186, 108, 246, 72, 279, 114, 354, 168, 408, 234, 441, 318, 453, 396, 450, 441, 432, 459, 366, 471, 252, 453, 135, 423, 54], "roiPolygon": [408, 27, 354, 66, 282, 120, 198, 180, 129, 231, 135, 252, 210, 381, 210, 414, 246, 438, 312, 450, 381, 450, 438, 435, 456, 372, 468, 252, 453, 138, 423, 57], "darkContours": [[211, 409, 210, 414, 217, 419, 217, 416], [408, 352, 405, 355, 406, 362, 410, 360, 408, 358], [280, 340, 278, 342, 278, 347, 282, 351, 283, 345], [353, 335, 351, 337, 352, 346, 354, 344, 355, 338], [372, 323, 372, 329, 380, 342, 381, 338], [442, 322, 439, 321, 435, 325, 438, 326], [418, 320, 417, 322, 423, 332, 423, 335, 420, 339, 425, 345, 425, 359, 421, 365, 415, 363, 414, 364, 417, 370, 415, 378, 411, 381, 403, 382, 409, 385, 409, 389, 398, 402, 397, 409, 365, 446, 365, 450, 369, 449, 387, 428, 394, 429, 396, 427, 401, 427, 416, 419, 420, 420, 420, 425, 414, 433, 403, 441, 395, 439, 388, 447, 390, 448, 401, 445, 412, 438, 415, 441, 424, 439, 433, 430, 437, 422, 444, 415, 447, 405, 446, 403, 442, 405, 433, 419, 429, 429, 426, 432, 423, 430, 425, 427, 425, 417, 427, 410, 434, 403, 446, 398, 447, 394, 451, 391, 455, 373, 452, 369, 442, 371, 434, 365, 433, 361, 440, 350, 437, 348, 431, 352, 429, 351, 426, 337, 428, 333, 432, 330, 432, 328, 430, 327, 426, 329, 420, 324], [442, 385, 423, 407, 410, 413, 401, 414, 399, 412, 399, 408, 420, 381, 426, 381, 429, 386, 439, 382], [402, 319, 402, 325, 405, 331, 406, 327], [297, 318, 296, 322, 298, 324, 299, 319], [353, 313, 352, 323, 355, 324, 357, 318], [184, 318, 201, 346, 207, 339, 211, 342, 211, 346, 208, 351, 209, 360, 219, 377, 222, 378, 227, 376, 235, 387, 234, 390, 231, 392, 210, 394, 210, 400, 217, 407, 222, 415, 223, 419, 221, 421, 249, 439, 271, 443, 280, 434, 291, 432, 307, 441, 314, 442, 322, 447, 344, 450, 356, 448, 355, 443, 343, 431, 341, 416, 339, 415, 337, 418, 334, 416, 334, 408, 336, 402, 342, 394, 341, 386, 329, 374, 329, 368, 337, 358, 337, 353, 335, 351, 333, 351, 329, 356, 321, 361, 318, 366, 318, 370, 312, 378, 311, 394, 308, 406, 303, 408, 298, 417, 290, 424, 278, 426, 267, 417, 260, 409, 259, 405, 247, 393, 241, 383, 232, 374, 223, 349, 222, 332, 225, 328, 225, 323, 223, 319, 216, 313, 208, 311, 196, 311, 188, 314], [221, 397, 225, 397, 227, 399, 224, 405, 221, 405, 218, 402], [259, 301, 255, 305, 253, 312, 254, 316, 257, 314, 260, 304], [226, 299, 224, 301, 224, 304, 233, 314, 235, 308, 231, 305, 231, 301, 229, 299], [459, 298, 452, 309, 455, 310, 460, 305, 461, 300], [346, 287, 346, 290, 357, 297, 362, 305, 362, 311, 370, 322, 371, 318, 361, 298, 355, 291], [267, 269, 267, 272, 275, 283, 296, 285, 302, 291, 306, 291, 303, 284, 298, 278, 288, 275, 282, 276, 274, 273, 270, 268], [363, 258, 363, 266, 366, 268, 367, 263, 366, 260], [440, 251, 437, 253, 437, 257, 440, 255], [424, 249, 419, 249, 410, 258, 410, 260, 412, 261], [170, 231, 154, 231, 140, 243, 143, 247, 147, 243, 147, 241, 151, 240, 154, 236, 161, 233, 168, 233], [366, 218, 360, 222, 360, 227, 364, 225, 367, 220], [305, 186, 303, 184, 301, 186, 301, 192, 299, 195, 292, 199, 286, 206, 281, 209, 281, 215, 275, 223, 272, 223, 269, 219, 263, 219, 265, 222, 271, 224, 270, 231, 273, 235, 273, 238, 268, 239, 253, 234, 249, 237, 249, 240, 253, 245, 252, 248, 250, 248, 243, 240, 226, 237, 224, 235, 223, 230, 220, 230, 213, 236, 202, 237, 196, 234, 191, 234, 186, 237, 180, 238, 180, 240, 194, 239, 196, 241, 196, 244, 193, 247, 198, 249, 200, 252, 197, 255, 190, 256, 186, 261, 175, 262, 173, 264, 182, 270, 180, 274, 163, 275, 160, 277, 174, 301, 177, 304, 179, 302, 190, 300, 195, 295, 202, 295, 209, 292, 217, 291, 218, 289, 211, 281, 213, 278, 231, 293, 232, 298, 237, 304, 239, 304, 243, 299, 242, 293, 217, 262, 219, 259, 227, 265, 234, 276, 241, 282, 247, 294, 256, 289, 255, 285, 257, 283, 262, 287, 266, 284, 262, 271, 259, 268, 259, 264, 261, 261, 254, 253, 256, 251, 258, 251, 260, 255, 263, 256, 270, 252, 273, 248, 282, 248, 294, 251, 305, 260, 320, 265, 321, 264, 318, 261, 314, 260, 302, 249, 298, 242, 297, 233, 300, 228, 297, 222, 297, 215, 302, 199, 302, 192, 305, 190], [247, 266, 251, 269, 252, 273, 256, 278, 254, 283, 251, 281, 245, 271, 245, 268], [243, 224, 240, 216, 236, 212, 226, 212, 224, 210, 218, 210, 216, 208, 216, 206, 223, 201, 215, 200, 213, 197, 218, 192, 229, 189, 231, 187, 226, 186, 219, 178, 216, 179, 214, 183, 210, 186, 214, 190, 211, 194, 207, 195, 197, 203, 188, 206, 179, 212, 174, 218, 176, 219, 178, 216, 191, 209, 199, 208, 202, 212, 213, 211, 220, 215, 229, 215, 233, 217, 240, 225], [247, 166, 240, 165, 239, 160, 228, 169, 226, 169, 224, 172, 228, 173, 236, 169, 238, 166], [385, 158, 381, 161, 380, 166, 377, 169, 377, 218, 372, 226, 370, 233, 370, 255, 372, 259, 372, 268, 370, 274, 365, 279, 370, 286, 374, 310, 378, 311, 382, 315, 384, 314, 378, 305, 378, 292, 383, 286, 385, 286, 388, 292, 388, 306, 392, 308, 398, 315, 399, 311, 395, 307, 395, 303, 398, 302, 412, 314, 413, 312, 411, 309, 414, 306, 404, 292, 400, 269, 403, 265, 400, 261, 400, 249, 405, 241, 405, 229, 400, 218, 399, 207, 392, 202, 389, 198, 389, 195, 384, 192, 384, 175, 382, 169, 387, 160], [260, 146, 258, 145, 255, 148, 251, 149, 245, 155, 247, 156, 256, 153, 260, 149], [300, 141, 296, 137, 295, 133, 288, 123, 285, 122, 273, 134, 266, 137, 262, 142, 263, 143, 268, 140, 278, 142, 283, 135, 293, 139, 297, 143, 299, 143], [415, 119, 415, 124, 418, 126, 419, 122], [290, 118, 291, 120, 304, 127, 317, 131, 319, 130, 312, 124, 304, 123, 300, 119, 300, 116, 298, 114], [440, 110, 439, 115, 443, 118, 444, 113, 442, 110], [304, 107, 305, 110, 312, 109, 316, 112, 323, 112, 326, 115, 328, 115, 331, 110, 340, 116, 345, 115, 342, 111, 320, 97, 316, 101], [352, 92, 360, 101, 360, 104, 355, 106, 357, 110, 368, 117, 377, 120, 379, 118, 378, 109, 382, 105, 384, 105, 394, 118, 398, 115, 405, 123, 407, 122, 404, 118, 404, 113, 400, 105, 399, 96, 397, 94, 395, 105, 391, 107, 381, 94, 379, 95, 380, 99, 378, 104, 373, 106, 362, 98, 354, 90], [430, 81, 430, 99, 432, 105, 434, 106, 439, 99, 433, 83], [401, 79, 400, 81, 402, 85, 402, 93, 408, 101, 409, 97, 407, 95, 404, 82], [377, 53, 376, 55, 380, 57, 389, 66, 389, 70, 391, 72, 392, 64, 382, 53], [398, 38, 389, 44, 387, 47, 399, 54, 400, 53, 395, 47, 395, 45, 400, 40]], "lightContours": [[283, 444, 310, 450, 315, 449, 313, 446, 302, 445, 292, 440, 288, 440], [390, 438, 388, 438, 380, 447, 382, 449, 391, 440], [416, 425, 412, 425, 401, 434, 400, 437, 403, 438, 409, 434], [228, 385, 226, 383, 221, 382, 214, 384, 210, 388, 212, 390, 222, 390, 227, 388], [409, 364, 404, 367, 402, 373, 394, 381, 395, 383, 402, 379, 411, 378, 413, 376, 413, 368], [420, 344, 417, 346, 417, 349, 413, 355, 413, 357, 418, 362, 422, 358, 422, 346], [460, 318, 449, 319, 438, 337, 441, 338, 452, 334, 455, 336, 454, 340, 447, 347, 443, 355, 443, 359, 451, 365, 457, 364, 460, 329, 456, 326, 461, 321], [406, 314, 406, 319, 409, 325, 408, 345, 411, 346, 420, 334, 420, 332, 413, 320], [190, 219, 178, 222, 176, 224, 178, 226, 181, 225, 184, 228, 181, 231, 178, 231, 163, 239, 148, 251, 147, 255, 154, 265, 159, 265, 159, 259, 162, 257, 169, 257, 171, 253, 166, 252, 154, 255, 152, 253, 156, 249, 168, 243, 177, 236, 189, 232, 192, 229, 192, 221], [373, 216, 370, 217, 363, 231, 362, 249, 365, 252, 366, 234, 374, 217], [213, 178, 212, 177, 199, 187, 167, 215, 162, 216, 159, 221, 148, 228, 137, 238, 141, 238, 151, 229, 159, 226, 169, 219, 178, 209, 186, 203, 187, 200, 193, 194, 204, 187], [358, 175, 345, 188, 343, 197, 337, 201, 334, 226, 331, 231, 331, 239, 333, 241, 333, 245, 344, 260, 342, 263, 339, 263, 333, 257, 330, 259, 331, 262, 340, 270, 335, 273, 329, 269, 317, 269, 317, 273, 331, 286, 331, 290, 325, 294, 325, 298, 328, 305, 327, 309, 324, 311, 317, 308, 312, 313, 310, 311, 309, 304, 301, 297, 299, 299, 300, 307, 296, 311, 294, 311, 292, 309, 291, 290, 288, 288, 287, 289, 288, 296, 284, 300, 285, 310, 282, 317, 285, 325, 283, 338, 287, 349, 287, 352, 284, 355, 278, 352, 274, 345, 277, 339, 277, 332, 274, 329, 274, 321, 272, 316, 273, 305, 271, 303, 264, 305, 262, 308, 265, 314, 264, 338, 267, 348, 267, 359, 271, 364, 271, 369, 268, 373, 263, 367, 263, 362, 259, 358, 257, 333, 252, 323, 250, 322, 248, 324, 252, 364, 250, 366, 245, 364, 242, 367, 242, 371, 247, 387, 260, 401, 275, 412, 277, 411, 286, 415, 291, 415, 300, 402, 301, 398, 307, 394, 309, 378, 315, 369, 315, 365, 332, 348, 336, 348, 340, 352, 341, 358, 332, 369, 332, 374, 340, 380, 345, 389, 344, 421, 346, 430, 361, 446, 370, 438, 371, 435, 384, 421, 386, 416, 395, 407, 395, 401, 406, 389, 406, 387, 404, 385, 397, 389, 393, 389, 380, 400, 367, 413, 364, 411, 364, 409, 368, 406, 378, 385, 382, 382, 385, 376, 390, 354, 394, 353, 396, 355, 393, 364, 396, 367, 399, 365, 402, 354, 405, 349, 403, 344, 404, 338, 401, 333, 398, 319, 391, 311, 389, 311, 388, 314, 391, 320, 391, 331, 395, 346, 392, 348, 389, 345, 386, 326, 383, 320, 379, 317, 378, 320, 383, 329, 385, 338, 381, 354, 376, 359, 370, 359, 361, 364, 351, 375, 347, 375, 344, 372, 343, 366, 348, 361, 348, 353, 344, 345, 334, 341, 328, 344, 325, 342, 325, 340, 330, 335, 336, 335, 338, 333, 336, 323, 338, 319, 346, 319, 348, 321, 350, 319, 349, 315, 342, 305, 342, 302, 346, 302, 350, 307, 355, 310, 359, 307, 355, 299, 337, 285, 339, 281, 351, 284, 357, 279, 356, 273, 346, 267, 349, 262, 353, 262, 356, 258, 353, 249, 353, 224, 356, 220, 360, 206, 367, 197, 370, 198, 372, 195, 371, 182, 366, 181, 362, 175], [286, 374, 291, 375, 291, 381, 289, 383, 284, 379, 284, 376], [282, 357, 285, 357, 289, 362, 289, 365, 286, 368, 283, 368, 279, 362], [299, 349, 302, 349, 304, 351, 304, 357, 302, 359, 300, 359, 296, 355, 296, 352], [297, 332, 300, 332, 303, 335, 303, 340, 299, 344, 295, 340, 295, 334], [317, 331, 319, 334, 319, 339, 316, 346, 312, 348, 311, 334, 314, 331], [295, 315, 299, 315, 302, 319, 301, 325, 299, 327, 297, 327, 293, 322, 293, 317], [453, 141, 451, 144, 446, 145, 444, 147, 444, 153, 438, 158, 438, 167, 436, 169, 431, 169, 427, 175, 424, 173, 422, 168, 415, 168, 411, 171, 406, 166, 400, 165, 398, 167, 397, 174, 394, 177, 394, 181, 407, 194, 409, 204, 416, 208, 417, 213, 413, 221, 411, 237, 408, 242, 409, 252, 412, 253, 420, 245, 429, 242, 441, 242, 445, 240, 449, 241, 449, 244, 442, 256, 434, 264, 427, 268, 413, 268, 411, 270, 412, 283, 415, 290, 414, 291, 419, 296, 432, 298, 441, 291, 443, 292, 441, 299, 424, 313, 429, 319, 435, 319, 442, 316, 443, 313, 450, 307, 456, 296, 457, 280, 455, 274, 457, 253, 463, 244, 465, 234, 464, 218, 460, 196, 457, 200, 456, 207, 452, 213, 453, 217, 450, 222, 442, 230, 438, 231, 436, 229, 437, 217, 440, 209, 440, 188, 442, 186, 446, 192, 445, 198, 448, 200, 459, 184], [313, 118, 321, 126, 324, 125, 321, 120, 316, 117], [341, 78, 339, 77, 327, 88, 317, 94, 318, 95, 328, 90, 338, 97, 339, 95, 332, 85], [389, 52, 388, 54, 406, 71, 407, 76, 411, 80, 411, 86, 413, 88, 414, 95, 416, 97, 421, 95, 425, 101, 428, 132, 430, 130, 430, 124, 435, 112, 431, 110, 428, 105, 425, 74, 421, 67, 418, 65, 418, 83, 415, 85, 413, 83, 411, 72, 407, 64, 391, 52], [390, 80, 386, 68, 373, 56, 373, 52, 368, 58, 370, 61, 370, 65, 368, 67, 364, 67, 361, 64, 363, 61, 362, 60, 345, 73, 353, 76, 355, 74, 352, 70, 354, 68, 357, 68, 369, 76, 376, 72, 388, 82], [405, 41, 413, 49, 416, 50, 418, 48, 413, 38], [401, 32, 402, 33, 405, 31, 411, 36, 412, 35, 406, 29]] }, "back": { "width": 190, "height": 380, "sourceCrop": "x=325..514, y=610..989 from 1600x1600 adult back (1791283416957-4.jpg)", "thresholds": [84, 134], "darkCoverage": 0.2912, "lightCoverage": 0.2619, "roiPolygon": [98, 22, 80, 48, 54, 128, 40, 198, 50, 200, 68, 220, 76, 255, 70, 290, 46, 330, 92, 344, 138, 326, 164, 304, 172, 272, 152, 180, 132, 110, 110, 48], "darkContours": [[155, 305, 150, 309, 147, 308, 145, 310, 149, 313, 147, 317, 148, 318, 156, 311, 155, 309, 156, 306], [166, 266, 165, 267, 170, 278, 171, 275, 168, 270, 168, 268], [111, 194, 110, 195, 114, 201, 114, 205, 116, 210, 117, 227, 118, 229, 117, 230, 117, 240, 115, 246, 115, 251, 106, 275, 95, 290, 83, 302, 82, 299, 84, 297, 84, 295, 86, 293, 89, 285, 88, 284, 87, 285, 86, 282, 88, 278, 90, 265, 91, 264, 91, 259, 90, 258, 87, 266, 86, 273, 83, 278, 82, 284, 79, 288, 72, 302, 72, 304, 63, 314, 57, 317, 57, 323, 55, 327, 51, 331, 52, 332, 61, 335, 64, 333, 65, 334, 64, 335, 68, 337, 72, 332, 76, 324, 79, 321, 81, 322, 80, 326, 81, 327, 86, 316, 88, 315, 89, 316, 90, 330, 92, 335, 93, 334, 94, 321, 96, 317, 98, 307, 103, 297, 110, 290, 111, 291, 112, 299, 115, 306, 115, 309, 116, 310, 117, 309, 116, 293, 121, 275, 124, 271, 126, 272, 126, 278, 132, 284, 133, 288, 140, 300, 141, 299, 139, 294, 140, 292, 138, 290, 136, 284, 135, 270, 134, 269, 135, 252, 139, 240, 139, 234, 138, 233, 136, 234, 130, 246, 129, 245, 130, 237, 131, 236, 131, 230, 130, 229, 132, 225, 129, 221, 128, 222, 128, 226, 127, 227, 125, 225, 123, 216, 114, 199, 114, 196], [145, 180, 144, 183, 150, 190, 151, 189, 150, 184, 152, 180, 151, 179, 149, 182], [127, 174, 126, 175, 135, 197, 135, 201, 134, 202, 124, 188, 123, 189, 124, 203, 127, 208, 128, 215, 129, 216, 131, 214, 131, 210, 130, 209, 132, 207, 136, 212, 138, 217, 143, 222, 144, 227, 147, 230, 148, 235, 157, 246, 158, 242, 156, 238, 161, 225, 160, 216, 159, 215, 158, 216, 158, 221, 156, 229, 154, 232, 150, 222, 151, 218, 150, 217, 151, 216, 149, 209, 149, 203, 148, 202, 147, 203, 147, 208, 146, 209, 144, 207, 144, 204, 140, 201, 140, 199, 131, 181, 131, 179], [84, 164, 83, 165, 84, 173, 83, 174, 82, 186, 74, 202, 73, 214, 70, 216, 68, 220, 70, 227, 73, 223, 75, 224, 73, 232, 74, 233, 78, 227, 78, 221, 77, 220, 78, 207, 81, 200, 83, 198, 84, 199, 85, 198, 85, 195, 87, 191, 89, 192, 91, 202, 92, 203, 93, 202, 92, 187, 91, 186, 91, 176, 88, 175, 87, 168], [136, 151, 131, 158, 132, 163, 136, 166, 138, 163, 138, 157, 136, 155, 137, 154], [59, 151, 57, 153, 58, 154, 57, 155, 58, 156, 58, 162, 56, 164, 57, 167, 60, 166, 61, 167, 62, 166, 61, 164, 61, 157], [52, 144, 50, 146, 50, 150, 49, 151, 50, 154, 48, 156, 49, 159, 51, 157, 49, 155, 52, 152, 52, 147, 53, 146], [62, 131, 59, 137, 60, 141, 64, 138], [75, 109, 74, 112, 77, 119, 81, 117, 79, 112], [97, 26, 93, 29, 94, 33, 90, 40, 90, 45, 89, 46, 90, 50, 88, 52, 86, 50, 85, 51, 87, 53, 87, 55, 89, 57, 92, 64, 91, 66, 88, 64, 86, 65, 89, 68, 94, 77, 94, 81, 96, 86, 96, 90, 95, 91, 88, 86, 85, 88, 89, 92, 93, 99, 96, 108, 95, 120, 96, 121, 96, 139, 97, 140, 95, 142, 92, 136, 91, 137, 92, 138, 92, 146, 93, 147, 92, 149, 93, 150, 90, 158, 90, 162, 91, 163, 92, 162, 96, 166, 97, 165, 96, 164, 95, 155, 96, 154, 98, 156, 101, 152, 97, 147, 97, 142, 96, 141, 98, 139, 99, 140, 100, 139, 99, 138, 100, 134, 108, 139, 109, 145, 116, 155, 117, 154, 117, 138, 118, 137, 122, 141, 122, 143, 124, 145, 126, 141, 126, 130, 125, 129, 126, 128, 131, 132, 133, 135, 135, 144, 136, 145, 137, 144, 133, 124, 131, 122, 132, 120, 130, 116, 130, 113, 132, 111, 132, 109, 130, 106, 127, 107, 123, 106, 120, 108, 129, 118, 131, 122, 130, 123, 128, 123, 126, 121, 119, 118, 115, 118, 114, 117, 110, 118, 121, 127, 123, 131, 122, 132, 118, 129, 112, 127, 105, 127, 104, 126, 100, 102, 98, 97, 98, 91, 100, 88, 103, 89, 104, 88, 103, 83, 105, 79, 105, 74, 110, 71, 109, 68, 113, 65, 115, 61, 112, 60, 106, 66, 95, 73, 93, 72, 93, 69, 97, 65, 100, 65, 104, 63, 107, 58, 112, 54, 109, 46, 104, 48, 102, 47, 103, 44, 106, 41, 105, 40, 106, 39, 101, 28]], "lightContours": [[55, 321, 47, 329, 48, 331, 53, 327, 56, 322], [134, 310, 133, 312, 135, 316, 137, 317, 140, 314, 137, 311, 136, 312], [151, 248, 150, 250, 153, 254, 151, 257, 158, 271, 156, 273, 157, 275, 156, 278, 153, 272, 153, 268, 152, 267, 148, 268, 152, 278, 151, 281, 149, 279, 148, 280, 152, 288, 152, 291, 151, 292, 147, 288, 146, 285, 145, 286, 145, 293, 147, 297, 148, 305, 150, 307, 153, 304, 155, 304, 166, 294, 166, 291, 163, 287, 157, 272, 159, 270, 162, 272, 163, 270, 159, 262, 160, 261, 158, 259, 158, 256, 155, 251], [85, 222, 84, 223, 84, 232, 81, 233, 81, 239, 78, 249, 76, 266, 71, 283, 72, 284, 76, 275, 80, 272, 82, 261, 83, 260, 84, 261, 86, 259, 88, 251, 89, 224, 88, 223, 87, 224], [157, 205, 155, 212, 155, 219, 156, 220, 157, 219, 157, 212, 158, 211, 158, 206], [105, 190, 104, 191, 104, 197, 103, 198, 101, 194, 100, 195, 101, 204, 99, 212, 97, 210, 98, 207, 97, 206, 96, 207, 96, 209, 98, 211, 97, 213, 98, 214, 99, 229, 98, 230, 96, 228, 95, 229, 95, 239, 97, 241, 97, 250, 99, 252, 99, 259, 100, 260, 102, 256, 104, 244, 107, 236, 108, 237, 108, 245, 109, 246, 110, 245, 111, 220, 114, 217, 112, 204, 110, 202, 108, 194], [98, 230, 99, 231, 99, 236, 98, 237, 97, 236, 97, 231], [130, 188, 129, 189, 129, 193, 132, 197, 133, 196], [49, 174, 46, 176, 44, 191, 43, 192, 43, 198, 48, 200, 49, 199, 49, 191, 46, 189, 46, 187, 50, 184, 49, 181, 50, 175], [137, 171, 133, 175, 133, 183, 140, 195, 141, 194, 141, 177], [108, 152, 106, 154, 106, 158, 108, 161, 110, 177, 114, 187, 119, 195, 120, 194, 119, 191, 119, 183, 120, 182, 114, 168, 116, 167, 124, 176, 125, 174, 114, 154, 112, 152], [143, 150, 141, 152, 139, 158, 140, 160, 139, 164, 140, 167, 147, 174, 150, 172, 146, 158, 143, 153, 144, 151], [57, 125, 53, 137, 53, 141, 55, 143, 54, 145, 54, 149, 55, 150, 51, 154, 52, 158, 49, 161, 47, 165, 47, 168, 50, 171, 52, 167, 53, 168, 52, 172, 53, 173, 52, 174, 52, 179, 53, 180, 53, 196, 52, 197, 53, 199, 52, 202, 61, 212, 64, 205, 64, 194, 63, 193, 63, 189, 61, 187, 61, 182, 62, 181, 59, 174, 60, 173, 57, 169, 56, 170, 55, 169, 55, 163, 53, 156, 55, 154, 54, 151, 59, 148, 58, 146, 59, 126], [108, 105, 107, 106, 109, 111, 108, 112, 106, 111, 103, 112, 105, 123, 110, 126, 114, 126, 119, 129, 120, 128, 115, 123, 105, 116, 106, 115, 111, 115, 112, 116, 120, 117, 126, 120, 127, 118, 124, 113, 116, 106], [118, 72, 117, 73, 118, 75, 118, 86, 115, 88, 118, 90, 119, 93, 117, 96, 119, 98, 120, 102, 123, 100, 126, 100, 128, 102, 129, 101, 126, 92, 122, 89, 124, 87], [83, 51, 78, 56, 77, 59, 79, 62, 74, 68, 74, 74, 76, 77, 72, 80, 67, 87, 70, 92, 70, 99, 66, 102, 65, 101, 63, 104, 64, 107, 64, 118, 63, 119, 62, 118, 62, 115, 60, 113, 58, 117, 63, 124, 62, 126, 65, 135, 65, 147, 62, 149, 62, 156, 63, 157, 62, 159, 63, 163, 66, 167, 64, 170, 66, 192, 67, 193, 67, 202, 65, 210, 66, 214, 69, 205, 69, 179, 68, 178, 69, 174, 68, 173, 67, 158, 68, 157, 70, 158, 70, 162, 73, 168, 71, 188, 75, 191, 74, 192, 75, 193, 77, 190, 75, 186, 79, 185, 80, 172, 82, 168, 79, 155, 79, 148, 80, 147, 81, 148, 84, 147, 86, 145, 87, 146, 88, 150, 86, 155, 87, 156, 86, 159, 88, 162, 91, 153, 91, 139, 87, 126, 87, 121, 88, 120, 91, 124, 92, 129, 93, 130, 94, 129, 94, 116, 93, 115, 95, 112, 94, 106, 90, 96, 84, 89, 83, 90, 86, 98, 85, 99, 83, 98, 82, 92, 78, 84, 80, 81, 83, 83, 86, 81, 89, 81, 94, 88, 95, 87, 90, 71, 82, 64, 84, 62, 88, 63, 90, 62, 86, 54], [78, 99, 82, 105, 81, 111, 83, 113, 85, 121, 85, 127, 86, 128, 86, 134, 85, 135, 83, 134, 81, 137, 79, 136, 80, 131, 79, 130, 78, 131, 76, 129, 75, 119, 71, 108, 72, 104, 76, 107, 77, 106, 77, 100]] } };

// src/clubafricain/lib/sleeveLionMath.ts
var FRONT_LION_W = SLEEVE_LION_CONTOURS.front.width;
var FRONT_LION_H = SLEEVE_LION_CONTOURS.front.height;
var BACK_MANE_W = SLEEVE_LION_CONTOURS.back.width;
var BACK_MANE_H = SLEEVE_LION_CONTOURS.back.height;
function cornerClamp(prev, cur, next) {
  const ax = cur[0] - prev[0];
  const ay = cur[1] - prev[1];
  const bx = next[0] - cur[0];
  const by = next[1] - cur[1];
  const denom = Math.hypot(ax, ay) * Math.hypot(bx, by);
  if (denom < 1e-4) return 0;
  const cosTheta = (ax * bx + ay * by) / denom;
  return Math.max(0, Math.min(1, (cosTheta - 0.12) / 0.78));
}
var fmt = (n) => n.toFixed(1);
function fitLionContours(contours, smoothness = 1) {
  const out2 = [];
  for (const flat of contours) {
    const pts = [];
    for (let i = 0; i < flat.length - 1; i += 2) {
      pts.push([flat[i], flat[i + 1]]);
    }
    if (pts.length < 3) continue;
    const n = pts.length;
    const tangents = pts.map((p, i) => {
      const prev = pts[(i - 1 + n) % n];
      const next = pts[(i + 1) % n];
      const k = cornerClamp(prev, p, next) * smoothness / 6;
      return [(next[0] - prev[0]) * k, (next[1] - prev[1]) * k];
    });
    let d = `M${fmt(pts[0][0])} ${fmt(pts[0][1])}`;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const a = pts[i];
      const b = pts[j];
      const ta = tangents[i];
      const tb = tangents[j];
      d += `C${fmt(a[0] + ta[0])} ${fmt(a[1] + ta[1])} `;
      d += `${fmt(b[0] - tb[0])} ${fmt(b[1] - tb[1])} `;
      d += `${fmt(b[0])} ${fmt(b[1])}`;
    }
    out2.push(`${d}Z`);
  }
  return out2.join("");
}
var FITTED_FRONT_LION = {
  cap: fitLionContours([SLEEVE_LION_CONTOURS.front.capPolygon], 0.85),
  roi: fitLionContours([SLEEVE_LION_CONTOURS.front.roiPolygon], 0.65),
  dark: fitLionContours(SLEEVE_LION_CONTOURS.front.darkContours),
  light: fitLionContours(SLEEVE_LION_CONTOURS.front.lightContours)
};
var FITTED_BACK_MANE = {
  roi: fitLionContours([SLEEVE_LION_CONTOURS.back.roiPolygon], 0.55),
  dark: fitLionContours(SLEEVE_LION_CONTOURS.back.darkContours),
  light: fitLionContours(SLEEVE_LION_CONTOURS.back.lightContours)
};
function solveAffineSvgMatrix(src, dst) {
  const [[x1, y1], [x2, y2], [x3, y3]] = src;
  const [[u1, v1], [u2, v2], [u3, v3]] = dst;
  const det = x1 * (y2 - y3) - y1 * (x2 - x3) + (x2 * y3 - x3 * y2);
  if (Math.abs(det) < 1e-6) return "matrix(1 0 0 1 0 0)";
  const inv = [
    [(y2 - y3) / det, (y3 - y1) / det, (y1 - y2) / det],
    [(x3 - x2) / det, (x1 - x3) / det, (x2 - x1) / det],
    [(x2 * y3 - x3 * y2) / det, (x3 * y1 - x1 * y3) / det, (x1 * y2 - x2 * y1) / det]
  ];
  const a = inv[0][0] * u1 + inv[0][1] * u2 + inv[0][2] * u3;
  const c = inv[1][0] * u1 + inv[1][1] * u2 + inv[1][2] * u3;
  const e = inv[2][0] * u1 + inv[2][1] * u2 + inv[2][2] * u3;
  const b = inv[0][0] * v1 + inv[0][1] * v2 + inv[0][2] * v3;
  const d = inv[1][0] * v1 + inv[1][1] * v2 + inv[1][2] * v3;
  const f = inv[2][0] * v1 + inv[2][1] * v2 + inv[2][2] * v3;
  return `matrix(${a.toFixed(4)} ${b.toFixed(4)} ${c.toFixed(4)} ${d.toFixed(4)} ${e.toFixed(2)} ${f.toFixed(2)})`;
}
var FRONT_SLEEVE_L_MATRIX = solveAffineSvgMatrix(
  [
    [408, 27],
    // shoulder-armscye apex in away-flatlay-lion (3x)
    [129, 231],
    // outer sleeve upper-bicep edge right at Natilait border
    [438, 435]
    // armscye seam at lower arch cutoff
  ],
  [
    [149, 113],
    // SLEEVE_L_D shoulder-armscye apex (with 2px bleed under seam)
    [76, 189],
    // SLEEVE_L_D outer bicep just above Natilait patch
    [164, 224]
    // SLEEVE_L_D armscye arch junction (~82% down toward armpit)
  ]
);
var BACK_SLEEVE_L_MATRIX = solveAffineSvgMatrix(
  [
    [98, 22],
    // shoulder-armscye apex in away-back-mane
    [40, 198],
    // outer sleeve curve right above Boga badge
    [164, 304]
    // lower inner armscye mane tips
  ],
  [
    [149, 112],
    // SLEEVE_L_D shoulder-armscye apex
    [82, 192],
    // SLEEVE_L_D outer bicep curve (keeps mane locks slender & spiky)
    [164, 240]
    // SLEEVE_L_D lower armscye seam
  ]
);
var FRONT_SLEEVE_ARCH_CUTOFF_L = "M30 196 Q112 257 172 222 L180 310 L24 310 Z";
var FRONT_SLEEVE_ARCH_CUTOFF_R = "M570 196 Q488 257 428 222 L420 310 L576 310 Z";
var BACK_SLEEVE_ARCH_CUTOFF_L = "M30 244 Q112 282 172 254 L180 310 L24 310 Z";
var BACK_SLEEVE_ARCH_CUTOFF_R = "M570 244 Q488 282 428 254 L420 310 L576 310 Z";
var LION_METRICS = {
  frontDarkCount: SLEEVE_LION_CONTOURS.front.darkContours.length,
  frontLightCount: SLEEVE_LION_CONTOURS.front.lightContours.length,
  frontDarkCov: SLEEVE_LION_CONTOURS.front.darkCoverage,
  frontLightCov: SLEEVE_LION_CONTOURS.front.lightCoverage,
  backDarkCount: SLEEVE_LION_CONTOURS.back.darkContours.length,
  backLightCount: SLEEVE_LION_CONTOURS.back.lightContours.length,
  backDarkCov: SLEEVE_LION_CONTOURS.back.darkCoverage,
  backLightCov: SLEEVE_LION_CONTOURS.back.lightCoverage
};

// src/clubafricain/data/matchLettering.ts
var MATCH_CAP_HEIGHT = 700;
var MATCH_LETTERING = {
  " ": [200, ""],
  "'": [170, "M27 485 15 687Q15 699 26 699H144Q157 699 155 687L141 485Q140 480 136.5 476.5Q133 473 128 473H40Q35 473 31.0 476.5Q27 480 27 485Z"],
  "-": [331, "M24 247V344Q24 349 27.5 352.5Q31 356 36 356H295Q300 356 303.5 352.5Q307 349 307 344V247Q307 242 303.5 238.5Q300 235 295 235H36Q31 235 27.5 238.5Q24 242 24 247Z"],
  ".": [223, "M33 75Q33 110 55.0 132.0Q77 154 112 154Q147 154 169.0 132.0Q191 110 191 75Q191 41 168.5 18.5Q146 -4 112 -4Q78 -4 55.5 18.5Q33 41 33 75Z"],
  "0": [453, "M30 191V509Q30 600 84.0 655.5Q138 711 226 711Q284 711 329.0 686.0Q374 661 398.5 615.0Q423 569 423 509V191Q423 131 398.5 85.0Q374 39 329.0 14.0Q284 -11 226 -11Q138 -11 84.0 44.5Q30 100 30 191ZM282 183V517Q282 550 266.5 570.0Q251 590 226 590Q201 590 186.0 570.0Q171 550 171 517V183Q171 150 186.0 130.0Q201 110 226 110Q251 110 266.5 130.0Q282 150 282 183Z"],
  "1": [284, "M115 700H236Q241 700 244.5 696.5Q248 693 248 688V12Q248 7 244.5 3.5Q241 0 236 0H119Q114 0 110.5 3.5Q107 7 107 12V558Q107 562 102 562L25 553H23Q12 553 12 564L9 650Q9 660 18 664L100 697Q108 700 115 700Z"],
  "2": [438, "M200 121H409Q414 121 417.5 117.5Q421 114 421 109V12Q421 7 417.5 3.5Q414 0 409 0H39Q34 0 30.5 3.5Q27 7 27 12V113Q27 122 32 128Q72 181 88 200Q176 313 213 371Q267 457 267 516Q267 550 253.5 568.5Q240 587 217 587Q194 587 180.0 568.5Q166 550 167 521V480Q167 475 163.5 471.5Q160 468 155 468H36Q31 468 27.5 471.5Q24 475 24 480V527Q28 609 83.0 658.5Q138 708 223 708Q307 708 358.5 655.0Q410 602 410 515Q410 463 393.5 416.0Q377 369 340 315Q312 274 244 187L197 127Q195 125 196.0 123.0Q197 121 200 121Z"],
  "3": [436, "M404 222Q404 178 400 147Q392 75 344.5 33.5Q297 -8 217 -8Q134 -8 82.0 36.0Q30 80 26 153Q23 180 23 211Q23 223 35 223H152Q164 223 164 211Q164 188 167 168Q170 142 183.0 127.5Q196 113 217 113Q237 113 250.0 127.0Q263 141 267 165Q270 200 270 237Q270 284 265 311Q261 334 248.5 346.5Q236 359 217 359Q202 359 187 346Q181 342 179 342Q175 342 170 347L110 408Q106 412 106 417Q106 421 109 425L230 574Q232 576 231.0 578.0Q230 580 227 580H47Q42 580 38.5 583.5Q35 587 35 592V688Q35 693 38.5 696.5Q42 700 47 700H391Q396 700 399.5 696.5Q403 693 403 688V588Q403 580 398 573L286 432Q285 430 285.0 428.0Q285 426 287 426Q331 422 361.5 386.0Q392 350 399 296Q404 258 404 222Z"],
  "4": [484, "M470 292V189Q470 184 466.5 180.5Q463 177 458 177H427Q422 177 422 172V12Q422 7 418.5 3.5Q415 0 410 0H293Q288 0 284.5 3.5Q281 7 281 12V172Q281 177 276 177H26Q21 177 17.5 180.5Q14 184 14 189V271Q14 280 16 286L149 690Q152 700 162 700H289Q295 700 298.0 696.5Q301 693 299 686L179 310Q178 304 183 304H276Q281 304 281 309V413Q281 418 284.5 421.5Q288 425 293 425H410Q415 425 418.5 421.5Q422 418 422 413V309Q422 304 427 304H458Q463 304 466.5 300.5Q470 297 470 292Z"],
  "5": [439, "M416 218Q416 185 413 155Q409 78 358.5 35.0Q308 -8 223 -8Q143 -8 94.0 32.0Q45 72 35 151L32 179Q32 191 44 191H161Q173 191 174 179Q174 173 176 163Q185 113 223 113Q243 113 255.5 126.5Q268 140 272 164Q275 190 275 219Q275 240 271 270Q267 293 254.5 305.0Q242 317 223 317Q185 317 174 282Q171 271 161 271H43Q38 271 34.5 274.5Q31 278 31 283V688Q31 693 34.5 696.5Q38 700 43 700H396Q401 700 404.5 696.5Q408 693 408 688V591Q408 586 404.5 582.5Q401 579 396 579H177Q172 579 172 574V406Q172 403 174.0 402.0Q176 401 178 404Q195 421 218.0 430.0Q241 439 267 439Q331 439 369.5 397.0Q408 355 412 280Q416 242 416 218Z"],
  "6": [440, "M417 218Q417 196 415 158Q412 79 361.0 35.5Q310 -8 225 -8Q145 -8 95.5 32.0Q46 72 37 151Q33 172 33 206L31 529Q31 611 83.5 659.5Q136 708 223 708Q304 708 355.5 659.0Q407 610 407 529V499Q407 494 403.5 490.5Q400 487 395 487H278Q273 487 269.5 490.5Q266 494 266 499V521Q266 548 253.0 566.0Q240 584 223 584Q201 584 187.0 566.5Q173 549 173 521V420Q173 417 175.0 416.5Q177 416 179 418Q212 446 254 446Q324 446 366.5 400.0Q409 354 413 277Q417 253 417 218ZM274 228Q274 255 270 290Q267 313 255.0 326.0Q243 339 224 339Q204 339 191.5 325.5Q179 312 176 288Q173 249 173 228Q173 204 176 166Q179 140 191.5 126.0Q204 112 224 112Q244 112 256.5 127.0Q269 142 272 169Q274 217 274 228Z"],
  "7": [407, "M83 14 246 573Q248 579 242 579H132Q127 579 127 574V539Q127 534 123.5 530.5Q120 527 115 527H25Q20 527 16.5 530.5Q13 534 13 539L14 688Q14 693 17.5 696.5Q21 700 26 700H385Q390 700 393.5 696.5Q397 693 397 688V586Q397 582 395 572L230 10Q227 0 217 0H93Q87 0 84.0 4.0Q81 8 83 14Z"],
  "8": [440, "M341 362Q374 341 390 303Q410 260 410 202Q410 156 394 110Q373 55 327.0 23.5Q281 -8 220 -8Q159 -8 113.0 23.0Q67 54 46 110Q30 151 30 202Q30 258 48 300Q62 338 99 361Q105 364 99 367Q64 391 49 427Q30 471 30 520Q30 574 49 613Q70 660 115.5 686.5Q161 713 220 713Q278 713 323.0 687.5Q368 662 390 614Q410 572 410 520Q410 471 391 428Q376 392 340 369Q336 365 341 362ZM169 507Q169 484 176 461Q180 441 191.5 429.0Q203 417 220 417Q237 417 249.0 429.5Q261 442 265 462Q271 482 271 506Q271 532 264 550Q259 569 247.5 580.5Q236 592 220 592Q203 592 191.5 580.5Q180 569 175 548Q169 530 169 507ZM271 211Q271 241 265 263Q260 285 248.5 297.5Q237 310 220 310Q202 310 190.0 297.0Q178 284 174 261Q169 238 169 213Q169 185 173 165Q177 141 189.0 127.0Q201 113 220 113Q239 113 251.5 127.5Q264 142 267 167Q271 193 271 211Z"],
  "9": [435, "M212 -8Q130 -8 79.0 40.5Q28 89 28 171V201Q28 206 31.5 209.5Q35 213 40 213H157Q162 213 165.5 209.5Q169 206 169 201V179Q169 152 181.5 134.0Q194 116 212 116Q234 116 247.5 133.5Q261 151 261 179V279Q261 282 259.0 282.5Q257 283 255 281Q223 254 181 254Q111 254 68.5 300.0Q26 346 21 423Q18 450 18 482Q18 504 20 542Q23 621 74.0 664.5Q125 708 210 708Q290 708 339.5 668.0Q389 628 398 549Q402 517 402 494L403 171Q404 89 351.5 40.5Q299 -8 212 -8ZM261 472Q261 509 259 534Q256 560 243.5 574.0Q231 588 211 588Q191 588 178.5 573.0Q166 558 163 531Q161 507 161 472Q161 449 164 410Q168 387 180.0 374.0Q192 361 211 361Q230 361 242.5 374.5Q255 388 259 412Q261 438 261 472Z"],
  "A": [482, "M325 11 309 107Q309 112 303 112H176Q170 112 170 107L154 11Q153 0 141 0H24Q11 0 14 13L161 689Q163 700 174 700H309Q320 700 322 689L468 13L469 9Q469 0 458 0H338Q326 0 325 11ZM194 221H284Q289 221 288 226L241 499Q240 502 238.0 502.0Q236 502 235 499L190 226Q190 221 194 221Z"],
  "B": [470, "M245 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H223Q323 700 379.5 652.0Q436 604 436 509Q436 410 368 365Q364 362 367 359Q446 303 446 193Q446 100 390.0 50.0Q334 0 245 0ZM185 574V417Q185 412 190 412H226Q260 412 279.0 433.5Q298 455 298 494Q298 535 279.5 557.0Q261 579 226 579H190Q185 579 185 574ZM305 214Q305 258 286.0 284.0Q267 310 235 310H190Q185 310 185 305V127Q185 122 190 122H234Q267 122 286.0 146.0Q305 170 305 214Z"],
  "C": [464, "M34 189V513Q34 602 88.5 655.0Q143 708 233 708Q324 708 378.5 655.0Q433 602 433 513V502Q433 497 429.5 493.5Q426 490 421 490L304 485Q292 485 292 496V522Q292 551 276.0 569.0Q260 587 233 587Q207 587 191.0 569.0Q175 551 175 522V177Q175 148 191.0 130.5Q207 113 233 113Q260 113 276.0 130.5Q292 148 292 177V204Q292 209 295.5 212.5Q299 216 304 216L421 211Q426 211 429.5 207.5Q433 204 433 199V189Q433 99 378.0 45.5Q323 -8 233 -8Q143 -8 88.5 45.5Q34 99 34 189Z"],
  "D": [476, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H237Q328 700 383.0 647.0Q438 594 438 506V194Q438 106 383.0 53.0Q328 0 237 0H56Q51 0 47.5 3.5Q44 7 44 12ZM190 121 235 122Q262 123 279.0 145.0Q296 167 297 203V497Q297 535 280.0 557.0Q263 579 234 579H190Q185 579 185 574V126Q185 121 190 121Z"],
  "E": [438, "M399 579H190Q185 579 185 574V416Q185 411 190 411H310Q315 411 318.5 407.5Q322 404 322 399V302Q322 297 318.5 293.5Q315 290 310 290H190Q185 290 185 285V126Q185 121 190 121H399Q404 121 407.5 117.5Q411 114 411 109V12Q411 7 407.5 3.5Q404 0 399 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H399Q404 700 407.5 696.5Q411 693 411 688V591Q411 586 407.5 582.5Q404 579 399 579Z"],
  "F": [421, "M398 579H190Q185 579 185 574V416Q185 411 190 411H309Q314 411 317.5 407.5Q321 404 321 399V302Q321 297 317.5 293.5Q314 290 309 290H190Q185 290 185 285V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H398Q403 700 406.5 696.5Q410 693 410 688V591Q410 586 406.5 582.5Q403 579 398 579Z"],
  "G": [467, "M34 181V519Q34 605 88.5 656.5Q143 708 233 708Q323 708 378.0 656.0Q433 604 433 518V480Q433 475 429.5 471.5Q426 468 421 468H304Q299 468 295.5 471.5Q292 475 292 480V520Q292 550 276.0 568.5Q260 587 233 587Q207 587 191.0 568.5Q175 550 175 520V180Q175 150 191.0 131.5Q207 113 233 113Q260 113 276.0 131.5Q292 150 292 180V260Q292 265 287 265H243Q238 265 234.5 268.5Q231 272 231 277V366Q231 371 234.5 374.5Q238 378 243 378H421Q426 378 429.5 374.5Q433 371 433 366V181Q433 95 378.0 43.5Q323 -8 233 -8Q143 -8 88.5 43.5Q34 95 34 181Z"],
  "H": [480, "M307 700H424Q429 700 432.5 696.5Q436 693 436 688V12Q436 7 432.5 3.5Q429 0 424 0H307Q302 0 298.5 3.5Q295 7 295 12V285Q295 290 290 290H190Q185 290 185 285V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V416Q185 411 190 411H290Q295 411 295 416V688Q295 693 298.5 696.5Q302 700 307 700Z"],
  "I": [230, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12Z"],
  "J": [452, "M14 180V249Q14 254 17.5 257.5Q21 261 26 261H143Q148 261 151.5 257.5Q155 254 155 249V178Q155 149 170.0 131.0Q185 113 210 113Q236 113 251.5 131.0Q267 149 267 178V688Q267 693 270.5 696.5Q274 700 279 700H396Q401 700 404.5 696.5Q408 693 408 688V180Q408 95 353.5 43.5Q299 -8 210 -8Q122 -8 68.0 43.5Q14 95 14 180Z"],
  "K": [491, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V436Q185 432 187.5 431.5Q190 431 191 435L320 691Q325 700 334 700H458Q465 700 467.5 696.5Q470 693 467 686L319 398Q318 394 318 392L475 14Q476 12 476 8Q476 0 466 0H341Q330 0 327 9L223 271Q222 274 220.0 273.5Q218 273 216 271L187 219Q185 215 185 213V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12Z"],
  "L": [426, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V126Q185 121 190 121H400Q405 121 408.5 117.5Q412 114 412 109V12Q412 7 408.5 3.5Q405 0 400 0H56Q51 0 47.5 3.5Q44 7 44 12Z"],
  "M": [548, "M379 700H495Q500 700 503.5 696.5Q507 693 507 688V12Q507 7 503.5 3.5Q500 0 495 0H378Q373 0 369.5 3.5Q366 7 366 12V461Q366 465 364.0 465.0Q362 465 360 462L282 324Q277 316 274 316Q271 316 266 324L188 462Q186 465 184.0 465.0Q182 465 182 461V12Q182 7 178.5 3.5Q175 0 170 0H53Q48 0 44.5 3.5Q41 7 41 12V688Q41 693 44.5 696.5Q48 700 53 700H168Q178 700 183 692L272 533Q275 529 278 533L364 692Q368 700 379 700Z"],
  "N": [514, "M342 700H458Q463 700 466.5 696.5Q470 693 470 688V12Q470 7 466.5 3.5Q463 0 458 0H326Q316 0 313 10L189 397Q188 400 185.5 399.5Q183 399 183 396L184 12Q184 7 180.5 3.5Q177 0 172 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H187Q197 700 200 690L325 303Q326 300 328.5 300.5Q331 301 331 304L330 688Q330 693 333.5 696.5Q337 700 342 700Z"],
  "O": [473, "M34 190V510Q34 600 89.0 654.0Q144 708 236 708Q328 708 383.5 654.0Q439 600 439 510V190Q439 100 383.5 46.0Q328 -8 236 -8Q144 -8 89.0 46.0Q34 100 34 190ZM298 184V516Q298 548 281.0 567.5Q264 587 236 587Q208 587 191.5 567.5Q175 548 175 516V184Q175 152 191.5 132.5Q208 113 236 113Q264 113 281.0 132.5Q298 152 298 184Z"],
  "P": [465, "M445 488Q445 395 395.0 339.0Q345 283 264 283H189Q184 283 184 278V12Q184 7 180.5 3.5Q177 0 172 0H55Q50 0 46.5 3.5Q43 7 43 12V689Q43 694 46.5 697.5Q50 701 55 701H257Q312 701 355.0 674.0Q398 647 421.5 598.5Q445 550 445 488ZM304 485Q304 529 284.5 554.0Q265 579 233 579H189Q184 579 184 574V398Q184 393 189 393H233Q265 393 284.5 417.5Q304 442 304 485Z"],
  "Q": [461, "M427 503V197Q427 127 394.5 76.0Q362 25 305 4Q301 3 301 -1V-86Q301 -91 297.5 -94.5Q294 -98 289 -98H172Q167 -98 163.5 -94.5Q160 -91 160 -86V-1Q160 3 156 4Q99 25 66.5 76.0Q34 127 34 197V503Q34 564 58.5 610.5Q83 657 127.5 682.5Q172 708 230 708Q319 708 373.0 651.5Q427 595 427 503ZM175 182Q175 151 190.0 132.0Q205 113 230 113Q255 113 270.5 132.0Q286 151 286 182V518Q286 549 270.5 568.0Q255 587 230 587Q205 587 190.0 568.0Q175 549 175 518Z"],
  "R": [471, "M306 10 229 286Q227 290 224 290H190Q185 290 185 285V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H258Q313 700 356.0 673.5Q399 647 422.5 599.0Q446 551 446 489Q446 430 423.5 385.0Q401 340 361 315Q359 314 358.0 312.5Q357 311 358 309L450 14L451 10Q451 0 440 0H320Q309 0 306 10ZM185 574V403Q185 398 190 398H235Q266 398 285.5 422.5Q305 447 305 488Q305 530 285.5 554.5Q266 579 235 579H190Q185 579 185 574Z"],
  "S": [444, "M30 175V204Q30 209 33.5 212.5Q37 216 42 216H157Q162 216 165.5 212.5Q169 209 169 204V182Q169 151 185.0 132.0Q201 113 225 113Q249 113 265.0 131.0Q281 149 281 178Q281 208 261.0 229.5Q241 251 183 293Q133 329 102.0 357.0Q71 385 49.0 426.0Q27 467 27 521Q27 606 80.0 657.0Q133 708 220 708Q308 708 361.5 655.0Q415 602 415 516V492Q415 487 411.5 483.5Q408 480 403 480H288Q283 480 279.5 483.5Q276 487 276 492V519Q276 550 260.5 568.5Q245 587 220 587Q196 587 181.0 569.5Q166 552 166 521Q166 491 185.0 468.0Q204 445 260 404Q322 358 353.5 329.5Q385 301 402.5 266.5Q420 232 420 184Q420 96 366.0 44.0Q312 -8 224 -8Q166 -8 122.0 15.0Q78 38 54.0 79.5Q30 121 30 175Z"],
  "T": [468, "M444 688V591Q444 586 440.5 582.5Q437 579 432 579H307Q302 579 302 574V12Q302 7 298.5 3.5Q295 0 290 0H173Q168 0 164.5 3.5Q161 7 161 12V574Q161 579 156 579H36Q31 579 27.5 582.5Q24 586 24 591V688Q24 693 27.5 696.5Q31 700 36 700H432Q437 700 440.5 696.5Q444 693 444 688Z"],
  "U": [479, "M41 199V688Q41 693 44.5 696.5Q48 700 53 700H170Q175 700 178.5 696.5Q182 693 182 688V185Q182 153 198.0 133.0Q214 113 240 113Q266 113 281.5 133.0Q297 153 297 185V688Q297 693 300.5 696.5Q304 700 309 700H426Q431 700 434.5 696.5Q438 693 438 688V199Q438 105 383.5 48.5Q329 -8 240 -8Q150 -8 95.5 48.5Q41 105 41 199Z"],
  "V": [488, "M166 11 23 687 22 691Q22 700 33 700H162Q174 700 175 689L244 249Q245 245 247.0 245.0Q249 245 250 249L317 689Q318 700 330 700H455Q468 700 465 687L321 11Q319 0 308 0H179Q168 0 166 11Z"],
  "W": [689, "M156 11 21 687 20 691Q20 700 31 700H153Q165 700 166 689L223 329Q224 325 226.0 325.0Q228 325 229 329L283 689Q284 700 296 700H397Q409 700 410 689L469 329Q470 325 472.0 325.0Q474 325 475 329L526 689Q527 700 539 700H657Q670 700 668 687L541 11Q540 0 528 0H420Q408 0 407 11L348 381Q347 385 345.0 385.0Q343 385 342 381L289 11Q288 0 276 0H169Q158 0 156 11Z"],
  "X": [475, "M26 14 162 347Q163 350 162 353L26 686Q25 688 25 692Q25 700 35 700H155Q165 700 168 690L235 498Q236 495 238.0 495.0Q240 495 241 498L308 690Q311 700 321 700H440Q447 700 449.0 696.0Q451 692 449 686L313 353Q312 350 313 347L449 14Q450 12 450 8Q450 0 440 0H321Q311 0 308 10L241 201Q240 204 238.0 204.0Q236 204 235 201L167 10Q164 0 154 0H35Q28 0 26.0 4.0Q24 8 26 14Z"],
  "Y": [474, "M166 13V273L165 279L25 686Q24 688 24 691Q24 700 35 700H158Q169 700 172 690L234 451Q235 448 237.0 448.0Q239 448 240 451L302 690Q305 700 316 700H439Q445 700 448.0 696.5Q451 693 449 686L308 279L307 273V13Q307 8 303.5 4.5Q300 1 295 1H178Q173 1 169.5 4.5Q166 8 166 13Z"],
  "Z": [412, "M20 12V113Q20 121 23 128L237 573Q238 576 237.0 577.5Q236 579 233 579H32Q27 579 23.5 582.5Q20 586 20 591V688Q20 693 23.5 696.5Q27 700 32 700H376Q381 700 384.5 696.5Q388 693 388 688V587Q388 580 385 572L171 127Q170 124 171.0 122.5Q172 121 175 121H376Q381 121 384.5 117.5Q388 114 388 109V12Q388 7 384.5 3.5Q381 0 376 0H32Q27 0 23.5 3.5Q20 7 20 12Z"],
  "a": [446, "M415 355V12Q415 7 411.5 3.5Q408 0 403 0H286Q281 0 277.5 3.5Q274 7 274 12V34Q274 37 272.0 38.0Q270 39 268 36Q235 -6 166 -8Q108 -8 65.5 24.0Q23 56 23 146Q23 239 74.5 274.0Q126 309 223 309H269Q274 309 274 314V339Q274 366 259.5 383.5Q245 401 223 401Q206 401 194.5 390.5Q183 380 180 361Q179 349 167 349L47 350Q35 350 35 362Q40 435 92.0 478.5Q144 522 224 522Q309 522 362.0 476.0Q415 430 415 355ZM274 158V205Q274 210 269 210H228Q201 210 184.5 194.5Q168 179 168 152Q168 127 180.5 114.0Q193 101 214 101Q237 101 255.5 116.5Q274 132 274 158Z"],
  "b": [445, "M414 354V160Q414 81 379.0 36.5Q344 -8 275 -8Q219 -8 185 30Q183 32 181.0 31.5Q179 31 179 28V12Q179 7 175.5 3.5Q172 0 167 0H50Q45 0 41.5 3.5Q38 7 38 12V688Q38 693 41.5 696.5Q45 700 50 700H167Q172 700 175.5 696.5Q179 693 179 688V485Q179 483 181 483Q185 483 189 488Q223 522 275 522Q343 522 378.5 478.5Q414 435 414 354ZM226 401Q208 401 195.0 389.0Q182 377 179 357V157Q182 137 195.0 125.0Q208 113 226 113Q247 113 260.0 129.0Q273 145 273 170V344Q273 369 260.0 385.0Q247 401 226 401Z"],
  "c": [434, "M31 160V354Q31 430 81.5 476.0Q132 522 220 522Q308 522 358.5 477.0Q409 432 409 360V342Q409 337 405.5 333.5Q402 330 397 330L280 325Q268 325 268 337V349Q268 371 254.5 386.0Q241 401 220 401Q198 401 185.0 385.0Q172 369 172 343V171Q172 145 185.0 129.0Q198 113 220 113Q241 113 254.5 128.5Q268 144 268 165V178Q268 183 271.5 186.5Q275 190 280 190L397 189Q402 189 405.5 185.5Q409 182 409 177V154Q409 80 358.5 36.0Q308 -8 220 -8Q132 -8 81.5 37.0Q31 82 31 160Z"],
  "d": [445, "M278 700H395Q400 700 403.5 696.5Q407 693 407 688V12Q407 7 403.5 3.5Q400 0 395 0H278Q273 0 269.5 3.5Q266 7 266 12V28Q266 31 264.0 31.5Q262 32 260 30Q226 -8 170 -8Q101 -8 66.0 36.5Q31 81 31 160V354Q31 435 66.5 478.5Q102 522 170 522Q192 522 216.0 513.5Q240 505 260 483Q262 481 264.0 481.5Q266 482 266 485V688Q266 693 269.5 696.5Q273 700 278 700ZM266 157V357Q263 377 250.0 389.0Q237 401 219 401Q198 401 185.0 385.0Q172 369 172 344V170Q172 145 185.0 129.0Q198 113 219 113Q237 113 250.0 125.0Q263 137 266 157Z"],
  "e": [436, "M397 213H177Q172 213 172 208V171Q172 146 185.5 129.5Q199 113 220 113Q239 113 251.0 125.5Q263 138 267 157Q270 167 280 167L395 161Q400 161 403.5 157.5Q407 154 406 148Q399 71 352.5 31.5Q306 -8 220 -8Q131 -8 81.0 36.5Q31 81 31 160V354Q31 430 81.5 476.0Q132 522 220 522Q308 522 358.5 476.0Q409 430 409 354V225Q409 220 405.5 216.5Q402 213 397 213ZM172 344V305Q172 300 177 300H263Q268 300 268 305V344Q268 369 254.5 385.0Q241 401 220 401Q199 401 185.5 385.0Q172 369 172 344Z"],
  "f": [298, "M277 502V427Q277 422 273.5 418.5Q270 415 265 415H210Q205 415 205 410V12Q205 7 201.5 3.5Q198 0 193 0H77Q72 0 68.5 3.5Q65 7 65 12V410Q65 415 60 415H30Q25 415 21.5 418.5Q18 422 18 427V502Q18 507 21.5 510.5Q25 514 30 514H60Q65 514 65 519V546Q65 636 110.5 670.5Q156 705 255 703H259Q264 703 267.5 699.5Q271 696 271 691L270 611Q270 606 266.5 602.5Q263 599 258 599H256Q205 598 205 537V519Q205 514 210 514H265Q270 514 273.5 510.5Q277 507 277 502Z"],
  "g": [441, "M279 514H396Q401 514 404.5 510.5Q408 507 408 502V24Q408 -87 355.5 -147.0Q303 -207 167 -207Q140 -207 125 -206Q113 -205 113 -193V-95Q113 -82 126 -84Q185 -86 215.5 -72.5Q246 -59 256.5 -32.0Q267 -5 267 39Q267 42 265.0 42.0Q263 42 261 39Q243 15 217.5 5.5Q192 -4 168 -4Q99 -4 65.0 40.5Q31 85 31 164V354Q31 435 65.5 478.5Q100 522 168 522Q229 522 261 477Q263 474 265.0 475.0Q267 476 267 479V502Q267 507 270.5 510.5Q274 514 279 514ZM267 175V344Q267 369 253.5 385.0Q240 401 219 401Q198 401 185.0 385.0Q172 369 172 344V175Q172 150 185.0 134.0Q198 118 219 118Q240 118 253.5 134.0Q267 150 267 175Z"],
  "h": [447, "M413 351V12Q413 7 409.5 3.5Q406 0 401 0H284Q279 0 275.5 3.5Q272 7 272 12V340Q272 369 260.5 385.0Q249 401 227 401Q204 401 191.5 384.5Q179 368 179 338V12Q179 7 175.5 3.5Q172 0 167 0H50Q45 0 41.5 3.5Q38 7 38 12V688Q38 693 41.5 696.5Q45 700 50 700H167Q172 700 175.5 696.5Q179 693 179 688V483Q179 480 181.5 480.0Q184 480 188 484Q220 522 277 522Q345 522 379.0 477.0Q413 432 413 351Z"],
  "i": [219, "M30 651Q30 686 52.0 708.0Q74 730 109 730Q144 730 165.5 708.0Q187 686 187 651Q187 617 165.0 594.5Q143 572 109 572Q75 572 52.5 594.5Q30 617 30 651ZM40 12V502Q40 507 43.5 510.5Q47 514 52 514H169Q174 514 177.5 510.5Q181 507 181 502V12Q181 7 177.5 3.5Q174 0 169 0H52Q47 0 43.5 3.5Q40 7 40 12Z"],
  "j": [217, "M29 651Q29 686 51.0 708.0Q73 730 108 730Q143 730 165.0 708.0Q187 686 187 651Q187 617 164.5 594.5Q142 572 108 572Q74 572 51.5 594.5Q29 617 29 651ZM-56 -192V-95Q-56 -83 -43 -84Q2 -85 20.0 -63.5Q38 -42 38 0V502Q38 507 41.5 510.5Q45 514 50 514H167Q172 514 175.5 510.5Q179 507 179 502V0Q179 -75 165.5 -117.0Q152 -159 104.0 -182.0Q56 -205 -44 -204Q-56 -204 -56 -192Z"],
  "k": [449, "M38 12V688Q38 693 41.5 696.5Q45 700 50 700H167Q172 700 175.5 696.5Q179 693 179 688V357Q179 353 181.0 352.5Q183 352 185 355L272 506Q276 514 287 514H407Q414 514 416.5 510.0Q419 506 415 500L307 332Q305 328 306 325L428 14Q429 12 429 9Q429 0 418 0H297Q287 0 284 10L220 208Q219 211 217.0 211.5Q215 212 214 209L181 157Q179 153 179 151V12Q179 7 175.5 3.5Q172 0 167 0H50Q45 0 41.5 3.5Q38 7 38 12Z"],
  "l": [209, "M34 12V688Q34 693 37.5 696.5Q41 700 46 700H163Q168 700 171.5 696.5Q175 693 175 688V12Q175 7 171.5 3.5Q168 0 163 0H46Q41 0 37.5 3.5Q34 7 34 12Z"],
  "m": [675, "M641 347V12Q641 7 637.5 3.5Q634 0 629 0H512Q507 0 503.5 3.5Q500 7 500 12V338Q500 368 488.0 384.5Q476 401 456 401Q434 401 421.5 384.5Q409 368 409 338V12Q409 7 405.5 3.5Q402 0 397 0H281Q276 0 272.5 3.5Q269 7 269 12V338Q269 368 257.0 384.5Q245 401 225 401Q203 401 190.5 384.5Q178 368 178 338V12Q178 7 174.5 3.5Q171 0 166 0H49Q44 0 40.5 3.5Q37 7 37 12V502Q37 507 40.5 510.5Q44 514 49 514H166Q171 514 174.5 510.5Q178 507 178 502V489Q178 486 180.0 485.0Q182 484 184 486Q204 506 228.0 514.0Q252 522 274 522Q352 522 386 460L388 459Q391 459 395 465Q416 497 445.5 509.5Q475 522 505 522Q573 522 607.0 476.0Q641 430 641 347Z"],
  "n": [447, "M413 351V12Q413 7 409.5 3.5Q406 0 401 0H284Q279 0 275.5 3.5Q272 7 272 12V340Q272 369 260.5 385.0Q249 401 227 401Q204 401 191.5 384.5Q179 368 179 338V12Q179 7 175.5 3.5Q172 0 167 0H50Q45 0 41.5 3.5Q38 7 38 12V502Q38 507 41.5 510.5Q45 514 50 514H167Q172 514 175.5 510.5Q179 507 179 502V483Q179 480 181.5 480.0Q184 480 188 484Q220 522 277 522Q345 522 379.0 477.0Q413 432 413 351Z"],
  "o": [442, "M31 160V354Q31 430 82.0 476.0Q133 522 221 522Q310 522 361.0 476.0Q412 430 412 354V160Q412 82 361.5 37.0Q311 -8 221 -8Q132 -8 81.5 37.0Q31 82 31 160ZM271 171V344Q271 369 257.0 385.0Q243 401 221 401Q199 401 185.5 385.0Q172 369 172 344V171Q172 146 185.5 130.0Q199 114 221 114Q243 114 257.0 130.0Q271 146 271 171Z"],
  "p": [448, "M418 355V160Q418 79 382.0 35.5Q346 -8 278 -8Q256 -8 232.0 0.5Q208 9 188 31Q186 34 184.0 33.0Q182 32 182 29V-174Q182 -179 178.5 -182.5Q175 -186 170 -186H53Q48 -186 44.5 -182.5Q41 -179 41 -174V502Q41 507 44.5 510.5Q48 514 53 514H170Q175 514 178.5 510.5Q182 507 182 502V486Q182 484 184 484Q188 484 192 489Q226 522 278 522Q347 522 382.5 477.5Q418 433 418 355ZM229 402Q208 402 195.0 386.0Q182 370 182 344V171Q182 145 195.0 129.0Q208 113 229 113Q251 113 264.0 129.0Q277 145 277 171V344Q277 370 264.0 386.0Q251 402 229 402Z"],
  "q": [448, "M278 514H395Q400 514 403.5 510.5Q407 507 407 502V-174Q407 -179 403.5 -182.5Q400 -186 395 -186H278Q273 -186 269.5 -182.5Q266 -179 266 -174V29Q266 32 264.0 32.5Q262 33 260 31Q240 9 216.0 0.5Q192 -8 170 -8Q102 -8 66.5 35.5Q31 79 31 160V355Q31 433 66.0 477.5Q101 522 170 522Q225 522 260 485Q262 483 264.0 483.5Q266 484 266 487V502Q266 507 269.5 510.5Q273 514 278 514ZM266 158V357Q263 377 250.0 389.5Q237 402 219 402Q198 402 185.0 386.0Q172 370 172 344V171Q172 145 185.0 129.0Q198 113 219 113Q237 113 250.0 125.5Q263 138 266 158Z"],
  "r": [324, "M310 510Q318 505 316 495L297 378Q296 367 283 370Q272 374 256 374Q241 374 230 370Q207 366 193.0 342.5Q179 319 179 288V13Q179 8 175.5 4.5Q172 1 167 1H50Q45 1 41.5 4.5Q38 8 38 13V502Q38 507 41.5 510.5Q45 514 50 514H167Q172 514 175.5 510.5Q179 507 179 502V463Q179 459 180.5 458.5Q182 458 184 461Q211 520 268 520Q295 520 310 510Z"],
  "s": [412, "M24 142V149Q24 154 27.5 157.5Q31 161 36 161H146Q151 161 154.5 157.5Q158 154 158 149V146Q158 125 173.0 111.5Q188 98 210 98Q230 98 241.5 109.5Q253 121 253 139Q253 161 234.0 173.5Q215 186 191.5 194.5Q168 203 159 206Q104 226 66.5 261.5Q29 297 29 364Q29 437 77.0 479.0Q125 521 205 521Q288 521 336.5 477.0Q385 433 385 358Q385 353 381.5 349.5Q378 346 373 346H266Q261 346 257.5 349.5Q254 353 254 358V366Q254 386 241.5 398.5Q229 411 209 411Q188 411 176.0 397.5Q164 384 164 366Q164 342 184.5 328.5Q205 315 247 299Q290 283 320.5 266.5Q351 250 373.0 219.5Q395 189 395 143Q395 74 344.5 33.5Q294 -7 210 -7Q125 -7 74.5 33.5Q24 74 24 142Z"],
  "t": [291, "M260 415H204Q199 415 199 410V172Q199 143 210.0 132.0Q221 121 243 122H250Q255 122 258.5 118.5Q262 115 262 110V12Q262 7 258.5 3.5Q255 0 250 0H210Q137 0 100.0 24.5Q63 49 63 118V410Q63 415 58 415H25Q20 415 16.5 418.5Q13 422 13 427V502Q13 507 16.5 510.5Q20 514 25 514H58Q63 514 63 519V630Q63 635 66.5 638.5Q70 642 75 642H187Q192 642 195.5 638.5Q199 635 199 630V519Q199 514 204 514H260Q265 514 268.5 510.5Q272 507 272 502V427Q272 422 268.5 418.5Q265 415 260 415Z"],
  "u": [447, "M280 514H397Q402 514 405.5 510.5Q409 507 409 502V12Q409 7 405.5 3.5Q402 0 397 0H280Q275 0 271.5 3.5Q268 7 268 12V29Q268 32 266.0 33.0Q264 34 262 31Q247 10 224.5 1.5Q202 -7 172 -7Q112 -7 73.0 29.5Q34 66 34 142V502Q34 507 37.5 510.5Q41 514 46 514H163Q168 514 171.5 510.5Q175 507 175 502V173Q175 144 186.5 128.5Q198 113 220 113Q242 113 255.0 130.0Q268 147 268 176V502Q268 507 271.5 510.5Q275 514 280 514Z"],
  "v": [436, "M137 10 16 502V506Q16 515 27 515H156Q168 515 169 504L215 229Q216 226 218.0 226.0Q220 226 221 229L266 504Q267 515 279 515L408 513Q422 513 419 500L299 10Q296 0 285 0H151Q140 0 137 10Z"],
  "w": [613, "M124 11 16 502V506Q16 515 27 515H138Q150 515 151 504L194 230Q195 227 197.0 227.0Q199 227 200 230L244 504Q245 515 257 515H356Q368 515 369 504L416 229Q417 226 419.0 226.5Q421 227 422 230L464 504Q465 515 477 515L587 513Q600 513 597 500L490 11Q488 0 477 0H363Q351 0 350 11L307 265Q306 268 304.0 268.0Q302 268 301 265L260 11Q259 0 247 0H137Q126 0 124 11Z"],
  "x": [439, "M17 14 131 254Q132 257 131 260L17 500Q15 504 15 506Q15 514 26 514H154Q164 514 168 505L217 392Q220 386 223 392L272 505Q276 514 286 514H413Q420 514 422.5 510.5Q425 507 422 500L308 260Q307 257 308 254L422 14Q424 10 424 8Q424 0 413 0H286Q275 0 272 9L223 126Q220 134 217 126L168 9Q165 0 154 0H26Q19 0 16.5 3.5Q14 7 17 14Z"],
  "y": [423, "M32 -187V-95Q32 -83 41 -83Q93 -82 115.0 -66.5Q137 -51 140 -3L139 3L13 502V506Q13 515 24 515H150Q162 515 163 504L209 207Q210 203 212.0 203.0Q214 203 215 207L259 504Q260 515 272 515L398 513Q412 513 409 500L277 -19Q257 -92 234.5 -128.5Q212 -165 168.5 -182.0Q125 -199 43 -199H38Q36 -199 34.0 -195.5Q32 -192 32 -187Z"],
  "z": [373, "M18 12V120Q18 128 22 135L178 381Q181 387 175 387H36Q31 387 27.5 390.5Q24 394 24 399V502Q24 507 27.5 510.5Q31 514 36 514H337Q342 514 345.5 510.5Q349 507 349 502V395Q349 387 345 380L183 134Q180 128 186 128H343Q348 128 351.5 124.5Q355 121 355 116V12Q355 7 351.5 3.5Q348 0 343 0H30Q25 0 21.5 3.5Q18 7 18 12Z"],
  "\xC0": [482, "M325 11 309 107Q309 112 303 112H176Q170 112 170 107L154 11Q153 0 141 0H24Q11 0 14 13L161 689Q163 700 174 700H309Q320 700 322 689L468 13L469 9Q469 0 458 0H338Q326 0 325 11ZM194 221H284Q289 221 288 226L241 499Q240 502 238.0 502.0Q236 502 235 499L190 226Q190 221 194 221ZM287 770Q287 762 276 762H201Q193 762 187 769L111 871Q108 876 108 879Q108 886 118 886H211Q221 886 225 878L285 776Z"],
  "\xC1": [482, "M325 11 309 107Q309 112 303 112H176Q170 112 170 107L154 11Q153 0 141 0H24Q11 0 14 13L161 689Q163 700 174 700H309Q320 700 322 689L468 13L469 9Q469 0 458 0H338Q326 0 325 11ZM194 221H284Q289 221 288 226L241 499Q240 502 238.0 502.0Q236 502 235 499L190 226Q190 221 194 221ZM178 776 237 878Q241 886 252 886H345Q355 886 355 879Q355 876 352 871L275 769Q269 762 261 762H187Q180 762 177.0 766.0Q174 770 178 776Z"],
  "\xC2": [482, "M325 11 309 107Q309 112 303 112H176Q170 112 170 107L154 11Q153 0 141 0H24Q11 0 14 13L161 689Q163 700 174 700H309Q320 700 322 689L468 13L469 9Q469 0 458 0H338Q326 0 325 11ZM194 221H284Q289 221 288 226L241 499Q240 502 238.0 502.0Q236 502 235 499L190 226Q190 221 194 221ZM98 774 161 878Q165 886 175 886H304Q313 886 318 878L384 774Q386 768 386 767Q386 760 376 760H288Q278 760 274 769L244 825Q241 830 238 825L208 769Q203 760 193 760H106Q99 760 96.5 763.5Q94 767 98 774Z"],
  "\xC3": [482, "M325 11 309 107Q309 112 303 112H176Q170 112 170 107L154 11Q153 0 141 0H24Q11 0 14 13L161 689Q163 700 174 700H309Q320 700 322 689L468 13L469 9Q469 0 458 0H338Q326 0 325 11ZM194 221H284Q289 221 288 226L241 499Q240 502 238.0 502.0Q236 502 235 499L190 226Q190 221 194 221ZM254 790Q245 794 233.5 801.0Q222 808 212 808Q190 808 176 786Q169 776 159 782L117 812Q109 818 112 828Q125 863 148.5 880.0Q172 897 200 897Q230 897 264 874Q266 872 274.0 867.0Q282 862 289.5 859.0Q297 856 305 856Q328 856 341 876Q348 888 358 881L398 853Q403 850 403 844Q403 838 398 830Q381 800 356.5 786.0Q332 772 308 772Q287 772 254 790Z"],
  "\xC4": [482, "M325 11 309 107Q309 112 303 112H176Q170 112 170 107L154 11Q153 0 141 0H24Q11 0 14 13L161 689Q163 700 174 700H309Q320 700 322 689L468 13L469 9Q469 0 458 0H338Q326 0 325 11ZM194 221H284Q289 221 288 226L241 499Q240 502 238.0 502.0Q236 502 235 499L190 226Q190 221 194 221ZM254 837Q254 872 276.0 894.0Q298 916 333 916Q368 916 390.0 894.0Q412 872 412 837Q412 803 389.5 780.5Q367 758 333 758Q299 758 276.5 780.5Q254 803 254 837ZM70 837Q70 872 92.0 894.0Q114 916 149 916Q184 916 206.0 894.0Q228 872 228 837Q228 803 205.5 780.5Q183 758 149 758Q115 758 92.5 780.5Q70 803 70 837Z"],
  "\xC5": [482, "M325 11 309 107Q309 112 303 112H176Q170 112 170 107L154 11Q153 0 141 0H24Q11 0 14 13L161 689Q163 700 174 700H309Q320 700 322 689L468 13L469 9Q469 0 458 0H338Q326 0 325 11ZM194 221H284Q289 221 288 226L241 499Q240 502 238.0 502.0Q236 502 235 499L190 226Q190 221 194 221ZM119 873Q119 926 154.5 961.5Q190 997 242 997Q294 997 330.0 961.5Q366 926 366 873Q366 821 330.0 785.0Q294 749 242 749Q190 749 154.5 784.5Q119 820 119 873ZM292 873Q292 895 277.0 909.5Q262 924 242 924Q222 924 207.5 909.5Q193 895 193 873Q193 852 207.5 837.5Q222 823 242 823Q262 823 277.0 837.5Q292 852 292 873Z"],
  "\xC6": [755, "M716 579H508Q503 579 503 574V416Q503 411 508 411H627Q632 411 635.5 407.5Q639 404 639 399V302Q639 297 635.5 293.5Q632 290 627 290H508Q503 290 503 285V126Q503 121 508 121H716Q721 121 724.5 117.5Q728 114 728 109V12Q728 7 724.5 3.5Q721 0 716 0H373Q368 0 364.5 3.5Q361 7 361 12V107Q361 112 356 112H207Q204 112 202 108L164 9Q161 0 150 0H26Q19 0 17.0 4.0Q15 8 17 14L298 691Q301 700 312 700H716Q721 700 724.5 696.5Q728 693 728 688V591Q728 586 724.5 582.5Q721 579 716 579ZM252 221H356Q361 221 361 226L362 506Q362 510 360.0 510.0Q358 510 356 507L248 227Q247 221 252 221Z"],
  "\xC7": [464, "M421 490 304 485Q292 485 292 496V522Q292 551 276.0 569.0Q260 587 233 587Q207 587 191.0 569.0Q175 551 175 522V177Q175 148 191.0 130.5Q207 113 233 113Q260 113 276.0 130.5Q292 148 292 177V204Q292 209 295.5 212.5Q299 216 304 216L421 211Q426 211 429.5 207.5Q433 204 433 199V189Q433 113 393.5 62.0Q354 11 285 -3Q279 -5 283 -9Q319 -49 319 -97Q319 -110 316 -123Q308 -157 284.5 -171.0Q261 -185 230 -185Q204 -185 183 -178Q174 -175 175 -164L181 -118Q182 -107 195 -109Q209 -111 219.0 -102.5Q229 -94 229 -76Q229 -44 188 -5L182 -2Q114 12 74.0 62.5Q34 113 34 189V513Q34 602 88.5 655.0Q143 708 233 708Q324 708 378.5 655.0Q433 602 433 513V502Q433 497 429.5 493.5Q426 490 421 490Z"],
  "\xC8": [438, "M399 579H190Q185 579 185 574V416Q185 411 190 411H310Q315 411 318.5 407.5Q322 404 322 399V302Q322 297 318.5 293.5Q315 290 310 290H190Q185 290 185 285V126Q185 121 190 121H399Q404 121 407.5 117.5Q411 114 411 109V12Q411 7 407.5 3.5Q404 0 399 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H399Q404 700 407.5 696.5Q411 693 411 688V591Q411 586 407.5 582.5Q404 579 399 579ZM274 770Q274 762 263 762H188Q180 762 174 769L98 871Q95 876 95 879Q95 886 105 886H198Q208 886 212 878L272 776Z"],
  "\xC9": [438, "M399 579H190Q185 579 185 574V416Q185 411 190 411H310Q315 411 318.5 407.5Q322 404 322 399V302Q322 297 318.5 293.5Q315 290 310 290H190Q185 290 185 285V126Q185 121 190 121H399Q404 121 407.5 117.5Q411 114 411 109V12Q411 7 407.5 3.5Q404 0 399 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H399Q404 700 407.5 696.5Q411 693 411 688V591Q411 586 407.5 582.5Q404 579 399 579ZM165 776 224 878Q228 886 239 886H332Q342 886 342 879Q342 876 339 871L262 769Q256 762 248 762H174Q167 762 164.0 766.0Q161 770 165 776Z"],
  "\xCA": [438, "M399 579H190Q185 579 185 574V416Q185 411 190 411H310Q315 411 318.5 407.5Q322 404 322 399V302Q322 297 318.5 293.5Q315 290 310 290H190Q185 290 185 285V126Q185 121 190 121H399Q404 121 407.5 117.5Q411 114 411 109V12Q411 7 407.5 3.5Q404 0 399 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H399Q404 700 407.5 696.5Q411 693 411 688V591Q411 586 407.5 582.5Q404 579 399 579ZM85 774 148 878Q152 886 162 886H291Q300 886 305 878L371 774Q373 768 373 767Q373 760 363 760H275Q265 760 261 769L231 825Q228 830 225 825L195 769Q190 760 180 760H93Q86 760 83.5 763.5Q81 767 85 774Z"],
  "\xCB": [438, "M399 579H190Q185 579 185 574V416Q185 411 190 411H310Q315 411 318.5 407.5Q322 404 322 399V302Q322 297 318.5 293.5Q315 290 310 290H190Q185 290 185 285V126Q185 121 190 121H399Q404 121 407.5 117.5Q411 114 411 109V12Q411 7 407.5 3.5Q404 0 399 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H399Q404 700 407.5 696.5Q411 693 411 688V591Q411 586 407.5 582.5Q404 579 399 579ZM241 837Q241 872 263.0 894.0Q285 916 320 916Q355 916 377.0 894.0Q399 872 399 837Q399 803 376.5 780.5Q354 758 320 758Q286 758 263.5 780.5Q241 803 241 837ZM57 837Q57 872 79.0 894.0Q101 916 136 916Q171 916 193.0 894.0Q215 872 215 837Q215 803 192.5 780.5Q170 758 136 758Q102 758 79.5 780.5Q57 803 57 837Z"],
  "\xCC": [230, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12ZM161 770Q161 762 150 762H75Q67 762 61 769L-15 871Q-18 876 -18 879Q-18 886 -8 886H85Q95 886 99 878L159 776Z"],
  "\xCD": [230, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12ZM51 776 110 878Q114 886 125 886H218Q228 886 228 879Q228 876 225 871L148 769Q142 762 134 762H60Q53 762 50.0 766.0Q47 770 51 776Z"],
  "\xCE": [230, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12ZM-29 774 34 878Q38 886 48 886H177Q186 886 191 878L257 774Q259 768 259 767Q259 760 249 760H161Q151 760 147 769L117 825Q114 830 111 825L81 769Q76 760 66 760H-21Q-28 760 -30.5 763.5Q-33 767 -29 774Z"],
  "\xCF": [230, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12ZM127 837Q127 872 149.0 894.0Q171 916 206 916Q241 916 263.0 894.0Q285 872 285 837Q285 803 262.5 780.5Q240 758 206 758Q172 758 149.5 780.5Q127 803 127 837ZM-57 837Q-57 872 -35.0 894.0Q-13 916 22 916Q57 916 79.0 894.0Q101 872 101 837Q101 803 78.5 780.5Q56 758 22 758Q-12 758 -34.5 780.5Q-57 803 -57 837Z"],
  "\xD0": [506, "M469 506V194Q469 106 414.0 53.0Q359 0 268 0H87Q82 0 78.5 3.5Q75 7 75 12V321Q75 326 70 326H56Q51 326 47.5 329.5Q44 333 44 338V395Q44 400 47.5 403.5Q51 407 56 407H70Q75 407 75 412V688Q75 693 78.5 696.5Q82 700 87 700H268Q359 700 414.0 647.0Q469 594 469 506ZM328 497Q328 534 310.5 556.5Q293 579 264 579H221Q216 579 216 574V412Q216 407 221 407H258Q263 407 266.5 403.5Q270 400 270 395V338Q270 333 266.5 329.5Q263 326 258 326H221Q216 326 216 321V126Q216 121 221 121L265 122Q292 123 309.5 144.5Q327 166 328 203Z"],
  "\xD1": [514, "M342 700H458Q463 700 466.5 696.5Q470 693 470 688V12Q470 7 466.5 3.5Q463 0 458 0H326Q316 0 313 10L189 397Q188 400 185.5 399.5Q183 399 183 396L184 12Q184 7 180.5 3.5Q177 0 172 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H187Q197 700 200 690L325 303Q326 300 328.5 300.5Q331 301 331 304L330 688Q330 693 333.5 696.5Q337 700 342 700ZM269 792Q260 796 248.5 803.0Q237 810 227 810Q205 810 191 788Q184 778 174 784L132 814Q124 820 127 830Q140 865 163.5 882.0Q187 899 215 899Q245 899 279 876Q281 874 289.0 869.0Q297 864 304.5 861.0Q312 858 320 858Q343 858 356 878Q363 890 373 883L413 855Q418 852 418 846Q418 840 413 832Q396 802 371.5 788.0Q347 774 323 774Q302 774 269 792Z"],
  "\xD2": [473, "M34 190V510Q34 600 89.0 654.0Q144 708 236 708Q328 708 383.5 654.0Q439 600 439 510V190Q439 100 383.5 46.0Q328 -8 236 -8Q144 -8 89.0 46.0Q34 100 34 190ZM298 184V516Q298 548 281.0 567.5Q264 587 236 587Q208 587 191.5 567.5Q175 548 175 516V184Q175 152 191.5 132.5Q208 113 236 113Q264 113 281.0 132.5Q298 152 298 184ZM282 769Q282 761 271 761H196Q188 761 182 768L106 870Q103 875 103 878Q103 885 113 885H206Q216 885 220 877L280 775Z"],
  "\xD3": [473, "M34 190V510Q34 600 89.0 654.0Q144 708 236 708Q328 708 383.5 654.0Q439 600 439 510V190Q439 100 383.5 46.0Q328 -8 236 -8Q144 -8 89.0 46.0Q34 100 34 190ZM298 184V516Q298 548 281.0 567.5Q264 587 236 587Q208 587 191.5 567.5Q175 548 175 516V184Q175 152 191.5 132.5Q208 113 236 113Q264 113 281.0 132.5Q298 152 298 184ZM173 775 232 877Q236 885 247 885H340Q350 885 350 878Q350 875 347 870L270 768Q264 761 256 761H182Q175 761 172.0 765.0Q169 769 173 775Z"],
  "\xD4": [473, "M34 190V510Q34 600 89.0 654.0Q144 708 236 708Q328 708 383.5 654.0Q439 600 439 510V190Q439 100 383.5 46.0Q328 -8 236 -8Q144 -8 89.0 46.0Q34 100 34 190ZM298 184V516Q298 548 281.0 567.5Q264 587 236 587Q208 587 191.5 567.5Q175 548 175 516V184Q175 152 191.5 132.5Q208 113 236 113Q264 113 281.0 132.5Q298 152 298 184ZM92 773 155 877Q159 885 169 885H298Q307 885 312 877L378 773Q380 767 380 766Q380 759 370 759H282Q272 759 268 768L238 824Q235 829 232 824L202 768Q197 759 187 759H100Q93 759 90.5 762.5Q88 766 92 773Z"],
  "\xD5": [473, "M34 190V510Q34 600 89.0 654.0Q144 708 236 708Q328 708 383.5 654.0Q439 600 439 510V190Q439 100 383.5 46.0Q328 -8 236 -8Q144 -8 89.0 46.0Q34 100 34 190ZM298 184V516Q298 548 281.0 567.5Q264 587 236 587Q208 587 191.5 567.5Q175 548 175 516V184Q175 152 191.5 132.5Q208 113 236 113Q264 113 281.0 132.5Q298 152 298 184ZM249 789Q240 793 228.5 800.0Q217 807 207 807Q185 807 171 785Q164 775 154 781L112 811Q104 817 107 827Q120 862 143.5 879.0Q167 896 195 896Q225 896 259 873Q261 871 269.0 866.0Q277 861 284.5 858.0Q292 855 300 855Q323 855 336 875Q343 887 353 880L393 852Q398 849 398 843Q398 837 393 829Q376 799 351.5 785.0Q327 771 303 771Q282 771 249 789Z"],
  "\xD6": [473, "M34 190V510Q34 600 89.0 654.0Q144 708 236 708Q328 708 383.5 654.0Q439 600 439 510V190Q439 100 383.5 46.0Q328 -8 236 -8Q144 -8 89.0 46.0Q34 100 34 190ZM298 184V516Q298 548 281.0 567.5Q264 587 236 587Q208 587 191.5 567.5Q175 548 175 516V184Q175 152 191.5 132.5Q208 113 236 113Q264 113 281.0 132.5Q298 152 298 184ZM248 836Q248 871 270.0 893.0Q292 915 327 915Q362 915 384.0 893.0Q406 871 406 836Q406 802 383.5 779.5Q361 757 327 757Q293 757 270.5 779.5Q248 802 248 836ZM64 836Q64 871 86.0 893.0Q108 915 143 915Q178 915 200.0 893.0Q222 871 222 836Q222 802 199.5 779.5Q177 757 143 757Q109 757 86.5 779.5Q64 802 64 836Z"],
  "\xD8": [554, "M448 692 414 619Q413 615 414 613Q438 568 438 510V190Q438 100 382.5 46.0Q327 -8 235 -8Q180 -8 136 13Q134 14 132.5 13.0Q131 12 130 10L105 -42Q103 -47 98.5 -49.0Q94 -51 89 -47L27 -8Q18 -2 23 8L56 82Q57 86 56 88Q33 132 33 190V510Q33 600 88.0 654.0Q143 708 235 708Q289 708 332 688Q337 686 339 691L363 742Q368 753 379 747L443 708Q453 702 448 692ZM297 516Q297 548 280.0 567.5Q263 587 235 587Q207 587 190.5 567.5Q174 548 174 516V184Q174 152 190.5 132.5Q207 113 235 113Q263 113 280.0 132.5Q297 152 297 184Z"],
  "\xD9": [479, "M41 199V688Q41 693 44.5 696.5Q48 700 53 700H170Q175 700 178.5 696.5Q182 693 182 688V185Q182 153 198.0 133.0Q214 113 240 113Q266 113 281.5 133.0Q297 153 297 185V688Q297 693 300.5 696.5Q304 700 309 700H426Q431 700 434.5 696.5Q438 693 438 688V199Q438 105 383.5 48.5Q329 -8 240 -8Q150 -8 95.5 48.5Q41 105 41 199ZM285 770Q285 762 274 762H199Q191 762 185 769L109 871Q106 876 106 879Q106 886 116 886H209Q219 886 223 878L283 776Z"],
  "\xDA": [479, "M41 199V688Q41 693 44.5 696.5Q48 700 53 700H170Q175 700 178.5 696.5Q182 693 182 688V185Q182 153 198.0 133.0Q214 113 240 113Q266 113 281.5 133.0Q297 153 297 185V688Q297 693 300.5 696.5Q304 700 309 700H426Q431 700 434.5 696.5Q438 693 438 688V199Q438 105 383.5 48.5Q329 -8 240 -8Q150 -8 95.5 48.5Q41 105 41 199ZM176 776 235 878Q239 886 250 886H343Q353 886 353 879Q353 876 350 871L273 769Q267 762 259 762H185Q178 762 175.0 766.0Q172 770 176 776Z"],
  "\xDB": [479, "M41 199V688Q41 693 44.5 696.5Q48 700 53 700H170Q175 700 178.5 696.5Q182 693 182 688V185Q182 153 198.0 133.0Q214 113 240 113Q266 113 281.5 133.0Q297 153 297 185V688Q297 693 300.5 696.5Q304 700 309 700H426Q431 700 434.5 696.5Q438 693 438 688V199Q438 105 383.5 48.5Q329 -8 240 -8Q150 -8 95.5 48.5Q41 105 41 199ZM96 774 159 878Q163 886 173 886H302Q311 886 316 878L382 774Q384 768 384 767Q384 760 374 760H286Q276 760 272 769L242 825Q239 830 236 825L206 769Q201 760 191 760H104Q97 760 94.5 763.5Q92 767 96 774Z"],
  "\xDC": [479, "M41 199V688Q41 693 44.5 696.5Q48 700 53 700H170Q175 700 178.5 696.5Q182 693 182 688V185Q182 153 198.0 133.0Q214 113 240 113Q266 113 281.5 133.0Q297 153 297 185V688Q297 693 300.5 696.5Q304 700 309 700H426Q431 700 434.5 696.5Q438 693 438 688V199Q438 105 383.5 48.5Q329 -8 240 -8Q150 -8 95.5 48.5Q41 105 41 199ZM252 837Q252 872 274.0 894.0Q296 916 331 916Q366 916 388.0 894.0Q410 872 410 837Q410 803 387.5 780.5Q365 758 331 758Q297 758 274.5 780.5Q252 803 252 837ZM68 837Q68 872 90.0 894.0Q112 916 147 916Q182 916 204.0 894.0Q226 872 226 837Q226 803 203.5 780.5Q181 758 147 758Q113 758 90.5 780.5Q68 803 68 837Z"],
  "\xDD": [474, "M166 13V273L165 279L25 686Q24 688 24 691Q24 700 35 700H158Q169 700 172 690L234 451Q235 448 237.0 448.0Q239 448 240 451L302 690Q305 700 316 700H439Q445 700 448.0 696.5Q451 693 449 686L308 279L307 273V13Q307 8 303.5 4.5Q300 1 295 1H178Q173 1 169.5 4.5Q166 8 166 13ZM174 776 233 878Q237 886 248 886H341Q351 886 351 879Q351 876 348 871L271 769Q265 762 257 762H183Q176 762 173.0 766.0Q170 770 174 776Z"],
  "\xDE": [465, "M444 347Q444 286 421.5 239.0Q399 192 358.0 166.5Q317 141 263 141H189Q184 141 184 136V12Q184 7 180.5 3.5Q177 0 172 0H55Q50 0 46.5 3.5Q43 7 43 12V688Q43 693 46.5 696.5Q50 700 55 700H172Q177 700 180.5 696.5Q184 693 184 688V565Q184 560 189 560H256Q311 560 354.0 533.5Q397 507 420.5 458.5Q444 410 444 347ZM303 345Q303 389 283.5 414.0Q264 439 233 439H189Q184 439 184 434V257Q184 252 189 252H233Q265 252 284.0 276.5Q303 301 303 345Z"],
  "\u0100": [482, "M325 11 309 107Q309 112 303 112H176Q170 112 170 107L154 11Q153 0 141 0H24Q11 0 14 13L161 689Q163 700 174 700H309Q320 700 322 689L468 13L469 9Q469 0 458 0H338Q326 0 325 11ZM194 221H284Q289 221 288 226L241 499Q240 502 238.0 502.0Q236 502 235 499L190 226Q190 221 194 221ZM127 779V851Q127 856 130.5 859.5Q134 863 139 863H335Q340 863 343.5 859.5Q347 856 347 851V779Q347 774 343.5 770.5Q340 767 335 767H139Q134 767 130.5 770.5Q127 774 127 779Z"],
  "\u0102": [482, "M325 11 309 107Q309 112 303 112H176Q170 112 170 107L154 11Q153 0 141 0H24Q11 0 14 13L161 689Q163 700 174 700H309Q320 700 322 689L468 13L469 9Q469 0 458 0H338Q326 0 325 11ZM194 221H284Q289 221 288 226L241 499Q240 502 238.0 502.0Q236 502 235 499L190 226Q190 221 194 221ZM122 841V843Q122 853 133 853H183Q195 853 196 841Q199 821 211.0 809.0Q223 797 241 797Q259 797 271.5 809.0Q284 821 287 841Q289 853 300 853H350Q362 853 362 841Q357 793 324.5 764.0Q292 735 241 735Q191 735 158.5 764.0Q126 793 122 841Z"],
  "\u0104": [482, "M325 11 309 107Q309 112 303 112H176Q170 112 170 107L154 11Q153 0 141 0H24Q11 0 14 13L161 689Q163 700 174 700H309Q320 700 322 689L468 13L469 9Q469 0 458 0H338Q326 0 325 11ZM194 221H284Q289 221 288 226L241 499Q240 502 238.0 502.0Q236 502 235 499L190 226Q190 221 194 221ZM470 -174Q470 -181 462 -184Q434 -191 414 -191Q376 -191 350.5 -171.0Q325 -151 325 -103Q325 -51 371 -6Q377 0 386 0H449Q459 0 459 -6Q459 -10 454 -15Q416 -51 416 -82Q416 -100 426.0 -108.0Q436 -116 450 -114H453Q463 -114 464 -124L470 -170Z"],
  "\u0106": [464, "M34 189V513Q34 602 88.5 655.0Q143 708 233 708Q324 708 378.5 655.0Q433 602 433 513V502Q433 497 429.5 493.5Q426 490 421 490L304 485Q292 485 292 496V522Q292 551 276.0 569.0Q260 587 233 587Q207 587 191.0 569.0Q175 551 175 522V177Q175 148 191.0 130.5Q207 113 233 113Q260 113 276.0 130.5Q292 148 292 177V204Q292 209 295.5 212.5Q299 216 304 216L421 211Q426 211 429.5 207.5Q433 204 433 199V189Q433 99 378.0 45.5Q323 -8 233 -8Q143 -8 88.5 45.5Q34 99 34 189ZM170 776 229 878Q233 886 244 886H337Q347 886 347 879Q347 876 344 871L267 769Q261 762 253 762H179Q172 762 169.0 766.0Q166 770 170 776Z"],
  "\u0108": [464, "M34 189V513Q34 602 88.5 655.0Q143 708 233 708Q324 708 378.5 655.0Q433 602 433 513V502Q433 497 429.5 493.5Q426 490 421 490L304 485Q292 485 292 496V522Q292 551 276.0 569.0Q260 587 233 587Q207 587 191.0 569.0Q175 551 175 522V177Q175 148 191.0 130.5Q207 113 233 113Q260 113 276.0 130.5Q292 148 292 177V204Q292 209 295.5 212.5Q299 216 304 216L421 211Q426 211 429.5 207.5Q433 204 433 199V189Q433 99 378.0 45.5Q323 -8 233 -8Q143 -8 88.5 45.5Q34 99 34 189ZM90 774 153 878Q157 886 167 886H296Q305 886 310 878L376 774Q378 768 378 767Q378 760 368 760H280Q270 760 266 769L236 825Q233 830 230 825L200 769Q195 760 185 760H98Q91 760 88.5 763.5Q86 767 90 774Z"],
  "\u010A": [464, "M34 189V513Q34 602 88.5 655.0Q143 708 233 708Q324 708 378.5 655.0Q433 602 433 513V502Q433 497 429.5 493.5Q426 490 421 490L304 485Q292 485 292 496V522Q292 551 276.0 569.0Q260 587 233 587Q207 587 191.0 569.0Q175 551 175 522V177Q175 148 191.0 130.5Q207 113 233 113Q260 113 276.0 130.5Q292 148 292 177V204Q292 209 295.5 212.5Q299 216 304 216L421 211Q426 211 429.5 207.5Q433 204 433 199V189Q433 99 378.0 45.5Q323 -8 233 -8Q143 -8 88.5 45.5Q34 99 34 189ZM155 837Q155 872 177.0 894.0Q199 916 234 916Q269 916 291.0 894.0Q313 872 313 837Q313 803 290.5 780.5Q268 758 234 758Q200 758 177.5 780.5Q155 803 155 837Z"],
  "\u010C": [464, "M34 189V513Q34 602 88.5 655.0Q143 708 233 708Q324 708 378.5 655.0Q433 602 433 513V502Q433 497 429.5 493.5Q426 490 421 490L304 485Q292 485 292 496V522Q292 551 276.0 569.0Q260 587 233 587Q207 587 191.0 569.0Q175 551 175 522V177Q175 148 191.0 130.5Q207 113 233 113Q260 113 276.0 130.5Q292 148 292 177V204Q292 209 295.5 212.5Q299 216 304 216L421 211Q426 211 429.5 207.5Q433 204 433 199V189Q433 99 378.0 45.5Q323 -8 233 -8Q143 -8 88.5 45.5Q34 99 34 189ZM93 879Q93 886 103 886H190Q201 886 205 877L235 821Q238 817 241 821L271 877Q276 886 285 886H373Q380 886 382.5 882.5Q385 879 381 872L315 768Q310 760 301 760H172Q162 760 158 768L95 872Q93 878 93 879Z"],
  "\u010E": [476, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H237Q328 700 383.0 647.0Q438 594 438 506V194Q438 106 383.0 53.0Q328 0 237 0H56Q51 0 47.5 3.5Q44 7 44 12ZM190 121 235 122Q262 123 279.0 145.0Q296 167 297 203V497Q297 535 280.0 557.0Q263 579 234 579H190Q185 579 185 574V126Q185 121 190 121ZM90 878Q90 885 100 885H187Q198 885 202 876L232 820Q235 816 238 820L268 876Q273 885 282 885H370Q377 885 379.5 881.5Q382 878 378 871L312 767Q307 759 298 759H169Q159 759 155 767L92 871Q90 877 90 878Z"],
  "\u0110": [506, "M469 506V194Q469 106 414.0 53.0Q359 0 268 0H87Q82 0 78.5 3.5Q75 7 75 12V321Q75 326 70 326H56Q51 326 47.5 329.5Q44 333 44 338V395Q44 400 47.5 403.5Q51 407 56 407H70Q75 407 75 412V688Q75 693 78.5 696.5Q82 700 87 700H268Q359 700 414.0 647.0Q469 594 469 506ZM328 497Q328 534 310.5 556.5Q293 579 264 579H221Q216 579 216 574V412Q216 407 221 407H258Q263 407 266.5 403.5Q270 400 270 395V338Q270 333 266.5 329.5Q263 326 258 326H221Q216 326 216 321V126Q216 121 221 121L265 122Q292 123 309.5 144.5Q327 166 328 203Z"],
  "\u0112": [438, "M399 579H190Q185 579 185 574V416Q185 411 190 411H310Q315 411 318.5 407.5Q322 404 322 399V302Q322 297 318.5 293.5Q315 290 310 290H190Q185 290 185 285V126Q185 121 190 121H399Q404 121 407.5 117.5Q411 114 411 109V12Q411 7 407.5 3.5Q404 0 399 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H399Q404 700 407.5 696.5Q411 693 411 688V591Q411 586 407.5 582.5Q404 579 399 579ZM114 779V851Q114 856 117.5 859.5Q121 863 126 863H322Q327 863 330.5 859.5Q334 856 334 851V779Q334 774 330.5 770.5Q327 767 322 767H126Q121 767 117.5 770.5Q114 774 114 779Z"],
  "\u0116": [438, "M399 579H190Q185 579 185 574V416Q185 411 190 411H310Q315 411 318.5 407.5Q322 404 322 399V302Q322 297 318.5 293.5Q315 290 310 290H190Q185 290 185 285V126Q185 121 190 121H399Q404 121 407.5 117.5Q411 114 411 109V12Q411 7 407.5 3.5Q404 0 399 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H399Q404 700 407.5 696.5Q411 693 411 688V591Q411 586 407.5 582.5Q404 579 399 579ZM150 837Q150 872 172.0 894.0Q194 916 229 916Q264 916 286.0 894.0Q308 872 308 837Q308 803 285.5 780.5Q263 758 229 758Q195 758 172.5 780.5Q150 803 150 837Z"],
  "\u0118": [438, "M399 579H190Q185 579 185 574V416Q185 411 190 411H310Q315 411 318.5 407.5Q322 404 322 399V302Q322 297 318.5 293.5Q315 290 310 290H190Q185 290 185 285V126Q185 121 190 121H399Q404 121 407.5 117.5Q411 114 411 109V12Q411 7 407.5 3.5Q404 0 399 0H273Q270 0 266 -2Q225 -43 225 -72Q225 -91 235.0 -99.5Q245 -108 259 -106H262Q272 -106 273 -115L279 -161V-165Q279 -172 271 -175Q250 -182 224 -182Q186 -182 160.5 -162.0Q135 -142 135 -94Q135 -46 171 -6Q173 -4 172.5 -2.0Q172 0 169 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H399Q404 700 407.5 696.5Q411 693 411 688V591Q411 586 407.5 582.5Q404 579 399 579Z"],
  "\u011A": [438, "M399 579H190Q185 579 185 574V416Q185 411 190 411H310Q315 411 318.5 407.5Q322 404 322 399V302Q322 297 318.5 293.5Q315 290 310 290H190Q185 290 185 285V126Q185 121 190 121H399Q404 121 407.5 117.5Q411 114 411 109V12Q411 7 407.5 3.5Q404 0 399 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H399Q404 700 407.5 696.5Q411 693 411 688V591Q411 586 407.5 582.5Q404 579 399 579ZM88 879Q88 886 98 886H185Q196 886 200 877L230 821Q233 817 236 821L266 877Q271 886 280 886H368Q375 886 377.5 882.5Q380 879 376 872L310 768Q305 760 296 760H167Q157 760 153 768L90 872Q88 878 88 879Z"],
  "\u011C": [467, "M34 181V519Q34 605 88.5 656.5Q143 708 233 708Q323 708 378.0 656.0Q433 604 433 518V480Q433 475 429.5 471.5Q426 468 421 468H304Q299 468 295.5 471.5Q292 475 292 480V520Q292 550 276.0 568.5Q260 587 233 587Q207 587 191.0 568.5Q175 550 175 520V180Q175 150 191.0 131.5Q207 113 233 113Q260 113 276.0 131.5Q292 150 292 180V260Q292 265 287 265H243Q238 265 234.5 268.5Q231 272 231 277V366Q231 371 234.5 374.5Q238 378 243 378H421Q426 378 429.5 374.5Q433 371 433 366V181Q433 95 378.0 43.5Q323 -8 233 -8Q143 -8 88.5 43.5Q34 95 34 181ZM90 774 153 878Q157 886 167 886H296Q305 886 310 878L376 774Q378 768 378 767Q378 760 368 760H280Q270 760 266 769L236 825Q233 830 230 825L200 769Q195 760 185 760H98Q91 760 88.5 763.5Q86 767 90 774Z"],
  "\u011E": [467, "M34 181V519Q34 605 88.5 656.5Q143 708 233 708Q323 708 378.0 656.0Q433 604 433 518V480Q433 475 429.5 471.5Q426 468 421 468H304Q299 468 295.5 471.5Q292 475 292 480V520Q292 550 276.0 568.5Q260 587 233 587Q207 587 191.0 568.5Q175 550 175 520V180Q175 150 191.0 131.5Q207 113 233 113Q260 113 276.0 131.5Q292 150 292 180V260Q292 265 287 265H243Q238 265 234.5 268.5Q231 272 231 277V366Q231 371 234.5 374.5Q238 378 243 378H421Q426 378 429.5 374.5Q433 371 433 366V181Q433 95 378.0 43.5Q323 -8 233 -8Q143 -8 88.5 43.5Q34 95 34 181ZM114 841V843Q114 853 125 853H175Q187 853 188 841Q191 821 203.0 809.0Q215 797 233 797Q251 797 263.5 809.0Q276 821 279 841Q281 853 292 853H342Q354 853 354 841Q349 793 316.5 764.0Q284 735 233 735Q183 735 150.5 764.0Q118 793 114 841Z"],
  "\u0120": [467, "M34 181V519Q34 605 88.5 656.5Q143 708 233 708Q323 708 378.0 656.0Q433 604 433 518V480Q433 475 429.5 471.5Q426 468 421 468H304Q299 468 295.5 471.5Q292 475 292 480V520Q292 550 276.0 568.5Q260 587 233 587Q207 587 191.0 568.5Q175 550 175 520V180Q175 150 191.0 131.5Q207 113 233 113Q260 113 276.0 131.5Q292 150 292 180V260Q292 265 287 265H243Q238 265 234.5 268.5Q231 272 231 277V366Q231 371 234.5 374.5Q238 378 243 378H421Q426 378 429.5 374.5Q433 371 433 366V181Q433 95 378.0 43.5Q323 -8 233 -8Q143 -8 88.5 43.5Q34 95 34 181ZM155 837Q155 872 177.0 894.0Q199 916 234 916Q269 916 291.0 894.0Q313 872 313 837Q313 803 290.5 780.5Q268 758 234 758Q200 758 177.5 780.5Q155 803 155 837Z"],
  "\u0122": [467, "M34 181V519Q34 605 88.5 656.5Q143 708 233 708Q323 708 378.0 656.0Q433 604 433 518V480Q433 475 429.5 471.5Q426 468 421 468H304Q299 468 295.5 471.5Q292 475 292 480V520Q292 550 276.0 568.5Q260 587 233 587Q207 587 191.0 568.5Q175 550 175 520V180Q175 150 191.0 131.5Q207 113 233 113Q260 113 276.0 131.5Q292 150 292 180V260Q292 265 287 265H243Q238 265 234.5 268.5Q231 272 231 277V366Q231 371 234.5 374.5Q238 378 243 378H421Q426 378 429.5 374.5Q433 371 433 366V181Q433 95 378.0 43.5Q323 -8 233 -8Q143 -8 88.5 43.5Q34 95 34 181ZM142 -168 201 -66Q205 -58 216 -58H309Q319 -58 319 -65Q319 -68 316 -73L239 -175Q233 -182 225 -182H151Q144 -182 141.0 -178.0Q138 -174 142 -168Z"],
  "\u0124": [480, "M307 700H424Q429 700 432.5 696.5Q436 693 436 688V12Q436 7 432.5 3.5Q429 0 424 0H307Q302 0 298.5 3.5Q295 7 295 12V285Q295 290 290 290H190Q185 290 185 285V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V416Q185 411 190 411H290Q295 411 295 416V688Q295 693 298.5 696.5Q302 700 307 700ZM95 775 158 879Q162 887 172 887H301Q310 887 315 879L381 775Q383 769 383 768Q383 761 373 761H285Q275 761 271 770L241 826Q238 831 235 826L205 770Q200 761 190 761H103Q96 761 93.5 764.5Q91 768 95 775Z"],
  "\u0126": [480, "M484 591V519Q484 514 480.5 510.5Q477 507 472 507H441Q436 507 436 502V12Q436 7 432.5 3.5Q429 0 424 0H307Q302 0 298.5 3.5Q295 7 295 12V285Q295 290 290 290H190Q185 290 185 285V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12V502Q44 507 39 507H9Q4 507 0.5 510.5Q-3 514 -3 519V591Q-3 596 0.5 599.5Q4 603 9 603H39Q44 603 44 608V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V608Q185 603 190 603H290Q295 603 295 608V688Q295 693 298.5 696.5Q302 700 307 700H424Q429 700 432.5 696.5Q436 693 436 688V608Q436 603 441 603H472Q477 603 480.5 599.5Q484 596 484 591ZM295 416V502Q295 507 290 507H190Q185 507 185 502V416Q185 411 190 411H290Q295 411 295 416Z"],
  "\u0128": [230, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12ZM128 790Q119 794 107.5 801.0Q96 808 86 808Q64 808 50 786Q43 776 33 782L-9 812Q-17 818 -14 828Q-1 863 22.5 880.0Q46 897 74 897Q104 897 138 874Q140 872 148.0 867.0Q156 862 163.5 859.0Q171 856 179 856Q202 856 215 876Q222 888 232 881L272 853Q277 850 277 844Q277 838 272 830Q255 800 230.5 786.0Q206 772 182 772Q161 772 128 790Z"],
  "\u012A": [230, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12ZM1 779V851Q1 856 4.5 859.5Q8 863 13 863H209Q214 863 217.5 859.5Q221 856 221 851V779Q221 774 217.5 770.5Q214 767 209 767H13Q8 767 4.5 770.5Q1 774 1 779Z"],
  "\u012E": [218, "M39 12V688Q39 693 42.5 696.5Q46 700 51 700H168Q173 700 176.5 696.5Q180 693 180 688V12Q180 7 176.5 3.5Q173 0 168 0H51Q46 0 42.5 3.5Q39 7 39 12ZM180 -173Q180 -181 171 -184Q143 -191 124 -191Q87 -191 61.0 -171.0Q35 -151 35 -103Q35 -51 81 -6Q87 0 96 0H159Q168 0 168 -6Q168 -11 163 -15Q126 -52 126 -81Q126 -100 135.5 -108.0Q145 -116 160 -114H163Q173 -114 174 -124L180 -170Z"],
  "\u0130": [230, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12ZM36 837Q36 872 58.0 894.0Q80 916 115 916Q150 916 172.0 894.0Q194 872 194 837Q194 803 171.5 780.5Q149 758 115 758Q81 758 58.5 780.5Q36 803 36 837Z"],
  "\u0134": [452, "M14 180V249Q14 254 17.5 257.5Q21 261 26 261H143Q148 261 151.5 257.5Q155 254 155 249V178Q155 149 170.0 131.0Q185 113 210 113Q236 113 251.5 131.0Q267 149 267 178V688Q267 693 270.5 696.5Q274 700 279 700H396Q401 700 404.5 696.5Q408 693 408 688V180Q408 95 353.5 43.5Q299 -8 210 -8Q122 -8 68.0 43.5Q14 95 14 180ZM191 775 254 879Q258 887 268 887H397Q406 887 411 879L477 775Q479 769 479 768Q479 761 469 761H381Q371 761 367 770L337 826Q334 831 331 826L301 770Q296 761 286 761H199Q192 761 189.5 764.5Q187 768 191 775Z"],
  "\u0136": [491, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V436Q185 432 187.5 431.5Q190 431 191 435L320 691Q325 700 334 700H458Q465 700 467.5 696.5Q470 693 467 686L319 398Q318 394 318 392L475 14Q476 12 476 8Q476 0 466 0H341Q330 0 327 9L223 271Q222 274 220.0 273.5Q218 273 216 271L187 219Q185 215 185 213V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12ZM175 -160 234 -58Q238 -50 249 -50H342Q352 -50 352 -57Q352 -60 349 -65L272 -167Q266 -174 258 -174H184Q177 -174 174.0 -170.0Q171 -166 175 -160Z"],
  "\u0139": [426, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V126Q185 121 190 121H400Q405 121 408.5 117.5Q412 114 412 109V12Q412 7 408.5 3.5Q405 0 400 0H56Q51 0 47.5 3.5Q44 7 44 12ZM54 776 113 878Q117 886 128 886H221Q231 886 231 879Q231 876 228 871L151 769Q145 762 137 762H63Q56 762 53.0 766.0Q50 770 54 776Z"],
  "\u013B": [426, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V126Q185 121 190 121H400Q405 121 408.5 117.5Q412 114 412 109V12Q412 7 408.5 3.5Q405 0 400 0H56Q51 0 47.5 3.5Q44 7 44 12ZM114 -160 173 -58Q177 -50 188 -50H281Q291 -50 291 -57Q291 -60 288 -65L211 -167Q205 -174 197 -174H123Q116 -174 113.0 -170.0Q110 -166 114 -160Z"],
  "\u013D": [429, "M44 12V688Q44 693 47.5 696.5Q51 700 56 700H173Q178 700 181.5 696.5Q185 693 185 688V126Q185 121 190 121H400Q405 121 408.5 117.5Q412 114 412 109V12Q412 7 408.5 3.5Q405 0 400 0H56Q51 0 47.5 3.5Q44 7 44 12ZM217 590 276 692Q280 700 291 700H384Q394 700 394 693Q394 690 391 685L314 583Q308 576 300 576H226Q219 576 216.0 580.0Q213 584 217 590Z"],
  "\u0141": [492, "M256 121H466Q471 121 474.5 117.5Q478 114 478 109V12Q478 7 474.5 3.5Q471 0 466 0H122Q117 0 113.5 3.5Q110 7 110 12V183Q110 186 108.0 187.0Q106 188 104 186L61 151Q55 147 53 147Q49 147 44 152L-10 215Q-14 221 -14 223Q-14 227 -9 232L107 328Q110 330 110 334V688Q110 693 113.5 696.5Q117 700 122 700H239Q244 700 247.5 696.5Q251 693 251 688V454Q251 451 253.0 450.0Q255 449 257 451L372 545Q378 549 380 549Q384 549 389 544L442 480Q446 474 446 472Q446 468 441 463L254 309Q251 308 251 303V126Q251 121 256 121Z"],
  "\u0143": [514, "M342 700H458Q463 700 466.5 696.5Q470 693 470 688V12Q470 7 466.5 3.5Q463 0 458 0H326Q316 0 313 10L189 397Q188 400 185.5 399.5Q183 399 183 396L184 12Q184 7 180.5 3.5Q177 0 172 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H187Q197 700 200 690L325 303Q326 300 328.5 300.5Q331 301 331 304L330 688Q330 693 333.5 696.5Q337 700 342 700ZM192 778 251 880Q255 888 266 888H359Q369 888 369 881Q369 878 366 873L289 771Q283 764 275 764H201Q194 764 191.0 768.0Q188 772 192 778Z"],
  "\u0145": [514, "M342 700H458Q463 700 466.5 696.5Q470 693 470 688V12Q470 7 466.5 3.5Q463 0 458 0H326Q316 0 313 10L189 397Q188 400 185.5 399.5Q183 399 183 396L184 12Q184 7 180.5 3.5Q177 0 172 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H187Q197 700 200 690L325 303Q326 300 328.5 300.5Q331 301 331 304L330 688Q330 693 333.5 696.5Q337 700 342 700ZM174 -160 233 -58Q237 -50 248 -50H341Q351 -50 351 -57Q351 -60 348 -65L271 -167Q265 -174 257 -174H183Q176 -174 173.0 -170.0Q170 -166 174 -160Z"],
  "\u0147": [514, "M342 700H458Q463 700 466.5 696.5Q470 693 470 688V12Q470 7 466.5 3.5Q463 0 458 0H326Q316 0 313 10L189 397Q188 400 185.5 399.5Q183 399 183 396L184 12Q184 7 180.5 3.5Q177 0 172 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H187Q197 700 200 690L325 303Q326 300 328.5 300.5Q331 301 331 304L330 688Q330 693 333.5 696.5Q337 700 342 700ZM115 881Q115 888 125 888H212Q223 888 227 879L257 823Q260 819 263 823L293 879Q298 888 307 888H395Q402 888 404.5 884.5Q407 881 403 874L337 770Q332 762 323 762H194Q184 762 180 770L117 874Q115 880 115 881Z"],
  "\u014A": [514, "M342 700H458Q463 700 466.5 696.5Q470 693 470 688V0Q470 -71 458.0 -109.5Q446 -148 401.5 -169.0Q357 -190 262 -189Q250 -189 250 -177L249 -80Q249 -69 262 -69Q297 -69 306.5 -54.0Q316 -39 316 -3L315 3L189 396Q188 399 185.5 399.0Q183 399 183 396L184 12Q184 7 180.5 3.5Q177 0 172 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H187Q197 700 200 690L321 318Q323 314 326 314Q331 314 331 319L330 688Q330 693 333.5 696.5Q337 700 342 700Z"],
  "\u014C": [473, "M34 190V510Q34 600 89.0 654.0Q144 708 236 708Q328 708 383.5 654.0Q439 600 439 510V190Q439 100 383.5 46.0Q328 -8 236 -8Q144 -8 89.0 46.0Q34 100 34 190ZM298 184V516Q298 548 281.0 567.5Q264 587 236 587Q208 587 191.5 567.5Q175 548 175 516V184Q175 152 191.5 132.5Q208 113 236 113Q264 113 281.0 132.5Q298 152 298 184ZM122 778V850Q122 855 125.5 858.5Q129 862 134 862H330Q335 862 338.5 858.5Q342 855 342 850V778Q342 773 338.5 769.5Q335 766 330 766H134Q129 766 125.5 769.5Q122 773 122 778Z"],
  "\u0150": [473, "M34 190V510Q34 600 89.0 654.0Q144 708 236 708Q328 708 383.5 654.0Q439 600 439 510V190Q439 100 383.5 46.0Q328 -8 236 -8Q144 -8 89.0 46.0Q34 100 34 190ZM298 184V516Q298 548 281.0 567.5Q264 587 236 587Q208 587 191.5 567.5Q175 548 175 516V184Q175 152 191.5 132.5Q208 113 236 113Q264 113 281.0 132.5Q298 152 298 184ZM113 775 160 876Q164 885 174 885H270Q277 885 279.5 881.0Q282 877 279 871L226 770Q221 761 211 761H122Q115 761 112.5 764.5Q110 768 113 775ZM271 775 324 876Q328 885 339 885H428Q435 885 437.5 881.0Q440 877 437 871L384 770Q379 761 369 761H280Q273 761 270.5 765.0Q268 769 271 775Z"],
  "\u0152": [691, "M652 579H444Q439 579 439 574V416Q439 411 444 411H563Q568 411 571.5 407.5Q575 404 575 399V302Q575 297 571.5 293.5Q568 290 563 290H444Q439 290 439 285V126Q439 121 444 121H652Q657 121 660.5 117.5Q664 114 664 109V12Q664 7 660.5 3.5Q657 0 652 0H310Q305 0 301.5 3.5Q298 7 298 12V18Q298 21 296.0 22.0Q294 23 292 21Q254 -8 200 -8Q157 -8 118.5 17.0Q80 42 57.0 87.0Q34 132 34 190V510Q34 568 57.0 613.0Q80 658 118.5 683.0Q157 708 200 708Q254 708 292 679Q294 677 296.0 678.0Q298 679 298 682V688Q298 693 301.5 696.5Q305 700 310 700H652Q657 700 660.5 696.5Q664 693 664 688V591Q664 586 660.5 582.5Q657 579 652 579ZM298 184V516Q298 548 281.0 567.5Q264 587 236 587Q208 587 191.5 567.5Q175 548 175 516V184Q175 152 191.5 132.5Q208 113 236 113Q264 113 281.0 132.5Q298 152 298 184Z"],
  "\u0154": [471, "M306 10 229 286Q227 290 224 290H190Q185 290 185 285V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H258Q313 700 356.0 673.5Q399 647 422.5 599.0Q446 551 446 489Q446 430 423.5 385.0Q401 340 361 315Q359 314 358.0 312.5Q357 311 358 309L450 14L451 10Q451 0 440 0H320Q309 0 306 10ZM185 574V403Q185 398 190 398H235Q266 398 285.5 422.5Q305 447 305 488Q305 530 285.5 554.5Q266 579 235 579H190Q185 579 185 574ZM166 776 225 878Q229 886 240 886H333Q343 886 343 879Q343 876 340 871L263 769Q257 762 249 762H175Q168 762 165.0 766.0Q162 770 166 776Z"],
  "\u0156": [471, "M306 10 229 286Q227 290 224 290H190Q185 290 185 285V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H258Q313 700 356.0 673.5Q399 647 422.5 599.0Q446 551 446 489Q446 430 423.5 385.0Q401 340 361 315Q359 314 358.0 312.5Q357 311 358 309L450 14L451 10Q451 0 440 0H320Q309 0 306 10ZM185 574V403Q185 398 190 398H235Q266 398 285.5 422.5Q305 447 305 488Q305 530 285.5 554.5Q266 579 235 579H190Q185 579 185 574ZM151 -160 210 -58Q214 -50 225 -50H318Q328 -50 328 -57Q328 -60 325 -65L248 -167Q242 -174 234 -174H160Q153 -174 150.0 -170.0Q147 -166 151 -160Z"],
  "\u0158": [471, "M306 10 229 286Q227 290 224 290H190Q185 290 185 285V12Q185 7 181.5 3.5Q178 0 173 0H56Q51 0 47.5 3.5Q44 7 44 12V688Q44 693 47.5 696.5Q51 700 56 700H258Q313 700 356.0 673.5Q399 647 422.5 599.0Q446 551 446 489Q446 430 423.5 385.0Q401 340 361 315Q359 314 358.0 312.5Q357 311 358 309L450 14L451 10Q451 0 440 0H320Q309 0 306 10ZM185 574V403Q185 398 190 398H235Q266 398 285.5 422.5Q305 447 305 488Q305 530 285.5 554.5Q266 579 235 579H190Q185 579 185 574ZM89 879Q89 886 99 886H186Q197 886 201 877L231 821Q234 817 237 821L267 877Q272 886 281 886H369Q376 886 378.5 882.5Q381 879 377 872L311 768Q306 760 297 760H168Q158 760 154 768L91 872Q89 878 89 879Z"],
  "\u015A": [444, "M30 175V204Q30 209 33.5 212.5Q37 216 42 216H157Q162 216 165.5 212.5Q169 209 169 204V182Q169 151 185.0 132.0Q201 113 225 113Q249 113 265.0 131.0Q281 149 281 178Q281 208 261.0 229.5Q241 251 183 293Q133 329 102.0 357.0Q71 385 49.0 426.0Q27 467 27 521Q27 606 80.0 657.0Q133 708 220 708Q308 708 361.5 655.0Q415 602 415 516V492Q415 487 411.5 483.5Q408 480 403 480H288Q283 480 279.5 483.5Q276 487 276 492V519Q276 550 260.5 568.5Q245 587 220 587Q196 587 181.0 569.5Q166 552 166 521Q166 491 185.0 468.0Q204 445 260 404Q322 358 353.5 329.5Q385 301 402.5 266.5Q420 232 420 184Q420 96 366.0 44.0Q312 -8 224 -8Q166 -8 122.0 15.0Q78 38 54.0 79.5Q30 121 30 175ZM156 776 215 878Q219 886 230 886H323Q333 886 333 879Q333 876 330 871L253 769Q247 762 239 762H165Q158 762 155.0 766.0Q152 770 156 776Z"],
  "\u015C": [444, "M30 175V204Q30 209 33.5 212.5Q37 216 42 216H157Q162 216 165.5 212.5Q169 209 169 204V182Q169 151 185.0 132.0Q201 113 225 113Q249 113 265.0 131.0Q281 149 281 178Q281 208 261.0 229.5Q241 251 183 293Q133 329 102.0 357.0Q71 385 49.0 426.0Q27 467 27 521Q27 606 80.0 657.0Q133 708 220 708Q308 708 361.5 655.0Q415 602 415 516V492Q415 487 411.5 483.5Q408 480 403 480H288Q283 480 279.5 483.5Q276 487 276 492V519Q276 550 260.5 568.5Q245 587 220 587Q196 587 181.0 569.5Q166 552 166 521Q166 491 185.0 468.0Q204 445 260 404Q322 358 353.5 329.5Q385 301 402.5 266.5Q420 232 420 184Q420 96 366.0 44.0Q312 -8 224 -8Q166 -8 122.0 15.0Q78 38 54.0 79.5Q30 121 30 175ZM76 774 139 878Q143 886 153 886H282Q291 886 296 878L362 774Q364 768 364 767Q364 760 354 760H266Q256 760 252 769L222 825Q219 830 216 825L186 769Q181 760 171 760H84Q77 760 74.5 763.5Q72 767 76 774Z"],
  "\u015E": [444, "M276 -3Q273 -3 272.5 -5.0Q272 -7 274 -9Q310 -49 310 -97Q310 -110 307 -123Q299 -157 275.5 -171.0Q252 -185 221 -185Q195 -185 174 -178Q164 -175 165 -164L171 -118Q173 -106 185 -109Q200 -111 210.0 -103.0Q220 -95 220 -76Q220 -44 179 -5L173 -2Q107 12 68.5 59.5Q30 107 30 175V204Q30 209 33.5 212.5Q37 216 42 216H157Q162 216 165.5 212.5Q169 209 169 204V182Q169 151 185.0 132.0Q201 113 225 113Q249 113 265.0 131.0Q281 149 281 178Q281 208 261.0 229.5Q241 251 183 293Q133 329 102.0 357.0Q71 385 49.0 426.0Q27 467 27 521Q27 606 80.0 657.0Q133 708 220 708Q308 708 361.5 655.0Q415 602 415 516V492Q415 487 411.5 483.5Q408 480 403 480H288Q283 480 279.5 483.5Q276 487 276 492V519Q276 550 260.5 568.5Q245 587 220 587Q196 587 181.0 569.5Q166 552 166 521Q166 491 185.0 468.0Q204 445 260 404Q322 358 353.5 329.5Q385 301 402.5 266.5Q420 232 420 184Q420 111 381.0 61.0Q342 11 276 -3Z"],
  "\u0160": [444, "M30 175V204Q30 209 33.5 212.5Q37 216 42 216H157Q162 216 165.5 212.5Q169 209 169 204V182Q169 151 185.0 132.0Q201 113 225 113Q249 113 265.0 131.0Q281 149 281 178Q281 208 261.0 229.5Q241 251 183 293Q133 329 102.0 357.0Q71 385 49.0 426.0Q27 467 27 521Q27 606 80.0 657.0Q133 708 220 708Q308 708 361.5 655.0Q415 602 415 516V492Q415 487 411.5 483.5Q408 480 403 480H288Q283 480 279.5 483.5Q276 487 276 492V519Q276 550 260.5 568.5Q245 587 220 587Q196 587 181.0 569.5Q166 552 166 521Q166 491 185.0 468.0Q204 445 260 404Q322 358 353.5 329.5Q385 301 402.5 266.5Q420 232 420 184Q420 96 366.0 44.0Q312 -8 224 -8Q166 -8 122.0 15.0Q78 38 54.0 79.5Q30 121 30 175ZM79 879Q79 886 89 886H176Q187 886 191 877L221 821Q224 817 227 821L257 877Q262 886 271 886H359Q366 886 368.5 882.5Q371 879 367 872L301 768Q296 760 287 760H158Q148 760 144 768L81 872Q79 878 79 879Z"],
  "\u0162": [468, "M444 688V591Q444 586 440.5 582.5Q437 579 432 579H307Q302 579 302 574V12Q302 7 298.5 3.5Q295 0 290 0H173Q168 0 164.5 3.5Q161 7 161 12V574Q161 579 156 579H36Q31 579 27.5 582.5Q24 586 24 591V688Q24 693 27.5 696.5Q31 700 36 700H432Q437 700 440.5 696.5Q444 693 444 688ZM209 -170 215 -124Q216 -112 229 -114Q256 -118 263 -90Q269 -57 225 -15Q220 -10 220 -7Q220 0 231 0H293Q302 0 308 -6Q353 -50 353 -104Q353 -121 351 -129Q343 -163 319.5 -177.0Q296 -191 265 -191Q246 -191 218 -184Q208 -181 209 -170Z"],
  "\u0164": [468, "M444 688V591Q444 586 440.5 582.5Q437 579 432 579H307Q302 579 302 574V12Q302 7 298.5 3.5Q295 0 290 0H173Q168 0 164.5 3.5Q161 7 161 12V574Q161 579 156 579H36Q31 579 27.5 582.5Q24 586 24 591V688Q24 693 27.5 696.5Q31 700 36 700H432Q437 700 440.5 696.5Q444 693 444 688ZM92 878Q92 885 102 885H189Q200 885 204 876L234 820Q237 816 240 820L270 876Q275 885 284 885H372Q379 885 381.5 881.5Q384 878 380 871L314 767Q309 759 300 759H171Q161 759 157 767L94 871Q92 877 92 878Z"],
  "\u0166": [468, "M432 579H307Q302 579 302 574V414Q302 409 307 409H356Q361 409 364.5 405.5Q368 402 368 397V336Q368 331 364.5 327.5Q361 324 356 324H307Q302 324 302 319V12Q302 7 298.5 3.5Q295 0 290 0H173Q168 0 164.5 3.5Q161 7 161 12V319Q161 324 156 324H95Q90 324 86.5 327.5Q83 331 83 336V397Q83 402 86.5 405.5Q90 409 95 409H156Q161 409 161 414V574Q161 579 156 579H36Q31 579 27.5 582.5Q24 586 24 591V688Q24 693 27.5 696.5Q31 700 36 700H432Q437 700 440.5 696.5Q444 693 444 688V591Q444 586 440.5 582.5Q437 579 432 579Z"],
  "\u0168": [479, "M41 199V688Q41 693 44.5 696.5Q48 700 53 700H170Q175 700 178.5 696.5Q182 693 182 688V185Q182 153 198.0 133.0Q214 113 240 113Q266 113 281.5 133.0Q297 153 297 185V688Q297 693 300.5 696.5Q304 700 309 700H426Q431 700 434.5 696.5Q438 693 438 688V199Q438 105 383.5 48.5Q329 -8 240 -8Q150 -8 95.5 48.5Q41 105 41 199ZM253 790Q244 794 232.5 801.0Q221 808 211 808Q189 808 175 786Q168 776 158 782L116 812Q108 818 111 828Q124 863 147.5 880.0Q171 897 199 897Q229 897 263 874Q265 872 273.0 867.0Q281 862 288.5 859.0Q296 856 304 856Q327 856 340 876Q347 888 357 881L397 853Q402 850 402 844Q402 838 397 830Q380 800 355.5 786.0Q331 772 307 772Q286 772 253 790Z"],
  "\u016A": [479, "M41 199V688Q41 693 44.5 696.5Q48 700 53 700H170Q175 700 178.5 696.5Q182 693 182 688V185Q182 153 198.0 133.0Q214 113 240 113Q266 113 281.5 133.0Q297 153 297 185V688Q297 693 300.5 696.5Q304 700 309 700H426Q431 700 434.5 696.5Q438 693 438 688V199Q438 105 383.5 48.5Q329 -8 240 -8Q150 -8 95.5 48.5Q41 105 41 199ZM125 779V851Q125 856 128.5 859.5Q132 863 137 863H333Q338 863 341.5 859.5Q345 856 345 851V779Q345 774 341.5 770.5Q338 767 333 767H137Q132 767 128.5 770.5Q125 774 125 779Z"],
  "\u016C": [479, "M41 199V688Q41 693 44.5 696.5Q48 700 53 700H170Q175 700 178.5 696.5Q182 693 182 688V185Q182 153 198.0 133.0Q214 113 240 113Q266 113 281.5 133.0Q297 153 297 185V688Q297 693 300.5 696.5Q304 700 309 700H426Q431 700 434.5 696.5Q438 693 438 688V199Q438 105 383.5 48.5Q329 -8 240 -8Q150 -8 95.5 48.5Q41 105 41 199ZM121 857V859Q121 869 132 869H182Q194 869 194 857Q197 837 209.5 825.0Q222 813 240 813Q257 813 270.0 825.5Q283 838 286 857Q287 869 299 869H349Q361 869 360 857Q356 810 323.0 780.5Q290 751 240 751Q190 751 157.5 780.0Q125 809 121 857Z"],
  "\u016E": [479, "M41 199V688Q41 693 44.5 696.5Q48 700 53 700H170Q175 700 178.5 696.5Q182 693 182 688V185Q182 153 198.0 133.0Q214 113 240 113Q266 113 281.5 133.0Q297 153 297 185V688Q297 693 300.5 696.5Q304 700 309 700H426Q431 700 434.5 696.5Q438 693 438 688V199Q438 105 383.5 48.5Q329 -8 240 -8Q150 -8 95.5 48.5Q41 105 41 199ZM117 873Q117 926 152.5 961.5Q188 997 240 997Q292 997 328.0 961.5Q364 926 364 873Q364 821 328.0 785.0Q292 749 240 749Q188 749 152.5 784.5Q117 820 117 873ZM290 873Q290 895 275.0 909.5Q260 924 240 924Q220 924 205.5 909.5Q191 895 191 873Q191 852 205.5 837.5Q220 823 240 823Q260 823 275.0 837.5Q290 852 290 873Z"],
  "\u0170": [479, "M41 199V688Q41 693 44.5 696.5Q48 700 53 700H170Q175 700 178.5 696.5Q182 693 182 688V185Q182 153 198.0 133.0Q214 113 240 113Q266 113 281.5 133.0Q297 153 297 185V688Q297 693 300.5 696.5Q304 700 309 700H426Q431 700 434.5 696.5Q438 693 438 688V199Q438 105 383.5 48.5Q329 -8 240 -8Q150 -8 95.5 48.5Q41 105 41 199ZM116 776 163 877Q167 886 177 886H273Q280 886 282.5 882.0Q285 878 282 872L229 771Q224 762 214 762H125Q118 762 115.5 765.5Q113 769 116 776ZM274 776 327 877Q331 886 342 886H431Q438 886 440.5 882.0Q443 878 440 872L387 771Q382 762 372 762H283Q276 762 273.5 766.0Q271 770 274 776Z"],
  "\u0172": [479, "M309 700H426Q431 700 434.5 696.5Q438 693 438 688V199Q438 119 397.0 65.0Q356 11 286 -3L281 -6Q244 -43 244 -72Q244 -91 254.0 -99.5Q264 -108 278 -106H281Q291 -106 292 -115L298 -161V-165Q298 -172 290 -175Q269 -182 242 -182Q205 -182 179.0 -162.5Q153 -143 153 -95Q153 -50 188 -8Q190 -6 189.0 -4.0Q188 -2 186 -2Q118 15 79.5 68.0Q41 121 41 199V688Q41 693 44.5 696.5Q48 700 53 700H170Q175 700 178.5 696.5Q182 693 182 688V185Q182 153 198.0 133.0Q214 113 240 113Q266 113 281.5 133.0Q297 153 297 185V688Q297 693 300.5 696.5Q304 700 309 700Z"],
  "\u0174": [680, "M156 11 21 687 20 691Q20 700 31 700H153Q165 700 166 689L223 329Q224 325 226.0 325.0Q228 325 229 329L283 689Q284 700 296 700H397Q409 700 410 689L469 329Q470 325 472.0 325.0Q474 325 475 329L526 689Q527 700 539 700H657Q670 700 668 687L541 11Q540 0 528 0H420Q408 0 407 11L348 381Q347 385 345.0 385.0Q343 385 342 381L289 11Q288 0 276 0H169Q158 0 156 11ZM193 774 256 878Q260 886 270 886H399Q408 886 413 878L479 774Q481 768 481 767Q481 760 471 760H383Q373 760 369 769L339 825Q336 830 333 825L303 769Q298 760 288 760H201Q194 760 191.5 763.5Q189 767 193 774Z"],
  "\u0176": [474, "M166 13V273L165 279L25 686Q24 688 24 691Q24 700 35 700H158Q169 700 172 690L234 451Q235 448 237.0 448.0Q239 448 240 451L302 690Q305 700 316 700H439Q445 700 448.0 696.5Q451 693 449 686L308 279L307 273V13Q307 8 303.5 4.5Q300 1 295 1H178Q173 1 169.5 4.5Q166 8 166 13ZM93 774 156 878Q160 886 170 886H299Q308 886 313 878L379 774Q381 768 381 767Q381 760 371 760H283Q273 760 269 769L239 825Q236 830 233 825L203 769Q198 760 188 760H101Q94 760 91.5 763.5Q89 767 93 774Z"],
  "\u0178": [474, "M166 13V273L165 279L25 686Q24 688 24 691Q24 700 35 700H158Q169 700 172 690L234 451Q235 448 237.0 448.0Q239 448 240 451L302 690Q305 700 316 700H439Q445 700 448.0 696.5Q451 693 449 686L308 279L307 273V13Q307 8 303.5 4.5Q300 1 295 1H178Q173 1 169.5 4.5Q166 8 166 13ZM250 837Q250 872 272.0 894.0Q294 916 329 916Q364 916 386.0 894.0Q408 872 408 837Q408 803 385.5 780.5Q363 758 329 758Q295 758 272.5 780.5Q250 803 250 837ZM66 837Q66 872 88.0 894.0Q110 916 145 916Q180 916 202.0 894.0Q224 872 224 837Q224 803 201.5 780.5Q179 758 145 758Q111 758 88.5 780.5Q66 803 66 837Z"],
  "\u0179": [412, "M20 12V113Q20 121 23 128L237 573Q238 576 237.0 577.5Q236 579 233 579H32Q27 579 23.5 582.5Q20 586 20 591V688Q20 693 23.5 696.5Q27 700 32 700H376Q381 700 384.5 696.5Q388 693 388 688V587Q388 580 385 572L171 127Q170 124 171.0 122.5Q172 121 175 121H376Q381 121 384.5 117.5Q388 114 388 109V12Q388 7 384.5 3.5Q381 0 376 0H32Q27 0 23.5 3.5Q20 7 20 12ZM141 776 200 878Q204 886 215 886H308Q318 886 318 879Q318 876 315 871L238 769Q232 762 224 762H150Q143 762 140.0 766.0Q137 770 141 776Z"],
  "\u017B": [412, "M20 12V113Q20 121 23 128L237 573Q238 576 237.0 577.5Q236 579 233 579H32Q27 579 23.5 582.5Q20 586 20 591V688Q20 693 23.5 696.5Q27 700 32 700H376Q381 700 384.5 696.5Q388 693 388 688V587Q388 580 385 572L171 127Q170 124 171.0 122.5Q172 121 175 121H376Q381 121 384.5 117.5Q388 114 388 109V12Q388 7 384.5 3.5Q381 0 376 0H32Q27 0 23.5 3.5Q20 7 20 12ZM126 837Q126 872 148.0 894.0Q170 916 205 916Q240 916 262.0 894.0Q284 872 284 837Q284 803 261.5 780.5Q239 758 205 758Q171 758 148.5 780.5Q126 803 126 837Z"],
  "\u017D": [412, "M20 12V113Q20 121 23 128L237 573Q238 576 237.0 577.5Q236 579 233 579H32Q27 579 23.5 582.5Q20 586 20 591V688Q20 693 23.5 696.5Q27 700 32 700H376Q381 700 384.5 696.5Q388 693 388 688V587Q388 580 385 572L171 127Q170 124 171.0 122.5Q172 121 175 121H376Q381 121 384.5 117.5Q388 114 388 109V12Q388 7 384.5 3.5Q381 0 376 0H32Q27 0 23.5 3.5Q20 7 20 12ZM64 879Q64 886 74 886H161Q172 886 176 877L206 821Q209 817 212 821L242 877Q247 886 256 886H344Q351 886 353.5 882.5Q356 879 352 872L286 768Q281 760 272 760H143Q133 760 129 768L66 872Q64 878 64 879Z"]
};

// src/clubafricain/lib/matchBackMath.ts
var MATCH_BACK_PREVIEW = { name: "LEFRI9I", number: "17" };
var REAR_NECK_Y = 81;
var REAR_HEM_Y = 581;
var rearY = (fraction) => REAR_NECK_Y + fraction * (REAR_HEM_Y - REAR_NECK_Y);
var FIRST_LIGHT = 0.138;
var LIGHT_PITCH = 0.198;
var LIGHT_HEIGHT = 0.092;
var HOOP_BOW = 2.4;
var MATCH_BACK = {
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
  shopStilY: rearY(FIRST_LIGHT + LIGHT_PITCH * 3) + 7
};
var AWAY_REAR_YOKE = "M130 48H470V124C415 122 360 115 300 115S186 122 130 124Z";
var MATCH_REAR_COLLAR = "M230 68 Q300 85 370 68 L368 81 Q300 99 232 81 Z";
var HOME_REAR_HEM = "M150 564 Q300 590 450 564 V610 H150 Z";
var HOME_REAR_SLEEVE_CUTOFF = "M30 194 Q107 257 174 225 L184 312 H24 Z";
function buildMatchBackHoops(amplitude, fleckDensity) {
  return Array.from({ length: 5 }, (_, i) => {
    const start = FIRST_LIGHT + i * LIGHT_PITCH;
    return buildDistressedHoop(130, 470, rearY(start), rearY(start + LIGHT_HEIGHT), {
      variant: 8 + i,
      amplitude,
      fleckDensity,
      curvedBaseline: HOOP_BOW,
      skipBot: i === 4
    });
  });
}
function normalizeMatchName(value) {
  const normalized = value.normalize("NFC").toUpperCase().replace(/[\u2018\u2019]/g, "'").trim().replace(/\s+/g, " ");
  return Array.from(normalized).map((char) => MATCH_LETTERING[char] ? char : char.normalize("NFD").charAt(0)).filter((char) => MATCH_LETTERING[char]).slice(0, 14).join("");
}
function layoutMatchLetters(value, options) {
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
var DIGIT_HEIGHT = 180;
var DIGIT_TRACKING = 10;
var CUT_SLOPE = 1.12;
var CUT_WIDTH = 2.8;
var digit = (width, foot, ...rings) => ({ width, foot, rings });
var DIGITS = {
  "0": digit(94, 47, "22,0 72,0 94,22 94,157 72,180 22,180 0,157 0,22", "30,31 25,37 25,143 30,149 64,149 69,143 69,37 64,31"),
  "1": digit(62, 46, "32,0 62,0 62,180 32,180 32,40 0,53 0,23"),
  "2": digit(96, 38, "24,0 73,0 96,24 96,59 32,145 32,150 96,150 96,180 0,180 0,135 69,47 69,36 62,30 34,30 27,36 27,49 0,49 0,24"),
  "3": digit(94, 47, "0,0 72,0 94,22 94,69 79,88 94,107 94,156 72,180 0,180 0,150 61,150 68,143 68,109 62,103 20,103 20,75 62,75 68,69 68,36 62,30 0,30"),
  "4": digit(100, 72, "51,0 86,0 86,106 100,106 100,135 86,135 86,180 58,180 58,135 0,135 0,103", "58,37 24,106 58,106"),
  "5": digit(94, 47, "0,0 94,0 94,30 27,30 27,71 71,71 94,94 94,157 72,180 0,180 0,150 60,150 67,143 67,108 60,101 0,101"),
  "6": digit(94, 46, "23,0 89,0 89,30 34,30 26,38 26,69 71,69 94,92 94,157 71,180 23,180 0,157 0,23", "32,98 26,105 26,142 32,149 62,149 68,142 68,105 62,98"),
  "7": digit(92, 24, "0,0 92,0 92,26 37,180 7,180 63,31 0,31"),
  "8": digit(94, 47, "22,0 72,0 94,22 94,68 78,89 94,109 94,158 72,180 22,180 0,158 0,109 16,89 0,68 0,22", "31,29 26,35 26,67 32,74 62,74 68,67 68,35 62,29", "31,105 26,112 26,143 32,151 62,151 68,143 68,112 62,105"),
  "9": digit(94, 43, "23,0 71,0 94,23 94,157 71,180 5,180 5,150 60,150 68,142 68,111 23,111 0,88 0,23", "32,30 26,37 26,74 32,81 62,81 68,74 68,37 62,30")
};
function clipRing(points, score) {
  return points.flatMap((to, i) => {
    const from = points[(i + points.length - 1) % points.length];
    const a = score(from);
    const b = score(to);
    const crossing = a >= 0 !== b >= 0;
    const result = [];
    if (crossing) {
      const t = a / (a - b);
      result.push([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]);
    }
    if (b >= 0) result.push(to);
    return result;
  });
}
function digitCutDistance(x, y, width) {
  const intercept = 135 + (width - 92) * 0.62;
  return (y + CUT_SLOPE * x - intercept) / Math.hypot(1, CUT_SLOPE);
}
var CUT_DIGITS = Object.fromEntries(Object.entries(DIGITS).map(([key, glyph]) => {
  const contours = glyph.rings.map((ring) => ring.split(" ").map((pair) => {
    const [x, y] = pair.split(",").map(Number);
    return [x, y];
  }));
  const d = [-1, 1].flatMap((sign) => contours.map(
    (ring) => clipRing(ring, ([x, y]) => sign * digitCutDistance(x, y, glyph.width) - CUT_WIDTH / 2)
  )).filter((ring) => ring.length > 2).map(
    (ring) => `M${ring.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}Z`
  ).join("");
  return [key, { ...glyph, d }];
}));
function layoutMatchNumbers(value) {
  const digits = value.replace(/\D/g, "").slice(0, 2);
  const glyphs = Array.from(digits, (value2) => CUT_DIGITS[value2]);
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

// src/clubafricain/data/crestPaths.ts
var CREST_SHIELD_OFFSET_Y = 172;
var CREST_VIEWBOX_WITH_STAR = "0 0 700 1054";
var CREST_VIEWBOX_NO_STAR = "0 0 700 880";
var CREST_STAR_PATH = "M350.00,6.00L365.58,52.56L414.67,52.99L375.20,82.19L389.97,129.01L350.00,100.50L310.03,129.01L324.80,82.19L285.33,52.99L334.42,52.56Z";
var CREST_PATHS = {
  "outerDieCut": "M350.6 30c152.4 0 260.5 64.4 300 90.6-11.2 40.7-16.1 75.8-18.4 102.1-2.9 33.8-5.7 66.6 2.4 108.1 6.5 33.1 12 31.5 20.5 69.2 5.3 23.6 13.3 60.6 8.5 106-5.5 52.4-25.2 89.7-34.8 107.5-29.5 54.6-67.9 86.5-90.8 105.2-27 22-36.6 24.2-101.6 65.6-38.2 24.3-68.7 45.1-88.5 58.8-26-16.8-60-38.9-99.6-65.1-94.4-62.5-113.2-77-134-100-16.9-18.7-47.8-53.5-66.9-108.3-7.2-20.8-31.6-98.3-6.1-180.4 8.1-26.1 15.8-35.1 21.8-67.1 7.3-38.8 4.4-70.3 1.7-97.6-2.5-25.1-7.9-59.5-20.9-99.3C83.2 98.2 192.6 30.7 348.1 30zm0-30v30zh-2.7c-70.7.3-140.1 13.7-206.5 39.8-40.7 16-79.2 36.4-114.5 60.6L8.5 113.1l6.9 21.3c9.9 30.4 16.5 61.7 19.5 93 2.5 25.2 5.3 53.7-1.4 89.1-3.2 17.2-6.8 26.1-11.4 37.4-2.9 7.3-6.2 15.5-9.6 26.4-26.8 86.3-4.4 168 6.4 199.2 21.5 61.6 56.3 100 73 118.5 23.7 26.2 45.9 42.8 139.7 104.9 33.1 21.9 66.7 43.9 99.9 65.3l16.9 10.9 16.5-11.4c28.4-19.7 57.8-39.2 87.5-58.1 24.6-15.6 41.5-25.8 53.8-33.2 20.9-12.6 32.4-19.5 50.7-34.4 13.4-10.9 29-24.1 45.8-41.8 20.7-22 38.3-46.3 52.4-72.4 9.6-17.7 32-59.2 38.3-118.6 5.4-51.2-4-93.2-9.1-115.7-4.7-20.9-8.8-31.7-12.2-40.3-3-7.8-5.4-13.9-8.1-28-7.3-37.3-4.8-66.3-1.9-99.8 2.8-32.4 8.6-64.9 17.4-96.7l5.8-20.9-18.1-12c-35.1-23.3-73.3-42.9-113.6-58.2C488.2 12.6 419.9 0 350.6 0",
  "innerWhiteShield": "M342.5 851.4c-33.1-21.4-66.6-43.3-99.7-65.2-96.6-63.9-114.8-78.3-135.9-101.6-15.8-17.5-48.8-53.9-68.9-111.7-10.2-29.3-31.2-106-6.2-186.7 3.1-10.1 6.1-17.6 9.1-24.8 4.8-11.8 8.9-22 12.5-41.2 7.2-38.2 4.1-69.6 1.6-94.8-3.2-32.7-10.1-65.4-20.4-97.2l-2.3-7.1 6.2-4.2c34-23.3 71.2-43 110.5-58.4C212.8 33.3 279.9 20.3 348.1 20h2.6c66.9 0 132.8 12.2 195.9 36.1 38.9 14.8 75.8 33.7 109.7 56.2l6 4-1.9 7c-9.1 32.9-15.2 66.7-18.1 100.3s-5.6 65.2 2.2 105.3c3.1 15.8 5.9 23.1 9.1 31.4 3.3 8.5 7 18.1 11.3 37.5 4.8 21.4 13.7 61.2 8.7 109.2-5.8 55.5-26.9 94.5-36 111.2-31.1 57.5-71.5 90.5-93.2 108.2-17.2 14-27.6 20.3-48.4 32.8-12.4 7.5-29.4 17.7-54.2 33.5-29.9 19-59.6 38.7-88.2 58.5l-5.5 3.8z",
  "outerRedFrame": "M350.6 30c152.4 0 260.5 64.4 300 90.6-11.2 40.7-16.1 75.8-18.4 102.1-2.9 33.8-5.7 66.6 2.4 108.1 6.5 33.1 12 31.5 20.5 69.2 5.3 23.6 13.3 60.6 8.5 106-5.5 52.4-25.2 89.7-34.8 107.5-29.5 54.6-67.9 86.5-90.8 105.2-27 22-36.6 24.2-101.6 65.6-38.2 24.3-68.7 45.1-88.5 58.8-26-16.8-60-38.9-99.6-65.1-94.4-62.5-113.2-77-134-100-16.9-18.7-47.8-53.5-66.9-108.3-7.2-20.8-31.6-98.3-6.1-180.4 8.1-26.1 15.8-35.1 21.8-67.1 7.3-38.8 4.4-70.3 1.7-97.6-2.5-25.1-7.9-59.5-20.9-99.3C83.2 98.2 192.6 30.7 348.1 30zm0-20v20zH348c-69.4.3-137.7 13.5-202.9 39.1-40 15.7-77.8 35.7-112.5 59.5l-12.3 8.5 4.6 14.2c10.1 31.1 16.8 63.1 20 95.1 2.4 24.6 5.4 55.1-1.5 92-3.4 18.2-7.4 28-11.9 39.3-2.8 7.1-6.1 15.1-9.3 25.6C-3.7 466.7 18 546 28.5 576.2c20.8 59.7 54.7 97.1 71 115.1 23 25.4 44.9 41.8 137.8 103.3 33.1 21.9 66.7 43.8 99.8 65.2l11.2 7.3 11-7.6c28.5-19.8 58-39.4 87.8-58.3 24.7-15.7 41.6-25.9 54-33.3 20.5-12.3 31.8-19.1 49.5-33.6 22.3-18.2 63.7-52 95.7-111.2 9.3-17.2 31.1-57.5 37.1-114.9 5.2-49.6-3.9-90.5-8.9-112.5-4.5-20.1-8.4-30.1-11.8-38.9-3.2-8.2-5.7-14.7-8.6-29.7-7.6-38.7-4.9-69.7-2.1-102.6 2.8-33 8.8-66.1 17.7-98.5l3.9-14-12.1-8c-34.5-22.9-72-42.2-111.6-57.2C485.8 22.4 418.7 10 350.6 10",
  "lowerShieldClip": "M624.3 579.1c-22.4 55.4-59.6 86.7-110.1 128.1-35.7 29.2-89.4 67.9-162.5 102.4-2.2 1-4.7 1-6.9-.1-24-12.1-49.4-26.1-75.7-42.2-33.2-20.3-62.8-41-88.9-61-28.7-18.3-73.6-53.5-101.9-112.9-32.6-68.4-26.2-133.2-22-175.7 4.2-42.2 14-76.2 22-98.8 178.6-.3 357.3-.7 535.9-1 13.7 34.4 30.4 89.8 28.3 158.6-.8 28.2-2.2 62.9-18.2 102.6",
  "stripe1": "M8.7 319h690.8v94.5H8.7z",
  "stripe2": "M8.7 483.3h690.8v94.5H8.7z",
  "stripe3": "M8.7 647.5h690.8V742H8.7z",
  "lowerShieldStroke": "M624.3 579.1c-22.4 55.4-59.6 86.7-110.1 128.1-35.7 29.2-89.4 67.9-162.5 102.4-2.2 1-4.7 1-6.9-.1-24-12.1-49.4-26.1-75.7-42.2-33.2-20.3-62.8-41-88.9-61-28.7-18.3-73.6-53.5-101.9-112.9-32.6-68.4-26.2-133.2-22-175.7 4.2-42.2 14-76.2 22-98.8 178.6-.3 357.3-.7 535.9-1 13.7 34.4 30.4 89.8 28.3 158.6-.8 28.2-2.2 62.9-18.2 102.6z",
  "ribbonTailLeft": "m106.8 222.3 18.3 2.5 19.1 2.6.8 23.6.7 20.5c-7.6-1.2-15.3-2.1-22.9-2.6-5.2-.3-10.5-.5-15.8-.5-3.1 0-6.1.1-9.2.2l4.2-21.8zm-6.4-9c-4.1 21.3-8.3 42.6-12.4 63.8 5.8-.5 12.2-.8 19-.8 4.9 0 9.9.1 15.2.5 11.9.8 22.5 2.4 31.8 4.2-.7-20.3-1.3-40.5-2-60.8q-25.8-3.3-51.6-6.9",
  "ribbonTailRight": "m581.1 216.4 8.9 27.7 7.8 24.4c-2.6-.1-5.2-.1-7.8-.1-5.2 0-10.5.2-15.8.5-7.7.5-15.3 1.4-22.9 2.6l.7-20 .8-25.3 8.7-3zm5.1-10.2c-13.8 4.7-27.5 9.4-41.3 14.2-.7 20.3-1.3 40.5-2 60.8 9.2-1.9 19.9-3.5 31.8-4.2 5.3-.3 10.4-.5 15.2-.5 6.8 0 13.2.3 19 .8-7.5-23.8-15.1-47.4-22.7-71.1",
  "ribbonBanner": "M68.7 122.7c6.6 20.1 13 45.4 16.5 75.2 3.6 31 2.9 58.1.9 79.8 41-23.5 135.4-70.2 264-69.7 126 .5 218.5 46.2 259.4 69.7-1.8-21.4-2.4-47.5.6-77 3.2-31 9.4-57.7 15.9-78.9-38.6-24.7-141.1-83.3-284.2-81.6-136.6 1.7-234.3 57.5-273.1 82.5",
  "year1": "M289.3 296.6c0 .5-.8.7-2.3.7h-2.2q-1.2-.15-9.9 0h-15.1c-1.5 0-2.2-.3-2.2-.8 0-.4.1-.6.4-.6.3-.1 1.5-.1 3.5-.1 2.6-.1 4.2-.4 4.8-1 .4-.5.5-1.3.5-2.4V259c0-7.1-.1-11-.2-11.6-.2-1-1-1.4-2.5-1.4h-4.5c-1.5.1-2.3-.2-2.3-.7 0-.4 1-.6 3-.8 5.1-.4 9.4-1.7 13-3.8.2-.1 1.3-.8 3.2-2.1l3.4-2.1.4 1.4v54.4c.1 2.4 1.3 3.6 3.6 3.5 3.6-.1 5.4.1 5.4.8",
  "year9": "M344.8 263.6c0 7-1.8 13.4-5.3 19.1s-8.4 10-14.5 13c-4.9 2.3-11.1 3.5-18.4 3.5-1.3 0-1.9-.2-1.9-.6s.5-.6 1.6-.6c2.9-.1 6.1-.9 9.5-2.6 3.8-1.9 7-5 9.8-9.3s4.3-8.8 4.8-13.6c-3.4 2.9-7 4.3-10.7 4.3-5.4 0-9.9-1.7-13.4-5.2s-5.3-7.9-5.3-13.2c0-6 2-11 5.9-15q5.85-6 14.7-6c4.6 0 8.9 1.3 12.8 3.9 6.9 4.5 10.4 12 10.4 22.3m-14.1-2.9c0-5.5-.5-10.3-1.6-14.2-1.4-5.1-3.7-7.7-7-7.7-2.3 0-4 1.2-5 3.6s-1.4 6.5-1.4 12.4c0 12.6 2.7 18.9 8.2 18.9 2.4 0 4.1-1.3 5.2-3.8s1.6-5.6 1.6-9.2",
  "year2": "M396 277.3c0 .5-.1 1.1-.2 1.7-.9 5.1-1.6 11.2-2.1 18.5-7.2-.2-14.2-.4-21.1-.4h-5.8l-12 .2c-.4 0-.9 0-1.4.1h-.7c-2.2 0-3.2-.4-3.2-1.1 0-.5.4-1.1 1.3-1.8q10.95-8.7 18.6-17.1c5.1-5.6 7.6-12.6 7.6-21.1 0-5.6-1.4-9.9-4-12.9-1.9-2.1-4.5-3.1-7.7-3.1-2.7 0-4.9.8-6.7 2.3q-2.7 2.25-2.7 4.8 0 1.5 1.2 1.8c.3.1 1.2.2 2.6.3 1.8.1 3.3.8 4.5 2 1.1 1.2 1.7 2.8 1.7 4.6 0 1.9-.5 3.4-1.6 4.5q-1.65 1.8-4.2 1.8c-2.3 0-4.1-.9-5.5-2.6q-2.1-2.55-2.1-6.9c0-4.9 1.7-8.8 5-11.6s7.9-4.2 13.7-4.2c6 0 10.9 1.7 14.7 5q5.7 4.95 5.7 12.9c0 10.4-9.6 20.8-28.7 31.3h11.2c6.5-.1 10.8-.2 12.7-.5 2.6-.2 4.3-.8 5.2-1.8.7-.8 1.2-2.4 1.7-4.9.4-2.1.8-3.1 1.4-3.1.6.1.9.5.9 1.3",
  "year0": "M447.6 268.3c0 8.8-2.1 16-6.4 21.6s-9.7 8.5-16.2 8.5-12.1-3-16.7-8.9-6.9-13.1-6.9-21.5c0-11.2 3.5-19.9 10.5-25.9 3.7-3.2 8-4.8 13-4.8 4.6 0 8.4 1.2 11.6 3.7 3.4 2.6 6 6.4 8.1 11.3 2 4.9 3 10.2 3 16m-14.9-1.6c0-12.7-.9-20.9-2.8-24.7-1.1-2.2-2.8-3.2-5.2-3.2-3.1 0-5.2 2.1-6.5 6.3q-2.1 6.9-2.1 20.4c0 14.3 1.3 23.6 4 28 1.3 2.2 3 3.3 5 3.3 3 0 5-2.1 6-6.4 1.1-4.5 1.6-12.4 1.6-23.7",
  "monogramAWhite": "m381 696.4-.6-13.6 3.1-.8c3.3-.9 6.6-1.9 9.8-3.2 6-2.3 11.8-5.3 17.2-8.8l.5-.4.6-.2c1.3-.3 2.4-.9 3.3-1.7 1-.9 1.9-2.3 2.5-6.7.9-7.1 1-10.1-1.3-17.1-3.7-11.1-24.9-97.4-55.8-224.8-.9 3.2-3.3 12.6-3.3 12.6l-14.4.2 1.3-5.1c2.9-10.9 5.8-22 8.8-33.5v-.1c2.2-7.2 5.3-18.7 9.2-34.2 3.8-15.7 5.9-20 10.2-20 4.5 0 8 4.2 12 25.9v.3c5.2 28 31.2 123.2 77.2 283.1l.1.3v.3c.9 6.2 2.6 12.1 5.1 17.6s4.2 9.1 8.1 12.5c2.7 2.4 5.9 4.1 9.6 5.2l2.5.7 1.4 12.2z",
  "monogramAOutline": "M372.2 343.1c3.9 0 7.5 19.4 8.1 22.9 4.8 25.8 27 108.8 77.3 283.5 1.2 8.2 3.5 14.5 5.4 18.6 2.4 5.4 4.5 9.8 9.1 13.8 4.1 3.5 8.4 5.2 11.1 6l.6 5.1-98.8-.6-.3-6.6q4.8-1.2 10.2-3.3c7.1-2.8 13.1-6 17.9-9.1 1.3-.3 3.3-1.1 5-2.7 1.9-1.8 3.1-4.3 3.7-9.1 1-7.4 1.1-11.2-1.5-18.9-3.9-11.5-27.1-106.3-59.4-239.8q-3.3 12.75-6.6 24.9l-6.1.1c2.9-10.9 5.8-22 8.8-33.5 2.2-7.3 5.3-18.8 9.2-34.4 2.7-11.2 4.8-16.9 6.3-16.9m0-8c-6.7 0-9.2 6.9-10.2 9.5-1.2 3.1-2.4 7.6-3.9 13.6-3.9 15.4-7 26.9-9.1 34v.2c-3 11.4-6 22.6-8.8 33.5l-2.7 10.2 10.5-.1 6.1-.1 6.1-.1.1-.3c29.6 122 48.5 198.9 52.1 209.8 2 6 2 8.4 1.1 15.3-.2 1.6-.6 3.7-1.3 4.3-.4.3-.9.6-1.5.8l-1.3.3-1.1.7q-7.8 5.1-16.5 8.4c-3 1.2-6.2 2.2-9.3 3l-6.2 1.6.3 6.5.2 4.4.1 2.2.3 7.6h7.6l49.4.3 49.4.3 9.1.1-1.1-9-.2-1.6-.4-3.5-.6-5.2-5.1-1.5c-3.1-.9-5.8-2.4-8.1-4.4-3.2-2.8-4.7-5.9-7-11.1s-3.9-10.7-4.7-16.5l-.1-.5-.2-.5c-45.9-159.7-71.9-254.8-77.1-282.7l-.1-.3c-.4-2.2-1.5-8.1-3.1-13.6-1.4-5.4-4.2-15.6-12.7-15.6",
  "monogramCWhite": "m458 651.5-.6-1.9c-1.9-5.7-4.7-9.6-8.3-11.6-1.9-1-3.8-1.5-6.1-1.5-4.7 0-10.5 2-17.8 4.5-6.5 2.2-14 4.8-23.2 6.9-14.1 3.2-24.6 3.7-34 4-3.5.1-7.7.3-12.3.3-24.5 0-46.1-4.6-66-14.1-10-4.8-20-11.1-28.9-18.4-9.8-8-30.1-24.6-40-53.5-5-14.5-5.5-27-5.4-33.1.1-5 1-18.4 7.1-34.1 10.3-26.4 28.5-41.7 36.2-48.2 26.4-22.2 62.7-35.4 97-35.4 3.5 0 6.9.1 10.3.4 19.8 1.7 38.5 3.2 52 10.1 6.6 3.3 10.7 4.1 19.6 5.8 1.7.3 3.5.6 5.1.6s3-.3 4.4-.8c2.5-1 4.1-2.8 6.6-5.4 2.3-2.4 4.3-5.1 6-8l7.5-12.7-.3 108.6-7.7-22c-3.8-10.9-11.6-26.7-26.9-40.2-3.5-3.1-14.2-12.5-29.8-17.7-7.9-2.6-16.5-4-25.5-4-24.1 0-48.2 9.9-64.7 26.4-24.9 25-25.5 57-25.8 78.2-.3 17.8-.7 42.1 15.5 65 26 36.5 71 37.3 72.9 37.3h1.4c19.7 0 37.8-6 52.5-17.5 18-14 25.6-32.2 28.5-41.7l.9-2.8h9l.2 79.5z",
  "monogramCOutline": "M355.7 419.3c3.4 0 6.7.1 9.9.4 19.2 1.6 37.7 3.2 50.6 9.6 7.1 3.6 11.6 4.4 20.7 6.1 2 .4 3.9.7 5.9.7s3.9-.3 5.9-1.1c3.2-1.3 5.3-3.5 8-6.3 3.1-3.3 5.3-6.5 6.6-8.7-.1 23.6-.2 47.2-.2 70.8-3.2-9-10.7-26.6-28-41.9-3.9-3.5-15.1-13.1-31.2-18.5-8.4-2.8-17.5-4.2-26.7-4.2-24.2 0-49.5 9.5-67.5 27.6-26 26.2-26.6 60.1-27 81-.3 18.2-.8 43.4 16.3 67.4 26.8 37.7 72.9 38.9 75.9 39h1.4c9 0 32.8-1.1 54.9-18.3 20.1-15.7 27.5-35.9 29.9-43.7h2.1c.1 23.3.1 46.6.2 70-.7-.2-1.4-.5-2.1-.7-2.5-7.7-6.3-11.8-10.1-13.9-2.6-1.4-5.2-2-8.1-2-9.7 0-22 6.9-41.9 11.5-13.7 3.1-24.2 3.6-33.2 3.9-3.5.1-7.6.3-12.2.3-16.6 0-39.8-2-64.3-13.7-5-2.4-16-8-28.1-17.9-10.3-8.4-29.4-24.4-38.7-51.7-5.3-15.4-5.2-28.2-5.2-31.7.1-3.1.5-16.5 6.8-32.7 9.8-25 27-39.8 35-46.6 28.2-23.9 64.2-34.7 94.4-34.7m115.7-28.7-15 25.3c-1.5 2.6-3.4 5.1-5.5 7.3-2.4 2.6-3.7 3.8-5.3 4.5-.9.4-1.7.5-2.8.5-1.4 0-2.9-.3-4.4-.5-8.8-1.6-12.5-2.3-18.5-5.4-14.2-7.2-33.3-8.8-53.5-10.5-3.4-.3-7-.4-10.6-.4-35.3 0-72.5 13.6-99.6 36.4-7.3 6.1-26.6 22.4-37.3 49.8-6.1 15.7-7.2 28.9-7.4 35.5-.1 6.4.4 19.4 5.6 34.5 10.2 30 31.2 47.1 41.2 55.3 9.1 7.5 19.4 14 29.7 18.9 20.5 9.7 42.6 14.5 67.8 14.5 4.7 0 8.9-.2 12.5-.3 9-.4 20.3-.8 34.7-4.1 9.4-2.2 17.3-4.8 23.6-7 7-2.4 12.5-4.3 16.5-4.3 1.6 0 2.9.3 4.2 1 2.7 1.5 4.9 4.7 6.4 9.4l1.3 3.8 3.8 1.3 1.3.4.8.3 10.6 3.5v-11.1l-.2-70v-8h-16.2l-1.7 5.7c-2.8 9.1-10 26.4-27.1 39.7-13.9 10.9-31.2 16.6-50 16.6H375c-1.8 0-44.8-.8-69.5-35.6-15.5-21.8-15.1-44.4-14.8-62.6.4-20.5.9-51.6 24.7-75.5 15.7-15.8 38.8-25.2 61.8-25.2 8.5 0 16.7 1.3 24.2 3.8 14.8 4.9 25 13.9 28.4 16.9 14.6 12.9 22.1 28.1 25.7 38.5l15.4 43.9.2-46.6.2-70.5v-.2z",
  "monogramALegWhite": "m259 697.4-1.2-1.6c-2.4-3.1-3.1-6.1-2.2-8.8 1-2.8 3.6-4.8 7.8-5.7h.1c10.4-2.5 20.2-27.4 23.9-42.5 2.9-11.7 8.6-33 17.4-65.2 9-33.1 21.3-78.4 36.2-134.7l.5-1.7 15.7-7.9-2.3 8.6c-30.4 115.2-49.1 190.8-51.4 201.4-1.5 6.9-1.7 14.2-1.8 20.7-.1 2.7 0 4.9.8 7.6 1.5 4.9 4.7 8.1 6.6 10 3.2 3.2 4.7 4.6 7.1 5.3 1 .3 2 .4 3.2.4.9 0 1.8-.1 2.6-.2s1.6-.1 2.4-.1c.9 0 3.8 0 5.8 2.5 1.8 2.2 2 5.3.7 9.2l-.9 2.7z",
  "monogramALegOutline": "M350.9 436.9c-30.7 116.5-49.1 190.9-51.5 201.6-1.5 7.1-1.7 14.3-1.9 21.5-.1 2.9 0 5.6.9 8.8 1.8 5.8 5.4 9.5 7.6 11.7 3.1 3.1 5.3 5.3 8.8 6.3 1.5.5 3 .6 4.3.6 2 0 3.7-.3 5-.3 1.1 0 2 .2 2.6 1 1.1 1.4.6 3.6 0 5.4h-65.9c-1-1.3-2.2-3.3-1.6-5 .8-2.3 4.4-3 5-3.2 16.7-4 26.8-45.4 26.8-45.4 5.9-24.1 24.6-90.4 53.5-199.8zm-9.7-4.1-3.2 1.6-.9 3.5c-14.9 56.2-27.2 101.5-36.2 134.6-8.8 32.2-14.5 53.5-17.4 65.3 0 .1-2.5 9.9-6.8 20-5.6 13.2-11 18.8-14.2 19.5-7 1.6-9.7 5.4-10.7 8.3-1 2.8-1.3 7.2 2.8 12.5l2.4 3.2h75.6l1.9-5.3c2.3-6.6.6-10.7-1.3-13-1.5-1.8-4.2-4-8.9-4-1 0-1.9.1-2.8.2-.8.1-1.5.1-2.3.1s-1.4-.1-2.1-.3c-1.5-.4-2.5-1.4-5.4-4.3-1.7-1.7-4.4-4.3-5.6-8.3-.6-2.1-.7-3.9-.6-6.3.1-6.3.3-13.4 1.7-19.9 2.3-10.6 21-86 51.4-201.2 1-3.7 2-7.3 3-11z",
  "arabicCalligraphy": "M166.1 176.4c2.7 1.4 2.2 3.5 1.7 5.1-1.7 5.6-4.2 10.8-9.1 14.5-4 3-8.3 5.4-12.9 7.4-4.7 2.1-9.3 2.5-14.1 1.6-9.6-1.7-16.5-10-16.4-19.7 0-4 .5-8 .7-12 .1-1.6.8-3.4-1.6-4.5-.5.7-1.3 1.4-1.6 2.3-.9 3-1.4 6.2-2.6 9-1.2 2.9-1.4 5.8-1.4 8.8 0 2.2-.3 4.3-.3 6.5 0 1.8.1 3.7.6 5.4 2.3 8.2 7 14.5 14.5 18.8 5.8 3.3 11.7 4.1 18.2 1.9 7-2.4 13.3-6.1 19.1-10.6 3-2.3 5.5-5 7.1-8.3 4.2-8.6 7.1-17.5 6.9-27.2-.1-4.8-1.9-8.6-5.1-11.4-2.4-1.2-5-.1-6.6-3 1.5-1.5 3-3.1 4.2-4.2 4.9-.4 9-1 13.2-1 7.6 0 15.3.4 22.9.7 8.4.3 15.1-3.3 20.8-9 5.6-5.5 10-12 13.9-18.8 1.2-2.1 2-4.6 2.6-7 .8-3.6 1.3-7.2 1.8-10.8.3-2.4 1-4.9-.3-7.5-.8.1-1.8-.1-2.4.4-4.3 3.3-8.6 6.7-12.3 9.6.8 5.4 1.5 10 2.3 14.6.5 3.2-.6 5.3-3.4 7-5.2 3.1-11 3.5-16.7 4.2-1.4.2-2.9-.1-5.1-.2.7-1.7 1.1-2.9 1.7-3.9.9-1.4 2.3-2.5 3-4 3.1-6.1 3.6-12.7 2.5-19.2-2.1-2.4-4.4-4.3-7.5-3.2-7.1 2.5-12.4 6.9-14.4 14.6-1.1 4.4-2.2 8.7-1.9 13.3.1 1.1-.4 2.2-.7 3.8-5.3.3-10.4.8-15.5.9-5.8.1-10.6 2.5-14.4 6.7-4.9 5.4-7.2 11.8-7.2 19.1-.1 5.2 1.7 9 6 11.5 3.6.2 6.9.6 9.8-2.2m364.7-5.1c-8.8 2.2-15.5-2.2-21.7-8.4.2-1.5.3-3.1.8-4.6 2-5.8 4.2-11.5 6.2-17.2 1.9-5.1 3.6-10.3 5.5-15.4 2.3-6.5 4.7-13 7-19.5.2-.6-.5-1.6-.9-2.5-4.2 1.7-8 3.3-11.7 4.9-1.1 2.3-2.1 4.4-3 6.5-1.8 4.2-3.6 8.5-5.2 12.8-2.6 6.8-5.3 13.6-7.7 20.4-1.8 5.3-3.2 10.7-5 16-1.1 3.1-1.3 6.1-.8 9.8 5.9 4.5 12.2 8.5 19.9 7.6 3.6 1.6 3 5.2 4.9 7.2 4.5 3.1 6.4 3.9 11.7 3.3 7.6-.9 14.8-3.1 21.9-6.1 2.3-1 3.9-2.6 4.9-4.7 2.4-4.9 4.8-9.8 6.9-14.8 2.9-6.7 5.6-13.4 8.3-20.2 2.2-5.5 4.3-11.1 6.4-16.6.3-.8 0-1.8-.1-3.2-4.9 2.1-8.9 4.8-12.8 7.4-.8.5-1.4 1.5-1.7 2.4-3.1 8.7-6.1 17.5-9 26.2-1.7 5.1-3.3 10.3-5 15.6h-14.3c-1.8-2.2-3.4-4.2-5.5-6.9m-133.2-48.4c-.6-3.7-1.2-6.3-1.3-9-.1-3.1-.2-6.3.4-9.4 1.2-5.9 3.7-11.3 7.5-16 .8-1 2.1-2.1 1.1-4-6.6 3.6-11.1 8.9-14.6 14.9-2.2 4-4 8.5-4.5 13-.7 6.2-.6 12.5 1.5 18.7 3.7 10.7 10.8 17.5 21.3 21.2 4 1.4 8 1.9 12.1 2.4 9.2 1.3 17.9-.3 25.6-5.5 3.3-2.2 6.3-5.1 8.6-8.3 3.8-5.3 3.7-11.2.3-17.4-1.9-1.4-4.2-3.1-6.4-4.8-2.3-1.9-4.8-3.7-6.8-5.8-3.1-3.3-3.1-7.3-.1-11.7h21.4c1.9-2.9 3.5-5.5 5.5-8.6-2-.7-3.3-1.5-4.7-1.6-4.6-.4-9.3-.5-13.9-.9-3.4-.3-6.2 1-8.8 2.8-2.2 1.5-4.2 3.3-6 5.2-2.9 3.2-5.8 6.4-7.4 10.6-1.5 4-2.3 9 2.4 12.7 1.8 1.4 3.7 2.8 5.6 4.1 3.1 2.2 6.4 4.2 9.3 6.7 2.7 2.3 2.7 4.4 1 8-4 2.3-8.3 2.9-12.9 2.9-4.9 0-9.6-.7-14.2-2.1-7.3-2.2-14-5.4-18.3-12.1-1.4-1.9-2.7-4.2-3.7-6M285.2 86.2c-9.7 4.2-15 17.6-10.1 26.3 1.6.1 3.5.3 5.5.3 1.9 0 3.8-.2 5.9-.3 1 4.9-.9 8.6-2.2 12.5-3 .8-5.8 2.2-8.7 2.3-5 .2-9.8 1.3-14.7 2.4-8.2 2-13.1 6.9-16 14.7-2.2 6.1-4.1 12.3-4.7 18.7-.7 7.5-5.2 12.1-11.6 14.9-5 2.2-10.2 3.9-15.7 6-.8 2.7-1.6 5.6-2.5 8.8.5.8 1.1 1.6 1.9 2.8 3.3-.8 6.8-1.2 10-2.4 7.5-3 13.9-7.7 19.1-14 1.4-1.6 2.7-3.5 3.4-5.4 1.1-2.9 1.8-6 2.3-9.1 1.2-6.6 3.9-12.6 7.1-18.5 1.5-2.6 3.7-3.9 6.9-4.2 4.3-.3 8.5-1.3 12.4-3.4 5.7-3.1 11.6-5.6 16.3-10.3 2.5-2.5 3.6-5.4 4.2-8.7 1.1-5.8.9-11.5-.3-17.3-.7-3.4-1.3-6.8-2.4-10.1-.7-2.8-2.5-5.2-6.1-6m54.3 32.6c-1.5 3.5-3.6 5.4-5.9 7.1-7.2 5.3-15.7 7.6-23.9 10.7-4.9 1.9-9.9 3.7-14.8 5.7-2.6 1-5.1 2.2-7.7 3.4-.8.4-1.4 1.1-2.1 1.7 1.3 2.6 3.4 2.9 5.6 3 4 .3 7.9.7 11.9.9 9.3.5 18.3.1 25.3-7.4.7-.7 1.6-1.2 2.4-1.8 6.4-4.9 11.7-10.8 16.2-17.5 1.4-2.1 2.4-4.3 2.3-7-.3-16.3-.5-32.6-.8-48.9 0-1.7-.7-3.4-1.2-5.5-4.2 1.7-7.2 3.8-9.1 6.5.6 17 1.2 33.4 1.8 49.1M582 139.7c-6.6 19.6-13.2 38.9-19.7 58.1 1 4.5 1.9 8.9 5.2 12.3.8-.4 1.6-.5 1.9-1 3.7-4.5 7-9.2 8.3-15.1.3-1.4.9-2.8 1.3-4.3l5.1-17.1c1.8-6.4 3.5-12.7 5.4-19.1 1.8-5.8 3.8-11.6 5.5-17.4.3-1.1-.1-2.4-.2-4.5-4.8 3.1-8.8 5.6-12.8 8.1m-211.1-2.5v-9.1c-.1-6.7-.4-13.3-.4-20 .1-16.1.3-32.3.4-48.4 0-1-.6-2-1.1-3.5-4.6 4.4-7.4 9.3-10.8 14v3.9c.4 16.8.7 33.6 1.1 50.4.1 5.5.6 10.9.8 16.4.1 1.6.5 3 2.9 3.3 3.1-.9 4.3-4.3 7.1-7m81.8 30.2c12.7 1.5 23.5-3.2 33.6-8.3 4.8-8.3 2.7-16.6 2.8-24.6 0-2.5-.5-4.9-2.3-6.9-4.4-.4-7.6 1.4-10.6 4.2 2.9 8.1 2 16 2.1 24.3-9.1.9-17.6.3-25.8-1.6-2.8 6.2-2.7 9.6.2 12.9M321.2 68.8c-3.9 4.3-7.1 8.2-9.2 12.9-.4.8-.1 1.9 0 2.9.4 7.1.9 14.3 1.2 21.4.2 5.2.2 10.3.2 15.5 0 2.1.3 4 2.6 5.8 1.5-.1 3.6-.3 6.2-.5.1-18.6.1-36.7.1-54.9-.1-.7-.5-1.4-1.1-3.1m71.9 98.1c3.7.9 7.1 1.9 10.7 2.6 3.7.7 7.6 1 11.8 1.5 2.6-3.4 5.1-6.8 7.7-10.3-2.7-2.8-5.7-1.7-8.4-2.1-3-.5-5.9-.8-8.9-1.3-2.8-.5-5.5-1.2-8.6.1-.8 3.2-4.5 5.4-4.3 9.5m-204.3-65.5c1.9 0 3.4.5 4.3-.1 5.7-3.2 12.4-4.5 16.6-9.1.4-2.9.9-5.2 1.1-7.5.1-2.3 2.3-4.6.1-7.5-7.1 3.9-13.7 8.6-20.7 12.8-.4 3.7-.9 7.3-1.4 11.4m19.8 79.6c1.6-.7 2.9-.9 3.9-1.7 3.6-2.6 6.9-5.7 10.7-8.1 3.2-2 4.8-4.9 5.9-8.2.5-1.4 1-2.8 1.3-4.3.2-.8 0-1.8 0-3.5-3.1 1.5-5.7 2.5-8 3.9-3.7 2.2-7.5 4.4-10.6 7.2-3.7 3.7-5 8.5-3.2 14.7m-75.2 59.7c6.4-2.8 12.4-5.4 18.2-7.9 1.6-3.2 3.1-10.5 2.7-13.6-7.5 2.9-14.2 6.9-21.2 10.8.4 3.4-1.7 6.5.3 10.7m219.9-103c-.6-2.8.8-5.7-1.8-8.1-4.3 1.2-6.9 4.5-9.4 7.7v6.1c1.4 1.3 2.9 2.8 4.9 4.7.8 2.4-2.5 5.8.6 9.3 1.6-.5 3.4-1 5-1.6.4-4.1.8-7.7 1.2-11.3-1.3-1.1-2.6-2.1-4.2-3.4 1.5-1.3 2.4-2.2 3.7-3.4m-83.8-59.9c4.1-2.8 7.5-5 10.6-7.1 1.2-4.8 1.3-9.5.2-13.5-4.5 1-7.5 4.4-11.4 6.8 0 4.4-.1 8.7.6 13.8m274 58.1c-4.5 2-7.1 5.7-10.1 8-.8 4 1.6 6.1 2.7 8.6 4.1-.8 8.9-4.7 10.9-8.8-1.1-2.4-2.2-4.9-3.5-7.8"
};

// src/clubafricain/data/ooredooPaths.ts
var OOREDOO_VIEWBOX = "0 0 154 30.108";
var OOREDOO_PATHS = [
  {
    "d": "M597.364,13.25a4,4,0,1,1-4-4,3.995,3.995,0,0,1,4,4",
    "transform": "translate(-443.364 -6.962)"
  },
  {
    "d": "M428.136,31.887a11.1,11.1,0,1,0,11.1,11.1,11.117,11.117,0,0,0-11.1-11.1m6.079,11.1a6.081,6.081,0,1,1-6.079-6.085,6.089,6.089,0,0,1,6.079,6.085",
    "transform": "translate(-313.716 -23.987)"
  },
  {
    "d": "M517.777,31.887a11.1,11.1,0,1,0,11.1,11.1,11.116,11.116,0,0,0-11.1-11.1m6.079,11.1a6.081,6.081,0,1,1-6.079-6.085,6.089,6.089,0,0,1,6.079,6.085",
    "transform": "translate(-381.15 -23.987)"
  },
  {
    "d": "M100.737,31.887a11.1,11.1,0,1,0,11.095,11.1,11.118,11.118,0,0,0-11.095-11.1m6.078,11.1a6.081,6.081,0,1,1-6.078-6.085,6.088,6.088,0,0,1,6.078,6.085",
    "transform": "translate(-67.424 -23.987)"
  },
  {
    "d": "M11.108,31.887a11.1,11.1,0,1,0,11.1,11.1,11.117,11.117,0,0,0-11.1-11.1m6.082,11.1A6.085,6.085,0,1,1,11.108,36.9a6.09,6.09,0,0,1,6.082,6.085",
    "transform": "translate(0 -23.987)"
  },
  {
    "d": "M348.2,0h-2.161A1.436,1.436,0,0,0,344.6,1.433l-.016,8.285-.285-.176A11.095,11.095,0,1,0,349.607,19l.023-17.567A1.436,1.436,0,0,0,348.2,0M344.6,19a6.1,6.1,0,0,1-6.089,6.087,6.089,6.089,0,0,1-6.077-6.179,6.2,6.2,0,0,1,5.988-5.991h.091A6.1,6.1,0,0,1,344.6,19",
    "transform": "translate(-246.292)"
  },
  {
    "d": "M194.869,38.717l.077.088h0a11.337,11.337,0,0,1,2.74-4.032,10.378,10.378,0,0,0-8.442-3.061,9.59,9.59,0,0,0-5.08,2.129V33.26a1.245,1.245,0,0,0-1.244-1.244H180.5a1.272,1.272,0,0,0-1.27,1.271l0,19.336a1.245,1.245,0,0,0,1.243,1.244H182.9a1.272,1.272,0,0,0,1.271-1.269l.1-10.055a5.789,5.789,0,0,1,5.344-5.9,6.1,6.1,0,0,1,5.254,2.078",
    "transform": "translate(-134.825 -23.823)"
  },
  {
    "d": "M259.276,49.381l-2.954-1.629a1,1,0,0,0-1.138.077l-.528.338a6.778,6.778,0,0,1-3.264.913l-.273.006a8.964,8.964,0,0,1-1.629-.148,6.049,6.049,0,0,1-4.215-3.132L245,45.148l16.524.007a11.28,11.28,0,0,1-.165-3.238,10.825,10.825,0,0,1,.175-1.152,11.128,11.128,0,0,0-11.324-8.892,11.221,11.221,0,0,0-10.665,11A11.062,11.062,0,0,0,249.41,54l.609.047c.332.023.662.033,1.01.033.131,0,.253,0,.385-.01a11.556,11.556,0,0,0,7.16-2.414l.031-.019a.422.422,0,0,0,.086-.057l.783-.706a.882.882,0,0,0,.288-.769.952.952,0,0,0-.487-.722m-8.625-12.492a6,6,0,0,1,5.589,3.735l-11.19-.013a6.038,6.038,0,0,1,5.6-3.722",
    "transform": "translate(-180.203 -23.97)"
  }
];

// src/clubafricain/components/PartnerMarks.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function KelmeMark({
  x = 0,
  y = 0,
  width = 48,
  color = "#C81018"
}) {
  const scale = width / 100;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${x}, ${y}) scale(${scale})`, fill: color, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M50 32 C41 32 33 42 30 50 C27 57 31 64 38 64 C43 64 46 61.5 50 61.5 C54 61.5 57 64 62 64 C69 64 73 57 70 50 C67 42 59 32 50 32 Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M23 30 C18 28 13 33 15 40 C16.8 46 23 48 26.5 44.5 C29.5 41.5 28 32 23 30 Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M39 14 C33.5 13.5 30 20 32 27.5 C33.6 33 39.5 34.5 43 30 C46.2 25.8 44.5 14.5 39 14 Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M61 14 C66.5 13.5 70 20 68 27.5 C66.4 33 60.5 34.5 57 30 C53.8 25.8 55.5 14.5 61 14 Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M77 30 C82 28 87 33 85 40 C83.2 46 77 48 73.5 44.5 C70.5 41.5 72 32 77 30 Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "15", cy: "27.5", r: "1.4", opacity: 0.85 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "36.5", cy: "10.5", r: "1.5", opacity: 0.85 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "63.5", cy: "10.5", r: "1.5", opacity: 0.85 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "85", cy: "27.5", r: "1.4", opacity: 0.85 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "text",
      {
        x: "50",
        y: "88",
        textAnchor: "middle",
        fontFamily: "Archivo, sans-serif",
        fontWeight: "900",
        fontStyle: "italic",
        fontSize: "21.5",
        letterSpacing: "1.6",
        children: "KELME"
      }
    )
  ] });
}
function JiiMark({
  x = 0,
  y = 0,
  width = 138,
  fill = "#C81018",
  shadow = "#111214",
  hasShadow = true
}) {
  const scale = width / 220;
  const jShape = "M82 6 L116 6 L96 63 C89 83 72 91 44 91 C14 91 3 82 6 65 L10 51 L43 51 L40 61 C38.5 66.5 41.5 69 49 69 C57 69 61 65.5 63.5 58 Z";
  const i1Shape = "M127 6 L162 6 L134 89 L99 89 Z";
  const i2Shape = "M173 6 L208 6 L180 89 L145 89 Z";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${x}, ${y}) scale(${scale})`, children: [
    hasShadow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: "translate(-4.5, 5.5)", fill: shadow, stroke: shadow, strokeWidth: 4, strokeLinejoin: "round", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: jShape }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: i1Shape }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: i2Shape })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "g",
      {
        fill,
        stroke: hasShadow ? shadow : "none",
        strokeWidth: hasShadow ? 2.4 : 0,
        strokeLinejoin: "round",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: jShape }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: i1Shape }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: i2Shape })
        ]
      }
    )
  ] });
}
function OoredooMark({
  x = 0,
  y = 0,
  width = 148,
  color = "#F8F8F7"
}) {
  const height = width * (30.108 / 154);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { x, y, width, height, viewBox: OOREDOO_VIEWBOX, children: OOREDOO_PATHS.map((p, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: p.d, transform: p.transform, fill: color }, idx)) });
}
function BogaBadge({
  x = 0,
  y = 0,
  size = 44,
  monochrome = false,
  idSuffix = "a"
}) {
  const scale = size / 100;
  const ringId = `boga-ring-${idSuffix}`;
  const aquaId = `boga-aqua-${idSuffix}`;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${x}, ${y}) scale(${scale})`, children: [
    !monochrome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", { id: ringId, x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { offset: "0%", stopColor: "#65A30D" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { offset: "48%", stopColor: "#D99B08" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { offset: "100%", stopColor: "#E5A50A" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", { id: aquaId, x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { offset: "0%", stopColor: "#8EC5C8" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { offset: "50%", stopColor: "#D8ECEE" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { offset: "100%", stopColor: "#72B5BF" })
      ] })
    ] }),
    monochrome ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { fill: "none", stroke: "#F8F8F7", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "50", cy: "50", r: "41", strokeWidth: "4.5" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "50", cy: "50", r: "34", strokeWidth: "1.5", opacity: "0.8" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "text",
        {
          x: "48",
          y: "29",
          textAnchor: "middle",
          fill: "#F8F8F7",
          stroke: "none",
          fontFamily: "Space Grotesk, sans-serif",
          fontSize: "7.4",
          fontWeight: "700",
          letterSpacing: "0.8",
          children: "DEPUIS 1947"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", { transform: "rotate(-14 50 53)", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "text",
        {
          x: "50",
          y: "63",
          textAnchor: "middle",
          fill: "#F8F8F7",
          stroke: "none",
          fontFamily: "Archivo, sans-serif",
          fontWeight: "900",
          fontStyle: "italic",
          fontSize: "31",
          letterSpacing: "-1",
          children: "Boga"
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "46", cy: "40", r: "2.2", fill: "#F8F8F7", stroke: "none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "44", cy: "34.5", r: "1.5", fill: "#F8F8F7", stroke: "none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "48", cy: "36", r: "1.2", fill: "#F8F8F7", stroke: "none" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M35 72 Q58 76 74 58 Q58 68 35 72 Z", fill: "#F8F8F7", stroke: "none", opacity: "0.7" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "50", cy: "50", r: "47", fill: "#FFFFFF" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "50", cy: "50", r: "42", fill: `url(#${ringId})` }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "50", cy: "50", r: "36.5", fill: `url(#${aquaId})` }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "50", cy: "50", r: "30.5", fill: "#EAF2F3" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M34 73 Q58 76 75 56 Q58 67 34 73 Z", fill: "none", stroke: "#D99B08", strokeWidth: "1.6" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "text",
        {
          x: "47",
          y: "29",
          textAnchor: "middle",
          fill: "#0B2E6B",
          fontFamily: "Space Grotesk, sans-serif",
          fontSize: "7.4",
          fontWeight: "700",
          letterSpacing: "0.5",
          transform: "rotate(-11 47 29)",
          children: "DEPUIS 1947"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: "rotate(-16 50 53)", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "text",
          {
            x: "50",
            y: "63",
            textAnchor: "middle",
            fill: "#FFFFFF",
            stroke: "#FFFFFF",
            strokeWidth: "9",
            strokeLinejoin: "round",
            fontFamily: "Archivo, sans-serif",
            fontWeight: "900",
            fontStyle: "italic",
            fontSize: "31",
            letterSpacing: "-1",
            children: "Boga"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "text",
          {
            x: "50",
            y: "63",
            textAnchor: "middle",
            fill: "#0B2E6B",
            stroke: "#D99B08",
            strokeWidth: "1.8",
            paintOrder: "stroke",
            fontFamily: "Archivo, sans-serif",
            fontWeight: "900",
            fontStyle: "italic",
            fontSize: "31",
            letterSpacing: "-1",
            children: "Boga"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "44.5", cy: "40.5", r: "2.6", fill: "#0B2E6B" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "43.5", cy: "35", r: "1.8", fill: "#0B2E6B" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "46.5", cy: "32", r: "1.2", fill: "#0B2E6B" })
    ] })
  ] });
}
function NatilaitBadge({
  x = 0,
  y = 0,
  width = 44,
  monochrome = false
}) {
  const scale = width / 100;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", { transform: `translate(${x}, ${y}) scale(${scale})`, children: monochrome ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "rect",
      {
        x: "2",
        y: "8",
        width: "96",
        height: "48",
        rx: "6",
        fill: "none",
        stroke: "#F8F8F7",
        strokeWidth: "3.5"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "text",
      {
        x: "50",
        y: "38",
        textAnchor: "middle",
        fill: "#F8F8F7",
        fontFamily: "Archivo, sans-serif",
        fontWeight: "900",
        fontStyle: "italic",
        fontSize: "21",
        children: "Natilait"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 48 Q50 41 88 48", fill: "none", stroke: "#F8F8F7", strokeWidth: "2.5", opacity: "0.85" })
  ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "0", y: "6", width: "100", height: "52", rx: "7", fill: "#FFFFFF" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "4", y: "10", width: "92", height: "44", rx: "4.5", fill: "#0F3B82" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 44 Q48 35 96 45 L96 51 C96 52.8 94.6 54 92.8 54 L7.2 54 C5.4 54 4 52.8 4 51 Z", fill: "#65A30D" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 44 Q48 34 96 45", fill: "none", stroke: "#FACC15", strokeWidth: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "text",
      {
        x: "50",
        y: "36.5",
        textAnchor: "middle",
        fill: "#FFFFFF",
        fontFamily: "Archivo, sans-serif",
        fontWeight: "900",
        fontStyle: "italic",
        fontSize: "20.5",
        letterSpacing: "-0.4",
        children: "Natilait"
      }
    )
  ] }) });
}
function WifakBankMark({
  x = 0,
  y = 0,
  width = 160,
  monochromeWhite = false
}) {
  const scale = width / 260;
  const textFill = monochromeWhite ? "#F8F8F7" : "#004B8D";
  const accentFill = monochromeWhite ? "#F8F8F7" : "#D81520";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${x}, ${y}) scale(${scale})`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "text",
      {
        x: "104",
        y: "32",
        textAnchor: "middle",
        fill: textFill,
        fontFamily: "Cairo, sans-serif",
        fontWeight: "900",
        fontSize: "29",
        children: "\u0628\u0646\u0643 \u0627\u0644\u0648\u0641\u0627\u0642"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "text",
      {
        x: "104",
        y: "61",
        textAnchor: "middle",
        fill: textFill,
        fontFamily: "Archivo, sans-serif",
        fontWeight: "900",
        fontSize: "24",
        letterSpacing: "1.2",
        children: "WIFAK BANK"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: "translate(212, 4)", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "path",
        {
          d: "M28 2 C40 16 40 42 18 59 C26 42 26 20 20 8 Z",
          fill: textFill
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "path",
        {
          d: "M14 14 C22 25 21 44 7 58 C13 44 13 28 9 19 Z",
          fill: accentFill
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "path",
        {
          d: "M3 28 C8 36 8 48 0 57 C4 48 4 38 1 32 Z",
          fill: textFill,
          opacity: monochromeWhite ? 0.88 : 1
        }
      )
    ] })
  ] });
}
function StilMark({
  x = 0,
  y = 0,
  width = 74,
  monochromeWhite = false
}) {
  const scale = width / 120;
  const cx = 80, cy = 25;
  const starPts = [];
  for (let i = 0; i < 14; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 7;
    const isOuter = i % 2 === 0;
    const rx = isOuter ? i === 0 || i === 14 ? 9 : 12.5 : 4.2;
    const ry = isOuter ? i === 0 || i === 6 || i === 8 ? 16 : 12.5 : 4.8;
    starPts.push(`${(cx + rx * Math.cos(a)).toFixed(1)},${(cy + ry * Math.sin(a)).toFixed(1)}`);
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { transform: `translate(${x}, ${y}) scale(${scale})`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: starPts.join(" "), fill: monochromeWhite ? "#F8F8F7" : "#E5A00D" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx, cy, r: "5.2", fill: monochromeWhite ? "#101214" : "#F7F6F3" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx, cy, rx: "2.7", ry: "3.8", fill: monochromeWhite ? "#F8F8F7" : "#0A5A2A" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { fill: monochromeWhite ? "#F8F8F7" : "#0A5A2A", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M51 39 C44 33 35 30 27 32 C18 34 14 41 16 49 C18 57 27 60 36 63 C46 67 54 71 53 81 C52 90 42 96 29 96 C20 96 12 92 7 86 L12 78 C17 85 24 89 32 89 C40 89 45 85 45 80 C45 74 39 71 30 67 C20 63 9 59 8 48 C7 36 16 26 30 26 C39 26 48 29 55 34 Z" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M62 43 L68 38 L68 50 L74 51 L74 56 L68 55 L68 83 C68 87 70 89 74 88 L74 94 C66 96 61 92 61 83 L61 55 L56 54 L56 49 L61 49 Z" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M77 57 L84 52 L84 94 L77 94 Z" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M90 36 L98 31 L98 94 L90 94 Z" })
    ] })
  ] });
}

// src/clubafricain/components/MatchBackPrint.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var DEFAULT_NUMBER_INK = "#171819";
var foilStar = "M0 -2.2L0.68 -0.72L2.3 -0.53L1.1 0.58L1.41 2.18L0 1.36L-1.41 2.18L-1.1 0.58L-2.3 -0.53L-0.68 -0.72Z";
function LetterPaths({ letters }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_jsx_runtime2.Fragment, { children: letters.map(
    ({ d, x, y, angle, sx, sy, advance }, i) => d ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "path",
      {
        d,
        transform: `translate(${x} ${y}) rotate(${angle}) scale(${sx} ${-sy}) translate(${-advance / 2} 0)`
      },
      i
    ) : null
  ) });
}
function DigitSignature({
  x,
  ink,
  bodyFill,
  starFill
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("g", { transform: `translate(${x} 0)`, "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: foilStar, transform: "translate(0 152)", fill: starFill }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("g", { transform: "translate(-17 140.4) scale(0.047)", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: CREST_PATHS.monogramAWhite, fill: bodyFill }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: CREST_PATHS.monogramAOutline, fill: ink }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: CREST_PATHS.monogramCWhite, fill: bodyFill }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: CREST_PATHS.monogramCOutline, fill: ink }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: CREST_PATHS.monogramALegWhite, fill: bodyFill }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: CREST_PATHS.monogramALegOutline, fill: ink })
    ] })
  ] });
}
function MatchBackPrint({
  edition,
  motto,
  mottoInk,
  namesetInk = DEFAULT_NUMBER_INK,
  monogramInk,
  monogramBodyFill,
  monogramStarFill,
  monochromeShopSponsor = false,
  showBackMarks,
  showStil,
  showNameset,
  name,
  number
}) {
  const normalizedName = normalizeMatchName(name);
  const showMatchPrint = edition === "match" && showNameset;
  const numbers = showMatchPrint ? layoutMatchNumbers(number) : [];
  const bodyFill = monogramBodyFill ?? namesetInk;
  const starFill = monogramStarFill ?? (namesetInk === DEFAULT_NUMBER_INK ? "#EEEDE8" : monogramInk);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("g", { "data-rear-edition": edition, children: [
    showBackMarks && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("g", { "aria-label": motto, fill: mottoInk, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      LetterPaths,
      {
        letters: layoutMatchLetters(motto, {
          baseline: MATCH_BACK.mottoY,
          capHeight: 8,
          maxWidth: MATCH_BACK.mottoWidth,
          tracking: 12
        })
      }
    ) }),
    edition === "shop" && showBackMarks && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("g", { "aria-label": "Shop back sponsors", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        WifakBankMark,
        {
          x: 224,
          y: MATCH_BACK.shopSponsorY,
          width: 154,
          monochromeWhite: monochromeShopSponsor
        }
      ),
      showStil && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        StilMark,
        {
          x: 264,
          y: MATCH_BACK.shopStilY,
          width: 72,
          monochromeWhite: monochromeShopSponsor
        }
      )
    ] }),
    showMatchPrint && normalizedName && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("g", { fill: namesetInk, "aria-label": normalizedName, "data-match-name": normalizedName, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      LetterPaths,
      {
        letters: layoutMatchLetters(normalizedName, {
          baseline: MATCH_BACK.nameBaseline,
          capHeight: MATCH_BACK.nameCapHeight,
          maxWidth: MATCH_BACK.nameWidth,
          tracking: 27
        })
      }
    ) }),
    numbers.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "g",
      {
        "aria-label": numbers.map((glyph) => glyph.digit).join(""),
        fill: namesetInk,
        "data-match-number": numbers.map((glyph) => glyph.digit).join(""),
        children: numbers.map(({ digit: digit2, d, x, y, sx, sy, foot }, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("g", { transform: `translate(${x} ${y}) scale(${sx} ${sy})`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d, fillRule: "evenodd" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(DigitSignature, { x: foot, ink: monogramInk, bodyFill, starFill })
        ] }, `${i}-${digit2}`))
      }
    )
  ] });
}

// src/clubafricain/components/SleeveLionArt.tsx
var import_react = require("react");
var import_jsx_runtime3 = require("react/jsx-runtime");
function parseHex(hex) {
  const c = hex.replace("#", "");
  if (c.length !== 6) return [128, 128, 128];
  return [
    parseInt(c.slice(0, 2), 16),
    parseInt(c.slice(2, 4), 16),
    parseInt(c.slice(4, 6), 16)
  ];
}
function mixHex(a, b, t) {
  const [ar, ag, ab] = parseHex(a);
  const [br, bg, bb] = parseHex(b);
  const k = Math.max(0, Math.min(1, t));
  const r = Math.round(ar + (br - ar) * k);
  const g = Math.round(ag + (bg - ag) * k);
  const bl = Math.round(ab + (bb - ab) * k);
  return `rgb(${r},${g},${bl})`;
}
function sleeveLionInksFor(kitId, c) {
  if (kitId === "home") {
    return {
      light: mixHex(c.primary, "#EF303C", 0.22),
      mid: mixHex(c.primary, c.sleeveArtMid, 0.52),
      dark: mixHex(c.sleeveArtDark, c.sleeveArtMid, 0.22),
      fiber: c.sleeveArtDark
    };
  }
  return {
    light: mixHex(c.secondary, "#94A0B0", 0.48),
    mid: mixHex(c.primary, "#768090", 0.55),
    dark: mixHex(c.sleeveArtDark, "#4E5566", 0.55),
    fiber: c.sleeveArtDark
  };
}
function SleeveLionVector({
  variant,
  inks,
  layerFilter = "both",
  outline = null,
  includeBase = true,
  includeFibers = true,
  shadowOpacity = 1
}) {
  const uid = (0, import_react.useId)().replace(/[^a-zA-Z0-9]/g, "");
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
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("g", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "path",
        {
          d: isFront ? FITTED_FRONT_LION.cap : FITTED_BACK_MANE.roi,
          fill: "none",
          stroke: "rgba(148,163,184,0.65)",
          strokeWidth: sw * 0.9,
          strokeDasharray: isFront ? "8 5" : "4 3"
        }
      ),
      (layerFilter === "both" || layerFilter === "light") && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "path",
        {
          d: paths.light,
          fill: "none",
          stroke: "#38BDF8",
          strokeWidth: sw,
          strokeLinejoin: "round"
        }
      ),
      (layerFilter === "both" || layerFilter === "dark") && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "path",
        {
          d: paths.dark,
          fill: "none",
          stroke: outline,
          strokeWidth: sw,
          strokeLinejoin: "round"
        }
      )
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("g", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("defs", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("clipPath", { id: clipId, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: isFront ? FITTED_FRONT_LION.roi : FITTED_BACK_MANE.roi }) }),
      includeFibers && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("pattern", { id: fiberId, patternUnits: "userSpaceOnUse", width: fibStep, height: fibH, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "path",
        {
          d: `M${(fibStep * 0.2).toFixed(1)} 2v${(fibH * 0.34).toFixed(1)} M${(fibStep * 0.2).toFixed(1)} ${(fibH * 0.62).toFixed(1)}v${(fibH * 0.28).toFixed(1)} M${(fibStep * 0.72).toFixed(1)} 0v${(fibH * 0.2).toFixed(1)} M${(fibStep * 0.72).toFixed(1)} ${(fibH * 0.38).toFixed(1)}v${(fibH * 0.4).toFixed(1)}`,
          stroke: inks.fiber,
          strokeWidth: isFront ? 1.15 : 0.65
        }
      ) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("g", { clipPath: includeBase ? `url(#${clipId})` : void 0, children: [
      includeBase && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: 0, y: 0, width: w, height: h, fill: inks.mid }),
      (layerFilter === "both" || layerFilter === "light") && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "path",
        {
          d: paths.light,
          fill: inks.light,
          fillRule: "evenodd",
          opacity: 0.94 * shadowOpacity
        }
      ),
      (layerFilter === "both" || layerFilter === "dark") && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "path",
        {
          d: paths.dark,
          fill: inks.dark,
          fillRule: "evenodd",
          opacity: 0.96 * shadowOpacity
        }
      ),
      includeFibers && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "rect",
        {
          x: 0,
          y: 0,
          width: w,
          height: h,
          fill: `url(#${fiberId})`,
          opacity: 0.09
        }
      )
    ] })
  ] });
}
function SleeveLionPanel({
  kitId,
  side,
  sleeve,
  colors
}) {
  const inks = sleeveLionInksFor(kitId, colors);
  const matrix = side === "front" ? FRONT_SLEEVE_L_MATRIX : BACK_SLEEVE_L_MATRIX;
  const mirrorWrap = sleeve === "right" ? "translate(600 0) scale(-1 1)" : void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("g", { transform: mirrorWrap, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "path",
      {
        d: side === "front" ? "M28 95 L182 95 L182 232 Q112 262 30 202 Z" : "M28 95 L182 95 L182 246 Q112 268 30 206 Z",
        fill: side === "back" && kitId === "away" ? colors.primary : inks.mid
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("g", { transform: matrix, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      SleeveLionVector,
      {
        variant: side,
        inks,
        includeBase: false,
        includeFibers: true,
        shadowOpacity: side === "front" ? 1 : 0.96
      }
    ) })
  ] });
}

// src/clubafricain/components/TonalArt.tsx
var import_react2 = require("react");

// src/clubafricain/data/thirdPhotoContours.ts
var THIRD_PHOTO_CONTOURS = { "width": 313, "height": 488, "sourceCrop": "x=276..588, y=758..1245, from the linked 1080x1440 photograph", "measuredCoverage": 0.3557, "shadowContours": [[49, 459, 43, 460, 32, 471, 31, 477, 33, 484, 31, 487, 43, 487, 45, 472, 50, 460], [309, 455, 308, 463, 312, 471, 312, 455], [284, 432, 282, 432, 277, 437, 272, 446, 272, 451, 276, 453, 270, 459, 269, 475, 273, 479, 275, 487, 289, 487, 294, 478, 294, 468, 286, 458, 283, 463, 279, 461, 280, 457, 284, 454], [113, 433, 112, 444, 108, 450, 108, 453, 115, 460, 123, 451, 136, 447, 156, 451, 161, 455, 159, 462, 148, 461, 130, 464, 122, 474, 122, 477, 125, 480, 131, 480, 133, 485, 141, 479, 159, 483, 174, 479, 178, 475, 178, 470, 170, 463, 173, 457, 170, 444, 163, 436, 131, 426, 120, 427], [312, 416, 309, 417, 299, 427, 296, 436, 297, 441, 304, 447, 312, 440], [75, 415, 74, 420, 82, 435, 83, 431], [0, 414, 0, 435, 8, 444, 8, 451, 4, 455, 0, 454, 0, 478, 7, 480, 12, 475, 14, 456, 17, 449, 12, 440, 13, 436, 10, 426, 6, 418], [212, 404, 215, 407, 223, 408, 227, 403, 216, 402], [166, 358, 163, 362, 176, 376, 178, 386, 185, 393, 197, 401, 205, 403, 206, 402, 200, 393, 200, 384, 187, 368, 184, 361, 180, 358], [292, 357, 277, 357, 271, 354, 266, 357, 256, 359, 240, 377, 240, 382, 243, 385, 256, 383, 260, 381, 273, 367, 282, 363, 290, 362], [206, 354, 204, 359, 209, 372, 218, 379, 224, 380, 229, 378, 230, 371, 234, 365, 233, 360, 229, 356, 219, 351], [18, 351, 10, 361, 8, 367, 14, 381, 14, 386, 17, 390, 19, 407, 26, 423, 33, 430, 36, 438, 52, 454, 57, 456, 57, 461, 63, 472, 59, 486, 61, 487, 76, 482, 81, 487, 96, 487, 96, 483, 92, 478, 86, 463, 76, 454, 74, 448, 59, 431, 55, 423, 47, 416, 41, 404, 33, 397, 27, 384, 23, 369, 23, 353], [312, 335, 297, 339, 294, 342, 294, 345, 300, 348, 312, 345], [181, 338, 182, 343, 188, 343, 196, 348, 201, 346, 199, 340, 192, 335, 188, 334], [51, 308, 47, 309, 46, 319, 48, 324, 52, 319], [9, 287, 3, 300, 3, 314, 0, 321, 0, 343, 5, 337, 9, 317, 12, 312, 11, 301, 13, 295, 12, 290], [33, 255, 30, 258, 29, 265, 22, 277, 23, 316, 26, 323, 26, 335, 32, 349, 33, 358, 41, 374, 46, 379, 56, 396, 62, 399, 65, 394, 65, 388, 61, 384, 59, 378, 47, 359, 35, 323, 35, 313, 33, 310], [56, 248, 53, 248, 46, 255, 46, 262, 55, 263, 57, 261, 58, 251], [289, 247, 286, 249, 286, 256, 281, 261, 280, 265, 282, 268, 289, 271, 293, 275, 293, 279, 290, 284, 290, 291, 292, 293, 305, 294, 312, 282, 312, 276, 306, 275, 302, 272, 303, 261, 308, 252, 306, 250, 298, 250], [241, 241, 235, 241, 229, 248, 225, 248, 221, 245, 215, 246, 211, 243, 208, 244, 206, 249, 202, 252, 199, 261, 197, 281, 199, 285, 196, 293, 174, 304, 168, 316, 169, 319, 173, 320, 173, 323, 170, 325, 165, 322, 152, 335, 140, 360, 138, 376, 134, 382, 131, 382, 128, 379, 124, 366, 119, 359, 115, 362, 114, 365, 114, 382, 122, 399, 133, 410, 142, 415, 160, 419, 166, 422, 180, 423, 191, 420, 195, 424, 197, 434, 204, 449, 204, 452, 200, 456, 197, 463, 198, 474, 200, 477, 210, 480, 228, 480, 238, 475, 248, 467, 250, 461, 245, 455, 251, 452, 255, 447, 256, 437, 260, 430, 259, 417, 262, 414, 280, 412, 291, 407, 299, 409, 304, 399, 311, 392, 310, 380, 312, 377, 312, 360, 304, 370, 301, 383, 292, 394, 284, 394, 278, 398, 267, 401, 260, 407, 252, 410, 246, 409, 244, 411, 244, 416, 238, 421, 238, 430, 240, 433, 235, 437, 231, 453, 235, 465, 227, 466, 222, 465, 219, 462, 218, 457, 220, 449, 214, 444, 219, 439, 219, 432, 217, 428, 218, 422, 224, 419, 233, 418, 235, 416, 233, 412, 219, 415, 213, 420, 197, 419, 187, 415, 172, 412, 172, 404, 147, 395, 141, 388, 141, 385, 145, 381, 148, 373, 152, 368, 154, 361, 157, 358, 170, 330, 185, 320, 198, 314, 203, 301, 207, 297, 210, 297, 212, 300, 211, 311, 205, 317, 208, 327, 217, 338, 230, 343, 236, 348, 250, 347, 255, 349, 270, 342, 277, 343, 284, 339, 292, 331, 296, 330, 312, 316, 311, 302, 291, 316, 283, 318, 268, 326, 245, 326, 232, 335, 228, 334, 224, 330, 224, 327, 228, 322, 216, 310, 218, 307, 237, 305, 240, 303, 252, 307, 258, 306, 264, 300, 269, 288, 269, 282, 266, 279, 266, 266, 262, 257], [218, 252, 223, 252, 237, 266, 257, 281, 261, 291, 257, 296, 252, 297, 246, 293, 247, 287, 238, 283, 219, 285, 210, 291, 206, 291, 201, 287, 200, 284, 205, 276, 207, 268], [79, 217, 71, 210, 56, 210, 52, 206, 49, 214, 43, 220, 38, 221, 28, 227, 5, 248, 4, 256, 7, 258, 7, 260, 5, 262, 0, 261, 0, 278, 16, 261, 24, 255, 28, 246, 36, 251, 39, 243, 52, 231, 66, 230, 72, 232, 79, 238, 82, 243, 83, 250, 87, 254, 90, 248, 90, 243], [98, 198, 94, 203, 90, 218, 102, 226, 112, 227, 120, 213, 120, 208, 103, 199], [278, 196, 276, 199, 282, 212, 287, 213, 290, 210, 296, 210, 301, 215, 308, 215, 308, 220, 301, 227, 294, 228, 290, 232, 312, 238, 312, 206, 302, 203, 296, 199, 288, 199], [172, 189, 170, 188, 166, 192, 158, 194, 155, 199, 167, 206, 171, 206], [182, 187, 181, 199, 183, 209, 195, 230, 199, 234, 206, 237, 212, 234, 218, 236, 230, 236, 233, 232, 238, 233, 243, 237, 258, 235, 279, 235, 284, 232, 285, 227, 291, 222, 288, 218, 280, 221, 276, 215, 272, 213, 266, 213, 264, 215, 264, 221, 270, 226, 268, 228, 261, 225, 255, 219, 249, 221, 236, 221, 227, 226, 220, 226, 212, 221, 197, 199, 194, 190, 194, 172, 189, 175], [215, 162, 212, 163, 201, 175, 202, 181, 209, 191, 213, 193, 218, 189, 227, 176, 221, 166], [26, 160, 22, 160, 17, 163, 14, 163, 12, 158, 9, 160, 14, 168, 13, 185, 21, 194, 21, 198, 10, 209, 6, 217, 6, 222, 8, 224, 20, 217, 28, 217, 36, 206, 39, 193, 34, 187], [239, 157, 235, 163, 232, 178, 235, 195, 243, 203, 248, 203, 253, 198, 269, 203, 272, 198, 271, 195, 257, 188, 247, 180, 242, 168, 241, 158], [275, 149, 269, 157, 265, 169, 268, 173, 276, 175, 289, 182, 293, 178, 297, 160, 293, 155, 279, 149], [304, 140, 303, 149, 312, 170, 312, 149, 310, 145], [43, 134, 38, 140, 38, 151, 48, 159, 48, 165, 43, 179, 50, 180, 55, 176, 58, 166, 51, 155, 51, 145, 49, 138], [140, 126, 135, 124, 131, 126, 129, 133, 131, 140, 120, 154, 122, 159, 126, 158, 143, 137, 144, 132], [36, 102, 33, 106, 31, 116, 33, 121, 36, 124, 39, 124, 42, 121, 43, 111, 40, 104], [47, 73, 46, 76, 54, 81, 57, 85, 54, 95, 61, 100, 70, 102, 74, 108, 73, 111, 62, 114, 57, 119, 56, 124, 61, 133, 80, 111, 85, 110, 89, 105, 93, 105, 98, 108, 96, 112, 89, 112, 88, 115, 98, 127, 98, 135, 103, 154, 99, 159, 94, 158, 85, 150, 74, 144, 66, 142, 62, 143, 68, 150, 68, 164, 94, 190, 101, 184, 105, 175, 105, 163, 112, 138, 111, 117, 103, 102, 92, 94, 86, 87, 76, 81, 68, 79, 61, 74], [4, 64, 0, 66, 0, 73, 2, 77, 0, 88, 5, 88, 8, 90, 10, 94, 10, 101, 1, 113, 2, 119, 0, 125, 0, 135, 6, 144, 21, 151, 26, 151, 31, 146, 29, 139, 30, 130, 22, 123, 11, 119, 9, 114, 19, 99, 21, 92, 31, 85, 34, 72, 16, 64], [22, 43, 22, 46, 26, 49, 33, 47, 27, 42], [299, 22, 296, 26, 296, 35, 291, 41, 293, 49, 291, 63, 296, 71, 293, 76, 291, 89, 287, 93, 263, 87, 259, 92, 257, 106, 258, 109, 268, 118, 276, 119, 281, 114, 282, 104, 289, 96, 291, 96, 296, 103, 294, 117, 301, 125, 308, 114, 309, 101, 301, 95, 304, 79, 295, 70, 299, 63, 299, 51, 302, 49, 309, 52, 311, 51, 312, 39, 307, 40, 302, 44, 296, 40, 302, 31, 310, 30, 305, 24], [22, 22, 10, 23, 8, 25, 8, 28, 0, 42, 0, 47, 2, 50, 7, 51, 11, 48, 16, 34, 24, 26], [191, 17, 180, 18, 168, 14, 157, 25, 159, 30, 157, 41, 160, 43, 171, 41, 182, 43, 189, 39, 195, 41, 214, 54, 226, 69, 230, 80, 227, 82, 216, 80, 212, 75, 212, 69, 204, 60, 196, 56, 185, 57, 176, 64, 174, 69, 178, 77, 182, 79, 202, 76, 206, 79, 204, 85, 189, 99, 179, 98, 175, 91, 171, 89, 161, 77, 157, 78, 167, 93, 178, 104, 190, 112, 199, 112, 204, 110, 227, 92, 230, 94, 237, 107, 246, 116, 248, 122, 244, 126, 236, 124, 222, 124, 207, 127, 187, 134, 180, 134, 162, 144, 146, 157, 131, 181, 128, 200, 131, 215, 135, 223, 130, 229, 113, 239, 98, 256, 86, 275, 84, 286, 81, 291, 86, 293, 90, 285, 97, 279, 107, 264, 127, 246, 134, 243, 153, 242, 168, 248, 171, 251, 171, 254, 176, 263, 176, 268, 172, 273, 163, 274, 146, 268, 136, 269, 108, 290, 99, 295, 93, 296, 92, 298, 94, 302, 88, 306, 85, 306, 81, 299, 74, 295, 73, 293, 79, 290, 72, 285, 67, 276, 72, 264, 72, 260, 68, 259, 65, 262, 61, 272, 56, 299, 59, 314, 65, 321, 63, 331, 72, 344, 73, 348, 64, 357, 64, 360, 69, 366, 80, 370, 84, 375, 89, 413, 91, 418, 95, 413, 100, 390, 100, 382, 95, 372, 96, 357, 101, 352, 113, 346, 120, 350, 125, 350, 136, 341, 142, 329, 141, 306, 138, 303, 125, 314, 123, 326, 126, 333, 126, 340, 124, 342, 119, 341, 113, 331, 108, 328, 96, 329, 92, 332, 89, 338, 85, 338, 80, 334, 76, 322, 70, 318, 68, 314, 77, 310, 89, 315, 96, 315, 103, 312, 117, 303, 135, 285, 150, 284, 152, 290, 157, 295, 161, 297, 168, 296, 173, 291, 184, 271, 186, 251, 182, 235, 174, 227, 160, 220, 152, 219, 142, 222, 138, 218, 139, 211, 143, 204, 145, 192, 150, 184, 177, 160, 207, 148, 212, 148, 219, 145, 229, 145, 236, 142, 245, 146, 250, 146, 258, 152, 262, 150, 262, 144, 255, 134, 254, 121, 250, 109, 242, 95, 231, 82, 232, 80, 243, 82, 244, 80, 241, 74, 220, 46, 217, 39, 202, 23], [86, 349, 89, 354, 80, 358, 79, 353, 83, 349], [38, 14, 37, 18, 43, 24, 44, 18, 41, 14], [141, 4, 138, 10, 138, 17, 143, 19, 148, 15, 148, 13], [212, 0, 227, 11, 232, 23, 240, 28, 243, 36, 252, 49, 254, 49, 257, 45, 263, 48, 258, 57, 258, 63, 255, 70, 255, 75, 258, 76, 261, 71, 261, 65, 275, 44, 278, 30, 284, 19, 286, 12, 284, 0, 272, 0, 267, 7, 269, 31, 264, 35, 259, 32, 255, 15, 244, 10, 235, 0], [160, 0, 164, 7, 168, 10, 175, 4, 175, 0], [92, 0, 95, 9, 110, 1, 112, 3, 113, 8, 107, 21, 109, 44, 123, 44, 126, 48, 122, 57, 113, 64, 107, 60, 100, 50, 89, 45, 85, 45, 79, 55, 78, 60, 80, 66, 85, 70, 107, 70, 112, 77, 115, 88, 141, 114, 156, 122, 168, 122, 170, 120, 169, 116, 160, 111, 138, 91, 125, 67, 127, 62, 138, 54, 139, 44, 149, 37, 150, 32, 145, 31, 137, 37, 123, 39, 121, 37, 122, 22, 129, 9, 128, 3, 125, 0], [71, 0, 48, 0, 48, 2, 57, 9, 68, 12, 57, 34, 52, 39, 47, 40, 39, 48, 42, 53, 59, 53, 77, 38, 85, 29, 86, 19, 83, 11, 80, 8, 76, 8, 69, 12, 67, 11], [0, 0, 0, 5, 5, 7, 17, 8, 22, 11, 28, 10, 27, 4, 24, 0]], "mainContours": [[124, 474, 125, 478, 140, 477, 141, 465, 131, 464], [47, 460, 44, 460, 33, 472, 33, 479, 40, 484, 43, 482, 44, 472, 48, 464], [272, 459, 269, 473, 273, 478, 276, 487, 287, 487, 293, 478, 293, 467, 288, 463, 285, 466, 281, 465, 275, 459], [284, 433, 282, 433, 277, 438, 273, 448, 277, 449, 280, 454, 284, 451], [114, 433, 114, 444, 110, 449, 110, 453, 115, 458, 117, 458, 123, 450, 133, 447, 148, 448, 161, 453, 162, 460, 167, 464, 165, 466, 154, 462, 148, 462, 144, 464, 147, 467, 145, 477, 149, 481, 165, 481, 172, 479, 177, 475, 177, 469, 168, 464, 172, 458, 172, 453, 168, 442, 163, 437, 132, 427, 123, 427], [312, 417, 309, 418, 300, 427, 297, 434, 297, 440, 304, 446, 312, 439], [232, 415, 227, 414, 220, 416, 215, 421, 216, 422, 224, 418, 229, 418], [0, 414, 0, 433, 8, 442, 8, 452, 5, 455, 0, 455, 0, 477, 3, 479, 9, 479, 11, 476, 11, 468, 16, 448, 12, 442, 12, 434, 6, 419], [312, 361, 307, 366, 304, 372, 303, 380, 292, 396, 285, 395, 281, 398, 268, 402, 253, 413, 250, 421, 242, 421, 239, 424, 239, 429, 242, 432, 242, 435, 236, 437, 232, 452, 232, 456, 237, 466, 236, 468, 222, 466, 217, 460, 219, 449, 213, 448, 210, 445, 213, 441, 216, 441, 219, 436, 215, 424, 205, 421, 194, 421, 197, 426, 198, 435, 206, 449, 206, 452, 201, 456, 198, 462, 198, 471, 201, 477, 207, 479, 228, 479, 243, 471, 248, 466, 249, 460, 243, 458, 242, 455, 244, 453, 250, 452, 254, 448, 255, 438, 259, 432, 258, 416, 262, 413, 282, 411, 292, 406, 298, 408, 301, 405, 301, 402, 310, 391, 309, 381, 312, 376], [166, 359, 164, 363, 178, 377, 179, 386, 199, 401, 202, 401, 203, 399, 199, 393, 199, 383, 191, 375, 184, 362, 181, 359], [291, 358, 289, 356, 275, 357, 270, 355, 262, 359, 257, 359, 250, 365, 241, 377, 240, 381, 243, 384, 256, 382, 260, 380, 273, 366, 290, 361], [207, 354, 205, 356, 205, 360, 209, 370, 217, 370, 220, 373, 218, 376, 219, 378, 228, 378, 230, 375, 230, 369, 233, 365, 232, 360, 220, 352], [19, 351, 9, 364, 15, 386, 18, 390, 19, 405, 26, 422, 33, 429, 37, 438, 52, 452, 59, 453, 61, 455, 60, 465, 64, 474, 60, 484, 65, 485, 75, 481, 78, 482, 82, 487, 95, 487, 95, 484, 85, 463, 78, 457, 68, 457, 66, 455, 66, 453, 71, 449, 67, 440, 59, 433, 54, 423, 47, 417, 40, 404, 31, 395, 23, 371, 23, 355], [312, 337, 307, 336, 298, 339, 294, 343, 299, 347, 311, 345], [181, 339, 183, 343, 190, 343, 195, 347, 200, 346, 199, 341, 193, 336, 186, 335], [162, 326, 153, 335, 152, 339, 146, 347, 144, 355, 141, 359, 141, 366, 137, 381, 133, 384, 129, 382, 125, 374, 124, 367, 118, 360, 115, 363, 114, 368, 115, 384, 123, 399, 136, 411, 144, 415, 159, 418, 165, 421, 180, 422, 184, 419, 183, 416, 168, 414, 166, 411, 171, 406, 165, 404, 161, 400, 145, 395, 140, 388, 140, 384, 145, 380, 147, 373, 152, 367, 153, 362, 166, 339, 169, 329, 165, 326], [50, 309, 47, 311, 48, 323, 51, 321], [312, 302, 293, 316, 283, 319, 266, 329, 249, 326, 234, 336, 229, 336, 223, 331, 226, 321, 217, 313, 214, 312, 206, 320, 210, 329, 217, 337, 226, 340, 237, 347, 249, 346, 255, 348, 271, 341, 277, 342, 284, 338, 291, 331, 298, 328, 304, 321, 312, 316], [10, 289, 7, 290, 3, 301, 4, 312, 0, 322, 0, 342, 4, 337, 8, 318, 12, 310, 12, 292], [201, 288, 198, 289, 194, 296, 186, 298, 172, 307, 170, 315, 178, 317, 176, 321, 177, 324, 198, 312, 200, 302, 207, 294], [245, 287, 240, 284, 227, 284, 215, 288, 210, 294, 213, 297, 214, 303, 216, 305, 224, 306, 236, 304, 239, 301, 237, 294], [266, 283, 262, 285, 263, 293, 251, 302, 253, 306, 258, 305, 262, 300, 267, 287], [32, 257, 29, 267, 22, 279, 22, 304, 24, 309, 24, 318, 27, 325, 27, 336, 33, 350, 33, 356, 41, 373, 46, 378, 56, 394, 61, 397, 64, 390, 61, 387, 52, 367, 46, 359, 35, 325, 32, 296, 32, 267, 34, 260], [215, 250, 205, 251, 202, 254, 197, 276, 199, 283, 204, 277, 207, 267, 216, 252], [289, 248, 287, 250, 288, 253, 296, 252, 299, 257, 293, 261, 285, 260, 281, 263, 281, 265, 294, 275, 290, 290, 294, 293, 304, 293, 305, 289, 312, 280, 311, 276, 304, 275, 301, 271, 302, 261, 307, 253, 305, 251, 297, 251], [55, 248, 52, 249, 46, 256, 46, 260, 52, 263, 57, 259, 57, 250], [225, 251, 234, 263, 246, 272, 251, 273, 258, 279, 262, 277, 264, 265, 262, 259, 256, 253, 239, 243, 233, 249, 228, 249], [312, 237, 312, 227, 307, 225, 294, 232], [230, 226, 244, 235, 272, 235, 281, 232, 281, 227, 279, 225, 273, 229, 267, 230, 259, 228, 255, 222, 250, 228, 247, 228, 244, 222, 236, 222], [268, 215, 266, 219, 270, 223, 275, 224, 275, 218, 271, 215], [76, 214, 69, 210, 63, 209, 56, 211, 52, 208, 48, 217, 51, 222, 50, 228, 47, 228, 42, 222, 38, 222, 25, 230, 5, 249, 5, 254, 9, 259, 6, 263, 0, 263, 0, 277, 25, 253, 26, 247, 22, 243, 24, 239, 27, 239, 29, 244, 36, 250, 39, 242, 51, 230, 68, 230, 73, 232, 78, 236, 82, 242, 84, 250, 87, 252, 90, 245, 83, 225], [98, 199, 95, 202, 91, 213, 91, 218, 104, 226, 110, 227, 114, 224, 120, 209, 104, 200], [278, 199, 283, 204, 285, 209, 298, 208, 301, 211, 309, 212, 312, 221, 311, 206, 302, 204, 292, 199], [172, 190, 170, 189, 167, 192, 158, 195, 156, 199, 169, 206, 172, 203], [192, 173, 182, 189, 183, 208, 196, 230, 203, 235, 210, 233, 226, 235, 229, 228, 222, 228, 213, 224, 207, 213, 199, 205, 193, 188, 194, 174], [216, 163, 213, 163, 202, 175, 202, 180, 211, 192, 214, 192, 226, 177, 225, 172], [24, 160, 15, 167, 13, 178, 14, 186, 21, 193, 22, 198, 11, 209, 7, 217, 8, 223, 12, 222, 17, 217, 29, 216, 36, 204, 36, 198, 38, 194, 33, 189, 33, 183, 28, 171, 28, 165], [239, 159, 235, 165, 233, 176, 234, 190, 238, 198, 243, 202, 246, 202, 253, 194, 262, 198, 266, 198, 268, 195, 265, 192, 257, 189, 246, 180], [275, 150, 269, 159, 266, 170, 271, 174, 278, 175, 286, 181, 290, 181, 292, 179, 296, 160, 289, 154, 280, 150], [305, 142, 303, 146, 312, 168, 312, 150], [43, 136, 39, 140, 39, 151, 41, 154, 49, 158, 49, 163, 44, 176, 44, 179, 48, 180, 55, 175, 57, 166, 49, 154, 50, 147, 48, 139, 46, 136], [137, 125, 134, 125, 130, 130, 132, 139, 121, 154, 122, 158, 126, 157, 134, 149, 136, 144, 143, 136, 142, 129], [36, 103, 34, 105, 32, 118, 36, 123, 40, 123, 42, 120, 42, 110], [263, 88, 260, 92, 258, 107, 269, 117, 277, 118, 280, 114, 281, 105, 287, 94, 268, 88], [296, 74, 293, 78, 290, 94, 296, 100, 295, 117, 300, 122, 302, 122, 308, 112, 308, 101, 300, 95, 303, 79], [49, 74, 48, 75, 58, 84, 55, 94, 56, 96, 62, 100, 70, 101, 75, 108, 73, 112, 63, 114, 57, 120, 57, 125, 61, 131, 75, 116, 76, 113, 82, 110, 88, 102, 95, 104, 100, 108, 100, 112, 98, 114, 90, 115, 92, 119, 99, 125, 99, 136, 104, 152, 102, 158, 96, 160, 84, 150, 74, 145, 65, 144, 69, 150, 70, 165, 94, 189, 100, 184, 104, 176, 104, 164, 110, 146, 112, 131, 110, 116, 102, 102, 90, 94, 84, 87, 60, 74], [79, 91, 83, 96, 80, 99, 76, 99, 75, 96], [5, 65, 0, 68, 4, 77, 0, 87, 5, 87, 9, 90, 10, 102, 3, 113, 3, 131, 1, 136, 7, 144, 21, 150, 27, 150, 30, 147, 27, 137, 29, 133, 28, 129, 24, 125, 11, 120, 8, 117, 8, 114, 18, 100, 22, 89, 29, 85, 32, 72, 16, 65], [198, 57, 185, 58, 177, 64, 176, 70, 183, 77, 188, 75, 205, 76, 208, 80, 197, 94, 196, 99, 189, 103, 177, 98, 176, 101, 183, 104, 185, 108, 190, 111, 197, 111, 204, 109, 218, 99, 225, 91, 228, 91, 232, 95, 238, 107, 249, 120, 247, 127, 248, 136, 246, 138, 243, 138, 238, 134, 223, 136, 223, 133, 232, 127, 230, 125, 222, 125, 205, 130, 213, 133, 218, 137, 214, 141, 206, 143, 199, 140, 193, 143, 188, 143, 187, 139, 192, 137, 194, 134, 193, 133, 188, 135, 179, 135, 150, 154, 138, 170, 130, 187, 129, 202, 131, 207, 131, 214, 136, 222, 135, 225, 130, 230, 124, 232, 114, 239, 101, 253, 87, 274, 85, 288, 87, 289, 89, 285, 97, 278, 109, 261, 132, 242, 149, 241, 156, 242, 167, 247, 172, 247, 172, 254, 176, 260, 177, 265, 176, 270, 172, 274, 164, 275, 152, 270, 138, 269, 109, 290, 96, 298, 97, 303, 94, 306, 83, 307, 79, 301, 67, 290, 71, 287, 71, 284, 66, 275, 71, 266, 71, 261, 68, 260, 65, 263, 61, 275, 60, 287, 57, 292, 57, 301, 60, 315, 66, 320, 64, 332, 74, 346, 74, 349, 69, 353, 65, 360, 68, 364, 74, 365, 84, 371, 90, 412, 92, 414, 94, 412, 95, 403, 99, 392, 99, 381, 94, 371, 95, 356, 97, 353, 109, 348, 112, 345, 115, 345, 122, 350, 126, 349, 136, 340, 141, 331, 140, 305, 137, 304, 125, 316, 124, 328, 127, 339, 123, 343, 119, 342, 113, 332, 109, 329, 95, 330, 92, 333, 93, 341, 88, 343, 79, 335, 79, 329, 76, 323, 66, 317, 67, 312, 79, 309, 85, 313, 93, 315, 104, 311, 122, 298, 131, 288, 133, 282, 143, 284, 149, 278, 153, 281, 154, 290, 158, 295, 169, 295, 179, 280, 184, 269, 185, 251, 182, 236, 174, 228, 166, 225, 161, 221, 150, 220, 146, 222, 140, 222, 138, 220, 137, 216, 143, 202, 144, 192, 150, 183, 176, 160, 193, 152, 202, 150, 206, 147, 212, 147, 218, 144, 225, 145, 234, 140, 237, 140, 245, 145, 252, 146, 257, 151, 261, 150, 261, 143, 254, 135, 253, 122, 249, 108, 242, 96, 229, 84, 224, 86, 217, 84, 210, 77, 210, 70, 205, 66, 204, 61], [77, 357, 78, 352, 84, 347, 89, 350, 96, 350, 92, 355, 82, 360, 79, 360], [161, 233, 164, 232, 168, 238, 164, 239], [312, 41, 307, 42, 303, 46, 294, 42, 293, 43, 294, 49, 292, 54, 292, 63, 295, 68, 298, 64, 298, 51, 301, 48, 309, 51, 312, 48], [84, 47, 79, 58, 80, 65, 87, 70, 106, 68, 111, 74, 116, 88, 139, 112, 158, 122, 167, 122, 169, 120, 167, 115, 160, 112, 138, 92, 130, 76, 123, 68, 124, 64, 133, 56, 132, 53, 136, 49, 138, 42, 144, 39, 149, 34, 148, 32, 145, 32, 138, 38, 125, 41, 128, 51, 119, 67, 109, 64, 99, 55, 99, 52, 96, 49, 89, 46], [297, 25, 298, 30, 308, 29, 302, 23], [22, 23, 13, 23, 9, 26, 1, 42, 1, 48, 3, 50, 8, 50, 10, 48, 16, 33, 23, 27], [158, 25, 160, 30, 159, 40, 161, 42, 181, 42, 191, 38, 213, 52, 227, 69, 231, 78, 238, 81, 242, 80, 239, 72, 225, 53, 217, 46, 216, 41, 205, 26, 192, 18, 181, 19, 168, 16], [79, 9, 76, 9, 68, 14, 59, 30, 57, 37, 54, 40, 47, 41, 41, 48, 43, 53, 58, 53, 84, 30, 86, 23, 82, 12], [141, 7, 138, 12, 138, 16, 140, 18, 144, 18, 147, 16, 147, 13], [283, 0, 273, 0, 268, 7, 270, 30, 266, 35, 258, 37, 259, 41, 265, 48, 265, 52, 259, 60, 261, 62, 264, 60, 267, 53, 273, 46, 278, 28, 282, 22, 285, 11], [215, 0, 221, 2, 227, 7, 232, 15, 233, 22, 235, 24, 241, 24, 244, 28, 245, 34, 257, 31, 256, 21, 252, 13, 243, 10, 234, 0], [161, 0, 166, 7, 170, 7, 174, 4, 174, 0], [123, 0, 114, 1, 116, 8, 110, 14, 108, 20, 109, 36, 113, 41, 119, 40, 122, 31, 122, 20, 129, 7], [94, 0, 97, 7, 104, 4, 106, 1], [49, 0, 51, 4, 62, 11, 66, 10, 70, 4, 70, 0], [0, 0, 0, 4, 7, 7, 16, 7, 23, 11, 27, 10, 27, 6, 23, 0]] };

// src/clubafricain/lib/thirdPatternMath.ts
var MOTIF_WIDTH = THIRD_PHOTO_CONTOURS.width;
var MOTIF_HEIGHT = THIRD_PHOTO_CONTOURS.height;
function warp([x, y], variant) {
  if (variant === 0) return [x, y];
  const u = x / MOTIF_WIDTH;
  const v = y / MOTIF_HEIGHT;
  const dx = 4.2 * Math.sin(2 * Math.PI * v + 1.13) * Math.sin(Math.PI * u) ** 2;
  const dy = 3.2 * Math.sin(2 * Math.PI * u + 0.77) * Math.sin(Math.PI * v) ** 2;
  return [x + dx, y + dy];
}
function cornerFactor(previous, point, next) {
  const ax = point[0] - previous[0];
  const ay = point[1] - previous[1];
  const bx = next[0] - point[0];
  const by = next[1] - point[1];
  const lengths = Math.hypot(ax, ay) * Math.hypot(bx, by);
  if (lengths < 1e-4) return 0;
  const alignment = (ax * bx + ay * by) / lengths;
  return Math.max(0, Math.min(1, (alignment - 0.1) / 0.8));
}
var fmt2 = (value) => value.toFixed(1);
function fitContours(contours, variant = 0) {
  const result = [];
  for (const flat of contours) {
    const points = [];
    for (let i = 0; i < flat.length - 1; i += 2) {
      points.push(warp([flat[i], flat[i + 1]], variant));
    }
    if (points.length < 3) continue;
    const n = points.length;
    const tangents = points.map((p, i) => {
      const prev = points[(i - 1 + n) % n];
      const next = points[(i + 1) % n];
      const k = cornerFactor(prev, p, next) / 6;
      return [(next[0] - prev[0]) * k, (next[1] - prev[1]) * k];
    });
    let path = `M${fmt2(points[0][0])} ${fmt2(points[0][1])}`;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const a = points[i];
      const b = points[j];
      const ta = tangents[i];
      const tb = tangents[j];
      path += `C${fmt2(a[0] + ta[0])} ${fmt2(a[1] + ta[1])} `;
      path += `${fmt2(b[0] - tb[0])} ${fmt2(b[1] - tb[1])} `;
      path += `${fmt2(b[0])} ${fmt2(b[1])}`;
    }
    result.push(`${path}Z`);
  }
  return result.join("");
}
var FITTED_MOTIFS = [0, 1].map((v) => ({
  main: fitContours(THIRD_PHOTO_CONTOURS.mainContours, v),
  shadow: fitContours(THIRD_PHOTO_CONTOURS.shadowContours, v)
}));
var placement = (cx, cy, scale, angle, variant, mirror = false, opacity = 1) => ({ cx, cy, scale, angle, variant, mirror, opacity });
var TORSO_TONAL_ART = [
  placement(205, 144, 0.69, -5, 0),
  placement(400, 155, 0.68, 5, 1, true, 0.94),
  placement(107, 402, 0.68, 6, 1, true, 0.95),
  placement(296, 405, 0.73, -2, 0),
  placement(485, 402, 0.69, 7, 1),
  placement(212, 659, 0.66, 4, 1, true, 0.92),
  placement(407, 660, 0.67, -4, 0, false, 0.92)
];
var BACK_TONAL_ART = TORSO_TONAL_ART.map((item, i) => ({
  ...item,
  cx: 600 - item.cx + (i % 2 === 0 ? 8 : -8),
  angle: -item.angle,
  mirror: !item.mirror,
  variant: 1 - item.variant
}));
var SLEEVE_LEFT_TONAL_ART = [
  placement(111, 144, 0.48, 24, 0),
  placement(203, 242, 0.4, -12, 1, true, 0.84)
];
var SLEEVE_RIGHT_TONAL_ART = SLEEVE_LEFT_TONAL_ART.map(
  (item) => ({ ...item, cx: 600 - item.cx, angle: -item.angle, mirror: !item.mirror })
);
var REFERENCE_TONAL_ART = [
  placement(MOTIF_WIDTH / 2, MOTIF_HEIGHT / 2, 1, 0, 0)
];

// src/clubafricain/components/TonalArt.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function tone(hex, towardWhite) {
  const value = hex.replace("#", "");
  const channels = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16));
  const mapped = channels.map((c) => Math.round(c + (255 - c) * towardWhite));
  return `rgb(${mapped.join(",")})`;
}
function tonalInksFor(colors) {
  return {
    ink: tone(colors.secondary, 0.2),
    echo: tone(colors.sleeveArtDark, 0.06),
    ground: colors.primary
  };
}
function TonalArtDefs({
  prefix,
  inks,
  outline = null
}) {
  const fadeX = `${prefix}-fade-x`;
  const fadeY = `${prefix}-fade-y`;
  const maskX = `${prefix}-mask-x`;
  const maskY = `${prefix}-mask-y`;
  const fibers = `${prefix}-fiber-strands`;
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("linearGradient", { id: fadeX, gradientUnits: "userSpaceOnUse", x1: "0", y1: "0", x2: MOTIF_WIDTH, y2: "0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("stop", { offset: "0%", stopColor: "#000" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("stop", { offset: "10%", stopColor: "#fff" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("stop", { offset: "90%", stopColor: "#fff" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("stop", { offset: "100%", stopColor: "#000" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("linearGradient", { id: fadeY, gradientUnits: "userSpaceOnUse", x1: "0", y1: "0", x2: "0", y2: MOTIF_HEIGHT, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("stop", { offset: "0%", stopColor: "#000" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("stop", { offset: "8%", stopColor: "#fff" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("stop", { offset: "92%", stopColor: "#fff" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("stop", { offset: "100%", stopColor: "#000" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("mask", { id: maskX, maskUnits: "userSpaceOnUse", x: "0", y: "0", width: MOTIF_WIDTH, height: MOTIF_HEIGHT, style: { maskType: "luminance" }, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { width: MOTIF_WIDTH, height: MOTIF_HEIGHT, fill: `url(#${fadeX})` }) }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("mask", { id: maskY, maskUnits: "userSpaceOnUse", x: "0", y: "0", width: MOTIF_WIDTH, height: MOTIF_HEIGHT, style: { maskType: "luminance" }, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { width: MOTIF_WIDTH, height: MOTIF_HEIGHT, fill: `url(#${fadeY})` }) }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("pattern", { id: fibers, patternUnits: "userSpaceOnUse", width: "6", height: "32", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M1 2v11 M1 21v8 M4.5 0v4 M4.5 11v14", stroke: inks.ground, strokeWidth: "0.8" }) }),
    FITTED_MOTIFS.map((motif, i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("g", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("g", { id: `${prefix}-shadow-${i}`, mask: `url(#${maskX})`, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("g", { mask: `url(#${maskY})`, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: motif.shadow, fill: "#fff", fillRule: "evenodd" }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("g", { id: `${prefix}-main-${i}`, mask: `url(#${maskX})`, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("g", { mask: `url(#${maskY})`, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: motif.main, fill: "#fff", fillRule: "evenodd" }) }) }),
      outline && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("g", { id: `${prefix}-outline-${i}`, mask: `url(#${maskX})`, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("g", { mask: `url(#${maskY})`, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: motif.main, fill: "none", stroke: outline, strokeWidth: "0.95", strokeLinejoin: "round" }) }) })
    ] }, i))
  ] });
}
function TonalArt({
  prefix,
  items,
  inks,
  strength = 1,
  outline = null
}) {
  const uid = (0, import_react2.useId)().replace(/[^a-zA-Z0-9]/g, "");
  const shadowMask = `${prefix}-${uid}-shadow-union`;
  const mainMask = `${prefix}-${uid}-main-union`;
  const fiberPattern = `${prefix}-fiber-strands`;
  const uses = (layer) => items.map((item, i) => {
    const sx = item.scale * (item.mirror ? -1 : 1);
    const transform = `translate(${item.cx} ${item.cy}) rotate(${item.angle}) scale(${sx} ${item.scale}) translate(${-MOTIF_WIDTH / 2} ${-MOTIF_HEIGHT / 2})`;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "use",
      {
        href: `#${prefix}-${layer}-${item.variant}`,
        transform,
        opacity: Math.max(0, Math.min(1, item.opacity))
      },
      i
    );
  });
  if (outline) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("g", { opacity: Math.min(1, strength), children: uses("outline") });
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("g", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("defs", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("mask", { id: shadowMask, maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "600", height: "640", style: { maskType: "luminance" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { width: "600", height: "640", fill: "#000" }),
        uses("shadow")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("mask", { id: mainMask, maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "600", height: "640", style: { maskType: "luminance" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { width: "600", height: "640", fill: "#000" }),
        uses("main")
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { width: "600", height: "640", fill: inks.echo, opacity: Math.min(0.75, 0.32 * strength), mask: `url(#${shadowMask})` }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { width: "600", height: "640", fill: inks.ink, opacity: Math.min(0.75, 0.3 * strength), mask: `url(#${mainMask})` }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("rect", { width: "600", height: "640", fill: `url(#${fiberPattern})`, opacity: "0.22", mask: `url(#${mainMask})` })
  ] });
}

// src/clubafricain/components/ClubAfricainCrest.tsx
var import_react3 = require("react");
var import_jsx_runtime5 = require("react/jsx-runtime");
var ALL_CREST_LAYERS_ON = {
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
  monogramALeg: true
};
var ClubAfricainCrest = (0, import_react3.forwardRef)(
  function ClubAfricainCrest2({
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
    title = "Club Africain Official Crest 1920"
  }, ref) {
    const uid = (0, import_react3.useId)().replace(/:/g, "");
    const vis = {
      ...ALL_CREST_LAYERS_ON,
      star: showStar,
      outerDieCut: showOuterDieCut,
      ...layers
    };
    const op = (key) => {
      if (!vis[key]) return 0;
      if (!highlightLayer) return 1;
      return highlightLayer === key ? 1 : 0.14;
    };
    const clipId = `ca-lower-${uid}`;
    const starGradId = `ca-star-${uid}`;
    const reliefId = `ca-relief-${uid}`;
    const viewBox = showStar ? CREST_VIEWBOX_WITH_STAR : CREST_VIEWBOX_NO_STAR;
    const shieldY = showStar ? CREST_SHIELD_OFFSET_Y : 0;
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      "svg",
      {
        ref,
        viewBox,
        width,
        height,
        className,
        role: "img",
        "aria-label": title,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("title", { children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("defs", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("clipPath", { id: clipId, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.lowerShieldClip }) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("linearGradient", { id: starGradId, x1: "12%", y1: "6%", x2: "88%", y2: "94%", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("stop", { offset: "0%", stopColor: "#DDE2E0" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("stop", { offset: "42%", stopColor: starColor }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("stop", { offset: "76%", stopColor: "#8E9695" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("stop", { offset: "100%", stopColor: "#B8C0BE" })
            ] }),
            siliconRelief && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("filter", { id: reliefId, x: "-12%", y: "-12%", width: "124%", height: "128%", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("feDropShadow", { dx: "0", dy: "6", stdDeviation: "6", floodColor: "#000000", floodOpacity: "0.28" }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("g", { filter: siliconRelief ? `url(#${reliefId})` : void 0, children: [
            showStar && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("g", { style: { opacity: op("star"), transition: "opacity 160ms ease" }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "path",
              {
                d: CREST_STAR_PATH,
                fill: metallicStar ? `url(#${starGradId})` : starColor,
                stroke: siliconRelief ? "rgba(255,255,255,0.45)" : "none",
                strokeWidth: siliconRelief ? 2.5 : 0
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("g", { transform: `translate(0.167, ${shieldY})`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "path",
                {
                  d: CREST_PATHS.outerDieCut,
                  fill: white,
                  style: { opacity: op("outerDieCut"), transition: "opacity 160ms ease" }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "path",
                {
                  d: CREST_PATHS.innerWhiteShield,
                  fill: white,
                  style: { opacity: op("innerField"), transition: "opacity 160ms ease" }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "path",
                {
                  d: CREST_PATHS.outerRedFrame,
                  fill: red,
                  style: { opacity: op("shieldFrame"), transition: "opacity 160ms ease" }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("g", { style: { opacity: op("stripes"), transition: "opacity 160ms ease" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("g", { clipPath: `url(#${clipId})`, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.stripe1, fill: red }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.stripe2, fill: red }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.stripe3, fill: red })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                  "path",
                  {
                    d: CREST_PATHS.lowerShieldStroke,
                    fill: "none",
                    stroke: red,
                    strokeWidth: 8,
                    strokeMiterlimit: 10
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("g", { style: { opacity: op("topRibbon"), transition: "opacity 160ms ease" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.ribbonTailLeft, fill: red }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.ribbonTailRight, fill: red }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.ribbonBanner, fill: red })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("g", { style: { opacity: op("year1920"), transition: "opacity 160ms ease" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.year1, fill: red }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.year9, fill: red }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.year2, fill: red }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.year0, fill: red })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("g", { style: { opacity: op("monogramA"), transition: "opacity 160ms ease" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.monogramAWhite, fill: white }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.monogramAOutline, fill: red })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("g", { style: { opacity: op("monogramC"), transition: "opacity 160ms ease" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.monogramCWhite, fill: white }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.monogramCOutline, fill: red })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("g", { style: { opacity: op("monogramALeg"), transition: "opacity 160ms ease" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.monogramALegWhite, fill: white }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.monogramALegOutline, fill: red })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("g", { style: { opacity: op("arabicText"), transition: "opacity 160ms ease" }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: CREST_PATHS.arabicCalligraphy, fill: white }) })
            ] })
          ] }),
          showGrid && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "g",
            {
              pointerEvents: "none",
              stroke: "#0EA5E9",
              strokeWidth: 1.6,
              fill: "none",
              opacity: 0.75,
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 20,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                  "rect",
                  {
                    x: 8,
                    y: showStar ? 6 : 2,
                    width: 684,
                    height: showStar ? 1042 : 872,
                    strokeDasharray: "10 8",
                    opacity: 0.45
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("line", { x1: 350, y1: 0, x2: 350, y2: showStar ? 1054 : 880, strokeDasharray: "12 6" }),
                showStar && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("circle", { cx: 350, cy: 74, r: 68, strokeDasharray: "6 6", opacity: 0.65 }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("line", { x1: 230, y1: 142, x2: 470, y2: 142, strokeWidth: 1.2 }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("line", { x1: 230, y1: 172, x2: 470, y2: 172, strokeWidth: 1.2 }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("text", { x: 480, y: 163, fill: "#0284C7", stroke: "none", fontWeight: 700, children: "GAP 30u" })
                ] }),
                [319, 413.5, 483.3, 577.8, 647.5, 742].map((sy, idx) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                  "line",
                  {
                    x1: 24,
                    y1: shieldY + sy,
                    x2: 676,
                    y2: shieldY + sy,
                    strokeDasharray: "4 8",
                    opacity: 0.5
                  },
                  idx
                )),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("circle", { cx: 351, cy: shieldY + 425, r: 16, stroke: "#F59E0B", strokeWidth: 3 }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("circle", { cx: 392, cy: shieldY + 430, r: 16, stroke: "#F59E0B", strokeWidth: 3 }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("circle", { cx: 312, cy: shieldY + 617, r: 16, stroke: "#10B981", strokeWidth: 3 }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("circle", { cx: 434, cy: shieldY + 642, r: 16, stroke: "#F59E0B", strokeWidth: 3 }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("text", { x: 18, y: shieldY + 420, fill: "#D97706", stroke: "none", fontSize: 17, fontWeight: 700, children: "\u25CF C OVER A" }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("text", { x: 18, y: shieldY + 625, fill: "#059669", stroke: "none", fontSize: 17, fontWeight: 700, children: "\u25CF A OVER C" })
              ]
            }
          )
        ]
      }
    );
  }
);

// src/clubafricain/components/JerseyFlatLay.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
var DEFAULT_JERSEY_LAYERS = {
  brushEdges: true,
  jacquard: true,
  sleeveArt: true,
  chestSponsors: true,
  sleeveSponsors: true,
  backSponsors: true,
  seamsAndMesh: true,
  fabricShading: true,
  specGrid: false
};
var DEFAULT_PATTERN_PARAMS = {
  // 60% — approved brush-edge roughness for the Home & Away hoops.
  brushAmplitude: 0.6,
  fleckDensity: 1,
  jacquardStrength: 1,
  tonalContrast: 1.15
};
var TORSO_FRONT_D = "M232 76 C210 88 176 102 146 116 C153 158 160 202 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 590 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C440 202 447 158 454 116 C424 102 390 88 368 76 Q300 112 232 76 Z";
var TORSO_BACK_D = "M232 74 C210 86 176 101 146 116 C153 158 160 202 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 594 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C440 202 447 158 454 116 C424 101 390 86 368 74 Q300 88 232 74 Z";
var CUFF_L_D = "M44 238 L56 221 L130 277 L119 294 Z";
var CUFF_L_MID_D = "M50 229.5 L124.5 285.5";
var CUFF_R_D = "M556 238 L544 221 L470 277 L481 294 Z";
var CUFF_R_MID_D = "M550 229.5 L475.5 285.5";
var SIDE_PANEL_L_D = "M164 247 L186 260 C189 322 190 385 186 446 C183 494 179 534 176 571 L157 568 C162 524 166 476 168 424 C171 365 168 308 164 247 Z";
var SIDE_PANEL_R_D = "M436 247 L414 260 C411 322 410 385 414 446 C417 494 421 534 424 571 L443 568 C438 524 434 476 432 424 C429 365 432 308 436 247 Z";
var JerseyFlatLay = (0, import_react4.forwardRef)(function JerseyFlatLay2({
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
  showBackNumber
}, ref) {
  const uid = (0, import_react4.useId)().replace(/[^a-zA-Z0-9]/g, "");
  const c = colorProp ?? kit.defaultColors;
  const L = { ...DEFAULT_JERSEY_LAYERS, ...layerProp };
  const P = { ...DEFAULT_PATTERN_PARAMS, ...paramProp };
  const amp = L.brushEdges ? P.brushAmplitude : 0;
  const flecks = L.brushEdges ? P.fleckDensity : 0;
  const isHoopedRear = side === "back" && kit.patternType === "brush-hoops";
  const showSleeveBadges = L.sleeveSponsors && (side === "front" || rearEdition === "shop");
  const hoops = (0, import_react4.useMemo)(() => {
    if (kit.patternType !== "brush-hoops") return [];
    if (isHoopedRear) return buildMatchBackHoops(amp, flecks);
    const isHome2 = kit.id === "home";
    if (isHome2) {
      const specs = [
        { y0: 52, y1: 146, variant: 0, skipTop: true, skipBot: false },
        { y0: 202, y1: 251, variant: 1 },
        { y0: 304, y1: 355, variant: 2 },
        { y0: 407, y1: 456, variant: 3 },
        { y0: 506, y1: 548, variant: 4 },
        // Thin distressed red edge visible along bottom hem of Home kit!
        { y0: 571, y1: 602, variant: 5, skipTop: false, skipBot: true }
      ];
      return specs.map(
        (s) => buildDistressedHoop(130, 470, s.y0, s.y1, {
          variant: s.variant,
          amplitude: amp,
          fleckDensity: flecks,
          curvedBaseline: 4.5,
          skipTop: s.skipTop,
          skipBot: s.skipBot
        })
      );
    } else {
      const specs = [
        { y0: 112, y1: 150, variant: 6 },
        { y0: 202, y1: 251, variant: 1 },
        { y0: 304, y1: 355, variant: 2 },
        { y0: 407, y1: 456, variant: 3 },
        { y0: 503, y1: 545, variant: 4 },
        { y0: 570, y1: 602, variant: 5, skipTop: false, skipBot: true }
      ];
      return specs.map(
        (s) => buildDistressedHoop(130, 470, s.y0, s.y1, {
          variant: s.variant,
          amplitude: amp,
          fleckDensity: flecks,
          curvedBaseline: 4.5,
          skipTop: s.skipTop,
          skipBot: s.skipBot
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
  const artInks = tonalInksFor(c);
  const artStrength = Math.min(1.6, Math.max(0.45, P.tonalContrast)) / 1.15;
  const torsoD = side === "front" ? TORSO_FRONT_D : TORSO_BACK_D;
  const isRaglan = kit.sleeveConstruction === "raglan";
  const isThird = kit.id === "third";
  const isHome = kit.id === "home";
  const isAway = kit.id === "away";
  const jacqOpacityDark = Math.min(0.42, 0.14 * P.jacquardStrength);
  const jacqOpacityLight = Math.min(0.32, 0.085 * P.jacquardStrength);
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
    "svg",
    {
      ref,
      viewBox: viewBoxOverride ?? "0 0 600 640",
      className,
      role: "img",
      "aria-label": `Club Africain ${kit.officialName} \u2014 ${side} 2D technical flat-lay`,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("title", { children: `${kit.officialName} (${side}) \u2014 Club Africain 2026/27 Kelme` }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("defs", { children: [
          kit.id === "third" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(TonalArtDefs, { prefix: uid, inks: artInks }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("clipPath", { id: torsoClip, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: torsoD }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("clipPath", { id: sleeveLClip, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: isRaglan ? RAGLAN_L_D : SLEEVE_L_D }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("clipPath", { id: sleeveRClip, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: isRaglan ? RAGLAN_R_D : SLEEVE_R_D }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("clipPath", { id: fullClip, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: FULL_SILHOUETTE_D }) }),
          showShadow && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("filter", { id: dropShadow, x: "-12%", y: "-8%", width: "124%", height: "122%", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("feDropShadow", { dx: "0", dy: "14", stdDeviation: "12", floodColor: "#0B0C0E", floodOpacity: "0.22" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("feDropShadow", { dx: "0", dy: "3", stdDeviation: "3", floodColor: "#0B0C0E", floodOpacity: "0.12" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "pattern",
            {
              id: jacqPat,
              width: JACQUARD_TILE_SIZE,
              height: JACQUARD_TILE_SIZE,
              patternUnits: "userSpaceOnUse",
              patternTransform: "scale(0.62)",
              children: JACQUARD_RECTS.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: r.x, y: r.y, width: r.w, height: r.h, rx: 0.4, fill: "#000000", opacity: r.op }, i))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "pattern",
            {
              id: jacqLightPat,
              width: JACQUARD_TILE_SIZE,
              height: JACQUARD_TILE_SIZE,
              patternUnits: "userSpaceOnUse",
              patternTransform: "scale(0.62) translate(1, 0)",
              children: JACQUARD_RECTS.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: r.x, y: r.y, width: r.w * 0.85, height: r.h, rx: 0.4, fill: "#FFFFFF", opacity: r.op * 0.65 }, i))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("pattern", { id: meshPat, width: 6, height: 6, patternUnits: "userSpaceOnUse", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("circle", { cx: 1.8, cy: 1.8, r: 0.85, fill: "#000000", opacity: isThird ? 0.35 : 0.13 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("circle", { cx: 4.8, cy: 4.8, r: 0.85, fill: "#000000", opacity: isThird ? 0.35 : 0.13 })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("pattern", { id: collarRib, width: 3.2, height: 8, patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: 0, y1: 0, x2: 0, y2: 8, stroke: "#000000", strokeWidth: 0.7, opacity: 0.14 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("linearGradient", { id: shadeHoriz, x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "0%", stopColor: "#000000", stopOpacity: isThird ? 0.24 : 0.17 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "12%", stopColor: "#000000", stopOpacity: 0.05 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "32%", stopColor: "#FFFFFF", stopOpacity: isThird ? 0.028 : 0.08 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "52%", stopColor: "#FFFFFF", stopOpacity: isThird ? 0.042 : 0.11 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "76%", stopColor: "#000000", stopOpacity: 0.02 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "90%", stopColor: "#000000", stopOpacity: 0.07 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "100%", stopColor: "#000000", stopOpacity: isThird ? 0.24 : 0.18 })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("linearGradient", { id: shadeVert, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "0%", stopColor: "#FFFFFF", stopOpacity: isThird ? 0.022 : 0.08 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "18%", stopColor: "#000000", stopOpacity: 0 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "82%", stopColor: "#000000", stopOpacity: 0.02 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "100%", stopColor: "#000000", stopOpacity: 0.14 })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("linearGradient", { id: sleeveShadeL, x1: "15%", y1: "0%", x2: "85%", y2: "100%", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "0%", stopColor: "#FFFFFF", stopOpacity: 0.1 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "48%", stopColor: "#000000", stopOpacity: 0 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "100%", stopColor: "#000000", stopOpacity: 0.22 })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("linearGradient", { id: sleeveShadeR, x1: "85%", y1: "0%", x2: "15%", y2: "100%", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "0%", stopColor: "#FFFFFF", stopOpacity: 0.1 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "48%", stopColor: "#000000", stopOpacity: 0 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("stop", { offset: "100%", stopColor: "#000000", stopOpacity: 0.22 })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { filter: showShadow ? `url(#${dropShadow})` : void 0, children: [
          side === "front" && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M227 72 Q300 54 373 72 L364 102 Q300 132 236 102 Z",
                fill: isThird ? "#08090B" : isHome ? "#8F090F" : "#7C8088"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M238 77 Q300 63 362 77 L358 84 Q300 71 242 84 Z",
                fill: isThird ? c.collarMain : isHome ? "#E8E7E3" : "#444850",
                opacity: 0.78
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "text",
              {
                x: "300",
                y: "95",
                textAnchor: "middle",
                fill: isHome ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.45)",
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "6.5",
                letterSpacing: "1.2",
                children: "KELME \xB7 L \xB7 1920"
              }
            )
          ] }),
          !isRaglan && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { clipPath: `url(#${sleeveLClip})`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "30", y: "100", width: "150", height: "210", fill: isHome ? c.secondary : c.primary }),
              L.sleeveArt ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  SleeveLionPanel,
                  {
                    kitId: isHome ? "home" : "away",
                    side,
                    sleeve: "left",
                    colors: c
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "path",
                  {
                    d: side === "front" ? FRONT_SLEEVE_ARCH_CUTOFF_L : isHome ? HOME_REAR_SLEEVE_CUTOFF : BACK_SLEEVE_ARCH_CUTOFF_L,
                    fill: isHome ? c.secondary : c.primary
                  }
                )
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "path",
                {
                  d: "M32 95 L180 95 L180 221 Q106 248 30 198 Z",
                  fill: isHome ? c.primary : "#737780"
                }
              ),
              L.jacquard && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "30", y: "100", width: "150", height: "210", fill: `url(#${jacqPat})`, opacity: jacqOpacityLight }),
              showSleeveBadges && (side === "front" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { transform: "translate(88, 206) rotate(36)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(NatilaitBadge, { x: -23, y: -14, width: 44, monochrome: false }) }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { transform: "translate(94, 212) rotate(36)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(BogaBadge, { x: -22, y: -22, size: 44, monochrome: false, idSuffix: `${uid}-bl` }) })),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: CUFF_L_D, fill: c.cuffMain }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: CUFF_L_D, fill: `url(#${collarRib})` }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "path",
                {
                  d: CUFF_L_MID_D,
                  stroke: c.cuffStripe,
                  strokeWidth: isHome ? 3.2 : 2.6,
                  strokeLinecap: "butt"
                }
              ),
              isAway && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "path",
                {
                  d: CUFF_L_MID_D,
                  stroke: "#585C64",
                  strokeWidth: 0.9,
                  transform: "translate(2.5, -3.2)"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M56 221 L130 277", stroke: "#000000", strokeOpacity: 0.18, strokeWidth: 0.9 }),
              L.fabricShading && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "30", y: "100", width: "150", height: "210", fill: `url(#${sleeveShadeL})` })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { clipPath: `url(#${sleeveRClip})`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "420", y: "100", width: "150", height: "210", fill: isHome ? c.secondary : c.primary }),
              L.sleeveArt ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  SleeveLionPanel,
                  {
                    kitId: isHome ? "home" : "away",
                    side,
                    sleeve: "right",
                    colors: c
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "path",
                  {
                    d: side === "front" ? FRONT_SLEEVE_ARCH_CUTOFF_R : isHome ? HOME_REAR_SLEEVE_CUTOFF : BACK_SLEEVE_ARCH_CUTOFF_R,
                    transform: isHoopedRear && isHome ? "translate(600 0) scale(-1 1)" : void 0,
                    fill: isHome ? c.secondary : c.primary
                  }
                )
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "path",
                {
                  d: "M420 95 L568 95 L570 198 Q494 248 428 221 Z",
                  fill: isHome ? c.primary : "#737780"
                }
              ),
              L.jacquard && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "420", y: "100", width: "150", height: "210", fill: `url(#${jacqPat})`, opacity: jacqOpacityLight }),
              showSleeveBadges && (side === "front" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { transform: "translate(506, 212) rotate(-36)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(BogaBadge, { x: -22, y: -22, size: 44, monochrome: false, idSuffix: `${uid}-fr` }) }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { transform: "translate(512, 206) rotate(-36)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(NatilaitBadge, { x: -23, y: -14, width: 44, monochrome: false }) })),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: CUFF_R_D, fill: c.cuffMain }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: CUFF_R_D, fill: `url(#${collarRib})` }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "path",
                {
                  d: CUFF_R_MID_D,
                  stroke: c.cuffStripe,
                  strokeWidth: isHome ? 3.2 : 2.6,
                  strokeLinecap: "butt"
                }
              ),
              isAway && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "path",
                {
                  d: CUFF_R_MID_D,
                  stroke: "#585C64",
                  strokeWidth: 0.9,
                  transform: "translate(-2.5, -3.2)"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M544 221 L470 277", stroke: "#000000", strokeOpacity: 0.18, strokeWidth: 0.9 }),
              L.fabricShading && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "420", y: "100", width: "150", height: "210", fill: `url(#${sleeveShadeR})` })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { clipPath: `url(#${torsoClip})`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "rect",
              {
                x: "130",
                y: "50",
                width: "340",
                height: "560",
                fill: kit.patternType === "brush-hoops" && !isHoopedRear ? c.secondary : c.primary
              }
            ),
            isHoopedRear && isAway && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: AWAY_REAR_YOKE, fill: c.secondary }),
            kit.patternType === "brush-hoops" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { "data-match-back-hoops": isHoopedRear ? "true" : void 0, children: hoops.map((h, idx) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: h.mainPath, fill: isHoopedRear ? c.secondary : c.primary }),
              h.flecksPath && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: h.flecksPath, fill: isHoopedRear ? c.secondary : c.primary }),
              h.notchesPath && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: h.notchesPath, fill: isHoopedRear ? c.primary : c.secondary })
            ] }, idx)) }),
            isHoopedRear && isHome && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: HOME_REAR_HEM, fill: c.primary }),
            isThird && L.sleeveArt && side === "front" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              TonalArt,
              {
                prefix: uid,
                inks: artInks,
                items: TORSO_TONAL_ART,
                strength: artStrength
              }
            ),
            L.jacquard && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "rect",
                {
                  x: "130",
                  y: "50",
                  width: "340",
                  height: "560",
                  fill: `url(#${jacqPat})`,
                  opacity: isThird ? jacqOpacityDark * 0.7 : jacqOpacityLight
                }
              ),
              isThird && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "rect",
                {
                  x: "130",
                  y: "50",
                  width: "340",
                  height: "560",
                  fill: `url(#${jacqLightPat})`,
                  opacity: Math.min(0.18, 0.065 * P.jacquardStrength)
                }
              )
            ] }),
            L.seamsAndMesh && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: SIDE_PANEL_L_D, fill: c.sidePanel }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: SIDE_PANEL_R_D, fill: c.sidePanel }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: SIDE_PANEL_L_D, fill: `url(#${meshPat})` }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: SIDE_PANEL_R_D, fill: `url(#${meshPat})` }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "path",
                {
                  d: "M186 260 C189 322 190 385 186 446 C183 494 179 534 176 571",
                  fill: "none",
                  stroke: isThird ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.16)",
                  strokeWidth: 1,
                  strokeDasharray: "3 2"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "path",
                {
                  d: "M414 260 C411 322 410 385 414 446 C417 494 421 534 424 571",
                  fill: "none",
                  stroke: isThird ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.16)",
                  strokeWidth: 1,
                  strokeDasharray: "3 2"
                }
              )
            ] }),
            side === "back" && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { stroke: isThird ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.22)", strokeWidth: 1.2, fill: "none", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M176 540 L176 574" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M424 540 L424 574" })
            ] }),
            L.seamsAndMesh && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { fill: "none", stroke: isThird ? "rgba(255,255,255,0.13)" : "rgba(0,0,0,0.18)", strokeWidth: 0.85, children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M155 556 Q300 578 445 556", strokeDasharray: "3 2" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M155 560 Q300 582 445 560", strokeDasharray: "3 2" })
            ] }),
            side === "front" && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                KelmeMark,
                {
                  x: 206,
                  y: 152,
                  width: 42,
                  color: isHome ? c.primary : "#F8F8F7"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { transform: "translate(351, 128)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                ClubAfricainCrest,
                {
                  width: 48,
                  height: 72,
                  red: isHome ? "#C81018" : "#DF0B17",
                  white: "#FFFFFF",
                  starColor: "#B4BCBA",
                  metallicStar: true,
                  showStar: true,
                  showOuterDieCut: true,
                  siliconRelief: true
                }
              ) }),
              L.chestSponsors && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  JiiMark,
                  {
                    x: isThird ? 233 : 238,
                    y: isThird ? 236 : 254,
                    width: isThird ? 134 : 122,
                    fill: c.sponsorPrimary,
                    shadow: "#121316",
                    hasShadow: !isThird
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  OoredooMark,
                  {
                    x: isThird ? 224 : 227,
                    y: isThird ? 304 : 316,
                    width: isThird ? 152 : 146,
                    color: "#F8F8F7"
                  }
                )
              ] })
            ] }),
            side === "back" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              MatchBackPrint,
              {
                edition: rearEdition,
                motto: kit.mottoText,
                mottoInk: c.mottoColor,
                namesetInk: isThird ? "#F8F8F7" : "#171819",
                monogramInk: isHome ? c.primary : "#D81520",
                monogramBodyFill: isThird ? "#171819" : void 0,
                monogramStarFill: isThird ? "#D81520" : void 0,
                monochromeShopSponsor: isThird,
                showBackMarks: L.backSponsors,
                showStil: kit.hasStilLowerBack,
                showNameset: showBackNumber ?? true,
                name: playerName ?? MATCH_BACK_PREVIEW.name,
                number: playerNumber ?? MATCH_BACK_PREVIEW.number
              }
            ),
            L.fabricShading && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { pointerEvents: "none", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "130", y: "50", width: "340", height: "560", fill: `url(#${shadeHoriz})` }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "130", y: "50", width: "340", height: "560", fill: `url(#${shadeVert})` }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "path",
                {
                  d: "M164 248 Q196 270 214 316",
                  fill: "none",
                  stroke: "#000000",
                  strokeOpacity: isThird ? 0.14 : 0.07,
                  strokeWidth: 5,
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "path",
                {
                  d: "M436 248 Q404 270 386 316",
                  fill: "none",
                  stroke: "#000000",
                  strokeOpacity: isThird ? 0.14 : 0.07,
                  strokeWidth: 5,
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "path",
                {
                  d: "M167 458 Q182 510 176 565",
                  fill: "none",
                  stroke: "#000000",
                  strokeOpacity: isThird ? 0.12 : 0.045,
                  strokeWidth: 6
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "path",
                {
                  d: "M433 458 Q418 510 424 565",
                  fill: "none",
                  stroke: "#000000",
                  strokeOpacity: isThird ? 0.12 : 0.045,
                  strokeWidth: 6
                }
              )
            ] })
          ] }),
          isRaglan && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { clipPath: `url(#${sleeveLClip})`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "30", y: "65", width: "215", height: "240", fill: c.primary }),
              L.sleeveArt && side === "front" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                TonalArt,
                {
                  prefix: uid,
                  inks: artInks,
                  items: SLEEVE_LEFT_TONAL_ART,
                  strength: artStrength
                }
              ),
              L.jacquard && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "30", y: "65", width: "215", height: "240", fill: `url(#${jacqPat})`, opacity: jacqOpacityDark * 0.7 }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "rect",
                  {
                    x: "30",
                    y: "65",
                    width: "215",
                    height: "240",
                    fill: `url(#${jacqLightPat})`,
                    opacity: Math.min(0.16, isThird ? 0.028 * P.jacquardStrength : 0.06 * P.jacquardStrength)
                  }
                )
              ] }),
              showSleeveBadges && (side === "front" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { transform: "translate(90, 208) rotate(36)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(NatilaitBadge, { x: -22, y: -13, width: 42, monochrome: true }) }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { transform: "translate(94, 212) rotate(36)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(BogaBadge, { x: -21, y: -21, size: 42, monochrome: true, idSuffix: `${uid}-tbl` }) })),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: CUFF_L_D, fill: c.cuffMain }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: CUFF_L_D, fill: `url(#${collarRib})` }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M44 238 L119 294", stroke: c.cuffStripe, strokeWidth: 3.2 }),
              L.fabricShading && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "30", y: "65", width: "215", height: "240", fill: `url(#${sleeveShadeL})` })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { clipPath: `url(#${sleeveRClip})`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "355", y: "65", width: "215", height: "240", fill: c.primary }),
              L.sleeveArt && side === "front" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                TonalArt,
                {
                  prefix: uid,
                  inks: artInks,
                  items: SLEEVE_RIGHT_TONAL_ART,
                  strength: artStrength
                }
              ),
              L.jacquard && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "355", y: "65", width: "215", height: "240", fill: `url(#${jacqPat})`, opacity: jacqOpacityDark * 0.7 }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "rect",
                  {
                    x: "355",
                    y: "65",
                    width: "215",
                    height: "240",
                    fill: `url(#${jacqLightPat})`,
                    opacity: Math.min(0.16, isThird ? 0.028 * P.jacquardStrength : 0.06 * P.jacquardStrength)
                  }
                )
              ] }),
              showSleeveBadges && (side === "front" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { transform: "translate(506, 212) rotate(-36)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(BogaBadge, { x: -21, y: -21, size: 42, monochrome: true, idSuffix: `${uid}-tfr` }) }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { transform: "translate(510, 208) rotate(-36)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(NatilaitBadge, { x: -22, y: -13, width: 42, monochrome: true }) })),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: CUFF_R_D, fill: c.cuffMain }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: CUFF_R_D, fill: `url(#${collarRib})` }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M556 238 L481 294", stroke: c.cuffStripe, strokeWidth: 3.2 }),
              L.fabricShading && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: "355", y: "65", width: "215", height: "240", fill: `url(#${sleeveShadeR})` })
            ] }),
            L.seamsAndMesh && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { fill: "none", stroke: "rgba(255,255,255,0.16)", strokeWidth: 1.15, strokeDasharray: "3.2 2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M234 76 C207 128 184 185 166 247" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M366 76 C393 128 416 185 434 247" })
            ] })
          ] }),
          !isRaglan && L.seamsAndMesh && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { fill: "none", stroke: "rgba(0,0,0,0.22)", strokeWidth: 1.05, children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M148 115 C155 157 161 200 164 248" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M452 115 C445 157 439 200 436 248" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M151 116 C158 158 164 200 167 247", strokeDasharray: "2.5 2", strokeOpacity: 0.5, strokeWidth: 0.75 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M449 116 C442 158 436 200 433 247", strokeDasharray: "2.5 2", strokeOpacity: 0.5, strokeWidth: 0.75 })
          ] }),
          isHoopedRear && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: MATCH_REAR_COLLAR, fill: c.collarMain, stroke: "rgba(0,0,0,0.18)", strokeWidth: "0.8" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: MATCH_REAR_COLLAR, fill: `url(#${collarRib})` }),
            L.seamsAndMesh && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M232 81 Q300 99 368 81", fill: "none", stroke: "rgba(0,0,0,0.28)", strokeWidth: "0.7" })
          ] }),
          kit.collarType === "v-insert" && side === "front" && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M222 76 L236 66 Q300 50 364 66 L378 76 C362 96 346 112 332 120 L325 109 C340 99 351 87 360 74 Q300 60 240 74 C249 87 260 99 275 109 L268 120 C254 112 238 96 222 76 Z",
                fill: c.collarMain
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M222 76 L240 74 L274 108 L260 116 Z", fill: c.collarMain }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M378 76 L360 74 L326 108 L340 116 Z", fill: c.collarMain }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M256 104 L273 106 L300 120 L327 106 L344 104 L300 133 Z",
                fill: c.collarAccent,
                stroke: "rgba(0,0,0,0.12)",
                strokeWidth: 0.7
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: 300, y1: 120, x2: 300, y2: 133, stroke: "rgba(0,0,0,0.16)", strokeWidth: 0.75 }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M256 104 L273 106 L300 120 L327 106 L344 104 L300 133 Z",
                fill: `url(#${collarRib})`
              }
            )
          ] }),
          kit.collarType === "v-rib" && side === "front" && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M222 76 L236 66 Q300 50 364 66 L378 76 C356 102 330 122 300 134 C270 122 244 102 222 76 Z M240 75 C255 93 275 109 300 119 C325 109 345 93 360 75 Q300 61 240 75 Z",
                fill: c.collarMain,
                fillRule: "evenodd",
                stroke: "rgba(0,0,0,0.16)",
                strokeWidth: 0.8
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M222 76 L236 66 Q300 50 364 66 L378 76 C356 102 330 122 300 134 C270 122 244 102 222 76 Z M240 75 C255 93 275 109 300 119 C325 109 345 93 360 75 Q300 61 240 75 Z",
                fill: `url(#${collarRib})`,
                fillRule: "evenodd"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: 300, y1: 119, x2: 300, y2: 134, stroke: "rgba(0,0,0,0.18)", strokeWidth: 0.85 })
          ] }),
          kit.collarType === "polo-tipped" && (side === "front" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M254 96 L266 96 L300 120 L334 96 L346 96 L300 133 Z",
                fill: "#16181B",
                stroke: "rgba(255,255,255,0.12)",
                strokeWidth: 0.8
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M236 62 Q300 44 364 62 L359 78 Q300 64 241 78 Z",
                fill: "#9E0D16"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M234 59 L210 92 L222 117 L270 107 L254 81 L243 66 Z",
                fill: c.collarAccent,
                stroke: "rgba(0,0,0,0.22)",
                strokeWidth: 0.7
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M237 59 L218 89 L230 112 L270 106 L254 81 L243 64 Z",
                fill: c.collarMain
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M366 59 L390 92 L378 117 L330 107 L346 81 L357 66 Z",
                fill: c.collarAccent,
                stroke: "rgba(0,0,0,0.22)",
                strokeWidth: 0.7
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M363 59 L382 89 L370 112 L330 106 L346 81 L357 64 Z",
                fill: c.collarMain
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M234 59 L210 92 L222 117 L270 107 L254 81 Z", fill: `url(#${collarRib})` }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M366 59 L390 92 L378 117 L330 107 L346 81 Z", fill: `url(#${collarRib})` }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M222 117 L270 107 M378 117 L330 107",
                stroke: "#000000",
                strokeWidth: 2.2,
                strokeOpacity: 0.32
              }
            )
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("g", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M234 58 Q300 44 366 58 L382 86 Q300 72 218 86 Z",
                fill: c.collarMain,
                stroke: "rgba(0,0,0,0.25)",
                strokeWidth: 0.8
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "path",
              {
                d: "M221 81 Q300 67 379 81 L383 89 Q300 75 217 89 Z",
                fill: c.collarAccent,
                stroke: "rgba(0,0,0,0.2)",
                strokeWidth: 0.6
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M234 58 Q300 44 366 58 L383 89 Q300 75 217 89 Z", fill: `url(#${collarRib})` })
          ] })),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "path",
            {
              d: FULL_SILHOUETTE_D,
              fill: "none",
              stroke: isThird ? "rgba(255,255,255,0.14)" : "rgba(17,18,20,0.2)",
              strokeWidth: 1.15,
              strokeLinejoin: "round"
            }
          )
        ] }),
        L.specGrid && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "g",
          {
            pointerEvents: "none",
            stroke: "#0284C7",
            fill: "#0284C7",
            strokeWidth: 0.95,
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "9.5",
            fontWeight: "600",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: 300, y1: 32, x2: 300, y2: 608, strokeDasharray: "6 5", opacity: 0.55 }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: 572, y1: 66, x2: 572, y2: 580 }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: 566, y1: 66, x2: 578, y2: 66 }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: 566, y1: 580, x2: 578, y2: 580 }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("text", { x: 564, y: 328, textAnchor: "middle", stroke: "none", transform: "rotate(-90 564 328)", children: "LENGTH 73.0 cm" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: 164, y1: 264, x2: 436, y2: 264, strokeDasharray: "4 3" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("circle", { cx: 164, cy: 264, r: 2.5 }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("circle", { cx: 436, cy: 264, r: 2.5 }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", { x: 254, y: 248, width: 92, height: 14, rx: 3, fill: "#FFFFFF", fillOpacity: 0.88, stroke: "none" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("text", { x: 300, y: 258, textAnchor: "middle", stroke: "none", fontSize: "8.5", children: "CHEST 54.0 cm" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: 146, y1: 42, x2: 454, y2: 42 }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: 146, y1: 36, x2: 146, y2: 108, strokeDasharray: "3 3", opacity: 0.45 }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: 454, y1: 36, x2: 454, y2: 108, strokeDasharray: "3 3", opacity: 0.45 }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("text", { x: 300, y: 36, textAnchor: "middle", stroke: "none", children: "SHOULDER 45.0 cm" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: 157, y1: 610, x2: 443, y2: 610 }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: 157, y1: 576, x2: 157, y2: 616, strokeDasharray: "3 3", opacity: 0.45 }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("line", { x1: 443, y1: 576, x2: 443, y2: 616, strokeDasharray: "3 3", opacity: 0.45 }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("text", { x: 300, y: 625, textAnchor: "middle", stroke: "none", children: "HEM 53.5 cm (CURVED DROP-TAIL)" })
            ]
          }
        )
      ]
    }
  );
});

// src/clubafricain/components/KitTextureSource.tsx
var import_react5 = require("react");
var import_jsx_runtime7 = require("react/jsx-runtime");
var TORSO_FRONT_D2 = "M232 76 C210 88 176 102 146 116 C153 158 160 202 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 590 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C440 202 447 158 454 116 C424 102 390 88 368 76 Q300 112 232 76 Z";
var TORSO_BACK_D2 = "M232 74 C210 86 176 101 146 116 C153 158 160 202 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 594 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C440 202 447 158 454 116 C424 101 390 86 368 74 Q300 88 232 74 Z";
var SIDE_PANEL_L_D2 = "M164 247 L186 260 C189 322 190 385 186 446 C183 494 179 534 176 571 L157 568 C162 524 166 476 168 424 C171 365 168 308 164 247 Z";
var SIDE_PANEL_R_D2 = "M436 247 L414 260 C411 322 410 385 414 446 C417 494 421 534 424 571 L443 568 C438 524 434 476 432 424 C429 365 432 308 436 247 Z";
var CUFF_L_D2 = "M44 238 L56 221 L130 277 L119 294 Z";
var CUFF_L_MID_D2 = "M50 229.5 L124.5 285.5";
var CUFF_R_D2 = "M556 238 L544 221 L470 277 L481 294 Z";
var CUFF_R_MID_D2 = "M550 229.5 L475.5 285.5";
var COLLAR_BOX = { x: 470, y: 330, w: 124, h: 140 };
var TAPE_BOX = { x: 470, y: 486, w: 124, h: 36 };
var SLEEVE_BOX = {
  left: { x: 40, y: 0, w: 200, h: 232 },
  right: { x: 360, y: 0, w: 200, h: 232 }
};
var KitTextureSource = (0, import_react5.forwardRef)(
  function KitTextureSource2({ kit, side, colors: colorProp, layers: layerProp, params: paramProp }, ref) {
    const uid = (0, import_react5.useId)().replace(/[^a-zA-Z0-9]/g, "");
    const c = colorProp ?? kit.defaultColors;
    const L = { ...DEFAULT_JERSEY_LAYERS, ...layerProp };
    const P = { ...DEFAULT_PATTERN_PARAMS, ...paramProp };
    const amp = L.brushEdges ? P.brushAmplitude : 0;
    const flecks = L.brushEdges ? P.fleckDensity : 0;
    const isHoopedRear = side === "back" && kit.patternType === "brush-hoops";
    const showSleeveBadges = L.sleeveSponsors && (side === "front" || true);
    const isThird = kit.id === "third";
    const isHome = kit.id === "home";
    const isAway = kit.id === "away";
    const hoops = (0, import_react5.useMemo)(() => {
      if (kit.patternType !== "brush-hoops") return null;
      if (isHoopedRear) return buildMatchBackHoops(amp, flecks);
      const specs = isHome ? [
        { y0: 52, y1: 146, variant: 0, skipTop: true, skipBot: false },
        { y0: 202, y1: 251, variant: 1 },
        { y0: 304, y1: 355, variant: 2 },
        { y0: 407, y1: 456, variant: 3 },
        { y0: 506, y1: 548, variant: 4 },
        { y0: 571, y1: 602, variant: 5, skipTop: false, skipBot: true }
      ] : [
        { y0: 112, y1: 150, variant: 6 },
        { y0: 202, y1: 251, variant: 1 },
        { y0: 304, y1: 355, variant: 2 },
        { y0: 407, y1: 456, variant: 3 },
        { y0: 503, y1: 545, variant: 4 },
        { y0: 570, y1: 602, variant: 5, skipTop: false, skipBot: true }
      ];
      return specs.map(
        (s) => buildDistressedHoop(130, 470, s.y0, s.y1, {
          variant: s.variant,
          amplitude: amp,
          fleckDensity: flecks,
          curvedBaseline: 4.5,
          skipTop: s.skipTop,
          skipBot: s.skipBot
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
    const torsoD = side === "front" ? TORSO_FRONT_D2 : TORSO_BACK_D2;
    const sleeveBase = isThird ? "#101113" : isHome ? c.secondary : "#EDEEF0";
    const jacqOpacityDark = Math.min(0.42, 0.14 * P.jacquardStrength);
    const jacqOpacityLight = Math.min(0.32, 0.085 * P.jacquardStrength);
    const renderHoop = (h, key) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: h.mainPath, fill: isHoopedRear ? c.secondary : c.primary }),
      h.flecksPath && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: h.flecksPath, fill: isHoopedRear ? c.secondary : c.primary }),
      h.notchesPath && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: h.notchesPath, fill: isHoopedRear ? c.primary : c.secondary })
    ] }, key);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
      "svg",
      {
        ref,
        viewBox: "0 0 600 640",
        role: "img",
        "aria-label": `Club Africain ${kit.officialName} \u2014 ${side} texture source`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("defs", { children: [
            isThird && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(TonalArtDefs, { prefix: uid, inks: artInks }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("clipPath", { id: torsoClip, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: torsoD }) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("clipPath", { id: sleeveLClip, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: RAGLAN_L_D }) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("clipPath", { id: sleeveRClip, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: RAGLAN_R_D }) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "pattern",
              {
                id: jacqPat,
                width: JACQUARD_TILE_SIZE,
                height: JACQUARD_TILE_SIZE,
                patternUnits: "userSpaceOnUse",
                patternTransform: "scale(0.62)",
                children: JACQUARD_RECTS.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: r.x, y: r.y, width: r.w, height: r.h, rx: 0.4, fill: "#000000", opacity: r.op }, i))
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "pattern",
              {
                id: jacqLightPat,
                width: JACQUARD_TILE_SIZE,
                height: JACQUARD_TILE_SIZE,
                patternUnits: "userSpaceOnUse",
                patternTransform: "scale(0.62) translate(1, 0)",
                children: JACQUARD_RECTS.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "rect",
                  {
                    x: r.x,
                    y: r.y,
                    width: r.w * 0.85,
                    height: r.h,
                    rx: 0.4,
                    fill: "#FFFFFF",
                    opacity: r.op * 0.65
                  },
                  i
                ))
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("pattern", { id: meshPat, width: 6, height: 6, patternUnits: "userSpaceOnUse", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("circle", { cx: 1.8, cy: 1.8, r: 0.85, fill: "#000000", opacity: isThird ? 0.35 : 0.13 }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("circle", { cx: 4.8, cy: 4.8, r: 0.85, fill: "#000000", opacity: isThird ? 0.35 : 0.13 })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("pattern", { id: collarRib, width: 3.2, height: 8, patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("line", { x1: 0, y1: 0, x2: 0, y2: 8, stroke: "#000000", strokeWidth: 0.7, opacity: 0.14 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("linearGradient", { id: sleeveFade, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("stop", { offset: "0%", stopColor: sleeveBase, stopOpacity: 0 }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("stop", { offset: "100%", stopColor: sleeveBase, stopOpacity: 1 })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("linearGradient", { id: shadeHoriz, x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("stop", { offset: "0%", stopColor: "#000000", stopOpacity: isThird ? 0.22 : 0.14 }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("stop", { offset: "12%", stopColor: "#000000", stopOpacity: 0.04 }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("stop", { offset: "32%", stopColor: "#FFFFFF", stopOpacity: isThird ? 0.028 : 0.06 }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("stop", { offset: "52%", stopColor: "#FFFFFF", stopOpacity: isThird ? 0.042 : 0.08 }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("stop", { offset: "76%", stopColor: "#000000", stopOpacity: 0.02 }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("stop", { offset: "90%", stopColor: "#000000", stopOpacity: 0.06 }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("stop", { offset: "100%", stopColor: "#000000", stopOpacity: isThird ? 0.22 : 0.15 })
            ] })
          ] }),
          [0, 1].map((k) => {
            const isLeft = k === 0;
            const box = isLeft ? SLEEVE_BOX.left : SLEEVE_BOX.right;
            const dx = box.x - (isLeft ? 40 : 360);
            return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("g", { transform: `translate(${dx}, 0)`, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { clipPath: `url(#${isLeft ? sleeveLClip : sleeveRClip})`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "rect",
                {
                  x: isLeft ? 30 : 370,
                  y: 60,
                  width: 200,
                  height: 260,
                  fill: sleeveBase
                }
              ),
              hoops && !isThird && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("g", { children: hoops.map((h, i) => renderHoop(h, i)) }),
              isThird && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                TonalArt,
                {
                  prefix: uid,
                  inks: artInks,
                  items: isLeft ? SLEEVE_LEFT_TONAL_ART : SLEEVE_RIGHT_TONAL_ART,
                  strength: artStrength
                }
              ),
              L.sleeveArt && !isThird && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  SleeveLionPanel,
                  {
                    kitId: isHome ? "home" : "away",
                    side,
                    sleeve: isLeft ? "left" : "right",
                    colors: c
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "rect",
                  {
                    x: isLeft ? 20 : 360,
                    y: 182,
                    width: 220,
                    height: 72,
                    fill: `url(#${sleeveFade})`
                  }
                )
              ] }),
              L.jacquard && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "rect",
                {
                  x: isLeft ? 30 : 370,
                  y: 60,
                  width: 200,
                  height: 260,
                  fill: `url(#${jacqPat})`,
                  opacity: isThird ? jacqOpacityDark * 0.7 : jacqOpacityLight * 0.8
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: isLeft ? CUFF_L_D2 : CUFF_R_D2, fill: c.cuffMain }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: isLeft ? CUFF_L_D2 : CUFF_R_D2, fill: `url(#${collarRib})` }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "path",
                {
                  d: isLeft ? CUFF_L_MID_D2 : CUFF_R_MID_D2,
                  stroke: c.cuffStripe,
                  strokeWidth: isHome ? 3.2 : 2.6
                }
              ),
              showSleeveBadges && (isLeft ? side === "front" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("g", { transform: "translate(150, 206) rotate(36)", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(NatilaitBadge, { x: -23, y: -14, width: 44, monochrome: false }) }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("g", { transform: "translate(154, 212) rotate(36)", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(BogaBadge, { x: -22, y: -22, size: 44, monochrome: false, idSuffix: `${uid}-bl` }) }) : side === "front" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("g", { transform: "translate(446, 212) rotate(-36)", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(BogaBadge, { x: -21, y: -21, size: 42, monochrome: true, idSuffix: `${uid}-tfr` }) }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("g", { transform: "translate(450, 208) rotate(-36)", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(NatilaitBadge, { x: -22, y: -13, width: 42, monochrome: true }) }))
            ] }) }, k);
          }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { clipPath: `url(#${torsoClip})`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: "130", y: "40", width: "340", height: "570", fill: c.primary }),
            kit.patternType === "brush-hoops" && !isHoopedRear && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: "130", y: "40", width: "340", height: "570", fill: c.secondary }),
            isHoopedRear && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: "130", y: "40", width: "340", height: "570", fill: c.primary }),
            isHoopedRear && isAway && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: "130", y: "40", width: "340", height: "570", fill: c.secondary }),
            hoops && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("g", { children: hoops.map((h, i) => renderHoop(h, i)) }),
            isHoopedRear && isHome && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: HOME_REAR_HEM, fill: c.primary }),
            isThird && L.sleeveArt && side === "front" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(TonalArt, { prefix: uid, inks: artInks, items: TORSO_TONAL_ART, strength: artStrength }),
            L.jacquard && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "rect",
                {
                  x: "130",
                  y: "40",
                  width: "340",
                  height: "570",
                  fill: `url(#${jacqPat})`,
                  opacity: isThird ? jacqOpacityDark * 0.7 : jacqOpacityLight
                }
              ),
              isThird && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "rect",
                {
                  x: "130",
                  y: "40",
                  width: "340",
                  height: "570",
                  fill: `url(#${jacqLightPat})`,
                  opacity: Math.min(0.18, 0.065 * P.jacquardStrength)
                }
              )
            ] }),
            L.seamsAndMesh && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: SIDE_PANEL_L_D2, fill: c.sidePanel }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: SIDE_PANEL_R_D2, fill: c.sidePanel }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: SIDE_PANEL_L_D2, fill: `url(#${meshPat})` }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: SIDE_PANEL_R_D2, fill: `url(#${meshPat})` })
            ] }),
            L.fabricShading && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: "130", y: "40", width: "340", height: "570", fill: `url(#${shadeHoriz})` }),
            side === "front" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(KelmeMark, { x: 206, y: 152, width: 42, color: isHome ? c.primary : "#F8F8F7" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("g", { transform: "translate(351, 128)", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                ClubAfricainCrest,
                {
                  width: 48,
                  height: 72,
                  red: isHome ? "#C81018" : "#DF0B17",
                  white: "#FFFFFF",
                  starColor: "#B4BCBA",
                  metallicStar: true,
                  showStar: true,
                  showOuterDieCut: true,
                  siliconRelief: true
                }
              ) }),
              L.chestSponsors && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  JiiMark,
                  {
                    x: isThird ? 233 : 238,
                    y: isThird ? 236 : 254,
                    width: isThird ? 134 : 122,
                    fill: c.sponsorPrimary,
                    shadow: "#121316",
                    hasShadow: !isThird
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  OoredooMark,
                  {
                    x: isThird ? 224 : 227,
                    y: isThird ? 304 : 316,
                    width: isThird ? 152 : 146,
                    color: "#F8F8F7"
                  }
                )
              ] })
            ] }),
            side === "back" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              MatchBackPrint,
              {
                edition: "match",
                motto: kit.mottoText,
                mottoInk: c.mottoColor,
                namesetInk: isThird ? "#F8F8F7" : "#171819",
                monogramInk: isHome ? c.primary : "#D81520",
                monogramBodyFill: isThird ? "#171819" : void 0,
                monogramStarFill: isThird ? "#D81520" : void 0,
                monochromeShopSponsor: isThird,
                showBackMarks: L.backSponsors,
                showStil: kit.hasStilLowerBack,
                showNameset: true,
                name: MATCH_BACK_PREVIEW.name,
                number: MATCH_BACK_PREVIEW.number
              }
            ),
            kit.collarType === "v-insert" && side === "front" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "path",
                {
                  d: "M222 76 L236 66 Q300 50 364 66 L378 76 C362 96 346 112 332 120 L325 109 C340 99 351 87 360 74 Q300 60 240 74 C249 87 260 99 275 109 L268 120 C254 112 238 96 222 76 Z",
                  fill: c.collarMain
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M222 76 L240 74 L274 108 L260 116 Z", fill: c.collarMain }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M378 76 L360 74 L326 108 L340 116 Z", fill: c.collarMain }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "path",
                {
                  d: "M256 104 L273 106 L300 120 L327 106 L344 104 L300 133 Z",
                  fill: c.collarAccent,
                  stroke: "rgba(0,0,0,0.12)",
                  strokeWidth: 0.7
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M256 104 L273 106 L300 120 L327 106 L344 104 L300 133 Z", fill: `url(#${collarRib})` })
            ] }),
            kit.collarType === "v-rib" && side === "front" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "path",
                {
                  d: "M222 76 L236 66 Q300 50 364 66 L378 76 C356 102 330 122 300 134 C270 122 244 102 222 76 Z M240 75 C255 93 275 109 300 119 C325 109 345 93 360 75 Q300 61 240 75 Z",
                  fill: c.collarMain,
                  fillRule: "evenodd",
                  stroke: "rgba(0,0,0,0.16)",
                  strokeWidth: 0.8
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "path",
                {
                  d: "M222 76 L236 66 Q300 50 364 66 L378 76 C356 102 330 122 300 134 C270 122 244 102 222 76 Z M240 75 C255 93 275 109 300 119 C325 109 345 93 360 75 Q300 61 240 75 Z",
                  fill: `url(#${collarRib})`,
                  fillRule: "evenodd"
                }
              )
            ] }),
            kit.collarType === "polo-tipped" && (side === "front" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M254 96 L266 96 L300 120 L334 96 L346 96 L300 133 Z", fill: "#16181B" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M236 62 Q300 44 364 62 L359 78 Q300 64 241 78 Z", fill: "#9E0D16" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M234 59 L210 92 L222 117 L270 107 L254 81 L243 66 Z", fill: c.collarAccent }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M237 59 L218 89 L230 112 L270 106 L254 81 L243 64 Z", fill: c.collarMain }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M366 59 L390 92 L378 117 L330 107 L346 81 L357 66 Z", fill: c.collarAccent }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M363 59 L382 89 L370 112 L330 106 L346 81 L357 64 Z", fill: c.collarMain }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M234 59 L210 92 L222 117 L270 107 L254 81 Z", fill: `url(#${collarRib})` }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M366 59 L390 92 L378 117 L330 107 L346 81 Z", fill: `url(#${collarRib})` })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M234 58 Q300 44 366 58 L382 86 Q300 72 218 86 Z", fill: c.collarMain }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M221 81 Q300 67 379 81 L383 89 Q300 75 217 89 Z", fill: c.collarAccent }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M234 58 Q300 44 366 58 L383 89 Q300 75 217 89 Z", fill: `url(#${collarRib})` })
            ] }))
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: COLLAR_BOX.x, y: COLLAR_BOX.y, width: COLLAR_BOX.w, height: COLLAR_BOX.h, fill: c.collarMain }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: COLLAR_BOX.x, y: COLLAR_BOX.y, width: COLLAR_BOX.w, height: COLLAR_BOX.h, fill: `url(#${collarRib})` }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: COLLAR_BOX.x, y: COLLAR_BOX.y + 72, width: COLLAR_BOX.w, height: 9, fill: c.collarAccent }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: COLLAR_BOX.x, y: COLLAR_BOX.y + 88, width: COLLAR_BOX.w, height: 3.5, fill: c.cuffStripe, opacity: 0.85 }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "rect",
              {
                x: COLLAR_BOX.x,
                y: COLLAR_BOX.y + COLLAR_BOX.h - 10,
                width: COLLAR_BOX.w,
                height: 10,
                fill: c.collarAccent
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("g", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: TAPE_BOX.x, y: TAPE_BOX.y, width: TAPE_BOX.w, height: TAPE_BOX.h, fill: c.collarAccent }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: TAPE_BOX.x, y: TAPE_BOX.y, width: TAPE_BOX.w, height: TAPE_BOX.h, fill: `url(#${collarRib})` }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: TAPE_BOX.x, y: TAPE_BOX.y, width: TAPE_BOX.w, height: 5, fill: c.collarMain, opacity: 0.9 })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "path",
            {
              d: FULL_SILHOUETTE_D,
              fill: "none",
              stroke: isThird ? "rgba(255,255,255,0.10)" : "rgba(17,18,20,0.16)",
              strokeWidth: 0.8,
              strokeLinejoin: "round"
            }
          )
        ]
      }
    );
  }
);

// tools/render-flatlay.tsx
var out = process.cwd() + "/proof/";
(0, import_node_fs.mkdirSync)(out, { recursive: true });
var FAMILIES = [
  ["Archivo", "@fontsource/archivo", [400, 500, 600, 700, 800, 900]],
  ["Space Grotesk", "@fontsource/space-grotesk", [400, 500, 600, 700]],
  ["Cairo", "@fontsource/cairo", [700, 800, 900]],
  ["JetBrains Mono", "@fontsource/jetbrains-mono", [400, 500, 600, 700]]
];
var fontFaces = [];
for (const [family, pkg, weights] of FAMILIES) {
  for (const w of weights) {
    const file = `${process.cwd()}/node_modules/${pkg}/files/${pkg.split("/")[1]}-latin-${w}-normal.woff2`;
    try {
      const b64 = (0, import_node_fs.readFileSync)(file).toString("base64");
      fontFaces.push(
        `@font-face{font-family:'${family}';font-style:normal;font-weight:${w};src:url(data:font/woff2;base64,${b64}) format('woff2');}`
      );
    } catch {
    }
  }
}
var fontCss = fontFaces.join("\n");
var VARIANTS = [
  ["flatlay", JerseyFlatLay],
  ["sprite", KitTextureSource]
];
for (const kit of KITS_2627) {
  for (const side of ["front", "back"]) {
    for (const [prefix, Component] of VARIANTS) {
      const markup = (0, import_server.renderToStaticMarkup)(
        (0, import_react6.createElement)(Component, { kit, side, showShadow: false })
      );
      const svg = markup.replace(
        /<svg([^>]*)>/,
        `<svg$1 xmlns="http://www.w3.org/2000/svg" width="600" height="640"><style>${fontCss}</style>`
      );
      const path = `${out}${prefix}-${kit.id}-${side}.svg`;
      (0, import_node_fs.writeFileSync)(path, svg);
      console.log("wrote", path, (svg.length / 1024).toFixed(0) + " KB");
    }
  }
}
