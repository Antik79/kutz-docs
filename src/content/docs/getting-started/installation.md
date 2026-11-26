---
title: Installation
description: Download KUTZ and install the VST3, CLAP, LV2, Audio Unit and standalone versions on Linux, Windows and macOS.
---

## Download

Releases are published on the KUTZ releases page:

**[github.com/Antik79/kutz-releases/releases](https://github.com/Antik79/kutz-releases/releases)**

| System | File |
|---|---|
| Linux (64-bit) | `KUTZ-<version>-linux-x86_64.tar.gz` |
| Windows (64-bit) | `KUTZ-<version>-windows-x64.zip` |
| macOS (Apple Silicon, macOS 11+) | `KUTZ-<version>-macos-arm64.zip` |

:::note[Test versions]
KUTZ is in testing: the versions on the releases page are marked *Pre-release*. KUTZ tells you when a newer
version is out (see [Updates](/kutz-docs/interface/header/#updates)).
:::

:::tip[Support Monkey Business Soundsystem]
KUTZ is free. If you enjoy it and want to support the people behind it, visit
**[mbss.be](https://www.mbss.be)**. Donations are very welcome and help keep KUTZ going.
:::

## Requirements

- **Linux**: 64-bit (x86_64). ALSA or JACK for the standalone app; PipeWire works through either.
- **Windows**: 64-bit Windows.
- **macOS**: a Mac with Apple Silicon (M1 or newer) and macOS 11 or newer. There is no Intel build.
- A host that loads **VST3** or **CLAP** (or **LV2** on Linux), for example Bitwig Studio, Reaper,
  Ableton Live, FL Studio or Ardour; on macOS also **Audio Unit** hosts such as Logic and GarageBand. Or use the standalone app without a DAW.
- The window scales from **60 % to 200 %**, so it fits small laptop screens as well as large monitors.

## Windows

1. Unzip the archive.
2. Copy the **folder** `KUTZ.vst3` to `C:\Program Files\Common Files\VST3`.
3. Copy `KUTZ.clap` to `C:\Program Files\Common Files\CLAP` (create the folder if it doesn't exist).
4. Rescan plugins in your DAW.

The standalone app is `KUTZ.exe`. It can live anywhere, for example on your desktop.

:::caution["Windows protected your PC"]
KUTZ isn't code-signed, so Windows SmartScreen may warn the first time you start `KUTZ.exe`.
Click **More info**, then **Run anyway**. The plugins load in your DAW without this warning.
:::

## Linux

Unpack the archive and run the included installer (for your user, no root needed):

```sh
tar xf KUTZ-*-linux-x86_64.tar.gz
cd KUTZ-*
./install.sh
```

It copies the plugins to `~/.vst3`, `~/.clap` and `~/.lv2` and the standalone app to `~/.local/bin/kutz`.
To remove KUTZ again: `./install.sh --uninstall`. KUTZ needs glibc 2.35 or newer (Ubuntu 22.04+, Debian 12+,
Fedora 36+, current Arch).

Or copy the plugins by hand into the folders your DAW scans:

| What | Copy to |
|---|---|
| `KUTZ.vst3` (a folder) | `~/.vst3/` |
| `KUTZ.clap` | `~/.clap/` |
| `KUTZ.lv2` (a folder) | `~/.lv2/` |
| `KUTZ` (standalone app) | anywhere, for example `~/.local/bin/` |

```sh
mkdir -p ~/.vst3 ~/.clap ~/.lv2
cp -r KUTZ.vst3 ~/.vst3/
cp KUTZ.clap ~/.clap/
cp -r KUTZ.lv2 ~/.lv2/
```

Then rescan plugins in your DAW.

## macOS

KUTZ isn't signed by Apple, so macOS blocks downloaded copies ("damaged" or "cannot be opened"). The
download includes `install.sh`, which installs KUTZ for your user and removes that block from KUTZ's own
files:

1. Unzip the archive.
2. Open **Terminal** (Applications > Utilities > Terminal).
3. Type `bash` and a space, drag `install.sh` from the unzipped folder into the Terminal window, and press
   Return.
4. Restart your DAW or rescan plugins.

It copies the Audio Unit, VST3 and CLAP to `~/Library/Audio/Plug-Ins` and the KUTZ app to `~/Applications`.
To remove KUTZ again: `bash install.sh --uninstall`.

## Finding it in your DAW

KUTZ is an **instrument** (a sampler). In your DAW's plugin list the vendor is shown as **MBSS**, short for
Monkey Business Soundsystem: look for it there, or search for "KUTZ". If your DAW lists both VST3 and CLAP,
either works; they sound the same and have the same parameters.

## The standalone app

The standalone app is KUTZ without a DAW: handy for chopping up a sample and trying ideas. Click
**Options** at the top left to choose your audio device, sample rate, buffer size and MIDI inputs. Play it
with a MIDI controller, the pads, the on-screen keys or your computer keyboard (see
[Keyboard & MIDI](/kutz-docs/playing/keyboard-and-midi/)).

## Next

[Make your first beat →](/kutz-docs/getting-started/first-beat/)
