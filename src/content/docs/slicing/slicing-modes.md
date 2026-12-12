---
title: Slicing modes
description: How KUTZ cuts a sample — at its transients with a sensitivity, on a tempo grid from 1/4 to 1/32 of a bar, or by hand.
---

The selector **Transient | Grid | Manual** at the top of the Slices panel decides how the sample is cut.
KUTZ makes up to **64 slices**.

## Transient

KUTZ listens for the **hits** in the sample (the start of each drum, note or syllable) and starts a slice at
each one. This is the default, and the best choice for breaks and one-shot hits.

![Transient mode with the Sensitivity slider.](../../../assets/screens/slicing-transient.png)

**Sensitivity** (0–100 %, default 50 %) sets how much a hit has to stand out:

- **Higher** finds more and quieter hits: ghost notes, hi-hats, the tail of a reverb.
- **Lower** keeps only the strongest hits: kicks and snares.

Slices are always at least 50 ms long, and when there are more than 64 hits, the strongest 64 are kept. The
slices update as you drag the slider. Double-click it to go back to 50 %.

## Grid

KUTZ cuts the sample into **equal steps** at its tempo, like a step sequencer. Best for loops that are an
exact number of bars and for rhythmic re-sequencing.

![Grid mode at 1/8 of a bar.](../../../assets/screens/slicing-grid.png)

Pick the step length, in parts of a bar of 4/4 at the sample's tempo:

| Division | Slices per bar | A 2-bar loop gives |
|---|---|---|
| **1/4** | 4 (quarter notes) | 8 slices |
| **1/8** | 8 (eighth notes) | 16 slices |
| **1/16** | 16 (sixteenth notes) | 32 slices |
| **1/32** | 32 | 64 slices |

Each grid line is nudged to the nearest zero crossing (within 1.5 ms) so slices start without a click.

Grid slicing depends on the **tempo** shown in the header. If the slices drift off the beat, the tempo
guess is off: see [Tempo](/kutz-docs/slicing/loading-samples/#tempo).

## Manual

The slices stay exactly where they are, and you move, add and remove markers by hand in the
[slice editor](/kutz-docs/slicing/slice-editor/).

**You don't have to switch to Manual yourself.** As soon as you move, add or remove a marker in Transient
or Grid mode, KUTZ switches to Manual, so your edits are never thrown away by a re-slice. Switching back to
Transient or Grid cuts the sample afresh (undo brings your manual slices back).

## Which mode for what

| Material | Try |
|---|---|
| Drum break, hits played live | **Transient**, sensitivity 40–70 % |
| Programmed loop, quantised | **Grid**, 1/8 or 1/16 |
| Vocal phrase, spoken word | **Transient**, low sensitivity, then fix by hand |
| One long sound to play across the keyboard | One slice: **Manual**, then remove the markers |
