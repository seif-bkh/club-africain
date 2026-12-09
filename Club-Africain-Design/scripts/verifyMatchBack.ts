import assert from "node:assert/strict";
import {
  buildMatchBackHoops, digitCutDistance, layoutMatchLetters, layoutMatchNumbers, MATCH_BACK, normalizeMatchName,
} from "../src/lib/matchBackMath";

const hoops = buildMatchBackHoops(0.6, 1);
assert.equal(hoops.length, 5);
assert.notDeepEqual(hoops, buildMatchBackHoops(0, 1));
assert.deepEqual(hoops, buildMatchBackHoops(0.6, 1));
assert(!/NaN|Infinity/.test(JSON.stringify(hoops)));

// Every ring is entirely outside the slit; no edge may bridge the cut.
for (const char of "0123456789") {
  const [glyph] = layoutMatchNumbers(char);
  const rings = glyph.d.split("Z").filter(Boolean);
  assert(rings.length >= 2, `digit ${char} must have a cut`);
  for (const ring of rings) {
    const distances = ring.slice(1).split("L").map((pair) => {
      const [x, y] = pair.split(" ").map(Number);
      return digitCutDistance(x, y, glyph.width);
    });
    assert(distances.every((d) => d <= -1.38) || distances.every((d) => d >= 1.38));
  }
}

for (const value of ["1", "17", "22", "44", "88", "09"]) {
  const glyphs = layoutMatchNumbers(value);
  const start = glyphs[0].x;
  const last = glyphs[glyphs.length - 1];
  const end = last.x + last.sx * last.width;
  assert(end - start <= MATCH_BACK.numberWidth + 1e-6);
  assert(Math.abs((start + end) / 2 - MATCH_BACK.center) < 1e-6);
  assert(glyphs.every((glyph) => glyph.y === MATCH_BACK.numberTop));
}
assert.deepEqual(layoutMatchNumbers(""), []);
assert.equal(layoutMatchNumbers("7 17x").map((glyph) => glyph.digit).join(""), "71");

const name = normalizeMatchName("  A\u0301I\u0308T   YA\u2019KOUBI  ");
assert.equal(name, "\u00C1\u00CFT YA'KOUBI");
const letters = layoutMatchLetters(name, {
  baseline: MATCH_BACK.nameBaseline, capHeight: MATCH_BACK.nameCapHeight, maxWidth: MATCH_BACK.nameWidth, tracking: 27,
});
assert(letters.every(({ y, angle }) => y === MATCH_BACK.nameBaseline && angle === 0));
const motto = layoutMatchLetters("Beyond the last breath", {
  baseline: MATCH_BACK.mottoY, capHeight: 8, maxWidth: MATCH_BACK.mottoWidth, tracking: 12,
});
assert(motto.every(({ y, angle }) => y === MATCH_BACK.mottoY && angle === 0));
console.log("Match back: repeatability, 10 cut glyphs, name fit, number fit and level motto verified.");