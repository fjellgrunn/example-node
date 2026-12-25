# Using fjell-node-examples 0.2.0 with an agent

A consumer needs to know what an installed package does at a particular version. A runnable isolated example is stronger evidence than a repository import.

**Read first.** Open [FJELL_AGENT.json](FJELL_AGENT.json) beside this file. Check `distribution` against the application before selecting `scripts/run.mjs`, `recipes.json`. Use the project as a demonstration. Inspect its pinned dependencies before applying any example to an application.

Read a case with --describe before running it. Use --json for its structured observation. Keep the package version, program digest and lock digest together when comparing reports.

**Skip it when appropriate.** Skip this lab when the application already has an equivalent reproducer on the same package and runtime.

**First test.** Use the report verifier on an altered copy of the digest. Require a mismatch. Never revise the stored observation to hide an unexpected output.

Choose the [API references](agent/api.md), [integration guide](agent/use.md), [verification steps](agent/verify.md) or [task instructions](agent/SKILL.md). Use the source instructions only in a matching checkout. This guidance grants no access or permission to change a service.

---

## Working in the source repository

The following project notes apply to the source checkout. Some commands and links refer to tests or tools omitted from installed packages. Check the cited revision before comparing results.

# Choosing a Fjell Node.js boundary

Start with the smallest failure you can explain. A player may change teams. A registration belongs to one team and season. A lookup by shirt number alone can return a plausible answer for the wrong club.

1. Check [recipes.json](recipes.json) or use `node scripts/run.mjs --list` and `node scripts/run.mjs --describe client-api`. These commands need only Node. Read `why`, `skip`, `boundary` and `followUp` before proposing a dependency.
2. Choose **use**, **skip**, **clarify** or **unsupported**. If the application already enforces the invariant, keep the existing code. Ask for the authoritative writer or missing permission rule when either changes the decision.
3. Compare the exact package, version and tag with the application lockfile. Use [the source index](https://getfjell.com/npm-sources.json) for the published set. Resolve other installed versions independently. Do not use a default branch as a release identifier.
4. Work in a clean, disposable checkout on Node 22.14+ or 24. Review the lockfile, run `npm ci` then `npm test`. Use `node scripts/run.mjs --json client-api` after building for a single observation. Inspect `results` and the process exit status. No application data or service credentials are required.
5. Report the selected boundary, package, version, one passing example, one refused action and one property still unproven. Link the specific program. An in-memory check cannot establish deployed access control.

## Maintain the lab

- Keep examples standalone. Use synthetic data, temporary files, in-memory storage and loopback listeners on assigned ports. Close resources even when an assertion fails. Never direct the exercise at an application service.
- Keep the 15 runtime examples and the development helper distinct. The entire dependency set belongs to this lab. Propose only the packages used by the selected case to an application.
- Update the scenario, actual source, assertions and `recipes.json` together. Verify the SHA-256 of the exact UTF-8 source. Run the two compiler checks and both Node versions. Keep expected errors narrow and the owner check explicit.
- Use [the playbooks](docs/playbooks.md) to compare the Markdown in sibling checkouts. Never run code read from another checkout as part of a comparison. This private npm project is distributed as GitHub source.
