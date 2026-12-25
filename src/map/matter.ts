/**
 * What has become of a thing's matter, drawn over how it was made: what lies on it (deposits.ts), its damage (damage.ts)
 * and the glow of its heat (heat.ts). Each is a layer of shader over the mesh's own material. A mesh wears a copy with
 * the layers on, since one material may be shared by many things, and gets its own back when they go: a hit or a frost
 * does not rebuild the room.
 */
import * as THREE from "three";
import { type LayoutThing, type RoomLayout, roomDeposits, thingDamage, thingDeposits, thingHeat } from "../gmcp/Room";
import { damageLayer, meshDamage } from "./damage";
import { depositLayer } from "./deposits";
import { heatLayer } from "./heat";

export interface MatterLayer {
  kind: string;
  defines?: Record<string, number>;
  uniforms: Record<string, THREE.IUniform>;
  /** GLSL to put after each of three's shader chunks. */
  vertex?: Record<string, string>;
  fragment: Record<string, string>;
}

function inject(source: string, after: Record<string, string>): string {
  let out = source;
  for (const [chunk, code] of Object.entries(after)) {
    const include = `#include <${chunk}>`;
    if (!out.includes(include)) throw new Error(`matter: three's shader has no ${include}`);
    out = out.replace(include, `${include}\n${code}`);
  }
  return out;
}

/** A copy of `material` with `layers` over it, the first undermost. */
export function layeredMaterial(material: THREE.MeshStandardMaterial, layers: MatterLayer[]): THREE.MeshStandardMaterial {
  // Material.copy writes userData out as JSON, which the surface uniforms' textures do not survive.
  const { userData } = material;
  material.userData = {};
  const coated = material.clone();
  material.userData = userData;
  coated.userData = { ...userData };
  coated.defines = Object.assign({}, material.defines, ...layers.map((l) => l.defines));
  coated.onBeforeCompile = (shader, renderer) => {
    material.onBeforeCompile(shader, renderer);
    // Each goes straight after three's own chunk, before the ones already there: the undermost is put in last.
    for (const layer of [...layers].reverse()) {
      Object.assign(shader.uniforms, layer.uniforms);
      shader.vertexShader = inject(shader.vertexShader, layer.vertex ?? {});
      shader.fragmentShader = inject(shader.fragmentShader, layer.fragment);
    }
  };
  coated.customProgramCacheKey = () => `${material.customProgramCacheKey()}:${layers.map((l) => l.kind).join("+")}`;
  return coated;
}

/** One thing's layered meshes, with the materials they had without. */
export interface Layered {
  over: THREE.Object3D[];
  as: string;
  plain: Map<THREE.Mesh, THREE.MeshStandardMaterial>;
}

/** Takes a thing's layers off: back to its own materials, or, once its meshes are gone (`gone`), rid of those too. */
export function clearLayered(layered: Layered, gone = false): void {
  const coats = new Set<THREE.MeshStandardMaterial>();
  for (const [mesh, material] of layered.plain) {
    const coat = mesh.material as THREE.MeshStandardMaterial;
    coats.add(coat);
    if (gone) material.dispose();
    else {
      material.envMap = coat.envMap;
      mesh.material = material;
    }
  }
  for (const coat of coats) coat.dispose();
}

/** How the room is exposed and what white its eyes are used to, for what glows. */
export interface MatterLight {
  exposure: number;
  adaptation: THREE.Matrix3;
}

function lay(over: THREE.Object3D[], as: string, layersFor: (mesh: THREE.Mesh) => { key: string; layers: MatterLayer[] }): Layered {
  const plain = new Map<THREE.Mesh, THREE.MeshStandardMaterial>();
  const coats = new Map<string, THREE.MeshStandardMaterial>();
  for (const root of over) {
    root.traverse((object) => {
      if (!(object instanceof THREE.Mesh) || !(object.material instanceof THREE.MeshStandardMaterial)) return;
      const material = object.material;
      const { key, layers } = layersFor(object);
      if (!layers.length) return;
      const own = `${material.uuid}:${key}`;
      const coat = coats.get(own) ?? layeredMaterial(material, layers);
      coats.set(own, coat);
      plain.set(object, material);
      object.material = coat;
    });
  }
  return { over, as, plain };
}

const same = (a: THREE.Object3D[], b: THREE.Object3D[]) => a.length === b.length && a.every((o, i) => o === b[i]);

/** What `thing` wears, as one string to tell a change by, and how each of its meshes shows it. */
function thingLayers(thing: LayoutThing, light: MatterLight) {
  const patches = thingDeposits(thing);
  const damage = thingDamage(thing);
  const heat = thingHeat(thing);
  if (!patches.length && !damage && !heat) return undefined;
  const lying = patches.length ? [depositLayer(patches)] : [];
  const glowing = heat ? [heatLayer(heat, light)] : [];
  return {
    as: JSON.stringify([patches, damage, heat]),
    layersFor: (mesh: THREE.Mesh) => {
      const hurt = damage && meshDamage(mesh, thing, damage);
      return { key: hurt ? JSON.stringify(hurt) : "", layers: [...(hurt ? [damageLayer(hurt)] : []), ...lying, ...glowing] };
    },
  };
}

/**
 * Lays on each thing in `things`, and on the room's own `surfaces` (kept under ""), what `layout` says has become of
 * them, where `layered` does not show it so already. Returns whether anything changed.
 */
export function layMatter(layered: Map<string, Layered>, layout: RoomLayout, things: Map<string, THREE.Object3D>, surfaces: THREE.Object3D[], light: MatterLight): boolean {
  const wanted = new Map<string, { over: THREE.Object3D[]; as: string; layersFor: (mesh: THREE.Mesh) => { key: string; layers: MatterLayer[] } }>();
  const own = roomDeposits(layout);
  if (own.length) {
    const layers = [depositLayer(own)];
    wanted.set("", { over: surfaces, as: JSON.stringify(own), layersFor: () => ({ key: "", layers }) });
  }
  for (const thing of layout.things) {
    const group = things.get(thing.id);
    const wears = group && thingLayers(thing, light);
    if (wears) wanted.set(thing.id, { over: [group], ...wears });
  }
  let changed = false;
  for (const [id, was] of layered) {
    const now = wanted.get(id);
    if (now && same(now.over, was.over) && now.as === was.as) {
      wanted.delete(id);
      continue;
    }
    const there = id === "" ? surfaces : [things.get(id)];
    clearLayered(was, !was.over.every((o) => there.includes(o)));
    layered.delete(id);
    changed = true;
  }
  for (const [id, { over, as, layersFor }] of wanted) {
    layered.set(id, lay(over, as, layersFor));
    changed = true;
  }
  return changed;
}
