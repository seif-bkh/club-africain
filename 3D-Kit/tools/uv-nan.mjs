import { readFileSync } from "node:fs";
import { injectParametricUVs } from "../src/lib/glbUV.ts";
const raw = readFileSync("proof/proto-uv.glb");
const buf = raw.buffer.slice(raw.byteOffset, raw.byteOffset+raw.byteLength);
const dv = new DataView(buf); const jl = dv.getUint32(12, true);
const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl)));
const binOff = 20 + jl + 8;
for (const [mi, mesh] of json.meshes.entries()) {
  const node = json.nodes.find(n=>n.mesh===mi);
  const ai = mesh.primitives[0].attributes.TEXCOORD_0;
  const a = json.accessors[ai]; const b = json.bufferViews[a.bufferView];
  const base = binOff + (b.byteOffset||0) + (a.byteOffset||0);
  const uvs = new Float32Array(buf, base, a.count*2);
  let nan=0, oob=0, mn=1e9, mx=-1e9;
  for (let i=0;i<uvs.length;i++){ const v=uvs[i]; if(!Number.isFinite(v)) nan++; else { mn=Math.min(mn,v); mx=Math.max(mx,v); if (v<-1e-6||v>1+1e-6) oob++; } }
  console.log(node.name, "accessor", ai, "count", a.count, "nan", nan, "oob", oob, "range", mn.toFixed(3), mx.toFixed(3), "minmax", a.min, a.max);
}
