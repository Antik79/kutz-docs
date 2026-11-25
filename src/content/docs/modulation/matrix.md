---
title: Matrix
description: The KUTZ modulation matrix — 16 slots with source, target and amount, for setting up and fine-tuning every routing in one place.
---

The **Matrix** tab shows all **16 routing slots** in four columns of four. Every routing made by dragging a
chip appears here, and you can build routings here directly.

![The Matrix tab with the macros' default routings in slots 1 to 8.](../../../assets/screens/matrix.png)

Each slot has three parts:

| Part | Does |
|---|---|
| **Source** menu | The source: an LFO, an envelope, a played source or a macro (by its name) |
| **Target** menu | The knob it modulates (see [Targets](/kutz-docs/modulation/overview/#targets)) |
| **Amount** knob | How much, from −100 % to +100 %. Negative amounts move the target down. Double-click resets to 0. |

To **add** a routing, pick a source and a target in an empty slot. To **remove** one, set its source to
**–**.

In a new KUTZ, slots 1–8 hold the [macros](/kutz-docs/modulation/macros/)' routings. Slots 9–16 are free.

The amounts are the DAW parameters **Mod Amount 1** to **Mod Amount 16**, so you can automate the depth of
any routing.
