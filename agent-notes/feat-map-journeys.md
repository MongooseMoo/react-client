Plan: "turn this into issues and make it happen"

- [x] Room search, landmarks, route previews, spoken guidance, retracing and nearest unexplored exits, with tests: `npx vitest run src/map/journeys.test.ts src/map/automap.test.ts src/map/mapGraph.test.ts src/components/MapPanel.test.tsx`. Done when they pass and `npx tsc --noEmit` is clean. | Evidence: 150 passed in those files, the store, sidebar and client configuration tests; tsc exit 0.
- [x] Try it live: `node journeys-live.mjs`. Done when a guest marks a room, walks away, previews the way back without anything being sent, and is guided back. | Evidence: saved the Parlor as home, walked south and west, and previewed "2 steps to The Parlor: east to George Street, north to The Parlor" with nothing sent. Guidance said each step and the arrival; the only commands sent were the typed east and north.
- [x] Publish: `gh pr create --repo MongooseMoo/react-client`. Done when the PR's checks are green. | Evidence: PR 345 opened, its checks passed.
- [x] Merge: `gh pr merge --repo MongooseMoo/react-client --merge`. Done when GitHub shows it merged and issue 323 closed. | Evidence: PR 345 merged and issue 323 closed.

# Routes, landmarks and retracing on the map (issue 323)

## Goal

The player can mark a room, hear the way to it before going, walk it themselves with the next direction spoken, go back the way they came, and find the nearest exits they have not tried.

## State

Branch `feat/map-journeys`, worktree `C:\Users\Q\code\react-client-journeys`. Built, tested and tried live.

## Decisions and why

- A landmark is a name on a room, saved in the character's map, so it stays with that character.
- Guidance and the automatic walk are one walk with one set of stops. Guidance says the next direction where the walk would send it.
- The trail is the way back: going back to the room before shortens it. It lasts until the page is reloaded or another character signs in.
- Retracing uses only exits the map has seen leading to the room before. Where there is none it stops, and any other known route is a separate choice.
- The list of unexplored exits leads to the last known room and never through the exit.

## Surprises

- The server can send Room.Info again for the room the player is still in. The automatic walk took that for a wrong arrival and stopped. It is now ignored unless the exit the walk needs has changed.
- Crossing one outdoor room on foot can take 60 seconds, and a guest does not always start in the Parlor.

## Next step

First open step above.
