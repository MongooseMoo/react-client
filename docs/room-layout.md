# GMCP Message: `Room.Layout`

In a spatial room the server tells the client what the room looks like inside: how big it is,
where its doorways are, and where each thing and person stands. The client draws it to scale at
the top of the Room tab, north up, and says the same in words in the lists under the picture.

## From the server

### `Room.Layout`

Sent with `Room.Info` for a spatial room, and after committed membership, public state or finish changes. Not sent for other rooms.
It holds only what the recipient can see.

```json
{
  "num": 1234,
  "size": [3.81, 5.13, 2.44],
  "exits": [{"name": "west", "to": 1235, "at": [-1.905, -1.282, 0.0], "width": 0.9, "facing": [-1.0, 0.0, 0.0]}],
  "things": [
    {"id": "#5678", "name": "oak table", "kind": "object", "fixed": false, "mounted": false,
     "shapes": [{"box": [[-0.5, 0.5], [0.2, 1.0], [0.0, 0.75]]}, {"sphere": [[0.1, 0.4, 0.9], 0.15]}],
     "origin": [0.0, 0.6, 0.375]}
  ]
}
```

All lengths are metres in the room's own frame: x east, y north, z up. x and y are measured from
the middle of the room, so it spans `-width/2..width/2` and `-depth/2..depth/2`; z = 0 is the floor.

| Field | Meaning |
|---|---|
| `num` | The room's object number, the same as `Room.Info` `num`. |
| `size` | `[width, depth, height]`: east to west, north to south, floor to ceiling. |
| `exits[].name` | The exit's name, the same key `Room.Info` `exits` uses. It is the command that takes it. |
| `exits[].to` | Where it leads (object number). |
| `exits[].at` | The middle of the doorway. The server puts a wall's doorway up to 5% of the room in from that wall (`$spatial_utils:coords_for_edge`); the client draws a point that close to exactly one wall as a doorway in it, and any other point (a corner, a hatch, a ladder, stairs) as a marked square where it is. |
| `exits[].width` | How wide the doorway is along its wall. |
| `exits[].facing` | The way the exit faces out of the room, a unit vector `[x, y, z]` stored on the exit when it was made (north `[0, 1, 0]`, up `[0, 0, 1]`); `[]` when it faces no way (`in`, a named door). A doorway not placed by hand sits at the point its facing gives, so `at` already agrees with it; a hand-placed doorway's `at` is where the builder put it. `Room.Info` carries the same as a word under `directions` (below). |

`Room.Info` also has `directions`: under the same keys as its `exits`, the compass word or `up`/`down`
nearest each exit's facing (`"gate": "west"`). Exits that face no way have no entry. The area map steps
by it, and by the exit's own name when it is absent.
| `things[].id` | `tostr(obj)`, the same id `Client.Spatial` uses for the thing. |
| `things[].name` | What to call it (`title()`; colour markup such as `[red]` is removed for display). |
| `things[].kind` | `player`, `person` (a living body that is not a player) or `object`. |
| `things[].fixed` | It cannot be picked up. |
| `things[].mounted` | It hangs on a wall or ceiling. |
| `things[].shapes` | Its solid parts: boxes `{"box": [[x0,x1],[y0,y1],[z0,z1]]}` and spheres `{"sphere": [[x,y,z], r]}`. May be empty; such a thing is listed but not drawn. |
| `things[].origin` | Acoustic snapshot origin, retained for other consumers. It never moves physical drawings. |
| `room_lifetime`, `things[].lifetime` | Native incarnation identifiers, preventing delayed updates from changing recycled replacements. |
| `things[].pose` | Native `centre_m`, intrinsic `dimensions_m`, and `body_quaternion` in wxyz order. `box` says there are no custom collision shapes. People may supply native unposed `figure_height_m` and physical `posture`, even without an appearance record. |
| `things[].front` | Present only with native `fronted`: local `axis`, floor heading `yaw`, and native compass `direction`. Gaze is separate. |
| `things[].relation` | Viewer-identifiable support: native `kind`, target ID and readable `text`. |
| `things[].state` | Applicable public `opened`, `lit`, and electronics `mode`; unknown fields are omitted. Projection never settles electronics. |
| `finishes` | `{"floor": {...}, "wall": {...}, "ceiling": {...}}`, each `{"name": "oak", "colour": "#a0703f", "response": "satin"}`: the native surface name always; `colour` (sRGB `#rrggbb`) and `response` (`matte`, `satin`, `gloss`, `metal` or `glass`) only where the material owner knows them. A finish that is not an object with a non-empty `name` is treated as not sent; a malformed `colour` or an unknown `response` is left out and the name kept. A side named `open` has nothing there (open air, a missing roof): no wall or ceiling is drawn, only its exits. `paint` is the colour's name on a painted or dyed surface. The floor is drawn over the room's own size and no further. |
| `light` | Optional. The room's light (below, "Light"): `{"lux": …, "sky": {…}}`. |
| `things[].light` | Optional. The light a thing gives (below, "Light"). |
| `weather` | Optional. What falls and blows in the room (below, "Weather"). |
| `things[].classes` | Optional. The registered `$` names of the thing's ancestors, nearest first, without the `$` (`["table", "furniture", "thing"]`). The client draws a thing by the first name it knows. |
| `things[].capabilities` | Optional. The capability names the thing declares (`furniture_seating`, `support_surface`). |
| `things[].material` | Optional. What it is made of: `[{"species": "pine", "fraction": 1.0, "colour": "#D9B380", "response": "matte", "reflectance": 0.4849}, …]`, each component with its species' measured look (see "Measured look" under form parts). The client draws a thing in its largest fraction's look. |
| `things[].colours` | Optional. Its authored visible colours, first the main one: `[{"name": "navy", "hex": "#1f2a44"}, …]`; absent when it has none. An entry without a non-empty `name` and a `#rrggbb` `hex` is dropped. A thing drawn without form parts takes its first colour over its material's measured colour, keeping the material's surface; a thing with form parts is coloured by its parts, whose `colour` already carries the colour where it covers them. |
| `surface` | Optional, on each `finishes` slot, each `things[].material` component and each form part's `material`: how that material's surface is built at the millimetre scale (below, "Surface detail"). |
| `things[].appearance` | Optional, `player` and `person` only; absent when the character has no appearance record. How the person looks to this recipient (below). The person's height is their box's height in `shapes`, not repeated here. |

### `forms`: each shape once

Seven cherry trees of one size have the same parts, and a tree's parts are about 30,000 characters. To a client that
advertises `Room 2` in `Core.Supports`, a layout (`Room.Layout`, and each `layout` inside `Room.Beyond`) carries `forms`, a
list of the distinct part lists in it, and a thing that has parts carries `form`, the zero-based place of its list there,
in place of `form_parts`. `drawableLayout` gives each thing its parts back, so nothing past it knows of `forms`. A `form`
that names no list, or a list the client cannot draw, leaves the thing without parts. A client that advertises `Room 1`
gets `form_parts` on every thing. `Room.LayoutUpdate` bodies always carry `form_parts`.

### Light

All light is in physical units. Lengths are metres in the room's frame; directions are unit vectors in it.

```json
"light": {"lux": 42000.0,
          "sky": {"sun": {"dir": [0.42, -0.55, 0.72], "lux": 88000.0, "cct": 5400},
                  "moon": {"dir": [-0.3, 0.2, 0.93], "lux": 0.01, "cct": 4100},
                  "diffuse_lux": 14000.0, "cct": 7000}}
```

| Field | Meaning |
|---|---|
| `light.lux` | Illuminance at the room's centre, floor height, lux. |
| `light.sky` | Present only when daylight reaches the room. |
| `light.sky.sun` | `dir` toward the sun, `lux` its direct normal illuminance, `cct` its colour temperature in kelvin. |
| `light.sky.moon` | The same for the Moon, or absent. |
| `light.sky.diffuse_lux`, `light.sky.cct` | All the sky's light on a level surface that comes in no beam (its own, the night sky's glow, moonlight the cloud scatters), and its colour temperature. |
| `light.sky.clouds` | Optional. `cover`, the share of the sky that is cloud (0 to 1), and `kind` where the weather tells it: `St`, `Ns` or `Sc,Cu`. |
| `light.sky.bodies` | Optional. The planets, moons and near stars to be seen: `name`, `dir`, `diameter_deg`, `magnitude` (visual; brighter is lower), and either `cct` (it shines by itself) or `lit_dir`, the unit vector from it toward the star that lights it. |
| `light.sky.stars` | Optional. The fixed stars to be seen, brightest first, each `[east, north, up, visual magnitude, kelvin]`. |
| `light.openings` | Light coming in from neighbouring rooms, a list of `{at, dir, lumens, radius}`: each opening as a disk of `radius` metres at `at` (room frame), glowing along the unit vector `dir` into the room. Sent only when there is some. |
| `light.fill_lux` | The builder's own light from no source, lux, even everywhere. Sent only when there is some. |

```json
"light": {"lumens": 800.0, "cct": 2700, "shape": "spot", "radius": 0.04, "cone_deg": 60.0, "dir": [0.0, 0.0, -1.0], "on": true}
```

| Field | Meaning |
|---|---|
| `things[].light.lumens` | Luminous flux, lumens. |
| `things[].light.cct` | Colour temperature, kelvin. |
| `things[].light.shape` | `point`, `spot` (a cone along `dir`) or `area` (a disk of `radius`). |
| `things[].light.radius` | The emitter's radius, metres. |
| `things[].light.cone_deg`, `things[].light.dir` | A spotlight's full cone angle in degrees and its direction. Required for `spot`. |
| `things[].light.on` | Whether it is giving light now. `state.lit` is unchanged beside it. |

A malformed `light` is treated as not sent; a malformed `sky` is dropped and `lux` kept; malformed `clouds` and any
malformed body or star are left out and the rest kept.

**When the server sends no `light`** (as before these fields existed) the 3D views draw the room with
a neutral fill from above, 100 lux on an upward face and none from below (what the floor sends back up is in
the bounce light), casting no shadow, and nothing else: no sun, sky or lamp is invented, and the Room tab
says nothing about light. Things that send a `light` are still drawn as lights.

How the 3D views draw it (three.js r187, whose lights take these units: directional lights lux, point
and spot lights candela, a pixel luminance in cd/m^2):

- A thing's light sits at its body's centre (`pose.centre_m`, else the middle of its shapes): a point
  light, or an area light (the wire gives its disk no facing, so it lights all round), of I = lumens / 4 pi candela, or a spotlight of I = lumens / (2 pi (1 - cos(cone / 2)))
  candela along `dir` (Lagarde and de Rousiers 2014, "Moving Frostbite to Physically Based Rendering",
  eqs. 15-16), falling off by inverse square, in the blackbody colour of its `cct` (Planck's law against
  the CIE 1931 observer). A cone wider than 180 degrees is drawn as a point light of the spot's
  intensity. A light that is `on` makes its thing glow at the luminance of a ball (point) or disk
  (area, spot) of its radius, lumens / (area x pi) (1 cm when no radius is sent), and that thing casts no
  shadow, since its light is inside it. When any of its form parts carries `emits: true` (the part the
  light comes from: a lamp's bulb, a screen's picture), only those parts glow and the rest are ordinary lit
  surfaces; with none, the whole thing glows. Nothing else glows of itself: doorways, crystal bodies and
  energy fields do not; a running screen without its own `light` glows at the room's metered luminance,
  enough to read as on.
- With `sky`: the sun and Moon as directional lights of their `lux` toward `dir`; the sky as light from
  above of `diffuse_lux` in the colour of its `cct` (light off the floor comes from the bounce below); a sky dome behind the room, its brightness pattern from Hosek and Wilkie 2012 (the
  RGB coefficients of their reference code 1.4a, turbidity 3, ground albedo 0.1 as in the paper's figures),
  scaled so the dome gives a level surface exactly `diffuse_lux` in the `cct` colour, with the sun and
  Moon as discs of their `lux` over 6.8e-5 sr. The model holds for the sun at or above the horizon; a
  sun below it is drawn at elevation 0, as dark as `diffuse_lux` says. The wire gives no windows, so
  walls and ceiling do not shut the sun and sky out of a room the server says they reach.
- Clouds cover the sent share of the dome; their outlines are noise. The
  sent light is shared out between cloud and gap, so a clouded sky still gives a level surface `diffuse_lux`. A body
  0.1 degree wide or more is a disc of its size, lit from `lit_dir`, as bright as makes its whole light the sent
  magnitude (up to six, widest first); a smaller one, and every star, is a point of its magnitude and colour. Clouds
  hide what is behind them. Where `bodies` is sent the Moon is drawn as one of them, with its size and phase, and `moon`
  is only its light. With no `clouds`, `bodies` or `stars` sent, none is drawn (`src/map/sky.ts`).
- Up to four lights cast shadows: those giving most light at the room's centre.
- Light bouncing off the room, varying across it: a grid of irradiance probes about 0.5 m apart (at most
  800, spaced wider in a large room) over the room's inside, each seeing the room lit as above, baked in six
  passes (direct light, then each pass one more bounce, until under 2% of the light that keeps bouncing is
  left out; in the Living Room it comes within 5% of the game's own interreflected lux), so a red sofa tints the wall beside it, the floor under a table
  is dimmer than the open floor, and a person in a dark corner is dark. People are left out of the bake and
  lit by it; a probe that falls inside a solid thing captures from just outside its nearest open face. Baked
  when the room is built (a finish, exit or fixed thing changed, or the light by enough to see: a strength by a
  tenth, cloud over a tenth more or less of the sky, or a body 2 degrees along), never when someone moves, over the
  following frames a few milliseconds each; until it finishes, and on any surface outside the grid, the
  surroundings below give the diffuse bounce instead. The room seen from its middle is also captured into
  surroundings every surface reflects, so metal and gloss show the room they are in.
- Contact shadow: corners, the floor round a thing's foot, under what stands on a table and under feet
  are darkened by ground-truth ambient occlusion (GTAO, three's `GTAOPass`, after Jimenez et al., "Practical Realtime Strategies for
  Accurate Indirect Occlusion"),
  multiplied into the light before tone mapping. It looks for occluders up to 0.15 of the room's
  smallest side away (0.1 to 0.5 m; 0.375 m in a 2.5 m storey). See-through things and doorway
  panels do not shade. Drawn in every 3D view and the layout preview (`src/map/roomPost.ts`).
- Exposure from `lux` like a camera's: EV100 = log2(L x 100 / 12.5) for the luminance L = lux x 0.18 / pi
  of a middle-grey surface, exposure 1 / (1.2 x 2^EV100) (Frostbite p.27, p.85-86), then AgX tone
  mapping and sRGB output. The exposure is applied first, to every light, glow and the sky dome
  (pre-exposure, Frostbite section 5.1), so the picture is stored near display range: a bare 600 lm bulb is
  about 150,000 cd/m^2, past the 65504 a half-float picture holds, but exposed for its room it is not. The view adapts no lower than 0.01 cd/m^2 (where colour vision ends,
  Jensen et al. 2000), so a darker room shows darker and a room with no light is black.
- White balance as the eye has it: each light is drawn in the colour a person adapted to the room's
  light sees (CAT16, the chromatic adaptation of CAM16, with CIECAM02's degree of adaptation D;
  `src/map/chromaticAdaptation.ts`). One matrix per room is applied to the colour of every lamp, the sun,
  the Moon, the sky's light, the sky dome and every glow before it is drawn (no channel below 0), so a
  surface's colour is multiplied by the adapted light and the bounce light follows. It is not applied to
  the finished picture, which would turn brown wood pink under warm lamps. The light adapted to is the mix
  of the sent sources, each weighted by the lux it gives the room's centre (lamps, sky, sun and Moon above
  the horizon); D comes from the same middle-grey luminance as the exposure. Adaptation is incomplete (D
  about 0.83 in a 36 lux room), so a 2700 K room still looks warm but its white walls look nearly white,
  and a lamp's pool in a daylit room stays warmer than the daylight. A room sending no `light` is not
  adapted.
- Below 4 cd/m^2 the picture is seen as a dark-adapted eye sees it (Jensen et al. 2000, "Night
  Rendering"): colour fades and shifts blue as the rods take over, and fine texture blurs while edges
  stay sharp.

The Room tab says the room's light in words under its size, from `light` alone: "Light: dim (about 5
lux), mostly from brass lamp." The level is dark, dim, well lit or bright by the luminance of a
middle-grey surface (below 0.01, 4 and 1000 cd/m^2); the source is what gives the most light at the
room's centre: daylight, twilight (sky light with the sun sent below the horizon), skylight (sky light
with no sun sent), moonlight, or the thing by name.

### Weather

```json
"weather": {"rain_mm_h": 4.2, "wind": [1.6, 2.9]}
```

| Field | Meaning |
|---|---|
| `weather.rain_mm_h`, `weather.snow_mm_h` | How much falls in the room, millimetres of water an hour. Left out when none does. |
| `weather.wind` | The air's velocity `[east, north]` 2 m above the ground, metres a second. Left out in a calm. |
| `weather.fog_per_m`, `weather.smoke_per_m` | The share of light fog and smoke take from a sight line, per metre. Left out when the air is clear. |

`weather` is empty in a dry, still room, and a malformed part is left out. The 3D views draw rain as streaks and snow as
flakes falling through the room on the wind, as many as fall at that rate and are over a millimetre across (Marshall and
Palmer 1948; Gunn and Marshall 1958), at most 6,000 (`src/map/weather.ts`). Nothing falls that is not sent.

Of the light from something `r` metres away through the room's air, exp(-(`fog_per_m` + `smoke_per_m`) r) comes through.
Fog adds the room's own light back in its place, so it whitens; smoke adds none, so it darkens (`src/map/air.ts`). From
your eyes the air fills the room, and goes on past its sides where there are no walls. The dollhouse, which has no
ceiling, draws it only to 2 m up.

### Pools

Liquid standing on the floor is a thing with a `pool` and no `shapes`:

```json
"pool": {"circle": [-14.29, 1.29, 5.71], "depth_m": 0.00417, "frozen": 0.0, "current": [0.3, 0.0, 0.0],
         "colour": {"name": "pale yellow", "hex": "#ffffaa"}, "components": [{"species": "H2O", "fraction": 0.9996, ...}]}
```

| Field | Meaning |
|---|---|
| `circle` | The round spill, `[x, y, radius]`, metres. Left out when it covers the whole floor. |
| `depth_m` | How deep it stands. |
| `frozen` | The share of it that is ice, 0 to 1. |
| `current` | How it runs, metres a second. Left out when it stands still. |
| `colour` | Its own colour. Left out when it is clear. |
| `components` | What it is by mass, most first, each a material record with its measured look. |

The 3D views draw it flat at its depth, cut off at the walls (`src/map/pools.ts`): its first component's reflectance and
clearness, less of the floor through a deeper liquid with a colour of its own, whiter as it freezes and thickens, ripples
running with the current and rings where rain lands. A pool that changes is drawn anew alone; the room and its baked
light stay. `Room.LayoutUpdate` carries `pool` in the same shape. A pool with no `depth_m`, or a `circle` that cannot be
read, is not drawn.

### Deposits

What lies on a surface: dust, frost, dew, a spill. A thing carries its own as `deposits`, and the room carries those of
its floor and walls as top-level `deposits`, most hiding first:

```json
"deposits": [{"lo": [0.0, 0.0, 0.04], "hi": [1.0, 0.6, 0.04], "normal": [0, 0, 1], "phase": "solid",
              "thickness_m": 0.000208, "hides": 1.0, "components": [{"species": "sand", "fraction": 1.0, ...}]}]
```

| Field | Meaning |
|---|---|
| `lo`, `hi` | The patch's corners, room metres, flat along `normal`. |
| `normal` | The way the surface faces, a unit vector along an axis. |
| `phase` | `liquid` or `solid`. |
| `thickness_m` | Its mass over its density and area. |
| `hides` | The share of the surface it covers from sight, 0 to 1. |
| `components` | What it is by mass, each a material record with its measured look. |

Patches too thin to see are not sent. The 3D views paint them (`src/map/deposits.ts`) on whatever of the thing faces
`normal` within the corners, the first eight of each thing: the components' measured colour over `hides` of the surface,
white for a clear solid in grains (frost, snow), and a smooth sheen that darkens matte surfaces for a liquid, by its
thickness. `Room.LayoutUpdate` carries a thing's `deposits` with its body, and the room's own as top-level `deposits`,
with no bodies when only they changed. A patch that cannot be read is left out. Rooms seen through a doorway show none.

### Damage

A thing that has been hit, burnt or crushed carries `damage`, from `$gpo:damage_shown` in the MOO. A whole thing has
none, and a living body never does.

```json
"damage": {"state": "hurt", "fraction": 0.3675, "burnt": 0.0, "parts": {"body": 0.3675, "cabin": 0.3675}}
```

| Field | Meaning |
|---|---|
| `state` | The MOO's word for how battered it is; `""` when only a part is hurt. |
| `fraction` | The share of what it can take that it has taken, 0 to 1. |
| `burnt` | The same, of what it took as heat and light. |
| `parts` | Each hurt part's own share, by its `role` in `form_parts`; parts not named are unhurt. |

How a part gives way is its material's own: a material record carries `ductility`, how far it stretches before it
breaks, when that has been measured. The 3D views (`src/map/damage.ts`) dent what stretches, crack what breaks below
0.05 (the MOO's own line for brittle), and tear what is woven; a material without a measured ductility dents. `burnt`
blackens the whole thing. Marks are sized to the part and stay on it as it moves.

### Glow

A thing hot enough to shine carries `glow`, from `$material_engine:glow_of`: `{"kelvin": 1018.8, "luminance": 9.8}`, its
temperature and how bright its surface is in cd/m2. The colour is a black body's at that temperature (`src/map/heat.ts`;
the client's table starts at 1000 K, so duller heat is drawn in that red). It is drawn at the room's exposure, held below
where the picture would turn red heat white. It lights nothing by itself: a thing whose heat lights the room sends that
as its `light`.

`Room.LayoutUpdate` carries `damage` and `glow` with a thing's body, as it does `deposits`. `src/map/matter.ts` lays all
three over a thing's own materials and takes them off again, so a hit does not rebuild the room. Rooms seen through a doorway show none of them.

### Surface detail

Every material record (`things[i].material[j]`, `things[i].form_parts[k].material`) and every room finish
(`finishes.floor|wall|ceiling`) may carry `surface`, from `$material_engine.profiles[species].surface` in the MOO
(sources in the hub's `lighting-todo/materials/microstructure.csv`):

```json
"surface": {"kind": "wood_grain", "feature_m": 0.00201, "relief_m": 3e-05, "roughness": 0.489,
            "roughness_spread": 0.207, "colour_spread": 0.25}
```

| Field | Meaning |
|---|---|
| `kind` | `smooth`, `wood_grain`, `brushed`, `cast`, `woven`, `knit`, `leather_grain`, `granular`, `veined`, `fibrous`, `crystalline`, `liquid` or `cellular`. |
| `feature_m` | Spacing of the pattern, metres, 0 to 1: growth-ring spacing, brush-line spacing, weave or stitch pitch, grain, crystal or cell size, and for `veined` the vein or band spacing (never the grain). 0 for `smooth` and `liquid`. |
| `relief_m` | Height of that relief, metres, 0 to 0.1. |
| `roughness` | three.js perceptual roughness (GGX alpha = roughness squared), as measured from afar. |
| `roughness_spread`, `colour_spread` | Fractional variation of roughness and of the measured colour across the surface, 0 to 1. |
| `anisotropy` | Optional, 1 to 100, on `brushed` only: the ratio of the GGX alphas across and along the lines (brushed aluminium, Ngan 2005: 3.4). |

Grain and brush lines run along the part's longest axis: a form part's longest `size` (through its basis), a box's
longest side, a finish's longest side. Gases, smoke and energy fields send none. A `surface` whose kind is unknown or
whose numbers are out of range is treated as not sent (`materialSurface` in `src/gmcp/Room.ts`); an `anisotropy`
out of range is left out and the rest kept.

The client (`src/map/roomSurface.ts`) never guesses a surface: a material without one is drawn plain. With one, the
material's roughness is the sent one, and each kind's pattern is generated in code once (a 256 x 256 texture of
slope, colour and roughness departures; no downloaded art) and drawn triplanar in the part's own frame in metres, the
pattern running along the grain. Colour departures average to zero, so the measured colour stays the surface's
mean; mipmaps average a pattern finer than a pixel away, leaving the measured roughness. Where the pattern is
resolved its slopes are drawn as normals and their variance (at most half) taken out of the roughness, so a surface
looks the same in total from near and far. Wood also draws growth rings as a solid: rings `feature_m` apart round a
pith along the grain, lying off the board's thickness, so flat-sawn figure (the arches) comes out at the true scale;
since no tree is metres wide, a wide wood surface is drawn as boards at most 0.14 m across and 2.1 m long, each
with its own pith, and rings finer than a pixel average to their mean. Brushed metal is drawn anisotropic
(MeshPhysicalMaterial `anisotropy`, with three's tangent frame replaced by the grain): roughness along the lines is
alpha / sqrt(ratio) and across alpha x sqrt(ratio), so the highlight stretches across the lines, and the sent
roughness stays their geometric mean.

### `things[].appearance`

Every key is optional; a missing key means nothing remarkable and is drawn plainly. Colours are
`{"name": "navy", "hex": "#01153e"}` from the MOO's palette, so the words and the picture agree.

```json
{"label": "the red-haired woman", "posture": "standing", "build": "thin", "age_years": 24,
 "skin": {"name": "fair", "hex": "#f3e7db"},
 "hair": {"length_cm": 40, "texture": "straight", "style": "loose", "name": "red", "hex": "#9a3001"},
 "eyes": {"name": "green", "hex": "#3a7d44"},
 "face": {"shape": "heart", "nose": "button", "lips": "full", "brows": "arched", "ears": "average"},
 "features": ["freckles"],
 "garments": [{"name": "a navy jumper", "areas": ["torso", "arms"], "layer": 2,
               "colour": {"name": "navy", "hex": "#01153e"}}]}
```

| Key | Meaning |
|---|---|
| `label` | The shortest phrase that tells this person from the others present, worked out by the server for this recipient: "the tall man", "the red-haired woman", "the woman in navy", or "a woman" when nobody else is present. Shown as text; the client never computes one. |
| `posture` | `standing`, `sitting` or `reclining`. |
| `body_plan`, `traits` | Species or body plan, and traits. The figure adds parts for `tail`, `wings`, `antlers` and `horns`; `pointed ears` draws the ears pointed, as `face.ears` `pointed` does. Antlers branch in 3D and in the portrait (a beam and two tines each side). The wire gives these no colour: horns and antlers are drawn in one bone tone (`#d6c9a8`), wings and tail in the hair colour (the skin's when there is no hair). How `body_plan` is drawn is in "Body plans" below. |
| `covering` | Sent only while a whole-body form is active: the form's own look, `{"kind": "fur", "colours": [{"name": "grey", "hex": "#9a9893"}, {"name": "dark brown", "hex": "#3b2417"}]}`. `kind` is `skin`, `fur`, `hide`, `feathers`, `scales` or `crystal`; `colours` holds one to three palette colours, main first. How a body plan uses them is in "Body plans" below. The form's `eyes` come in `eyes`. |
| `build` | `average`, `slender`, `thin`, `athletic`, `muscular`, `curvy`, `stocky`, `chunky`, `pudgy` or `dumpy`; anything else is drawn as average. The figure's shoulders, waist, hips and limbs follow it through the body frames the game sends for that build; the portrait shows it in the shoulders, neck and fullness of the face. |
| `age_years` | A child's head is drawn larger for their height. |
| `skin`, `eyes` | Colours. Without `skin`, a person is drawn in a neutral light warm grey (`#b9b0a6`), the same in the portrait, the 3D figure and the plan token; it is not a human skin tone. |
| `hair` | `length_cm`, drawn by the game's length bands (`$appearance.hair_lengths`), each band up to just under its highest as the game names it: shaved (under 1.5 cm, a shadow of the hair's colour over the scalp), cropped (under 5, a close cap with a higher hairline), short (under 13, fuller on top with a fringe over the forehead; on the figure close at the sides, so the ears show), chin-length (under 24, falling to the jaw), shoulder-length (under 40, to the shoulders), long (under 65, past them) and waist-length (to the waist); 0 is bald, and the game then sends no `hair`, `texture` (`straight`, `wavy`, `curly`, `coily`), `style`, and its colour. Curly, coily and wavy hair stands out further than straight hair the longer it is: a little when cropped, more when short, its full mass from chin length. Absent when bald or covered. `style` is one of `loose` (hair as it falls, also when absent or unknown), `ponytail` (tied back into a hanging tail), `braided` (two braids), `bun` (a bun on the crown), `topknot` (a small knot on top), `dreadlocks` (ropes hanging round the head), `spiky` (spikes standing up), `mohawk` (shaved sides, one crest), `swept_back` (combed back off a high forehead), `brushed` (a side parting) or `voluminous` (standing well out and falling wide); the portrait and the figure draw each its own way, and hanging braids, locks and tails reach down by `length_cm`. Hair shorter than the game offers a style for (spiky, mohawk and brushed from 2.5 cm; swept back, voluminous and dreadlocks from 8; braided, ponytail and topknot from 18; bun from 30), which a form can cause, is drawn loose: the plain drawing for its length. Only loose, brushed, swept-back and voluminous hair falls round the head. |
| `facial_hair` | `kind` (`none`, `stubble`, `moustache`, `goatee`, `beard`), `length_cm` for a beard (from the game's bands: short 2 to 3, full 6 to 12, long 20 to 30, very long 40 and more), and its colour; without a colour, the hair's. A beard is drawn by its length: a short one close along the jaw, a full one standing out further, a longer one hanging below the chin (in the portrait to the bottom of the picture at 40 cm, on the figure down the chest by its length beyond 10 cm, narrowing to its end). Without `length_cm`, a beard is drawn along the jaw. |
| `face` | `shape` (`oval`, `round`, `square`, `heart`, `long`, `angular`), `nose` (`average`, `button`, `hooked`, `previously_broken`, `pudgy`, `broad`, `upturned`), `lips` (`average`, `thin`, `full`, `narrow`, `chapped`), `brows` (`average`, `thick`, `thin`, `arched`, `bushy`, `heavy`), `ears` (`average`, `small`, `large`, `pointed`). The portrait draws each of these its own way; `average` (and `oval`) is the plain drawing, as is a value it does not know. Values are matched exactly as the game spells them. Of these the 3D figure draws the ears: one on each side of the head, small, average, large or pointed, shaded on their front toward a tone of the skin that stands 3:1 off it so they show on any skin. The ears are left out, in the portrait and the figure alike (one rule), under a hood or hat, under voluminous hair, under hair worn down past the jaw (chin-length and longer), and under a curly, coily or wavy cap of chin length or longer; cropped and short hair of every texture shows them. Otherwise its face has eyes, brows, a mouth and a small nose for facing, the same for everyone. |
| `features` | A list of keys for small features. The portrait draws `freckles`, `glasses`, `sunglasses`, `eyepatch`, `earrings`, `beauty_mark` and `dimples`, in black or white, whichever stands out more on the skin (as are the pupils, nose, mouth and face marks); other keys are ignored. The 3D figure draws `glasses`, `sunglasses`, `eyepatch` and `earrings` in the same colour; `freckles`, `beauty_mark` and `dimples` are too small to read at figure size and appear only in the portrait. |
| `face_hidden` | `true` when a form hides the face; no eyes, brows, mouth, facial hair or face features are drawn. |
| `marks` | `[{"kind": "scar", "area": "cheek"}]`, uncovered marks only. The portrait shows those on the head and neck. |
| `garments` | Worn things: `areas` they cover (`head`, `neck`, `torso`, `arms`, `hands`, `waist`, `legs`, `feet`), `layer` (higher is outside), `colour` when it has one, and `form_parts` when its construction is fitted to the body ("Body frames", below). Each area is drawn in its outermost garment's colour, plain cloth grey when that garment has no colour, skin when bare. With no `garments` at all, the torso, arms, waist, legs and feet are drawn in a neutral dark slate (`#4b5262`), so the person looks dressed. A person with no `appearance` at all keeps the plain figure in the person colour (you in blue). |
| `held` | What is in the hands, each drawn rigid at its real size with its grip in the hand ("Body frames", below). |

The client checks none of these on arrival, except garments' `form_parts` and `held` ("Body frames", below);
anything missing or of the wrong type is treated as unremarkable.

### Body plans

A character in a whole-body form arrives with the form's species as `body_plan`, none of their own
record (no `skin`, `hair`, `facial_hair`, `face`, `features`, `build` or `age_years`), and the form's look in
`covering` and `eyes`. The one exception is the shark head (below), built on the person's own body. The 3D figure
(Dollhouse and Your eyes), the plan token and the portrait (People list, player card) all follow the same rules:

- No `body_plan`, or `"human body"`: the human figure, exactly as described above.
- A plan the client knows (`src/avatar/bodyPlan.ts`, one entry each): its own look. Humanoid plans use the human
  figure's skeleton with their own stance, proportions, head and colours: `werewolf` (grey-brown fur, a wolf's head
  with muzzle and tall pointed ears on a thick neck, a tail, leaning forward from the hips, standing on its toes on
  long legs with a high knee and a raised heel), `zombie` (grey-green skin, slack, head drooping, arms hanging
  forward), `rakghoul` (pale, hairless, a heavy jaw), `devolved primate` (mid-brown fur with a lighter face, chest,
  hands and feet, a brow ridge, long arms, short legs), `quartz-crystallized body` (pale blue cut crystal: six-sided
  trunk, flat faces shaded lighter and darker, crystal points on the shoulders and back, drawn glossy with a faint
  cool glow) and `human with a transfigured shark head` (a human body with a grey shark's head: black eyes standing
  out of the snout's sides, a dark mouth curving round the white underside, nostrils, a dorsal fin, and the head
  narrowing into the neck with gill slits). Animal plans get their own figures facing the way the person faces: the
  `mallard duck` fitted evenly inside the person's box (its height and its width and depth in `shapes`, or the
  pose's `dimensions_m`); the `song bird` scaled evenly to the box's height, or less if that would make it wider
  than the box, its beak-to-tail length its own (the game's box for it is 0.08 x 0.06 x 0.12 m, shallower than a
  bird 12 cm tall is long: fitted to that depth it was drawn 5 cm tall). The song bird is a plump body with its
  breast standing out in front, a small round head with a pointed beak and an eye each side, folded wings
  reaching back toward a raised tail, and short legs. The `snake` is built to its box, never scaled down: its length is the box's
  longest side whichever way it lies (the game's box for a snake has stood on end, 0.16 x 0.16 m and 3.08 m tall),
  at least 0.6 m; its body is 2.2% of its length in radius and never under 3 cm, so it shows from the Dollhouse's
  whole-room view; in a box at least 0.8 of its length front to back it lies in an S along it, otherwise coiled flat
  round the box's middle; its head rises on its neck by 10 to 15% of its length, above a box too low for that.
  Their portraits show the whole animal from the side, inside the round backdrop, at every size; people's portraits
  show the head alone below 48 px.
- The species the game's taxa send (each `$taxon` anatomy's `species`): each its own entry in one of five families,
  fitted evenly inside the box as the duck is, its portrait a side view of the same shape (a long low animal raised
  toward the middle of the disc). Four-legged (a body over its legs, a neck to the head with a muzzle in the second
  colour, nose, eyes, the species' ears, a tail): `mammal`, `bat` (wings), `bear`, `cat`, `dog`, `fox`, `pig`,
  `rabbit`, `wolf`, `ungulate`, `horse`, `mule`, `cow` (horns), `deer` (antlers), `sheep`, `goat` (horns),
  `elephant` (fan ears, trunk, ivory tusks, pillar legs), `primate`, `rodent`, `armadillo` (a shell over the back),
  `tasmanian devil`; sprawling, legs set out to the sides with the belly near the floor: `reptile`, `lizard`,
  `turtle` (shell), `crocodile`, `amphibian`; and `dragon` (wings, horns). Birds, drawn as the song bird in their own
  colours: `bird`, `chicken`, `raptor`, `owl`; `duck` is the mallard. Fish and whales (body, pale belly in the second
  colour, dorsal and side fins, eyes): `fish` with an upright tail fin; `whale`, `blue whale`, `sperm whale` and
  `dolphin` with level flukes and a blowhole. Arthropods (body raised on jointed legs reaching to the floor): `insect`,
  `ant` and `bee` (head, thorax, banded abdomen, six legs, feelers; the bee with wings), `arachnid` (two body parts,
  eight legs), `crustacean` (eight legs, two claws, feelers). Soft-bodied: `jellyfish` (a bell over ten hanging
  tentacles), `octopus` (mantle, head, eight arms over the floor), `mollusc` and `land slug` (on its foot with eye
  stalks), `snail` (with a coiled shell), `bivalve` (two shut valves). The second colour sent goes to the accent
  (belly, muzzle, bands, shell or underside); with only the main colour sent, the accent is a tone of it (darker for
  the pig, horse, sheep, goat, elephant, armadillo, turtle, bee and ant, lighter for the rest). Noses, hooves, feet,
  tusks (ivory), horns and antlers (bone) keep their own colours. A plan is drawn between 5 cm and 4 m tall.
- Any other plan: a plain rounded pillar sized by the box, in the plain person colour (you in blue); the plan token is
  the plain person token and the portrait a plain grey silhouette. No human skin, hair or eye colour is filled in.

For a body plan the figure reads no hair, facial hair, face or features and fills in no neutral skin or clothing
(the shark head's body, the person's own, is the exception: below). Colours come from the form's look, by one rule
for the 3D figure, the portrait and the plan token alike:

- `covering.colours[0]` is the body's colour (fur, skin, hide, feathers, scales or crystal).
- The second and third colours go where the plan has a natural place for them, in order: the werewolf's muzzle and
  jaw (and the ruff in the portrait), the zombie's sunken lids and mouth, the rakghoul's jaw, the primate's bare face, quartz's light-catching
  facets and spur, the shark's underside; the mallard's head, then its wings; the song bird's breast, then its wings
  and tail; the snake's bands.
- A place with no colour sent, when the main colour is sent, is a tone of the main colour: the werewolf's, zombie's,
  rakghoul's, primate's, quartz's, song bird's and snake's accent 35% toward the light or dark ink; an animal's head
  12% and its wings 25% toward the dark ink. So a snake sent in brown is brown with darker brown bands and head, and a
  song bird sent in brown has a lighter brown breast, in 3D and in the portrait.
- Marks of the species keep the plan's own colours whatever is sent: bills, beaks, the snake's tongue, legs and
  feet, eyes when `eyes` is not sent, the mallard's white neck ring and the shark's white underside when no second
  colour is sent.
- With no `covering` colour sent at all, every place keeps the plan's own colour.
- `covering.kind`: `fur` gives a bushy tail, `crystal` cuts any humanoid body into flat facets; the others are smooth.
- `eyes` colours the eyes.
- A colour that is missing or not a `#rrggbb` leaves that place to the plan's own colour; positions do not shift.
  A `covering` sent as a plain word (`"fur"`) is taken as its kind alone; any other shape counts as not sent.
- The shark head (`human with a transfigured shark head`) covers only the head: its body is the person's own, drawn
  from the record's `skin`, `build` and `garments`, and `covering` colours only the shark's head (main colour) and
  underside (second). With no `garments` sent it wears the same neutral clothing (`#4b5262`) as a person with none,
  never bare skin; garments sent are drawn as sent. `age_years` changes nothing, since it only sizes a human head.
  Its portrait's shoulders and neck follow the build, as a human portrait's do.

`garments`
are drawn on humanoid plans when sent; `traits` add their parts to humanoid plans; `posture` applies to humanoid
plans (animals always stand). The portrait shows `marks` on humanoid plans' heads. Accessible names and titles still
come from `label` ("a werewolf"), shown as sent in the Room tab's People list ("Name (label)") and on the player card; the
client adds no words of its own for a body plan, so a new label from the game shows as it arrives.

### Body frames: what people wear and hold, and stands

The 3D figure (Dollhouse and Your eyes) draws worn and held things from their construction's parts. The portrait
and the plan token keep colour by area.

A worn part is authored in a **body frame**, one box per segment of the figure, so it fits every wearer: tall or
short, slender or stocky, standing, sitting or lying. A frame has a lower end (its origin), three axes and a size
(width, depth, length). Its x is the wearer's left, its y backward (so the face, the shin's front and the toes are
toward -y), and its z runs along the segment from its lower joint to its upper one; the foot's z is up from the sole
with the toes toward -y, and the hand's runs from the fingertips up to the wrist. Both sides use the same axes, not
mirrored ones. A point `(u, v, t)` in frame units is `origin + u*width*x + v*depth*y + t*length*z`: `u` and `v` run
from -0.5 to 0.5 across the segment and `t` from 0 to 1 along it. Parts may reach past the box (a pauldron, a boot's
sole, a pack behind the back, a shield on the outside of the forearm).

| Frame | Lower end | Upper end | Width x depth |
|---|---|---|---|
| `head` | chin | crown | the head |
| `neck` | base of the neck | into the head | the neck |
| `torso` | waist | base of the neck | shoulders across; the chest's depth |
| `waist` | bottom of the hips | waist | hips across |
| `left_upper_arm`, `right_upper_arm` | elbow | shoulder | the arm |
| `left_forearm`, `right_forearm` | wrist | elbow | the arm |
| `left_hand`, `right_hand` | fingertips | wrist | the hand |
| `left_thigh`, `right_thigh` | knee | hip | the leg |
| `left_shin`, `right_shin` | ankle | knee | the leg |
| `left_foot`, `right_foot` | sole | ankle | the foot |

The elbow is halfway along the arm and, standing, the knee halfway along the leg; sitting, the thigh runs forward to
the knee and the shin down to the floor. There is no separate back frame: the torso frame holds packs and capes.

**The game owns the frames.** A person whose anatomy has a body form (`$mw_body:form_for`: the human body form for
a body with arms, legs and hands) sends it as the person's `form_parts`, placed on that person's own frames
(`$mw_body:body_frames`: height, build, age, posture and, in a humanoid shape form such as a werewolf, that form's
lean, legs and reach). One part per frame is the frame itself: its `role` is the frame's name (the `head`'s is
`head/skull`, the `torso`'s `torso/trunk`), `center` and `size` in metres from the centre of the person's box
(`pose.dimensions_m`), `basis` the frame's unit x, y and z. A lying person's frames are already laid down: head toward
+y in the body frame, the lowest part resting on the floor. Other parts (eyes, ears, mouth, heart, lungs) sit in
their frames and are not drawn as boxes. The client reads the frames (`src/map/bodyFrames.ts`, `sentFrames`) and
builds the figure on them; a human or humanoid person sent no frames is drawn as the plain placeholder. Every width
the figure draws is its frame's size: the hips, torso and neck fill their frames, each arm and leg segment is as thick
as its own frame (the forearm thinner than the upper arm, the shin than the thigh), the shoulders a bar between the
shoulder joints as thick as the upper arms, each hand an ellipsoid filling its frame, each foot its frame's box, and
the head an ellipsoid as wide, deep and tall as its frame, with the face set across its width. The client keeps no
proportions of its own; at 1.75 m and average build the game's frames are de Leva's (1996) adult segments (torso 0.32
m across, thigh 0.168 m thick, head 0.155 x 0.195 x 0.233 m, the hip joint at 0.509 of the height). The plan
shows a person as their token, not their parts.

A stand's `stand` carries `frames`, its neutral figure's (1.75 m, average build, standing) in the same form, centred
in a 1.75 m box; a stand without them is drawn with no figure.

`garments[i].form_parts` is a list of parts as for a thing ("Inspecting a construction", below: every `shape` with
its own fields, `colour`, `material`, `role`, `label`), each with `frame`, one of the names above, and with `center`,
`size` and `basis` in that frame's units, not metres. The part's other lengths (`wall`, `round`, an extrude's
`bevel`, a sweep's `radius`) are in the same units, so a breastplate's wall thickens with the wearer like the rest:

```json
{"name": "an open-faced steel helm", "areas": ["head"], "layer": 3, "colour": {"name": "steel", "hex": "#a8b0b8"},
 "form_parts": [{"frame": "head", "shape": "cylinder", "center": [0, 0.02, 0.62], "size": [1.2, 1.16, 0.05]},
                {"frame": "head", "shape": "box", "center": [0, -0.6, 0.52], "size": [0.08, 0.05, 0.22]}]}
```

- A part with no `colour` takes its garment's.
- Garments with parts are drawn lowest `layer` first (then in the order sent), each 3% wider and deeper about its
  frames' axes than the one under it, so the outer layer is the one seen where two meet.
- A garment with parts still colours its `areas`, so nothing shows bare through a gap. A garment with parts and no
  known area (a shield worn on the arm) is drawn from its parts. Parts on the `head` frame hide the hair, as a head
  garment does.
- Nothing worn is drawn below the floor, in any posture. A garment's parts on a limb frame (an arm, hand, leg or
  foot) that would reach below it are turned together about that limb's length by the least angle that clears: lying
  down, a shield on the forearm comes to lie over the arm and body, face up. Parts still below (a pack under a lying
  person's back) are pressed flat against the floor from their top.
- A list holding a part the client cannot draw (the same checks as a thing's parts, or a `frame` it does not know)
  drops that garment's parts only: the garment then colours its areas as before, and the person is drawn.

`held` is a list of things in the hands:

```json
{"hand": "main", "name": "a steel arming sword", "id": "#159080", "lifetime": "…", "size": [0.92, 0.18, 0.03],
 "grip": {"center": [-0.33, 0, 0], "axis": [1, 0, 0]},
 "form_parts": [{"shape": "box", "center": [0.07, 0, 0], "size": [0.66, 0.045, 0.008], "role": "blade", "label": "blade"}]}
```

`hand` is `main` (the right) or `off` (the left). `form_parts` are in metres about the thing's own box centre, as a
thing's are. The thing is drawn rigid at that size with `grip.center` in the middle of the hand, the grip lying
across the palm: its long end (the longer side from `grip.center` along `grip.axis`, the blade, haft or barrel)
points forward and 45 degrees below level, its thinnest side across (an edge leads). Nothing held is drawn below the
floor: when the long end would come within 2 cm of it, the angle is raised toward level until it clears by 2 cm (a
short person's sword, a seated person's). Lying down, a held thing lies flat on the floor beside its hand, pointing
toward the feet. An entry missing any key, with no parts, or with a part the client cannot draw is left out.

A thing with `stand: {"garments": […], "held": […]}` (an armour stand, a rack's figure) is drawn as a plain figure
of the neutral body (1.75 m, average build, standing) on a post, in pale wood, wearing and holding these by the same
rules as a person, in place of its own shape. A click on anything worn or held selects the person or stand wearing it.

## Keeping it current

Room.Layout is the complete viewer-specific physical scene, including exposed surface children.
The sibling `Room.LayoutUpdate` carries `{num, room_lifetime, bodies}`. Each body contains
`id`, `lifetime`, `pose`, refreshed exact world `shapes`, and applicable `front` and `relation`.
Only existing matching identities in the matching room incarnation are updated. A body packet
cannot create a drawing. Omitted optional body fields clear their prior values.

Shapes are already in the room frame. Custom world shapes are never rotated again; intrinsic
box forms use their body pose. Acoustic presence and movement remain in Client.Spatial for audio
and the listener's eyes. They cannot create, remove or translate physical drawings.

`Room.Weather` carries `{num, room_lifetime, weather, light}` when the weather over the room changes: both take the place
of the layout's own, in the matching room incarnation only.

### `Room.Beyond`: the next room through its doorway

`Room.Beyond` carries `{num, room_lifetime, beyond}`: what this viewer sees through the open doorways of the room `num`.

| Field | Meaning |
|---|---|
| `beyond[].exit` | The doorway, by its name in `exits`. |
| `beyond[].at` | Where the middle of the next room's floor stands, `[x, y, z]` in this room's frame. |
| `beyond[].layout` | The next room as its own Room.Layout, in its own frame. Its `things` are only those in this viewer's line of sight through the doorway. |

A doorway nothing can be seen through (shut, too dark beyond, nothing in line) is left out, and `beyond` is empty when
that is so of all of them. It goes one room deep. It is sent after each Room.Layout, about a second after the viewer
walks, and when a door or something in a room next door changes; each one replaces the last. It is kept while the room is
the same incarnation and dropped with it; one for any other room is ignored.

Your eyes draws each next room where it stands (`src/map/nextRoom.ts`), exposed as the room you are in, so a brighter room
looks brighter. It is lit evenly at its own `light.lux`, with its glows, not by its own lamps, which would light this
room too: what light it sends in is already `light.openings`. Between two rooms that share a wall only this room's side
is drawn, and the next room stands behind it. What is beyond cannot be selected. The Plan and the Dollhouse show the room
you are in alone.

A new Room.Layout replaces the scene. Room.Info for another room clears it. Ordinary native
setters announce geometry, membership, state and finish changes; raw administrative property
assignments do not promise automatic publication.

### `Room.Action`: what a person is doing

Sent once, as it begins, to each viewer who can see the person:
`{num, room_lifetime, id, lifetime, action, name, seconds, target?, motion?, tool?}`.

- `id` and `lifetime` are the person's in `Room.Layout`. An action for another room, or for anybody not in the layout, is dropped, as is a malformed one.
- `action` is the kind: `social`, `ability`, `craft`, `work` or `travel`, among others. `name` says which one of that kind (`wave`, `hammer`, `felling`). It is empty for an ability: the viewer learns that somebody cast, not what.
- `seconds` is how long it goes on, 0 for a moment.
- `target` is there only when this viewer can see that too.

- `motion` is how the body moves, fitted by the game to this body: `{period, parts, start?, moving?, flow?}`. `period` is the seconds one round
  takes, 0 for a pose held. Each part is `{part, keys}`, and each key `[share of the period, [a, b, c]]`, the shares
  rising from 0 and below 1. The part passes smoothly from key to key, and from the last to the first.
  - `right_hand` and `left_hand`: where the middle of the hand goes, metres in the body's own frame as a person's
    `form_parts` has it (the wearer's left +x, back +y, up +z), from the floor, with the trunk at rest.
  - `right_foot` and `left_foot`: where the ankle goes, in the same frame, whatever `hips` does.
  - `torso` and `head`: radians bent forward, turned to the wearer's left and tilted to the wearer's left.
  - `hips`: how far the whole figure is shifted, metres, in the same frame.
  - `body`: the whole figure's lean about the hips, in radians as `torso`. It takes the feet along, as a swimmer's.
  - `tool`: the way what is held points from the hand, a direction in the same frame, carried by the trunk as the hands are.
- A body with a form of its own (a horse, a bird, a snake) is drawn from its `form_parts`, and its `motion` turns those.
  There a row is `{part, at, on?, with?, keys}`. `part` is a `role` in `form_parts`. `at` is its hinge, a point of that
  part's own unit box (-0.5 to 0.5 along each `basis` column). `on` is the role that carries it, whose turn it follows
  before its own, and `with` lists the roles that move as one with it. A key's `[a, b, c]` is how far the part is turned
  from rest: a rotation vector in the body's own frame, its direction the axis and its length the radians.
- `flow: 1` passes through the keys without coming to rest at each. `start` is the share of the round to begin at.
- `moving: 1` marks a gait: how somebody walks, runs, wades, swims or crawls. One is sent as a journey begins, and again
  if it changes on the way; its round is two steps, and `start` makes the drawn foot land when that step is heard. It
  goes on while the person moves, under anything else they do meanwhile, until `seconds` are up or a `travel` action
  without a `motion` says the journey has ended.
- `tool` is what the person is working with, the same record as one of `appearance.held`, sent only to a viewer who can
  see it. It is drawn in its hand while the motion lasts. The one already held there is used if it is the same thing;
  anything else in that hand, and the same thing lying in the room, is hidden meanwhile. A `tool` that cannot be drawn
  is left out and the body still moves.

A viewer who can see the target is sent a movement that touches it, and one who cannot is sent the plain movement.

The game owns every movement: a tool, a plant, a gesture or a craft step says its own. `src/map/figureAction.ts` only
bends the joints of the body frames to get there, with what is worn or held on them, then puts the figure back. It never
works a movement out from `action` or `name`: without `motion` nothing moves, and what the person was doing goes on, but for the end of a journey. A
body without the human skeleton does not move. Walking off ends work, but neither a gait nor a momentary gesture; changing
posture ends them all, and turning on the spot none. Reduced motion shows none of it.

People and things also glide between the places the layout gives them (`src/map/roomGlide.ts`).

## In the client

### The Room tab: one picture, one list of things, one list of people, one selection

The Room tab holds, from the top: the room's name and area; in a spatial room the picture
("Room layout", below) with its size and finishes; then **Exits**, **Things** and **People**. A
room that is not spatial has no picture and the same three lists. The Map tab holds only the area
map: Here, Go to and its picture.

**Exits** is one list. Each `Room.Info` exit is a button that sends it, followed in a spatial
room by where its doorway is ("west", then "0.9 m doorway in the west wall, 1.3 m from the south
wall"); the doorway is the `Room.Layout` exit whose `name` is the same key. An exit the layout
gives no doorway for is its button alone, as every exit is in a room with no layout. A doorway
the layout draws that `Room.Info` lists no exit for comes last, in words with its name and no
button ("hatch: not in a wall, …").

Each thing and each person is listed once. The lists are joined by id from three messages:
`Char.Items` (the room's items, with their `verbs` and `earcon`), `Room.Layout` (`things`, the
same ids) and `Room.Players` (names only).

- **Things** keeps the order of the room's item list, followed by things only the layout holds
  (a biscuit on a plate). A row is the thing's name and where it is: "portable radio, on the low
  table". Where is the server's `relation.text` when it sends one; otherwise the place by the
  walls ("1.2 m from the north wall, near the west wall"), or "no size or place given" for a
  thing sent without shapes. After that come "mounted 1.2 m up" or "fixed in place", and the
  native details (`faces north`, `open`/`closed`, `lit`/`unlit`, the electronics `mode`). An item
  the layout does not hold is listed by its name alone. Each thing on a surface has its own row.
- **People** are those the layout calls `player` or `person`, you included ("Ondine (you)"),
  plus any `Room.Players` entry the layout does not hold, in name order. A row is a small
  head-and-shoulders portrait drawn from `appearance` (decoration, hidden from screen readers),
  the name, and the server's `label` in brackets: "Ann (the red-haired woman)". In a room with no
  layout, a player is told from a thing by matching the item's name to a `Room.Players` full
  name, as before.

There is **one selection**, kept in the items store (`selected`: the id, with the thing's layout
`lifetime` when it has one). The selected row in either list, the outlined thing in the picture,
the selected row in the Inventory tab and the thing interact mode is on (`docs/keystrokes.md`)
are all that one value. It is set by arrowing to or clicking a row, by clicking a thing or person
in the picture, by interact mode's Tab, or by activating a name in the room's text ("Names in the
room's text", below). Selecting never sends a command. The selection clears
when its thing leaves the list, the layout or the room, when the layout sends the same id with
another `lifetime`, and when `Room.Info` names another room (something you carry stays selected).

Under each list is the selected row's card:

- A thing's card: its name, where it is, what it is and is made of when the layout says
  (`classes` and `material`: "table, wood"), and one button for each verb the server listed in
  `Char.Items` and no others. A thing only the layout holds has no buttons. Under the card are
  the thing's parts and drawers (next two sections).
- A player's card: portrait, name, the server's `label`, where they are, and Page, Say To, Look
  and Follow. The commands use the player's `Room.Players` name, found by matching it to the
  layout's name for them, because `Room.Players` carries no id.
- Anyone else's card (a person who is not a player, or you): name, where they are, and the verbs
  the server listed for them.

Rows and cards follow `Room.Layout` and `Room.LayoutUpdate` quietly: nothing is announced and
focus never moves. When the selected thing leaves while focus is in its card, focus returns to
its list, which then selects the row now in that place; when focus is on the list itself, the
list selects that row at once. With focus anywhere else the selection just clears. The Inventory
tab's list does the same.

#### Names in the room's text

In a room description sent as an HTML line (`Client.Html` `Add_html`), the server may bind a name
to what it names:

```html
On the low table are <a class="thing" data-thing="#29612">portable radio</a> and a plate holding
<a class="thing" data-thing="#29613 #29614 #29615 #29616">four biscuits</a>.
```

`data-thing` is one or more object ids, each `#` and digits, separated by single spaces: the same
ids `Char.Items` and `Room.Layout` use. A grouped phrase lists its members. The server sends no
`href` and no other attribute. On telnet, and in an ANSI line, the same sentence is plain words;
the client never matches words to things itself.

The client keeps `data-thing` only on `a.thing` and only when the whole value has that form
(`src/components/serverHtml.tsx`); any other value, and `data-thing` on any other element, is
removed and the name stays as plain text. A name it keeps gets `href="#"`, so it is an ordinary
link in the transcript: a screen reader lists and announces it as a link named by its text
("portable radio, link"), Tab reaches it, and Enter or a click activates it. Nothing is added to
what is spoken.

Activating a bound name never sends a command and never changes the input. It takes the name's ids
in order and finds the first that is here now: in the Things or People list of the Room tab (the
room's items and the layout's things), or carried. That one becomes the selection; the sidebar is
shown (and expanded) with the Room tab, and focus moves to the list that holds it, Things or
People, with its row selected and its card and the server's actions under the list. For a grouped
phrase the members are that list's rows: the first is selected and the arrow keys reach the
others. A name whose thing you are carrying lands in the Inventory tab's list instead. When none
of the ids is here any more (an old line, or the thing has left), nothing is selected, focus stays
on the link, and "portable radio: no longer here" is announced politely.

A bound name works the same in older transcript lines and after a reload, because lines are kept
as their source and rebuilt. Copied text and the saved log hold the name as plain words.

### Inspecting a construction

Select an object under **Things** in the Room tab. Under its card, each visible construction part
has an **Inspect** button unless it has a drawer control. Press Enter to read
the MOO's description. Dollhouse and Your eyes also let you click the part: that selects the
object and presses the same button.
On the trestle writing desk in the Balmoral Towers office, inspecting the slab
sends the same command as typing `look writing-slab on trestle writing desk`.
When two parts on one host share a label, their buttons include their role paths.

The MOO sends each host's visible `form_parts` in room snapshots and body
updates. Each part has a stable `role` path, a display `label`, and a `center`
in metres relative to the host's pose centre. The three values in `size` give
the part's box in metres. Each corresponding `basis` vector (a unit column)
points along that side in host-local coordinates. A builder can change the parts
by choosing a different construction in `@autoform`. Anyone watching receives the new parts.

Every part has a `shape`: `box`, `cylinder`, `sphere`, `capsule`, `cone`, `lathe`, `extrude`, `sweep`, `loft` or `mesh`.
Each shape fills its box. Its axis is basis 3, from `-size[2]/2` (bottom) to
`+size[2]/2` (top). A round shape's cross-section is an ellipse `size[0]` by `size[1]` across.

- `cylinder`: an elliptic cylinder.
- `sphere`: an ellipsoid of diameters `size`.
- `capsule`: a cylinder with half-ellipsoid end caps, each `min(size[0], size[1])/2` high, `size[2]` long in all.
- `cone`: a frustum. `top` (0 to 1) is the top diameter over the bottom one; 0 is a point.
- `lathe`: `profile`, a list of `[r, z]` pairs, is revolved about the axis. `r` is the radius as a
  fraction of the half-extent (0 to 1, scaled by `size[0]/2` and `size[1]/2`); `z` is the height
  fraction from the bottom (0 to 1). The client draws it from bottom to top and closes an end
  whose radius is not 0.
- `extrude`: `outline`, 3 to 128 `[x, y]` fractions of the box (0 the low face, 1 the high),
  a simple anticlockwise polygon, carried through the box's whole height (along basis 3). Optional
  `bevel` `[inset, depth]`, metres: each face is the outline moved in by `inset`, joined by a
  chamfer to the full outline `depth` in from that face (`depth` at most half the height). Where
  the outline is too narrow for the inset, the client insets it as far as it stays a simple
  outline: a blade whose inset reaches its middle, with `depth` half its thickness, ends in a sharp
  edge all round. With `wall` it is open at the top and takes no bevel (a bevel sent beside a wall
  is not drawn): its cavity is the outline set in by the wall, from `wz` above the bottom to the
  top. The inset is an exact mitre, as the MOO's `$blueprint:outline_inset` measures it: in units of
  the wall (x / `wx`, y / `wy`) every edge moves 1 to its left and each corner goes where its two
  moved edges meet, however sharp, then the outline is stretched back.
- `sweep`: `path`, 2 to 32 `[x, y, z]` fractions of the box, and `radius`, one value per point,
  metres: half the section's thickness there; `aspect` (default 1) is its width over its thickness,
  so its half-width is `radius * aspect`. The width lies across the path in the x-y plane (level)
  wherever the path is not upright, and never flips from one point to the next. With `smooth` true
  the path is a curve through the points (centripetal Catmull-Rom), the radius changing evenly
  between them; otherwise it runs straight between points and the section turns about each joint,
  so a bend is rounded on its outside. Each end is closed round: half an ellipsoid reaching
  `radius` past the end along the path. The box is the tube's bounds; a smooth curve may bulge a
  little past it. With `wall` it is a tube open at both ends, each end a flat ring: its bore follows
  the path with each section's half-thickness and half-width less the wall's thinnest value
  (`min(wx, wy, wz)`, in the radius's metres).
- `loft`: `sections`, 2 to 16 of `{"z": fraction, "outline": [[x, y], ...]}`, z rising, every
  outline the same number of points (3 to 48) and anticlockwise; point i of each section is joined
  to point i of the next, in straight lines or, with `smooth` true, curves through the sections.
  `caps` (`both` when absent, `none`, `top`, `bottom`) says which end outlines are closed. `holes`
  lists openings `[s0, s1, i0, i1]` (zero-based): the skin between sections s0 and s1 and between
  points i0 and i1 is left out, wrapping past the last point when i0 > i1 (arm, neck and face
  openings). With `wall` the loft is a shell that thick, set in from its skin, with every opening
  and open end edged; without a wall a loft with an opening or an open end is a bare skin, drawn
  from both sides.
- `mesh`: a model's own triangles (one imported from STL or 3MF). `mesh` is the URL of its file,
  `https://mongoose.world/cad/mesh/<16 lowercase hex digits>.json`; `tris` (a whole number, 1 to
  20000) is how many triangles the file holds; `hull`, 4 to 64 `[x, y, z]` fractions of the box,
  are points whose convex hull stands in for the model. The file is JSON `{"verts": [[x, y, z],
  ...], "tris": [[a, b, c], ...]}`: each vertex fractions of the box (0 to 1), each triangle three
  0-based vertex indices, anticlockwise seen from outside. The vertices are placed as an extrude's
  and a loft's points are, so a box stretched unevenly stretches the model with it. The URL names
  its content, so the client fetches each URL once, however many parts name it, and keeps it while
  the page is open. Until the file arrives the part is drawn as its hull; then its own triangles
  replace the hull where it stands. A file that cannot be fetched (the request fails or is not
  2xx), or is not a mesh file (a vertex not three numbers from 0 to 1, an index out of range, or a
  triangle count other than `tris`), leaves the hull drawn; a failed fetch is tried again the next
  time the room is drawn. The server must answer `/cad/mesh/` with CORS for the client's origin.
  `arc`, `round`, `bevel` and `wall` are not allowed on a mesh.
- A `box` may carry `round`, metres: its edges and corners are rounded to that radius (at most half
  its shortest side). With `wall` as well it is open at the top, and its cavity's edges are
  rounded to `round` less the wall (square when the wall is thicker).
- A `cylinder`, `cone`, `sphere`, `capsule` or `lathe` may carry `arc` `[start, sweep]`, radians
  about its axis from basis 1 toward basis 2, `sweep` between 0 and a whole turn (exclusive). Only
  that part of the turn is drawn, and its two cut faces are closed. For an elliptic section the
  angles are those of the circle the ellipse is stretched from, so an arc keeps `sweep / 2π` of the
  shape's volume. With `wall` it is a curved plate: a `sphere` or `capsule` shell (a visor, a
  pauldron) shows its inside and its cut edges; an open-topped shape keeps its cavity.

The shapes are shaded round where their surface turns by less than 40 degrees between neighbouring
faces and drawn with an edge where it turns more.

An optional `wall` `[wx, wy, wz]`, metres along basis 1, 2 and 3, makes the part hollow.
A `box`, `cylinder`, `cone` or `lathe` is open at the top: its cavity is the same shape
`[a - 2wx, b - 2wy, c - wz]` with its floor `wz` above the bottom, and Dollhouse and Your eyes
draw its outside, rim and inside, so a cup or a bowl reads as hollow. An `extrude` is open at the
top too, its cavity its outline set in by the wall (see `extrude` above). A `sweep` is a tube open
at both ends. A `sphere` or `capsule` is a closed shell (cavity `[a - 2wx, b - 2wy, c - 2wz]`,
same centre); only its outside is drawn.

A part may carry `emits: true`: its thing's light comes from it (see "Light"). Any other value is
treated as not sent; the part is still drawn.

A part may carry `material`: `{"species": "steel", "family": "metal", "colour": "#B2AEA7", "response":
"metal", "reflectance": 0.4262, "f0": 0.6425}`, what it is made of, that species' family
(`$material_engine.profiles[species]["family"]`) and the species' measured look. A `material` that is not
an object with a non-empty `species` and `family` is ignored; the part is still drawn, as one without.

**Measured look.** `$gmcp_room:layout_material` adds it from `$material_engine:optics` to every thing
and part material whose species has optics: `colour`, the sRGB `#rrggbb` of the species' linear colour,
whose photopic luminance is `reflectance` (0 to 1); `response`, how its surface takes the light (`matte`,
`satin`, `gloss`, `metal` or `glass`, a classification by kind); and `f0`, its reflectance at normal
incidence, for metals and clear dielectrics; and, for a clear material that tints what passes through it
(coffee, wine, tinted glass), `attenuation_colour` (sRGB `#rrggbb`), the colour white light takes after
`attenuation_m` metres inside it (three.js's `attenuationColor` and `attenuationDistance`). A look missing
any of `colour`, `response` and `reflectance`, or with one malformed, is not used; an `f0` outside 0 to 1,
an `attenuation_colour` that is not `#rrggbb` or an `attenuation_m` that is not a positive number is left
out and the rest kept. Dollhouse and Your eyes draw it so:

- the surface is the `response`'s, the same one a room finish of that response gets: matte rough, satin
  half, gloss smooth under a clear coat, metal a metal mirroring the room, glass clear;
- a metal's colour is its specular colour: the sent colour scaled in linear light so its luminance is
  `f0` (steel and aluminium send the reflectance of finished, rough surfaces and the `f0` of the clean metal);
- a glass (glass, water, a gas) is drawn clear, letting light through with both faces drawn and casting no
  shadow; its sent colour is its surface reflection, which the index of refraction already gives, so the
  index comes from `f0` (n = (1 + sqrt f0) / (1 - sqrt f0), held at three.js's 2.333). Inside it is tinted
  by `attenuation_colour` over `attenuation_m`, through as much of it as the light crosses: a part's own
  extent (its smallest dimension through its thinnest axis), a hollow part's wall, a thing drawn as boxes its
  smallest dimension, so a pane barely tints and a cup of coffee is dark;
- anything else is drawn in its sent colour.

A part's colour is its `colour` when sent, else its material's measured colour; its surface is its
material's. A part whose material has no measured look is drawn neutral with the plain matte surface; a
part without `material` is drawn as its host. The client never picks a colour or surface from a species
or family name.

A part that moves carries a `joint`. Its `center` and `basis` are then its rest pose:

- `type`: `hinge` or `slide`.
- `axis`: a unit vector in the host-local frame, the same frame as `center` and `basis`.
- `origin`: the hinge's pivot, host-local metres. Hinges only.
- `range`: `[min, max]`, radians for a hinge, metres for a slide.
- `position`: where the part is now, inside `range`.

A hinge turns the part `position` radians about `axis` through `origin` (right-hand rule: a
positive turn about an axis pointing up is anticlockwise seen from above). A slide moves it
`position` metres along `axis`. An open drawer arrives at rest with a slide joint whose position
is how far it is pulled out; a part that is not seen is not sent.

Every view draws a jointed part where its joint has it now. When a new Layout moves a part of the
same thing (matched by its `role`, or by its drawer when it has no role), Dollhouse and Your eyes
swing or slide it there from where it was drawn, in a quarter of a second. With reduced motion
asked for in the system settings, it is drawn at once in its new place.

A list holding any part the client cannot draw (no or unknown `shape`, a cone without `top`, a lathe
without at least two `[r, z]` pairs in 0 to 1, a wall as thick as its part, a joint with an unknown
type, an axis that is not a unit vector, a hinge without `origin`, or a `position` outside `range`;
an extrude whose outline is not 3 to 128 fractions running anticlockwise without crossing itself, or
whose bevel is deeper than half its height; a sweep whose path is not 2 to 32 points of fractions
with one positive radius each, or whose aspect is not positive; a loft whose sections are not 2 to
16 rising outlines of the same 3 to 48 points, none clockwise, whose caps are another word, or whose
holes are not whole numbers inside its sections and points; a `wall` on an extrude that is 0
across or too thick for its outline (set in by it, the outline would close up, turn an edge back or
cross itself); a `wall` on a sweep whose thinnest value is 0 or not less than its smallest radius
and that radius times its aspect; a mesh whose `mesh` is not a `/cad/mesh/` URL as above, whose
`tris` is not a whole number from 1 to 20000, whose hull is not 4 to 64 points of fractions, or that
carries a `wall` or `bevel`; a
`round` other than on a box, or more than half its shortest side; an `arc` other than on a turned
shape, or not less than a whole turn; `smooth` that is not true or false) is not drawn at all.

The Plan draws a thing with parts as its parts seen from above, the highest over the rest: an
upright round part as an ellipse the size of its widest ring, any other part as its outline (the
convex outline round it: an arc's wedge, an extrude's outline, a sweep's tube, a loft's sections, a mesh's hull points).
It draws no table, seat or door symbol over such a thing; its parts show what it is.

### Previewing forms

To look at a form before any live object uses it, draw it headless with the client's own scene code:

```
uv run --no-project --python 3.12 python C:/Users/Q/code/devtools/private_desktop.py run LayoutPreview -- node scripts/preview-layout.mjs <in.json> <outdir>
```

Run it from the repository's root; `private_desktop.py` keeps it off the visible desktop, and the browser it starts
is headless anyway. `<in.json>` is either a Room.Layout as the game sends it (with `size` and `things`; people in
it are drawn as figures), or one thing: its box `"size": [w, d, h]` in metres, and any other keys of a Room.Layout
thing, exactly as Room.Layout sends them, for example
`{"size": [0.2, 0.05, 1.1], "name": "sword", "form_parts": [...], "material": [{"species": "steel", "fraction": 1}]}`,
or a person: `{"size": [0.5, 0.3, 1.75], "kind": "player", "appearance": {...}}`. A key the game adds to things later
is taken the same way. A Room.Layout may also carry `beyond`, Room.Beyond's list, seen in views from inside the room. The thing stands on the floor in the middle of an empty room.

The script writes `front.png`, `three-quarter.png`, `side.png`, `back.png` and `top.png` (960 by 720) into
`<outdir>`: front from the south, side from the east, back from the north, top straight down with north up, each
framing everything drawn, with the room's walls and ceiling left out and its floor, lights, materials and shadows
kept. It is lit as "Light" above says, bounce light included (baked with the walls and ceiling in place, and the
line `bounce light: N probes ..., baked in ... ms` printed): by the input's `light` and its things' `light`, else by the neutral fill,
which casts no shadow (give the input a `light`, and a thing with a `light`, to see one lit and shadowed). It prints a line per thing: `#1 sword: 4 parts, drawn`, or, when the client would not draw its parts (one part
it cannot draw drops the whole list; see above), the decoder's reason, naming the first part it rejects by number and
role:

```
#1 sword: 4 parts, NOT DRAWN: part 0 (blade): "bevel" must be [inset, depth] in metres, neither negative, depth at most half the height (0.0035)
```

For a person or a stand it also prints a line for each worn or held thing the client would not draw, with the
reason: a garment whose parts it cannot draw (it is then coloured by area), naming the first part it rejects, or a
held thing it leaves out:

```
#1 Ada: appearance garment 3 (an open-faced steel helm): parts not drawn, coloured by area: part 0: "frame" "tail" is not a body frame (head, neck, …)
```

Options, after the two paths: `--close floor,<thing id>,...` also writes a close look at each target, the floor
from 0.9 m (`floor:x:y` at the floor point (x, y)), a thing from about twice its size, or
`camera:x:y:z:tx:ty:tz` from one point towards another (`close-<target>.png`), to see surface detail; `--time`
prints the mean milliseconds per frame of the three-quarter view and the close floor, with the surface detail and
without it; `--gpu` draws on the machine's graphics card (ANGLE on Direct3D 11), still headless, instead of the
software renderer, whose timings mean nothing; `--plain` draws every picture without surface detail, to compare.
Quote a thing id in the shell: `--close '#29293'` (an unquoted `#` starts a comment).

It exits 0 when everything is drawn; 1 when a part list is not drawn, the file is not JSON or not one of the two
forms above (each said in a line), a worn or held thing is not drawn, or the page reports an error; 2 when the command line is wrong. The page it
loads, `src/preview/layoutPreview.html`, is not part of the app or its build.

### Using a fitted drawer

In the Room tab, select the desk under **Things**. Under its card, focus
**Open upper-left drawer** and press Enter. Visible contents appear immediately
after the drawer button. **Get** takes the named object. In Dollhouse and Your
eyes, clicking the visible drawer face selects the desk and activates the same button. A person
using ordinary text commands can open, close or empty the drawer while you watch.

A part bound to a drawer also carries
`fitting` with the real drawer's `id`, `lifetime`, `name`, `opened`, current
`command` and visible `contents`. Each visible item has its own identity and
get command. A closed drawer has an empty contents list. An empty command
disables the corresponding control.

### Room views

The Room tab shows the room under "Room layout", in one of three views chosen with the View radio
buttons (the choice is kept across rooms). The room is drawn once; three.js is loaded only when
Dollhouse or Your eyes is the chosen view and the Room tab is showing. While another sidebar tab
shows, or the sidebar is collapsed or hidden, a 3D view is not kept: nothing is loaded, built or
drawn. Coming back to the Room tab draws it again in the same view with the same selection; the
Dollhouse starts again from its whole-room view. The Plan stays as it was, zoom included.

In every view, clicking or tapping a thing or a person selects it (the one selection, above); a
click that dragged the view more than 4 CSS pixels selects nothing, and moving the pointer over
the picture selects nothing. The selected thing or person is marked by shape as well as colour:
in the Plan a dashed frame round its footprint (a dashed ring round a person's token) with its
label bold and underlined; in Dollhouse and Your eyes a thing's own shapes lit white (a thin sword
among other blades is the bright one; what stands in front of it still hides it, so the mark never
covers its neighbours) and, round its box, a thin bracket at each corner, drawn over whatever stands
in front so it can be found; a person gets the brackets only. Its label is bold, underlined and boxed.
In every view the selected thing's or person's label is placed first, so it always shows where
there is any room. The mark follows the thing when it moves and stays through a change of view. You, in
Your eyes, are not drawn and so not outlined. A saved SVG carries no selection mark.

The three views:

- **Plan**: the drawing from above, described below.
- **Dollhouse**: the room in 3D, seen from above one corner, far enough out for the whole room
  however large. Drag, or one finger, to turn it. The wheel zooms toward what is under the
  pointer, and a pinch toward what is between the two fingers where it began: a person's face
  when that point is on or within 12 CSS pixels of a person's name label as shown (the nearest
  label; it wins over anyone else's head nearer the point), else when a person is drawn within
  12 CSS pixels of it (the nearest one; in both cases only if nothing hides their face; half the
  24 px minimum target of WCAG 2.2 criterion 2.5.8, so a person a pixel tall in a large room can
  still be picked), else the thing or wall there, else the room's floor there. Pointing over the
  walls or through a doorway into the dark heads for nothing new: the zoom goes on toward the
  point the view turns round, which is in the room or on its walls. So a zoom never heads for a point outside
  the room and never takes the camera through a wall. Either brings it to
  the middle of the picture as it comes closer (about twenty wheel notches from the whole-room
  view to a person close up, in a room of any size; a pinch comes as much closer as the fingers
  spread apart), and stops short of it: never nearer than 0.5 m, and never inside a person it
  zooms onto (their box and 15 cm round it). A person in an animal form (a duck, snake or song bird) is
  drawn smaller than their box, or coiled beside a thin one: they are picked by the figure as drawn, the
  zoom heads for the middle of that figure, not a person's head height, and stops where the whole animal
  fits the picture (its bounding sphere in the field of view, with a tenth to spare), never so near that the
  camera's near plane (5 cm) cuts it. An animal that fits nearer than 0.5 m (a song bird 12 cm tall fits at about
  a quarter of a metre) lets the camera come that near, and each notch toward it goes as much faster as brings the camera
  there in the same twenty notches that bring it from the whole-room view to a person close up; as many notches
  back out return as far. A person, a duck and a snake zoom exactly as before.
  Turning then goes round it, so you can turn until a person faces you. A person whose figure is drawn under
  16 CSS pixels tall (a song bird across a 10 m room, anyone in a very large room) gets a thin ring on the floor
  round it, about 11 px across on screen, in the colour of their name label, at full strength under 10 px and
  fading out as they grow to 16 px; the figure itself is drawn at its true size. Your eyes show no rings. On the picture the arrow keys turn
  it, `+` and `-` zoom toward and away from your own figure (its middle when you are an animal form, as near as it
  fits when that is under 0.5 m; the room's middle when you are not in the layout), and `0` returns to the start. Walls on the camera's side are cut low so they never hide the room.
- **Your eyes**: the room in 3D from where you stand (your `Client.Spatial` position), facing
  your `Client.Spatial` forward, turning as you turn. `+` and `-` on the picture, or the wheel,
  narrow and widen the view (up to about seven times closer); `0` returns to the normal view.

In both 3D views a wheel event counts as at most one notch, and a smaller one in proportion to a
notch of 100 pixels, 3 lines or a page, so a trackpad or a high-resolution wheel zooms smoothly.
That makes every notch of a mouse wheel one notch as browsers send it (read in their source, not
measured): Chromium sends 100 px on Windows at the default 3 lines at any display scale (200 px at
6 lines) and 120 px on Linux; Firefox sends 3 lines (6 with its own speed-up) when the page reads
`deltaMode` first, as this view does. Chromium divides a notch by the page zoom (50 px at 200%),
which the event alone cannot tell from a trackpad's delta, so there a notch counts as that fraction.

In both 3D views a name label sits just above the top of the head as drawn (hair, hat or antlers
included), or above the middle of a thing's top, at every zoom. No label, a person's or a
thing's, is placed over anyone's head as drawn, so none covers a face. Where a label would
overlap another label or someone else's head, the later one (people first, you first among them)
moves up, or a little sideways, by the least that frees it, its bottom never more than two of its
own heights above that top. Sideways, a thing's label goes only while its text still spans the
middle of the thing; a person's label only while its own middle stays over that person's head as
drawn, so it never sits over the space beside them and reads as a neighbour's. One with no such
place is left out until zooming makes room (the Room tab's lists still name it). Labels are
placed by their size as drawn; two side by side keep a few pixels apart and two one above the
other a third of a line, so a crowded shelf shows fewer names, each readable.

In the Plan a thing's label goes on its thing or just beside it, never over a shelf, table or
other thing it is not on and nearer that than its own; a name wider than a shelf against a wall
slides back inside the room. A label with no such place is left out (the lists still name it).

In every view things are drawn by what they are, from the first of their `classes` the client
knows: a table as a top on legs, a chair or other furniture as a seat with a back only when its
native front is supplied, a bookshelf or cabinet as a tall box with shelves, a moving photograph as a framed
picture, a TV as a dark screen, a door leaf as a door, a book or note as a flat block; anything
else as its boxes and spheres. In 3D they are drawn in their largest material's measured look (see
"Measured look" under form parts); a thing whose material has none, or that sends no material, is a
neutral stone, plain. A thing without form parts that sends `colours` is drawn in its first colour
with its material's surface. The floor, walls and ceiling are drawn in
their finish's `colour` and `response` (matte, satin, gloss, metal, glass), else in plain fixed tones.
The room is lit only as "Light" above says; things and people cast shadows and take them, floor,
walls and ceiling take them. The shadows are redrawn only when the room or something in it changes,
never while the view turns. People are figures: head, body, arms and legs sized by their height and
build, painted with their skin, hair, eye and garment colours, with hair by length and texture,
facial hair, a head garment, and parts for their traits; standing, sitting or lying as `posture`
says, and turned by their native physical body quaternion. Where two
neighbouring colours fall below 3:1 contrast, a thin dark or light line lying close to the body
outlines the seam, whatever their hues: colours told apart by hue alone look alike to someone
with red-green colour blindness. At a beard's edge that line is a tone of the
hair itself, moved toward light or dark until it stands 3:1 off the skin, about 5 mm wide and lying
on the hair, so it reads as the hair's edge (a grey edge on black hair over dark skin), not as a
band. At the hairline the same tone is drawn on the hair itself: across the forehead and temples
the hair's last rows are shaded in strands of different lengths toward it, fading out a little way up, with no separate
line, band or row of points, and not on to the sides of the head. The hair's edge comes in to lie on the head all
round, so even full curly and coily hair meets the forehead and temples with nothing showing between hair and head; the
hair over the head is lit smoothly all the way round, with no line in its shading down one side,
and its rim is closed in to the head by a narrow band, so from a little above and up to 40 degrees to either side
the eye never looks in under it to the room behind. From behind, nothing shows through hair worn down: its front
edges come out from just inside the hair over the crown, and lie on the head below it; curls and coils to
the jaw lie clear of the curls over the crown, which never show through them.
The collar line on the neck is the clothing's colour toned off the neck the same way. Brows
are the hair's colour toned the same way, set below the hair's front edge and clear of it; eyes
have a white and an iris in the eye colour, or a dark pupil when there is no eye colour, and on skin
nearly as pale as the white (very pale to light) a lid round the white in the skin's tone off it;
the white and the iris are shallow round domes on the face and the lid a round ring, never six-sided. Cropped hair lies close; short hair stands plainly fuller over the crown. A beard or stubble covers the cheeks and chin up to the
sideburns, leaving the mouth; a beard is shaded in strands toward its own tone off the skin, so a
beard of the skin's darkness or paleness shows as a beard; stubble is a shadow plus a stipple of
points toned off the skin. Curly, coily and wavy hair is
raised in curls or waves whose peaks catch a sheen of the hair's colour (lighter on dark hair,
darker on light hair), on loose and tied styles alike; a wave's crest swings up and down round the
head rather than lying level; a bun stands clear of the head with a lit
crown and a tie. Brushed hair has a parting on the left with the scalp showing along it and a
combed fringe sweeping from it down toward the right temple; a mohawk's crest stands up as a ridge
along the middle of the head from the forehead to the nape. Hair worn down past the jaw follows
the back of the head, comes in at the nape and spreads out over the shoulders; straight hair shows
strands and uneven ends, wavy hair waves down it in broad slanting waves broken a little strand by
strand. It starts lying on the hair over the crown, as
close to the head at the sides as that hair is, and comes out to its own outline below, without a
seam or step; toward the face its top comes down (straight hair no lower than just under the edge of the hair over
the head beside it, so no wedge of the head shows between them at ear height) and its front edges lie on the head past the ears,
then come forward beside the cheek and jaw and go back in toward the neck below the jaw, each edge
strand by its own amount. Wavy, curly and coily hair worn down (past the jaw, or wavy to it) carries
the waves, curls or coils of the hair over the crown on into its top round the back of the head, at
full strength and in the same shading, and its own waves or locks take over a little lower, lock by
lock; there each lock starts a little up the crown, by its own height, so where the hair worn down
begins is a ragged line, never one level edge right round the back of the head. Wavy hair worn down hangs from the
outline of the hair over the crown: where it starts it does not swell out past the crown in a band round the back of
the head, and at the sides its outline widens from the crown's gradually, without a step. Curly and coily hair past the
jaw starts higher up the crown round the sides of the head, where the hair over the crown is still near its widest, and
lies on it there with the same curls and shading, so from behind and to one side there is no ledge where it begins; its
front edges stay forward beside the face down to the shoulders and go back in toward the neck only below them.
Curly and coily hair to the jaw carries on the round and the curls of the hair over the crown and
closes in from the hair's own width to end above the jaw: one rounded mass that never stands out
past the head at the ears; curls to the jaw close in from where they start, so from behind they are no wider than the
hair over the crown. Curly and coily hair past the jaw hangs in ringlets: locks side by side
with open grooves between them, each with its own twist rate, phase, width and length, so no
pattern repeats from lock to lock and no row of highlights lines up across them, each turning every two
(coils) or two and a half (curls) rows of the fall so it reads as curls rather than a rope or a smooth fall, their sheen softer
than the curls over the crown, and each coming in below the crown at its own height; coils in
narrower, tighter locks than curls. A figure is kept under 5,000 triangles
with every feature and trait. The portrait outlines skin and clothing in the dark or light line, and hair in
the hair's own edge tone along its outer edge only, never along the hairline across the forehead
(that line made dark hair on dark skin look like a cap). A shaved scalp and a mohawk's sides are a
shadow of the hair over the whole crown, edged the same way, with a stipple of stubble points in
that edge tone; cropped curls and coils end in curls along the forehead, and from chin length on
they come down each temple and end in curls across the forehead, never a straight edge like a
hat's brim; long and waist-length curly and coily locks in front of the face start inside the hair
over the crown at the temples and spread out below it, never jutting out beside it. Short hair
stands higher and wider than cropped. Behind curly and coily hair worn down,
the hair behind the head stays inside the curls over the crown and the locks in front, so its
outline never shows beside them. A mohawk's crest and brushed hair show
their light as lines, not as a lighter copy of themselves. Hair over the head is one mass reaching over the crown, so no bare
crown or head outline shows above it on any face shape: straight hair carries combed strands,
wavy hair waves, and curly and coily hair a scalloped edge (round curls, smaller coils) with
curl marks inside, never a ring of separate curls. Marks are in the hair's sheen; hair close to
the skin's colour shows its light that way (other hair shapes of it, such as hair falling behind
the head, are shaded toward the sheen), and such a beard carries strands in its edge tone. A bun
sits on the crown with nothing drawn inside it (a curly or coily bun has a scalloped edge). It
draws texture on tied styles' caps, the same toned brows and beard edge, short beards
along the face shape's own jaw, swept-back hair standing high off a high forehead, brushed hair
with a parting (the scalp's shadow, under the head's outline) and a swept fringe, and hair worn
down as locks beside the face, in the hair's texture, that end where the hair ends. Each band of
hair worn down hangs fuller than the one before, and long and waist-length hair falls in front of
the face's sides and in over the neck, so the bands also differ in the People list, which shows
only the head inside a circle. A
person without `appearance` is the same figure in the person colour, you in blue. The plan marks tables' legs, seats' backs and doors' swing. The 3D views are
one image to a screen reader with the same name as the plan, and clicking a doorway in them
sends its exit too. A click in a 3D view lands on the nearest thing drawn under it: a thing
standing in front of a doorway is selected, and the doorway behind it is not taken.

- The drawing: walls; doorways as gaps in the walls with their exit names outside; each thing's
  footprint from above (boxes as rectangles, spheres as circles); people as round tokens, in
  their main garment's colour (or skin) with their head in hair or head-covering colour when they
  send `appearance`, otherwise in the person colour; you ringed; fixed things outlined heavier; mounted things dashed; a floor grid, a scale bar and a
  north arrow. Labels move aside so they do not cover each other.
- Zoom with the wheel, a pinch, the Zoom in / Zoom out buttons, or `+` and `-` on the picture;
  drag or use the arrow keys to pan; `0` or Whole room shows the whole room.
- Clicking a doorway sends its exit name, as the exit buttons under the picture do.
- Save as SVG downloads the whole room as a standalone SVG file in the current colours.
- To a screen reader the drawing is one image whose name gives the room's size and how many
  exits, people and things it holds. Below it come the size and the finishes. The exits, things
  and people are the Room tab's lists (above), where each thing and person can be selected from
  the keyboard; the picture
  itself is selected in only with a pointer. Moves update the picture and the lists quietly;
  nothing is announced and focus never moves.
