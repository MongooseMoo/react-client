# Air, water and what matter does, drawn as the MOO sends it

## Goal

Q, 2026-12-25: "There is so much more we can do, remember, using MOO as semantic source of truth", then "All five, in
order": air, standing water, what lies on things, damage, heat. The MOO half and the whole task's state are in the
Mongoose hub's `agent-notes/visually-incredible.md`. This branch ends in one pull request; merging it waits for Q.

Plan: "All five, in order" (Q, 2026-12-25)

- [x] 1. Air: draw `weather.fog_per_m` and `smoke_per_m` (`src/map/air.ts`). `npx vitest run src/map/air.test.ts src/map/roomPost.test.ts` Done when both pass, and fog and smoke are seen in an off-screen picture and committed. Evidence: 12 tests pass; clear, foggy, clear and smoky rooms drawn side by side.
- [x] 2. Standing water: draw `things[].pool` (`src/map/pools.ts`). `npx vitest run src/map/pools.test.ts` Done when it passes on the packet the MOO sent, and puddle, ice, mud and stream are seen in off-screen pictures and committed. Evidence: 5 tests pass; all four drawn, thin ice corrected from white to clear.
- [x] 3. What lies on things: draw `things[].deposits`. `npx vitest run src/map/deposits.test.ts` Done when it passes on a packet the MOO sent, and a wet and a dusty surface are seen in a picture. Evidence: 4 tests pass on three sent packets; dust, wet and frost drawn on half of each of three boxes.
- [x] 4. Damage: draw each part's sent damage. `npx vitest run src/map/damage.test.ts` Done when it passes on a packet the MOO sent, and the crumpled hatchback is seen in a picture. Evidence: 4 tests pass on two sent packets; the hatchback drawn beside a whole one, bodywork dented and glass cracked.
- [x] 5. Heat: draw glow from sent temperature light. `npx vitest run src/map/heat.test.ts` Done when it passes on a packet the MOO sent, and a hot thing is seen glowing in a picture. Evidence: 4 tests pass on the sent rack; it is drawn red-hot beside a cool one.
- [x] 6. Pull request. `gh pr checks <n> --repo MongooseMoo/react-client --watch` Done when one pull request is open and every check is green. Evidence: pull request 354 open, tests and production build pass, mergeable.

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

- Step 4, MOO: harm no part recorded (612 things, the hatchback among them) lies over the whole form by each part's volume
  share (`form_part_damage`; never on living bodies, whose wounds are the record). Mending one part then writes the record.
  Sent as `damage` on the thing: `state`, `fraction`, `burnt` (thermal share) and `parts` (role to fraction).
- Step 5, MOO: `glow` on the thing: `kelvin` and `luminance` from `$physics:thermal_light` on a square metre. The material
  engine announces `glow_changed` when a temperature crosses one of `$craft.glow_colours`' bands; cold things cost one compare.
- Damage and glow are overlays like deposits (one painter, `src/map/matter.ts`), so a hit does not rebuild the room.

- MOO half of steps 4 and 5 is live: `$gpo:damage_shown`, `$material_engine:glow_of`, sent by `$gmcp_room:layout_body_data`
  as `damage` and `glow`; `$gmcp_room:queue_look` resends a thing two seconds after a hit, a repair or a change of glow.
  Tests there still to write, and the client half after them.

- Each sent material carries its measured `ductility` (176 of 674 profiles have one): under 0.05 it cracks, else it dents;
  a woven surface tears. The engine already calls under 0.05 brittle (`tube_limits`, `shell_limits`).
- `$gpo:recover` and `settle_damage` announce `damage_eased` when the damage word changes, so a mending thing is resent.

- MOO tests written and passing: `$gpo:test_damage_shown`, `$material_engine:test_glow_changed`,
  `$gmcp_room:test_layout_damage_glow`. Client: `deposits.ts`, `damage.ts` and `heat.ts` each make one shader layer, and
  `matter.ts` lays them on a copy of a mesh's material and takes them off again.

- Client half of steps 4 and 5 written (`matter.ts`, `damage.ts`, `heat.ts`, tests on `battered.fixture.json`, the MOO's
  own packets of #42951 and #16521). Next: pictures of the car and the hot rack, docs, commit.

- State, 2026-12-25: pull request 354 is open and green; merging waits for Q. After the merge: move `REV` in the ops
  `scene_render`, install and copy both files live, and publish the changelog for fog, water, dust, damage and heat.
- Real rooms, 2026-12-25: the garden's fog matches its `look`. Mill Road under full cloud drew black, with or without this
  branch: `$gmcp_room:layout_light` left cloud-scattered moonlight and the night sky's glow out of `sky.diffuse_lux`.
  Fixed in the MOO (`test_layout_light_adds_up`); the road is now grey under cloud, with the crumpled car on it.

## Surprises

- `$surfaces:deposit_geometry` put a room's own dust in the wrong place: a room's frame is centred, but the patch began at
  0,0, and an unconfigured room used the outside of its ceiling (or a wall, when taller than wide). Fixed at that verb.
- Half of all deposit patches in the MOO are strays of recycled things (issue 1769, filed; not part of this work). They are
  not drawn.
- Room frames: `$surfaces` 51/51 after the fix; the five Selene rooms' stored corners corrected.

## Next step

The first open step above.
