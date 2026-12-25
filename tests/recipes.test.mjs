import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import {
  catalog,
  compare,
  roles,
  root,
  source,
  verifyInstall,
  verifyGraph,
  installedGuide,
} from "../scripts/lab.mjs";

const invoke = (...args) =>
  spawnSync(process.execPath, ["scripts/run.mjs", ...args], {
    cwd: root,
    encoding: "utf8",
    timeout: 20000,
  });

test("Every published package and checked source appears exactly once", () => {
  const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  assert.equal(pkg.private, true);
  assert.equal(pkg.version, catalog.version);
  assert.equal(roles.length, 16);
  assert.deepEqual(Object.values(catalog.groups).flat(), roles);
  assert.deepEqual(
    [...roles].sort(),
    Object.keys({ ...pkg.dependencies, ...pkg.devDependencies })
      .filter((k) => k.startsWith("@fjell/"))
      .map((k) => k.slice(7))
      .sort(),
  );
  assert.deepEqual(
    readdirSync(join(root, "examples")).sort(),
    roles.map((k) => source(k).record.example.split("/")[1]).sort(),
  );
});

for (const name of roles)
  test(name + " guide, source and clean installation agree", () => {
    const { record, text, ext } = source(name);
    assert.match(verifyInstall(record), /^sha512-/);
    const guide = installedGuide(record);
    assert.equal(guide.distribution.version, record.version);
    assert.equal(guide.id, name);
    assert.ok(guide.integration.surface.length);
    assert.ok(guide.exercise.reject.length > 60);
    assert.equal(Object.keys(record.agentFiles).length, 6);
    for (const digest of Object.values(record.agentFiles))
      assert.match(digest, /^[a-f0-9]{64}$/);
    assert.throws(() => verifyInstall({ ...record, integrity: "wrong" }));
    assert.throws(() => installedGuide({ ...record, version: "0.0.0" }));
    assert.match(
      record.tagSource,
      new RegExp("^https://github.com/fjellgrunn/" + name + "/tree/[a-f0-9]{40}$"),
    );
    assert.equal(record.card, "https://getfjell.com/agents/" + name + ".json");
    assert.equal(record.guide, "https://getfjell.com/" + name + ".html");
    for (const field of [
      "why",
      "limit",
      "exercise",
      "skip",
      "followUp",
      "boundary",
      "expected",
    ])
      assert.ok(record[field].length >= 20, field);
    const listing =
      "~~~" +
      (ext === "mts" ? "ts" : ext === "mjs" ? "js" : "tsx") +
      "\n" +
      text +
      "~~~\n";
    compare(name, listing);
    compare(name, listing.replaceAll("\n", "\r\n"));
    assert.throws(
      () => compare(name, listing.replace("node:assert/strict", "node:assert")),
      /differs/,
    );
    assert.throws(() => compare(name, listing + listing), /one example/);
    assert.throws(() => compare(name, "missing listing"), /one example/);
  });

test("Discovery returns the exact cases and explains the limit without execution", () => {
  const list = invoke("--list");
  assert.equal(list.status, 0);
  assert.deepEqual(JSON.parse(list.stdout).cases, roles);
  const info = invoke("--describe", "lib-sequelize");
  assert.equal(info.status, 0);
  assert.deepEqual(JSON.parse(info.stdout), catalog.cases["lib-sequelize"]);
});

test("a second nested copy of the same release fails this lab's graph check", () => {
  const { packages } = JSON.parse(readFileSync(join(root, "package-lock.json"), "utf8"));
  verifyGraph(packages);
  const key = "node_modules/@fjell/core";
  packages["node_modules/@fjell/cache/" + key] = packages[key];
  assert.throws(() => verifyGraph(packages), /one installation/);
});

test("No guessed or ambiguous command starts a case", () => {
  for (const args of [
    ["unknown"],
    ["--guide"],
    ["--guide", "not-known"],
    ["--guide", "../cache"],
    ["--guide", "lib", "extra"],
    ["--describe", "unknown"],
    ["lib", "core"],
    ["--json", "typess"],
  ]) {
    const res = invoke(...args);
    assert.equal(res.status, 1);
    assert.equal(res.stdout, "");
    assert.match(res.stderr, /Unknown case|Specify one case/);
  }
});

test("A machine result identifies the package actually tested and the limitation", () => {
  const res = invoke("--json", "validation");
  assert.equal(res.status, 0, res.stderr);
  const run = JSON.parse(res.stdout);
  assert.equal(run.results.length, 1);
  const row = run.results[0],
    expected = catalog.cases.validation;
  assert.equal(run.node, process.version);
  assert.equal(row.observed, expected.expected);
  assert.equal(row.source, expected.sha256);
  assert.equal(row.version, expected.version);
  assert.equal(row.scope, expected.boundary);
  assert.equal(row.integrity, verifyInstall(expected));
});
