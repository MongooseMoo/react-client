# Open-air rooms, warm light and light through doorways

Goal: Q, 2026-12-24, "Please make the world visually incredible, everywhere?" This is the client half. The full record is the Mongoose hub's `agent-notes/visually-incredible.md`.

State: committed on this branch, 30 tests of the light units pass, `tsc` and `biome` clean. Q ordered the push and pull request on 2026-12-24.

What it does
- A room's open sides show sky, and natural ground runs to the horizon.
- A bright lamp's glow is capped where half floats end; before, it drew black.
- Light colour adapts per light, so warm light keeps wood brown (`agent-notes/fix-warm-light-colours.md`).
- `Room.Layout` light may carry `openings` (light through doorways) and `fill_lux`; the game already sends both. Without this branch a room lit only from the next room draws nearly black.

Decisions: one pull request for the whole branch; never stacked.

Next step: checks green and merged. Then move the revision the picture tool uses (`ops/executables/scene_render`) to it and rebuild on the host.
