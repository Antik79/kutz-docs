---
title: Slices and Keys
description: The two play modes of KUTZ — every key its own slice, or one slice played chromatically across the keyboard.
---

The switch **Slices | Keys** at the top right of the Slices panel decides what a key plays. It is saved
with your project and can be automated.

## Slices mode

**Every key plays its own slice.** This is the default, and the way to play and sequence chopped breaks.

- **C3** (MIDI note 60) plays slice 1, **C#3** slice 2, **D3** slice 3, and so on up to slice 64 on
  **D#8**. The pads show each slice's key.
- Keys below C3 or above the last slice play nothing.
- Every slice plays at its own pitch, set by its **Pitch** and **Fine** settings.
- The footer keyboard marks the slice keys in orange, labelled **Slices**.

![Slices mode: slice 6 sounding on its pad, with the slice keys marked on the footer keyboard.](../../../assets/screens/main.png)

Velocity sets the level (how much is up to the **Velocity** knob in the Voice panel). A slice cuts its own
previous note, and [choke groups](/kutz-docs/slicing/slice-settings/#choke) cut each other.

## Keys mode

**One slice plays across the whole keyboard**, like a classic sampler. Use it for a bass note, a stab, a
vocal shot or a pad you want to play melodies with.

- **Click a pad** to choose the slice the keyboard plays. Your choice is saved with the project and can be
  undone.
- **C3** plays the slice at its own pitch; every key above or below transposes it by a semitone.
  Transposing changes the length too, unless you use the [cyclic stretch](/kutz-docs/sound/cyclic-stretch/).
- The footer keyboard marks C3 in orange, labelled **Root**.
- Clicking a pad plays its slice on the root key, so you hear it at its own pitch.

![Keys mode: one slice played as a chord.](../../../assets/screens/keys.png)

Keys mode is where the [Voice](/kutz-docs/sound/voice/) settings come into their own: play **Mono** or
**Legato** with **Glide** for slides, or stack **Unison** players for a thick sound.

:::tip[One-slice sampler]
For a classic sampler with a single sound, load the file, switch to **Manual** slicing, remove all markers
in the overview strip (right-click each one), and switch to **Keys**. The whole sample is now one slice.
:::

## What carries over

Per-slice settings apply in both modes: in Keys mode the played slice keeps its own loop, trigger,
reverse, pitch, fine, gain, pan and stretch. Choke groups only apply in Slices mode; in Keys mode only the
same key retriggers.
