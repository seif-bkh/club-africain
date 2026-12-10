/* Torso-only silhouette half-width per row, straight off the approved path.
 * Prints knots in (cm above hem, drawing units from x=300) for kitUV.ts. */
import { Resvg } from "@resvg/resvg-js";
import { PNG } from "pngjs";

const TORSO = "M232 74 C210 86 176 101 146 116 C153 158 160 202 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 594 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C440 202 447 158 454 116 C424 101 390 86 368 74 Q300 88 232 74 Z";
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="640" viewBox="0 0 600 640"><path d="${TORSO}" fill="#fff"/></svg>`;
const png = PNG.sync.read(new Resvg(svg).render().asPng());
const W = png.width, a = (x, y) => png.data[(y * W + x) * 4 + 3];

const UPCM = (598 - 56) / 73.0;
const rows = [0, 8, 16, 24.5, 32, 40, 48.55, 57, 65.5, 68];
console.log("cm    row    half-width(u)");
for (const cm of rows) {
  const y = Math.round(598 - cm * UPCM);
  let lo = 1e9, hi = -1e9;
  for (let x = 0; x < W; x++) if (a(x, y) > 20) { if (x < lo) lo = x; if (x > hi) hi = x; }
  if (hi < lo) { console.log(cm, y, "none"); continue; }
  // widest half from the centreline x = 300
  const half = Math.max(300 - lo, hi - 300);
  console.log(String(cm).padEnd(6), String(y).padEnd(6), half);
}
