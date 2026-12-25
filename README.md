[![Fjell Node.js Lab. A stopwatch beside a running track on the fjord.](docs/cover.jpg)](https://getfjell.com/v5-preview.html#release-sources)

# Fjell Node.js Lab

Can a slash in a club name send a read to the wrong route? Will a repeated create overwrite the first shirt number? Does a player’s name belong in a stored reference?

Run **sixteen small programs** against the published Fjell packages. Each one takes a question about a team roster and makes the answer observable. The examples share a vocabulary and work independently. Use one to evaluate a library before adding it to an application.

[For agents](AGENTS.md) · [Playbooks](docs/playbooks.md) · [Machine-readable examples](recipes.json) · [Fjell books](https://getfjell.com/books.html) · [All languages](https://getfjell.com/languages.html)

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
| [types](examples/types.mts) | Which record owns number zero? | [5.0.0](https://github.com/fjellgrunn/types/tree/33d0bcf046746e91f8fee864c3bb07fd0815b86b) |
| [core](examples/core.mts) | Does the number 0 mean the same thing as the text 0? | [5.0.2](https://github.com/fjellgrunn/core/tree/67edb37604714f4361a25a2c462486b11b4b060d) |
| [validation](examples/validation.mts) | What if the parents arrive in URL order? | [5.0.2](https://github.com/fjellgrunn/validation/tree/a6d3e15d36719fb4db6f99672be3842fd85e641e) |
| [registry](examples/registry.mts) | Can a second reader silently take over? | [5.0.2](https://github.com/fjellgrunn/registry/tree/fac09df7c3d6397c2e3c8b497de1e243bb613523) |

### State

| Program | What you can check | Package |
| --- | --- | --- |
| [lib](examples/lib.mts) | What if two requests expand player zero together? | [5.0.3](https://github.com/fjellgrunn/lib/tree/cb6a7859b0146862c32c0b1639798c24035e8fd5) |
| [cache](examples/cache.mts) | Can an invalidated roster still return a hit? | [5.1.0](https://github.com/fjellgrunn/cache/tree/1e9b2652290a25e017183e8edb5958e5bdf6c78b) |
| [lib-fs](examples/lib-fs.mts) | Will a repeated create overwrite shirt 7? | [5.0.1](https://github.com/fjellgrunn/lib-fs/tree/0a0c2c0aad95726b12854fa537a1c7c0599caab7) |
| [lib-firestore](examples/lib-firestore.mts) | Which part of a populated reference belongs in a document? | [5.0.0](https://github.com/fjellgrunn/lib-firestore/tree/77f279f8e574a36af02852fab3192cb6e4354905) |
| [lib-gcs](examples/lib-gcs.mts) | Where does a contained key land in object storage? | [5.0.1](https://github.com/fjellgrunn/lib-gcs/tree/944dec82cc850611e876c815b45b6436fc70b356) |
| [lib-sequelize](examples/lib-sequelize.mts) | Can a direct save slip past a hook boundary? | [5.2.0](https://github.com/fjellgrunn/lib-sequelize/tree/9bde258dbc81aaef18c6a15874601fbca62bc97c) |

### Interfaces

| Program | What you can check | Package |
| --- | --- | --- |
| [http-api](examples/http-api.mts) | Can the caller tell a missing player from a successful response? | [5.0.1](https://github.com/fjellgrunn/http-api/tree/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8) |
| [client-api](examples/client-api.mts) | Can an alias or slash change the owner in a URL? | [5.1.0](https://github.com/fjellgrunn/client-api/tree/909c7fca8fa71bfd693d19b18484853b4b462881) |
| [express-router](examples/express-router.mts) | Who checks that the route and body agree? | [5.0.1](https://github.com/fjellgrunn/express-router/tree/caba3c3fc2914266295ca199439c6c131a16ccda) |
| [providers](examples/providers.tsx) | What does a roster card show after the selection clears? | [5.1.0](https://github.com/fjellgrunn/providers/tree/4364524e49dcb3ac184cce6eec482bdc995c62c1) |

### Operations

| Program | What you can check | Package |
| --- | --- | --- |
| [logging](examples/logging.mts) | Which fields should reach the log? | [5.0.1](https://github.com/fjellgrunn/logging/tree/97110ba327ed47ae19e32289ef3b6859bc80b359) |
| [common-config](examples/common-config.mjs) | Will builder options leak into esbuild? | [1.1.44](https://github.com/fjellgrunn/common-config/tree/d8e34f8afc0e9742d25d619980f5ed47a62af6f0) |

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
