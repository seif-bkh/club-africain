// Emits the forma-pipe script for the Adult-M prototype so we can probe the GLB offline.
import { writeFileSync } from "node:fs";
import { buildShirtScript } from "../src/lib/formaScript.ts";
import { buildParams, DEFAULT_OVERRIDES } from "../src/data/kitStandard.ts";
const p = buildParams(DEFAULT_OVERRIDES);
writeFileSync(new URL("./proto.fp", import.meta.url), buildShirtScript(p));
console.log("ok", p.flatChest, p.aChest);
