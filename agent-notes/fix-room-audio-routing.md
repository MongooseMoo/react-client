<!-- codex-stop: 01a24526-8c8f-7560-a661-bdceeb862482 -->
- [x] Import the server work into a local worktree | Evidence: the server and worktree copies of `src/audio/MediaService.ts` have the same Git blob hash.
- [ ] Open a pull request against master
- [ ] Verify the pull request CI checks pass

# Room audio routing

## Goal

Import the audio change from `mongoose@mongoose.world:~/agent-workspace/src/react-client`, test it, and open a React client PR.

## State

The source checkout has one working-tree change in `src/audio/MediaService.ts`. The new worktree starts at the same master revision and contains the matching file. The change disconnects a sound's named route before the effect bus is destroyed and restores its route when the chain is defined again.

## Decisions

Use a sibling worktree to preserve the primary checkout's local edits. Run the full checks on the PR and exercise the sound route across chain teardown and redefinition.

## Next step

Open the PR and watch the Node.js CI workflow.
