---
title: Parameters
description: Every KUTZ parameter your DAW can automate, with its name as the host shows it, range and default.
---

These are the parameters your DAW sees: they can be automated, and controllers mapped in your DAW can move
them. The names are as your DAW shows them.

Per-slice settings (start, end, loop, trigger, choke, reverse, pitch, fine, gain, pan, own stretch), the
slicing settings, Vintage, routings (which source goes to which target), macro names and the effects order
are **not** parameters. They are saved with your project and undoable, but can't be automated.

## Play and voice

| Name | Range | Default |
|---|---|---|
| Play Mode | Slices, Keys | Slices |
| Voice Mode | Poly, Mono, Legato | Poly |
| Polyphony | 1–32 | 16 |
| Voice Unison | 1–8 | 1 |
| Voice Detune | 0–100 % | 20 % |
| Voice Width | 0–100 % | 50 % |
| Voice Tune | ±24 st | 0 st |
| Voice Glide | 0–5000 ms | 0 ms |
| Amp Velocity | 0–100 % | 50 % |

## Amp

| Name | Range | Default |
|---|---|---|
| Amp Attack | 0–10 s | 1 ms |
| Amp Decay | 0–10 s | 300 ms |
| Amp Sustain | 0–100 % | 100 % |
| Amp Release | 0–10 s | 20 ms |

## Filter

| Name | Range | Default |
|---|---|---|
| Filter On | Off, On | Off |
| Filter Type | Ladder LP 24, SVF LP 12, SVF HP 12, SVF BP 12 | Ladder LP 24 |
| Filter Cutoff | 20 Hz – 20 kHz | 20 kHz |
| Filter Resonance | 0–100 % | 0 % |
| Filter Drive | 0–100 % | 0 % |
| Filter Key Track | 0–100 % | 0 % |
| Filter Env Amount | −100 to +100 % | 0 % |
| Filter Env Attack | 0–10 s | 1 ms |
| Filter Env Decay | 0–10 s | 300 ms |
| Filter Env Sustain | 0–100 % | 0 % |
| Filter Env Release | 0–10 s | 200 ms |

## Stretch

| Name | Range | Default |
|---|---|---|
| Stretch On | Off, On | Off |
| Stretch Mode | Raw, Smooth | Raw |
| Stretch Time | 25–2000 % | 100 % |
| Stretch Cycle | 5–250 ms | 40 ms |
| Stretch Transpose | ±36 st | 0 st |
| Stretch Fit to Tempo | Off, On | Off |

## LFOs

The same five for **LFO 1** and **LFO 2**:

| Name | Range | Default |
|---|---|---|
| LFO 1 Shape | Sine, Triangle, Saw, Square, S&H | Sine |
| LFO 1 Rate | 0.01–50 Hz | 2 Hz |
| LFO 1 Sync | Off, On | Off |
| LFO 1 Division | 8/1 … 1/64 (20 values) | 1/4 |
| LFO 1 Trigger | Retrigger, Free | Retrigger |

## Macros and modulation

| Name | Range | Default |
|---|---|---|
| Macro 1 … Macro 4 | 0–100 % | 0 % |
| Mod Amount 1 … Mod Amount 16 | −100 to +100 % | see [Macros](/kutz-docs/modulation/macros/) for 1–8; 0 % for 9–16 |

## Effects

| Name | Range | Default |
|---|---|---|
| Crush On / Tape On / Dub Delay On / Spring On / Glue On | Off, On | On |
| Crush Mix / Tape Mix / Dub Delay Mix / Spring Mix / Glue Mix | 0–100 % | 0 % |
| Crush Bits | 1–16 bits | 8 |
| Crush Rate | 500 Hz – 44.1 kHz | 11 025 Hz |
| Crush Tone | 0–100 % | 100 % |
| Tape Drive | 0–100 % | 40 % |
| Tape Wow | 0–100 % | 20 % |
| Tape Flutter | 0–100 % | 20 % |
| Tape Tone | 0–100 % | 50 % |
| Dub Delay Time | 8/1 … 1/64 | 1/8. |
| Dub Delay Feedback | 0–120 % | 45 % |
| Dub Delay Tone | 0–100 % | 50 % |
| Dub Delay Ping-pong | Off, On | On |
| Spring Decay | 0–100 % | 50 % |
| Spring Tone | 0–100 % | 50 % |
| Spring Drip | 0–100 % | 50 % |
| Glue Threshold | −40 to 0 dB | −12 dB |
| Glue Ratio | 1:1 – 10:1 | 4:1 |
| Glue Attack | 0.1–30 ms | 10 ms |
| Glue Release | 50–1200 ms | 300 ms |

## Without a control in the window

Two parameters are only reachable from your DAW:

| Name | Range | Default | Does |
|---|---|---|---|
| Output Level | −24 to +6 dB | 0 dB | Overall output level |
| Slices Loop Crossfade | 0–100 ms | 10 ms | Crossfade length at forward loop points |
