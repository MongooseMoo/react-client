import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import type { LayoutVector } from "../gmcp/Room";
import { AirPass } from "./air";
import { blurSigmaPx, NightVisionShader } from "./nightVision";

/**
 * How every 3D room picture is drawn after its scene (Dollhouse, Your eyes and the layout preview): the scene in linear
 * light into a 4-sample half-float target (edges keep their anti-aliasing), contact shadow (`ContactShadowPass`), the
 * fog and smoke in between (`AirPass`, after the shadow so that fog hides it too), the night-vision step when the room is below photopic, then `OutputPass`, which applies the renderer's tone mapping
 * (AgX) and the sRGB transfer once, at the end. The scene is stored pre-exposed (its lights and glows already carry the
 * room's exposure, `buildRoomScene`), so the renderer's exposure stays 1 and no value overflows the half-float target. Drawn straight to the screen, three would apply
 * the same AgX and sRGB inside each material's shader; into a target it skips both, so the picture is the same apart
 * from the contact shadow. The eye's adaptation to the colour of the room's light is no step here: the scene's lights
 * and glows already carry it (`chromaticAdaptation.ts`), so night vision acts on what the adapted cones see, as Jensen
 * et al. apply the rods' blue shift to the photopic colour. A frame is drawn only when the caller calls `render` (the
 * views draw on change).
 */

/** Share of the room's smallest side that the contact shadow reaches (`contactShadowRadius`). */
export const CONTACT_SHADOW_SHARE = 0.15;
/** Bounds on that reach, metres: a cupboard's depth at most, a hand's breadth at least. */
export const CONTACT_SHADOW_MIN_M = 0.1;
export const CONTACT_SHADOW_MAX_M = 0.5;

/**
 * How far from a surface its contact shadow looks for things that block its light, in metres, from the room's size
 * (x, y, z in metres). The shadow is meant for creases and for what stands near a surface: a chair on the floor, a cup
 * on a table, a sofa against a wall, feet on the floor. Those occluders are a fraction of the room, so the reach is a
 * fraction of its smallest side: 0.15 of an ordinary 2.5 m storey is 0.375 m, about a seat's height. A reach as long
 * as the room would count the room's own walls as blocking the floor's light, when in a closed room the walls are
 * where its indirect light comes from. The horizon search finds an occluder's real angle, so a cup much smaller than
 * the reach still shades only a few centimetres round its foot.
 */
export function contactShadowRadius(size: LayoutVector): number {
  const smallest = Math.min(...size);
  return Math.min(CONTACT_SHADOW_MAX_M, Math.max(CONTACT_SHADOW_MIN_M, CONTACT_SHADOW_SHARE * smallest));
}

/**
 * The GTAO settings for a room of `size`. `radius` and `thickness` are metres in view space (the scene is in metres).
 * `thickness`, how far in front of or behind a surface an occluder may be and still count, is the same reach: a
 * tabletop seen from above shades the floor under it, but a wall a room away does not darken the sofa before it.
 * `distanceExponent` 2 spaces each direction's steps by the square of their number, so with 16 samples (three
 * directions of six steps) the first step is 1/36 of the reach (1 cm in a 2.5 m storey): fine enough for the line
 * where a foot or a cup meets what it stands on, while the last step still reaches the whole radius.
 */
export function contactShadowSettings(size: LayoutVector) {
  const radius = contactShadowRadius(size);
  return { radius, thickness: radius, distanceExponent: 2, distanceFallOff: 1, scale: 1, samples: 16, screenSpaceRadius: false };
}

/**
 * GTAO (three's `GTAOPass`, whose shader cites Jimenez et al., "Practical Realtime Strategies for Accurate Indirect
 * Occlusion": horizon-based ambient visibility, then a Poisson denoise) multiplied
 * into the scene's linear light before tone mapping. three's pass draws its own depth and normals of the whole scene
 * with one override material, which writes depth even for things that do not, so it would take see-through doorway
 * panels, glass, the rings round tiny figures, the selection glow and the sky dome as solid and shade round them.
 * This pass hides every mesh whose material is transparent or does not write depth while those buffers are drawn.
 *
 * It works at CSS-pixel resolution whatever the screen's pixel ratio (`aoSize`): the shadow is soft and denoised, so
 * the extra pixels of a high-density screen add nothing to it but would multiply its cost (on a GTX 1050 Ti it took
 * about 3 ms of a 960 x 720 frame and 6-7 ms of a 1920 x 1080 one), and the blend reads it back with linear filtering.
 */
export class ContactShadowPass extends GTAOPass {
  constructor(scene: THREE.Scene, camera: THREE.Camera, width: number, height: number, private readonly pixelRatio: number) {
    super(scene, camera, ...aoSize(width, height, pixelRatio));
  }

  /** `width` and `height` are drawing-buffer pixels, as the composer gives them. */
  override setSize(width: number, height: number): void {
    super.setSize(...aoSize(width, height, this.pixelRatio));
  }

  override render(renderer: THREE.WebGLRenderer, writeBuffer: THREE.WebGLRenderTarget, readBuffer: THREE.WebGLRenderTarget, deltaTime: number, maskActive: boolean): void {
    const hidden = hideNonOccluders(this.scene);
    super.render(renderer, writeBuffer, readBuffer, deltaTime, maskActive);
    for (const object of hidden) object.visible = true;
  }
}

/** The contact shadow's own size for a drawing buffer of `width` x `height` at `pixelRatio`: CSS pixels, at least 1. */
export function aoSize(width: number, height: number, pixelRatio: number): [number, number] {
  return [Math.max(1, Math.round(width / pixelRatio)), Math.max(1, Math.round(height / pixelRatio))];
}

/** Whether a mesh's material blocks light for the contact shadow: opaque and writing depth. */
export function occludes(material: THREE.Material | THREE.Material[]): boolean {
  const all = Array.isArray(material) ? material : [material];
  return all.every((m) => m.depthWrite && !m.transparent);
}

/** Hides each visible mesh in `scene` whose material does not occlude (`occludes`); returns them, to be shown again. */
export function hideNonOccluders(scene: THREE.Object3D): THREE.Object3D[] {
  const hidden: THREE.Object3D[] = [];
  scene.traverseVisible((object) => {
    if (object instanceof THREE.Mesh && !occludes(object.material)) hidden.push(object);
  });
  for (const object of hidden) object.visible = false;
  return hidden;
}

export interface RoomPost {
  composer: EffectComposer;
  /** Start material compilation for the same linear render target the first pass uses. */
  prepare: () => Promise<void> | undefined;
  contactShadow: ContactShadowPass;
  air: AirPass;
  night: ShaderPass;
  /**
   * Sets the contact shadow's reach for a room of `size` (metres), whether it is drawn through night vision, and the
   * room's pre-exposure (`RoomScene.exposure`), which night vision divides out to judge luminance.
   */
  setRoom: (size: LayoutVector, nightVision: boolean, exposure: number) => void;
  /** Drawing size in CSS pixels; the composer multiplies by the renderer's pixel ratio. */
  setSize: (width: number, height: number) => void;
  /** Draws one frame of `scene` through `camera` to the canvas. */
  render: () => void;
  dispose: () => void;
}

/** The post steps for `renderer`, drawing `scene` from `camera` (see the comment at the top of this file). */
export function roomPost(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera): RoomPost {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const target = new THREE.WebGLRenderTarget(Math.max(1, size.x), Math.max(1, size.y), {
    type: THREE.HalfFloatType, samples: 4,
    // Read by `AirPass`; the composer's second buffer gets its own copy.
    depthTexture: new THREE.DepthTexture(Math.max(1, size.x), Math.max(1, size.y), THREE.FloatType),
  });
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));
  const contactShadow = new ContactShadowPass(scene, camera, size.x, size.y, renderer.getPixelRatio());
  contactShadow.output = GTAOPass.OUTPUT.Default;
  composer.addPass(contactShadow);
  const air = new AirPass(camera);
  composer.addPass(air);
  const night = new ShaderPass(NightVisionShader);
  night.enabled = false;
  composer.addPass(night);
  composer.addPass(new OutputPass());
  return {
    composer,
    contactShadow,
    air,
    night,
    prepare() {
      if (!renderer.extensions.has("KHR_parallel_shader_compile")) return;
      const previous = renderer.getRenderTarget();
      try {
        renderer.setRenderTarget(composer.readBuffer);
        return renderer.compileAsync(scene, camera).then(() => undefined);
      } finally {
        renderer.setRenderTarget(previous);
      }
    },
    setRoom(roomSize, nightVision, exposure) {
      contactShadow.updateGtaoMaterial(contactShadowSettings(roomSize));
      night.enabled = nightVision;
      night.uniforms.exposure.value = exposure;
    },
    setSize(width, height) {
      composer.setSize(width, height);
    },
    render() {
      if (night.enabled) {
        const canvas = renderer.domElement;
        night.uniforms.sigma0.value = blurSigmaPx(camera.fov, canvas.height);
        night.uniforms.texel.value.set(1 / canvas.width, 1 / canvas.height);
      }
      composer.render();
    },
    dispose() {
      // The composer frees its own targets and copy step, not the passes added to it.
      for (const pass of composer.passes) pass.dispose();
      composer.dispose();
    },
  };
}
