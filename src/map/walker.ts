import { announce } from "@react-aria/live-announcer";
import { useMapStore } from "../stores/mapStore";
import { stripMudAnsiTags } from "../stripMudAnsiTags";
import { directionLabel } from "./directions";
import { findPath, type RouteStep, routeSteps } from "./mapGraph";

/**
 * Follows a known route one exit at a time: each step is sent, or spoken for
 * the player to take, only after Room.Info confirms the step before it
 * arrived where the map said, so a locked door or a changed exit stops the
 * walk instead of sending the rest of the path blind.
 */
export interface CommandSender {
  sendCommand(command: string): void;
}

export function roomName(id: number): string {
  const name = useMapStore.getState().map.rooms[String(id)]?.name;
  return name ? stripMudAnsiTags(name) : `room ${id}`;
}

export const countSteps = (count: number) => (count === 1 ? "1 step" : `${count} steps`);

/** "north to Lane" */
export const stepWords = ({ key, to }: RouteStep) => `${directionLabel(key)} to ${roomName(to)}`;

function stop(reason = ""): void {
  const guided = useMapStore.getState().walk?.guided;
  useMapStore.getState().setWalk(null);
  announce(`${guided ? "Guidance" : "Walk"} stopped${reason && `: ${reason}`}.`, "assertive");
}

function takeStep(sender: CommandSender, fromRoomId: number, steps: RouteStep[], targetId: number, guided: boolean): void {
  useMapStore.getState().setWalk({ targetId, fromRoomId, steps, ...(guided && { guided }) });
  if (!guided) sender.sendCommand(steps[0].key);
}

/** Starts a route from where the player stands and returns what happened, in words. */
export function startRoute(sender: CommandSender, steps: RouteStep[], guided = false): string {
  const { currentRoomId } = useMapStore.getState();
  const last = steps.at(-1);
  if (currentRoomId === null || !last) return "There is no route to follow.";
  takeStep(sender, currentRoomId, steps, last.to, guided);
  return guided
    ? `Guiding you to ${roomName(last.to)}, ${countSteps(steps.length)}. Go ${stepWords(steps[0])}.`
    : `Walking to ${roomName(last.to)}, ${countSteps(steps.length)}.`;
}

/** The known way to a room from here, or why there is none, in words. */
export function routeTo(targetId: number): RouteStep[] | string {
  const { map, currentRoomId } = useMapStore.getState();
  if (currentRoomId === null) return "Your current room is not known yet.";
  if (currentRoomId === targetId) return `You are already in ${roomName(targetId)}.`;
  const path = findPath(map, currentRoomId, targetId);
  return path ? routeSteps(map, currentRoomId, path) : `No known way to ${roomName(targetId)}.`;
}

/** Starts a walk to targetId and returns what happened, in words. */
export function startWalk(sender: CommandSender, targetId: number): string {
  const route = routeTo(targetId);
  return typeof route === "string" ? route : startRoute(sender, route);
}

/** Called after each Room.Info has been recorded. */
export function walkArrived(sender: CommandSender, roomId: number): void {
  const { walk, map } = useMapStore.getState();
  if (!walk) return;
  const [taken, ...rest] = walk.steps;
  const arrived = roomId === taken.to;
  if (!arrived && roomId !== walk.fromRoomId) {
    stop(`you are in ${roomName(roomId)}, not where the map expected`);
    return;
  }
  if (arrived && rest.length === 0) {
    useMapStore.getState().setWalk(null);
    announce(`Arrived at ${roomName(roomId)}.`, "polite");
    return;
  }
  // The server can send the same room again before the player leaves it; the step then still stands.
  const next = arrived ? rest[0] : taken;
  const leadsTo = map.rooms[String(roomId)]?.exits[next.key];
  if (leadsTo !== next.to) {
    stop(leadsTo === undefined
      ? `${roomName(roomId)} has no exit ${directionLabel(next.key)} now`
      : `the exit ${directionLabel(next.key)} from ${roomName(roomId)} leads somewhere else now`);
    return;
  }
  if (!arrived) return;
  takeStep(sender, roomId, rest, walk.targetId, !!walk.guided);
  if (walk.guided) announce(`Go ${stepWords(next)}. ${countSteps(rest.length)} left.`, "polite");
}

/** Called on Room.WrongDir. */
export function walkBlocked(direction: string): void {
  if (!useMapStore.getState().walk) return;
  stop(`there is no exit ${directionLabel(direction)}`);
}

export function cancelWalk(): void {
  if (!useMapStore.getState().walk) return;
  stop();
}
