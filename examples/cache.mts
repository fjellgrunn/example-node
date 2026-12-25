import assert from "node:assert/strict";
import { EnhancedMemoryCacheMap } from "@fjell/cache";
import type { Item } from "@fjell/types";

type Player = Item<"player"> & { name: string };
const key = { kt: "player", pk: 0 } as const;
const at = new Date("2026-04-19T15:00:00Z");
const player: Player = {
  key,
  name: "Mira",
  events: { created: { at }, updated: { at }, deleted: { at: null } },
};
const cache = new EnhancedMemoryCacheMap<Player, "player">(["player"]);
try {
  assert.equal(await cache.get(key), null);
  await cache.set(key, player);
  assert.equal((await cache.get(key))?.name, "Mira");
  await cache.delete(key);
  assert.equal(await cache.get(key), null);
} finally {
  await cache.clear();
}
console.log("The roster cache missed, hit and missed again after invalidation.");
