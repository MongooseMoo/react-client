# Draw things only from the forms the game sends

## Goal

Step 7 of Q's plan of 2026-12-25: count what relies on `FORM_BY_CLASS`, give those things real forms, delete it.

Plan: "Isn't there so much more we can do just fed from the MOO as semantics, no ugly maps?", "Make it so!" and "fully, pr/merge too" (Q, 2026-12-25)

- [x] Every thing the list drew has a form. Count of formless things of its classes in the MOO. Done when it is 0. | Evidence: 13,440 objects of the eleven classes counted, one formless (the generic old furniture), and it was given the bench form.
- [x] Delete the list and all it drew. `npx vitest run src/map/roomLayout.test.ts src/map/roomScene.test.ts src/components/RoomLayoutView.test.tsx` Done when they pass. | Evidence: 138 tests in the five files that draw things pass, tsc clean.
- [x] Look at the plan and the 3D view with live data. `node live5.mjs` Done when furniture is seen in both. | Evidence: the Cozy Living room (#358) seen by a headless guest: armchair, table, bookshelf, clock and a lit television in the dollhouse view, the same things as outlines in the plan.
- [x] Pull request, checks, merge, deploy. `gh pr checks --watch` Done when merged and the served client has it. | Evidence: PR 359 merged 2026-12-26T03:31:55Z after its check passed; client.mongoose.world serves a build without the class list.
- [x] Changelog. `post_changelog` Done when read back from the archive. | Evidence: message 2557, "What you see in the room view is what was built", returned as stored.

## State

- Gone: `thingForm`, `FORM_BY_CLASS`, `thingMeshes`, the plan's symbols (`formSymbol`), `nearestWall`, `frontDirection` and the client's own screen glow.
- A thing without `form_parts` is the plain boxes and spheres it takes up.
- `classes` stays on the wire: `thingKind` names a thing in words by it.

## Decisions and why

- The plan drew its symbols only for things without parts, so with forms on everything they were never drawn.
- A running television sends its own `light`, so the client need not invent a glow.

## Next step

None: all seven steps of the plan are shipped.
