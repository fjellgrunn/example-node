import assert from "node:assert/strict";
import { validateComKey } from "@fjell/validation";
import { createCoordinate } from "@fjell/core";
import type { ComKey } from "@fjell/types";

const coordinate = createCoordinate<"registration", "season", "team">([
  "registration",
  "season",
  "team",
]);
const key: ComKey<"registration", "season", "team"> = {
  kt: "registration",
  pk: 0,
  loc: [
    { kt: "season", lk: 2026 },
    { kt: "team", lk: "harbor" },
  ],
};
validateComKey(key, coordinate, "read");

// A wire payload may arrive in URL order. Check it before a lookup.
const incoming = structuredClone(key);
incoming.loc.reverse();
assert.throws(() => validateComKey(incoming, coordinate, "read"), /order|expected/i);
assert.equal(key.loc[0].kt, "season");
console.log("Zero passed. A reversed parent chain failed before storage.");
