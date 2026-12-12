---
title: The header
description: The KUTZ header bar — sample name and tempo, vintage mode, undo and redo, Load sample, Drive, Clip and Level, the output meter and the settings menu.
---

![The KUTZ header.](../../../assets/screens/header.png)

From left to right:

## Logos

The KUTZ word mark and the Monkey Business Soundsystem sticker. When a newer KUTZ is out, a yellow tag at
the foot of the word mark says so, for example "0.1.1 available": click it to open its download page (see
[Updates](#updates)).

![A newer version announced under the KUTZ word mark.](../../../assets/screens/header-update.png)

## Sample and tempo

The name of the loaded sample and, in yellow, its **tempo** in BPM. Without a sample it reads "No sample
loaded".

KUTZ guesses the tempo when you load a file (see
[Loading samples](/kutz-docs/slicing/loading-samples/#tempo)). It is used for **Grid** slicing and for
**Fit to tempo** in the [cyclic stretch](/kutz-docs/sound/cyclic-stretch/).

**Double-click the tempo to type it**, for example `174` or `93.5`, and press <kbd>Enter</kbd>. KUTZ keeps it
between 20 and 300 BPM; `0` makes it unknown. Without a tempo the field reads **Set BPM**. In Grid mode the
slices follow a new tempo at once, and the change is one undo step.

When a file can't be loaded, the reason shows here in red for five seconds, for example
"Samples longer than 10 minutes are not supported".

## Vintage

The **Vintage** switch with its **Bits** (4–12) and **Rate** (4–44.1 kHz) fields and its **Mix** knob. When it
is on, the sample plays from a low-bit, low-rate copy without smoothing; Mix blends that with the clean sound.
The fields and Mix are greyed out while Vintage is off. See [Vintage mode](/kutz-docs/sound/vintage/).

## Undo and redo

Two arrows. Each is lit when there is something to undo or redo; hover to see which step. See
[Working with controls](/kutz-docs/interface/controls/#undo-and-redo).

## Load sample

Opens a file dialog for WAV, AIFF, FLAC and OGG files. Dropping a file anywhere on the window does the
same.

## Drive, Clip and Level

The output stage, the last thing the sound passes, in this order:

| Control | Range | Does |
|---|---|---|
| **Drive** | −24 to +24 dB | How hard the sound goes into the clipper. With Clip off it is plain gain. |
| **Clip** | On / off | A soft clipper, off by default. When it is on, loud peaks are rounded off instead of clipping hard; quieter material passes unchanged. |
| **Level** | −24 to +6 dB | The output volume, after the clipper |

Turn **Drive** up with Clip on to push the sound into the clipper for weight and grit, then bring the result
back down with **Level**: Level doesn't change how hard it clips. Projects made before Drive existed open with
their old level as Drive when Clip was on, so they sound the same.

## Output meter

The level of the left and right output, from −60 dB to +6 dB, with a line at 0 dB. If the bars reach past
the line, turn something down: the slice **Gain**, the [Glue](/kutz-docs/effects/effects/#glue) or the
track fader in your DAW.

## Settings

The gear at the right end opens the settings menu:

- **Documentation** opens this manual in your web browser.
- **Save kit...** and **Open kit...** write and read the whole instrument as a `.kutz` file. See [Kits](/kutz-docs/reference/kits/).
- **Theme** chooses how KUTZ looks: **Monkey Business** (the painted jungle, the default), **FirstKlaas**
  (brushed grey metal) or **Crimson** (deep red metal). The choice is kept for every KUTZ you open, not saved
  in projects.
- **Interface size** sets the window size to a fixed percentage, from 60 % to 200 % of the base size, the same
  scale you change by dragging the window's corner. The current size is ticked. It is saved in your project.
- **Animated displays** (ticked by default) turns the moving displays on or off for every KUTZ you open. Off
  stops the output meter, the playheads, the lights on pads and keys and the live modulation rings, which saves
  processor power on a small machine; they stay at rest (the meter empty, no lit pads or keys, no playheads). The
  sound is not affected.
- **MIDI controllers** lists the controllers you have learned and lets you cancel a learn in progress or forget
  them all. See [MIDI learn](/kutz-docs/playing/keyboard-and-midi/#midi-learn).
- **Updates**: **Check automatically (once a day)** (on by default) and **Check now**.
- The version of KUTZ you are running, handy when you [report a problem](/kutz-docs/help/reporting-problems/).
- **Copy system info** puts the version, plugin format, host, operating system, processor, sample rate and block
  size on the clipboard, to paste into a problem report.
- Who made it: "Created by ant1k for MBSS".

### Themes

The two metal themes, next to the default Monkey Business you see in the rest of this manual:

![KUTZ in the FirstKlaas theme.](../../../assets/screens/theme-firstklaas.png)

![KUTZ in the Crimson theme.](../../../assets/screens/theme-crimson.png)

### Updates

Once a day, when you open KUTZ, it asks the [KUTZ releases page](https://github.com/Antik79/kutz-releases/releases)
whether a newer version is out. Only that question goes out: nothing about you, your computer or your music is
sent. A test version (marked *beta*) is told about newer test versions and full releases; a full release only
about full releases. Switch the check off under **Updates**; **Check now** asks right away and briefly shows
"Up to date" when there is nothing new.
