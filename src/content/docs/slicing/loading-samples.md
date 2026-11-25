---
title: Loading samples
description: Which files KUTZ loads, how to load them, how the tempo is guessed and how the sample is stored in your project.
---

KUTZ plays **one sample per instance**. Loading a new one replaces the old one. Need two samples at once?
Use two instances of KUTZ.

## How to load

- **Drag and drop** a file from your file manager or your DAW's browser onto the KUTZ window. The whole
  window lights up with "Drop to load the sample"; drop it anywhere.
- Or click **Load sample** in the header and choose a file.

KUTZ reads the file in the background: the sound never stutters while a file loads, even mid-song. Notes
that were still playing the old sample fade out quickly.

## Supported files

| | |
|---|---|
| Formats | **WAV**, **AIFF**, **FLAC**, **OGG** (Ogg Vorbis) |
| Channels | Mono or stereo. Files with more channels play their first two. |
| Sample rate | Any. KUTZ plays the sample back at the right pitch at any project sample rate. |
| Length | Up to **10 minutes** |

MP3 files are not supported. If a file can't be loaded, the reason shows in red in the header for a few
seconds:

| Message | Meaning |
|---|---|
| Not an audio file KUTZ can read | Not one of the formats above, or a damaged file |
| The file is empty | The file has no audio in it |
| Samples longer than 10 minutes are not supported | Trim the file first |

## What happens on load

1. KUTZ **guesses the tempo** (see below) and shows it in the header.
2. It **slices** the sample with the current slicing mode: at its transients, or on the grid at its
   tempo. In Manual mode a new sample starts from transient slices. See
   [Slicing modes](/kutz-docs/slicing/slicing-modes/).
3. The **first slice** is selected and every slice lands on a pad.

## Tempo

KUTZ uses the sample's tempo for **Grid** slicing and for **Fit to tempo** in the cyclic stretch. It works it
out like this:

1. **From the file name.** A number between 40 and 300 in the name is taken as the tempo:
   `break_170.wav`, `amen 172.wav`. A number followed by "bpm" wins over other numbers:
   `loop_04_174bpm.wav` reads as 174.
2. **From the length.** Without a number in the name, KUTZ assumes the loop is 1, 2, 4 or 8 bars of 4/4 and
   picks the tempo between 70 and 180 BPM closest to 120.

:::tip
For a loop that isn't an exact number of bars, or a tempo outside 70–180 BPM, put the tempo in the file
name before loading it. The tempo can't be changed inside KUTZ yet.
:::

## The sample is stored in your project

When you save your DAW project, KUTZ saves a copy of the sample **inside the project**, compressed without
loss (FLAC). The project opens with the same sound on another computer, and still works after the original
file was moved, renamed or deleted. The original file is never changed.

Long samples make projects bigger: a 10-minute stereo sample adds tens of megabytes. That is also why the
length is capped at 10 minutes.

See [Saving and files](/kutz-docs/reference/saving-and-files/).
