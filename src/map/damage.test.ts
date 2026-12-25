import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { type LayoutDamage, type LayoutMaterial, type LayoutThing, type RoomLayout, thingDamage } from "../gmcp/Room";
import battered from "./battered.fixture.json";
import { breakage, meshDamage, partTaken } from "./damage";
import { type Layered, layMatter } from "./matter";

// As the MOO sent them on 2026-12-25: a crumpled hatchback (#42951) and a rack hit on its top (#16521), two parts of each.
const hatchback = battered.hatchback as unknown as LayoutThing;
const rack = battered.rack as unknown as LayoutThing;
const damage = thingDamage(hatchback) as LayoutDamage;

const part = (role: string | undefined, size: [number, number, number]) => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial());
  mesh.scale.set(...size);
  mesh.userData.role = role;
  return mesh;
};

describe("damage", () => {
  it("reads what was sent, and nothing from what cannot be read", () => {
    expect(damage.state).toBe("hurt");
    expect(damage.parts.cabin).toBeCloseTo(0.3675, 4);
    expect(thingDamage({ ...hatchback, damage: undefined })).toBeUndefined();
    expect(thingDamage({ ...hatchback, damage: { fraction: "a lot" } })).toBeUndefined();
    expect(thingDamage({ ...hatchback, damage: { fraction: 0.5, parts: { roof: 0.2, door: "off" } } })).toEqual({ state: "", fraction: 0.5, burnt: 0, parts: { roof: 0.2 } });
  });

  it("dents the plastic body and cracks the glass cabin, each by its own share and size", () => {
    expect(meshDamage(part("body", [4, 1.7, 0.5]), hatchback, damage)).toMatchObject({ by: "dents", clear: false, size: 0.5 });
    expect(meshDamage(part("cabin", [0.2, 0.1, 0.01]), hatchback, damage)).toMatchObject({ by: "cracks", clear: true, size: 0.1 * 0.35 });
    expect(breakage({ species: "cotton", fraction: 1, ductility: 0.07, surface: { kind: "woven", feature_m: 0.001, relief_m: 0.0001, roughness: 0.9, roughness_spread: 0.05, colour_spread: 0.05 } } as LayoutMaterial)).toBe("tears");
    expect(breakage(undefined)).toBe("dents");
  });

  it("leaves an unhurt part alone, but for the heat the whole took", () => {
    const hit = thingDamage(rack) as LayoutDamage;
    expect(partTaken(hit, "top")).toBe(1);
    expect(partTaken(hit, "top/hinge")).toBe(1);
    expect(partTaken(hit, "base")).toBe(0);
    expect(meshDamage(part("base", [2, 0.6, 0.06]), rack, { ...hit, burnt: 0 })).toBeUndefined();
    expect(meshDamage(part("base", [2, 0.6, 0.06]), rack, hit)).toMatchObject({ taken: 0, burnt: 1 });
    expect(meshDamage(part(undefined, [2, 0.6, 0.06]), rack, hit)?.taken).toBe(1);
  });

  it("writes its marks into three's shader under the dust, and takes them off when it is mended", () => {
    const body = part("body", [4, 1.7, 0.5]);
    const own = body.material;
    const things = new Map<string, THREE.Object3D>([["#42951", body]]);
    const layered = new Map<string, Layered>();
    const light = { exposure: 1, adaptation: new THREE.Matrix3() };
    const dusty = { ...hatchback, deposits: [{ lo: [-1, -1, 1], hi: [1, 1, 1], normal: [0, 0, 1], phase: "solid", thickness_m: 1e-4, hides: 1, components: [] }] };
    const room = (thing: unknown) => ({ num: 1, size: [8, 8, 3], exits: [], things: [thing] }) as unknown as RoomLayout;
    expect(layMatter(layered, room(dusty), things, [], light)).toBe(true);
    const shader = { uniforms: {} as Record<string, THREE.IUniform>, vertexShader: THREE.ShaderLib.standard.vertexShader, fragmentShader: THREE.ShaderLib.standard.fragmentShader };
    (body.material as THREE.MeshStandardMaterial).onBeforeCompile(shader as never, undefined as never);
    expect(shader.uniforms.damageMarks.value.x).toBeCloseTo(0.3675, 4);
    expect(shader.fragmentShader.indexOf("float struck")).toBeLessThan(shader.fragmentShader.indexOf("i < DEPOSITS"));
    expect(layMatter(layered, room({ ...hatchback, damage: undefined }), things, [], light)).toBe(true);
    expect(body.material).toBe(own);
  });
});
