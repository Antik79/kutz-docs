---
title: Resample
description: Record a slice exactly as you hear it, with its filter, envelopes, Vintage and effects, into a new slice of the same KUTZ.
---

**Resample** records a slice the way it sounds right now and puts the recording in as a **new slice**. Pitch a
kick down, close the filter, send it through the delay, press Resample: the result is a slice of its own,
next to the original, ready to play, edit and resample again.

It does in one KUTZ, on one track, what would otherwise take two: bouncing KUTZ to an audio track and
loading that bounce into a second KUTZ.

![Two resampled slices on pads 19 and 20 (marked R), the first selected: the kick, filtered and with its delay echoes, as a slice of its own.](../../../assets/screens/resample.png)

## How to resample

1. Select the slice you want to record.
2. Set the sound the way you want it: the slice's own settings, the voice, the filter, the envelopes,
   Vintage, the effects.
3. Press **Resample** at the top of the slice settings, or right-click the slice's pad and choose
   **Resample**.

The button reads **Rendering...** for a moment. When the recording is done, the new slice appears on the
next free pad and is selected, so you can play it right away.

Resample works with the DAW stopped, and nothing you hear changes while it records: it renders in the
background, faster than real time.

## What gets recorded

One hit of the slice, as a click on its pad plays it:

- at **velocity 100**, the same as a pad click;
- with everything that shapes the sound: the slice's **Pitch**, **Fine**, **Gain**, **Pan**, **Reverse**,
  **Loop** and **Stretch**, the **Voice** settings (Unison, Detune, Width, Tune), the **Filter** and its
  envelope, the **Amp** envelope, **Modulation**, **Vintage** and the **effects**, with their tails;
- **not** the output stage: **Drive**, **Clip** and **Level** in the header. They act on everything KUTZ
  plays, so the resampled slice still goes through them when you play it, just once.

How long the hit lasts depends on the slice's **Trigger**:

| Trigger | The recording |
|---|---|
| **Gate** | The note is held for the slice's length, then released, so the amp release is recorded too |
| **One-shot** | The slice plays to its end |
| **Gate** with a loop | The slice plays through once and goes round its loop once more, then is released |
| **One-shot** with a loop | A loop on a one-shot never ends by itself, so the recording runs to the 30-second limit. Switch the slice to Gate first. |

The recording goes on until the sound has died away: it stops once everything has been silent (below
−90 dB) for 200 ms. With the delay on, KUTZ also waits out the gap between the echoes, so no echo is cut
off. A recording is at most 30 seconds long. Silence at the end is trimmed.

Things that move freely in time start from their beginning in a recording: a **Free** LFO starts at its
starting point, not where it happened to be, and a tempo-synced effect uses the DAW's last tempo (or
120 BPM). Pressing Resample twice with the same settings gives the same recording.

## Where the new slice goes

On the **first free pad after the last slice**. With 8 slices, the first resample becomes slice 9; the next
one slice 10. Nothing else moves. Resampled pads carry a small **R**.

KUTZ has room for **64 slices**. When all 64 are in use, the Resample button is greyed out; delete a
resampled slice to make room.

![Bank B with two resampled slices, each marked R.](../../../assets/screens/pads-resampled.png)

## Playing a resampled slice

A resampled slice is **a slice like any other**. It has its own Start, End, Loop, Trigger, Choke, Reverse,
Pitch, Fine, Gain, Pan and FX amount, and it plays through the **same** voice, filter, envelopes, Vintage and
effects as every other slice.

That means the sound you recorded is processed **again** when you play it. A recording made with the filter
at 900 Hz and the delay on, played back with those settings, is filtered a second time and gets the delay
twice. That's often what you want when building up a sound step by step. To hear a resampled slice
**exactly as recorded**:

- set its **FX** amount to **0 %** (in the slice settings), so it skips the effects;
- open the filter (or switch it off), set the amp envelope to a short attack and full sustain, and switch
  Vintage off, or set these the way the other slices need them and use the resample's own Gain to balance.

New resampled slices start as **One-shot**, so a tap plays the whole recording, tail included. Switch them to
Gate to cut them with the note.

### Editing a resampled slice

Select it and the [slice editor](/kutz-docs/slicing/slice-editor/) shows **its own recording**, not the loaded
sample. Start, End and Loop from move within the recording. Markers can't be added to a recording: double-
clicking it does nothing. The overview strip under the editor keeps showing the loaded sample.

## Resampling again

Resample a resampled slice to stack processing: resample, change the sound, resample the result, and so on.
Each step lands on the next free pad, so the steps sit side by side to compare.

## Deleting

Right-click a resampled pad and choose **Delete**. The slices after it move up one place. Delete is one
undo step, and undo brings the slice back with its recording.

Only resampled slices can be deleted this way. The loaded sample's slices change through slicing (see
[Slicing modes](/kutz-docs/slicing/slicing-modes/)).

## Re-slicing and loading keep your resamples

Resampled slices are not part of the loaded sample, so slicing doesn't touch them:

- **Re-slicing** (a new sensitivity, a different grid, another mode) only re-cuts the sample's own slices.
  The resampled slices stay after them, with all their settings.
- **Loading another sample** replaces the sample's slices with the new file's, and keeps the resampled
  slices after them. That way you can collect sounds from several files in one KUTZ: resample from one loop,
  load the next, keep going.

Together they never pass 64: if a new cut would, the sample's part gets fewer slices (the strongest
transients, or the first grid steps).

## Undo and saving

A resample is **one undo step**: undo takes the new slice away, redo brings it back.

Recordings are saved **inside your project**, compressed without loss, like the sample (see
[Saving and files](/kutz-docs/reference/saving-and-files/)). Only recordings that a slice uses are saved:
a recording you deleted is kept while you work, so undo can bring it back, but it doesn't make the project
bigger.
