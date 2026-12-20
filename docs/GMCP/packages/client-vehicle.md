# `Client.Vehicle`

`Client.Vehicle` carries state of the craft a player is flying that the client
presents itself. It is implemented in `src/gmcp/Client/Vehicle.ts`.

## Package

- Name: `Client.Vehicle`
- Version: `1`
- Source: Mongoose
- Direction: server to client

## Server to Client

### `Client.Vehicle.Attitude`

The pilot's attitude tone (`tone b` at a Mongoose flight console). The server
sends it to the pilot when the tone is switched and at the start of each new
flight segment (the attitude is constant within a segment).

```json
{
  "on": true,
  "pitch": 4.2,
  "bank": -15.0
}
```

- `on`: `true` to sound the tone, `false` to stop it.
- `pitch`: flight path angle in degrees, nose up positive. The tone is a sine at
  247 Hz in level flight and moves one semitone a degree, at most 24 either way.
- `bank`: degrees, right positive. The tone pans fully left or right at 45.

The tone plays through the client's audio, so master volume and mute apply. A
new connection starts silent; the server sends `on` again if the tone is wanted.
