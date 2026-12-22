import { webAudioToMongooseVector } from "../audio/mongooseCoordinates";
import type { LayoutExit, LayoutThing, LayoutVector, RoomLayout } from "../gmcp/Room";
import { useSpatialStore } from "../stores/spatialStore";
import { bodyFootprint, exitWall, floorOutline, metres, outlineDoor, partFootprints, shapeFootprint } from "./roomLayout";

/**
 * What lies which way from where the character stands. Everything is seen from above, in metres in the
 * room's own frame (x east, y north). A bearing is in degrees, clockwise: a heading from north, a turn
 * from the way the character faces, so right is positive.
 */

type Point = [number, number];
/** A closed outline, or the two ends of a doorway. */
export type Outline = Point[];

export interface Standing {
  at: Point;
  /** The way the character faces, clockwise from north. */
  heading: number;
  /** How high the character's ears are. */
  height: number;
}

/** One turn of the pointer. The pointer covers all of it, so nothing falls between two turns. */
export const POINTER_STEP = 15;

const RADIANS = Math.PI / 180;

/** A turn as -180 (not included) to 180. */
export function wrap(turn: number): number {
  const positive = ((turn % 360) + 360) % 360;
  return positive > 180 ? positive - 360 : positive;
}

const bearing = (dx: number, dy: number) => Math.atan2(dx, dy) / RADIANS;

/** Where the server last said the character is and faces, or undefined when it has not. */
export function standing(scene = useSpatialStore.getState()): Standing | undefined {
  const { listenerPosition, listenerOrientation } = scene;
  if (!listenerPosition || !listenerOrientation.forward) return undefined;
  const [x, y, height] = webAudioToMongooseVector(listenerPosition);
  const [fx, fy] = webAudioToMongooseVector(listenerOrientation.forward);
  return { at: [x, y], heading: bearing(fx, fy), height };
}

function ellipse(cx: number, cy: number, rx: number, ry: number, angle: number): Outline {
  return Array.from({ length: 24 }, (_, i): Point => {
    const t = (i / 24) * 2 * Math.PI;
    const u = rx * Math.cos(t);
    const v = ry * Math.sin(t);
    return [cx + u * Math.cos(angle) - v * Math.sin(angle), cy + u * Math.sin(angle) + v * Math.cos(angle)];
  });
}

const known = new WeakMap<LayoutThing, Outline[]>();

/** The most exact outlines the server gives for a thing: its parts, else its body, else its plain shapes. */
export function thingOutlines(thing: LayoutThing): Outline[] {
  const outlines = known.get(thing) ?? outlinesOf(thing);
  known.set(thing, outlines);
  return outlines;
}

function outlinesOf(thing: LayoutThing): Outline[] {
  const parts = partFootprints(thing);
  if (parts.length) {
    return parts.map(({ footprint: f }) => (f.type === "polygon" ? f.points : ellipse(f.cx, f.cy, f.rx, f.ry, f.angle)));
  }
  const body = bodyFootprint(thing);
  if (body && body.length > 2) return [body];
  return thing.shapes.map((shape) => {
    const f = shapeFootprint(shape);
    const { x0, x1, y0, y1 } = f.bounds;
    return f.type === "circle" ? ellipse(f.cx, f.cy, f.r, f.r, 0) : [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  });
}

/** A doorway's opening along its wall, though the server's centre is a little inside it. One that is in no wall (stairs, a hatch) is a circle as wide as it is. */
export function doorwayOutline(exit: LayoutExit, layout: RoomLayout): Outline {
  const door = outlineDoor(layout, exit);
  if (door) return [door.a, door.b];
  const [x, y] = exit.at;
  const half = exit.width / 2;
  const wall = floorOutline(layout) || isVertical(exit) ? null : exitWall(exit, layout.size);
  const [east, north] = [layout.size[0] / 2, layout.size[1] / 2];
  if (wall === "north" || wall === "south") {
    const line = wall === "north" ? north : -north;
    return [[x - half, line], [x + half, line]];
  }
  if (wall) {
    const line = wall === "east" ? east : -east;
    return [[line, y - half], [line, y + half]];
  }
  return ellipse(x, y, half, half, 0);
}

/** Whether an exit leads straight up or down, so it is not in the way of anything. */
export const isVertical = (exit: LayoutExit) => Math.abs(exit.facing?.[2] ?? 0) > 0.9;

function inside([x, y]: Point, outline: Outline): boolean {
  let within = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [xi, yi] = outline[i];
    const [xj, yj] = outline[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) within = !within;
  }
  return within;
}

const edges = (outline: Outline) => outline.map((a, i): [Point, Point] => [a, outline[(i + 1) % outline.length]]);

/** How far along a heading an edge is crossed, or undefined when it is not. */
function crossing([x, y]: Point, heading: number, [a, b]: [Point, Point]): number | undefined {
  const dx = Math.sin(heading * RADIANS);
  const dy = Math.cos(heading * RADIANS);
  const ex = b[0] - a[0];
  const ey = b[1] - a[1];
  const cross = dx * ey - dy * ex;
  if (Math.abs(cross) < 1e-12) return undefined;
  const along = ((a[0] - x) * ey - (a[1] - y) * ex) / cross;
  const part = ((a[0] - x) * dy - (a[1] - y) * dx) / cross;
  return along >= 0 && part >= -1e-9 && part <= 1 + 1e-9 ? along : undefined;
}

export interface Place {
  distance: number;
  /** From the way the character faces, -180 to 180, right positive. */
  turn: number;
  /** The point that distance and turn lead to. */
  at: Point;
  /** Which of the target's outlines the pointer met. */
  outline?: number;
}

function placeOf(from: Standing, at: Point): Place {
  const dx = at[0] - from.at[0];
  const dy = at[1] - from.at[1];
  return { distance: Math.hypot(dx, dy), turn: wrap(bearing(dx, dy) - from.heading), at };
}

/** The nearest point of a target, and the way to its middle. Undefined when the target has no place. */
export function placeFrom(from: Standing, outlines: Outline[]): Place | undefined {
  if (!outlines.length) return undefined;
  const points = outlines.flat();
  const middle: Point = [0, 1].map((axis) => {
    const values = points.map((p) => p[axis]);
    return (Math.min(...values) + Math.max(...values)) / 2;
  }) as Point;
  const towards = placeOf(from, middle);
  if (outlines.some((outline) => inside(from.at, outline))) return { ...towards, distance: 0 };
  let distance = Infinity;
  for (const [a, b] of outlines.flatMap(edges)) {
    const ex = b[0] - a[0];
    const ey = b[1] - a[1];
    const size = ex * ex + ey * ey;
    const along = size ? Math.max(0, Math.min(1, ((from.at[0] - a[0]) * ex + (from.at[1] - a[1]) * ey) / size)) : 0;
    distance = Math.min(distance, Math.hypot(a[0] + ex * along - from.at[0], a[1] + ey * along - from.at[1]));
  }
  return { ...towards, distance };
}

/** The nearest place of `outlines` within half a pointer step of `turn`, or undefined when they are not that way. */
function hit(from: Standing, turn: number, outlines: Outline[]): Place | undefined {
  // What the character stands on or in is not in the way.
  if (outlines.some((outline) => inside(from.at, outline))) return undefined;
  let best: Place | undefined;
  const consider = (place: Place) => {
    if (!best || place.distance < best.distance) best = place;
  };
  outlines.forEach((points, outline) => {
    for (let offset = -POINTER_STEP / 2; offset <= POINTER_STEP / 2; offset += 0.5) {
      const heading = from.heading + turn + offset;
      for (const edge of edges(points)) {
        const distance = crossing(from.at, heading, edge);
        if (distance === undefined) continue;
        const at: Point = [from.at[0] + distance * Math.sin(heading * RADIANS), from.at[1] + distance * Math.cos(heading * RADIANS)];
        consider({ ...placeOf(from, at), outline });
      }
    }
    // A thing too small for any of those lines still has corners.
    for (const point of points) {
      const place = placeOf(from, point);
      if (Math.abs(wrap(place.turn - turn)) <= POINTER_STEP / 2) consider({ ...place, outline });
    }
  });
  return best;
}

export interface Pointable {
  outlines?: Outline[];
  /** Overhead or underfoot: it has a place, but the pointer passes it. */
  vertical?: boolean;
}

/** A doorway's leaf or a picture may reach this far into the wall it belongs to. */
const WALL_DEPTH = 0.5;

/** The nearest target the pointer meets at `turn` from the way the character faces, on this side of the walls. */
export function pointAt<T extends Pointable>(from: Standing, turn: number, targets: readonly T[], layout: RoomLayout): { target: T; place: Place } | undefined {
  let best: { target: T; place: Place } | undefined;
  for (const target of targets) {
    if (!target.outlines?.length || target.vertical) continue;
    const place = hit(from, turn, target.outlines);
    if (!place || (best && place.distance >= best.place.distance)) continue;
    const wall = wallAt(from, place.turn, layout);
    if (!wall || place.distance <= wall.place.distance + WALL_DEPTH) best = { target, place };
  }
  return best;
}

const COMPASS = ["north", "northeast", "east", "southeast", "south", "southwest", "west", "northwest"];

/** The room's edge at `turn`, named by the way it faces out. Undefined for a character outside the outline. */
export function wallAt(from: Standing, turn: number, layout: RoomLayout): { side: string; place: Place } | undefined {
  const [w, d] = layout.size;
  const outline: Outline = floorOutline(layout) ?? [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]];
  const heading = from.heading + turn;
  let best: { distance: number; edge: [Point, Point] } | undefined;
  for (const edge of edges(outline)) {
    const distance = crossing(from.at, heading, edge);
    if (distance !== undefined && (!best || distance < best.distance)) best = { distance, edge };
  }
  if (!best) return undefined;
  const [a, b] = best.edge;
  // Of the edge's two normals, the one the pointer goes out through.
  let normal: Point = [b[1] - a[1], a[0] - b[0]];
  if (normal[0] * Math.sin(heading * RADIANS) + normal[1] * Math.cos(heading * RADIANS) < 0) normal = [-normal[0], -normal[1]];
  const side = COMPASS[((Math.round(bearing(normal[0], normal[1]) / 45) % 8) + 8) % 8];
  const at: Point = [from.at[0] + best.distance * Math.sin(heading * RADIANS), from.at[1] + best.distance * Math.cos(heading * RADIANS)];
  return { side, place: placeOf(from, at) };
}

/** A turn in words: "ahead", "30 degrees left", "right", "behind". */
export function turnWords(turn: number): string {
  const rounded = Math.round(wrap(turn) / 5) * 5;
  const size = Math.abs(rounded);
  if (size <= 5) return "ahead";
  if (size >= 175) return "behind";
  const side = rounded < 0 ? "left" : "right";
  return size === 90 ? side : `${size} degrees ${side}`;
}

/** "1.2 m, 30 degrees left", or "here" for what the character stands on or in. */
export function placeWords(place: Place): string {
  return place.distance < 0.05 ? "here" : `${metres(place.distance)}, ${turnWords(place.turn)}`;
}

/** A place as a sound's position in Client.Media's frame, level with the character's ears. */
export const soundAt = (from: Standing, { at: [x, y] }: Place): LayoutVector => [x, y, from.height];
