import assert from "node:assert/strict";
import { once } from "node:events";
import { createFjellApp } from "@fjell/express-router";

// Demonstrate the app factory's request ID and JSON middleware on loopback.
const app = createFjellApp({ jsonLimit: "4kb", urlencoded: false });
app.post("/players/:id", (req, res) => {
  const id = req.params.id;
  if (
    !/^(0|[1-9][0-9]*)$/.test(id) ||
    !Number.isSafeInteger(Number(id)) ||
    req.body?.id !== Number(id)
  ) {
    res.status(400).json({ error: "Conflicting player identity" });
    return;
  }
  res.json({
    id: Number(id),
    traced: typeof req.headers["x-request-id"] === "string",
  });
});
const service = app.listen(0, "127.0.0.1");
try {
  await once(service, "listening");
  const addr = service.address();
  assert.ok(addr && typeof addr !== "string");
  const send = (id: number) =>
    fetch("http://127.0.0.1:" + addr.port + "/players/0", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
  const ok = await send(0);
  assert.equal(ok.status, 200);
  assert.deepEqual(await ok.json(), { id: 0, traced: true });
  const rejected = await send(1);
  assert.equal(rejected.status, 400);
  assert.deepEqual(await rejected.json(), { error: "Conflicting player identity" });
  console.log(
    "The app parsed JSON and set a request ID. Our route rejected conflicting IDs.",
  );
} finally {
  service.close();
  service.closeAllConnections();
}
