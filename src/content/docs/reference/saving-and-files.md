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

Because the sample is inside the project, you can move the project to another computer, or delete,
rename or move the original audio file, and KUTZ still sounds the same. The original file is never
changed.

:::note[Project size]
A short break adds little to your project, but a long sample makes it noticeably bigger: it is stored
at full quality. That is one reason samples are limited to 10 minutes.
:::

## Copying KUTZ between projects

Until presets arrive (see [What's coming](/kutz-docs/reference/whats-coming/)), the way to reuse a sound is
your DAW's own preset or track-template feature, which stores the same state. Most DAWs also keep the
plugin's state when you copy or duplicate a track.

## Undo

KUTZ keeps its own undo history (see [Working with controls](/kutz-docs/interface/controls/#undo-and-redo)).
Loading a sample or opening a project starts a fresh history: you can't undo a load, so load the previous
file again to go back.

## Files KUTZ reads

| Kind | Formats |
|---|---|
| Samples | WAV, AIFF (`.aif`, `.aiff`), FLAC, OGG |

KUTZ doesn't write files of its own yet.
