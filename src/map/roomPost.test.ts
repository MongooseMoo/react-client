import * as THREE from "three";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { describe, expect, it, vi } from "vitest";
import { blurSigmaPx } from "./nightVision";
import {
  aoSize,
  CONTACT_SHADOW_MAX_M,
  CONTACT_SHADOW_MIN_M,
  ContactShadowPass,
  contactShadowRadius,
  contactShadowSettings,
  hideNonOccluders,
  occludes,
  roomPost,
} from "./roomPost";

/**
 * What the composer and the passes ask of a renderer when they are built and sized; nothing here draws, so no WebGL
 * context is needed (jsdom has none).
 */
function fakeRenderer(pixelRatio: number, width: number, height: number): THREE.WebGLRenderer {
  const canvas = document.createElement("canvas");
  canvas.width = width * pixelRatio;
  canvas.height = height * pixelRatio;
  return {
    domElement: canvas,
    getPixelRatio: () => pixelRatio,
    getSize: (target: THREE.Vector2) => target.set(width, height),
    getDrawingBufferSize: (target: THREE.Vector2) => target.set(width * pixelRatio, height * pixelRatio),
  } as unknown as THREE.WebGLRenderer;
}

function post(pixelRatio = 1, width = 800, height = 600) {
  const camera = new THREE.PerspectiveCamera(50, width / height, 0.05, 200);
  const renderer = fakeRenderer(pixelRatio, width, height);
  const p = roomPost(renderer, new THREE.Scene(), camera);
  p.setSize(width, height);
  return { p, camera, renderer };
}

describe("the contact shadow's reach", () => {
  it("is a share of the room's smallest side, in metres", () => {
    // An ordinary storey: 2.5 m is the smallest side.
    expect(contactShadowRadius([5, 4, 2.5])).toBeCloseTo(0.375, 6);
    // A great hall reaches no further than a cupboard's depth; a crawlspace no less than a hand's breadth.
    expect(contactShadowRadius([40, 30, 12])).toBe(CONTACT_SHADOW_MAX_M);
    expect(contactShadowRadius([2, 2, 0.4])).toBe(CONTACT_SHADOW_MIN_M);
  });

  it("counts occluders no further in front or behind than it reaches, with steps packed toward the surface", () => {
    const settings = contactShadowSettings([5, 4, 2.5]);
    expect(settings.thickness).toBe(settings.radius);
    expect(settings).toMatchObject({ distanceExponent: 2, samples: 16, scale: 1, screenSpaceRadius: false });
  });
});

describe("the post steps every 3D room picture is drawn through", () => {
  it("prepares the linear scene shaders when supported and restores the target before waiting", async () => {
    const { p, renderer, camera } = post();
    const available = vi.fn(() => false);
    const previous = new THREE.WebGLRenderTarget();
    const setTarget = vi.fn();
    const compile = vi.fn(async () => new Set());
    Object.assign(renderer, {
      extensions: { has: available }, compileAsync: compile,
      getRenderTarget: () => previous, setRenderTarget: setTarget,
    });
    expect(p.prepare()).toBeUndefined();
    expect(compile).not.toHaveBeenCalled();
    available.mockReturnValue(true);
    const ready = p.prepare();
    expect(available).toHaveBeenCalledWith("KHR_parallel_shader_compile");
    expect(compile).toHaveBeenCalledWith(expect.any(THREE.Scene), camera);
    expect(setTarget.mock.calls).toEqual([[p.composer.readBuffer], [previous]]);
    await ready;
    p.dispose();
    previous.dispose();
  });

  it("draws the scene into a multisampled half-float target, then contact shadow, the air, night vision, tone mapping", () => {
    const { p } = post();
    const [scene, ao, air, night, output] = p.composer.passes;
    expect(p.composer.passes).toHaveLength(5);
    expect(scene).toBeInstanceOf(RenderPass);
    expect(ao).toBeInstanceOf(ContactShadowPass);
    expect(ao).toBe(p.contactShadow);
    expect((ao as GTAOPass).output).toBe(GTAOPass.OUTPUT.Default);
    expect(air).toBe(p.air);
    expect(night).toBeInstanceOf(ShaderPass);
    expect(night).toBe(p.night);
    // Tone mapping and the sRGB transfer happen once, here, from the renderer's settings.
    expect(output).toBeInstanceOf(OutputPass);
    for (const target of [p.composer.renderTarget1, p.composer.renderTarget2]) {
      expect(target.samples).toBe(4);
      expect(target.texture.type).toBe(THREE.HalfFloatType);
    }
    // Each buffer keeps the depth drawn into it, for the air to read.
    expect(p.composer.renderTarget1.depthTexture).not.toBeNull();
    expect(p.composer.renderTarget2.depthTexture).not.toBeNull();
    expect(p.composer.renderTarget1.depthTexture).not.toBe(p.composer.renderTarget2.depthTexture);
    p.dispose();
  });

  it("sets the reach for the room's size and turns night vision on only for a room that needs it", () => {
    const { p } = post();
    expect(p.night.enabled).toBe(false);
    p.setRoom([6, 5, 3], false, 1);
    expect(p.contactShadow.gtaoMaterial.uniforms.radius.value).toBeCloseTo(0.45, 6);
    expect(p.contactShadow.gtaoMaterial.uniforms.thickness.value).toBeCloseTo(0.45, 6);
    expect(p.contactShadow.gtaoMaterial.defines.SAMPLES).toBe(16);
    p.setRoom([3, 3, 2.4], true, 1);
    expect(p.contactShadow.gtaoMaterial.uniforms.radius.value).toBeCloseTo(0.36, 6);
    expect(p.night.enabled).toBe(true);
    p.dispose();
  });

  it("works out the contact shadow at CSS pixels while the picture keeps the screen's own", () => {
    const { p } = post(2, 800, 600);
    expect(p.composer.renderTarget1.width).toBe(1600);
    expect(p.composer.renderTarget1.height).toBe(1200);
    expect([p.contactShadow.width, p.contactShadow.height]).toEqual([800, 600]);
    p.setSize(500, 300);
    expect([p.contactShadow.width, p.contactShadow.height]).toEqual([500, 300]);
    expect(aoSize(3, 1, 2)).toEqual([2, 1]);
    expect(aoSize(1, 1, 3)).toEqual([1, 1]);
    p.dispose();
  });

  it("gives the night step its blur for the view's height before each night frame, and draws once per call", () => {
    const { p, camera, renderer } = post(1, 800, 600);
    const draw = vi.spyOn(p.composer, "render").mockImplementation(() => {});
    p.render();
    expect(p.night.uniforms.sigma0.value).toBe(0);
    p.setRoom([4, 4, 2.5], true, 1);
    p.render();
    expect(p.night.uniforms.sigma0.value).toBeCloseTo(blurSigmaPx(camera.fov, renderer.domElement.height), 9);
    expect(p.night.uniforms.texel.value.toArray()).toEqual([1 / 800, 1 / 600]);
    expect(draw).toHaveBeenCalledTimes(2);
    p.dispose();
  });
});

describe("what blocks light for the contact shadow", () => {
  it("is what is opaque and writes depth", () => {
    expect(occludes(new THREE.MeshStandardMaterial())).toBe(true);
    // A see-through doorway panel or glass, and anything drawn without depth (the sky dome, the rings round tiny figures).
    expect(occludes(new THREE.MeshStandardMaterial({ transparent: true, opacity: 0.55, depthWrite: false }))).toBe(false);
    expect(occludes(new THREE.MeshBasicMaterial({ depthWrite: false }))).toBe(false);
    expect(occludes([new THREE.MeshStandardMaterial(), new THREE.MeshStandardMaterial({ transparent: true })])).toBe(false);
  });

  it("hides the rest while the shadow's depth and normals are drawn, and shows them again after", () => {
    const scene = new THREE.Scene();
    const box = new THREE.BoxGeometry();
    const wall = new THREE.Mesh(box, new THREE.MeshStandardMaterial());
    const doorway = new THREE.Mesh(box, new THREE.MeshStandardMaterial({ transparent: true, opacity: 0.55, depthWrite: false }));
    const ring = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }));
    const alreadyHidden = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ transparent: true }));
    alreadyHidden.visible = false;
    scene.add(wall, doorway, ring, alreadyHidden);
    const hidden = hideNonOccluders(scene);
    expect(hidden).toEqual([doorway, ring]);
    expect([wall.visible, doorway.visible, ring.visible, alreadyHidden.visible]).toEqual([true, false, false, false]);

    // The pass shows exactly those again after drawing, whatever three's own pass does in between.
    const pass = new ContactShadowPass(scene, new THREE.PerspectiveCamera(), 4, 4, 1);
    const seen: boolean[] = [];
    vi.spyOn(GTAOPass.prototype, "render").mockImplementation(() => { seen.push(doorway.visible, ring.visible, wall.visible); });
    for (const object of hidden) object.visible = true;
    pass.render({} as THREE.WebGLRenderer, {} as THREE.WebGLRenderTarget, {} as THREE.WebGLRenderTarget, 0, false);
    expect(seen).toEqual([false, false, true]);
    expect([wall.visible, doorway.visible, ring.visible, alreadyHidden.visible]).toEqual([true, true, true, false]);
    vi.restoreAllMocks();
    pass.dispose();
  });
});
