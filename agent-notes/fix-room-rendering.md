<!-- codex-stop: 01a2b3df-f345-7423-a753-11ec1a4c998f -->
- [x] Investigate the reported 3D failure in the deployed client | Evidence: Live guest and measured layout tested on Edge. Reproduced blank 3D views in WebGL 1 only mode. The specific report remains unidentified.
- [ ] Reproduce and repair confirmed defects, verify the result and deliver any fix through CI and merge
# Goal
Find out what failed after the two room lighting changes.
## State
Both client addresses serve the current merge. No matching GitHub or in-game report found yet. The deployed app with the measured Living Room snapshot rendered both Dollhouse and Your eyes with over 12,000 RGB colours each, and the renderer, worker, and WASM asset requests succeeded.
## Decisions and why
Exercise the deployed Room tab on a new browser profile with a live guest and the local measured layout, capturing console, worker and visible canvas evidence.
## Surprises
The guest starts in The Parlor (#4241). Its regular room ancestry, live #3964:layout_data lines 8 to 10 and a direct call returning 0 explain the missing controls there. As documented, only spatial rooms get a layout. George Street (#3510), immediately south, is spatial.
## Next step
Verify both views in CI and on the deployed app. The new browser test failed against the original production build. The first local Vite run timed out waiting for status. The diagnostic run recorded the handled startup exception and passed, and the final test passed without diagnostics. No timeout changes.
## Reproduction
On George Street, the server sent Room.Layout in 423 ms after Go south. The WebGL 2 browser displayed both views. The worker returned 19683 finite light coefficients and 523776 reflection values in about 70 ms. The street was dark with a lit patch on the ground. The audio fallback for an unavailable room effect is separate from the renderer.

In production with the measured Living Room, Edge --disable-webgl2 returned no WebGL 2 context but a WebGL 1 context. RoomLayout3D.tsx:220 accepted the latter. The call at line 258 then threw THREE.WebGLRenderer: Error creating WebGL context. Both 3D views showed zero canvases and zero status messages. This predates the worker. The original report has no room, browser or symptom yet.

Use the actual renderer startup result, removing the extra context probe. Test the reported exception and the two unsupported views, switching back to Plan, and normal rendering.
