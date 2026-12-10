/* Per-island isotropy audit — how many flat-lay units does 1 cm of shell get,
 * horizontally and vertically? Equal rates in u and v = artwork undistorted;
 * matching across islands = one coherent scale for the whole kit. */
import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";

writeFileSync("tools/.audit-entry.ts", `
export { unwrapPart, ISLAND_ORDER } from "../src/lib/kitUV.ts";
`);
execSync("./node_modules/.bin/esbuild tools/.audit-entry.ts --bundle --platform=node --format=esm --outfile=tools/.audit.mjs --log-level=error", { stdio: "inherit" });
const { unwrapPart, ISLAND_ORDER } = await import("./.audit.mjs?" + Date.now());

const buf = readFileSync(process.argv[2] || "proof/proto-uv.glb");
const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
const jl = dv.getUint32(12, true);
const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf.buffer, buf.byteOffset + 20, jl)));
const bin = new Uint8Array(buf.buffer, buf.byteOffset + 20 + jl + 8);
const bdv = new DataView(bin.buffer, bin.byteOffset, bin.byteLength);
const acc = (ai, n) => {
  const a = json.accessors[ai], v = json.bufferViews[a.bufferView];
  const stride = v.byteStride ?? n * 4, base = (v.byteOffset ?? 0) + (a.byteOffset ?? 0);
  const out = new Float32Array(a.count * n);
  for (let i = 0; i < a.count; i++) for (let k = 0; k < n; k++) out[i * n + k] = bdv.getFloat32(base + i * stride + k * 4, true);
  return out;
};
const parts = json.meshes.map((m, i) => ({
  name: m.name || json.nodes[i]?.name || `mesh${i}`,
  pos: acc(m.primitives[0].attributes.POSITION, 3),
}));

console.log("island           cm-x   cm-y   u/cm   v/cm   stretch-u  stretch-v   u/v");
console.log("-".repeat(80));
const rates = [];
for (const { name, pos } of parts) {
  const n = pos.length / 3;
  const { uv } = unwrapPart(name, pos);
  for (const island of ISLAND_ORDER) {
    const r = island.rect;
    const sel = [];
    for (let i = 0; i < n; i++) {
      const u = uv[i*2], v = uv[i*2+1];
      if (u >= r.x - 1e-4 && u <= r.x + r.w + 1e-4 && v >= r.y - 1e-4 && v <= r.y + r.h + 1e-4) sel.push(i);
    }
    if (sel.length < 4) continue;
    const cropW = island.crop.x1 - island.crop.x0, cropH = island.crop.y1 - island.crop.y0;
    let uMin=1e9,uMax=-1e9,vMin=1e9,vMax=-1e9,xMin=1e9,xMax=-1e9,yMin=1e9,yMax=-1e9;
    for (const i of sel) {
      const u = uv[i*2], v = uv[i*2+1];
      if (u<uMin)uMin=u; if (u>uMax)uMax=u; if (v<vMin)vMin=v; if (v>vMax)vMax=v;
      // torso/sleeve islands are mirrored or wrapped: use the *signed* half-span
      const x = name.startsWith("torso") ? Math.abs(pos[i*3])*100 : Math.abs(pos[i*3])*100;
      const y = pos[i*3+1]*100;
      if (x<xMin)xMin=x; if (x>xMax)xMax=x; if (y<yMin)yMin=y; if (y>yMax)yMax=y;
    }
    const uUnits = ((uMax-uMin)/r.w)*cropW;
    const vUnits = ((vMax-vMin)/r.h)*cropH;
    const cmX = Math.max(1e-6, xMax-xMin), cmY = Math.max(1e-6, yMax-yMin);
    // mirrored islands: u spans both halves
    const spanX = name.startsWith("torso") ? 2*cmX : cmX;
    const ru = uUnits/spanX, rv = vUnits/cmY;
    rates.push({ key: island.key, ru, rv });
    console.log(
      island.key.padEnd(16), cmX.toFixed(1).padStart(5), cmY.toFixed(1).padStart(6),
      ru.toFixed(2).padStart(6), rv.toFixed(2).padStart(6),
      (ru/rv).toFixed(2).padStart(10), "", (ru/rv).toFixed(2).padStart(6)
    );
  }
}
