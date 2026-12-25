import * as THREE from "three";
import { describe, expect, it } from "vitest";
import type { RoomLayout } from "../gmcp/Room";
import { MOST_PATCHES } from "./deposits";
import { type Layered, layMatter } from "./matter";

// As the MOO sent it on 2026-12-25: a solar panel under sand (#16976).
const SAND = JSON.parse('{"components":[{"colour":"#B39D7D","fraction":1.0,"reflectance":0.3528,"response":"matte","species":"sand","surface":{"colour_spread":0.25,"feature_m":0.00035,"kind":"granular","relief_m":0.000175,"roughness":0.95,"roughness_spread":0.05}}],"hi":[1.0,0.6,0.04],"hides":1.0,"lo":[0.0,0.0,0.04],"normal":[0,0,1],"phase":"solid","thickness_m":0.000208333333333333}');
const layout = (deposits: unknown, own?: unknown) =>
  ({ num: 1, size: [8, 8, 3], exits: [], things: [{ id: "#7", name: "panel", deposits }], deposits: own }) as unknown as RoomLayout;
const LIGHT = { exposure: 1, adaptation: new THREE.Matrix3() };

describe("what has become of things", () => {
  it("paints a copy on that thing alone, keeps it while nothing changes, and gives the clean material back", () => {
    const shared = new THREE.MeshStandardMaterial({ color: 0x336699 });
    shared.userData.surfaceUniforms = { texture: new THREE.Texture() };
    const panel = new THREE.Mesh(new THREE.BoxGeometry(), shared);
    const other = new THREE.Mesh(new THREE.BoxGeometry(), shared);
    const floor = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial());
    const things = new Map<string, THREE.Object3D>([["#7", new THREE.Group().add(panel)], ["#8", new THREE.Group().add(other)]]);
    const painted = new Map<string, Layered>();
    expect(layMatter(painted, layout([SAND], [SAND]), things, [floor], LIGHT)).toBe(true);
    const coat = panel.material;
    expect(coat).not.toBe(shared);
    expect(coat.userData.surfaceUniforms.texture).toBe(shared.userData.surfaceUniforms.texture);
    expect(other.material).toBe(shared);
    expect(painted.size).toBe(2);
    expect(layMatter(painted, layout([structuredClone(SAND)], [SAND]), things, [floor], LIGHT)).toBe(false);
    expect(panel.material).toBe(coat);
    const light = new THREE.Texture();
    coat.envMap = light;
    expect(layMatter(painted, layout([]), things, [floor], LIGHT)).toBe(true);
    expect(panel.material).toBe(shared);
    expect(shared.envMap).toBe(light);
    expect(painted.size).toBe(0);
  });

  it("writes one loop over the patches into the shader, after the surface's own", () => {
    const material = new THREE.MeshStandardMaterial();
    material.onBeforeCompile = (shader) => { shader.fragmentShader = `// own\n${shader.fragmentShader}`; };
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(), material);
    layMatter(new Map(), layout(Array(MOST_PATCHES + 4).fill(SAND)), new Map([["#7", mesh]]), [], LIGHT);
    const shader = { uniforms: {} as Record<string, THREE.IUniform>, vertexShader: THREE.ShaderLib.standard.vertexShader, fragmentShader: THREE.ShaderLib.standard.fragmentShader };
    const coat = mesh.material as THREE.MeshStandardMaterial;
    coat.onBeforeCompile(shader as never, undefined as never);
    expect(coat.defines?.DEPOSITS).toBe(MOST_PATCHES);
    expect(shader.fragmentShader.startsWith("// own")).toBe(true);
    expect(shader.fragmentShader.match(/i < DEPOSITS/g)).toHaveLength(1);
    expect(shader.vertexShader).toContain("vDepositAt =");
    expect(shader.uniforms.depositLo.value).toHaveLength(MOST_PATCHES);
  });
});
