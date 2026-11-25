---
title: Cyclic stretch
description: The KUTZ cyclic stretch — the ringing, metallic time-stretch of 90s hardware samplers, live per voice, with fit to tempo and per-slice settings.
---

**Cyclic stretch** changes the length and pitch of a slice **independently**, the way the hardware samplers
of the 90s did, the sound jungle, hardcore and speed garage were built on. It doesn't try to be clean: it
rings, it buzzes, it sounds like *that* era. The artefacts are the point.

![The Stretch page with the stretch on at 180 % and Vintage on in the header.](../../../assets/screens/stretch.png)

## How it works

The slice is cut into short pieces called **cycles**. To make the slice **longer**, cycles are repeated;
to make it **shorter**, cycles are skipped. Short crossfades join them. Those repeats are what give the
stretch its metallic ring, and the ring's pitch follows the cycle length.

The stretch runs **live, on every voice**: you can turn the knobs while notes play, and the sample itself
is never changed.

## Opening the Stretch page

Click **Stretch** at the top right of the Voice panel. The Stretch page takes the Voice panel's place; click
**Voice** to go back.

## Global controls

| Control | Range | Default | Does |
|---|---|---|---|
| **On** | | Off | Switches the stretch on for every slice set to **Global** |
| **Raw / Smooth** | | Raw | **Raw**: short seams, the grit of the old machines. **Smooth**: longer crossfades, less grit. |
| **Fit** | | Off | Fit to tempo (see below) |
| **Time** | 25–2000 % | 100 % | Length. Above 100 % repeats cycles (longer), below skips them (shorter). The pitch stays. |
| **Cycle** | 5–250 ms | 40 ms | The length of the repeated piece. Shorter rings higher and more metallic; longer sounds more like stuttering. |
| **Transpose** | ±36 st | 0 | Pitch, keeping the length |

Time, Cycle and Transpose can be [modulated](/kutz-docs/modulation/overview/): drag an LFO onto Cycle for
a moving, wobbling ring.

## Per slice: Global, Own or Off

The page also shows the slice it applies to (**Slice 06**, for example: the selected slice, or in Keys
mode the slice the keyboard plays), with three choices:

| Choice | The slice uses |
|---|---|
| **Global** | The global controls above, and only while the global **On** is lit (default) |
| **Own** | Its **own** Time, Cycle and Transpose, always on. The three knobs then edit this slice's values. |
| **Off** | No stretch, whatever the global settings |

Raw/Smooth and Fit always come from the global controls.

![A slice set to Own: the knobs now edit this slice's own Time, Cycle and Transpose.](../../../assets/screens/stretch-own.png)

So you can stretch one vocal slice to 300 %, keep the kick untouched with **Off**, and let the rest of the
break follow the global settings.

## Fit to tempo

With **Fit** on, KUTZ compares the sample's tempo (in the header) with your song's tempo and stretches every
stretched slice to match. A 170 BPM break played in a 140 BPM song is stretched by 170/140, so it stays in
time without changing pitch.

**Time** still scales on top: with Fit on, 200 % plays at half time.

Fit needs the song tempo from your DAW and a sample tempo; in the standalone app there is no song tempo,
so Fit does nothing there.

## Recipes

| Sound | Settings |
|---|---|
| **Classic time-stretched vocal** | Own on the vocal slice, Time 150–250 %, Cycle 20–40 ms, Raw |
| **Pitched-up break at the same tempo** | Global on, Transpose +3 to +7, Time 100 % |
| **Metallic drone from one hit** | Keys mode, loop Fwd, Time 400 %+, Cycle 5–10 ms |
| **Halftime break that stays in time** | Fit on, Time 200 % |
| **Wobbling ring** | Drag LFO 1 onto Cycle, LFO synced at 1/8 |
