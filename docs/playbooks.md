# Node.js Lab playbooks

## Start with a request

> A club named North/South has registration zero. The page displays another club’s shirt. Would adding Fjell help?

1. Find the smallest operation that could fail. The key stores registration, season and team. The HTTP path starts with the team. Check the caller’s permission separately.
2. Read `node scripts/run.mjs --describe client-api` and [the program](../examples/client-api.mts). A team slug containing a slash must travel in one path segment. An ordered sequence of parents must survive the conversion.
3. Run `npm ci` and `npm test` from the lab root. After building, run `node scripts/run.mjs --json client-api`. Record the version, integrity, source hash, observed result and scope.
4. Look at the recorded path in the test. It has one encoded slash and ends in `/0`. The reversed parent chain must fail before a second request. The test transport also refuses a file upload.
5. Try the route through your own isolated proxy with synthetic IDs. Determine whether its decoded path can distinguish the two teams. Keep the current client if it already handles these cases and needs no shared Item operations.

## Separate a guide from a result

Run `node scripts/run.mjs --guide client-api` after the clean install. Read the failure in `exercise.reject`. Keep it next to your predicted result. Now compare `node scripts/run.mjs --json client-api` with that prediction. Which part of the failure did the program actually check? For instance, observing an encoded URL in the transport says nothing about a gateway decoding it twice. Record the missing gateway check as unverified.

## Rehearse a write failure

- Run `node scripts/run.mjs --json lib-fs`. The second create has a different shirt. Verify the specific filesystem cause, then compare both the full key and the stored shirt. A generic rejection alone could be a permission or path error.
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

## Bring back a decision

For a **use** recommendation, cite the smallest direct dependency set and the behavior it preserves. For **skip**, name the existing operation that already covers the requirement. For **clarify**, ask for the missing business rule. For **unsupported**, describe the missing guarantee. Include the untested boundary in every case.
