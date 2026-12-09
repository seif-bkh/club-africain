/* Bundles the proof pipeline (which imports .ts modules) and runs it. */
import { execFileSync } from "node:child_process";
import { join } from "node:path";
const ROOT = process.cwd();
execFileSync(
  join(ROOT, "node_modules/.bin/esbuild"),
  ["tools/proof.mjs", "--bundle", "--platform=node", "--format=esm", "--outfile=tools/.proof.mjs",
   "--external:@resvg/resvg-js", "--external:pngjs", "--log-level=warning"],
  { cwd: ROOT, stdio: "inherit" }
);
execFileSync(process.execPath, ["tools/.proof.mjs", ...process.argv.slice(2)], { cwd: ROOT, stdio: "inherit" });
