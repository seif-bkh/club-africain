import { readFileSync } from "node:fs";
const raw = readFileSync("tools/proto.glb");
const buf = raw.buffer.slice(raw.byteOffset, raw.byteOffset+raw.byteLength);
const dv = new DataView(buf); const jl = dv.getUint32(12, true);
const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl)));
const binOff = 20 + jl + 8;
for (const name of ["collar_rib","neck_tape"]) {
  const mi = json.meshes.findIndex(m=>m.name===name);
  const mesh = json.meshes[mi];
  const ai = mesh.primitives[0].attributes.POSITION;
  const a = json.accessors[ai], b = json.bufferViews[a.bufferView];
  const pos = new Float32Array(buf, binOff + b.byteOffset + (a.byteOffset||0), a.count*3);
  let bad = 0; const badPts = [];
  for (let i=0;i<a.count;i++) if (![0,1,2].every(k=>Number.isFinite(pos[i*3+k]))) { bad++; if (badPts.length<3) badPts.push([pos[i*3],pos[i*3+1],pos[i*3+2]]); }
  console.log(name, "verts", a.count, "non-finite", bad, badPts);
  // also check degenerate: all three coords 0 in x,z
  let zeroXZ = 0;
  for (let i=0;i<a.count;i++) if (Math.abs(pos[i*3])<1e-9 && Math.abs(pos[i*3+2])<1e-9) zeroXZ++;
  console.log("  x=z=0 count", zeroXZ);
}
