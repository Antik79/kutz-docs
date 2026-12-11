---
title: Saving and files
description: What KUTZ saves in your DAW project, how the sample travels with it, and what undo covers.
---

## Everything is saved in your project

When your DAW saves its project, it saves KUTZ's complete state with it:

- **The sample itself**, compressed without loss (FLAC), plus its original name and tempo
- The slices and every per-slice setting
- The recordings of [resampled](/kutz-docs/slicing/resample/) slices (only those a slice uses), compressed
  without loss like the sample
- The slicing mode and its settings, Snap and the Keys slice
- All parameters (voice, filter, envelopes, stretch, LFOs, macros, effects)
- Vintage settings, routings, macro names and the effects order
- The window's size, the selected slice and bank
- Your [MIDI controllers](/kutz-docs/playing/keyboard-and-midi/#midi-learn), per project

Because the sample is inside the project, you can move the project to another computer, or delete,
rename or move the original audio file, and KUTZ still sounds the same. The original file is never
changed.

:::note[Project size]
A short break adds little to your project, but a long sample makes it noticeably bigger: it is stored
at full quality. That is one reason samples are limited to 10 minutes.
:::

## Copying KUTZ between projects

To reuse a sound, save it as a [kit](/kutz-docs/reference/kits/): a `.kutz` file with the sample inside that you
can open in any KUTZ. Your DAW's own preset or track-template feature also works, and most DAWs keep the
plugin's state when you copy or duplicate a track.

## Undo

KUTZ keeps its own undo history (see [Working with controls](/kutz-docs/interface/controls/#undo-and-redo)).
Loading a sample, opening a kit or opening a project starts a fresh history: you can't undo a load, so load
the previous file again to go back.

## Files KUTZ reads

| Kind | Formats |
|---|---|
| Samples | WAV, AIFF (`.aif`, `.aiff`), FLAC, OGG |
| Kits | `.kutz` (see [Kits](/kutz-docs/reference/kits/)) |

## Files KUTZ writes

| Kind | When |
|---|---|
| Kit (`.kutz`) | **Save kit...** in the gear menu |
| MIDI file (`.mid`) | **Save MIDI...** under the pads, or by dragging the loop out (see [Pads and banks](/kutz-docs/slicing/pads-and-banks/#groove-midi-export)) |
