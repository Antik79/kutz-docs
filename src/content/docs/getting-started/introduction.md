---
title: Introduction
description: What KUTZ is, what it does, and how this manual is organised.
---

**KUTZ** is a slicer with a sampler mode, made by **Monkey Business Soundsystem**, the Belgian jungle,
drum & bass and breakbeat crew. It is their second instrument after the
[XONOVA](https://antik79.github.io/xonova-docs/) wavetable synth, with the same jungle look and the same
care for sound.

Load one sample, cut it into slices, and play those slices from the pads, your MIDI keyboard or the
on-screen keys. Or switch to **Keys** mode and play a single slice up and down the keyboard like a classic
sampler.

![The KUTZ window with a drum break loaded and cut into slices.](../../../assets/screens/main.png)

## What it does

- **Loads** WAV, AIFF, FLAC and OGG files up to 10 minutes long. The sample is stored inside your DAW
  project, so the project keeps working when the original file moves or disappears.
- **Slices** at the transients, on a tempo grid (1/4 to 1/32 of a bar) or by hand, with up to **64 slices**
  on four pad banks.
- **Edits every slice** on its own: start, end, loop point, loop mode, reverse, gate or one-shot, choke
  group, pitch, fine tune, gain and pan.
- **Plays** in **Slices** mode (every key its own slice) or **Keys** mode (one slice across the keyboard),
  poly, mono or legato, with glide and up to 8-voice unison.
- **Shapes** the sound with a ladder or state-variable filter with drive, a filter envelope and an amp
  envelope.
- **Stretches** slices live with **cyclic stretch**: the metallic, ringing time-stretch of 90s hardware
  samplers that jungle and hardcore were built on, optionally locked to your song tempo.
- **Crunches** with **Vintage** mode: the sample plays from a low-bit, low-rate copy, without smoothing.
- **Modulates** with two LFOs, both envelopes, velocity, note, random, mod wheel, aftertouch and four
  macros, by dragging a source onto any knob.
- **Finishes** the sound with a dub-flavoured effects rack: Crush, Tape, Dub delay, Spring and Glue, in any
  order.

KUTZ runs as **VST3** and **CLAP** plugins, **LV2** on Linux, an **Audio Unit** on macOS, and as a **standalone
app**, on Linux, Windows and macOS (Apple Silicon).

:::note[Work in progress]
KUTZ is still in development. A browser with the factory sounds is coming next; see
[What's coming](/kutz-docs/reference/whats-coming/). Your DAW project stores everything, including the
sample, and you can save a sound as a [kit](/kutz-docs/reference/kits/).
:::

## How this manual is organised

| Section | What you'll find |
|---|---|
| [Getting started](/kutz-docs/getting-started/installation/) | Installing KUTZ and a five-minute first beat |
| [The interface](/kutz-docs/interface/overview/) | The window, its panels and how controls behave |
| [Samples & slices](/kutz-docs/slicing/loading-samples/) | Loading, slicing, the slice editor, pads and per-slice settings |
| [Playing](/kutz-docs/playing/slices-and-keys/) | Slices and Keys mode, MIDI, the on-screen and computer keyboard |
| [Sound](/kutz-docs/sound/voice/) | Voice, filter, amp, cyclic stretch and vintage mode |
| [Modulation](/kutz-docs/modulation/overview/) | Drag-to-modulate, LFOs, macros and the matrix |
| [Effects](/kutz-docs/effects/fx-rack/) | The five effects and how to reorder them |
| [Reference](/kutz-docs/reference/shortcuts/) | Shortcuts, every parameter, saving and files |
| [Help](/kutz-docs/help/faq/) | Questions, fixes and how to report a problem |

## Free to use

KUTZ is free to use for personal and commercial work: everything you make with it is yours. It is not open
source. If you enjoy it, visit **[mbss.be](https://www.mbss.be)** and support Monkey Business Soundsystem.

## Next

[Install KUTZ →](/kutz-docs/getting-started/installation/)
