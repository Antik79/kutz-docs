---
title: Voice
description: The Voice panel of KUTZ — poly, mono and legato, polyphony, unison with detune and width, tune, glide and velocity.
---

The **Voice** panel sets how notes are played. Its **Voice | Stretch** tabs at the top right swap it with
the [Stretch](/kutz-docs/sound/cyclic-stretch/) page in the same place.

![The Voice panel next to the Filter and Amp panels.](../../../assets/screens/sound-panels.png)

## Mode

| Mode | Behaviour |
|---|---|
| **Poly** | Many notes at once (default) |
| **Mono** | One note at a time: a new note takes over from the last one. Releasing it goes back to a key that is still held. |
| **Legato** | Like Mono, but a new note played while another is held **slides into it** without restarting the slice |

Legato joins notes only while another key is still held. In Slices mode it can only join notes of the
same slice (a play position can't carry over to a different slice); in Keys mode every overlapping note
joins.

## Polyphony

How many notes can sound at once: **1–32** (default 16). When you play more, the oldest note makes room.
Each note uses the same voice count whatever its unison setting.

## Unison

**1–8** players per note (default 1). Each extra player is slightly detuned and spread across the stereo
field, for a thicker, wider sound.

| Knob | Range | Default | Does |
|---|---|---|---|
| **Detune** | 0–100 % | 20 % | How far the unison players spread in pitch |
| **Width** | 0–100 % | 50 % | How far they spread across the stereo field |

Detune and Width do nothing with Unison at 1.

## Tune

Transposes every voice by **±24 semitones** (default 0). Drag an [LFO](/kutz-docs/modulation/lfos/) onto it
for vibrato, or the Random source for slightly different pitches on every hit.

Tune changes the playback speed, like a turntable. For pitch without the speed change, use the stretch's
Transpose.

## Glide

The time to slide from one note's pitch to the next: **0–5000 ms** (default 0, off). Glide works in
**Keys** mode, where notes have pitches to slide between; combine it with **Legato** for classic slides.

## Velocity

How much the note velocity changes the level: **0–100 %** (default 50 %). At 0 % every note plays at full
level; at 100 % a soft note is much quieter than a hard one.

Velocity is also a modulation source; see
[Performance sources](/kutz-docs/modulation/performance-sources/).
