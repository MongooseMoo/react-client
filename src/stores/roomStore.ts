import { create } from "zustand";
import type { GMCPMessageRoomInfo, LayoutBeyond, RoomAction, RoomBeyondUpdate, RoomLayout, RoomLayoutUpdate, RoomPlayer, RoomWeatherUpdate } from "../gmcp/Room";
import { lightLooksChanged } from "../map/lightUnits";

/**
 * Single source of truth for the player's current room: its info and the
 * other players present. Previously split between `client.currentRoomInfo`
 * and `client.worldData.roomPlayers` (two places that could disagree) plus
 * per-component local state fed by events. The GMCP Room handler writes here
 * via getState(); React components subscribe with selector hooks; non-React
 * readers (tab-completion) read via getState().
 */
const sortByFullname = (players: RoomPlayer[]): RoomPlayer[] =>
  [...players].sort((a, b) => a.fullname.localeCompare(b.fullname));

/** Compare decoded wire values, including records whose JSON keys arrived in a different order. */
export function sameRoomData(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object" || Array.isArray(a) !== Array.isArray(b)) return false;
  const left = a as Record<string, unknown>;
  const right = b as Record<string, unknown>;
  const keys = Object.keys(left);
  return keys.length === Object.keys(right).length &&
    keys.every(key => Object.hasOwn(right, key) && sameRoomData(left[key], right[key]));
}

interface RoomState {
  roomInfo: GMCPMessageRoomInfo | null;
  roomPlayers: RoomPlayer[];
  /** The current spatial room's Room.Layout; null outside spatial rooms. */
  roomLayout: RoomLayout | null;
  /** The latest thing somebody in this room began to do; a fresh object each time, so doing it again is seen again. */
  roomAction: RoomAction | null;
  /** What is seen through that room's doorways (Room.Beyond); empty when nothing is. */
  roomBeyond: LayoutBeyond[];
  /** A new Room.Info means a new room — replace info, clear the player list, and keep the layout only if it is this room's. */
  setRoomInfo: (info: GMCPMessageRoomInfo) => void;
  setRoomLayout: (layout: RoomLayout) => void;
  /** Body updates change only existing identities in the matching room incarnation. */
  updateRoomLayout: (update: RoomLayoutUpdate) => void;
  /** Kept only for a person in the matching room and lifetime. */
  setRoomAction: (action: RoomAction) => void;
  /** The weather over the matching room. Its light is taken only when it looks different: new light is baked afresh. */
  setRoomWeather: (update: RoomWeatherUpdate) => void;
  /** What is seen through the matching room's doorways. The same rooms in a light that looks the same change nothing. */
  setRoomBeyond: (update: RoomBeyondUpdate) => void;
  setRoomPlayers: (players: RoomPlayer[]) => void;
  addPlayer: (player: RoomPlayer) => void;
  removePlayer: (name: string) => void;
  reset: () => void;
}

export const useRoomStore = create<RoomState>((set) => ({
  roomInfo: null,
  roomPlayers: [],
  roomLayout: null,
  roomAction: null,
  roomBeyond: [],
  setRoomInfo: (info) =>
    set((state) =>
      state.roomLayout?.num === info.num
        ? { roomInfo: info, roomPlayers: [] }
        : { roomInfo: info, roomPlayers: [], roomLayout: null, roomBeyond: [] }
    ),
  setRoomLayout: (layout) => set((state) =>
    (state.roomInfo && state.roomInfo.num !== layout.num) || sameRoomData(state.roomLayout, layout) ? state :
      state.roomLayout?.num === layout.num && state.roomLayout.room_lifetime === layout.room_lifetime ? { roomLayout: layout } : { roomLayout: layout, roomBeyond: [] }),
  updateRoomLayout: (update) => set((state) => {
    const layout = state.roomLayout;
    if (!layout || layout.num !== update.num || layout.room_lifetime !== update.room_lifetime) return state;
    const bodies = new Map(update.bodies.map((body) => [body.id, body]));
    let changed = update.deposits !== undefined;
    const things = layout.things.map((thing) => {
      const body = bodies.get(thing.id);
      if (!body || thing.lifetime !== body.lifetime) return thing;
      changed = true;
        return { ...thing, pose: body.pose, shapes: body.shapes, front: body.front, relation: body.relation, form_parts: body.form_parts, pool: body.pool, deposits: body.deposits, damage: body.damage, glow: body.glow };
    });
    return changed ? { roomLayout: { ...layout, things, ...(update.deposits !== undefined ? { deposits: update.deposits } : {}) } } : state;
  }),
  setRoomAction: (action) => set((state) => {
    const layout = state.roomLayout;
    if (!layout || layout.num !== action.num || layout.room_lifetime !== action.room_lifetime ||
      !layout.things.some((thing) => thing.id === action.id && thing.lifetime === action.lifetime)) return state;
    return { roomAction: action };
  }),
  setRoomWeather: ({ num, room_lifetime, weather, light }) => set((state) => {
    const layout = state.roomLayout;
    if (!layout || layout.num !== num || layout.room_lifetime !== room_lifetime) return state;
    const lit = lightLooksChanged(layout, { ...layout, light });
    if (!lit && sameRoomData(layout.weather, weather)) return state;
    return { roomLayout: { ...layout, weather, ...(lit ? { light } : {}) } };
  }),
  setRoomBeyond: ({ num, room_lifetime, beyond }) => set((state) => {
    if (state.roomLayout?.num !== num || state.roomLayout.room_lifetime !== room_lifetime) return state;
    const same = beyond.length === state.roomBeyond.length && beyond.every((entry, i) => {
      const was = state.roomBeyond[i];
      return !lightLooksChanged(was.layout, entry.layout) &&
        sameRoomData({ ...was, layout: { ...was.layout, light: 0 } }, { ...entry, layout: { ...entry.layout, light: 0 } });
    });
    return same ? state : { roomBeyond: beyond };
  }),
  setRoomPlayers: (players) => set({ roomPlayers: sortByFullname(players) }),
  addPlayer: (player) =>
    set((state) =>
      state.roomPlayers.some((p) => p.name === player.name)
        ? state
        : { roomPlayers: sortByFullname([...state.roomPlayers, player]) }
    ),
  removePlayer: (name) =>
    set((state) => ({
      roomPlayers: state.roomPlayers.filter((p) => p.name !== name),
    })),
  reset: () => set({ roomInfo: null, roomPlayers: [], roomLayout: null, roomAction: null, roomBeyond: [] }),
}));
