import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { get, NotFoundError } from "@fjell/http-api";

const api = createServer((req, res) => {
  const found = req.url === "/players/0";
  res.writeHead(found ? 200 : 404, { "Content-Type": "application/json" });
  res.end(JSON.stringify(found ? { name: "Mira" } : { reason: "No player" }));
});
api.listen(0, "127.0.0.1");
try {
  await once(api, "listening");
  const addr = api.address();
  assert.ok(addr && typeof addr !== "string");
  const base = "http://127.0.0.1:" + addr.port;
  const player = await get<unknown>(base + "/players/0");
  assert.deepEqual(player, { name: "Mira" });
  await assert.rejects(get(base + "/players/1"), NotFoundError);
  console.log("Player 0 loaded. The second request returned a missing-player error.");
} finally {
  api.close();
  api.closeAllConnections();
}
