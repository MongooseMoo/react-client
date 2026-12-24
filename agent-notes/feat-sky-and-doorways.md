# The sky, the weather and the next room, as Mongoose sends them

## Goal

Q, 2026-12-24, "Go!" to: ground stops where Mongoose says the place stops; Mongoose sends clouds, rain, snow, stars and
planets and the client draws them; Mongoose sends what can be seen of the next room through a doorway and the client
draws it. (Planting, the third of the four steps, is work in the game, not here.) A pull request is opened; it is merged
only on Q's word.

Rule for this branch: Mongoose supplies the semantics. The client gives a drawn shape to what is sent and adds nothing
to the world.

Plan: "Go!" (Q, 2026-12-24), to the four steps under Goal.

- [x] Remove the ground drawn on to the horizon: `npx vitest run src/map/roomScene.test.ts`. Done when the floor's extent is the room's size. Evidence: test "ends the ground where the room ends" passes.
- [x] Read and draw `light.sky.clouds`, `bodies`, `stars`, `weather` and `Room.Weather`: `npx vitest run src/map/weather.test.ts`. Done when its tests pass and `npx tsc --noEmit -p .` is clean. Evidence: 971 tests in src/map, src/gmcp and src/stores pass, tsc clean.
- [x] Look at real skies: `node scripts/preview-layout.mjs`. Done when pictures of an overcast yard, a partly cloudy path, a rainy yard and a starry night have been looked at and any fault fixed. | Evidence: eight pictures looked at; a brown night sky and square snowflakes fixed and drawn again.
- [x] Draw the next room through its doorway from what is sent: `npx vitest run src/map/nextRoom.test.ts`. Done when the test passes and a picture shows it. | Evidence: 6 tests pass, tsc clean; pictures of four live places looked at, and the next room's walls showing at the corners fixed and two drawn again.
- [x] Say all of it in the contract: `git diff origin/master -- docs/room-layout.md`. Done when every new field is described and `terrain` is gone. | Evidence: clouds, bodies, stars, `weather`, Room.Weather and Room.Beyond described; no `terrain` left in the file.
- [x] Open the pull request: `gh pr create`. Done when CI is green on it. | Evidence: pull request 353; "Tests and production build" passed.

## State

Built, tested (3,869 tests) and pushed; pull request 353 open, CI green, merged only on Q's word. The planting step
goes on meanwhile in the game (hub note `agent-notes/visually-incredible.md`, step 3). After the merge: move ops'
`scene_render` pin to the merge and `--install`, then a changelog entry for the sky, weather and doorway view.

Next room (`src/map/nextRoom.ts`): it stands one wall's thickness back where the rooms touch, since walls are drawn
outside a room's size; `Room.Beyond` {num, room_lifetime, beyond: [{exit, at, layout}]} goes to
the store beside the layout. From Your eyes only, each next room is built by `buildRoomScene`, stood at `at`, exposed as
the room you are in, and lit evenly at its own sent lux, without its lamps: a three.js light would light both rooms. Its wall
on the shared side is left out where your room has walls. Test inputs from the live world: host
`files/beyond-{salle,shed,passage,square}.json`.

`src/map/sky.ts`: clouds (noise over the dome that covers the sent share, sharing out the sent light between cloud and
gap), discs with phase for bodies 0.1 degree wide or more, points for the rest and for stars, all in physical units.
`src/map/weather.ts`: rain and snow, counted by Marshall and Palmer 1948 and Gunn and Marshall 1958.
`lightLooksChanged` (`src/map/lightUnits.ts`): the light is baked afresh only when it looks different from the light last
baked, so the creeping sun and stars do not rebuild the room every minute.
`feat/action-animation` (another session) changes `roomScene.ts`, `roomStore.ts` and `Room.ts` too; whichever merges
second takes the other's side in.

## Next step

Pictures.
