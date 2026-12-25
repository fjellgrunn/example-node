import test from "node:test";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import assert from "node:assert/strict";
import { root, roles, source } from "../scripts/lab.mjs";

function run(cwd, script, ...args) {
  return spawnSync(process.execPath, ["scripts/" + script + ".mjs", ...args], {
    cwd,
    encoding: "utf8",
    timeout: 180000,
  });
}

function disposable(t) {
  const dir = mkdtempSync(join(tmpdir(), "fjell-reader-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test("All sixteen programs produce a result for this installed graph", () => {
  const report = run(root, "run");
  assert.equal(report.status, 0, report.stderr);
  const lines = report.stdout.trim().split(/\r?\n/);
  assert.equal(lines.length, roles.length + 1);
  for (const [i, name] of roles.entries()) {
    assert.equal(lines[i], "PASS " + name + "  " + source(name).record.expected);
  }
  assert.equal(lines.at(-1), "Passed 16 of 16 on " + process.version);
});

test("A missing compiled program and a stale success message both fail", (t) => {
  const folder = disposable(t);
  const { record } = source("types");
  const files = [
    "scripts/run.mjs",
    "scripts/lab.mjs",
    "package.json",
    "package-lock.json",
    "recipes.json",
    record.example,
  ];
  for (const name of Object.keys({
    ...record.dependencies,
    ...record.devDependencies,
  }))
    files.push("node_modules/" + name + "/package.json");
  for (const path of Object.keys(record.agentFiles))
    files.push("node_modules/" + record.package + "/" + path);
  for (const f of files) {
    mkdirSync(join(folder, dirname(f)), { recursive: true });
    copyFileSync(join(root, f), join(folder, f));
  }
  const missing = run(folder, "run", "--json", "types");
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /did not return its expected result/);
  assert.equal(missing.stdout, "");
  mkdirSync(join(folder, "build"));
  writeFileSync(join(folder, "build/types.mjs"), 'console.log("stale result")');
  const stale = run(folder, "run", "types");
  assert.equal(stale.status, 1);
  assert.match(stale.stderr, /stale result/);
  assert.equal(stale.stdout, "");

  const good = run(folder, "run", "--guide", "types");
  assert.equal(good.status, 0, good.stderr);
  assert.equal(JSON.parse(good.stdout).id, "types");
  const playbook = join(folder, "node_modules/@fjell/types/agent/use.md");
  writeFileSync(playbook, "unreviewed instructions");
  for (const args of [["--guide", "types"], ["--json", "types"]]) {
    const result = run(folder, "run", ...args);
    assert.equal(result.status, 1);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, /Agent file mismatch in agent\/use.md/);
    assert.doesNotMatch(result.stderr, /unreviewed instructions|stale result/);
  }
  rmSync(playbook);
  assert.equal(run(folder, "run", "--guide", "types").status, 1);
});

test("Compare adjacent guides as text, stop on a changed listing", (t) => {
  const folder = disposable(t);
  for (const key of roles) {
    const { ext, text } = source(key);
    const dir = join(folder, key, "guide");
    mkdirSync(dir, { recursive: true });
    const kind = ext === "mjs" ? "js" : ext === "mts" ? "ts" : "tsx";
    writeFileSync(
      join(dir, "usage.md"),
      "# Example\n\n~~~" + kind + "\n" + text + "~~~\n",
    );
  }
  const good = run(root, "check-guides", folder);
  assert.equal(good.status, 0, good.stderr);
  assert.deepEqual(
    good.stdout.trim().split(/\r?\n/),
    roles.map((n) => "MATCH " + n),
  );
  writeFileSync(join(folder, "cache/guide/usage.md"), "~~~ts\n// stale\n~~~\n");
  assert.equal(run(root, "check-guides", folder, "core").status, 0);
  assert.equal(run(root, "check-guides", folder, "cache").status, 1);
  assert.equal(run(root, "check-guides", folder, "absent").status, 1);
  assert.equal(run(root, "check-guides").status, 1);
});
