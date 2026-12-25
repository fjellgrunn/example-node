import assert from "node:assert/strict";
import {
  createRegistryHub,
  createRegistry,
  DuplicateRegistryTypeError,
} from "@fjell/registry";

const hub = createRegistryHub();
const roster = createRegistry("roster");
assert.equal(hub.getRegistry("roster"), null);
hub.registerRegistry(roster);
assert.equal(hub.getRegistry("roster"), roster);
assert.throws(
  () => hub.registerRegistry(createRegistry("roster")),
  DuplicateRegistryTypeError,
);
assert.equal(hub.getRegistry("roster"), roster);
assert.equal(createRegistryHub().getRegistry("roster"), null);
console.log(
  "A second registration failed. The original registry still serves this hub.",
);
