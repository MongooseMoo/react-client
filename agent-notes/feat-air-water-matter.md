# Air, water and what matter does, drawn as the MOO sends it

## Goal

Q, 2026-12-25: "There is so much more we can do, remember, using MOO as semantic source of truth", then "All five, in
order": air, standing water, what lies on things, damage, heat. The MOO half and the whole task's state are in the
Mongoose hub's `agent-notes/visually-incredible.md`. This branch ends in one pull request; merging it waits for Q.

Plan: "All five, in order" (Q, 2026-12-25)

- [x] 1. Air: draw `weather.fog_per_m` and `smoke_per_m` (`src/map/air.ts`). `npx vitest run src/map/air.test.ts src/map/roomPost.test.ts` Done when both pass, and fog and smoke are seen in an off-screen picture and committed. Evidence: 12 tests pass; clear, foggy, clear and smoky rooms drawn side by side.
- [x] 2. Standing water: draw `things[].pool` (`src/map/pools.ts`). `npx vitest run src/map/pools.test.ts` Done when it passes on the packet the MOO sent, and puddle, ice, mud and stream are seen in off-screen pictures and committed. Evidence: 5 tests pass; all four drawn, thin ice corrected from white to clear.
- [ ] 3. What lies on things: draw `things[].deposits`. `npx vitest run src/map/deposits.test.ts` Done when it passes on a packet the MOO sent, and a wet and a dusty surface are seen in a picture.
- [ ] 4. Damage: draw each part's sent damage. `npx vitest run src/map/damage.test.ts` Done when it passes on a packet the MOO sent, and the crumpled hatchback is seen in a picture.
- [ ] 5. Heat: draw glow from sent temperature light. `npx vitest run src/map/heat.test.ts` Done when it passes on a packet the MOO sent, and a hot thing is seen glowing in a picture.
- [ ] 6. Pull request. `gh pr checks <n> --repo MongooseMoo/react-client --watch` Done when one pull request is open and every check is green.

## Decisions and why

- The air is blended over the finished picture after the contact shadow, so fog hides the shadow too. GTAOPass writes to
  the other buffer and swaps, so the scene's depth is then in the composer's `writeBuffer`; reading it is no feedback loop.
- Smoke only darkens: the MOO's extinction figure for it (7,600 m2/kg) is soot's absorption.
- Pools are apart from the room's things, so rain filling a puddle does not bake the room's light again.
- Test fixtures are the MOO's own packets. The first pool tests used a made-up `circle` (a map; it is `[x, y, radius]`) and
  passed while every real round pool would have been dropped.

## Next step

The first open step above.
