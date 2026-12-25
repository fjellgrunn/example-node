import assert from "node:assert/strict";
import { maskLogEntry, defaultMaskingConfig } from "@fjell/logging";

const incoming = {
  operation: "read",
  status: 404,
  body: "private fixture",
  contact: "mira@example.org",
};
// Choose the fields first. The masker is an extra check on the allowed message.
const safe = maskLogEntry(
  {
    level: "info",
    timestamp: "2026-04-19T15:00:00Z",
    message: "Roster request from " + incoming.contact,
    data: { operation: incoming.operation, status: incoming.status },
  },
  { ...defaultMaskingConfig, enabled: true },
);
assert.equal(safe.message, "Roster request from ****");
assert.doesNotMatch(JSON.stringify(safe), /mira@example\.org|private fixture/);
assert.deepEqual(safe.data, { operation: "read", status: 404 });
assert.equal(incoming.contact, "mira@example.org");
console.log("Only the operation and result remain in the structured data.");
