---
title: Installation
description: Download KUTZ and install the VST3, CLAP, LV2, Audio Unit and standalone versions on Linux, Windows and macOS.
---

## Download

Every version is published on the KUTZ releases page:

**[github.com/Antik79/kutz-releases/releases](https://github.com/Antik79/kutz-releases/releases)**

Pick the installer for your system (from 0.2.0-beta on):

| System | Installer | Or, to install by hand |
|---|---|---|
| Windows (64-bit) | `KUTZ-<version>-windows-x64-setup.exe` | `KUTZ-<version>-windows-x64.zip` |
| macOS (Apple Silicon) | `KUTZ-<version>-macos-arm64.pkg` | `KUTZ-<version>-macos-arm64.zip` |
| Linux (64-bit) | `KUTZ-<version>-linux-x86_64-setup.run` | `KUTZ-<version>-linux-x86_64.tar.gz` |

Updating works the same way: run the newer installer over the installed KUTZ. Your projects and settings are
never touched. Once installed, KUTZ tells you itself when a newer version is out, and a click on the notice
downloads its installer (see [Updates](/kutz-docs/interface/header/#updates)).

:::note[Test versions]
KUTZ is in testing: the versions on the releases page are marked *Pre-release*.
:::

:::tip[Support Monkey Business Soundsystem]
KUTZ is free. If you enjoy it and want to support the people behind it, visit
**[mbss.be](https://www.mbss.be)**. Donations are very welcome and help keep KUTZ going.
:::

## Requirements

- **Linux**: 64-bit (x86_64) with glibc 2.35 or newer. ALSA or JACK for the standalone app; PipeWire works through either.
- **Windows**: 64-bit Windows.
- **macOS**: a Mac with Apple Silicon (M1 or newer) and macOS 11 or newer. There is no Intel build.
- A host that loads **VST3** or **CLAP** (or **LV2** on Linux), for example Bitwig Studio, Reaper,
  Ableton Live, FL Studio or Ardour; on macOS also **Audio Unit** hosts such as Logic and GarageBand. Or use the standalone app without a DAW.
- The window scales from **60 % to 200 %**, so it fits small laptop screens as well as large monitors.

## Windows

1. Run `KUTZ-<version>-windows-x64-setup.exe`.
2. Follow the steps. It installs:

   | What | Where |
   |---|---|
   | VST3 plugin | `C:\Program Files\Common Files\VST3\KUTZ.vst3` |
   | CLAP plugin | `C:\Program Files\Common Files\CLAP\KUTZ.clap` |
   | Standalone app | `C:\Program Files\MBSS\KUTZ\KUTZ.exe`, with a Start menu entry |

   Choose **Choose** on the first page to leave a part out.
3. Rescan plugins in your DAW.

To remove KUTZ: **Settings → Apps**, KUTZ, **Uninstall**.

:::caution["Windows protected your PC"]
KUTZ isn't code-signed yet, so Windows SmartScreen may warn the first time you run the installer. Click
**More info**, then **Run anyway**. The plugins load in your DAW without this warning.
:::

:::tip[Installing by hand]
Unzip `KUTZ-<version>-windows-x64.zip`, copy the **folder** `KUTZ.vst3` to
`C:\Program Files\Common Files\VST3` and `KUTZ.clap` to `C:\Program Files\Common Files\CLAP` (create the
folder if it doesn't exist), and run `KUTZ.exe` from anywhere.
:::

## macOS

1. Open `KUTZ-<version>-macos-arm64.pkg`.
2. KUTZ isn't signed by Apple yet, so macOS first says the installer "cannot be opened". Open
   **System Settings → Privacy & Security**, scroll down to the message about KUTZ and click
   **Open Anyway** (or right-click the `.pkg`, choose **Open**, then **Open**).
3. Follow the steps (**Customize** leaves parts out). It installs:

   | What | Where |
   |---|---|
   | Audio Unit | `/Library/Audio/Plug-Ins/Components/KUTZ.component` |
   | VST3 plugin | `/Library/Audio/Plug-Ins/VST3/KUTZ.vst3` |
   | CLAP plugin | `/Library/Audio/Plug-Ins/CLAP/KUTZ.clap` |
   | Standalone app | `/Applications/KUTZ.app` |

   What the installer puts in place loads without further warnings.
4. Restart your DAW or rescan plugins. Logic Pro and GarageBand use the Audio Unit.

If you installed 0.1.0-beta.1 with `install.sh`, remove that copy (`bash install.sh --uninstall` from its
download) so your DAW doesn't find KUTZ twice.

:::tip[Installing by hand, for your user only]
Unzip `KUTZ-<version>-macos-arm64.zip`, open **Terminal**, type `bash` and a space, drag `install.sh` from
the KUTZ folder into the window and press **Return**. It copies the four items to `~/Library/Audio/Plug-Ins`
and `~/Applications` and removes macOS's "downloaded from the internet" mark from them (and only them).
`bash install.sh --uninstall` removes them again.
:::

## Linux

1. Run the installer. It installs for your user only and needs no root:

   ```sh
   sh KUTZ-*-linux-x86_64-setup.run
   ```

   It copies:

   | What | Where |
   |---|---|
   | VST3 plugin | `~/.vst3/KUTZ.vst3` |
   | CLAP plugin | `~/.clap/KUTZ.clap` |
   | LV2 plugin | `~/.lv2/KUTZ.lv2` |
   | Standalone app | `~/.local/bin/kutz` |

2. Rescan plugins in your DAW.

To remove everything again (your settings stay):

```sh
sh KUTZ-*-linux-x86_64-setup.run --uninstall
```

KUTZ needs glibc 2.35 or newer (Ubuntu 22.04+, Debian 12+, Fedora 36+, current Arch).

:::tip[From the archive]
`KUTZ-<version>-linux-x86_64.tar.gz` holds the same files: unpack it and run `./install.sh` (or
`./install.sh --uninstall`), or copy `KUTZ.vst3`, `KUTZ.clap` and `KUTZ.lv2` into any plugin folder your DAW
scans and run `./KUTZ` for the standalone app.
:::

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
