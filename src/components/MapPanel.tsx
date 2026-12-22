import type React from "react";
import { useMemo, useState } from "react";
import { announce } from "@react-aria/live-announcer";
import type MudClient from "../client";
import { compareDirections, directionLabel } from "../map/directions";
import { type MapRoom, nearestUnexplored, retrace, type RouteStep } from "../map/mapGraph";
import { cancelWalk, countSteps, roomName, routeTo, startRoute, startWalk, stepWords } from "../map/walker";
import { useMapStore } from "../stores/mapStore";
import { stripMudAnsiTags } from "../stripMudAnsiTags";
import MapPicture from "./MapPicture";
import "./MapPanel.css";

/**
 * The Map tab. Text first: where you are and where each exit leads, then Go
 * to, which finds the way to any room you have visited, then the way back,
 * your landmarks, the nearest exits you have not tried and the drawn map.
 * Only rooms this character has been in are known. The inside of the room you are
 * in is the Room tab's.
 */
interface MapPanelProps {
  client: MudClient;
}

const plain = (text: string) => stripMudAnsiTags(text);
const TRAIL_CHOICES = 20;
const UNEXPLORED = 8;

/** A route on show. It holds only while the player is in the room it starts from. */
interface Route {
  from: number;
  to: number;
  steps: RouteStep[];
  /** Why it ends where it does. */
  note?: string;
  /** A room it could not reach by going back, that another known route reaches. */
  otherWayTo?: number;
}

const MapPanel: React.FC<MapPanelProps> = ({ client }) => {
  const map = useMapStore((state) => state.map);
  const currentRoomId = useMapStore((state) => state.currentRoomId);
  const walk = useMapStore((state) => state.walk);
  const [targetId, setTargetId] = useState("");
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [shownRoute, setShownRoute] = useState<Route>();
  const trail = useMapStore((state) => state.trail);
  const [back, setBack] = useState(1);
  const [naming, setNaming] = useState<{ roomId: number; name: string }>();

  const current = currentRoomId === null ? undefined : map.rooms[String(currentRoomId)];

  // Known rooms grouped by area, the current area first; a repeated name gets its room number.
  const groups = useMemo(() => {
    const rooms = Object.values(map.rooms);
    const nameCount = new Map<string, number>();
    for (const room of rooms) nameCount.set(room.name, (nameCount.get(room.name) ?? 0) + 1);
    const byArea = new Map<string, Array<{ room: MapRoom; label: string }>>();
    const wanted = search.trim().toLowerCase();
    for (const room of rooms) {
      const landmark = map.landmarks?.[String(room.id)];
      const label = ((nameCount.get(room.name) ?? 0) > 1 ? `${plain(room.name)} (${room.id})` : plain(room.name)) +
        (landmark ? `, your ${landmark}` : "");
      if (wanted && !`${label}\n${plain(room.area)}`.toLowerCase().includes(wanted)) continue;
      const entries = byArea.get(room.area) ?? [];
      entries.push({ room, label });
      byArea.set(room.area, entries);
    }
    return [...byArea.entries()]
      .map(([area, entries]) => ({ area, entries: entries.sort((a, b) => a.label.localeCompare(b.label)) }))
      .sort((a, b) =>
        a.area === current?.area ? -1 : b.area === current?.area ? 1 : a.area.localeCompare(b.area));
  }, [map, current?.area, search]);

  const say = (message: string) => {
    setStatus(message);
    announce(message, "polite");
  };
  const go = (roomId: number) => say(startWalk(client, roomId));

  /** Shows and reads a route. Nothing is sent. */
  const show = (steps: RouteStep[], extra: Pick<Route, "note" | "otherWayTo"> = {}) => {
    if (currentRoomId === null) return;
    const to = steps.at(-1)?.to ?? currentRoomId;
    setShownRoute({ from: currentRoomId, to, steps, ...extra });
    setStatus("");
    announce([
      ...(steps.length ? [`${countSteps(steps.length)} to ${roomName(to)}: ${steps.map(stepWords).join(", ")}`] : []),
      ...(extra.note ? [extra.note] : []),
    ].join(". "), "polite");
  };
  const preview = (roomId: number, note?: string) => {
    const route = routeTo(roomId);
    if (typeof route === "string") {
      setShownRoute(undefined);
      say(route);
    } else show(route, { note });
  };
  const goBack = (index: number) => {
    const { steps, blockedBefore } = retrace(map, trail, index);
    if (blockedBefore === undefined) {
      show(steps);
      return;
    }
    const stopsAt = steps.at(-1)?.to ?? trail.at(-1)!;
    const other = typeof routeTo(trail[index]) !== "string";
    show(steps, {
      note: `Going back stops at ${roomName(stopsAt)}: no known exit from there leads to ${roomName(blockedBefore)}.` +
        (other ? ` There is another known route to ${roomName(trail[index])}.` : ""),
      otherWayTo: other ? trail[index] : undefined,
    });
  };

  if (!current) {
    return (
      <section className="map-panel" aria-labelledby="map-heading">
        <h4 id="map-heading">Map</h4>
        <p>No room yet. The map fills in as you walk.</p>
      </section>
    );
  }

  const exits = Object.entries(current.exits).sort(([a], [b]) => compareDirections(a, b));
  const knownCount = Object.keys(map.rooms).length;
  const matches = groups.flatMap(({ entries }) => entries);
  // A search picks its first match, so Enter previews it.
  const chosen = matches.some(({ room }) => String(room.id) === targetId) ? targetId
    : search.trim() && matches[0] ? String(matches[0].room.id) : "";
  const route = shownRoute?.from === current.id && !walk ? shownRoute : undefined;
  const landmarks = Object.entries(map.landmarks ?? {})
    .map(([id, name]) => ({ id: Number(id), name }))
    .filter(({ id }) => map.rooms[String(id)])
    .sort((a, b) => a.name.localeCompare(b.name));
  const here = map.landmarks?.[String(current.id)];
  const named = naming ?? { roomId: current.id, name: here ?? "" };
  // The rooms behind the player, nearest first, each once.
  const behind = trail.slice(0, -1).map((id, index) => ({ id, index })).reverse()
    .filter(({ id }, i, all) => id !== current.id && map.rooms[String(id)] && all.findIndex((other) => other.id === id) === i)
    .slice(0, TRAIL_CHOICES);
  const backTo = behind.find(({ index }) => trail.length - 1 - index === back) ?? behind[0];
  const unexplored = nearestUnexplored(map, current.id, UNEXPLORED);

  return (
    <section className="map-panel" aria-labelledby="map-heading">
      <h4 id="map-heading">Map</h4>

      <section aria-labelledby="map-here-heading">
        <h5 id="map-here-heading">Here</h5>
        <p>
          {plain(current.name)}
          {current.area && `, ${plain(current.area)}`}
          {current.environment && ` (${current.environment.toLowerCase()})`}
        </p>
        {exits.length === 0 ? (
          <p>No exits known.</p>
        ) : (
          <ul className="map-exits" aria-label="Exits">
            {exits.map(([key, to]) => {
              const destination = map.rooms[String(to)];
              return (
                <li key={key}>
                  <button type="button" onClick={() => client.sendCommand(key)}>
                    {directionLabel(key)}
                  </button>{" "}
                  {destination ? `to ${plain(destination.name)}` : "not visited"}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="map-goto-heading">
        <h5 id="map-goto-heading">Go to</h5>
        <form
          className="map-goto"
          onSubmit={(event) => {
            event.preventDefault();
            if (chosen) preview(Number(chosen));
          }}
        >
          <label htmlFor="map-search">Find a room or area</label>
          <input id="map-search" type="text" autoComplete="off" value={search}
            onChange={(event) => setSearch(event.currentTarget.value)} />
          <p role="status">{search.trim() && (matches.length === 0 ? "No rooms match."
            : `${matches.length} ${matches.length === 1 ? "room matches" : "rooms match"}, ${matches[0].label} first.`)}</p>
          <label htmlFor="map-target">Visited room</label>
          <select id="map-target" value={chosen} onChange={(event) => setTargetId(event.currentTarget.value)}>
            <option value="">Choose a room ({knownCount} visited)</option>
            {groups.map(({ area, entries }) => (
              <optgroup key={area} label={plain(area) || "No area"}>
                {entries.map(({ room, label }) => (
                  <option key={room.id} value={String(room.id)}>
                    {label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <button type="submit" disabled={!chosen || walk !== null}>
            Preview route
          </button>
          <button type="button" disabled={!chosen || walk !== null} onClick={() => go(Number(chosen))}>
            Go
          </button>
          {walk && (
            <button type="button" onClick={cancelWalk}>
              Stop
            </button>
          )}
        </form>
        {walk ? (
          <p>
            {walk.guided ? "Guiding you" : "Walking"} to {roomName(walk.targetId)}, {countSteps(walk.steps.length)} left.
            {walk.guided && ` Go ${stepWords(walk.steps[0])}.`}
          </p>
        ) : (
          status && <p>{status}</p>
        )}
        {route && (
          <section aria-labelledby="map-route-heading">
            <h6 id="map-route-heading">
              {route.steps.length ? `Route to ${roomName(route.to)}, ${countSteps(route.steps.length)}` : "No known way back from here"}
            </h6>
            {route.steps.length > 0 && (
              <ol aria-label="Steps">
                {route.steps.map((step, index) => <li key={index}>{stepWords(step)}</li>)}
              </ol>
            )}
            {route.note && <p>{route.note}</p>}
            {route.steps.length > 0 && (
              <>
                <button type="button" onClick={() => say(startRoute(client, route.steps, true))}>Guide me</button>
                <button type="button" onClick={() => say(startRoute(client, route.steps))}>Walk this route</button>
              </>
            )}
            {route.otherWayTo !== undefined && (
              <button type="button" onClick={() => preview(route.otherWayTo!)}>Preview the other route</button>
            )}
            <button type="button" onClick={() => setShownRoute(undefined)}>Close route</button>
          </section>
        )}
      </section>

      {backTo && (
        <section aria-labelledby="map-back-heading">
          <h5 id="map-back-heading">Go back</h5>
          <form className="map-goto" onSubmit={(event) => { event.preventDefault(); goBack(backTo.index); }}>
            <label htmlFor="map-back">Back to</label>
            <select id="map-back" value={String(trail.length - 1 - backTo.index)}
              onChange={(event) => setBack(Number(event.currentTarget.value))}>
              {behind.map(({ id, index }) => {
                const count = trail.length - 1 - index;
                return <option key={index} value={String(count)}>{roomName(id)}, {count} {count === 1 ? "room" : "rooms"} back</option>;
              })}
            </select>
            <button type="submit" disabled={walk !== null}>Preview way back</button>
          </form>
        </section>
      )}

      <section aria-labelledby="map-landmarks-heading">
        <h5 id="map-landmarks-heading">Landmarks</h5>
        <form className="map-goto" onSubmit={(event) => {
          event.preventDefault();
          const name = named.name.trim();
          if (!name) return;
          useMapStore.getState().setLandmark(named.roomId, name);
          setNaming(undefined);
          announce(`${roomName(named.roomId)} saved as ${name}.`, "polite");
        }}>
          <label htmlFor="map-landmark">Name for {roomName(named.roomId)}</label>
          <input id="map-landmark" type="text" autoComplete="off" value={named.name}
            onChange={(event) => setNaming({ roomId: named.roomId, name: event.currentTarget.value })} />
          <button type="submit" disabled={!named.name.trim()}>Save landmark</button>
          {naming && naming.roomId !== current.id && <button type="button" onClick={() => setNaming(undefined)}>Cancel rename</button>}
        </form>
        {landmarks.length > 0 && (
          <ul className="map-exits" aria-label="Your landmarks">
            {landmarks.map(({ id, name }) => (
              <li key={id}>
                {name}: {roomName(id)}{map.rooms[String(id)].area && `, ${plain(map.rooms[String(id)].area)}`}{" "}
                <button type="button" aria-label={`Preview route to ${name}`} disabled={walk !== null} onClick={() => preview(id)}>Preview</button>
                <button type="button" aria-label={`Rename ${name}`} onClick={() => {
                  setNaming({ roomId: id, name });
                  document.getElementById("map-landmark")?.focus();
                }}>Rename</button>
                <button type="button" aria-label={`Remove ${name}`} onClick={() => {
                  useMapStore.getState().setLandmark(id, "");
                  setNaming(undefined);
                  announce(`${name} removed.`, "polite");
                  document.getElementById("map-landmark")?.focus();
                }}>Remove</button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="map-unexplored-heading">
        <h5 id="map-unexplored-heading">Nearest unexplored exits</h5>
        {unexplored.length === 0 ? <p>None you can reach by known exits.</p> : (
          <ul className="map-exits" aria-label="Nearest unexplored exits">
            {unexplored.map(({ room, steps, exits: untried }) => {
              const ways = untried.map(directionLabel).join(", ");
              return (
                <li key={room.id}>
                  {steps === 0 ? "Here" : `${roomName(room.id)}, ${countSteps(steps)}`}: {ways}{" "}
                  {steps > 0 && (
                    <button type="button" aria-label={`Preview route to ${roomName(room.id)}`} disabled={walk !== null}
                      onClick={() => preview(room.id, `${roomName(room.id)} is the last room you know. Not visited from there: ${ways}.`)}>
                      Preview
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="map-picture-heading">
        <h5 id="map-picture-heading">Picture</h5>
        <MapPicture map={map} currentRoomId={current.id} onRoomClick={go} />
      </section>
    </section>
  );
};

export default MapPanel;
