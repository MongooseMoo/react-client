# Animals that move by the parts of their own forms

## Goal

Step 5 of Q's plan of 2026-12-25 (movements sent by the MOO, no lists in the client): a horse walks, a bird beats its wings, a snake slithers and a cat wags its tail, each by the parts of its own form.

Plan: "welp, plan it", then "Make it so!" and "fully, pr/merge too" (Q, 2026-12-25)

- [x] Draw and move bodies by their own parts, with tests. `npx vitest run src/map/formFigure.test.ts src/map/roomScene.test.ts src/map/figureAction.test.ts` Done when they pass. Evidence: 108 tests in the six touched files pass, tsc clean.
- [x] Contact sheets of live animals' movements. `node gsheet.mjs` Done when a horse walks and gallops, a snake slithers and a cat walks and wags without a part coming loose, looked at. | Evidence: two sheets drawn from live samples and looked at: horse, cat, snake, bird, rabbit, wolf.
- [x] Every animal form looks like its animal. `render` of each. Done when the forms agent's list is complete and looked at. | Evidence: contact sheets of 41 forms looked at, then renders of the hedgehog, boar, long-tailed bird, cinder drake and hatchling dragon after their last changes.
- [x] Live check with two guests. `node live4.mjs` Done when a live animal is seen moving in the headless client. | Evidence: in the headless client the alley cat is drawn as a cat, its legs walk on the packet's keys, and it was carried to each position the game sent.
- [x] `docs/room-layout.md` says `at`, `on`, `with`. `grep -n "Room.Action" docs/room-layout.md` Done when it matches the code. | Evidence: the added paragraph read against `ActionMotion` and its check in `src/gmcp/Room.ts`; names, optionality, the unit box and rotation vector agree.
- [x] Pull request, checks, merge, deploy. `gh pr checks --watch` Done when merged and the served client has it. | Evidence: PR 358 merged, its master run succeeded, and the 3D room file served by client.mongoose.world has the code that reads `with`.
- [x] Changelog. `post_changelog` Done when read back from the archive. | Evidence: message 2527, "Animals walk, fly and slither with their own bodies", returned as stored.

## State

- `src/map/formFigure.ts`: `ownForm` tells a body with a form of its own from one on the human skeleton; `FormFigure` turns its parts by role.
- `src/map/roomScene.ts`: `Builder.formParts` draws the parts of things and of such bodies.
- `src/map/motion.ts`: `partAt` and `MotionLayer`, taken out of `figureAction.ts` so both kinds of figure share them.
- `src/gmcp/Room.ts`: a movement's row may have `at` (hinge in the part's unit box), `on` (what carries it) and `with` (parts that move as one with it).

- Contact sheets come from the live game: a headless guest is sent each animal's parts and movement as one line, a script takes them out of its stream, and `buildRoomScene` with `FormFigure` draws eight moments of each round.

- Looked at so far, drawn from live samples: horse (walk, gallop), cat (walk, wag), snake, bird, rabbit, wolf. No part came loose. The snake's whole body swung from its head; that was corrected in the MOO (`$mw_body:form_motion`) and looked at again.
- `docs/room-layout.md` describes `at`, `on` and `with`.
- Live, in Warriors Alley (day, 14 by 4 m): the alley cat is drawn from its own form, and its journey's packet arrives with legs, neck, skull and tail. Pictures of it walking still to be taken: the script must take them after the packet has come (three tries took them before the walk began). `travel_to` takes floor coordinates (`:coordinates()`), not `:position_m()`.
- Seen live: the cat's legs walk on the packet's keys, but in a 20 s walk the game sent its position only once or twice (`Room.LayoutUpdate`), so it walks on the spot and then jumps. `roomGlide.ts` expects a position about every metre. The journey commits every step and each commit publishes; the MOO was so slow at the time (a 7 s eval took over a minute, 18:43 MST) that steps were skipped. The walk jumps because the game runs behind, not because of the drawing: a 0.3 s wait in the MOO took 2 to 13 s. Another session works on that lag.

## Decisions and why

- A hinge comes in its part's own box, because a snake's sections change place while it travels.
- A click on an animal picks the animal, not one of its parts.
- Do not merge before every animal form in the game looks like its animal (`agent-notes/animal-forms.md` in the mongoose hub), since this change draws them from those forms.

- Pull request 358 merged 2026-12-26T02:58:49Z after its check passed; the deploy run on master was started then.

## Next step

The first open step of the plan. Then steps 6 (set and tested in the MOO, changelog to post) and 7 (delete `thingForm`) of Q's plan, in the hub's `agent-notes/action-animation.md`.
