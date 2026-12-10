// Crop+scale a PNG region so proofs can be inspected up close.
import { readFileSync, writeFileSync } from "node:fs";
import { PNG } from "pngjs";
const [src, dst, x0, y0, w, h, scale] = process.argv.slice(2);
const png = PNG.sync.read(readFileSync(src));
const S = Number(scale || 1), X = +x0, Y = +y0, W = +w, H = +h;
const out = new PNG({ width: Math.round(W * S), height: Math.round(H * S) });
for (let y = 0; y < out.height; y++) for (let x = 0; x < out.width; x++) {
  const sx = Math.min(png.width - 1, X + Math.floor(x / S));
  const sy = Math.min(png.height - 1, Y + Math.floor(y / S));
  const si = (sy * png.width + sx) * 4, di = (y * out.width + x) * 4;
  out.data[di] = png.data[si]; out.data[di+1] = png.data[si+1];
  out.data[di+2] = png.data[si+2]; out.data[di+3] = png.data[si+3];
}
writeFileSync(dst, PNG.sync.write(out));
console.log("wrote", dst, out.width + "x" + out.height);
