<!-- codex-stop: 01a27695-c34c-7742-a2f3-ddc66317e1cf -->
- [x] Limit joint motion to the same host and fitting lifetimes. | Evidence: Substituting a different cabinet under the old id returned a motion step before the change. All 57 scene tests now pass including replacement host and drawer, normal motion and reduced motion.
- [x] Keep actual surface colours visible when framing a selected object. | Evidence: All 57 scene tests passed. Private Chromium captures of #29612 in the hub reports/visual-world-plan show blue fill in dollhouse-focus and exposed dark housing, dials and speaker cones in dollhouse-inspection. Frame, show whole and restore kept the draft intact. Panel widths 275, 913 and 275 at desktop. No sidebar horizontal overflow at 390 or 800.
- [x] Make room inspection, zoom and expansion usable with keyboard or pointer. | Evidence: RoomInfoDisplay and RoomLayoutView tests for focus, deliberate activation and expansion. RoomLayout3D tests exercise framing and reset.
- [x] Show the room geometry and opening state supplied by the MOO. | Evidence: Room scene tests cast rays inside and outside a clipped floor and measure its raised diagonal opening. Plan and description tests cover opening state.
- [x] Check the changed client paths and commit locally. | Evidence: Five view and geometry files passed 137 tests. The preview input file passed seven tests. Changes and this note travel together in the local commit.

# Goal
Let players find and inspect objects in the room and deliberately choose an action while keeping the transcript and command line available.

## State
Local branch for the client part of the hub's agent-notes/visual-world-plan.md. The preview lists primitive counts and the largest boxes in millimetres. A room outline change invalidates the scene even with no size change. New object lifetimes cannot use the body-only update path.

## Decisions and why
Keep the text-first default and the lazy 3D import. The server owns visibility, movement and construction. Preserve the existing map and command path.

## Surprises
The room fixture predates the current live forms. The projection now includes height_m, leaf, open_fraction and floor_outline. An older room still uses the rectangular fallback. A geometric opening does not imply permission to pass.

## Next step
Keep local. Player trials, device measurements, the separate mesh client work and publication are outstanding.
