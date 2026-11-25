---
title: Performance sources
description: Modulation from your playing in KUTZ — velocity, note, random, mod wheel and aftertouch.
---

Five sources come from how you play. Their chips are on the **Macros** tab under **Played**; drag one onto a
knob to use it.

| Source | Value | Per note? | Example |
|---|---|---|---|
| **Velocity** | How hard the note was played | Yes | Velocity on Cutoff: harder hits are brighter |
| **Note** | Which key was played, low to high | Yes | Note on Pan or Cutoff to spread slices out |
| **Random** | A new random value for every note | Yes | Random on Tune at a low depth: no two hits sound quite the same |
| **Mod wheel** | The mod wheel (MIDI CC 1, or the footer's wheel) | No, one value for all notes | Mod wheel on Dub Mix for live delay throws |
| **Aftertouch** | Pressure on held keys, channel or polyphonic | Yes | Aftertouch on Drive to dig in |

"Per note" sources give every note its own value, so two notes played together can be modulated
differently. Mod wheel (like the macros) is one value for everything.

Aftertouch takes polyphonic aftertouch for each key if your controller sends it, and channel aftertouch
for all keys otherwise. A new note starts without pressure.

**Velocity** also changes each note's level directly; how much is set by the
[Velocity](/kutz-docs/sound/voice/#velocity) knob in the Voice panel, separate from any routing.
