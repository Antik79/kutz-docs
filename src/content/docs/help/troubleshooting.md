---
title: Troubleshooting
description: Fixes for common KUTZ problems — not showing up in the DAW, no sound, files that won't load, clicks, keys that don't play.
---

## KUTZ doesn't show up in my DAW

- Check the plugin is in a folder your DAW scans (see [Installation](/kutz-docs/getting-started/installation/)).
  On Windows, `KUTZ.vst3` is a **folder** and must be copied as a whole.
- Rescan plugins. Some DAWs only scan new folders after you add them in the plugin settings.
- KUTZ is an **instrument**. Look for it under instruments, or under the vendor **MBSS**.
- On Linux, LV2 needs `~/.lv2`, VST3 `~/.vst3` and CLAP `~/.clap`.

## No sound

- Is a sample loaded? The header shows its name. Without one, nothing plays.
- In **Slices** mode only keys from **C3** upwards play, one per slice. A MIDI clip in a lower octave plays
  nothing. Click a pad to check that KUTZ itself sounds.
- Check the slice's **Gain**, the Amp **Sustain**, and that the filter's cutoff isn't all the way down.
- Check the effects: Glue at a very low threshold or the Mix of an effect with a dark Tone can hide a lot.
- In the standalone app, click **Options** and check the audio output device.

## A file won't load

The header shows the reason for a few seconds. See
[Loading samples](/kutz-docs/slicing/loading-samples/#supported-files). Most often the file is an MP3 or
longer than 10 minutes.

## Clicks at slice starts or loop points

- Turn **Snap** on in the slice editor and move the marker a little: it lands on a zero crossing.
- Raise the Amp **Attack** slightly (2–5 ms).
- For loops, set **Loop from** on a zero crossing, or raise the **Slices Loop Crossfade** parameter in your
  DAW.

## The computer keyboard doesn't play

- Click on an empty spot of the KUTZ window to give it keyboard focus.
- Your DAW may use the keys for its own shortcuts. Try the standalone app, or play with a MIDI controller.

## Notes cut each other off

- Check the slices' **Choke** groups: slices in the same group cut each other.
- Check the voice **Mode** is **Poly**, and **Polyphony** is high enough.
- A slice always cuts its own previous note. That's by design, so rolls stay tight.

## The interface is too big or too small

Drag the window's bottom-right corner. KUTZ scales from 60 % to 200 % and remembers the size.

## Still stuck?

See [Reporting problems](/kutz-docs/help/reporting-problems/).
