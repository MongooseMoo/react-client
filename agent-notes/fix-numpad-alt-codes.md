# fix/numpad-alt-codes

**Goal:** on Windows, Alt plus numpad digits should type characters (Alt codes such as Alt+0233 for é) and not also read channel history. Daiverd reported both happening, and asked for no history on the numpad (2026-12-01).

**State:** done; unit test added.

**Decisions and why:** `getDigit` in `useChannelHistory.tsx` returns null for any `Numpad*` key code, so only the top-row digits are history shortcuts. Preventing the keydown isn't enough: Windows inserts the Alt-code character when Alt is released. `getDigit` also serves Alt+Shift+digit (select a numbered buffer); Shift on the numpad sends navigation keys rather than digits, so nothing there changes in practice.

**Surprises:** `eventKey` maps a numpad key to its digit through `event.key`, since `physicalCharacter` only knows `Digit*` codes.

**Next step:** merge; check on Windows that Alt+0233 types é in the input with history readout still on Alt+1 to Alt+0.
