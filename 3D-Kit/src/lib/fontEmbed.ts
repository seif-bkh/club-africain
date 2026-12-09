/* --------------------------------------------------------------------------
 * Inline font faces for the offline texture bake.
 *
 * Fonts reach a normal DOM page through `@font-face` + a network request, but the
 * bake rasterises the flat-lay by handing an SVG *string* to an `<img>` — and an
 * image document is not allowed to fetch anything. Any `@import` or `url()`
 * pointing at a woff2 therefore silently falls back to a system face, which is
 * exactly how the first in-browser atlas lost the Kelme / ooredoo / LEFRI91
 * lettering.
 *
 * So: pull the latin subsets out of `@fontsource/*` at build time (Vite rewrites
 * each `.woff2?url` to a real URL), fetch those same files once, and emit a
 * `@font-face` block with `data:` URIs. That string is self-contained, so the
 * SVG renders identically in the browser, in the offline proof tool and in any
 * downstream export.
 * -------------------------------------------------------------------------- */

import archivoNormal from "@fontsource/archivo/files/archivo-latin-400-normal.woff2?url";
import archivo500 from "@fontsource/archivo/files/archivo-latin-500-normal.woff2?url";
import archivo600 from "@fontsource/archivo/files/archivo-latin-600-normal.woff2?url";
import archivo700 from "@fontsource/archivo/files/archivo-latin-700-normal.woff2?url";
import archivo900 from "@fontsource/archivo/files/archivo-latin-900-normal.woff2?url";
import archivoItalic900 from "@fontsource/archivo/files/archivo-latin-900-italic.woff2?url";
import grotesk500 from "@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff2?url";
import grotesk700 from "@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2?url";
import mono500 from "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2?url";
import mono700 from "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2?url";

type Face = { family: string; weight: number; style?: "normal" | "italic"; url: string };

const FACES: Face[] = [
  { family: "Archivo", weight: 400, url: archivoNormal },
  { family: "Archivo", weight: 500, url: archivo500 },
  { family: "Archivo", weight: 600, url: archivo600 },
  { family: "Archivo", weight: 700, url: archivo700 },
  { family: "Archivo", weight: 900, url: archivo900 },
  { family: "Archivo", weight: 900, style: "italic", url: archivoItalic900 },
  { family: "Space Grotesk", weight: 500, url: grotesk500 },
  { family: "Space Grotesk", weight: 700, url: grotesk700 },
  { family: "JetBrains Mono", weight: 500, url: mono500 },
  { family: "JetBrains Mono", weight: 700, url: mono700 },
];

function toBase64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let binary = "";
  const CHUNK = 0x8000;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  }
  return btoa(binary);
}

let cached: Promise<string> | null = null;

/** A self-contained `@font-face` block with every brand face inlined. */
export function embedFontCss(): Promise<string> {
  if (cached) return cached;
  cached = (async () => {
    const blocks = await Promise.all(
      FACES.map(async (f) => {
        const res = await fetch(f.url);
        if (!res.ok) throw new Error(`font fetch failed: ${f.family} ${f.weight}`);
        const b64 = toBase64(await res.arrayBuffer());
        return (
          `@font-face{font-family:'${f.family}';font-style:${f.style ?? "normal"};` +
          `font-weight:${f.weight};font-display:block;` +
          `src:url(data:font/woff2;base64,${b64}) format('woff2');}`
        );
      })
    );
    return blocks.join("\n");
  })();
  cached.catch(() => {
    cached = null;
  });
  return cached;
}
