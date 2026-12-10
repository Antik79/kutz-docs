---
title: Slice settings
description: Per-slice settings in KUTZ — start, end, loop point and loop mode, gate or one-shot, choke groups, reverse, pitch, fine, gain, pan and FX amount, for one slice, a bank or all slices.
---

Under the pads sit the settings of the **selected slice**. Each slice keeps its own values: set the kick
short and dry, the snare pitched down and one-shot, a hi-hat reversed.

![The selected slice's settings: a slice looping ping-pong in choke group 1, pitched down 5 semitones.](../../../assets/screens/slice-settings.png)

## One slice, a bank or all slices

The switch at the top right sets what a change applies to:

| Option | A change goes to |
|---|---|
| **Slice** | The selected slice only (the default) |
| **Bank** | Every slice in the selected slice's bank (the 16 pads you see) |
| **All** | Every slice |

With **Bank** or **All**, the value you set is given to every slice in that group: turn Pitch to −3 and
every slice in the bank plays 3 semitones down. It is one undo step. Start, End and Loop from belong to
each slice's own position, so they are greyed out outside **Slice**.

Selecting another slice sets the switch back to **Slice**, so a later change never spreads by accident.

![The switch on Bank, and a slice sending half of its sound to the effects.](../../../assets/screens/slice-scope.png)

The **Resample** button next to the switch records the selected slice into a new slice: see
[Resample](/kutz-docs/slicing/resample/).

## Position

| Field | What it sets |
|---|---|
| **Start** | Where the slice starts, in milliseconds from the start of the sample |
| **End** | Where the slice ends |
| **Loop from** | Where a loop jumps back to (see Loop below) |

Drag the fields, or double-click and type. The flags in the [slice editor](/kutz-docs/slicing/slice-editor/)
show the same three points. When Start or End sits on a boundary shared with the neighbouring slice,
both slices change. A slice is always at least 32 samples long.

## Loop

What happens when a held note reaches the slice's end:

| Option | Behaviour |
|---|---|
| **Off** | The slice stops at its end |
| **Fwd** | It jumps back to **Loop from** and keeps playing, as long as the note is held |
| **Ping-pong** | It plays back and forth between **Loop from** and the end |

Forward loops crossfade at the loop point so they don't click (10 ms by default; the **Loop Crossfade**
parameter, 0–100 ms, is available in your DAW's parameter list). Loops are great for sustained sounds,
rolls and stutters: set Loop from close to the end for a buzzing stutter.

## Trigger

| Option | Behaviour |
|---|---|
| **Gate** | The slice plays while the note is held. Letting go starts the amp release. |
| **One-shot** | The slice plays to its end, however short the note. Ideal for drum hits. |

A One-shot slice ignores the note-off. Combined with a loop it keeps looping until the slice is played
again or [choked](#choke), so use Gate for looping slices.

## Choke

**Choke** groups slices that cut each other off, like an open and a closed hi-hat on a drum machine. Set it
from **None** (default) to group **1–8**. Starting a slice stops every other sounding slice in the same group.

A slice always cuts its own previous note, so retriggering a snare never piles up.

Choke groups work in **Slices** mode. In Keys mode only the same key retriggers.

## Reverse

Plays the slice backwards, from its end to its start. Loops play backwards too.

## Pitch, Fine, Gain and Pan

| Knob | Range | Use |
|---|---|---|
| **Pitch** | ±24 semitones | Tune a hit up or down. Changes the length too, like a turntable. |
| **Fine** | ±100 cents | Fine-tune |
| **Gain** | −60 to +12 dB | Balance slices against each other |
| **Pan** | Left 100 to Right 100 | Place a slice in the stereo field |
| **FX** | 0–100 % | How much of the slice goes through the [effects](/kutz-docs/effects/fx-rack/). The rest passes them, dry. |

**FX** is a send per slice: at 100 % (the default) the whole slice goes through the effects, at 0 % none of
it does, so a kick can stay dry while the snare gets the delay. The effects' own **Mix** knobs still set how
wet the effected part is.

To change the pitch without changing the length, use the [cyclic stretch](/kutz-docs/sound/cyclic-stretch/)'s
**Transpose** instead. Each slice can also have its own stretch settings.

## Settings and re-slicing

Every setting here is one undo step. When you **add** a marker, both halves keep the settings of the slice
you split. A **re-slice** (changing the sensitivity, the grid division or the slicing mode) makes new slices
with default settings; undo brings the old slices and their settings back.
