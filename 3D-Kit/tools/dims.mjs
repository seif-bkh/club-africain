import { readFileSync } from "node:fs";

// ---- 1. 3D: per-part bbox in cm -------------------------------------------
const buf = readFileSync("proof/proto-uv.glb");
const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
let off = 12, json = null, bin = null;
while (off < dv.getUint32(8, true)) {
  const len = dv.getUint32(off, true), type = dv.getUint32(off + 4, true);
  const body = new Uint8Array(buf.buffer, buf.byteOffset + off + 8, len);
  if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(body));
  else if (type === 0x004e4942) bin = body;
  off += 8 + len;
}
const acc = (i) => json.accessors[i];
const bboxOf = (prim) => {
  const a = acc(prim.attributes.POSITION);
  return a.min.map((m, k) => [m, a.max[k]]);
};
console.log("PART            x(cm)            y(cm)          z(cm)        w      h     d");
const all = { min: [1e9, 1e9, 1e9], max: [-1e9, -1e9, -1e9] };
for (const m of json.meshes) {
  const b = bboxOf(m.primitives[0]);
  b.forEach(([lo, hi], k) => { all.min[k] = Math.min(all.min[k], lo); all.max[k] = Math.max(all.max[k], hi); });
  const w = (b[0][1] - b[0][0]) * 100, h = (b[1][1] - b[1][0]) * 100, d = (b[2][1] - b[2][0]) * 100;
  console.log(
    m.name.padEnd(15),
    `${(b[0][0]*100).toFixed(1)}..${(b[0][1]*100).toFixed(1)}`.padEnd(16),
    `${(b[1][0]*100).toFixed(1)}..${(b[1][1]*100).toFixed(1)}`.padEnd(14),
    `${(b[2][0]*100).toFixed(1)}..${(b[2][1]*100).toFixed(1)}`.padEnd(12),
    w.toFixed(1).padStart(5), h.toFixed(1).padStart(6), d.toFixed(1).padStart(6)
  );
}
const W = (all.max[0]-all.min[0])*100, H = (all.max[1]-all.min[1])*100, D = (all.max[2]-all.min[2])*100;
console.log(`\nSHELL overall   W=${W.toFixed(1)}  H=${H.toFixed(1)}  D=${D.toFixed(1)}  W/H=${(W/H).toFixed(3)}`);
