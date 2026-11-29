import { MAX_REFLECTION_DELAY, type Position } from 'cacophony';
import { describe, expect, it } from 'vitest';

import { DEFAULT_SPATIAL_PROFILE, profileDistanceGain, type SpatialProfile } from './distanceModel';
import {
  decodeRoomAcoustics,
  type RoomAcoustics,
  RoomAcousticsError,
  reflectionImages,
} from './earlyReflections';
import { mongooseToWebAudioVector, webAudioToMongooseVector } from './mongooseCoordinates';

const C = 343;
const FLOOR = [0.9, 0.9, 0.85, 0.8, 0.75, 0.7, 0.7, 0.7];
const WALL = [0.95, 0.94, 0.93, 0.9, 0.88, 0.85, 0.85, 0.85];
const CEILING = [0.8, 0.7, 0.6, 0.5, 0.5, 0.5, 0.5, 0.5];
const UNITY = [1, 1, 1, 1, 1, 1, 1, 1];

/** The client's direct-path law for a positioned sound with no profile: 1 / max(1, d). */
const inverse = (d: number) => profileDistanceGain(d, DEFAULT_SPATIAL_PROFILE);

/** A MOO-frame point in the Web Audio frame, as MediaService holds positions. */
const wa = (moo: [number, number, number]): Position => mongooseToWebAudioVector(moo)!;

const dist = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

function room(overrides: Partial<RoomAcoustics> = {}): RoomAcoustics {
  return {
    box: [10, 8, 3],
    outline: [],
    speedOfSound: C,
    reflection: { floor: FLOOR, wall: WALL, ceiling: CEILING },
    ...overrides,
  };
}

/** Images keyed by their MOO-frame position (rounded), for order-free comparison. */
function byMooPosition(images: ReturnType<typeof reflectionImages>) {
  return new Map(
    images.map((image) => [
      webAudioToMongooseVector(image.position).map((v) => Math.round(v * 1000) / 1000).join(','),
      image,
    ]),
  );
}

describe('reflectionImages: box room', () => {
  const source: [number, number, number] = [1, 2, 1.5];
  const listener: [number, number, number] = [-1, -2, 1.5];
  const direct = dist(source, listener); // sqrt(20)

  // Allen & Berkley first-order images of the source across each plane.
  const expected: Array<[string, [number, number, number], number[]]> = [
    ['floor z=0', [1, 2, -1.5], FLOOR],
    ['ceiling z=3', [1, 2, 4.5], CEILING],
    ['wall x=+5', [9, 2, 1.5], WALL],
    ['wall x=-5', [-11, 2, 1.5], WALL],
    ['wall y=+4', [1, 6, 1.5], WALL],
    ['wall y=-4', [1, -10, 1.5], WALL],
  ];

  it('makes one image per plane, mirrored, delayed, attenuated and filtered by that plane', () => {
    const images = reflectionImages(room(), wa(source), wa(listener), UNITY, inverse);
    expect(images).toHaveLength(6);
    const found = byMooPosition(images);
    for (const [plane, image, bands] of expected) {
      const got = found.get(image.join(','));
      expect(got, plane).toBeDefined();
      const path = dist(image, listener);
      expect(got!.delay).toBeCloseTo((path - direct) / C, 12);
      // Relative to the direct sound's own distance gain, which the voice gain already applies.
      expect(got!.gain).toBeCloseTo(direct / path, 12);
      expect(got!.bandGains).toEqual(bands);
      expect(got!.position).toEqual(wa(image));
    }
  });

  it('gives worked values: floor image of a source 1.5 m up, 4.472 m away', () => {
    const images = byMooPosition(reflectionImages(room(), wa(source), wa(listener), UNITY, inverse));
    const floor = images.get('1,2,-1.5')!;
    // path sqrt(29) = 5.38516 m; direct sqrt(20) = 4.47214 m.
    expect(floor.delay).toBeCloseTo(0.00266189, 8);
    expect(floor.gain).toBeCloseTo(0.830455, 6);
  });

  it("multiplies the voice's own band gains in once", () => {
    const air = [1, 1, 0.98, 0.95, 0.9, 0.8, 0.5, 0.1];
    const images = byMooPosition(reflectionImages(room(), wa(source), wa(listener), air, inverse));
    expect(images.get('1,2,-1.5')!.bandGains).toEqual(FLOOR.map((g, i) => g * air[i]));
  });

  it('uses the sound profile law for image and direct alike', () => {
    const steep: SpatialProfile = { ...DEFAULT_SPATIAL_PROFILE, rolloff: 2 };
    const law = (d: number) => profileDistanceGain(d, steep);
    const images = byMooPosition(reflectionImages(room(), wa(source), wa(listener), UNITY, law));
    const path = Math.sqrt(29);
    expect(images.get('1,2,-1.5')!.gain).toBeCloseTo(law(path) / law(direct), 12);
  });

  it('clamps a delay past the engine maximum', () => {
    const hall = room({ box: [2000, 8, 3] });
    const images = reflectionImages(hall, wa([999, 0, 1.5]), wa([998, 0, 1.5]), UNITY, inverse);
    const far = byMooPosition(images).get('-2999,0,1.5')!;
    expect((dist([-2999, 0, 1.5], [998, 0, 1.5]) - 1) / C).toBeGreaterThan(MAX_REFLECTION_DELAY);
    expect(far.delay).toBe(MAX_REFLECTION_DELAY);
  });

  it('makes no images for a voice its own law has silenced', () => {
    const linear: SpatialProfile = { ...DEFAULT_SPATIAL_PROFILE, model: 'linear', maxDistance: 3 };
    const law = (d: number) => profileDistanceGain(d, linear);
    expect(reflectionImages(room(), wa(source), wa(listener), UNITY, law)).toEqual([]);
  });

  it('skips a plane the source is behind', () => {
    // At 1.5 m the floor and ceiling images are 2 ms late, clear of the 1 ms fusion cut.
    const images = reflectionImages(room(), wa([6, 0, 1.5]), wa([0, 0, 1.5]), UNITY, inverse);
    expect([...byMooPosition(images).keys()]).not.toContain('4,0,1.5');
    expect(images).toHaveLength(5);
  });

  it('leaves an image less than 1 ms behind the direct sound to the direct (ears 0.15 m from a wall)', () => {
    // A footstep at the listener's feet, 0.15 m from the wall x=-5: that wall's
    // image is 0.08 ms late; the ceiling and the far walls stay.
    const images = reflectionImages(room(), wa([-4.85, 0, 0.01]), wa([-4.85, 0, 1.7]), UNITY, inverse);
    expect([...byMooPosition(images).keys()]).not.toContain('-5.15,0,0.01');
    expect(images.every((image) => image.delay >= 0.001)).toBe(true);
    expect(images).toHaveLength(4);
  });
});

describe('reflectionImages: outdoors', () => {
  it('reflects from the ground only', () => {
    const outdoors = room({ reflection: { floor: FLOOR } });
    const images = reflectionImages(outdoors, wa([3, 0, 1.7]), wa([0, 0, 1.7]), UNITY, inverse);
    expect(images).toHaveLength(1);
    expect(webAudioToMongooseVector(images[0].position)).toEqual([3, 0, -1.7]);
    expect(images[0].bandGains).toEqual(FLOOR);
    const path = Math.hypot(3, 3.4);
    expect(images[0].delay).toBeCloseTo((path - 3) / C, 12);
    expect(images[0].gain).toBeCloseTo(3 / path, 12);
  });
});

describe('reflectionImages: outline', () => {
  const rectangle: Array<[number, number]> = [
    [-5, -4],
    [5, -4],
    [5, 4],
    [-5, 4],
  ];

  it.each([
    ['counter-clockwise', rectangle],
    ['clockwise', [...rectangle].reverse()],
    ['closed (first point repeated)', [...rectangle, rectangle[0]]],
  ])('a %s rectangle outline gives the box images', (_way, outline) => {
    const source = wa([1, 2, 1.5]);
    const listener = wa([-1, -2, 1.5]);
    const box = byMooPosition(reflectionImages(room(), source, listener, UNITY, inverse));
    const traced = byMooPosition(reflectionImages(room({ outline }), source, listener, UNITY, inverse));
    expect([...traced.keys()].sort()).toEqual([...box.keys()].sort());
    for (const [key, image] of box) {
      expect(traced.get(key)!.delay).toBeCloseTo(image.delay, 12);
      expect(traced.get(key)!.gain).toBeCloseTo(image.gain, 12);
    }
  });

  // An L: the bottom arm runs east to x=6, the left arm north to y=6; (2, 2) is the inner corner.
  const ell: Array<[number, number]> = [
    [0, 0],
    [6, 0],
    [6, 2],
    [2, 2],
    [2, 6],
    [0, 6],
  ];

  it('drops floor and ceiling images whose reflection point is off the L-shaped floor', () => {
    // Source at the east end of the bottom arm, listener at the north end of the
    // left arm: the straight line between them crosses the missing corner, so
    // the floor and ceiling reflection points (the midpoint, at equal heights)
    // land at (3.5, 3.5), outside the L.
    const source: [number, number, number] = [5.5, 1.5, 1];
    const listener: [number, number, number] = [1.5, 5.5, 1];
    const lRoom = room({ box: [6, 6, 3], outline: ell });
    const keys = [...byMooPosition(reflectionImages(lRoom, wa(source), wa(listener), UNITY, inverse)).keys()];
    expect(keys).not.toContain('5.5,1.5,-1'); // floor
    expect(keys).not.toContain('5.5,1.5,5'); // ceiling z=3
    // Two points in the same arm: the reflection point (3, 1) is on the floor, so both stay.
    const armKeys = [...byMooPosition(reflectionImages(lRoom, wa([5, 1, 1]), wa([1, 1, 1]), UNITY, inverse)).keys()];
    expect(armKeys).toContain('5,1,-1');
    expect(armKeys).toContain('5,1,5');
    // The same pair in a box room of the same size keeps both.
    const boxKeys = [...byMooPosition(reflectionImages(room({ box: [6, 6, 3] }), wa([2.5, -1.5, 1]), wa([-1.5, 2.5, 1]), UNITY, inverse)).keys()];
    expect(boxKeys).toContain('2.5,-1.5,-1');
    expect(boxKeys).toContain('2.5,-1.5,5');
  });

  it('keeps only edges whose reflection point lies on the edge, facing both ends (concave L)', () => {
    const source: [number, number, number] = [5, 1.8, 1];
    const listener: [number, number, number] = [1, 5, 1];
    const images = reflectionImages(room({ box: [6, 6, 3], outline: ell }), wa(source), wa(listener), UNITY, inverse);
    const keys = [...byMooPosition(images).keys()].sort();
    expect(keys).toEqual(
      [
        // No floor or ceiling: their reflection point (3, 3.4) is off the L.
        '5,-1.8,1', // y=0 edge: crosses it at x=3.94
        '5,10.2,1', // y=6 edge (0..2): crosses at x=1.77
        '-5,1.8,1', // x=0 edge (0..6): crosses at y=4.47
      ].sort(),
    );
    // Rejected: x=6 edge (y 0..2): the line to the image (7, 1.8) crosses x=6 at y=2.33, past the edge.
    expect(keys).not.toContain('7,1.8,1');
    // Rejected: the inner edges y=2 and x=2, which the listener (resp. source) is behind.
    expect(keys).not.toContain('5,2.2,1');
    expect(keys).not.toContain('-1,1.8,1');
  });
});

describe('decodeRoomAcoustics', () => {
  const wire = {
    box: [10, 8, 3],
    outline: [],
    speedOfSound: 343.2,
    reflection: { floor: FLOOR, wall: WALL, ceiling: CEILING },
  };

  it('accepts the MOO wire object, and an outdoor floor-only one', () => {
    expect(decodeRoomAcoustics(wire)).toEqual(wire);
    const outdoor = { ...wire, reflection: { floor: FLOOR } };
    expect(decodeRoomAcoustics(outdoor)).toEqual(outdoor);
  });

  it('is undefined for a Scene without acoustics', () => {
    expect(decodeRoomAcoustics(undefined)).toBeUndefined();
  });

  it.each([
    ['a two-number box', { ...wire, box: [10, 8] }],
    ['a zero side', { ...wire, box: [10, 0, 3] }],
    ['a two-point outline', { ...wire, outline: [[0, 0], [1, 1]] }],
    ['an outline point of three numbers', { ...wire, outline: [[0, 0, 0], [1, 0], [0, 1]] }],
    ['no speed of sound', { ...wire, speedOfSound: undefined }],
    ['no floor', { ...wire, reflection: { wall: WALL } }],
    ['seven wall bands', { ...wire, reflection: { floor: FLOOR, wall: WALL.slice(1) } }],
    ['a reflection above 1', { ...wire, reflection: { floor: [1.2, ...FLOOR.slice(1)] } }],
  ])('rejects %s', (_what, raw) => {
    expect(() => decodeRoomAcoustics(raw)).toThrow(RoomAcousticsError);
  });
});
