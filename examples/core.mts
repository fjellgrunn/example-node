import assert from "node:assert/strict";
import {
  isPriKeyEqual,
  isPriKeyEqualNormalized,
  isComKeyEqual,
  extractKeyTypeArray,
} from "@fjell/core";
import type { ComKey, PriKey } from "@fjell/types";

const numeric: PriKey<"player"> = { kt: "player", pk: 0 };
const text: PriKey<"player"> = { kt: "player", pk: "0" };
assert.equal(isPriKeyEqual(numeric, text), false);
assert.equal(isPriKeyEqualNormalized(numeric, text), true);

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
assert.deepEqual(extractKeyTypeArray(registration("harbor")), [
  "registration",
  "season",
  "team",
]);
assert.equal(isComKeyEqual(registration("harbor"), registration("summit")), false);
console.log(
  "Explicit normalization matches 0 with its URL spelling. The clubs remain distinct.",
);
