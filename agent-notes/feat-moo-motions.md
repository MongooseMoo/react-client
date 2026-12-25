# The game says how a body moves

## Goal

Q, 2026-12-25: "Isn't there so much more we can do just fed from the MOO as semantics, no ugly maps?", then "Make it so!" and "fully, pr/merge too". This is the first of seven steps: the client keeps no list that turns a word into a movement.

## Checklist

Plan: "Make it so!" (Q, 2026-12-25, to the seven-step plan in the hub's `agent-notes/action-animation.md`)

- [x] Delete the client's lists of socials, work, craft steps and movements, and draw what the game sends: `npx vitest run src/map/figureAction.test.ts`. | Evidence: 9 tests passed, 2026-12-25.
- [x] Check a sent movement before using it: `npx vitest run src/gmcp/Room.test.ts`. | Evidence: 23 tests passed, 2026-12-25.
- [x] Look at it against the live game with two guests: `npm run build`. Done when one guest's headless browser shows the other wave, saw and dig with the hands where the game sent them, and a smile moves nothing. | Evidence: two live guests in a headless browser on this build: a typed wave raised the right arm and swung the hand; a saw and a dig sent through the game's own `publish_action` moved both hands for their seconds and returned to rest; a typed smile arrived without a movement and changed no pixel; no page errors, 2026-12-25.

## Decisions and why

- The game sends where the middle of a hand goes, in the body's own frame, and the client bends the shoulder and elbow to get there. Joint angles would tie the game to this client's skeleton.
- A place beyond the arm is reached toward, never stretched to.
- An action without a movement draws nothing and leaves the last one going, so a smile does not stop somebody sawing.
- `Room.Action` without `motion` is still valid, so the game and the client can be released in either order.

## State

Built, committed and looked at live. The game's side is live. The Parlor, where guests arrive, is not drawn in 3D, so the look was in a private spatial room.

## Next step

PR, merge and the changelog, then the second step: the real tool in the hand, its end on the thing worked on.
