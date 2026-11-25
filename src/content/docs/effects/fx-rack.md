---
title: The FX rack
description: KUTZ's effects rack — five effects in series after the voices, each with On and Mix, in any order you drag them into.
---

After the voices, the sound runs through the **FX rack**: five effects in a row. Open it on the **FX** tab
of the Modulation row; the row's title changes to "Effects".

![The FX tab: Crush, Tape, Dub delay, Spring and Glue, left to right in their processing order.](../../../assets/screens/fx.png)

## The five effects

| Effect | In short |
|---|---|
| [**Crush**](/kutz-docs/effects/effects/#crush) | Bit and sample-rate reduction |
| [**Tape**](/kutz-docs/effects/effects/#tape) | Saturation, wow and flutter, tone |
| [**Dub delay**](/kutz-docs/effects/effects/#dub-delay) | Tempo-synced echo with ping-pong and feedback that can run away safely |
| [**Spring**](/kutz-docs/effects/effects/#spring) | Spring reverb with drip |
| [**Glue**](/kutz-docs/effects/effects/#glue) | Bus compressor |

## On and Mix

Every effect has an **On** switch in its title and a **Mix** knob:

- **Mix** blends the effect in. At 0 % (the default) you hear the dry sound; at 100 % only the effect.
- **On** takes the effect out of the chain entirely.

All five are switched **on** with **Mix at 0 %** in a new KUTZ, so they are silent until you (or a
[macro](/kutz-docs/modulation/macros/)) turn the Mix up. That is how the Dub, Grit and Space macros work.

## Changing the order

Effects process the sound **from left to right**. To move one, **drag it by its title** and drop it on
another place; the others close up. The new place is outlined while you drag.

The order matters. Some ideas:

| Order | Sound |
|---|---|
| Crush → Tape → Dub → Spring → Glue (default) | Every echo and the reverb tail stay clean while the dry sound is crushed |
| Dub → Crush | The echoes are crushed too, getting dirtier as they repeat |
| Spring → Dub | Echoes of the reverb: a big dub space |
| Glue first | Compress the dry hits, then add effects on top |

The order is saved with your project and can be undone.

## Modulation

Every effect's Mix and most of its other knobs can be [modulated](/kutz-docs/modulation/overview/): drag
an LFO or macro chip onto them. The effects process all notes together, so per-note sources reach them
from the most recent note.
