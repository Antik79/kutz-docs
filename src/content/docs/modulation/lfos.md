---
title: LFOs
description: The two LFOs of KUTZ — shapes, free rate or tempo sync, retrigger or free-running, and their routings.
---

KUTZ has two LFOs (low-frequency oscillators): repeating waves that move other knobs. Open them on the
**LFO 1** and **LFO 2** tabs of the Modulation row.

![The LFO 1 tab, synced to the song, with its routing to the cutoff.](../../../assets/screens/lfo.png)

## Controls

| Control | Options / range | Default |
|---|---|---|
| **Shape** | Sine, Triangle, Saw, Square, S&H | Sine |
| **Rate** | 0.01–50 Hz | 2 Hz |
| **Sync** | On / off | Off |
| **Division** (with Sync on) | 8/1 … 1/64, dotted (.) and triplet (T) | 1/4 |
| **Trigger** | Retrigger, Free | Retrigger |

### Shapes

| Shape | Movement |
|---|---|
| **Sine** | Smooth up and down |
| **Triangle** | Straight up and down |
| **Saw** | Ramps, then jumps back: a rhythmic sweep |
| **Square** | Jumps between two values: gating, trills |
| **S&H** | Sample and hold: a new random step every cycle |

### Sync

With **Sync** on, the rate is replaced by a **Division** of the song tempo: **1/4** is one cycle per beat,
**1/1** one per bar, **8/1** one every eight bars, **1/16** four per beat. A dot (**1/8.**) makes it half as
long again; **T** is a triplet. Without a song tempo (the standalone app) KUTZ uses 120 BPM.

### Trigger

| Mode | Behaviour |
|---|---|
| **Retrigger** | Every note starts its own cycle from the beginning. Each hit gets the same movement. |
| **Free** | One cycle runs for all notes, independent of when you play. A synced free LFO locks to the song position while your DAW plays, so it lines up with the beat. |

## Routings

The right side of each LFO tab lists the knobs the LFO drives, with their depths. Drag the LFO's **chip**
onto a knob to add one (see [Modulation overview](/kutz-docs/modulation/overview/#drag-to-modulate)).

## Ideas

- **Filter sweep**: LFO 1 on Cutoff, Triangle, Sync 2/1, Free.
- **Tremolo**: LFO on Amp S (sustain), Square, Sync 1/16.
- **Vibrato**: LFO on Tune at a low depth, Sine, 5 Hz, Retrigger.
- **Random grit**: LFO 2 on Crush Mix, S&H, Sync 1/8.
- **Moving stretch**: LFO on Cycle, Sine, Sync 1/4.
