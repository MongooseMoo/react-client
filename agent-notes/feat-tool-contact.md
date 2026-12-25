# The real tool in the hand, on the thing worked on

## Goal

Q, 2026-12-25: "Isn't there so much more we can do just fed from the MOO as semantics, no ugly maps?", then "Make it so!" and "fully, pr/merge too". This is the second of seven steps: somebody working is seen with the tool they use, its end on the thing they work on.

## Checklist

Plan: "Make it so!" (Q, 2026-12-25, to the seven-step plan in the hub's `agent-notes/action-animation.md`)

- [x] Draw the sent tool in the hand, pointing as sent, and put everything back: `npx vitest run src/map/toolInHand.test.ts`. | Evidence: 2 tests passed, 2026-12-25.
- [x] Leave out a tool that cannot be drawn: `npx vitest run src/gmcp/Room.test.ts`. | Evidence: 23 tests passed, 2026-12-25.
- [x] Look at it against the live game with two guests: `npm run build`. | Evidence: one live guest's headless browser on this build showed the other swinging a steel axe overhead and its head landing on the near edge of a block, and the hands empty afterwards; no page errors, 2026-12-25.

## Decisions and why

- The game works out where the hand must be for the tool's end to touch the work, because it knows the tool's size, the target's box and who can see what. The client only holds the tool and points it.
- `tool` has the shape of a held thing, so the code that draws held things draws it.
- The tool lying on the bench is hidden while the same tool is in the hand, so it is never seen twice.
- Without `tool` everything works as before, so the game and the client can be released in either order.

## Next step

PR, merge and the changelog, then the third step: everyday actions.
