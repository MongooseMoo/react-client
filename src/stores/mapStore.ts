import { create } from "zustand";
import { clearFailure, tellFailure } from "../failures";
import { loadStoredValue, saveStoredValue, type LocalStorageSchema } from "../persistence";
import { emptyMap, recordRoom, type MapData, type RoomInfoInput, type RouteStep } from "../map/mapGraph";

/**
 * The automap: rooms this character has visited, where they stand now, and a
 * walk in progress. Room.Info feeds it; the Map tab reads it. Each character
 * keeps its own map in localStorage, so a map is never shown to anyone who
 * has not walked it.
 */
export interface MapWalk {
  targetId: number;
  /** Where the next step starts. */
  fromRoomId: number;
  /** The steps left; the first is the one being taken. */
  steps: RouteStep[];
  /** The player takes the steps: say each one instead of sending it. */
  guided?: boolean;
}

interface MapState {
  /** Whose map this is ("" until Char.Name says). */
  owner: string;
  map: MapData;
  currentRoomId: number | null;
  walk: MapWalk | null;
  /** The way back: rooms visited, oldest first, ending with the current one. Going back shortens it. */
  trail: number[];
  setOwner: (owner: string) => void;
  recordVisit: (info: RoomInfoInput) => void;
  setWalk: (walk: MapWalk | null) => void;
  /** Names a room on this character's map; an empty name takes the landmark away. */
  setLandmark: (roomId: number, name: string) => void;
  reset: () => void;
}

const MAX_TRAIL = 200;
const STORAGE_PREFIX = "mongoose.map.";

function isMapData(value: unknown): value is MapData {
  return typeof value === "object" && value !== null &&
    typeof (value as Partial<MapData>).rooms === "object" && (value as Partial<MapData>).rooms !== null;
}

function schemaFor(owner: string): LocalStorageSchema<MapData> {
  return {
    key: STORAGE_PREFIX + owner.toLowerCase(),
    version: 1,
    migrate: (data, storedVersion) => (storedVersion === 1 && isMapData(data) ? data : undefined),
  };
}

const NOT_SAVED = "Your map could not be saved in this browser. New rooms and landmarks last only until this page closes.";

function save(owner: string, map: MapData): void {
  if (!owner) return;
  if (saveStoredValue(schemaFor(owner), map) === "saved") clearFailure(NOT_SAVED);
  else tellFailure(NOT_SAVED);
}

export const useMapStore = create<MapState>((set, get) => ({
  owner: "",
  map: emptyMap(),
  currentRoomId: null,
  walk: null,
  trail: [],
  setOwner: (owner) => {
    const state = get();
    if (owner === state.owner) return;
    let map = owner ? loadStoredValue(schemaFor(owner), emptyMap()) : emptyMap();
    // Rooms seen before the character was known (Room.Info can come before Char.Name) belong to it.
    if (!state.owner) {
      for (const room of Object.values(state.map.rooms)) {
        map = recordRoom(map, { num: room.id, ...room });
      }
      save(owner, map);
    }
    // The trail before the character was known is theirs too; another character's is not.
    set({ owner, map, walk: null, trail: state.owner ? state.trail.slice(-1) : state.trail });
  },
  recordVisit: (info) => {
    const state = get();
    const map = recordRoom(state.map, info);
    if (map !== state.map) save(state.owner, map);
    const { trail } = state;
    if (trail.at(-1) === info.num) set({ map, currentRoomId: info.num });
    else set({ map, currentRoomId: info.num, trail: trail.at(-2) === info.num ? trail.slice(0, -1) : [...trail, info.num].slice(-MAX_TRAIL) });
  },
  setWalk: (walk) => set({ walk }),
  setLandmark: (roomId, name) => {
    const { owner, map: before } = get();
    const { [String(roomId)]: _, ...landmarks } = before.landmarks ?? {};
    if (name.trim()) landmarks[String(roomId)] = name.trim();
    const map = { ...before, landmarks };
    save(owner, map);
    set({ map });
  },
  reset: () => set({ currentRoomId: null, walk: null }),
}));
