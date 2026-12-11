---
title: Pads and banks
description: The 16 pads and four banks of KUTZ — what a pad shows, playing and selecting slices, and which key plays which pad.
---

The **16 pads** in the Slices panel show one **bank** of slices at a time. With four banks, KUTZ holds up
to **64 slices**.

![The pads with bank A selected. The selected pad is outlined; a sounding pad lights up.](../../../assets/screens/pads.png)

## Banks

The buttons **A B C D** above the pads switch banks:

| Bank | Slices | Keys (Slices mode) |
|---|---|---|
| **A** | 1–16 | C3 – D#4 (MIDI 60–75) |
| **B** | 17–32 | E4 – G5 (MIDI 76–91) |
| **C** | 33–48 | G#5 – B6 (MIDI 92–107) |
| **D** | 49–64 | C7 – D#8 (MIDI 108–123) |

A bank without slices is dimmed, but you can still pick it. Selecting a slice (in the editor, the overview
strip or from a note) shows its bank.

![The bank row: the banks A to D, the Drag MIDI handle and the Save MIDI... button.](../../../assets/screens/bank-row.png)

## The pads

Pad **1** is at the **bottom left** and the numbers run left to right, row by row, upwards, like the pads
of a classic drum machine. Each pad shows its slice number, the key that plays it and its length.

- **Click and hold** a pad to **select** its slice and **play** it. It plays at a fixed velocity until
  you let go.
- The **selected** pad is outlined. The slice editor and the slice settings under the pads follow it.
- A pad **lights up** while its slice sounds, whether you clicked it, played the key or your DAW played the
  note.
- Pads without a slice are dark.
- **Right-click** a pad (or Ctrl-click on a Mac) for its menu: **Resample** records the slice into a new
  slice, **Delete** removes a resampled slice. See [Resample](/kutz-docs/slicing/resample/).
- A small **R** in a pad's corner marks a resampled slice.

In **Keys** mode, clicking a pad also chooses the slice that the keyboard plays. See
[Slices and Keys](/kutz-docs/playing/slices-and-keys/).

![Grid at 1/32 makes 64 slices: bank B shows slices 17 to 32.](../../../assets/screens/pads-bank-b.png)

## Groove MIDI export

Next to the banks, **Drag MIDI** and **Save MIDI...** turn the sliced loop into a MIDI clip: one note per
slice, so the loop plays back the way it was cut, at any song tempo, ready to rearrange in your DAW.

- **Drag MIDI**: drag the handle into your DAW's timeline or a MIDI track.
- **Save MIDI...**: writes the same file where you choose, for hosts that don't accept a drag out of a plugin. KUTZ
  remembers the folder.

Both are greyed out until a sample is loaded ("Load a sample to export its groove"). If a file cannot be written,
the header shows the file name and the reason (for example "no permission") for five seconds.

The file:

- is a MIDI **format 0** file at **960 PPQ**, with a track named "KUTZ" followed by the sample's name;
- is suggested the name **sample name, tempo, "BPM"**, for example `Break 170 BPM.mid`. A sample without a name
  gives "groove", and the tempo is left out when KUTZ has none;
- uses the **sample's tempo**, or 120 BPM when KUTZ has none;
- has one note for each slice of the loaded sample, on the key that plays it in **Slices** mode (see the table above),
  at the slice's position and length in the sample;
- leaves out [resampled](/kutz-docs/slicing/resample/) slices, which are not part of the loop, and any note
  that would fall above key 127.

In **Keys** mode, every key plays the one selected slice, so switch KUTZ to **Slices** to hear the loop replay
(see [Slices and Keys](/kutz-docs/playing/slices-and-keys/)).
