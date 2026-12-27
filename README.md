# Fjell examples for Node.js

Run 16 local programs against specific npm releases. Each program imports a public API, performs one operation and checks the result. The first example reads a record with a numeric ID of `0` and a parent ID containing a slash.

[Standalone examples](https://getfjell.com/example-node.html#standalone) · [Verification](docs/playbooks.md) · [Versions and expected output](recipes.json) · [Agent instructions](AGENTS.md)

## Run the lab

Use Node.js 22 (22.14 or later) or 24 with npm on a clean checkout. The first install needs internet access. The programs use synthetic records. They run locally with temporary files, loopback HTTP servers and an in-memory PostgreSQL engine. No service account, existing database, Docker or browser is required.

~~~sh
npm ci
npm test
npm run example -- client-api
~~~

The suite checks TypeScript in NodeNext and Bundler modes, compiles fifteen TypeScript programs and runs them alongside one JavaScript build example. Several tests intentionally cause an operation to fail. The programs check the specific error and the state that survived. A successful run of the client example ends with the following message.

> One request preserved the slash and zero. Reversed parents never reached HTTP.

[client-api.mts](examples/client-api.mts) calls `roster.get(key)`. The key lists the nearest parent first. The HTTP request puts the outermost parent first.

~~~http
GET /clubs/North%2FSouth/seasons/2026/players/0 HTTP/1.1
~~~

The test server must receive exactly one request. Reversing the key’s parents must fail in the client before a second request is sent.

<a id="pick-one-question"></a>

## Programs by package

These are the versions in [package-lock.json](package-lock.json). In particular, this lab uses `@fjell/lib-sequelize` 5.2.1. Use the [standalone Sequelize example](https://getfjell.com/example-node.html#sample-lib-sequelize) for 5.3.0.

### Identity

| Program | Operation | Package |
| --- | --- | --- |
| [types](examples/types.mts) | Define a contained key for record `0` under two parents. | [5.0.1](https://github.com/fjellgrunn/types/tree/25e5acc7066c5515742688c3fb4fd65aa0fa864d) |
| [core](examples/core.mts) | Normalize the URL form of `0` and compare full keys under different parents. | [5.0.3](https://github.com/fjellgrunn/core/tree/8f0977065c86349a5595a464b846dea3912c0a0c) |
| [validation](examples/validation.mts) | Accept numeric zero and reject a reversed parent list before storage. | [5.0.3](https://github.com/fjellgrunn/validation/tree/593e066fba6d61072e1080a85400eb8049990ac3) |
| [registry](examples/registry.mts) | Reject a second registration and retain the original service. | [5.0.3](https://github.com/fjellgrunn/registry/tree/06e57fb8e8009e82ab29d927acd7faf8337d2751) |

### Storage and cache

| Program | Operation | Package |
| --- | --- | --- |
| [lib](examples/lib.mts) | Track two concurrent requests for the same reference independently. | [5.0.4](https://github.com/fjellgrunn/lib/tree/cf468d794f49b43937f4757510bfb66f3920a7d0) |
| [cache](examples/cache.mts) | Read a miss, a hit and a miss after invalidation. | [5.1.1](https://github.com/fjellgrunn/cache/tree/4afc16193d3ec8906b8c45f602e68dfb9a02f219) |
| [lib-fs](examples/lib-fs.mts) | Reject a duplicate create and read back the original record. | [5.0.2](https://github.com/fjellgrunn/lib-fs/tree/8eaae55205ac92460edda5eefa781237f39f5477) |
| [lib-firestore](examples/lib-firestore.mts) | Keep the reference key in the document and the display name in the view. | [5.0.1](https://github.com/fjellgrunn/lib-firestore/tree/d5682915dbd83c51d81e24a223d95b38d6dca44d) |
| [lib-gcs](examples/lib-gcs.mts) | Convert a contained key to an object path. | [5.0.2](https://github.com/fjellgrunn/lib-gcs/tree/abe2a6e45702563bae306a15001a239bb91e9d29) |
| [lib-sequelize](examples/lib-sequelize.mts) | Block a direct save and verify the original row after rollback. | [5.2.1](https://github.com/fjellgrunn/lib-sequelize/tree/05af5c92d11faa4372b19375b5606770f8921737) |

### Interfaces

| Program | Operation | Package |
| --- | --- | --- |
| [http-api](examples/http-api.mts) | Distinguish a successful read from a missing record. | [5.0.2](https://github.com/fjellgrunn/http-api/tree/b8eb2ab943972833725a559d4d11585877a9ab1a) |
| [client-api](examples/client-api.mts) | Encode a slash inside one path segment and retain ID `0`. | [5.1.1](https://github.com/fjellgrunn/client-api/tree/e6d7a58e6adcdfca798a89830a6cc470ed3be672) |
| [express-router](examples/express-router.mts) | Parse JSON and reject conflicting route and body IDs in the application. | [5.0.2](https://github.com/fjellgrunn/express-router/tree/e693be0ea2e463d984edb14b282f9ff63a6a84b5) |
| [providers](examples/providers.tsx) | Escape a name in React and clear the selection on the next render. | [5.1.1](https://github.com/fjellgrunn/providers/tree/c4fe868860fc35a5ddfde55f903cc395c791250a) |

### Operations

| Program | Operation | Package |
| --- | --- | --- |
| [logging](examples/logging.mts) | Limit structured data to the operation and result. | [5.0.2](https://github.com/fjellgrunn/logging/tree/cd16a3a715e77ad4a09362e5986ad17904e88079) |
| [common-config](examples/common-config.mjs) | Build one executable JavaScript file in memory with esbuild. | [1.1.45](https://github.com/fjellgrunn/common-config/tree/e33cfbb2732fa25759c925ca03358e54e9108bfd) |

<a id="get-a-result-for-an-agent"></a>

## Check an example from the command line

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

<a id="give-your-coding-agent-one-case"></a>

### Inspect the installed guide

Check the installed contract with `node scripts/run.mjs --guide client-api`. The command verifies the package and the six guide files before printing the contract. It does not run the program. A duplicate installation or a modified guide fails the check.

Use `--json client-api` to compare the observed result with the contract. The test covers the URL recorded by the loopback server. To check how a proxy decodes it, repeat the request in a separate test environment.

<a id="what-to-trust"></a>

## Test coverage and limits

- **PostgreSQL.** Sequelize connects to PGlite over a temporary loopback port. One row tests a direct-save guard and rollback. This exercise uses one connection. For PostgreSQL with a separate server and a second database, see [Database Crossing](https://github.com/fjellgrunn/example-crossing).
- **Firestore and Cloud Storage.** The programs transform a reference and construct object paths offline. Test hosted permissions, preconditions and contention separately in an isolated project.
- **React.** A server-rendered view uses a Fjell hook. Test subscriptions and stale requests in a browser before relying on their behavior.
- **Dependencies.** This private project is a source release. Copy only what you need into an application. The selected Sequelize dependency brings in an older UUID version covered by [GHSA-w5hq-g745-h8pq](https://github.com/advisories/GHSA-w5hq-g745-h8pq). The lab does not call UUID v3, v5 or v6 with output buffers. Review your own lockfile and run `npm audit`. SQLite is optional upstream and is absent here.
- **Reproducibility.** See [the playbooks](docs/playbooks.md) to run a case in a fresh consumer, verify the matching library listing or plan a negative test. Use [the source index](https://getfjell.com/npm-sources.json) to distinguish tagged releases from repository branches.

For a first lookup, run the commands in [Fjell for Node.js](https://getfjell.com/library/html/node.html#task-1) by Timothy O'Brien, published by Discursive.
