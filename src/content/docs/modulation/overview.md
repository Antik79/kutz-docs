---
title: Modulation overview
description: How modulation works in KUTZ — sources, targets, drag-to-modulate, rings on knobs, depth, inverting and removing routings.
---

Modulation makes knobs move by themselves: an LFO sweeping the cutoff, velocity opening the filter, a macro
turning up three effects at once. In KUTZ a modulation is called a **routing**: a **source** connected to a
**target** knob with an **amount**. There are **16 routings**.

## Sources

| Source | What it is |
|---|---|
| **LFO 1**, **LFO 2** | Repeating waves; see [LFOs](/kutz-docs/modulation/lfos/) |
| **Filter env** | The [filter envelope](/kutz-docs/sound/filter/#filter-envelope) |
| **Amp env** | The [amp envelope](/kutz-docs/sound/amp/) |
| **Velocity**, **Note**, **Random**, **Mod wheel**, **Aftertouch** | Played sources; see [Performance sources](/kutz-docs/modulation/performance-sources/) |
| **Macro 1–4** | Four knobs of your own, named Chop, Dub, Grit and Space in a new KUTZ; see [Macros](/kutz-docs/modulation/macros/) |

## Targets

| Group | Knobs that can be modulated |
|---|---|
| Filter | Cutoff, Reso, Drive, Key track, Env amount |
| Amp envelope | A, D, S, R |
| Filter envelope | A, D, S, R |
| Voice | Tune, Detune, Width |
| Stretch | Time, Cycle, Transpose |
| Effects | Every effect's Mix; Crush Bits, Rate, Tone; Tape Drive, Wow, Flutter, Tone; Dub Feedback, Tone; Spring Decay, Tone, Drip; Glue Threshold |

Voice targets are modulated **per note**: with an LFO in Retrigger mode, every note gets its own sweep.
Effects process the mix of all notes, so per-note sources (velocity, note, random, envelopes, retriggered
LFOs) reach them from the **most recent** note.

## Drag to modulate

Every source has a coloured **chip**: on the LFO tabs, on the Macros tab, and the **Env** chips in the
Filter and Amp panels. To add a routing, **drag a chip onto a knob**. The routing starts at 25 %.

![LFO 1 dragged onto the filter cutoff: the ring around the knob shows the routing.](../../../assets/screens/mod-ring.png)

## Rings

A modulated knob shows a **ring** for each routing, in its source's colour, covering the range the source
moves it through. While notes play, a bright marker shows where the value really is at that moment.

## Depth, invert, remove

**Right-click** a modulated knob for its menu. Each routing has a sub-menu:

| Item | Does |
|---|---|
| **Adjust depth with Alt-drag** | Makes this routing the one <kbd>Alt</kbd>-drag changes |
| **Invert** | Flips the routing: the source now moves the knob the other way |
| **Remove** | Deletes the routing |

The menu also has **Modulate by**, with every source (an alternative to dragging a chip), and **Reset to
default** for the knob itself.

**<kbd>Alt</kbd>-drag** a modulated knob to change the depth of its active routing (the last one added
or chosen in the menu) without touching the knob's own value. Hold <kbd>Shift</kbd> as well for finer
steps.

Every routing also appears in the [Matrix](/kutz-docs/modulation/matrix/), where you can set its amount
exactly, and on the LFO tabs.

## Automation

Each routing's **amount** is a parameter your DAW can automate ("Mod Amount 1" to "Mod Amount 16"). Which
source is connected to which target is saved with your project, but isn't a parameter.
