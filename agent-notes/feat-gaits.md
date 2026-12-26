# Legs that step with the footsteps

## Goal

Q, 2026-12-25: "Isn't there so much more we can do just fed from the MOO as semantics, no ugly maps?", then "Make it so!" and "fully, pr/merge too". This is the fourth of seven steps: somebody travelling is seen walking, running, wading, swimming or crawling, each foot landing when its step is heard.

## Checklist

Plan: "Make it so!" (Q, 2026-12-25, to the seven-step plan in the hub's `agent-notes/action-animation.md`)

- [x] Bend the legs, keep a planted foot where it is, and go on under a gesture and over a changed scene: `npx vitest run src/map/gait.test.ts`. | Evidence: 5 tests passed, 2026-12-25.
- [x] Leave every other action as it was: `npx vitest run src/map/figureAction.test.ts src/map/toolInHand.test.ts`. | Evidence: 11 tests passed, 2026-12-25.
- [x] Look at every gait: `npx tsc --noEmit -p .`. | Evidence: all six sample gaits drawn at eight moments each with this code, side on; walking, running, swimming, crawling, crawling on the forearms and scooting read as themselves, 2026-12-25.

## Decisions and why

- The game sends one gait for a whole journey, on the journey's own step clock, not a message for every step. The client keeps the rhythm.
- A gait and a gesture are two layers. The gesture is laid over the gait part by part, so somebody can wave while walking.
- A crawler was drawn on their back, because every `reclining` figure was laid face up. The sent frames say which way the trunk faces, so the figure is now laid the way they say (`lay` in `bodyFrames.ts`). The same matrix puts a figure seated behind its spot together.
- The hips do not sink the whole way at the longest reach. The foot is then up to 2 cm off the floor as it lands and lifts, and the walker does not bob.

## Next step

PR, merge, deploy. Then the game subscribes the room package to the travel events, so older clients never see arms twitch, and the changelog goes out.
