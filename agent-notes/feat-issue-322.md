<!-- codex-stop: 01a2925a-52aa-79e2-9a13-6ae058f1dbe4 -->
- [x] Complete commands at the caret from current room data and server forms, with announcement, traversal and cancellation. | Evidence: commandEditing.test.tsx passes for quotes, selections, duplicate names, removals, alias forms, exits, status and nonmatches.
- [x] Read verb help and return to the selection for all responses. | Evidence: commandEditing.test.tsx passes for missing, ambiguous and normal replies including following a choice.
- [x] Search the character's history in both directions without sending or disturbing prefix recall. | Evidence: commandEditing.test.tsx passes for mixed case, older/newer, no match, cancellation, acceptance, Enter repeat, Up/Down and character switch.
- [ ] Verify the changed behavior, commit, push and open the PR for issue 322.
- [ ] Follow CI through merge and verify the issue and master.

# Goal
Finish issue 322 so a player can compose, check and recall a command without losing the draft.

# State
Read the issue, input.tsx, CommandHistory.ts, itemActions.ts and tests, roomContents.ts, the item, room, personal and help stores, HelpPanel.tsx, Help.ts, App.tsx, reservedShortcuts.ts and Keystrokes.ts. Nine new tests failed on master. All ten now pass. Added a production keyboard journey to scripts/check-accessibility.mjs.

# Decisions and why
Use the Room tab's joined targets and the item action syntax. Recompute on Tab so changes are visible when cycling. Keep the original selection for Escape. Use a native dialog for Ctrl+R history and Ctrl+F1 help so the command stays untouched. Share the Help tab's result display.

# Surprises
App handles Escape in capture. Excluded active command operations so cancelling one leaves sounds alone. Plain F1 belongs to games. A player surname and exit can share a prefix. Prefer exits for go, names for other arguments. Kept the sidebar lazy by extracting HelpResult.

# Next step
Publish and follow the PR checks through merge.
