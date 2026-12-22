import { describe, expect, it } from "vitest";
import { tapSamples } from "./audio/tapSound";
import { livingRoomLayout } from "./map/roomLayout.fixture";
import { thingOutlines } from "./map/pointing";
import { partFootprints } from "./map/roomLayout";
import room from "./map/roomLayout.measured-46964.sample.json";
import { type Struck, thingTouched } from "./materials";
import type { LayoutThing, RoomLayout } from "./gmcp/Room";

const kinds: Struck[] = ["metal", "glass", "stone", "wood", "plastic", "soft", "liquid", "unknown"];

describe("what a tap meets", () => {
  it("uses the material of the part its outline belongs to", () => {
    const things = (room as unknown as RoomLayout).things.filter(thing => partFootprints(thing).some(({ part }) => part.material));
    expect(things.length).toBeGreaterThan(0);
    for (const thing of things) {
      partFootprints(thing).forEach(({ part }, outline) => {
        expect(thingOutlines(thing)[outline]).toBeDefined();
        const made = part.material as { species?: string } | undefined;
        // The others are formulas, such as Cu for copper.
        if (made?.species && /^[a-z_]+$/.test(made.species)) expect(thingTouched(thing, outline)?.words).toContain(made.species.replaceAll("_", " "));
      });
    }
  });

  it("uses what most of a plain thing is made of, and knows nothing of one without", () => {
    const table = livingRoomLayout().things[0];
    expect(thingTouched(table, 0)?.words).toBe("wood");
    expect(thingTouched({ ...table, material: undefined } as LayoutThing, 0)).toBeUndefined();
  });
});

describe("tap sounds", () => {
  const rate = 44100;
  /** The strongest of some frequencies, by correlation. */
  const strength = (samples: Float32Array, frequency: number) => {
    let sine = 0, cosine = 0;
    samples.forEach((value, i) => {
      sine += value * Math.sin((2 * Math.PI * frequency * i) / rate);
      cosine += value * Math.cos((2 * Math.PI * frequency * i) / rate);
    });
    return Math.hypot(sine, cosine);
  };
  /** Seconds until the tap stays below a tenth of its peak. */
  const length = (samples: Float32Array) => samples.findLastIndex(value => Math.abs(value) > 0.08) / rate;

  it("stays in range and dies away for every kind", () => {
    for (const kind of kinds) {
      const samples = tapSamples(kind, rate);
      expect(Math.max(...samples.map(Math.abs)), kind).toBeCloseTo(0.8, 3);
      expect(Math.abs(samples[samples.length - 1]), kind).toBeLessThan(0.01);
    }
  });

  it("rings longest on metal, and is low and dull on cloth", () => {
    const [metal, glass, wood, soft] = (["metal", "glass", "wood", "soft"] as const).map(kind => tapSamples(kind, rate));
    expect(length(metal)).toBeGreaterThan(length(glass));
    expect(length(glass)).toBeGreaterThan(length(wood));
    expect(strength(soft, 110)).toBeGreaterThan(strength(soft, 1050) * 5);
    expect(strength(metal, 1050)).toBeGreaterThan(strength(metal, 110) * 5);
  });
});
