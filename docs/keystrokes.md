# GMCP Package: `Client.Keystrokes`

The server gives the player keys for what they are doing right now: a cursor and "place tile" while
seated at a Scrabble board, "scan" and "status" while manning a helm console. Each key sends an
ordinary command, the same one a player without this package would type.

Keys come in **layers**. A layer belongs to one thing in the world (a game, a console) and lives only
while the player is using it. The server sends the layer when the player starts and removes it when
they stop. The client keeps the player in charge: it says when keys arrive and leave, lists them,
lets the player change them, and never lets a layer stop them typing.

Interact mode (below) uses keys mode for its own keys and can start with no layer at all.

## Messages from the server

### `Client.Keystrokes.Layer`

Adds a layer, or replaces the layer with the same `id`.

```json
{
  "id": "#4936",
  "label": "Scrabble",
  "modal": true,
  "bindings": [
    {"key": "ArrowLeft", "modifiers": [], "command": "press left on #4936", "label": "Cursor left"},
    {"key": "p", "modifiers": [], "command": "press p on #4936", "label": "Place the selected tile"},
    {"key": "s", "modifiers": ["ctrl"], "command": "status", "label": "Ship status", "autosend": false}
  ]
}
```

| Field | Meaning |
|---|---|
| `id` | Any string; the server uses the object number. Unique per layer. |
| `label` | What the layer is, for announcements and the key list. |
| `modal` | `true` when the layer uses keys that normally type text. See "Keys mode". Default `false`. |
| `bindings[].key` | A [`KeyboardEvent.key`](https://developer.mozilla.org/docs/Web/API/UI_Events/Keyboard_event_key_values) value (`a`, `7`, `ArrowLeft`, `F2`, `Enter`). Case-insensitive. Aliases: `left`, `right`, `up`, `down`, `esc`, `space`, `del`. |
| `bindings[].modifiers` | Any of `shift`, `ctrl` (alias `control`), `alt` (alias `option`), `meta` (alias `cmd`). Must match exactly. |
| `bindings[].command` | The command to send. `%1`…`%9` and `%*` take words from the input box, as below. |
| `bindings[].label` | What the key does, in a few words. Required. |
| `bindings[].autosend` | `true` (default) sends at once; `false` puts the command in the input box for the player to finish. |

### Axes and pad buttons

A layer may also carry `axes`: controls with a range, such as a flight stick's pitch and bank or a
throttle. A game controller moves them (see "Game controllers" in Preferences > Keys). The server says
what each axis is and which ordinary command carries its value, so a player without a controller can
type the same command.

```json
"axes": [
  {"name": "pitch", "label": "Pitch", "min": -20, "max": 20, "step": 1, "unit": "degrees", "centre": "zero", "command": "stick {pitch} {bank}"},
  {"name": "bank", "label": "Bank", "min": -45, "max": 45, "step": 5, "unit": "degrees", "centre": "zero", "command": "stick {pitch} {bank}"},
  {"name": "throttle", "label": "Throttle", "min": 0, "max": 100, "step": 10, "unit": "per cent", "centre": "hold", "command": "throttle {throttle}"}
]
```

| Field | Meaning |
|---|---|
| `axes[].name` | Unique in the layer. `{name}` in a command is replaced by this axis's value. |
| `axes[].label` | What the axis is, for speech and the controller assignment. |
| `axes[].min`, `axes[].max` | The values the command accepts. |
| `axes[].step` | The value is rounded to a multiple of this before it is sent. |
| `axes[].unit` | Said after the value. |
| `axes[].centre` | `zero`: a sprung control. Its value follows the control's position and goes back to 0 when it is let go. `hold`: the value stays where it was left; pushing a sprung stick moves it up or down at a rate (half its range a second at full deflection). |
| `axes[].command` | Sent with every `{name}` in it filled with that axis's current value. Several axes can share one command (pitch and bank both go in `stick`). |
| `axes[].value` | Optional, for a `hold` axis: its value when the layer was sent, which the controller moves on from. A command the player sends from the input in the axis's own form (`throttle 30`) also sets it. |

In Preferences > Keys, "Game controllers" lists each connected controller and which of its controls moves each axis. A standard-mapping pad starts with the left stick on pitch and bank, and on turn and climb (pulled back is positive), and the right stick forward and back on throttle (forward opens it). Any control can be assigned by moving it toward the axis's maximum; on a controller without the standard mapping, a hold axis assigned so is a lever, whose position is the value.

A command is sent only when one of its rounded values changes: at most every 250 ms while the control
moves, and once more when it settles. Values are written with no trailing zeros (`5`, `-2.5`). Axes
live and leave with their layer, like its keys. A layer without `axes` has none.

A binding may give `pad` in place of `key`: a button of a controller with the standard mapping
([Gamepad, Remapping](https://w3c.github.io/gamepad/#remapping)). Its `modifiers` are `[]`.

| `pad` | Standard mapping | | `pad` | Standard mapping |
|---|---|---|---|---|
| `a` | buttons[0], bottom of the right cluster | | `back` | buttons[8], left of the centre cluster |
| `b` | buttons[1], right of the right cluster | | `start` | buttons[9], right of the centre cluster |
| `x` | buttons[2], left of the right cluster | | `ls` | buttons[10], left stick pressed |
| `y` | buttons[3], top of the right cluster | | `rs` | buttons[11], right stick pressed |
| `lb` | buttons[4], top left front | | `up` | buttons[12], top of the left cluster |
| `rb` | buttons[5], top right front | | `down` | buttons[13], bottom of the left cluster |
| `lt` | buttons[6], bottom left front | | `left` | buttons[14], left of the left cluster |
| `rt` | buttons[7], bottom right front | | `right` | buttons[15], right of the left cluster |
| | | | `home` | buttons[16], centre of the centre cluster |

A pad button fires its binding once when pressed (holding it does not repeat) whenever the page has
focus and no dialog is open. It needs no keys mode and never makes a layer modal. In key help a pressed
pad button says its binding's label.

### `Client.Keystrokes.RemoveLayer`

`{"id": "#4936"}`. Removes that layer. Removing a layer that is not there does nothing.

### Older messages

`Bind`, `Unbind`, `Bind_all` (spelled so on the wire), `UnbindAll` and `ListBindings` keep working.
They act on a layer with id `""` and label "Server keys", which is not modal. `UnbindAll` removes every
layer. `ListBindings` is answered with `Client.Keystrokes.BindingsList`: an array of every binding in
every layer, each with its layer's `id` added.

## Matching a key

- Letters and digits match the character typed (`event.key`), and also the physical key
  (`event.code`, such as `KeyP` or `Digit7`). Otherwise Alt on a Mac, which types a different
  character, could never match.
- Modifiers must match exactly. A binding of `p` does not fire on Ctrl+P.
- Auto-repeat (`event.repeat`) never fires a binding.
- When two layers bind the same key, the layer that arrived last wins.

## Where keys work

A binding fires only when focus is in the command input, in the output, or on nothing (the page
body). It never fires in the code editor, a dialog, the preferences, or any other text field.

## Keys mode

A binding with no Ctrl, Alt or Meta modifier would take away a key the player types with. Such
bindings fire only in **keys mode**. Every other binding fires whenever focus allows.

- **Alt+Shift+H** turns keys mode on and off. It belongs to the client and no layer can bind it.
  (Not K: Firefox fires page access keys on Alt+Shift, and the player card's "Look" is K. Chrome keeps
  Alt+Shift with A, I, N and T.)
- It turns on only when some installed binding needs it: a key without Ctrl, Alt or Meta, after the
  player's own key changes. Otherwise Alt+Shift+H says "No keys here need keys mode" and keys mode
  stays off, so the player can never be left in a mode where typing does nothing.
- Turning it on says "Keys mode on: Scrabble" (the labels of the layers with such keys). Turning it off
  says "Keys mode off".
- When a modal layer arrives, the client says "Scrabble keys available. Alt+Shift+H for keys mode."
  It does not switch keys mode on by itself.
- When the last layer with keys that need keys mode goes away, keys mode switches off and the client
  says so.
- In keys mode a key never types into the command input, whether a layer binds it or not, and
  whatever the input holds. A character key that no layer binds says "X: not bound" (as key help
  does) instead of typing. Enter still sends, and Backspace, the arrows and Tab still do what they
  do when no layer binds them.
- A binding with `autosend` false (a staged `score `) puts its command in the input for the player to
  finish. If keys mode is on, it switches off and says "Keys mode off", so the player can type the
  rest. When the player sends the command, keys mode switches back on and says "Keys mode on".
- Mudlet's command line always types a plain Space and Shift+Space: it never offers them to key
  bindings. In Mudlet, Space types in keys mode and a layer's Space binding does not fire.

## Interact mode

**Alt+backtick** (the key left of 1, matched by physical key) turns interact mode on and off. It belongs
to the client and no layer can bind it. Interact mode is keys mode with a current thing: what the
player carries (`Char.Items` `inv`), who and what is in the room (`room`), then the room's exits
(`Room.Info` `exits`). An item whose `verbs` is an empty list is left out.

The thing interact mode is on is the client's one selection (`docs/room-layout.md`, "The Room tab"):
landing on a thing selects it, so it is the selected row in the Room tab's or Inventory tab's list
and the outlined thing in the room picture; landing on an exit selects nothing. A thing selected
there while interact mode is on (a row, a click in the picture) becomes the thing Ctrl+I acts on
and Tab moves on from. Ending interact mode leaves the selection as it is. Focus does not move.

- Turning it on says "Interact mode on. lamp, 1 of 4. Tab moves, Ctrl+I interacts, Escape ends." With
  nothing around it says "Nothing here to interact with" and stays off. It starts on the thing already
  selected when that is one of its things ("chest, 2 of 4"), otherwise on the first.
- **Tab** and **Shift+Tab** move to the next and previous thing and say "chest, 2 of 4". An exit is
  said as "north exit".
- Landing on a thing (turning interact mode on, Tab, Shift+Tab) plays its **earcon**: the item's
  `earcon` in `Char.Items`, or the exit's entry in `Room.Info`'s `earcons` (same keys as `exits`).
  Each is a `Client.Media.Play` payload placed at the thing (an exit at its doorway), played like a
  Play under the one key `earcon`, so the next earcon replaces the last. A thing with no earcon plays
  nothing. In the MOO, an object's sound is its `earcon_snd` (default on #1; exits have their own
  default on `$exitwaif`).
- **Ctrl+I** sends `interact #7` for an item, or `interact north` for an exit. The server answers with
  its menu (`world.mongoose.menu`), the same one typing that command brings up. If the thing has gone,
  the client says "That is no longer here. Tab to choose again."
- **Escape** or Alt+backtick ends it and says "Interact mode off". That Escape goes no further, so it
  does not also pause the client's sounds. Keys mode goes off too, unless it
  was on before interact mode started. Anything else that ends keys mode ends interact mode, except
  the pause below.
- While interact mode is on, Tab, Shift+Tab, Ctrl+I and Escape do only this, even when a layer binds
  them. Every other key works as in keys mode. To type, end interact mode.
- A menu choice whose label has `<anything>` in it (such as "give lamp to <anything>") is followed by
  the server asking for that text. Choosing one while keys mode is on pauses keys mode and says
  "Keys mode off", so the player can type the text. Sending it turns keys mode back on, and interact
  mode is still on the same thing. Until then Tab, Ctrl+I and Escape do their usual things.

## Key help

**Alt+Shift+F1** turns key help on and off. It belongs to the client and no layer can bind it. Turning
it on says "Key help on. Press a key to hear what it does. Escape ends key help."

In key help each key says what it does and does nothing else: "S: Scorecards" for a binding (whether
or not keys mode is on), the reason for a key the client keeps ("Alt+Shift+H turns keys mode on and
off"), "X: not bound" for any other key. Escape or Alt+Shift+F1 ends key help and says "Key help off".

In Mudlet, key help describes the bound keys and the character keys; other keys keep doing what they
do. Mudlet keeps a plain Escape for itself, so there only Alt+Shift+F1 ends key help.

A non-modal layer is announced on arrival as "Helm console keys: 6". A layer leaving is announced as
"Helm console keys removed".

## Keys the client keeps

A binding that would take one of the client's own shortcuts, or a key the browser does not let a page
take (Ctrl+W, Ctrl+T, Ctrl+N, Ctrl+Tab and their Shift forms), is not installed. The key list shows it
as unavailable with the reason.

## The key list and changing keys

The player can open a list of every layer and its keys (label, key, command), including unavailable
ones. From that list they can give any binding a different key. The client remembers that choice per
layer id and the key the server sent for the binding, so two keys for one command keep separate
choices. It applies the choice whenever the layer arrives again, and refuses a new key that is already
taken. (Choices saved before this were stored by command; one still applies when only one binding in
the layer has that command.)
