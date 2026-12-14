import * as THREE from "three";
import type { LayoutFormPart } from "../gmcp/Room";
import { hullGeometry, type MeshFile, meshGeometry, parseMeshFile } from "./partShapes";

/**
 * Mesh parts' files (docs/room-layout.md, `mesh`). A file's URL names its content, so each is fetched once and kept
 * for as long as the page is open: `loading` holds the one fetch every part with that URL waits on, `settled` what
 * it gave (null for a file that is not a mesh file, kept too: the same URL will never give another). A fetch that
 * fails (no answer, or not 2xx) is forgotten once settled, so the next room drawn asks again.
 */
const loading = new Map<string, Promise<MeshFile | null>>();
const settled = new Map<string, MeshFile | null>();
const arrivedListeners = new Set<() => void>();

/** The mesh file at `url`: from memory, joining the fetch in flight, or fetched now. Null when it cannot be had. */
export function loadMeshFile(url: string): Promise<MeshFile | null> {
  if (settled.has(url)) return Promise.resolve(settled.get(url) ?? null);
  const inFlight = loading.get(url);
  if (inFlight) return inFlight;
  const fetched = (async () => {
    let response: Response | undefined;
    try {
      response = await fetch(url);
    } catch {
      response = undefined;
    }
    if (!response?.ok) {
      loading.delete(url);
      return null;
    }
    let file: MeshFile | null = null;
    try {
      file = parseMeshFile(await response.json()) ?? null;
    } catch {
      file = null;
    }
    settled.set(url, file);
    loading.delete(url);
    return file;
  })();
  loading.set(url, fetched);
  return fetched;
}

/** The mesh file at `url` if it has already arrived (and is one), else undefined. */
export function loadedMeshFile(url: string): MeshFile | undefined {
  return settled.get(url) ?? undefined;
}

/** Whether `file` is the one `part` names: as many triangles as the part says it has. */
export function meshFileFits(part: LayoutFormPart, file: MeshFile): boolean {
  return file.tris.length === part.tris;
}

/**
 * A mesh part's surface now: its own triangles when its file is here and fits, else the convex hull of its `hull`
 * points (`userData.meshHull`), its file asked for meanwhile. Never throws.
 */
export function meshPartGeometry(part: LayoutFormPart): THREE.BufferGeometry {
  const file = part.mesh ? loadedMeshFile(part.mesh) : undefined;
  if (file && meshFileFits(part, file)) {
    try {
      return meshGeometry(part, file);
    } catch {
      // Drawn as its hull.
    }
  }
  const hull = hullGeometry(part);
  hull.userData.meshHull = true;
  if (part.mesh) void loadMeshFile(part.mesh);
  return hull;
}

/**
 * When `mesh` shows a mesh part's hull, swaps in the part's own triangles once its file arrives, freeing the hull,
 * and tells `onMeshFileArrived`'s listeners so the picture is drawn again. Nothing changes when the file cannot be
 * had or does not fit, or when the hull has been freed (the room was drawn anew) or replaced by then.
 */
export function followMeshFile(mesh: THREE.Mesh, part: LayoutFormPart): void {
  const hull = mesh.geometry;
  if (part.shape !== "mesh" || !part.mesh || !hull.userData.meshHull) return;
  let freed = false;
  const onFreed = () => { freed = true; };
  hull.addEventListener("dispose", onFreed);
  void loadMeshFile(part.mesh).then((file) => {
    hull.removeEventListener("dispose", onFreed);
    if (freed || mesh.geometry !== hull || !file || !meshFileFits(part, file)) return;
    let geometry: THREE.BufferGeometry;
    try {
      geometry = meshGeometry(part, file);
    } catch {
      return;
    }
    // A surface material's grain (`markSurfaceGrain`) is one value for every vertex of a part: carried over.
    const grain = hull.getAttribute("surfaceGrain");
    if (grain) {
      const count = geometry.getAttribute("position").count;
      const one = Array.from(grain.array.slice(0, grain.itemSize));
      const values = new Float32Array(count * grain.itemSize);
      for (let k = 0; k < count; k++) values.set(one, k * grain.itemSize);
      geometry.setAttribute("surfaceGrain", new THREE.BufferAttribute(values, grain.itemSize));
    }
    mesh.geometry = geometry;
    hull.dispose();
    for (const listener of arrivedListeners) listener();
  });
}

/** Calls `listener` each time a mesh part's own triangles replace its hull; returns a function that stops it. */
export function onMeshFileArrived(listener: () => void): () => void {
  arrivedListeners.add(listener);
  return () => {
    arrivedListeners.delete(listener);
  };
}

/** Settles once every mesh file being fetched now has arrived or failed (and its parts have been swapped). */
export async function meshFilesSettled(): Promise<void> {
  await Promise.all([...loading.values()]);
}

/** Forgets every mesh file (for tests). */
export function forgetMeshFiles(): void {
  loading.clear();
  settled.clear();
}
