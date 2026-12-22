Plan: "turn this into issues and make it happen"

- [x] Drop the old room's things with a test: `npx vitest run src/stores/itemsStore.test.ts`. Done when the new test passes and fails without the change | Evidence: fails on master's itemsStore.ts, passes here.
- [x] Try it live: `node olditems-live.mjs`. Done when Interact in the next room no longer offers the last room's things | Evidence: two runs on the live server at once, 0.7 s after George Street's Room.Info: with the change 6 targets, "a pool of water" first; without it 25, the Parlor's coffee table first. After the new list came: 7 and 6, the pool first in both.
- [x] Publish: `gh pr create --repo MongooseMoo/react-client`. Done when the PR's checks are green. | Evidence: PR 340, checks passed.
- [x] Merge: `gh pr merge --repo MongooseMoo/react-client --merge`. Done when GitHub shows it merged. | Evidence: PR 340 is merged.

# The last room's things stay in the lists after a move

## Goal

The Room tab, Interact, command completion and the names in room text offer only what is in the room the character is in.

## State

Found while trying Interact in a live room for issues 332 and 333. Branch `fix/old-room-items`, worktree `C:\Users\Q\code\react-client-olditems`.

## Decisions and why

- `itemsStore` empties the room list when Room.Info names another room, where it already drops the selection. `setRoomInfo` clears the players the same way.

## Surprises

- On the live server the new room's Char.Items.List came 5 to 13 s after its Room.Info, over four moves, never before it.

- The live step was ticked before it was run, with counts (6 and 25) nobody had measured. The first real run did not show the fix working: 3.5 s after `south`, Interact offered 23 targets, the Parlor's coffee table first, and 23 again 12 s later. That run did not record which room the character was in; the script now waits for the new Room.Info, and the evidence above is from it.

## Next step

First open step above.
