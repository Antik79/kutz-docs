---
title: Vintage mode
description: KUTZ's Vintage mode plays the sample from a low-bit, low-rate copy without smoothing, for the crunchy, aliased sound of early samplers.
---

**Vintage** makes KUTZ sound like an early sampler: the sample is turned into a **low-bit, low-sample-rate
copy** and played from that copy **without any smoothing**. The result is crunchy, grainy and full of
aliasing: the metallic fizz that pitched-up breaks had on old hardware.

![The Vintage switch with its Bits and Rate fields in the header.](../../../assets/screens/header-vintage.png)

## Controls

The three controls are in the [header](/kutz-docs/interface/header/):

| Control | Range | Default | Does |
|---|---|---|---|
| **Vintage** | | Off | Plays from the vintage copy |
| **Bits** | 4–12 | 8 | Bit depth of the copy. Lower is noisier and grittier. |
| **Rate** | 4–44.1 kHz | 16 kHz | Sample rate of the copy. Lower is duller and more aliased, especially when pitching up. |
| **Mix** | 0–100 % | 100 % | Blends the clean sound with the vintage one. At 100 % you hear only the vintage copy. |

Bits, Rate and Mix are greyed out while Vintage is off.

**Mix** keeps the body of the clean sound under the crunch: around 50 % gives the grit without losing the
low end. It can be [modulated](/kutz-docs/modulation/overview/), for example by velocity, so harder hits sound
dirtier.

Vintage applies to the **whole sample**, so to every slice (resampled slices included, see
[Resample](/kutz-docs/slicing/resample/)). KUTZ makes the copy in the background when you
switch it on or change Bits or Rate; the change is heard a moment later.

## Vintage or Crush?

KUTZ has two ways to get lo-fi:

| | Vintage | [Crush](/kutz-docs/effects/effects/#crush) effect |
|---|---|---|
| Where | The sample itself, before the voices | After the voices, in the effects rack |
| Pitch | Aliasing changes with the note: higher notes fizz more | Same crunch on every note |
| Modulation | No | Mix, Bits, Rate and Tone can be modulated |
| Feel | An old sampler's character | A bitcrusher effect |

They stack: try Vintage at 12 bits / 26 kHz for a subtle colour, and Crush for extra destruction on top.

Without Vintage, KUTZ plays samples cleanly at any pitch: high-quality resampling keeps even slices pitched
two octaves up free of aliasing.
