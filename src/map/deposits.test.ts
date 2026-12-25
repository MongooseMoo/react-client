import * as THREE from "three";
import { describe, expect, it } from "vitest";
import type { RoomLayout } from "../gmcp/Room";
import { roomDeposits, thingDeposits } from "../gmcp/Room";
import { type Deposited, depositPaint, MOST_PATCHES, paintDeposits } from "./deposits";

// As the MOO sent them on 2026-12-25: a solar panel under sand (#16976), dew on a patrol boat (#10536), frost on a kettle (#33287).
const SAND = JSON.parse('{"components":[{"colour":"#B39D7D","fraction":1.0,"reflectance":0.3528,"response":"matte","species":"sand","surface":{"colour_spread":0.25,"feature_m":0.00035,"kind":"granular","relief_m":0.000175,"roughness":0.95,"roughness_spread":0.05}}],"hi":[1.0,0.6,0.04],"hides":1.0,"lo":[0.0,0.0,0.04],"normal":[0,0,1],"phase":"solid","thickness_m":0.000208333333333333}');
const DEW = JSON.parse('{"components":[{"colour":"#272728","f0":0.0204,"fraction":1.0,"reflectance":0.0204,"response":"glass","species":"H2O"}],"hi":[54.7906471826093,135.020275427047,10.5245914072192],"hides":0.00106828466033515,"lo":[36.1906471826093,129.990275427047,10.5245914072192],"normal":[0,0,1],"phase":"liquid","thickness_m":1.06885568310567e-05}');
const FROST = JSON.parse('{"components":[{"colour":"#272728","f0":0.0204,"fraction":1.0,"reflectance":0.0204,"response":"glass","species":"H2O"}],"hi":[-3.87570543839367,4.0,0.186441842409493],"hides":1.0,"lo":[-4.0,4.0,0.0],"normal":[0,1,0],"phase":"solid","thickness_m":0.0021944475048402}');

const layout = (deposits: unknown, own?: unknown) =>
  ({ num: 1, size: [8, 8, 3], exits: [], things: [{ id: "#7", name: "panel", deposits }], deposits: own }) as unknown as RoomLayout;

const [sand] = thingDeposits({ deposits: [SAND] } as never);
const [dew] = thingDeposits({ deposits: [DEW] } as never);
const [frost] = thingDeposits({ deposits: [FROST] } as never);

describe("what lies on things", () => {
  it("reads the patches sent, and leaves out what cannot be read", () => {
    expect(sand).toMatchObject({ hides: 1, phase: "solid", normal: [0, 0, 1], hi: [1, 0.6, 0.04] });
    expect(roomDeposits(layout(undefined, [FROST]))).toHaveLength(1);
    expect(roomDeposits(layout(undefined))).toEqual([]);
    expect(thingDeposits({ deposits: [{ ...SAND, lo: "here" }, { ...SAND, hides: 7 }, 3, SAND] } as never)).toEqual([sand]);
  });

  it("shows sand as sand, frost as white and dew as wet", () => {
    const dusty = depositPaint(sand);
    expect(dusty.colour.getHexString()).toBe("b39d7d");
    expect(dusty).toMatchObject({ hides: 1, wet: 0, metalness: 0 });
    expect(depositPaint(frost).colour.getHexString()).toBe("f2f6fa");
    const wet = depositPaint(dew);
    expect(wet.wet).toBeGreaterThan(0.1);
    expect(wet.wet).toBeLessThan(0.3);
    expect(wet.hides).toBeLessThan(0.01);
  });

  it("paints a copy on that thing alone, keeps it while nothing changes, and gives the clean material back", () => {
    const shared = new THREE.MeshStandardMaterial({ color: 0x336699 });
    shared.userData.surfaceUniforms = { texture: new THREE.Texture() };
    const panel = new THREE.Mesh(new THREE.BoxGeometry(), shared);
    const other = new THREE.Mesh(new THREE.BoxGeometry(), shared);
    const floor = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial());
    const things = new Map<string, THREE.Object3D>([["#7", new THREE.Group().add(panel)], ["#8", new THREE.Group().add(other)]]);
    const painted = new Map<string, Deposited>();
    expect(paintDeposits(painted, layout([SAND], [SAND]), things, [floor])).toBe(true);
    const coat = panel.material;
    expect(coat).not.toBe(shared);
    expect(coat.userData.surfaceUniforms.texture).toBe(shared.userData.surfaceUniforms.texture);
    expect(other.material).toBe(shared);
    expect(painted.size).toBe(2);
    expect(paintDeposits(painted, layout([structuredClone(SAND)], [SAND]), things, [floor])).toBe(false);
    expect(panel.material).toBe(coat);
    const light = new THREE.Texture();
    coat.envMap = light;
    expect(paintDeposits(painted, layout([]), things, [floor])).toBe(true);
    expect(panel.material).toBe(shared);
    expect(shared.envMap).toBe(light);
    expect(painted.size).toBe(0);
  });

  it("writes one loop over the patches into the shader, after the surface's own", () => {
    const material = new THREE.MeshStandardMaterial();
    material.onBeforeCompile = (shader) => { shader.fragmentShader = `// own\n${shader.fragmentShader}`; };
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(), material);
    paintDeposits(new Map(), layout(Array(MOST_PATCHES + 4).fill(SAND)), new Map([["#7", mesh]]), []);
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
