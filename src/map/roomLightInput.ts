import * as THREE from "three";
import type { LightingInput } from "./roomLight.worker";
import type { RoomProbeGrid } from "./roomBounce";
import type { RoomScene } from "./roomScene";

// Keep the stream in lockstep with room-light/src/lib.rs. Values come from the same
// linear, pre-exposed materials and light objects that the view draws.
export const REFLECTION_SIZE = 128;

export function lightingInput(room: RoomScene, grid: RoomProbeGrid, passes: number): LightingInput {
  const { x, y, z } = grid.resolution;
  const probes = new Float32Array(x * y * z * 3);
  const p = new THREE.Vector3();
  let offset = 0;
  for (let k = 0; k < z; k++) for (let j = 0; j < y; j++) for (let i = 0; i < x; i++) {
    grid.getProbePosition(i, j, k, p).toArray(probes, offset);
    offset += 3;
  }
  const lights: number[] = [];
  for (const light of room.lights.objects) {
    if (!(light instanceof THREE.Light) || !light.visible) continue;
    const spot = light instanceof THREE.SpotLight;
    const directional = light instanceof THREE.DirectionalLight;
    const kind = light instanceof THREE.AmbientLight ? 0 : light instanceof THREE.HemisphereLight ? 1 :
      directional ? 2 : spot ? 4 : 3;
    const dir = new THREE.Vector3();
    if (spot || directional) dir.subVectors(light.target.position, light.position).normalize();
    if (directional) dir.negate();
    lights.push(kind, ...light.color.clone().multiplyScalar(light.intensity).toArray(), ...light.position.toArray(),
      ...dir.toArray(), spot ? Math.cos(light.angle) : 0, spot ? Math.cos(light.angle * (1 - light.penumbra)) : 0, Number(light.castShadow));
  }
  const meshes: LightingInput["meshes"] = [];
  room.root.traverseVisible(object => {
    if (!(object instanceof THREE.Mesh) || !(object.material instanceof THREE.MeshStandardMaterial)) return;
    const material = object.material;
    // Glass and translucent overlays do not block the light passing through them.
    if (material.opacity < 1 || (material instanceof THREE.MeshPhysicalMaterial && material.transmission > 0)) return;
    const geometry: THREE.BufferGeometry = object.geometry;
    const attr = geometry.getAttribute("position");
    if (!attr) return;
    let positions: Float32Array;
    if (attr instanceof THREE.BufferAttribute && attr.array instanceof Float32Array && attr.itemSize === 3) {
      positions = attr.array.slice();
    } else {
      positions = new Float32Array(attr.count * 3);
      for (let i = 0; i < attr.count; i++) p.fromBufferAttribute(attr, i).toArray(positions, 3 * i);
    }
    const indices = geometry.index?.array.slice() as Uint16Array | Uint32Array | undefined;
    // Project the entire reflected flux into the diffuse transfer, including
    // metal and the dielectric interface. The cosine-weighted mean of
    // Schlick's (1 - cos theta)^5 is 1/21. Only the remainder reaches the base.
    const ior = material instanceof THREE.MeshPhysicalMaterial ? material.ior : 1.5;
    const f0 = ((ior - 1) / (ior + 1)) ** 2;
    const interfaceMean = f0 + (1 - f0) / 21;
    const reflected = material.color.clone().lerp(new THREE.Color(0xffffff),
      (1 - material.metalness) * interfaceMean + material.metalness / 21);
    const surface = new Float32Array([...object.matrixWorld.elements,
      ...reflected.toArray(),
      ...material.emissive.clone().multiplyScalar(material.emissiveIntensity).toArray(),
      Number(object.castShadow), Number(material.side === THREE.DoubleSide), positions.length, indices?.length ?? 0]);
    meshes.push({ surface, positions, indices });
  });
  const header = new Float32Array([grid.width, grid.height, grid.depth, x, y, z, passes, lights.length / 13, REFLECTION_SIZE]);
  return { header, probes, lights: new Float32Array(lights), meshes };
}

export function sendLighting(worker: Worker, input: LightingInput) {
  const transfers: Transferable[] = [input.header.buffer, input.probes.buffer, input.lights.buffer];
  for (const mesh of input.meshes) {
    transfers.push(mesh.surface.buffer, mesh.positions.buffer);
    if (mesh.indices) transfers.push(mesh.indices.buffer);
  }
  worker.postMessage(input, transfers);
}
