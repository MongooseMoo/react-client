# Goal

Optimize the live Three.js room view and open a pull request against master.

## State

Implemented the shared animation frame after Q approved. Joint motion advances before drawing, the last drawn room's resources survive until its replacement draws, and each visible label uses one keyed lookup.

## Decisions and why

- `RoomLayout3D.tsx:241` draws synchronously on OrbitControls change. Wheel zoom updates controls then draws explicitly at lines 544–545. Coalesce visual changes into one pending animation frame. Keep input state updates immediate and use the latest camera, room, labels and selection when drawing.
- Audit first paint, resize, orbit, wheel, touch, keyboard, camera modes, layout, bodies, selection and bake completion as frame producers. Advance joint animation before drawing so the final pose appears and animation does not trail input by a frame. Cancel pending work on teardown.
- `RoomLayout3D.tsx:421` depends on drawing replacement materials before disposing the prior room. Preserve that lifetime across deferred and superseded frames and unmount.
- `placeVisibleLabels` searches the entire request list for each placed label. Reuse the per-id lookup already needed for projected anchors to avoid repeated scans while preserving label selection, priority and hit regions.

## Surprises

The lighting bake uses its own frame budget and signals completion. The preview has its own explicit rendering contract. A five-event wheel burst in the live component with the sample layout at 480 by 320 in headless Edge produced ten composer draws on master and one after this change. Synchronous composer draws fell from ten to zero. The regression test independently reproduced ten before the change.

## Next step

The regression covers the wheel burst, idle, bake completion, teardown and replacement before painting. Publish the branch and open the PR, then follow CI.

Reference: https://threejs.org/manual/pages/rendering-on-demand.html
