# Goal

Keep the room's static scene and lighting bake across occupant-only changes, and suppress identical full snapshots.

## State

Implementation in the independent react-client-occupant-lighting worktree based on master. The room store compares decoded snapshots. The room view retains unchanged occupant meshes and labels, removes departed people and adds arrivals with the current environment.

## Decisions and why

The capture excludes people but includes real light sources. Check room identity, dimensions, finishes, exits, room light, placed sources, and static things before reusing that capture. Start from master so this work does not depend on the open first-paint PR.

## Surprises

Figure geometry belongs to a shared cache. Retain geometry still in use when a different figure leaves, and give each person's disposable materials an independent lifetime.

## Next step

The focused room scene and component tests passed. In a headless Edge replay an identical snapshot, departure and arrival during baking kept one lighting capture and the same wall and unchanged person's mesh. After the bake finished, a second departure and arrival retained its environment. Adding, moving, then removing a lamp took the capture count from one to four. Publish the PR, follow CI, and merge the checked head.
