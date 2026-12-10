/* --------------------------------------------------------------------------
 * Conformance: does the 3D shell agree with the 2D design?
 *
 * Prints the numbers the two files must share, and fails (exit 1) when any
 * dimension drifts outside tolerance. This is the acceptance test for "the
 * dimensions of the design and the 3D kit must be aligned".
 *
 *   node tools/conformance.mjs [glb]
 * -------------------------------------------------------------------------- */
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { Resvg } from "@resvg/resvg-js";
import { PNG } from "pngjs";
import {
  UNITS_PER_CM,
  ROW_HPS,
  ROW_HEM,
  GARMENT_BODY_CM,
} from "../src/lib/kitScale.ts";
import { COLLAR_CROP, TAPE_CROP } from "../src/lib/kitUV.ts";

const GLB = process.argv[2] ?? "proof/proto-uv.glb";
const TOL = Number(process.env.TOL ?? 0.08); // 8%

/* ----------------------------- shared scale ------------------------------ */
const uPerCm = (ROW_HEM - ROW_HPS) / GARMENT_BODY_CM;

/* --------------------------- design measurements ------------------------- */
const TORSO =
  "M232 74 C210 86 176 101 146 116 C153 158 160 202 164 248 C168 308 171 365 168 424 C166 476 162 524 157 568 Q300 594 443 568 C438 524 434 476 432 424 C429 365 432 308 436 248 C440 202 447 158 454 116 C424 101 390 86 368 74 Q300 88 232 74 Z";
const SLEEVE_L =
  "M234 76 C206 90 174 103 146 116 C113 140 78 184 44 238 L119 294 C138 272 152 256 166 247 C184 185 207 128 234 76 Z";

function mask(paths) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="640" viewBox="0 0 600 640">${paths
    .map((d) => `<path d="${d}" fill="#fff"/>`)
    .join("")}</svg>`;
  return PNG.sync.read(new Resvg(svg).render().asPng());
}
const alpha = (png, x, y) => png.data[(y * png.width + x) * 4 + 3];

/** Half-width (units from x=300) of a mask at a given drawing row. */
function halfWidthAt(png, row) {
  let lo = 1e9, hi = -1e9;
  for (let x = 0; x < png.width; x++) if (alpha(png, x, row) > 20) { if (x < lo) lo = x; if (x > hi) hi = x; }
  return hi < lo ? null : Math.max(300 - lo, hi - 300);
}

const torsoPng = mask([TORSO]);
const sleevePng = mask([SLEEVE_L]);

/* ---------------------------- shell measurements ------------------------- */
const buf = readFileSync(GLB);
const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
const jl = dv.getUint32(12, true);
const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf.buffer, buf.byteOffset + 20, jl)));
const bin = new Uint8Array(buf.buffer, buf.byteOffset + 20 + jl + 8);
const bdv = new DataView(bin.buffer, bin.byteOffset, bin.byteLength);
const floats = (ai) => {
  const a = json.accessors[ai], v = json.bufferViews[a.bufferView];
  const stride = v.byteStride ?? 12, base = (v.byteOffset ?? 0) + (a.byteOffset ?? 0);
  const out = new Float32Array(a.count * 3);
  for (let i = 0; i < a.count; i++) for (let k = 0; k < 3; k++) out[i * 3 + k] = bdv.getFloat32(base + i * stride + k * 4, true);
  return out;
};
const parts = {};
for (const m of json.meshes) {
  const name = m.name || "mesh";
  const P = floats(m.primitives[0].attributes.POSITION);
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (let i = 0; i < P.length; i += 3) {
    x0 = Math.min(x0, P[i]); x1 = Math.max(x1, P[i]);
    y0 = Math.min(y0, P[i + 1]); y1 = Math.max(y1, P[i + 1]);
    z0 = Math.min(z0, P[i + 2]); z1 = Math.max(z1, P[i + 2]);
  }
  parts[name] = { x0, x1, y0, y1, z0, z1, P };
}

const shellHalf = parts.torso.x1 * 100;      // projected, one side
const shellDepth = (parts.torso.z1 - parts.torso.z0) * 100;
const shellHeight = (parts.collar_rib.y1 - parts.torso.y0) * 100;
const shellSpan = (parts.sleeve_r.x1 - parts.sleeve_l.x0) * 100;
const collarBandCm = (parts.collar_rib.y1 - parts.collar_rib.y0) * 100;
const tapeBandCm = (parts.neck_tape.y1 - parts.neck_tape.y0) * 100;

/* ------------------------------- comparisons ----------------------------- */
const rows = [];
const add = (what, design, shell, unit, note = "") => {
  const err = design === 0 ? 0 : shell / design - 1;
  rows.push({ what, design, shell, unit, err, note, pass: Math.abs(err) <= TOL });
};

/* chest half width */
add("chest half-width", halfWidthAt(torsoPng, Math.round(ROW_HEM - 48.55 * uPerCm)) / uPerCm,
  shellHalf, "cm", "drawing vs projected shell");
/* depth reference: sleeve crop is drawn 25.5 cm deep */
add("front-to-back depth", 25.5, shellDepth, "cm", "drawing 1u=1cm vs shell");
/* body width at mid-chest */
add("body width @ 40cm", (2 * halfWidthAt(torsoPng, Math.round(ROW_HEM - 40 * uPerCm))) / uPerCm,
  (parts.torso.x1 * 2) * 100, "cm", "");

/* -------------------------------- report --------------------------------- */
console.log("SHARED SCALE");
console.log(`  drawing  640 units tall = ${(640 / uPerCm).toFixed(1)} cm at ${uPerCm.toFixed(3)} u/cm`);
console.log(`  garment  ${GARMENT_BODY_CM.toFixed(1)} cm body length\n`);
console.log("DIMENSION              DESIGN      SHELL     ERROR   ");
console.log("-".repeat(58));
let fail = 0;
for (const r of rows) {
  const flag = r.pass ? "" : "  FAIL";
  if (!r.pass) fail++;
  console.log(
    r.what.padEnd(22),
    (r.design.toFixed(1) + " " + r.unit).padStart(11),
    (r.shell.toFixed(1) + " " + r.unit).padStart(9),
    ((r.err * 100).toFixed(1) + "%").padStart(8),
    r.note.padEnd(10),
    flag
  );
}

/* silhouette, reported not enforced: the flat-lay splays the sleeves */
let dx0 = 1e9, dx1 = -1e9, dy0 = 1e9, dy1 = -1e9;
const fullPng = mask([TORSO, SLEEVE_L, SLEEVE_L.replace(/^M234 76/, "M366 76")]);
for (let y = 0; y < fullPng.height; y++)
  for (let x = 0; x < fullPng.width; x++)
    if (alpha(fullPng, x, y) > 20) {
      dx0 = Math.min(dx0, x); dx1 = Math.max(dx1, x);
      dy0 = Math.min(dy0, y); dy1 = Math.max(dy1, y);
    }
const designWHRatio = (dx1 - dx0 + 1) / (dy1 - dy0 + 1);
console.log("\nSILHOUETTE (reported, not enforced)");
console.log(`  design W/H ${designWHRatio.toFixed(3)}  (sleeves drawn splayed out flat)`);
console.log(`  shell  W/H ${(shellSpan / shellHeight).toFixed(3)}  (sleeves hang at their abduction angle)`);
console.log(`  torso alone: design ${((2 * halfWidthAt(torsoPng, 301)) / (ROW_HEM - ROW_HPS) * GARMENT_BODY_CM / GARMENT_BODY_CM).toFixed(3)} W/H, shell ${((parts.torso.x1 * 2 * 100) / shellHeight).toFixed(3)} W/H`);
/* Ring parts: the drawing's crop height is the circumference, not the band
 * height, so compare the shell band against the garment's real rib depth. */
console.log(`  collar band: drawing crop ${COLLAR_CROP.y1 - COLLAR_CROP.y0} u (${((COLLAR_CROP.y1 - COLLAR_CROP.y0) / uPerCm).toFixed(1)} cm of print), shell ${collarBandCm.toFixed(1)} cm tall`);
console.log(`  neck tape  : drawing crop ${TAPE_CROP.y1 - TAPE_CROP.y0} u (${((TAPE_CROP.y1 - TAPE_CROP.y0) / uPerCm).toFixed(1)} cm of print), shell ${tapeBandCm.toFixed(1)} cm tall`);

console.log(`\nscale ${UNITS_PER_CM.toFixed(4)} u/cm  tol ${(TOL * 100).toFixed(0)}%  ->  ${fail === 0 ? "PASS" : `${fail} FAIL`}`);
process.exit(fail === 0 ? 0 : 1);
