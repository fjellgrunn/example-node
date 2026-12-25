import assert from "node:assert/strict";
import { createContext } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AItem } from "@fjell/providers";
import type { Item } from "@fjell/types";

type Player = Item<"player"> & { name: string };
type View = { item: Player | null };
const Roster = createContext<View | undefined>(undefined);
function Card() {
  const view = AItem.useAItem(Roster, "Roster");
  return <strong>{view.item?.name ?? "No selection"}</strong>;
}
const at = new Date("2026-04-19T15:00:00Z");
const player: Player = {
  key: { kt: "player", pk: 0 },
  name: "Mira & Lee",
  events: { created: { at }, updated: { at }, deleted: { at: null } },
};
function render(item: Player | null) {
  return renderToStaticMarkup(
    <Roster.Provider value={{ item }}>
      <Card />
    </Roster.Provider>,
  );
}
assert.equal(render(player), "<strong>Mira &amp; Lee</strong>");
assert.equal(render(null), "<strong>No selection</strong>");
assert.throws(() => renderToStaticMarkup(<Card />), /Roster/);
console.log("The React view escaped the name and cleared it for the next request.");
