import assert from "node:assert/strict";
import { createCliConfig } from "@fjell/common-config/esbuild/cli";
import { build } from "esbuild";

// Compile a small roster command in memory. Builder-only options stay behind.
const config = createCliConfig({
  entryPoints: [],
  stdin: { contents: "const shirt:number = 7; console.log(shirt)", loader: "ts" },
  generateTypes: false,
  write: false,
  sourcemap: false,
});
assert.equal("generateTypes" in config, false);
assert.equal(config.platform, "node");
const result = await build(config);
assert.equal(result.outputFiles.length, 1);
assert.match(result.outputFiles[0].text, /^#!\/usr\/bin\/env node/);
console.log("One executable JavaScript file was built in memory.");
