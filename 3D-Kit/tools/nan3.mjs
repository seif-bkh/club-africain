import { readFileSync } from "node:fs";
import { unwrapPart } from "../src/lib/kitUV.ts";
const raw = readFileSync("tools/proto.glb");
const buf = raw.buffer.slice(raw.byteOffset, raw.byteOffset+raw.byteLength);
const dv = new DataView(buf); const jl = dv.getUint32(12, true);
const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl)));
const binOff = 20 + jl + 8;
const mi = json.meshes.findIndex(m=>m.name==="collar_rib");
const a = json.accessors[json.meshes[mi].primitives[0].attributes.POSITION];
const b = json.bufferViews[a.bufferView];
const pos = new Float32Array(buf, binOff + b.byteOffset + (a.byteOffset||0), a.count*3);
const { uv } = unwrapPart("collar_rib", pos);
for (let i=0;i<uv.length;i++) if (!Number.isFinite(uv[i])) {
  const v = Math.floor(i/2);
  console.log("nan at uv", i, "vert", v, "pos", pos[v*3], pos[v*3+1], pos[v*3+2]);
  if (i>40) break;
}
