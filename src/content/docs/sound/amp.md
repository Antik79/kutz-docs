---
title: Amp
description: The KUTZ amp envelope — attack, decay, sustain and release, how gate and one-shot slices use it, and the envelope as a modulation source.
---

The **Amp** panel is the volume envelope every note goes through.

![The Amp panel with its envelope drawing and the A D S R knobs.](../../../assets/screens/amp.png)

| Knob | Range | Default | Does |
|---|---|---|---|
| **A** (attack) | 0–10 s | 1 ms | Fade-in at the start of the note |
| **D** (decay) | 0–10 s | 300 ms | Time to fall to the sustain level |
| **S** (sustain) | 0–100 % | 100 % | The level held while the note is down |
| **R** (release) | 0–10 s | 20 ms | Fade-out after the note ends |

The drawing above the knobs shows the envelope's shape.

With the defaults, a slice plays at full level from its first sample to its end: the envelope stays out
of the way. Lower the **sustain** for shorter, tighter hits (that is what the **Chop**
[macro](/kutz-docs/modulation/macros/) does), or raise the **attack** to soften a sharp hit into a swell.

## Gate and one-shot

How the release starts depends on the slice's [Trigger](/kutz-docs/slicing/slice-settings/#trigger):

- **Gate** slices start the release when you let go of the note.
- **One-shot** slices ignore the note-off and play to the slice's end; the envelope still shapes the
  attack, decay and sustain.

A slice that reaches its end without a loop stops there, whatever the envelope is doing. Every slice also
gets a tiny fade at its start and end, so cuts never click, even with an attack of 0.

## As a modulation source

The **Env** chip in the panel is the amp envelope as a modulation source: drag it onto a knob, for example
the Cutoff, to make the filter follow the volume. See
[Modulation overview](/kutz-docs/modulation/overview/).

The amp envelope's four knobs are modulation targets themselves: the **Chop** macro is wired to Decay and
Sustain.
