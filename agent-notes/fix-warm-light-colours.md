# Warm light colours: adapt the lights, not the picture

Plan: "Please make the world visually incredible, everywhere"
- [x] Failing test first, `npx vitest run src/map/roomScene.test.ts -t "nearly white"`. Done when it fails on the old source. Evidence: lamp blue/red 0.099, wanted > 0.65.
- [x] Adapt every light's colour and remove the post pass, `npx vitest run src/map/roomScene.test.ts src/map/chromaticAdaptation.test.ts src/map/roomPost.test.ts src/map/roomBounce.test.ts src/map/sky.test.ts`. Done when all pass. Evidence: 105 passed.
- [x] Type check, `npx tsc --noEmit -p .`. Done when it exits 0. Evidence: exit 0.
- [x] Update the head comment of chromaticAdaptation.ts and the docs, `git diff --stat docs/room-layout.md src/map/chromaticAdaptation.ts`. Done when both describe adapted lights. Evidence: both rewritten.
- [x] Commit locally, `git log --oneline -1`. Done when the commit is at HEAD. No push, no PR. | Evidence: commit "Adapt each light to the eye instead of the picture" at HEAD.

## Goal
Warm light must not turn brown wood pink in the 3D views.

## Decisions and why
- Each light's colour goes through the room's CAT16 matrix before three.js draws it (`adaptedColour`); the post pass is gone.
- Night vision is unchanged: albedo times adapted light is what it saw before, as nearly as the new order allows.
- Grid lines, selection mark and tiny-figure rings are not light and are no longer tinted.
- Glow channels and the sky dome are capped at 60000 so they stay inside half floats.

## Surprises
- The wood test alone passes on the old source at the light stage: the pink came from the post step after it.

## Next step
Done. Pub and stables were drawn with it on 2026-12-24: wood is brown under warm lamps.
