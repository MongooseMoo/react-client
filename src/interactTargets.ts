import type { LayoutThing } from "./gmcp/Room";
import { type ItemAction, itemActions, playerActions } from "./itemActions";
import { layoutOfRoom, roomContents } from "./map/roomContents";
import { roomControls } from "./map/roomControls";
import { describeDoorway, personLabel, thingKind } from "./map/roomLayout";
import { directionLabel } from "./map/directions";
import { doorwayOutline, isVertical, type Pointable, thingOutlines } from "./map/pointing";
import { useItemsStore } from "./stores/itemsStore";
import { useRoomStore } from "./stores/roomStore";
import { useSpatialStore } from "./stores/spatialStore";
import { stripMudAnsiTags } from "./stripMudAnsiTags";

export const groups = ["Possessions", "People", "Room objects", "Exits"] as const;

export interface Target {
  key: string;
  name: string;
  detail: string;
  actions: Pick<ItemAction, "description" | "command" | "caret">[];
  children?: Target[];
  opened?: boolean;
}

/** Its name, and whether it is open. */
export function targetText({ name, opened }: Target): string {
  return name + (opened === undefined ? "" : opened ? ", open" : ", closed");
}

export interface Root extends Target, Pointable {
  group: typeof groups[number];
  id: string | null;
  menu: string;
  earcon?: unknown;
  /** What the room's layout has for it. */
  thing?: LayoutThing;
}

function children(thing: LayoutThing): Target[] {
  const { parts, fittings } = roomControls(thing);
  return [
    ...parts.map(({ key, name, command }) => ({
      key, name, detail: `Part of ${thing.name}`, actions: [{ description: `Inspect ${name}`, command }],
    })),
    ...fittings.map(({ key, name, label, command, opened, contents }) => ({
      key, name, opened, detail: opened ? `${contents.length} visible ${contents.length === 1 ? "item" : "items"}` : "",
      actions: command ? [{ description: label, command }] : [],
      children: contents.map(item => ({
        key: item.lifetime, name: item.name, detail: `In ${name}`,
        actions: item.command ? [{ description: `Get ${item.name}`, command: item.command }] : [],
      })),
    })),
  ];
}

/** Preserve the server's Tab order. Group jumps use the Room tab's classification. */
export function interactTargets(): Root[] {
  const { inv = [], room = [] } = useItemsStore.getState().itemsByLocation;
  const { roomInfo, roomPlayers, roomLayout } = useRoomStore.getState();
  const layout = layoutOfRoom(roomLayout, roomInfo);
  const { things, people } = roomContents(room, roomPlayers, layout, useSpatialStore.getState().listenerEntityId);
  const entries = new Map([...things, ...people].map(entry => [entry.id, entry]));
  const targets: Root[] = [];
  for (const item of inv) {
    if (item.verbs?.length === 0) continue;
    targets.push({
      id: item.id, key: item.id, group: "Possessions", name: stripMudAnsiTags(item.name) || item.name,
      earcon: item.earcon, menu: `interact ${item.id}`, detail: "Carried", actions: itemActions(item),
    });
  }
  const ids = new Set([...room.map(item => item.id), ...entries.keys()]);
  for (const id of ids) {
    const entry = entries.get(id);
    if (!entry) continue;
    const { name, person, thing, item, player, where } = entry;
    if (!person && !thing && item?.verbs?.length === 0) continue;
    const kind = thing && (person ? personLabel(thing) : thingKind(thing));
    targets.push({
      id, key: id, name, group: person ? "People" : "Room objects",
      detail: [kind, where].filter(Boolean).join(", "), earcon: item?.earcon,
      menu: `interact ${id}`, children: thing && children(thing), thing,
      get outlines() { return thing && thingOutlines(thing); },
      actions: player ? Object.values(playerActions(player)) : item ? itemActions(item) : [],
    });
  }
  for (const [direction, destination] of Object.entries(roomInfo?.exits ?? {})) {
    const door = layout?.exits.find(exit => exit.name === direction);
    const facing = roomInfo?.directions?.[direction];
    const label = directionLabel(direction);
    targets.push({
      id: null, key: JSON.stringify([roomInfo?.num, direction, destination]), name: `${direction} exit`,
      group: "Exits", menu: `interact ${direction}`, earcon: roomInfo?.earcons?.[direction],
      detail: [facing || label, door && layout && describeDoorway(door, layout.size)].filter(Boolean).join(", "),
      actions: [{ description: `Go ${label}`, command: direction }],
      get outlines() { return door && layout ? [doorwayOutline(door, layout)] : undefined; },
      vertical: door && isVertical(door),
    });
  }
  return targets;
}
