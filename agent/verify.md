# Verify fjell-node-examples 0.2.0

## Reproduce from source

[Baseline 0.1.0 at d71c1bad37d3](https://github.com/fjellgrunn/example-node/tree/d71c1bad37d379ef32249147e934a664a9f5f891) · [Evidence file](https://github.com/fjellgrunn/example-node/blob/d71c1bad37d379ef32249147e934a664a9f5f891/tests/recipes.test.mjs)

Run source checks only from a clean, trusted checkout. An installed package may omit the test suite. The linked baseline predates this documentation package. Repeat the check on the installed version before claiming it passed there. Read the test file, fixtures, hooks and service requirements before running any commands. Installation may download dependencies and execute project build steps.

Use a clean source checkout with Node.js 22.14+ or 24. Review the scripts and lockfile first.

```sh
npm ci
npm test
```

## Test the consumer separately

The following is a proposed application exercise. The linked source check covers one part of the problem. It cannot certify the consuming application.

1. Select one case, read its question, run its local command and compare the reported version and digest to the checked recipe.
2. **Observe success.** The program exits successfully, names the intended package and observes the documented result.
3. **Break one assumption.** Use the report verifier on an altered copy of the digest. Require a mismatch. Never revise the stored observation to hide an unexpected output.
4. **Check the boundary.** The lab covers its pins. A newer dependency or different transitive graph requires a fresh application test.

Start with an assertion that fails for the intended reason. A missing tool, permission failure or skipped case cannot serve as that failure. Restore the correct implementation, repeat both checks and keep the failing fixture in the suite.

## Handoff

Give the command, package and runtime, check result and the one behavior the lab does not establish.

Record the revision, runtime, command, exit status and skipped services. Separate the observed baseline, the observed application result and what remains unverified. Stop when the version or surface differs from the one reviewed. Request an updated source reference before proceeding.

[Integration](use.md) · [Machine contract](../FJELL_AGENT.json)
