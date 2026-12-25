/**
 * The fog and smoke the MOO says hang in the room (`Room.Layout` `weather`, docs/room-layout.md, "Weather"), drawn
 * between the camera and everything seen through them. The MOO sends how much light each takes per metre of sight line;
 * what comes through `r` metres of it is exp(-(fog + smoke) r) (Beer and Lambert), the law its own sight distances use.
 *
 * Fog droplets scatter the light they take, so fog adds the room's light back over the same way and turns white. The
 * MOO's smoke figure is soot's absorption, so smoke adds none back and only darkens.
 *
 * One full-screen triangle laid over the finished scene: source ONE, destination SRC_ALPHA, so the picture becomes
 * light added + picture x what comes through, without a copy of it.
 */
import * as THREE from "three";
import { FullScreenQuad, Pass } from "three/examples/jsm/postprocessing/Pass.js";
import { type LayoutVector, type RoomLayout, roomLight, roomWeather, sideOpen } from "../gmcp/Room";
import { FILL_LUX } from "./lightUnits";

/** The dollhouse takes the ceiling off and cuts the near walls low; it takes off the air above a standing person too, metres. */
export const DOLLHOUSE_AIR_M = 2;
/** Farther than any sight line: the side of air that has no walls. */
const UNBOUNDED_M = 1e6;

export interface RoomAir {
  /** The share of light lost per metre, 1/m. */
  fog: number;
  smoke: number;
  /** Luminance of fog too thick to see into, times the room's exposure. */
  airlight: number;
  /** The room's own box, metres, and whether its air goes on past its sides. */
  size: LayoutVector;
  open: boolean;
}

/** The room's air when there is anything to see in it. `exposure` as `buildRoomScene`'s. */
export function roomAir(layout: RoomLayout, exposure: number): RoomAir | undefined {
  const { fog_per_m: fog = 0, smoke_per_m: smoke = 0 } = roomWeather(layout);
  if (!(fog + smoke > 0)) return undefined;
  // Light reaching a droplet averaged over every direction: the light on a level surface (lux) comes from the upper
  // half, its radiance lux / pi, and nothing is known of the lower half, so it counts as none.
  const airlight = ((roomLight(layout)?.lux ?? FILL_LUX) * exposure) / (2 * Math.PI);
  return { fog, smoke, airlight, size: layout.size, open: sideOpen(layout, "wall") };
}

/** The box of air drawn, `[low corner, high corner]` in room metres: all of the room's from your eyes, less from above. */
export function airBox({ size: [w, d, h], open }: RoomAir, eyes: boolean): [LayoutVector, LayoutVector] {
  const [x, y] = eyes && open ? [UNBOUNDED_M, UNBOUNDED_M] : [w / 2, d / 2];
  return [[-x, -y, 0], [x, y, eyes ? h : Math.min(h, DOLLHOUSE_AIR_M)]];
}

const vertexShader = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const fragmentShader = /* glsl */ `
uniform sampler2D tDepth;
uniform mat4 projectionInverse;
uniform mat4 cameraWorld;
uniform vec3 low;
uniform vec3 high;
uniform float fog;
uniform float smoke;
uniform float airlight;
varying vec2 vUv;
void main() {
  float depth = texture2D(tDepth, vUv).x;
  vec4 view = projectionInverse * vec4(vec3(vUv, depth) * 2.0 - 1.0, 1.0);
  vec3 toward = view.xyz / view.w;
  // Nothing drawn there (or the sky, which writes no depth): the sight line goes on.
  float reach = depth >= 1.0 ? 1e7 : length(toward);
  vec3 from = cameraWorld[3].xyz;
  vec3 dir = normalize(mat3(cameraWorld) * toward);
  dir = mix(dir, vec3(1e-6), lessThan(abs(dir), vec3(1e-6)));
  vec3 a = (low - from) / dir;
  vec3 b = (high - from) / dir;
  vec3 near = min(a, b);
  vec3 far = max(a, b);
  float enter = max(0.0, max(near.x, max(near.y, near.z)));
  float leave = min(reach, min(far.x, min(far.y, far.z)));
  float through = exp(-(fog + smoke) * max(0.0, leave - enter));
  gl_FragColor = vec4(vec3(airlight * fog / (fog + smoke) * (1.0 - through)), through);
}`;

/** Draws `roomAir` over the picture. Off while the air is clear. Reads the scene's depth from the buffer it was drawn into. */
export class AirPass extends Pass {
  readonly material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    depthTest: false,
    depthWrite: false,
    transparent: true,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.SrcAlphaFactor,
    blendSrcAlpha: THREE.ZeroFactor,
    blendDstAlpha: THREE.OneFactor,
    uniforms: {
      tDepth: { value: null },
      projectionInverse: { value: new THREE.Matrix4() },
      cameraWorld: { value: new THREE.Matrix4() },
      low: { value: new THREE.Vector3() },
      high: { value: new THREE.Vector3() },
      fog: { value: 0 },
      smoke: { value: 0 },
      airlight: { value: 0 },
    },
  });
  private readonly quad = new FullScreenQuad(this.material);
  private air: RoomAir | undefined;

  constructor(private readonly camera: THREE.Camera) {
    super();
    this.enabled = false;
    this.needsSwap = false;
  }

  setAir(air: RoomAir | undefined): void {
    this.air = air;
    this.enabled = air !== undefined;
    if (!air) return;
    const u = this.material.uniforms;
    u.fog.value = air.fog;
    u.smoke.value = air.smoke;
    u.airlight.value = air.airlight;
  }

  /** Whether the next frame is seen from your eyes or from the dollhouse. */
  setEyes(eyes: boolean): void {
    if (!this.air) return;
    const [low, high] = airBox(this.air, eyes);
    this.material.uniforms.low.value.set(...low);
    this.material.uniforms.high.value.set(...high);
  }

  /**
   * After the contact shadow, which writes to the other buffer and swaps: the picture is in `readBuffer`, and the depth
   * the scene was drawn with is still in `writeBuffer`, so the depth read is never the buffer drawn into.
   */
  override render(renderer: THREE.WebGLRenderer, writeBuffer: THREE.WebGLRenderTarget, readBuffer: THREE.WebGLRenderTarget): void {
    const u = this.material.uniforms;
    u.tDepth.value = writeBuffer.depthTexture;
    u.projectionInverse.value.copy(this.camera.projectionMatrixInverse);
    u.cameraWorld.value.copy(this.camera.matrixWorld);
    const autoClear = renderer.autoClear;
    renderer.autoClear = false;
    renderer.setRenderTarget(readBuffer);
    this.quad.render(renderer);
    renderer.autoClear = autoClear;
  }

  override dispose(): void {
    this.material.dispose();
    this.quad.dispose();
  }
}
