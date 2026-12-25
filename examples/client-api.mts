import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { createCItemApi } from "@fjell/client-api";
import { getHttpApi } from "@fjell/http-api";
import type { ComKey, Item } from "@fjell/types";

const key: ComKey<"registration", "season", "team"> = {
  kt: "registration",
  pk: 0,
  loc: [
    { kt: "season", lk: 2026 },
    { kt: "team", lk: "North/South" },
  ],
};
const paths: string[] = [];
const service = createServer((req, res) => {
  paths.push(req.url ?? "");
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ key, shirt: 7 }));
});
service.listen(0, "127.0.0.1");
try {
  await once(service, "listening");
  const addr = service.address();
  assert.ok(addr && typeof addr !== "string");
  const transport = getHttpApi({
    config: {
      url: "http://127.0.0.1:" + addr.port,
      clientName: "cup",
      requestCredentials: "omit",
    },
    populateAuthHeader: async () => {},
    uploadAsyncFile: async () => {
      throw new Error("No uploads in this example");
    },
  });
  type Row = Item<"registration", "season", "team"> & { shirt: number };
  const roster = createCItemApi<Row, "registration", "season", "team">(
    transport,
    "registration",
    ["clubs", "seasons", "players"],
    { parentTypes: ["season", "team"] },
  );
  const row = await roster.get(key);
  assert.equal(row?.shirt, 7);
  const wrong = structuredClone(key);
  wrong.loc.reverse();
  await assert.rejects(roster.get(wrong), /parent/i);
  await assert.rejects(
    transport.uploadAsync("/clubs", "fixture.csv"),
    /No uploads in this example/,
  );
  assert.deepEqual(paths, ["/clubs/North%2FSouth/seasons/2026/players/0"]);
  console.log(
    "One request preserved the slash and zero. Reversed parents never reached HTTP.",
  );
} finally {
  service.close();
  service.closeAllConnections();
}
