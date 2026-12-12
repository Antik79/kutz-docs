---
title: The break
description: Let a loaded break play by itself in time with your DAW, mangle it with moves from the keys, edit its pattern and drag it out as MIDI or audio.
---

With the **break** on, KUTZ plays the loaded break by itself, in time with your DAW, one slice after the
other. You don't need to play or sequence anything. Then you mangle it live with **moves** (stutters, half
time, tape stop and more), edit its pattern, and drag the result into your project.

![The Break view: the pattern as steps, the moves, the edit buttons and the four break knobs.](../../../assets/screens/break.png)

## In your DAW, in short

1. Put KUTZ on an instrument track and load a break. Its tempo must be known (see below).
2. Switch the **Break** on and press play in your DAW. The break plays by itself, locked to your project's
   tempo and position; no MIDI clip is needed. Your DAW's transport is its play button.
3. Draw notes on **C2 to G2** in the track's MIDI clip (or play them live) to hold the moves at the moments you
   want, for example a long D2 at the end of bar 4 for a stutter fill. See [Moves from the keys](#moves-from-the-keys).
4. Notes from **C3** up still play the slices, on top of the break.
5. Automate the **Break** switch and the four knobs (Swing, Shuffle, Reverse, Skip), or put them on a
   controller with MIDI learn. See [The four knobs](#the-four-knobs).
6. The pattern you edit in the view is saved with your project. To take it out of KUTZ, drag it into your
   DAW as MIDI or audio: see [Drag out](#drag-out).

## Open the Break view

The big panel at the right of the pads has a switch at its top right: **Slice | Break**. Click **Break** to
open the Break view. KUTZ remembers which one you had open.

## Switch the break on

Click the **Break** power switch at the top left of the view. The break needs the sample's tempo to know its
grid:

- If KUTZ guessed the tempo when you loaded the sample, it shows in the header and in the **Tempo** field.
- If not, the switch stays off and its tooltip says *Set the sample's tempo in the header to play the break*.
  Double-click the tempo in the header and type it, or type it in the **Tempo** field of the Break view.
  Tempos from 20 to 300 BPM are accepted; **0** (shown as **None**) means unknown.

Switching the break on builds its pattern from the slices: each slice goes on the 16th step nearest to its
start. The view shows it as **Pattern: 4 bars, 64 steps** (for example) and draws every step in a strip.

The break follows your DAW. It starts and stops with the host's transport, jumps with its position, follows
its loop and its tempo. In the **standalone** app there is a **Play**
button (it turns into **Stop**) that plays the break from its start at the sample's tempo.

Every break hit plays like a key press would, with the slice's own settings, so the filter, amp, effects and
modulation all apply. The pads light up while the break plays; your selection stays where it is.

## The pattern

The pattern is stored with the project. KUTZ builds it from the slices, and builds it again when the slices
change:

| You do | The pattern |
|---|---|
| Switch the break on for the first time | Is built |
| Re-slice so the slices come out different, switch to Transient or Grid slicing, change the tempo, add or remove a marker | Is built again, as one undo step |
| Re-slice and get the same slices, switch to Manual slicing, move a marker, edit a slice, Resample | Is kept |
| Remove a resampled slice | Is kept; the steps that played it become ties |
| Press **Original** | Is built again from the slices, without edits or locks |

Switching to **Manual** keeps the slices as they are, so it keeps the pattern too. Switching to Transient or Grid
slices the sample again: if the slices come out the same as before, the pattern stays.

:::note
Loading a new sample resets the undo history, as it always does, so a pattern rebuilt by a load can't be undone.
:::

### Edit the steps

- **Click a step** to pick its slice from a menu, or **Tie**, which lets the hit before ring on through the step.
  With more than 16 slices, the menu groups all of them in one submenu per bank (**Bank A: slices 1-16**,
  **Bank B: slices 17-32** and so on); the bank of the step's slice is ticked. The menu also has **Reverse** and **Lock** for that step.
- **Alt-click a step** to lock it. A locked step is marked with a small padlock; **Shuffle** and **Reverse**
  leave it alone.
- A reversed step shows a small arrow.

### Edit the pattern

Under **Edit the pattern**:

- **Shuffle** deals the unlocked hits a new order. The groove's timing stays, only which slice plays where
  changes. Undo brings the last order back.
- **Reverse** flips unlocked hits backwards.
- **Original** goes back to the break as sliced, without edits or locks.

**Shuffle** and **Reverse** are dimmed while their knob is at 0 %, because they would change nothing; their
tooltips say *Turn up the Shuffle amount first* or *Turn up the Reverse chance first*. They light up again as soon
as the knob (or your DAW's automation) moves off 0.

These change the stored pattern, so they are saved with the project and each is one undo step.

### The four knobs

| Knob | Does |
|---|---|
| **Swing** | Delays every second 16th. 50 % is straight. |
| **Shuffle** | How many hits the **Shuffle** button and the Shuffle move key swap. |
| **Reverse** | How many hits the **Reverse** button and the Reverse move key flip. |
| **Skip** | How many hits the **Skip** move drops while it is on. |

All four, and the **Break** switch, can be automated and learn a MIDI controller (right-click, see
[MIDI learn](/kutz-docs/playing/keyboard-and-midi/#midi-learn)). Shuffle and Reverse are read when you press
their button or key, and again at the start of each new pass of the pattern while you hold the key.

## Moves

Moves change the break while you hold them. Let go and the break goes on as stored; nothing in the pattern is
edited.

| Move | Does |
|---|---|
| **Shuffle** | While held, swaps as many unlocked hits as the Shuffle knob says (keys only) |
| **Stutter 1/8**, **1/16**, **1/32** | Restarts the hit that is playing, then repeats it on the song's 1/8, 1/16 or 1/32 |
| **Reverse** | While held, flips as many unlocked hits backwards as the Reverse knob says (keys only) |
| **Half time** | The pattern at half speed from the 16th that is playing, each hit ringing twice as long |
| **Skip** | Drops hits, as many as the Skip knob says |
| **Tape stop** | Slows the break to a halt over one beat, then stays silent until you release it |

Moves land on your song's 16th grid, so a move you latch with the mouse stays in time with the rest of your song.
A stutter restarts the hit at once, then repeats on the song's 1/8, 1/16 or 1/32. Half time starts from the 16th
you press it in: pressed noticeably early, it starts from that earlier 16th, not from the beat you were aiming at.
Shuffle and Reverse from the keys give the same order at the same place on every pass, and the stored pattern
stays as it is.

On the screen, the eight buttons under **Moves** play all the moves, in the order of their keys: Shuffle, Stutter
1/8, 1/16, 1/32, Reverse, Half time, Skip and Tape stop. A move that depends on a chance (**Shuffle**, **Reverse**
and **Skip**) is dimmed and does nothing while its knob is at 0 %; its tooltip says which knob to turn up. A move you had latched is released when its knob goes to 0 %, and stays off when you turn the knob up again. The move
keys work as they always did.

- **Click and hold** a button to hold the move; let go to release it.
- **Shift-click** a button to latch the move. It stays on until you Shift-click it again. A latched move shows
  a dot on its button.
- A latched move stays on when you switch to the Slice page: open the Break view again to see it lit and to
  Shift-click it off. A move you hold with the mouse ends when the view is hidden, and closing the plugin
  window lets go of latched moves too.

### Moves from the keys

In Slices mode with the break on, the keys in the octave **just below the slice keys** are the moves. With the
default root of C3 that is **C2 to G2**:

| Key | Move |
|---|---|
| C2 | Shuffle |
| C#2 | Stutter 1/8 |
| D2 | Stutter 1/16 |
| D#2 | Stutter 1/32 |
| E2 | Reverse |
| F2 | Half time |
| F#2 | Skip |
| G2 | Tape stop |

Hold the key for the move, let go to release it. The footer keyboard marks these keys in green. Notes from
your DAW and your MIDI keyboard work the same, so you can record a take of moves and it replays the same way
every time.

- The move keys need the slices' root note at C1 or higher, so the lowest move octave is C0 to G0. With the
  root below C1 there are no move keys, and the view says the moves are on its buttons only.
- In **Keys** mode there are no move keys either: use the buttons.
- Switching the break off lets go of any latched move.
- A move key you hold when you switch to Keys mode stays on until you release the key.

## Drag out

The two handles at the top right of the Break view write the pattern into your project. Drag one into your DAW's
timeline. Both stay dimmed until the break has a pattern, and their tooltips say what is missing.

- **Drag MIDI** writes the stored pattern as a MIDI clip: one note per hit, on the slice's key, with the swing
  written in, all at velocity 127. A reversed hit is written as a plain note, because MIDI can't say
  "backwards". The clip carries the tempo the break plays at.
- **Drag audio** renders the break to an audio loop, **exactly one pass long**, with swing and the **Drive**,
  **Clip** and **Level** in the header. The moves you have **latched** are in it, applied from the pattern's first
  step (moves you are only holding are not in it). So a move you latched in the middle of the pattern can sound
  different in the file: a latched Stutter repeats the slice that was playing when you latched it, while the file
  repeats the slice of step 1, and a latched Half time starts at step 1 in the file. The ringing of delay and reverb at the end is wrapped onto the start, so the file
  loops without a gap. It uses the tempo of your host when it has played, otherwise the sample's tempo.
  Rendering takes a moment at the start of the drag.

:::caution
If you play a dragged MIDI clip back into KUTZ with the break still on, you hear everything twice: the break
plays itself and the clip plays the same slices on their keys. Switch the break off when you play the dragged
MIDI.
:::

The older **Drag MIDI** handle next to the pad banks still exports the **original** sliced loop, one note per
slice. See [Pads and banks](/kutz-docs/slicing/pads-and-banks/).

If a file can't be written, the header shows why.
