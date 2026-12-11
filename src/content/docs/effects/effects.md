---
title: Effects
description: The five KUTZ effects in detail — Crush, Tape, Dub delay, Spring and Glue, with every control and range.
---

Each effect has an **On** switch and a **Mix** knob (0–100 %, default 0 %) besides the controls below. See
[The FX rack](/kutz-docs/effects/fx-rack/) for how they fit together.

## Crush

A bitcrusher: lowers the **bit depth** and the **sample rate**, without smoothing, so the aliasing is part
of the sound.

| Control | Range | Default | Does |
|---|---|---|---|
| **Bits** | 1–16 | 8 | Bit depth. Fractional values blend smoothly between steps. |
| **Rate** | 500 Hz – 44.1 kHz | 11.025 kHz | The reduced sample rate |
| **Tone** | 0–100 % | 100 % | Darkens the crushed sound. 100 % leaves it raw; lower values roll the top off, down to 1 kHz. |

For the character of an old sampler on the sample itself, see also [Vintage mode](/kutz-docs/sound/vintage/).

## Tape

The sound of tape: saturation, pitch wobble and a tone tilt.

| Control | Range | Default | Does |
|---|---|---|---|
| **Drive** | 0–100 % | 40 % | Soft saturation. Quiet sounds stay as they are; loud ones round off. Adds a little hiss. |
| **Wow** | 0–100 % | 20 % | Slow pitch drift (about 0.8 Hz, up to ±12 cents) |
| **Flutter** | 0–100 % | 20 % | Fast pitch wobble (about 7 Hz, up to ±4 cents) |
| **Tone** | 0–100 % | 50 % | Tilt: lower is darker, higher brighter, 50 % flat |

Hiss only comes with sound, so silence stays silent.

## Dub delay

A tempo-synced echo made for dub: ping-pong, a tone filter in the feedback and feedback that can run away
into self-oscillation without blowing up.

| Control | Range | Default | Does |
|---|---|---|---|
| **Time** | 8/1 … 1/64, dotted and triplet | 1/8. (dotted eighth) | Echo time, synced to the song tempo |
| **Feedback** | 0–120 % | 45 % | How long the echoes go on. **Above 100 %** they grow into self-oscillation, held in check by a soft clipper. |
| **Tone** | 0–100 % | 50 % | Filters the repeats: below 50 % darker with every repeat, above 50 % thinner. 50 % is neutral. |
| **Ping-pong** | On / off | On | On: echoes bounce left, right, left… Off: each side echoes itself. |

When you change the Time or the song tempo, the delay glides to the new time like a tape machine, with a
pitch bend in the echoes. Without a song tempo (the standalone app) it follows 120 BPM.

The longest echo is 4 seconds: when the Time is longer than that at the current tempo (8/1 at 120 BPM would be 16 seconds),
the echo plays 4 seconds and the Time label reads "Time 4 s max".

:::tip[Delay throws]
Turn Feedback to around 90–110 %, then automate **Mix** (or the **Dub** macro) up for a beat and back down.
Push Feedback past 100 % and ride the Tone for that classic sound-system squeal.
:::

## Spring

A spring reverb, the dub classic: the chirpy, metallic "boing" of a spring tank.

| Control | Range | Default | Does |
|---|---|---|---|
| **Decay** | 0–100 % | 50 % | Length of the tail, from about 0.5 to 5 seconds |
| **Tone** | 0–100 % | 50 % | Damping. Lower is darker; 100 % is undamped and bright. |
| **Drip** | 0–100 % | 50 % | The spring's chirp and wobble: higher is more "drippy" |

Springs carry no bass, so the reverb leaves out the low end (below about 80 Hz) and keeps the kick tight.

## Glue

A stereo bus compressor that pulls everything together, with a soft knee and automatic makeup gain.

| Control | Range | Default | Does |
|---|---|---|---|
| **Threshold** | −40 to 0 dB | −12 dB | The level above which it compresses |
| **Ratio** | 1:1 – 10:1 | 4:1 | How hard it compresses |
| **Attack** | 0.1–30 ms | 10 ms | How fast it reacts. Longer lets the transients through: punchier drums. |
| **Release** | 50–1200 ms | 300 ms | How fast it lets go |

Makeup gain is added automatically (up to 6 dB), so turning the threshold down doesn't simply make
everything quieter. Use **Mix** below 100 % for parallel compression: punch without losing the dynamics.
