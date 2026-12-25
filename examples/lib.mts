import assert from "node:assert/strict";
import { contextManager, createOperationContext } from "@fjell/lib";

const key = { kt: "player", pk: 0 };
const one = createOperationContext();
const two = createOperationContext();

await Promise.all([
  contextManager.withContext(one, async () => {
    one.markInProgress(key);
    try {
      await Promise.resolve();
      assert.equal(contextManager.getCurrentContext(), one);
      assert.ok(one.isInProgress(key));
    } finally {
      one.markComplete(key);
    }
  }),
  contextManager.withContext(two, async () => {
    assert.equal(contextManager.getCurrentContext(), two);
    assert.ok(one.isInProgress(key));
    assert.equal(two.isInProgress(key), false);
  }),
]);
assert.equal(one.isInProgress(key), false);
assert.equal(contextManager.getCurrentContext(), undefined);
console.log("Two overlapping requests tracked player 0 independently.");
