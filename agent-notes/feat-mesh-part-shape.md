# feat/mesh-part-shape

## Goal

A new room-layout part shape, `mesh`, so models imported into the MOO from STL/3MF draw with their own
triangles (Q, 2026-12-14). Client side only; the MOO side (sending mesh parts, serving `/cad/mesh/` files) is
built separately.

## State

Done, PR open, not merged.

- `src/gmcp/Room.ts`: `mesh` in `LayoutPartShape` and `SHAPES`; fields `mesh`, `tris`, `hull`; validation in
  `shapeFieldsProblem` (URL `https://mongoose.world/cad/mesh/<16 lowercase hex>.json`, `tris` whole 1..20000,
  `hull` 4..64 points of fractions; `wall` and `bevel` refused there, `arc` and `round` by the existing checks).
- `src/map/partShapes.ts`: `parseMeshFile`, `meshGeometry` (verts placed in metres, then `finish` like the other
  built shapes), `hullGeometry` (three's `ConvexGeometry`, falls back to the unit box, never throws).
- `src/map/meshFiles.ts` (new): per-URL cache and shared in-flight fetch; `meshPartGeometry` (used by
  `partGeometry`); `followMeshFile` (swaps the file's geometry into a drawn `THREE.Mesh` in place, disposes the
  hull); `onMeshFileArrived` (so the 3D view redraws); `meshFilesSettled` (the preview page waits on it).
- `src/map/roomScene.ts`: `partGeometry` mesh branch; `followMeshFile` at both places part meshes are made
  (thing parts, worn/held parts).
- `src/components/RoomLayout3D.tsx`: redraw and shadow update when a mesh arrives.
- `src/map/roomLayout.ts`: `partSamples` uses the hull points, so the Plan footprint is their 2D convex hull.
- `src/preview/layoutPreview.ts`: waits for mesh files before baking light.
- `docs/room-layout.md`: the shape documented.
- Tests: `src/map/meshFiles.test.ts` (new), mesh block in `src/gmcp/Room.test.ts`.

## Decisions and why

- Fetching lives in its own module, not in `partGeometry`: `partGeometry` stays synchronous and returns the hull
  at once; the swap needs the `THREE.Mesh`, so `followMeshFile` is called where meshes are made.
- A swap is skipped if the hull was disposed first (the room was rebuilt), detected by the geometry's `dispose`
  event, so no geometry leaks onto a dead mesh.
- A bad file (parsed but invalid) is cached as bad forever, since the URL is content-addressed; a failed fetch
  (network error, non-2xx) is not cached, so the next room build asks again. The part keeps its hull either way.
- `tris` mismatch is checked per part, not per file, because the count is the part's claim.
- Vertex coordinates outside 0..1 (beyond 1e-6) make the file bad: the contract says fractions of the box.
- The mesh geometry goes through `finish` (creased normals at 40 degrees, built in metres) so it shades like the
  other shapes and stays right under uneven size.
- `markSurfaceGrain` puts a per-mesh constant `surfaceGrain` attribute on the hull; the swap copies it onto the
  new geometry so surface materials keep their grain.

## Surprises

- The repo's default branch is `master`, not `main`; the branch and PR are against `master`.
- Rendering is on demand (`requestDraw`) with `shadowMap.autoUpdate = false`, hence `onMeshFileArrived`.

## Next step

- See it live once the MOO sends mesh parts and mongoose.world serves `/cad/mesh/*.json` with CORS for
  client.mongoose.world.
- The bounced light (`lightRoom` probe bake) is baked with the hull and is not re-baked when the mesh arrives;
  re-bake on arrival if the difference shows.
