---
title: Working with controls
description: Knobs, value fields, selectors and switches in KUTZ — dragging, resetting, typing values, tooltips and undo.
---

KUTZ has four kinds of controls, and each kind behaves the same everywhere.

## Knobs

| Action | Result |
|---|---|
| Drag up or down | Change the value |
| Mouse wheel | Change the value step by step |
| Hover | The knob's name turns into its current value |
| Double-click | Reset to the default |
| Right-click | Menu with the knob's [modulation](/kutz-docs/modulation/overview/) and **Reset to default** (on knobs that can be modulated) |

Knobs whose range runs both ways, such as Pan, Pitch or a filter envelope amount, draw their arc from the
centre.

A knob that is being modulated shows a **coloured ring** for each routing and, while notes play, where its
value really is. See [Modulation overview](/kutz-docs/modulation/overview/).

## Value fields

Small boxes with a caption above them, such as **Start**, **End**, **Choke**, **Polyphony** or **Unison**.

| Action | Result |
|---|---|
| Drag up or down | Change the value |
| <kbd>Shift</kbd>-drag | Fine steps (ten times finer) |
| Mouse wheel | Step up or down; <kbd>Shift</kbd> for finer steps |
| Double-click | Type a value; <kbd>Enter</kbd> accepts, <kbd>Escape</kbd> cancels |

When typing, just enter the number: units are added for you.

## Selectors

Rows of options such as **Transient | Grid | Manual** or **Off | Fwd | Ping-pong**: click an option to
choose it. Effects with a list of values (such as the Dub delay's **Time**) use a drop-down menu.

## Switches

**On** switches enable a section (the filter, the stretch, each effect). Switches such as **Reverse**,
**Sync**, **Fit** and **Vintage** turn one feature on or off.

## Tooltips

Hover over any control for a moment to see what it does.

## Undo and redo

Every edit can be undone: knob moves, slice edits and marker moves, slicing changes, routings, macro names
and the effects order.

| Keys | Does |
|---|---|
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> | Undo |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> or <kbd>Ctrl</kbd>+<kbd>Y</kbd> | Redo |

The **undo and redo arrows** in the header do the same; hover over them to see which step they undo or redo.

:::note
Some DAWs keep keyboard shortcuts for themselves. The header arrows always work.
:::
