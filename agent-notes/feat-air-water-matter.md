# Air, water and what matter does, drawn as the MOO sends it

## Goal

Q, 2026-12-25: "There is so much more we can do, remember, using MOO as semantic source of truth", then "All five, in
order": air, standing water, what lies on things, damage, heat. The MOO half and the whole task's state are in the
Mongoose hub's `agent-notes/visually-incredible.md`. This branch ends in one pull request; merging it waits for Q.

Plan: "All five, in order" (Q, 2026-12-25)

- [x] 1. Air: draw `weather.fog_per_m` and `smoke_per_m` (`src/map/air.ts`). `npx vitest run src/map/air.test.ts src/map/roomPost.test.ts` Done when both pass, and fog and smoke are seen in an off-screen picture and committed. Evidence: 12 tests pass; clear, foggy, clear and smoky rooms drawn side by side.
- [x] 2. Standing water: draw `things[].pool` (`src/map/pools.ts`). `npx vitest run src/map/pools.test.ts` Done when it passes on the packet the MOO sent, and puddle, ice, mud and stream are seen in off-screen pictures and committed. Evidence: 5 tests pass; all four drawn, thin ice corrected from white to clear.
- [x] 3. What lies on things: draw `things[].deposits`. `npx vitest run src/map/deposits.test.ts` Done when it passes on a packet the MOO sent, and a wet and a dusty surface are seen in a picture. Evidence: 4 tests pass on three sent packets; dust, wet and frost drawn on half of each of three boxes.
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

- Deposits: how much of a surface one hides is `$surfaces`' optical law (`deposit_optics`: m2/kg by species and phase, already
  used for light through panels). The MOO sends that share; the client does not work out its own.
- MOO side of step 3: `$surfaces:deposit_optical_depth` and `deposits_shown` are live; `$gmcp_room:layout_deposits` puts
  `deposits` on each thing and on the room; `surface_deposit_changed` is what tells the client of a change.
- The client paints a patch on whatever of the thing faces the patch's normal inside its corners, not as a flat sheet: the
  MOO's patch lies on the thing's bounding box, which floats above a chair's seat.

- Step 3's client half is `src/map/deposits.ts` (1,004 tests in map, stores, gmcp and the 3D view pass). Coated materials are
  copies, so what lies on one thing never shows on another that shares its material.

## Surprises

- `$surfaces:deposit_geometry` put a room's own dust in the wrong place: a room's frame is centred, but the patch began at
  0,0, and an unconfigured room used the outside of its ceiling (or a wall, when taller than wide). Fixed at that verb.
- Half of all deposit patches in the MOO are strays of recycled things (issue 1769, filed; not part of this work). They are
  not drawn.
- Room frames: `$surfaces` 51/51 after the fix; the five Selene rooms' stored corners corrected.

## Next step

The first open step above.
