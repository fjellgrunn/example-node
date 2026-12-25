import assert from "node:assert/strict";
import {
  isPriKey,
  isComKey,
  type ComKey,
  type PriKey,
  type Item,
} from "@fjell/types";

// The player stands alone. A registration belongs to one season and team.
type Registration = Item<"registration", "season", "team"> & {
  key: ComKey<"registration", "season", "team">;
  player: PriKey<"player">;
  shirt: number;
};
const key: Registration["key"] = {
  kt: "registration",
  pk: 0,
  loc: [
    { kt: "season", lk: 2026 },
    { kt: "team", lk: "harbor" },
  ],
};
const player: Registration["player"] = { kt: "player", pk: "mira" };
assert.ok(isPriKey(player));
assert.ok(isComKey(key));
assert.equal(key.pk, 0);
assert.deepEqual(
  key.loc.map((parent) => parent.kt),
  ["season", "team"],
);
console.log("Player mira has registration 0 in Harbor’s 2026 season.");
