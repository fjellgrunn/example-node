# Verify the Node.js examples

## Check URL encoding and key order

1. Inspect [the client program](../examples/client-api.mts) and run `node scripts/run.mjs --describe client-api`. The record key is `0`, the immediate parent is `2026` and the outer parent is `North/South`.
2. From the repository root, run `npm ci`, `npm test` and `node scripts/run.mjs --json client-api`. Record the version, integrity, program hash and result.
3. The server should receive exactly one request for `/clubs/North%2FSouth/seasons/2026/players/0`. Reversing the key’s parents must fail before a second request. The example also refuses a file upload.
4. If the application uses a proxy, test the same synthetic path there. Check that `North/South` remains one ID after routing. Check caller permissions separately.

## Compare the API contract and observation

Run `node scripts/run.mjs --guide client-api` after the clean install. Compare `exercise.reject` with the `--json` output. Record which cases the assertions cover and which require a deployed service.

## Verify a rejected write

- Run `node scripts/run.mjs --json lib-fs`. The second create reuses the key with a different `shirt` value. Verify the specific filesystem cause, then compare both the full key and the stored `shirt` value. A generic rejection alone could be a permission or path error.
- Run `node scripts/run.mjs --json lib-sequelize`. The application attempts a direct save on a row protected by the Fjell wrapper. The save must fail. A separate transaction sees its own correction and is deliberately rolled back. Reload from the database.
- Compare the scopes. The filesystem check uses one temporary directory. The SQL exercise opens one PostgreSQL session through PGlite. Production hooks, concurrent writers, network filesystems and permissions require a separate rehearsal.

## Compare a library guide with a tested program

From this repository, choose a parent directory containing local checkouts named after their Fjell packages. The command reads `guide/usage.md` as text and compares its one example to the reviewed file in this repository. It never evaluates the Markdown.

~~~sh
npm run check:guides -- ../ cache lib-fs validation
~~~

Omit the names to compare all sixteen. A mismatch stops the run. Confirm both revisions before deciding which file needs a change. Preserve the error assertions when adapting a listing. TypeScript modules use `.mts`, React uses `.tsx` and the build helper uses `.mjs`.

## Verify an example by itself

1. Create an empty project outside any workspace with a parent `node_modules`. Give it a private `package.json` with `type` set to `module`. Use the two dependency maps from the chosen entry in [recipes.json](../recipes.json). Only the lab needs the whole catalog.
2. Copy the named program into a new `examples` directory. Copy [tsconfig.json](../tsconfig.json). Use `npm install --package-lock-only`, `npm ci`, `npm ls --all` and `npm audit`. Review the dependency graph and any advisory in context.
3. For TypeScript, run `npx --no-install tsc -p tsconfig.json`. Repeat with `--noEmit --module ESNext --moduleResolution Bundler`. Run the corresponding file under `build`. An `.mts` source becomes `.mjs`, while `providers.tsx` emits `providers.js`. For Common Config, run `node examples/common-config.mjs` directly.
4. Check that the process exits successfully and compare its last standard output line to `expected`. A failed assertion or timeout is a failed example. Keep local error logs private. A few programs deliberately provoke errors to prove that unsafe actions are refused.

## Record the result

Include the package and version, required dependencies, observed output and one condition the example cannot establish. If the application already meets the requirement, describe the existing operation. Identify any missing business rule or guarantee before recommending a change.
