---
title: Your first beat
description: A five-minute walkthrough from an empty KUTZ to a chopped, stretched and dubbed-out break.
---

This walkthrough takes a drum break from an empty KUTZ to a chopped pattern with stretch, filter and
effects. Any break works; a one- or two-bar loop is ideal.

## 1. Load a break

Open KUTZ in your DAW (or start the standalone app). With nothing loaded, the waveform area asks you to drop
a sample.

![KUTZ without a sample: the pads are dark and the waveform area waits for a file.](../../../assets/screens/empty.png)

**Drag a WAV, AIFF, FLAC or OGG file onto the KUTZ window**, anywhere. Or click **Load sample** in the
header and pick a file.

KUTZ reads the file, guesses its tempo and cuts it at the transients straight away. The header shows the
sample's name and tempo; every slice lands on a pad.

:::tip[Name your loops with their tempo]
If the file name contains the tempo, like `break_170bpm.wav` or `amen 172.wav`, KUTZ uses it. Otherwise it
works the tempo out from the length, assuming a loop of 1, 2, 4 or 8 bars.
:::

## 2. Play the pads

Click and hold a pad: it selects its slice and plays it. Pad **1** is bottom left; the numbers go up row by
row, like a classic drum machine.

The same slices play from your MIDI keyboard: **C3** (MIDI note 60) plays slice 1, C#3 slice 2, and so on.
The footer keyboard marks those keys in orange.

![A break cut at its transients. The selected slice is outlined on the pads and shown up close on the right.](../../../assets/screens/main.png)

Now program a pattern in your DAW with these notes, or play it in live.

## 3. Tidy up the slices

If a hit was missed or split in two:

- Turn the **Sensitivity** knob (next to the slicing mode) up to find more, quieter hits, or down for fewer.
- Or switch to **Grid** and pick **1/8** or **1/16** to cut the loop into equal steps at its tempo.
- Or fine-tune by hand: drag the **START** and **END** flags in the slice editor, double-click to add a
  marker, right-click a marker in the overview strip to remove it.

See [Slicing modes](/kutz-docs/slicing/slicing-modes/) and [The slice editor](/kutz-docs/slicing/slice-editor/).

## 4. Make the snare ring out

Select a snare slice, then under the pads:

1. Set **Trigger** to **One-shot**, so the slice plays to its end however short your MIDI note is.
2. Turn **Pitch** down a few semitones for a fatter snare.
3. For a roll, set the loop to **Fwd** and hold the note.

These settings belong to that slice only. See [Slice settings](/kutz-docs/slicing/slice-settings/).

## 5. Stretch it the jungle way

Click **Stretch** at the top right of the Voice panel, switch the stretch **On** and turn **Time** past
100 %. The slices get longer without changing pitch, and pick up that metallic ring. Shorter **Cycle**
values ring higher. Turn on **Vintage** in the header for extra crunch.

![The Stretch page with cyclic stretch on and Vintage mode on in the header.](../../../assets/screens/stretch.png)

See [Cyclic stretch](/kutz-docs/sound/cyclic-stretch/) and [Vintage mode](/kutz-docs/sound/vintage/).

## 6. Dub it out

Open the **Macros** tab at the bottom. A new KUTZ comes with four macros already wired:

| Macro | Does |
|---|---|
| **Chop** | Shortens the amp decay and sustain: tighter hits |
| **Dub** | Brings in the Dub delay and its feedback |
| **Grit** | Adds filter drive and the Crush effect |
| **Space** | Widens the sound and brings in the Spring reverb |

Turn **Dub** up and play. Automate it in your DAW for delay throws.

## 7. Let it play by itself

You don't have to play the slices. Open the **Break** view (the **Slice | Break** switch above the waveform)
and switch **Break** on: the break plays in time with your DAW, and you can hold keys **C2 to G2** for stutters,
half time and tape stop. Drag it into your project as MIDI or audio. See [The break](/kutz-docs/playing/break/).

## Next

- [The interface](/kutz-docs/interface/overview/): a tour of every panel.
- [The break](/kutz-docs/playing/break/): a self-playing break with performance moves.
- [Slices and Keys](/kutz-docs/playing/slices-and-keys/): play one slice across the keyboard.
- [Modulation](/kutz-docs/modulation/overview/): drag an LFO onto the cutoff.
