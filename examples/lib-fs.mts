import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { createContainedFilesystemLibrary2 } from "@fjell/lib-fs";
import type { Item, ComKey } from "@fjell/types";

type Registration = Item<"registration", "season", "team"> & { shirt: number };
const key: ComKey<"registration", "season", "team"> = {
  kt: "registration",
  pk: 0,
  loc: [
    { kt: "season", lk: 2026 },
    { kt: "team", lk: "harbor" },
  ],
};
const root = await mkdtemp(join(tmpdir(), "cup-fjell-"));
try {
  const { operations } = createContainedFilesystemLibrary2<
    Registration,
    "registration",
    "season",
    "team"
  >("registration", ["season", "team"], ["registrations", "seasons", "teams"], {
    globalDirectory: root,
    autoCreateDirectories: true,
  });
  await operations.create({ shirt: 7 }, { key });
  await assert.rejects(
    operations.create({ shirt: 99 }, { key }),
    (e: unknown) =>
      e instanceof Error &&
      e.cause instanceof Error &&
      "code" in e.cause &&
      e.cause.code === "EEXIST",
  );
  const result = await operations.get(key);
  assert.equal(result?.shirt, 7);
  assert.deepEqual(result?.key, key);
  console.log("The second create failed. Registration 0 still wears shirt 7.");
} finally {
  await rm(root, { recursive: true });
}
