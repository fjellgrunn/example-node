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

const materials = [
  "AGENTS.md",
  "FJELL_AGENT.json",
  "agent/api.md",
  "agent/use.md",
  "agent/verify.md",
  "agent/SKILL.md",
];

export function verifyGraph(lock) {
  const fjell = Object.keys(lock).filter((path) =>
    path.includes("/@fjell/"),
  ).sort();
  assert.deepEqual(
    fjell,
    roles.map((key) => "node_modules/@fjell/" + key).sort(),
    "This lab requires one installation of each pinned Fjell package",
  );
}

export function installedGuide(record) {
  assert.ok(roles.some((role) => record.package === "@fjell/" + role));
  const path = "node_modules/" + record.package;
  assert.deepEqual(Object.keys(record.agentFiles).sort(), [...materials].sort());
  let contract;
  for (const file of materials) {
    const bytes = readFileSync(join(root, path, file));
    const actual = createHash("sha256").update(bytes).digest("hex");
    assert.equal(actual, record.agentFiles[file], "Agent file mismatch in " + file);
    if (file === "FJELL_AGENT.json") contract = JSON.parse(bytes);
  }
  assert.equal(contract.format, "fjell.agent/1");
  assert.equal("@fjell/" + contract.id, record.package);
  assert.equal(contract.language, "typescript");
  assert.deepEqual(contract.distribution, {
    name: record.package,
    channel: "npm",
    version: record.version,
    entry: "AGENTS.md",
  });
  assert.deepEqual(contract.reading, {
    integration: "agent/use.md",
    api: "agent/api.md",
    test: "agent/verify.md",
    workflow: "agent/SKILL.md",
  });
  assert.equal(contract.permissions.instructions, "advisory");
  assert.equal(contract.permissions.productionData, false);
  assert.equal(contract.permissions.externalWrites, false);
  return contract;
}

export function verifiedCase(record) {
  const pins = { ...record.dependencies, ...record.devDependencies };
  const lock = read("package-lock.json").packages;
  verifyGraph(lock);
  assert.equal(pins[record.package], record.version);
  for (const [name, pin] of Object.entries(pins)) {
    const path = "node_modules/" + name;
    assert.equal(pkg.dependencies[name] ?? pkg.devDependencies[name], pin, name);
    assert.equal(lock[path].version, pin, name);
    const installed = read(path + "/package.json");
    assert.equal(installed.name, name);
    assert.equal(installed.version, pin, name);
  }
  const item = lock["node_modules/" + record.package];
  assert.equal(item.integrity, record.integrity, record.package);
  assert.equal(item.resolved, "https://registry.npmjs.org/" + record.package +
    "/-/" + record.package.slice(7) + "-" + record.version + ".tgz");
  return { integrity: item.integrity, guide: installedGuide(record) };
}

export function verifyInstall(record) {
  return verifiedCase(record).integrity;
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
