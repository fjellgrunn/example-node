[![Fjell Node.js Lab. A stopwatch beside a running track on the fjord.](docs/cover.jpg)](https://getfjell.com/v5-preview.html#release-sources)

# Fjell Node.js Lab

Can a slash in a club name send a read to the wrong route? Will a repeated create overwrite the first shirt number? Does a player’s name belong in a stored reference?

Run **sixteen small programs** against the published Fjell packages. Each one takes a question about a team roster and makes the answer observable. The examples share a vocabulary and work independently. Use one to evaluate a library before adding it to an application.

[For agents](AGENTS.md) · [Playbooks](docs/playbooks.md) · [Machine-readable examples](recipes.json) · [Fjell books](https://getfjell.com/books.html) · [All languages](https://getfjell.com/languages.html)

## Give your coding agent one case

Try this with Claude Code or ChatGPT in a checkout of the lab.

> Read the cache case with `node scripts/run.mjs --describe cache`. After the approved clean install, use `node scripts/run.mjs --guide cache`. State which package the guide belongs to, which public operation the example uses and what the guide says could go wrong. Predict the result before running the case. Identify one failure that the example leaves untested. Use only synthetic records.

`--describe` works before installation. `--guide` verifies the installed package and its six local guide files against this edition, then prints the contract without executing the example. Inspect `agent/api.md`, `agent/use.md`, `agent/verify.md` and `agent/SKILL.md` beside the installed `AGENTS.md` for details. A changed file or second copy of a Fjell package stops the lab. Reproduce the exact installation before drawing conclusions. The test suite separately loads the reviewed public entry points, checks the guide's runtime names and verifies the type-only imports in both compiler modes.

## Run the lab

Use Node.js 22.14+ or 24 with npm on a clean checkout. The first install needs internet access. The programs use synthetic records. They run locally with temporary files, loopback HTTP servers and an in-memory PostgreSQL engine. No service account, existing database, Docker or browser is required.

~~~sh
npm ci
npm test
npm run example -- client-api
~~~

The suite checks TypeScript in NodeNext and Bundler modes, compiles fifteen TypeScript programs and runs them alongside one JavaScript build example. Several tests intentionally cause an operation to fail. The programs check the specific error and the state that survived. A successful run of the client example ends with the following message.

> One request preserved the slash and zero. Reversed parents never reached HTTP.

## Pick one question


### Identity

| Program | What you can check | Package |
| --- | --- | --- |
| [types](examples/types.mts) | Which record owns number zero? | [5.0.1](https://github.com/fjellgrunn/types/tree/25e5acc7066c5515742688c3fb4fd65aa0fa864d) |
| [core](examples/core.mts) | Does the number 0 mean the same thing as the text 0? | [5.0.3](https://github.com/fjellgrunn/core/tree/8f0977065c86349a5595a464b846dea3912c0a0c) |
| [validation](examples/validation.mts) | What if the parents arrive in URL order? | [5.0.3](https://github.com/fjellgrunn/validation/tree/593e066fba6d61072e1080a85400eb8049990ac3) |
| [registry](examples/registry.mts) | Can a second reader silently take over? | [5.0.3](https://github.com/fjellgrunn/registry/tree/06e57fb8e8009e82ab29d927acd7faf8337d2751) |

### State

| Program | What you can check | Package |
| --- | --- | --- |
| [lib](examples/lib.mts) | What if two requests expand player zero together? | [5.0.4](https://github.com/fjellgrunn/lib/tree/cf468d794f49b43937f4757510bfb66f3920a7d0) |
| [cache](examples/cache.mts) | Can an invalidated roster still return a hit? | [5.1.1](https://github.com/fjellgrunn/cache/tree/4afc16193d3ec8906b8c45f602e68dfb9a02f219) |
| [lib-fs](examples/lib-fs.mts) | Will a repeated create overwrite shirt 7? | [5.0.2](https://github.com/fjellgrunn/lib-fs/tree/8eaae55205ac92460edda5eefa781237f39f5477) |
| [lib-firestore](examples/lib-firestore.mts) | Which part of a populated reference belongs in a document? | [5.0.1](https://github.com/fjellgrunn/lib-firestore/tree/d5682915dbd83c51d81e24a223d95b38d6dca44d) |
| [lib-gcs](examples/lib-gcs.mts) | Where does a contained key land in object storage? | [5.0.2](https://github.com/fjellgrunn/lib-gcs/tree/abe2a6e45702563bae306a15001a239bb91e9d29) |
| [lib-sequelize](examples/lib-sequelize.mts) | Can a direct save slip past a hook boundary? | [5.2.1](https://github.com/fjellgrunn/lib-sequelize/tree/05af5c92d11faa4372b19375b5606770f8921737) |

### Interfaces

| Program | What you can check | Package |
| --- | --- | --- |
| [http-api](examples/http-api.mts) | Can the caller tell a missing player from a successful response? | [5.0.2](https://github.com/fjellgrunn/http-api/tree/b8eb2ab943972833725a559d4d11585877a9ab1a) |
| [client-api](examples/client-api.mts) | Can an alias or slash change the owner in a URL? | [5.1.1](https://github.com/fjellgrunn/client-api/tree/e6d7a58e6adcdfca798a89830a6cc470ed3be672) |
| [express-router](examples/express-router.mts) | Who checks that the route and body agree? | [5.0.2](https://github.com/fjellgrunn/express-router/tree/e693be0ea2e463d984edb14b282f9ff63a6a84b5) |
| [providers](examples/providers.tsx) | What does a roster card show after the selection clears? | [5.1.1](https://github.com/fjellgrunn/providers/tree/c4fe868860fc35a5ddfde55f903cc395c791250a) |

### Operations

| Program | What you can check | Package |
| --- | --- | --- |
| [logging](examples/logging.mts) | Which fields should reach the log? | [5.0.2](https://github.com/fjellgrunn/logging/tree/cd16a3a715e77ad4a09362e5986ad17904e88079) |
| [common-config](examples/common-config.mjs) | Will builder options leak into esbuild? | [1.1.45](https://github.com/fjellgrunn/common-config/tree/e33cfbb2732fa25759c925ca03358e54e9108bfd) |

## Get a result for an agent

Read the catalog and a decision without installing anything. The description includes a reason to use the component, when to skip it, the exact dependencies and the limit of the exercise.

~~~sh
node scripts/run.mjs --list
node scripts/run.mjs --describe lib-firestore
~~~

After the build, request one observation or omit the case name for all sixteen.

~~~sh
node scripts/run.mjs --json lib-firestore
~~~

The JSON contains the observed output, runtime, package version, npm lockfile integrity, source hash and scope. Any failed assertion stops the command with a nonzero status. Keep error output local. An expected error can include a stack trace.

## What to trust

- **PostgreSQL.** Sequelize connects to PGlite over a temporary loopback port. One row tests a direct-save guard and rollback. This exercise uses one connection. For PostgreSQL with a separate server and a second database, see [Database Crossing](https://github.com/fjellgrunn/example-crossing).
- **Firestore and Cloud Storage.** The programs transform a reference and construct object paths offline. Test hosted permissions, preconditions and contention separately in an isolated project.
- **React.** A server-rendered view uses a Fjell hook. Test subscriptions and stale requests in a browser before relying on their behavior.
- **Dependencies.** This private project is a source release. Copy only what you need into an application. The selected Sequelize dependency brings in an older UUID version covered by [GHSA-w5hq-g745-h8pq](https://github.com/advisories/GHSA-w5hq-g745-h8pq). The lab does not call UUID v3, v5 or v6 with output buffers. Review your own lockfile and run `npm audit`. SQLite is optional upstream and is absent here.
- **Reproducibility.** See [the playbooks](docs/playbooks.md) to run a case in a fresh consumer, verify the matching library listing or plan a negative test. Use [the source index](https://getfjell.com/npm-sources.json) to distinguish tagged releases from repository branches.

For a first lookup, run the commands in [Fjell for Node.js](https://getfjell.com/library/html/node.html#task-1) by Timothy O'Brien, published by Discursive.
