---
title: Filter
description: The KUTZ filter — ladder low-pass 24 dB and state-variable low-, high- and band-pass 12 dB, with resonance, drive, key tracking and its own envelope.
---

Every voice runs through its own **filter**. It is **off** by default, so slices play exactly as they are
in the sample. Click **On** in the panel's title to switch it in.

![The Filter panel with the filter on and its envelope set to open the cutoff.](../../../assets/screens/filter.png)

## Type

| Type | Character |
|---|---|
| **Ladder LP 24** | Low-pass, 24 dB per octave. Warm and round, the classic for basses and darkening breaks. |
| **SVF LP 12** | Low-pass, 12 dB per octave. Gentler, keeps more air. |
| **SVF HP 12** | High-pass, 12 dB per octave. Thins out the low end: hi-hats, top loops, filtered intros. |
| **SVF BP 12** | Band-pass, 12 dB per octave. Keeps a band around the cutoff: telephone and radio sounds. |

## Controls

| Knob | Range | Default | Does |
|---|---|---|---|
| **Cutoff** | 20 Hz – 20 kHz | 20 kHz | The filter's frequency |
| **Reso** | 0–100 % | 0 % | Resonance: a peak at the cutoff |
| **Drive** | 0–100 % | 0 % | Saturation into the filter, for grit and weight |
| **Key** | 0–100 % | 0 % | Key tracking: at 100 % the cutoff moves up an octave for every octave played higher |
| **Env** | −100 to +100 % | 0 % | How far the filter envelope moves the cutoff, up (positive) or down (negative) |

Key tracking follows the pitch a note is played at: the transposition in Keys mode and the slice's own
Pitch setting.

At **Env** ±100 % the envelope moves the cutoff by up to 8 octaves.

## Filter envelope

The four small knobs **A D S R** are the filter's own envelope:

| Knob | Range | Default |
|---|---|---|
| **A** (attack) | 0–10 s | 1 ms |
| **D** (decay) | 0–10 s | 300 ms |
| **S** (sustain) | 0–100 % | 0 % |
| **R** (release) | 0–10 s | 200 ms |

The envelope starts with every note. With the default settings and a positive **Env** amount, each hit
opens the filter and closes it over 300 ms: a classic pluck. A negative amount makes the filter dip on every
hit.

The **Env** chip in the panel is the filter envelope as a modulation source: drag it onto any other knob to
modulate that knob with it. See [Modulation overview](/kutz-docs/modulation/overview/).

## Tips

- **Darker break**: Ladder LP 24, cutoff around 2–4 kHz, a little Drive.
- **Filter sweep**: drag LFO 1 onto Cutoff, switch the LFO to **Sync** at 1/1 or 2/1.
- **Acid bounce**: Ladder LP 24, cutoff low, Reso 60 %, Env +50 %, decay short.
- The **Grit** macro drives the filter, so it only does something while the filter is on.
