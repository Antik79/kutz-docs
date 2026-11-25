---
title: The slice editor
description: Zoom into a slice, drag its START, END and LOOP flags, add and remove markers, snap to zero crossings and use the overview strip.
---

The **Slice** panel at the top right shows the selected slice up close, with the **overview strip** of the
whole sample underneath.

![The slice editor with its START, END and LOOP flags, and the overview strip below it.](../../../assets/screens/slice-editor.png)

## The zoomed view

The header line names the slice (for example **Slice 06**) and its length, and holds the **Snap** switch.

The waveform shows the selected slice with a little of its neighbours on both sides. Three flags mark the
points that matter:

| Flag | Colour | Where |
|---|---|---|
| **START** | Yellow, at the top | Where the slice starts playing |
| **END** | Red, at the top | Where it stops |
| **LOOP** | Orange, at the bottom | Where a loop jumps back to (only shown when the slice loops) |

While a slice plays, a **playhead** runs through it.

### Editing

| Action | Result |
|---|---|
| Drag a flag | Move that point |
| <kbd>Alt</kbd>-drag START or END | Move only this slice's edge (see below) |
| Double-click | Add a marker there: the slice is split in two |
| Mouse wheel | Zoom in and out around the pointer, down to single samples |
| Drag an empty spot | Scroll |

**Shared edges.** Slices made by Transient or Grid follow each other without a gap: one slice's END is the
next one's START. Dragging START or END there moves the boundary of **both** slices, so nothing is left
out. Hold <kbd>Alt</kbd> to move only this slice's edge, leaving a gap between the two slices.

A marker you add **splits** the slice under it. The new slice gets the same settings (pitch, loop, choke…)
as the one it came from. KUTZ refuses a 65th slice.

### Snap

With **Snap** on (the default), markers and flags land on the nearest **zero crossing**: the point where
the waveform crosses the centre line. Cuts there don't click. Turn Snap off to place a marker exactly where
you drop it.

## The overview strip

Under the zoomed view, the **whole sample** with every slice marker and its number. The part shown in the
zoomed view is outlined, and a playhead shows what is playing.

| Action | Result |
|---|---|
| Click | Select the slice under the pointer |
| Drag a marker | Move it |
| Double-click | Add a marker |
| Right-click or <kbd>Alt</kbd>-click a marker | Remove it: the slice joins the one before it |

The first slice's start can't be removed.

## Typing positions

For exact values, use the **Start**, **End** and **Loop from** fields under the pads: double-click one and
type a time in milliseconds. See [Slice settings](/kutz-docs/slicing/slice-settings/).

:::note[Editing switches to Manual]
Moving, adding or removing a marker in Transient or Grid mode switches the slicing to
**Manual**, so a later re-slice can't overwrite your work. See
[Slicing modes](/kutz-docs/slicing/slicing-modes/#manual).
:::

Every marker move is one undo step.
