---
title: Macros
description: The four KUTZ macros — Chop, Dub, Grit and Space — what they control out of the box, renaming them and assigning your own.
---

A **macro** is a knob that turns several other knobs at once. KUTZ has four, on the **Macros** tab of the
Modulation row. They are great for automation and live performance: one knob, a big change.

![The Macros tab with Chop, Dub, Grit and Space, and the chips of the played sources.](../../../assets/screens/macros.png)

## Out of the box

A new KUTZ comes with four macros, already named and wired:

| Macro | Moves | Effect when turned up |
|---|---|---|
| **Chop** | Amp Decay −40 %, Amp Sustain −60 % | Tighter, shorter hits |
| **Dub** | Dub delay Mix +50 %, Feedback +30 % | Delay throws that build up |
| **Grit** | Filter Drive +60 %, Crush Mix +50 % | Dirtier: drive and bitcrush |
| **Space** | Width +50 %, Spring Mix +50 % | Wider, with spring reverb |

All four start at 0, so a new KUTZ sounds clean until you turn them up.

:::note
**Grit**'s filter drive is only heard while the [filter](/kutz-docs/sound/filter/) is on, and **Space**'s
width only with [Unison](/kutz-docs/sound/voice/#unison) at 2 or more. Their effects work right away.
:::

These are ordinary routings: you can see and change them in the [Matrix](/kutz-docs/modulation/matrix/),
remove them, or add more.

## Using a macro

- Turn the macro's knob (yellow cap). Every routing from that macro follows.
- Automate it in your DAW: the macros are the parameters **Macro 1** to **Macro 4**.
- Drag its **chip** (under the knob) onto any knob to add a routing from it.

## Renaming

**Double-click** a macro's name above its knob and type a new one (up to 16 characters). The name is saved
with your project, shows on its chip and in the matrix, and can be undone.

## Played sources

The right half of the tab, **Played**, holds the chips of the sources that come from your playing:
**Velocity**, **Note**, **Random**, **Mod wheel** and **Aftertouch**. See
[Performance sources](/kutz-docs/modulation/performance-sources/).
