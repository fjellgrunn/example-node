import assert from "node:assert/strict";
import { test } from "node:test";
import { installedGuide, roles, source, verifyInstall } from "../scripts/lab.mjs";

// Only tests execute the reviewed entry points. The --guide reader stays static.
test("Guide names resolve from installed public entry points", async () => {
  const expectedTypes = ["ComKey", "Item", "PriKey"];
  for (const key of roles) {
    const { record, text } = source(key);
    verifyInstall(record);
    const guide = installedGuide(record);
    const specifier =
      key === "common-config" ? "@fjell/common-config/esbuild/cli" : record.package;
    assert.ok(text.includes('from "' + specifier + '"'), specifier);
    const entry = await import(specifier);
    const types = [];
    for (const name of guide.integration.surface) {
      if (key === "types" && expectedTypes.includes(name)) {
        // The consumer builds this exact source under NodeNext and Bundler.
        assert.ok(text.includes("type " + name + ","), name);
        types.push(name);
      } else {
        assert.ok(Object.hasOwn(entry, name), specifier + " must export " + name);
        assert.notEqual(entry[name], undefined, specifier + " " + name);
      }
    }
    if (key === "types") assert.deepEqual(types.sort(), expectedTypes);
  }
});
