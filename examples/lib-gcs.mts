import assert from "node:assert/strict";
import { PathBuilder } from "@fjell/lib-gcs";
import type { ComKey } from "@fjell/types";

const objects = new PathBuilder({
  bucketName: "fixture",
  basePath: "cup",
  directoryPaths: ["registrations", "seasons", "teams"],
  useJsonExtension: true,
});
function registration(team: string): ComKey<"registration", "season", "team"> {
  return {
    kt: "registration",
    pk: 0,
    loc: [
      { kt: "season", lk: 2026 },
      { kt: "team", lk: team },
    ],
  };
}
const path = objects.buildPath(registration("harbor"));
assert.equal(path, "cup/season/2026/team/harbor/registration/0.json");
assert.notEqual(objects.buildPath(registration("summit")), path);
console.log(path);
