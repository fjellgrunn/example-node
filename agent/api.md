# Source map · fjell-node-examples 0.2.0

Inspect the scripts in package.json and the cited application files. This is an application checkout.

## Start here

- [`scripts/run.mjs`](https://github.com/fjellgrunn/example-node/blob/d71c1bad37d379ef32249147e934a664a9f5f891/scripts/run.mjs) · file
- [`recipes.json`](https://github.com/fjellgrunn/example-node/blob/d71c1bad37d379ef32249147e934a664a9f5f891/recipes.json) · file

Read a case with --describe before running it. Use --json for its structured observation. Keep the package version, program digest and lock digest together when comparing reports.

Use these anchors to inspect the declarations and the relevant examples in a single revision. A file path is a reference for reading source. It does not grant a supported deep import. Confirm argument and return types before editing the caller.

## Read a check before implementing

- [`Every published package and checked source appears exactly once`](https://github.com/fjellgrunn/example-node/blob/d71c1bad37d379ef32249147e934a664a9f5f891/tests/recipes.test.mjs#L22)
- [`Discovery returns the exact cases and explains the limit without execution`](https://github.com/fjellgrunn/example-node/blob/d71c1bad37d379ef32249147e934a664a9f5f891/tests/recipes.test.mjs#L77)
- [`No guessed or ambiguous command starts a case`](https://github.com/fjellgrunn/example-node/blob/d71c1bad37d379ef32249147e934a664a9f5f891/tests/recipes.test.mjs#L86)
- [`A machine result identifies the package actually tested and the limitation`](https://github.com/fjellgrunn/example-node/blob/d71c1bad37d379ef32249147e934a664a9f5f891/tests/recipes.test.mjs#L100)

The [reference file](https://github.com/fjellgrunn/example-node/blob/d71c1bad37d379ef32249147e934a664a9f5f891/tests/recipes.test.mjs) comes from `d71c1bad37d379ef32249147e934a664a9f5f891`. Its SHA-256 is `dc585606b1bc1a6611cfc242f8b6c9516d42ae8068bd483dc11dd7d664f6639e`. Compare the complete file at that commit with the recorded bytes if there is a version discrepancy.

## Catch the wrong result

Use the report verifier on an altered copy of the digest. Require a mismatch. Never revise the stored observation to hide an unexpected output.

[Run the source checks](verify.md) · [Plan an integration](use.md)
