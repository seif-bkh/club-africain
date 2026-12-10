/* Rebuild the forma shell with arbitrary overrides and write a GLB.
 * usage: node tools/build-glb.mjs out.glb '{"flatChest":50.2,"bodyLength":73}' */
import { writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { buildShirtScript } from "../src/lib/formaScript.ts";
import { buildParams, DEFAULT_OVERRIDES } from "../src/data/kitStandard.ts";

const out = process.argv[2] ?? "tools/proto.glb";
const over = process.argv[3] ? JSON.parse(process.argv[3]) : {};
const o = { ...DEFAULT_OVERRIDES, ...over };
writeFileSync("tools/.build.fp", buildShirtScript(buildParams(o)));
execFileSync("node_modules/.bin/forma",
  ["eval", "--scene", "--unit", "cm", "--out", out, "tools/.build.fp"],
  { stdio: "inherit" });
console.log(`built ${out}  flatChest=${o.flatChest} bodyLength=${o.bodyLength} abduct=${o.sleeveAbduct}`);
