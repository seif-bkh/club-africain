import { readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
const m = readFileSync("proof/flatlay-home-front.svg","utf8");
const r = new Resvg(m, { fitTo: { mode: "width", value: 600 } });
writeFileSync("proof/_test.png", r.render().asPng());
console.log("ok");
