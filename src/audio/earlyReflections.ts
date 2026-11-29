// First-order early reflections of a positioned voice (image-source method,
// Allen & Berkley 1979). The MOO owns the room: `Client.Spatial.Scene` carries
// its `acoustics` (box, optional floor outline, speed of sound and each
// surface's amplitude reflection per octave band). This module only mirrors a
// voice across each reflecting plane and turns the image into the delay, gain,
// band gains and position Cacophony's `Playback.setReflections` takes.

import { MAX_REFLECTION_DELAY, OCTAVE_BAND_COUNT, type Position, type ReflectionImage } from 'cacophony';

import { mongooseToWebAudioVector, webAudioToMongooseVector } from './mongooseCoordinates';

/** Eight linear band gains, 125 Hz to 16 kHz. */
export type BandGains = readonly number[];

/**
 * A room's acoustics as the MOO sends them, in the MOO frame: x east, y north
 * from the room's middle (-w/2..w/2, -l/2..l/2), z up from the floor at 0.
 */
export interface RoomAcoustics {
  /** Width (x), length (y) and height (z) in metres. */
  readonly box: readonly [number, number, number];
  /** Floor outline [x, y] in metres, or empty for the box's own four walls. */
  readonly outline: ReadonlyArray<readonly [number, number]>;
  /** Speed of sound in the room's air, m/s. */
  readonly speedOfSound: number;
  /** Amplitude reflection per band for each reflecting surface; an absent surface reflects nothing (outdoors: floor only). */
  readonly reflection: {
    readonly floor: BandGains;
    readonly wall?: BandGains;
    readonly ceiling?: BandGains;
  };
}

/** Thrown for a malformed `acoustics` object, before anything uses it. */
export class RoomAcousticsError extends TypeError {
  override name = 'RoomAcousticsError';
}

function fail(message: string): never {
  throw new RoomAcousticsError(`Client.Spatial.Scene.acoustics: ${message}`);
}

function finite(value: unknown, label: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) fail(`${label} must be a finite number`);
  return value;
}

function bands(value: unknown, label: string): BandGains {
  if (!Array.isArray(value) || value.length !== OCTAVE_BAND_COUNT) {
    fail(`${label} must be ${OCTAVE_BAND_COUNT} band gains`);
  }
  return value.map((gain, i) => {
    const g = finite(gain, `${label}[${i}]`);
    if (g < 0 || g > 1) fail(`${label}[${i}] must be within 0..1`);
    return g;
  });
}

/** Check the wire object; absent acoustics (a scene without them) is undefined. */
export function decodeRoomAcoustics(raw: unknown): RoomAcoustics | undefined {
  if (raw === undefined || raw === null) return undefined;
  if (typeof raw !== 'object' || Array.isArray(raw)) fail('must be an object');
  const r = raw as Record<string, unknown>;
  const box = r.box;
  if (!Array.isArray(box) || box.length !== 3) fail('box must be [w, l, h]');
  const [w, l, h] = box.map((v, i) => finite(v, `box[${i}]`));
  if (w <= 0 || l <= 0 || h <= 0) fail('box sides must be positive');
  const outlineRaw = r.outline ?? [];
  if (!Array.isArray(outlineRaw)) fail('outline must be a list of [x, y]');
  const outline = outlineRaw.map((point, i) => {
    if (!Array.isArray(point) || point.length !== 2) fail(`outline[${i}] must be [x, y]`);
    return [finite(point[0], `outline[${i}][0]`), finite(point[1], `outline[${i}][1]`)] as const;
  });
  if (outline.length > 0 && outline.length < 3) fail('outline needs at least three points');
  const speedOfSound = finite(r.speedOfSound, 'speedOfSound');
  if (speedOfSound <= 0) fail('speedOfSound must be positive');
  const reflection = r.reflection;
  if (!reflection || typeof reflection !== 'object' || Array.isArray(reflection)) {
    fail('reflection must be an object');
  }
  const refl = reflection as Record<string, unknown>;
  return {
    box: [w, l, h],
    outline,
    speedOfSound,
    reflection: {
      floor: bands(refl.floor, 'reflection.floor'),
      ...(refl.wall === undefined ? {} : { wall: bands(refl.wall, 'reflection.wall') }),
      ...(refl.ceiling === undefined ? {} : { ceiling: bands(refl.ceiling, 'reflection.ceiling') }),
    },
  };
}

type Vec3 = readonly [number, number, number];

/**
 * A reflecting plane: a point on it, its unit normal pointing into the room,
 * its bands, and where its reflection point must land: on the segment, for an
 * outline edge; inside the floor polygon, for the floor and ceiling of an
 * outlined room.
 */
interface Plane {
  readonly point: Vec3;
  readonly normal: Vec3;
  readonly bands: BandGains;
  readonly segment?: { readonly a: readonly [number, number]; readonly b: readonly [number, number] };
  readonly within?: ReadonlyArray<readonly [number, number]>;
}

/** Whether (x, y) lies inside the polygon (even-odd ray crossing). */
function insidePolygon(x: number, y: number, polygon: ReadonlyArray<readonly [number, number]>): boolean {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

const dot = (a: Vec3, b: Vec3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const length = (a: Vec3): number => Math.hypot(a[0], a[1], a[2]);

/** The room's reflecting planes in the MOO frame. */
export function reflectingPlanes(room: RoomAcoustics): Plane[] {
  const [w, l, h] = room.box;
  const within = room.outline.length > 0 ? room.outline : undefined;
  const planes: Plane[] = [{ point: [0, 0, 0], normal: [0, 0, 1], bands: room.reflection.floor, within }];
  if (room.reflection.ceiling) {
    planes.push({ point: [0, 0, h], normal: [0, 0, -1], bands: room.reflection.ceiling, within });
  }
  const wall = room.reflection.wall;
  if (!wall) return planes;
  if (room.outline.length === 0) {
    planes.push(
      { point: [w / 2, 0, 0], normal: [-1, 0, 0], bands: wall },
      { point: [-w / 2, 0, 0], normal: [1, 0, 0], bands: wall },
      { point: [0, l / 2, 0], normal: [0, -1, 0], bands: wall },
      { point: [0, -l / 2, 0], normal: [0, 1, 0], bands: wall },
    );
    return planes;
  }
  const outline = room.outline;
  // Shoelace: positive area = counter-clockwise, whose interior is left of each edge.
  let area2 = 0;
  for (let i = 0; i < outline.length; i++) {
    const [x1, y1] = outline[i];
    const [x2, y2] = outline[(i + 1) % outline.length];
    area2 += x1 * y2 - x2 * y1;
  }
  const inward = area2 > 0 ? 1 : -1;
  for (let i = 0; i < outline.length; i++) {
    const a = outline[i];
    const b = outline[(i + 1) % outline.length];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy);
    if (len === 0) continue; // a closing point repeated, or a duplicate vertex
    planes.push({
      point: [a[0], a[1], 0],
      normal: [(inward * -dy) / len, (inward * dx) / len, 0],
      bands: wall,
      segment: { a, b },
    });
  }
  return planes;
}

/**
 * First-order images of a voice at `source` heard at `listener` (both in the
 * Web Audio frame, as the engine's positions are), one per reflecting plane
 * that both face and, for an outline edge, whose reflection point lies on that
 * edge (the visibility test for a non-convex outline).
 *
 * - delay: (image path - direct path) / c, clamped to MAX_REFLECTION_DELAY: the
 *   direct sound is not delayed in the client, so images are delayed relative to it.
 * - gain: `distanceGain(image path) / distanceGain(direct path)`. The engine's
 *   image tap sits before the voice's gain, which already carries the direct
 *   path's distance gain, so dividing it out leaves each image at the same
 *   distance law as the direct sound at its own path length.
 * - bandGains: the plane's reflection times the voice's own band gains: the
 *   image tap sits before the voice's band stage (Cacophony playback.ts
 *   setEffectChainEndpoints), so the voice's bands are not applied to images otherwise.
 */
export function reflectionImages(
  room: RoomAcoustics,
  source: Position,
  listener: Position,
  voiceBands: BandGains,
  distanceGain: (distance: number) => number,
): ReflectionImage[] {
  const s = webAudioToMongooseVector(source);
  const l = webAudioToMongooseVector(listener);
  const direct = length(sub(s, l));
  const directGain = distanceGain(direct);
  if (!(directGain > 0)) return []; // the voice itself is silent at this distance
  const images: ReflectionImage[] = [];
  for (const plane of reflectingPlanes(room)) {
    const ds = dot(sub(s, plane.point), plane.normal);
    const dl = dot(sub(l, plane.point), plane.normal);
    if (!(ds > 0 && dl > 0)) continue; // a source or listener on or behind the plane hears no reflection from it
    const image: Vec3 = [s[0] - 2 * ds * plane.normal[0], s[1] - 2 * ds * plane.normal[1], s[2] - 2 * ds * plane.normal[2]];
    // Where the listener-to-image line crosses the plane.
    const t = dl / (dl + ds);
    const rx = l[0] + t * (image[0] - l[0]);
    const ry = l[1] + t * (image[1] - l[1]);
    if (plane.within && !insidePolygon(rx, ry, plane.within)) continue; // off the floor of an outlined room
    if (plane.segment) {
      // As a fraction along the edge.
      const { a, b } = plane.segment;
      const ex = b[0] - a[0];
      const ey = b[1] - a[1];
      const u = ((rx - a[0]) * ex + (ry - a[1]) * ey) / (ex * ex + ey * ey);
      if (u < 0 || u > 1) continue;
    }
    const path = length(sub(image, l));
    // An image less than 1 ms behind the direct sound (a listener or source
    // almost touching the plane) fuses with it; rendered as its own point it
    // comes from a wrong direction (Chromium's HRTF clamps elevations below
    // -45 degrees) and combs the direct sound. Leave it to the direct.
    if (path - direct < 0.001 * room.speedOfSound) continue;
    images.push({
      position: mongooseToWebAudioVector(image)!,
      delay: Math.min(MAX_REFLECTION_DELAY, Math.max(0, (path - direct) / room.speedOfSound)),
      gain: distanceGain(path) / directGain,
      bandGains: plane.bands.map((g, i) => g * voiceBands[i]),
    });
  }
  return images;
}
