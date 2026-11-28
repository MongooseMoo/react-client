# `Client.Spatial`

`Client.Spatial` is a Mongoose protocol for room-scale spatial state. It is
implemented in `src/gmcp/Client/Spatial.ts` and feeds `spatialStore`,
`sessionStore`, Cacophony listener state, and client events.

## Package

- Name: `Client.Spatial`
- Version: `1`
- Source: Mongoose
- Direction: server to client

## Types

```ts
type SpatialVector = [number, number, number];
```

### Entity

```json
{
  "id": "player-1",
  "position": [0, 0, 0],
  "velocity": [0, 0, 0],
  "forward": [0, 0, -1],
  "up": [0, 1, 0],
  "name": "Glorp",
  "kind": "player",
  "flags": ["self"]
}
```

### Emitter

```json
{
  "id": "fountain-loop",
  "binding": "world",
  "position": [3, 0, -8],
  "mediaKey": "fountain",
  "mediaType": "sound",
  "tag": "ambient",
  "loops": -1,
  "volume": 40,
  "sourceKind": "water"
}
```

`binding` is `entity` or `world`. Entity-bound emitters may specify
`sourceEntity` and `offset`; world-bound emitters use `position`.

Overlay fields are optional Mongoose additions:

- `overlay`: overlay id. Absent means the normal world scene.
- `frame`: `head` or `world`.
- `transparency`: 0 to 1 world ducking/visibility value.
- `priority`: overlay stack order.

## Messages

### `Client.Spatial.Scene`

Replaces the complete spatial scene.

```json
{
  "roomId": "room-123",
  "listenerId": "player-1",
  "listenerPosition": [0, 0, 0],
  "listenerOrientation": {
    "forward": [0, 0, -1],
    "up": [0, 1, 0]
  },
  "entities": [],
  "emitters": [],
  "acoustics": {
    "box": [6, 5, 2.7],
    "outline": [],
    "speedOfSound": 343.2,
    "reflection": {
      "floor": [0.99, 0.99, 0.99, 0.98, 0.98, 0.98, 0.98, 0.98],
      "wall": [0.99, 0.99, 0.98, 0.98, 0.97, 0.97, 0.97, 0.97],
      "ceiling": [0.84, 0.71, 0.55, 0.55, 0.63, 0.71, 0.71, 0.71]
    }
  }
}
```

`acoustics` (optional) describes the room for early reflections. It is in the
MOO frame: x east and y north from the room's middle (-w/2..w/2, -l/2..l/2),
z up from the floor at 0; the client converts image positions to the Web Audio
frame as it does every MOO vector.

- `box`: `[w, l, h]` in metres, each positive.
- `outline`: the floor outline as `[[x, y], ...]` (at least three points), or
  `[]` to use the box's four walls. Each outline edge is a vertical reflecting
  plane; an image is kept only if its reflection point lies on that edge and
  the source and listener are both in front of it, so non-convex rooms work.
  In an outlined room a floor or ceiling image is kept only if its reflection
  point lies inside the outline.
- `speedOfSound`: m/s in the room's air.
- `reflection`: amplitude reflection per octave band (125 Hz .. 16 kHz, eight
  numbers within 0..1, sqrt(1 - absorption)) for `floor` (required), and for
  `wall` and `ceiling` when the room has them. An outdoor room sends only
  `floor`, so its one reflection is the ground.

A malformed `acoustics` rejects the Scene before any state changes. A Scene
without it leaves the new room with no reflections. The client stores it with
the scene (`spatialStore.acoustics`).

### `Client.Spatial.EntityEnter`

Adds or replaces one entity.

```json
{
  "entity": {
    "id": "mob-1",
    "position": [1, 0, -2]
  }
}
```

### `Client.Spatial.EntityLeave`

Removes one entity.

```json
{
  "entityId": "mob-1"
}
```

### `Client.Spatial.EntityMove`

Updates an entity's position and optional orientation.

```json
{
  "entityId": "mob-1",
  "position": [2, 0, -2],
  "velocity": [1, 0, 0],
  "forward": [1, 0, 0],
  "up": [0, 1, 0]
}
```

### `Client.Spatial.ListenerPosition`

Updates the listener position and optional listener entity id.

```json
{
  "listenerId": "player-1",
  "position": [0, 0, 0]
}
```

### `Client.Spatial.ListenerOrientation`

Updates the listener orientation and optional listener entity id.

```json
{
  "listenerId": "player-1",
  "forward": [0, 0, -1],
  "up": [0, 1, 0]
}
```

### `Client.Spatial.EmitterStart`

Starts or replaces one emitter.

```json
{
  "emitter": {
    "id": "sensor-overlay",
    "binding": "entity",
    "sourceEntity": "player-1",
    "mediaKey": "sensor",
    "overlay": "sensor-sphere",
    "frame": "head",
    "transparency": 0.35,
    "priority": 10
  }
}
```

### `Client.Spatial.EmitterStop`

Stops one emitter.

```json
{
  "emitterId": "sensor-overlay"
}
```

