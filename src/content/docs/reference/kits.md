---
title: Kits
description: Save the whole instrument (sample, slices, sound and effects) as a .kutz file and open it in any KUTZ.
---

A **kit** is KUTZ's whole sound in one file: the sample, the slices and every per-slice setting, the
[resampled](/kutz-docs/slicing/resample/) slices, all parameters, modulation routings, macro names and the effects
order. It is saved as a **`.kutz`** file, with the sample inside, so a kit moves between computers like a project does.

Use kits to keep a sound you like, to start a new project from it, or to share it.

## Saving a kit

Open the gear menu (see [The header](/kutz-docs/interface/header/#settings)) and choose **Save kit...**. KUTZ suggests
a name from the sample; the next time it opens the folder you used last. When the file is written, the header
shows "Kit saved".

## Opening a kit

Choose **Open kit...** in the gear menu and pick a `.kutz` file, or **drop a `.kutz` file on the window**.

Opening a kit replaces the current sound completely: sample, slices, parameters, modulation and effects.
A few things belong to you and your computer, not to the kit, and stay as they are:

- the **window size** and the [Interface size](/kutz-docs/interface/header/#settings)
- the **theme**
- your [MIDI controllers](/kutz-docs/playing/keyboard-and-midi/#midi-learn)

The selected slice and the bank shown go back to the first slice and bank A.

:::caution[Opening a kit can't be undone]
Like loading a sample, opening a kit starts a fresh undo history (see
[Saving and files](/kutz-docs/reference/saving-and-files/#undo)). Save your current sound as a kit first if you
may want it back.
:::

If the file is not a KUTZ kit, KUTZ tells you in red in the header and nothing changes.

A kit made by a **newer KUTZ** still opens, with everything this version understands. The header then says
"Made with KUTZ <version>: update KUTZ for everything in it", with the version that made the kit.

## What a kit doesn't store

A kit keeps the sample itself, not where it came from: the path of the original audio file is not stored.

## Kits and projects

Your DAW project saves KUTZ's state on its own (see [Saving and files](/kutz-docs/reference/saving-and-files/)).
A kit is for moving a sound **between** projects. Unlike a project, it never carries the window size or the
MIDI controllers.
