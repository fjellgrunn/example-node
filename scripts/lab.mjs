import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import assert from "node:assert/strict";

export const root = fileURLToPath(new URL("../", import.meta.url));
const read = (name) => JSON.parse(readFileSync(join(root, name), "utf8"));
export const catalog = read("recipes.json");
export const roles = Object.keys(catalog.cases);
const pkg = read("package.json");
export function source(key) {
  if (!Object.hasOwn(catalog.cases, key) || !/^[a-z]+(?:-[a-z]+)*$/.test(key))
    throw new Error("Unknown case. Use --list for available names.");
  const record = catalog.cases[key];
  const ext = key === "providers" ? "tsx" : key === "common-config" ? "mjs" : "mts";
  assert.equal(record.example, `examples/${key}.${ext}`);
  assert.equal(record.package, "@fjell/" + key);
  const text = readFileSync(join(root, record.example), "utf8");
  assert.equal(
    createHash("sha256").update(text).digest("hex"),
    record.sha256,
    record.example,
  );
  assert.equal(
    record.version,
    pkg.dependencies[record.package] ?? pkg.devDependencies[record.package],
  );
  return { record, text, ext };
}

export function verifyInstall(record) {
  const pins = { ...record.dependencies, ...record.devDependencies };
  const lock = read("package-lock.json").packages;
  for (const [name, pin] of Object.entries(pins)) {
    const path = "node_modules/" + name;
    assert.equal(pkg.dependencies[name] ?? pkg.devDependencies[name], pin, name);
    assert.equal(lock[path].version, pin, name);
    const installed = read(path + "/package.json");
    assert.equal(installed.name, name);
    assert.equal(installed.version, pin, name);
  }
  return lock["node_modules/" + record.package].integrity;
}

// Compare text only. A checkout supplied for review never supplies executable input.
export function compare(key, markdown) {
  const { text, ext } = source(key);
  const blocks = [
    ...markdown
      .replaceAll("\r\n", "\n")
      .matchAll(/^~~~(ts|tsx|js)\n([\s\S]*?)^~~~$/gm),
  ];
  assert.equal(blocks.length, 1, `Expected one example for ${key}`);
  assert.equal(
    blocks[0][1],
    ext === "mts" ? "ts" : ext === "mjs" ? "js" : "tsx",
    key,
  );
  if (blocks[0][2] !== text)
    throw new Error(`The ${key} listing differs from its tested source`);
}
