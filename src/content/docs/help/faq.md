---
title: FAQ
description: Frequently asked questions about KUTZ.
---

### Is KUTZ free?

Yes. KUTZ is free to use, for personal and commercial work, on as many computers as you like. Everything you
make with it is yours. It is not open source. If you'd like to support it, visit
[mbss.be](https://www.mbss.be).

### Which systems and formats are supported?

Linux and Windows (64-bit) and macOS (Apple Silicon, macOS 11+). VST3, CLAP, LV2 (Linux), Audio Unit (macOS) and a
standalone app.

### Can I load more than one sample?

Not in one instance: KUTZ plays one sample at a time. Use several instances of KUTZ for several samples.

### Can I load MP3 files?

No. Convert them to WAV or FLAC first. KUTZ loads WAV, AIFF, FLAC and OGG.

### My project still works after I deleted the sample. How?

KUTZ stores a lossless copy of the sample inside your project. See
[Saving and files](/kutz-docs/reference/saving-and-files/).

### The grid slices are off the beat.

The tempo guess is wrong. Rename the file with its tempo in the name (`break_174bpm.wav`) and load it
again. See [Tempo](/kutz-docs/slicing/loading-samples/#tempo).

### How do I change the tempo of the sample?

There is no tempo field yet. KUTZ reads the tempo from the file name, or works it out from the length.

### How do I play one sample across the keyboard, like a normal sampler?

Switch the play mode to **Keys**, then click the pad of the slice you want. To use the whole sample, remove
all markers first. See [Slices and Keys](/kutz-docs/playing/slices-and-keys/).

### My slice keeps looping after I let go.

The slice is set to **One-shot** with a loop. One-shots ignore the note-off; set the slice's Trigger to
**Gate**. See [Slice settings](/kutz-docs/slicing/slice-settings/#trigger).

### I turned up Grit or Space and hear little difference.

Grit's filter drive needs the filter switched **on**, and Space's width needs **Unison** at 2 or more. Their
effects (Crush and Spring) work right away. See [Macros](/kutz-docs/modulation/macros/).

### Is the time-stretch supposed to sound metallic?

Yes. Cyclic stretch recreates the stretch of 90s hardware samplers, ring and all. For less grit, choose
**Smooth** or try longer **Cycle** values. See [Cyclic stretch](/kutz-docs/sound/cyclic-stretch/).

### Where are the presets?

KUTZ saves sounds as [kits](/kutz-docs/reference/kits/): **Save kit...** and **Open kit...** in the gear menu.
A browser with factory sounds is coming in a next version. See [What's coming](/kutz-docs/reference/whats-coming/).

### Does KUTZ come with sounds?

Not yet. The factory library will be made by Monkey Business Soundsystem. Until then, load your own
samples.
