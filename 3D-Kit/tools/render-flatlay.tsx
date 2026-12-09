/* --------------------------------------------------------------------------
 * Dev-only: render the approved Club Africain flat-lays to standalone SVG files
 * so the offline proof rasteriser can read them without a browser.
 *
 *   node --experimental-strip-types tools/render-flatlay.tsx  (via esbuild)
 * -------------------------------------------------------------------------- */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { JerseyFlatLay } from "../src/clubafricain/components/JerseyFlatLay";
import { KitTextureSource } from "../src/clubafricain/components/KitTextureSource";
import { KITS_2627 } from "../src/clubafricain/lib/kits";

const out = process.cwd() + "/proof/";
mkdirSync(out, { recursive: true });

// Inline the brand webfonts as base64 so resvg renders the wrapped lettering
// with the real Archivo / Space Grotesk / Cairo / JetBrains Mono faces.
const FAMILIES: [string, string, number[]][] = [
  ["Archivo", "@fontsource/archivo", [400, 500, 600, 700, 800, 900]],
  ["Space Grotesk", "@fontsource/space-grotesk", [400, 500, 600, 700]],
  ["Cairo", "@fontsource/cairo", [700, 800, 900]],
  ["JetBrains Mono", "@fontsource/jetbrains-mono", [400, 500, 600, 700]],
];
const fontFaces: string[] = [];
for (const [family, pkg, weights] of FAMILIES) {
  for (const w of weights) {
    const file = `${process.cwd()}/node_modules/${pkg}/files/${pkg.split("/")[1]}-latin-${w}-normal.woff2`;
    try {
      const b64 = readFileSync(file).toString("base64");
      fontFaces.push(
        `@font-face{font-family:'${family}';font-style:normal;font-weight:${w};src:url(data:font/woff2;base64,${b64}) format('woff2');}`
      );
    } catch {
      /* weight not shipped for this family */
    }
  }
}
const fontCss = fontFaces.join("\n");

const VARIANTS = [
  ["flatlay", JerseyFlatLay],
  ["sprite", KitTextureSource],
];
for (const kit of KITS_2627) {
  for (const side of ["front", "back"] as const) {
    for (const [prefix, Component] of VARIANTS) {
      const markup = renderToStaticMarkup(
        createElement(Component as typeof JerseyFlatLay, { kit, side, showShadow: false })
      );
      const svg = markup.replace(
        /<svg([^>]*)>/,
        `<svg$1 xmlns="http://www.w3.org/2000/svg" width="600" height="640"><style>${fontCss}</style>`
      );
      const path = `${out}${prefix}-${kit.id}-${side}.svg`;
      writeFileSync(path, svg);
      console.log("wrote", path, (svg.length / 1024).toFixed(0) + " KB");
    }
  }
}
