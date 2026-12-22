Plan: "turn this into issues and make it happen"

- [x] Tests: `npx vitest run src/audio src/gmcp src/components src/stores src/App.test.tsx` and `npx tsc --noEmit`. Done when all pass. | Evidence: 1,659 tests passed and tsc printed nothing.
- [x] Try it live: `node mix-live.mjs`. Done when a guest's room fan arrives with a category, muting that category silences it, the list names what plays, and the room's cues play in turn and stop. | Evidence: heat pumps arrived as effects, muting effects took the output from 0.005 to 0, the list named each heat pump and its distance, and Stop ended the tour with the heat pumps still playing.
- [x] Publish: `git push`, `gh pr create`. Done when the PR is open and its checks pass. | Evidence: PR 346 opened; its checks passed after the lifecycle test's subscription count was corrected.
- [x] Merge: `gh pr merge`. Done when GitHub shows it merged and issue 325 closed. | Evidence: PR 346 merged and issue 325 closed.

# Sound levels, what is playing, and the room by ear (issue 325)

## Goal

Q: "turn this into issues and make it happen". Issue 325: a level for each kind of sound, saved mixes, quieter sound during review, a list of what is playing, and a tour of the room by its earcons.

## State

Built. The Sounds tab is last in the sidebar, so no other tab's number changed.

## Decisions and why

- The level multiplies each sound's own gain (`MediaService.applyLevels`). Effects, sends, chains and surround all come after that gain, so a level of zero silences them too. The written design (sounds-todo/06) has a bus for each category; this gives the same result with no second graph.
- The server removes `category` from every Play unless the client's EffectsSupport says `mixCategories` (`#1811:filter_media_effects`). The client now says it. The server calls a sound ambience only when its `ambient` property is set (`#3010:mix_fields`).
- A sound with no category, or one the client does not know, is under effects.
- Lowering during review multiplies the level and is never saved, so the player's own changes stand when review ends. Review means automatic reading is paused or the history search is open.
- Status cues keep their own levels in Preferences. The master volume and mute stay on the toolbar.

## Surprises

- `Client.Media.Play` already carries `source.ownerName` and `source.throughDoor`.
- The room fans arrive as effects, not ambience: their sounds do not have `ambient` set on the server. For them to follow the Ambience level the MOO has to set `ambient`, or `category` to "ambience", on those sounds.

## Next step

The first open box above.
