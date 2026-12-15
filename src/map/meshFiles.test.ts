import * as THREE from "three";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { LayoutFormPart, RoomLayout } from "../gmcp/Room";
import { followMeshFile, forgetMeshFiles, loadMeshFile, meshFilesSettled, onMeshFileArrived } from "./meshFiles";
import { placeFramed } from "./mooFrames.fixture";
import { hullGeometry, parseMeshFile } from "./partShapes";
import { partFootprints } from "./roomLayout";
import { livingRoomLayout } from "./roomLayout.fixture";
import { buildRoomScene, disposeRoomScene, partGeometry } from "./roomScene";

/** A unit cube: vertex x + 2y + 4z at (x, y, z), its 12 triangles anticlockwise seen from outside. */
const CUBE = {
  verts: [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]],
  tris: [
    [0, 2, 3], [0, 3, 1], // bottom
    [4, 5, 7], [4, 7, 6], // top
    [0, 1, 5], [0, 5, 4], // south
    [2, 6, 7], [2, 7, 3], // north
    [0, 4, 6], [0, 6, 2], // west
    [1, 3, 7], [1, 7, 5], // east
  ],
};
const URL_A = "https://mongoose.world/cad/mesh/00000000000000aa.json";
const URL_B = "https://mongoose.world/cad/mesh/00000000000000bb.json";

/** A tetrahedron's corners plus a middle point: a hull that is not the box. */
const HULL: LayoutFormPart["hull"] = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [0.2, 0.2, 0.2]];

const part = (over: Partial<LayoutFormPart> = {}): LayoutFormPart => ({
  shape: "mesh", center: [0, 0, 0], size: [0.4, 0.3, 0.2], mesh: URL_A, tris: 12, hull: HULL, ...over,
});

const respond = (body: unknown, ok = true) => ({ ok, json: async () => body }) as unknown as Response;

/** The bounding box of `mesh` placed as the room places a part: basis columns, times size, at its centre. */
function placedBox(geometry: THREE.BufferGeometry, p: LayoutFormPart): THREE.Box3 {
  const basis = p.basis ?? [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const matrix = new THREE.Matrix4().makeBasis(...(basis.map((v) => new THREE.Vector3(...v)) as [THREE.Vector3, THREE.Vector3, THREE.Vector3]))
    .scale(new THREE.Vector3(...p.size)).setPosition(...p.center);
  geometry.computeBoundingBox();
  return (geometry.boundingBox as THREE.Box3).clone().applyMatrix4(matrix);
}

const rounded = (v: THREE.Vector3) => v.toArray().map((n) => Number(n.toFixed(6)) + 0);

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  forgetMeshFiles();
  // Offline unless a test answers.
  fetchMock = vi.fn(() => Promise.reject(new TypeError("offline")));
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  forgetMeshFiles();
});

describe("mesh files", () => {
  it("reads a good file and refuses a bad one", () => {
    expect(parseMeshFile(CUBE)?.tris).toHaveLength(12);
    expect(parseMeshFile({ ...CUBE, tris: [[0, 1, 8]] })).toBeUndefined();
    expect(parseMeshFile({ ...CUBE, tris: [[0, 1, -1]] })).toBeUndefined();
    expect(parseMeshFile({ ...CUBE, tris: [[0, 1, 1.5]] })).toBeUndefined();
    expect(parseMeshFile({ ...CUBE, tris: [] })).toBeUndefined();
    expect(parseMeshFile({ ...CUBE, verts: [...CUBE.verts.slice(1), [0, 0, 1.5]] })).toBeUndefined();
    expect(parseMeshFile({ ...CUBE, verts: [...CUBE.verts.slice(1), [0, 0]] })).toBeUndefined();
    expect(parseMeshFile(null)).toBeUndefined();
    expect(parseMeshFile([])).toBeUndefined();
  });

  it("draws the hull until the file arrives, then the file's triangles, stretched by size and turned by basis", async () => {
    fetchMock.mockResolvedValue(respond(CUBE));
    // Lying on its side: basis 1 points north, basis 2 up, basis 3 east.
    const p = part({ size: [0.4, 0.3, 0.2], center: [1, 2, 3], basis: [[0, 1, 0], [0, 0, 1], [1, 0, 0]] });
    const hull = partGeometry(p);
    expect(hull.userData.meshHull).toBe(true);
    // The hull's points: a corner tetrahedron, so it reaches the box's low corner and its three high faces' corners.
    hull.computeBoundingBox();
    expect(rounded((hull.boundingBox as THREE.Box3).min)).toEqual([-0.5, -0.5, -0.5]);
    expect(hull.getAttribute("position").count).toBe(12);
    await meshFilesSettled();
    const own = partGeometry(p);
    expect(own.userData.meshHull).toBeUndefined();
    // 12 triangles, each corner its own vertex.
    expect((own.index ? own.index.count : own.getAttribute("position").count) / 3).toBe(12);
    const placed = placedBox(own, p);
    // Size 0.4 along north, 0.3 up, 0.2 east, about (1, 2, 3).
    expect(rounded(placed.min)).toEqual([0.9, 1.8, 2.85]);
    expect(rounded(placed.max)).toEqual([1.1, 2.2, 3.15]);
    // Its faces face outward: the top's normals point along basis 3 in the unit box.
    const position = own.getAttribute("position"), normal = own.getAttribute("normal");
    for (let k = 0; k < position.count; k++) {
      if (position.getZ(k) > 0.49 && Math.abs(position.getX(k)) < 0.49 && Math.abs(position.getY(k)) < 0.49) expect(normal.getZ(k)).toBeGreaterThan(0.99);
    }
    for (let k = 0; k < position.count; k++) {
      // Every corner of a cube is on two faces at least; each face's normal points away from the centre.
      const n = new THREE.Vector3().fromBufferAttribute(normal, k), at = new THREE.Vector3().fromBufferAttribute(position, k);
      expect(n.dot(at)).toBeGreaterThan(0);
    }
  });

  it("swaps the file's triangles into a drawn part in place, freeing the hull, and says so", async () => {
    let answer: (r: Response) => void = () => {};
    fetchMock.mockReturnValue(new Promise<Response>((resolve) => { answer = resolve; }));
    const layout: RoomLayout = livingRoomLayout();
    layout.things = [{ ...layout.things[0], id: "#cad", lifetime: "cad-life", kind: "object",
      pose: { centre_m: [0, 0, 0.5], dimensions_m: [1, 1, 1], body_quaternion: [1, 0, 0, 0], box: true },
      form_parts: [part({ role: "body", label: "body", size: [0.8, 0.6, 0.4] })] }];
    const scene = buildRoomScene({ layout, placed: placeFramed(layout), youId: "#99" });
    const mesh = scene.things.get("#cad")?.children.find((c): c is THREE.Mesh => c instanceof THREE.Mesh);
    if (!mesh) throw new Error("no mesh part drawn");
    const hull = mesh.geometry;
    expect(hull.userData.meshHull).toBe(true);
    const freed = vi.fn();
    hull.addEventListener("dispose", freed);
    const arrived = vi.fn();
    const stop = onMeshFileArrived(arrived);
    answer(respond(CUBE));
    await meshFilesSettled();
    expect(mesh.geometry).not.toBe(hull);
    expect(mesh.geometry.userData.meshHull).toBeUndefined();
    expect(freed).toHaveBeenCalledTimes(1);
    expect(arrived).toHaveBeenCalledTimes(1);
    mesh.updateMatrixWorld(true);
    const drawn = new THREE.Box3().setFromObject(mesh).getSize(new THREE.Vector3());
    expect(rounded(drawn)).toEqual([0.8, 0.6, 0.4]);
    stop();
    disposeRoomScene(scene);
  });

  it("keeps the hull when the fetch fails, the answer is not 2xx, or the file is bad or does not fit", async () => {
    const outcomes: Array<() => Promise<Response>> = [
      () => Promise.reject(new TypeError("Failed to fetch")),
      async () => respond(CUBE, false),
      async () => respond({ verts: CUBE.verts, tris: [[0, 1, 99]] }),
      async () => ({ ok: true, json: async () => { throw new SyntaxError("not JSON"); } }) as unknown as Response,
      async () => respond({ ...CUBE, tris: CUBE.tris.slice(0, 11) }),
    ];
    for (const outcome of outcomes) {
      forgetMeshFiles();
      fetchMock.mockImplementationOnce(outcome);
      const mesh = new THREE.Mesh(partGeometry(part()), new THREE.MeshBasicMaterial());
      followMeshFile(mesh, part());
      const hull = mesh.geometry;
      await meshFilesSettled();
      await Promise.resolve();
      expect(mesh.geometry).toBe(hull);
      expect(mesh.geometry.userData.meshHull).toBe(true);
      expect(partGeometry(part()).userData.meshHull).toBe(true);
    }
  });

  it("fetches a URL once for every part that names it, and again only after a failed fetch", async () => {
    fetchMock.mockImplementation(async () => respond(CUBE));
    const geometries = [partGeometry(part()), partGeometry(part({ size: [1, 1, 1] })), partGeometry(part({ mesh: URL_B }))];
    expect(geometries.every((g) => g.userData.meshHull)).toBe(true);
    await meshFilesSettled();
    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([URL_A, URL_B]);
    // Kept: later parts and later rooms draw from memory.
    expect(partGeometry(part()).userData.meshHull).toBeUndefined();
    await loadMeshFile(URL_A);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    // A failed fetch is not kept: the next ask tries again.
    forgetMeshFiles();
    fetchMock.mockReset();
    fetchMock.mockRejectedValueOnce(new TypeError("offline")).mockResolvedValueOnce(respond(CUBE));
    expect(await loadMeshFile(URL_A)).toBeNull();
    expect((await loadMeshFile(URL_A))?.tris).toHaveLength(12);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("never throws for a hull that makes no solid, drawing the box instead", () => {
    const flat = hullGeometry(part({ hull: [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]] }));
    expect(flat.getAttribute("position").count).toBeGreaterThan(0);
    expect(() => partGeometry(part({ hull: undefined, mesh: undefined }))).not.toThrow();
  });

  it("is seen from above as the convex outline of its hull points across the box", () => {
    const [{ footprint }] = partFootprints({ ...livingRoomLayout().things[0], kind: "object",
      pose: { centre_m: [1, 2, 0.5], dimensions_m: [1, 1, 1], body_quaternion: [1, 0, 0, 0], box: true },
      form_parts: [part({ center: [0, 0, 0], size: [0.4, 0.2, 0.2] })] });
    if (footprint.type !== "polygon") throw new Error("mesh seen as an ellipse");
    // The tetrahedron's corners seen from above: a right triangle from (0.8, 1.9) east to 1.2 and north to 2.1.
    const points = footprint.points.map(([x, y]) => [Number(x.toFixed(6)), Number(y.toFixed(6))]);
    expect(points).toHaveLength(3);
    expect(points).toEqual(expect.arrayContaining([[0.8, 1.9], [1.2, 1.9], [0.8, 2.1]]));
  });
});
