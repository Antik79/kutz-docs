---
title: Keyboard & MIDI
description: Playing KUTZ from a MIDI controller, the on-screen footer keyboard, the pads and your computer keyboard, and which MIDI messages it responds to.
---

## The footer

![The footer: pitch and mod wheels, octave buttons and the keyboard with the slice keys marked.](../../../assets/screens/footer.png)

- **Pitch wheel** (left): bends every voice by up to ±2 semitones and springs back to the centre.
- **Mod wheel**: the [Mod wheel](/kutz-docs/modulation/performance-sources/) modulation source.
- **Octave buttons**: move the computer-keyboard octave down and up.
- **Keyboard**: click a key to play it; play lower on a key for a louder note. Keys that play something
  are marked in orange. Every sounding note lights up, including notes from your DAW and the pads.

## Computer keyboard

When the KUTZ window has keyboard focus (click on an empty spot of the window), your computer keyboard
plays notes:

| Keys | Play |
|---|---|
| <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> <kbd>F</kbd> <kbd>G</kbd> <kbd>H</kbd> <kbd>J</kbd> <kbd>K</kbd> <kbd>L</kbd> <kbd>;</kbd> | White keys, starting at C |
| <kbd>W</kbd> <kbd>E</kbd> <kbd>T</kbd> <kbd>Y</kbd> <kbd>U</kbd> <kbd>O</kbd> <kbd>P</kbd> | Black keys |
| <kbd>Z</kbd> / <kbd>X</kbd> | Octave down / up |

The keyboard starts at **C3**, so <kbd>A</kbd> plays slice 1, <kbd>W</kbd> slice 2, <kbd>S</kbd> slice 3.
The range covers one octave and a fifth.

:::note
Many DAWs keep some keys for their own shortcuts, so not every key may reach KUTZ. The standalone app gets
them all. Keys never play while you're typing in a value field.
:::

With the [break](/kutz-docs/playing/break/) on, the octave below the slice keys (C2 to G2) plays the break's
moves instead of slices.

## Pads

Click and hold a pad to play its slice. See [Pads and banks](/kutz-docs/slicing/pads-and-banks/).

## MIDI

KUTZ responds to MIDI on **every channel**:

| Message | Does |
|---|---|
| Note on / off | Plays slices (Slices mode) or the chosen slice (Keys mode), with velocity |
| Pitch bend | ±2 semitones on every voice |
| Mod wheel (CC 1) | The **Mod wheel** source |
| Channel aftertouch | The **Aftertouch** source, for all notes |
| Polyphonic aftertouch | The **Aftertouch** source, per note |
| Reset all controllers (CC 121) | Wheels, aftertouch and bend back to rest |
| All sound off (CC 120) | Stops every voice at once |
| All notes off (CC 123) | Releases every voice |

Sustain pedal (CC 64) is not used. The global knobs can be automated from your DAW; see
[Parameters](/kutz-docs/reference/parameters/).

## MIDI learn

Any knob, fader or switch can follow a MIDI controller on your hardware.

1. **Right-click** the control (Ctrl-click on a Mac) and choose **Learn MIDI controller**. The control is
   highlighted and shows a small **MIDI** tag in its corner while it waits.
2. Move the knob or fader on your controller. The control takes that controller number from then on.

The same menu offers **Cancel MIDI learn** while a control waits, and **Forget controller (CC n)** once it has one.
Under the gear menu, **MIDI controllers** lists every learned controller with the control it moves, and has
**Cancel MIDI learn** and **Forget all controllers**.

A few controllers can't be learned because they have a fixed job: CC 0, 32 and 64 (bank select and sustain), and CC 120 to
127 (the channel mode messages, see the table above).

**Where the controllers are kept.** The controllers you learn become the default for every new KUTZ you open, and
each project keeps its own set. So a project still works with the controllers it was made with, and a new one starts
with yours. [Kits](/kutz-docs/reference/kits/) never carry controllers.
