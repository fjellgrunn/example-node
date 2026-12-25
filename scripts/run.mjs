import { spawnSync } from "node:child_process";
import { catalog, roles, root, source, verifyInstall, verifiedCase } from "./lab.mjs";

function run(args) {
  if (args.length === 1 && args[0] === "--list") {
    console.log(JSON.stringify({ version: catalog.version, cases: roles }));
    return;
  }
  if (args.length === 2 && args[0] === "--describe") {
    console.log(JSON.stringify(source(args[1]).record, null, 2));
    return;
  }
  if (args.length === 2 && args[0] === "--guide") {
    const { record } = source(args[1]);
    console.log(JSON.stringify(verifiedCase(record).guide, null, 2));
    return;
  }
  const machine = args[0] === "--json";
  if (machine) args.shift();
  if (args.length > 1)
    throw new Error("Specify one case or omit the name to run all.");
  const results = [];
  for (const name of args.length ? args : roles) {
    const { record, ext } = source(name);
    const integrity = verifyInstall(record);
    const entry =
      ext === "mjs"
        ? record.example
        : "build/" + name + (ext === "tsx" ? ".js" : ".mjs");
    const env = { TZ: "UTC", NODE_ENV: "test" };
    for (const k of [
      "PATH",
      "TMPDIR",
      "TEMP",
      "TMP",
      "SystemRoot",
      "LD_LIBRARY_PATH",
    ])
      if (process.env[k]) env[k] = process.env[k];
    const child = spawnSync(process.execPath, [entry], {
      cwd: root,
      env,
      encoding: "utf8",
      timeout: 45000,
    });
    if (child.error) throw child.error;
    const lines = child.stdout.trim().split(/\r?\n/);
    if (child.status !== 0 || lines.at(-1) !== record.expected) {
      process.stderr.write(child.stderr + child.stdout);
      throw new Error(
        `${name} did not return its expected result. Run npm ci and npm run build before testing.`,
      );
    }
    if (!machine) {
      if (child.stderr) process.stderr.write(child.stderr);
      console.log(`PASS ${name}  ${lines.at(-1)}`);
    }
    results.push({
      name,
      package: record.package,
      version: record.version,
      integrity,
      source: record.sha256,
      observed: lines.at(-1),
      scope: record.boundary,
      diagnosticLines: child.stderr.trim().split(/\r?\n/).filter(Boolean).length,
    });
  }
  if (machine)
    console.log(
      JSON.stringify(
        {
          format: "fjell.node-results/1",
          version: catalog.version,
          node: process.version,
          results,
        },
        null,
        2,
      ),
    );
  else
    console.log(
      `Passed ${results.length} of ${results.length} on ${process.version}`,
    );
}

try {
  run(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
