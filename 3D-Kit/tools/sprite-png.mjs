import { readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
for (const kit of ["home","away","third"]) for (const side of ["front","back"]) {
  const svg = readFileSync(`proof/sprite-${kit}-${side}.svg`, "utf8");
  writeFileSync(`proof/sprite-${kit}-${side}.png`, new Resvg(svg, { fitTo: { mode: "width", value: 600 } }).render().asPng());
}
console.log("ok");
