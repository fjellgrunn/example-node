import assert from "node:assert/strict";
import { createCoordinate, stripReferenceItems } from "@fjell/lib-firestore";

const address = createCoordinate(["registration", "season", "team"], ["cup"]);
assert.deepEqual(address.scopes, ["firestore", "cup"]);
const player = { key: { kt: "player", pk: 0 }, name: "Mira" };
const projected = { shirt: 7, refs: { player } };
const forStorage = stripReferenceItems<"registration", "season", "team">(projected);
assert.deepEqual(forStorage, {
  shirt: 7,
  refs: { player: { key: { kt: "player", pk: 0 } } },
});
assert.equal(projected.refs.player.name, "Mira");
console.log("The stored reference keeps player 0. The view keeps Mira’s name.");
