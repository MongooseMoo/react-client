# Animals that move by the parts of their own forms

## Goal

Step 5 of Q's plan of 2026-12-25 (movements sent by the MOO, no lists in the client): a horse walks, a bird beats its wings, a snake slithers and a cat wags its tail, each by the parts of its own form.

Plan: "welp, plan it", then "Make it so!" and "fully, pr/merge too" (Q, 2026-12-25)

- [x] Draw and move bodies by their own parts, with tests. `npx vitest run src/map/formFigure.test.ts src/map/roomScene.test.ts src/map/figureAction.test.ts` Done when they pass. Evidence: 108 tests in the six touched files pass, tsc clean.
- [ ] Contact sheets of live animals' movements. `node gsheet.mjs` Done when a horse walks and gallops, a snake slithers and a cat walks and wags without a part coming loose, looked at.
- [ ] Every animal form looks like its animal. `render` of each. Done when the forms agent's list is complete and looked at.
- [ ] Live check with two guests. `node live4.mjs` Done when a live animal is seen moving in the headless client.
- [ ] `docs/room-layout.md` says `at`, `on`, `with`. `grep -n "Room.Action" docs/room-layout.md` Done when it matches the code.
- [ ] Pull request, checks, merge, deploy. `gh pr checks --watch` Done when merged and the served client has it.
- [ ] Changelog. `post_changelog` Done when read back from the archive.

## State

- `src/map/formFigure.ts`: `ownForm` tells a body with a form of its own from one on the human skeleton; `FormFigure` turns its parts by role.
- `src/map/roomScene.ts`: `Builder.formParts` draws the parts of things and of such bodies.
- `src/map/motion.ts`: `partAt` and `MotionLayer`, taken out of `figureAction.ts` so both kinds of figure share them.
- `src/gmcp/Room.ts`: a movement's row may have `at` (hinge in the part's unit box), `on` (what carries it) and `with` (parts that move as one with it).

- Contact sheets come from the live game: a headless guest is sent each animal's parts and movement as one line, a script takes them out of its stream, and `buildRoomScene` with `FormFigure` draws eight moments of each round.

## Decisions and why

- A hinge comes in its part's own box, because a snake's sections change place while it travels.
- A click on an animal picks the animal, not one of its parts.
- Do not merge before every animal form in the game looks like its animal (`agent-notes/animal-forms.md` in the mongoose hub), since this change draws them from those forms.

## Next step

The first open step of the plan.
