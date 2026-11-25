---
title: The header
description: The KUTZ header bar — sample name and tempo, vintage mode, undo and redo, Load sample and the output meter.
---

![The KUTZ header.](../../../assets/screens/header.png)

From left to right:

## Logos

The KUTZ word mark and the Monkey Business Soundsystem sticker.

## Sample and tempo

The name of the loaded sample and, in yellow, its **tempo** in BPM. Without a sample it reads "No sample
loaded".

KUTZ guesses the tempo when you load a file (see
[Loading samples](/kutz-docs/slicing/loading-samples/#tempo)). It is used for **Grid** slicing and for
**Fit to tempo** in the [cyclic stretch](/kutz-docs/sound/cyclic-stretch/).

When a file can't be loaded, the reason shows here in red for five seconds, for example
"Samples longer than 10 minutes are not supported".

## Vintage

The **Vintage** switch with its **Bits** (4–12) and **Rate** (4–44.1 kHz) fields. When it is on, the sample
plays from a low-bit, low-rate copy without smoothing. The two fields are greyed out while Vintage is off.
See [Vintage mode](/kutz-docs/sound/vintage/).

## Undo and redo

Two arrows. Each is lit when there is something to undo or redo; hover to see which step. See
[Working with controls](/kutz-docs/interface/controls/#undo-and-redo).

## Load sample

Opens a file dialog for WAV, AIFF, FLAC and OGG files. Dropping a file anywhere on the window does the
same.

## Output meter

The level of the left and right output, from −60 dB to +6 dB, with a line at 0 dB. If the bars reach past
the line, turn something down: the slice **Gain**, the [Glue](/kutz-docs/effects/effects/#glue) or the
track fader in your DAW.
