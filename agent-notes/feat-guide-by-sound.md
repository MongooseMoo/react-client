Plan: "do the guidance one", then "yup push 'em", "pr 'em"

- [x] The next exit calls while the map guides, with tests: `npx vitest run src/guideCall.test.ts src/gmcp/Client/Media.earcon.test.ts`. Done when they pass and `npx tsc --noEmit` is clean. | Evidence: 12 passed, tsc exit 0.
- [x] Try it live: `node guide-live.mjs`. Done when a guest is guided home by calls from each exit in turn. | Evidence: calls from Toobj Square's east exit, then George Street's north exit, then none after "Arrived at The Parlor."
- [x] Open the pull request: `gh pr create --repo MongooseMoo/react-client`. Done when it is open. | Evidence: PR 349.
- [ ] Follow its checks: `gh pr checks 349 --repo MongooseMoo/react-client --watch`. Done when every check passes.

# Guidance you follow by sound

## Goal

Q, 2026-12-22: "do the guidance one", from the idea "The next exit could also call to you from where it is, so you walk towards it. The client can already play an exit's sound at a position."

Done is: built, tested, tried on the live server, committed. A push or pull request waits for Q's order.

## State

Branch `feat/guide-by-sound`, worktree `C:\Users\Q\code\react-client-guide-sound`, from origin/master. Its `node_modules` is a junction to the main checkout's: remove the junction itself before removing the worktree.

Done: `src/guideCall.ts` and its test, `playGuideCall` and `stopGuideCall` in `src/gmcp/Client/Media.ts`, started in `src/createConfiguredClient.ts`. The 12 tests in `src/guideCall.test.ts` and `src/gmcp/Client/Media.earcon.test.ts` pass, and `tsc --noEmit` is clean.

Live, as a guest on this branch's dev server: guided from 21 m off the way out of Toobj Square, the calls came from 4 m away towards the exit, kept pace as the guest walked, moved to the next exit on George Street, and ended in the Parlor.

## Decisions and why

- The sound is the exit's own earcon from `Room.Info` (`earcons`, same keys as `exits`), which the server already places at the doorway (`$gmcp_room:info_data`, `$sh:earcon`). An exit with none gets a tone at its doorway from `Room.Layout`, as pointing does (`src/lookAlong.ts`). No server change.
- The call repeats every 3 seconds while guidance waits for the player to take the step, and moves to the next exit when the room changes. The Map tab's Stop button ends it with the guidance.
- It is silent while Pause sounds is on (`MediaService.paused`) and while the room is surveyed by ear, whose exits use the same sound. It has its own media key, so an Interact mode earcon does not cut it off, or the reverse.
- An automatic walk does not call: the player is not finding the way.

## Surprises

- Live, every exit of the Parlor (#4241), George Street (#3510), the Second Floor Landing (#4243) and the Dining Room (#6285) sends an earcon, all the same short interface sound, 3.6 to 5.1 m from the room's middle. It fades with the inverse distance model from 1 m.
- The map keeps short exit names ("n") and `Room.Info` the server's own ("north"), so the two are matched with `normalizeDirection`.

- First live run (Parlor, George Street, Toobj Square and back): the guidance words, the repeats, the change to the next exit, the silence while paused and the end on arrival all worked, and only the typed moves were sent. On George Street, facing east with the exit north, the left speaker was louder (0.023 against 0.009).
- Some calls measured 0 on both sides though the client said they played. In a silent stretch of the rerun the headless browser's audio clock stood still (`currentTime` 33.37 throughout, state "running"). The same calls were heard in the run after it. Why that clock stops is not known.
- Toobj Square (#442) is 50 m across with exits 22.5 m from its middle, so a call from the far side would be very faint. A call therefore comes from the exit's true direction but from at most 4 m away. The cost: beyond 4 m it does not get louder as the player nears.
- Web Audio positions have the game's x negated: game (x, y, z) is (-x, z, y).

## Next step

Q ordered the push and pull request on 2026-12-22 ("yup push 'em", "pr 'em"). PR 349 is open: get its checks green. Merging waits for Q.
