# Node.js lab in TypeScript · fjell-node-examples 0.2.0

A consumer needs to know what an installed package does at a particular version. A runnable isolated example is stronger evidence than a repository import.

## Check the fit

Skip this lab when the application already has an equivalent reproducer on the same package and runtime.

The lab covers its pins. A newer dependency or different transitive graph requires a fresh application test.

## Locate the implementation

Start at the root of the checked-out project. Match its revision to the consuming lockfile or the example's edition. The expected entry in the distributed project is `AGENTS.md`. If an older artifact has no guide, compare the version and revision with the [reference checkout](https://github.com/fjellgrunn/example-node/tree/d71c1bad37d379ef32249147e934a664a9f5f891). Use the matching guide as an external reference.

Use the project as a demonstration. Inspect its pinned dependencies before applying any example to an application.

## Start with the public surface

`scripts/run.mjs`, `recipes.json`

Read a case with --describe before running it. Use --json for its structured observation. Keep the package version, program digest and lock digest together when comparing reports.

Find the relevant definitions in [the source map](api.md). Inspect [the source example or test](https://github.com/fjellgrunn/example-node/blob/d71c1bad37d379ef32249147e934a664a9f5f891/tests/recipes.test.mjs) for concrete argument shapes. Confirm imports with the package's own exports. Avoid paths inside an implementation just because an example can reach them from its source checkout.

## Ask for a bounded change

Select one case, read its question, run its local command and compare the reported version and digest to the checked recipe.

Keep application policy separate from what a library demonstrates. The program exits successfully, names the intended package and observes the documented result. Confirm the counterexample in [the verification guide](verify.md) before enabling the change.

## Give the agent a starting point

In a project-aware coding tool such as Claude Code, point to the exact installed directory. In ChatGPT, share the contract file, public declarations or cited test, and a small synthetic input. Omit customer data and credentials. Without a runner, ask for a test and label its result as predicted.

> Read the installed fjell-node-examples manifest and FJELL_AGENT.json or the attached copies. State the revision and one reason to skip this dependency. Select one case, read its question, run its local command and compare the reported version and digest to the checked recipe. First propose a failing check. Use the report verifier on an altered copy of the digest. Require a mismatch. Never revise the stored observation to hide an unexpected output. Use only synthetic data. Ask before any external write or new service. Separate predictions from tests you actually ran. Give the command, package and runtime, check result and the one behavior the lab does not establish.

[Read the machine contract](../FJELL_AGENT.json) · [Open the workflow](SKILL.md)
