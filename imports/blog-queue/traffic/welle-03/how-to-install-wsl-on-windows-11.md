---
title: "How to Install WSL on Windows 11 (wsl --install)"
summary: "Install WSL on Windows 11 with one command, choose a Linux distribution, create your user, check the WSL version and fix common errors."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-subsystem-for-linux, windows-11, powershell]
keypoints:
  - "Open PowerShell as administrator, run wsl --install and restart."
  - "The command installs Ubuntu by default, and new installs use WSL 2."
  - "List other distributions with wsl --list --online and install one with wsl --install -d."
  - "On first launch you create a Linux user name and password that are separate from Windows."
  - "Error 0x80370102 points to virtualization that is not enabled. wsl --unregister deletes all files of a distribution, so export it first."
faq:
  - q: "How do I install WSL on Windows 11?"
    a: "Open PowerShell as administrator, run wsl --install and restart the PC. Ubuntu is installed by default."
  - q: "How do I install a different Linux distribution?"
    a: "Run wsl --list --online to see the names, then wsl --install -d followed by the name."
  - q: "How do I check which WSL version I use?"
    a: "Run wsl --list --verbose. The VERSION column shows 1 or 2 for each installed distribution."
---
You can install WSL on Windows 11 with one command. Open **PowerShell** with **Run as administrator**, run **`wsl --install`** and restart your PC. This turns on the needed features and installs **Ubuntu** by default. After the restart, open Ubuntu and create a Linux user name and password.

WSL (Windows Subsystem for Linux) lets you run Linux tools on Windows without a separate virtual machine to manage. For background, read [what WSL is](https://www.m365.fm/community/u/mirko-p/blog/what-is-wsl-windows-subsystem-for-linux-explained/).

## Before you install

- **Windows version:** Any Windows 11 release works. On Windows 10 you need version 2004 (build 19041) or later. To check, press **Windows key + R** and type `winver` (general experience).
- **Administrator rights:** You need them for the first installation.
- **Virtualization:** WSL 2 needs a CPU with SLAT support, virtualization turned on in the firmware, and the Virtual Machine Platform feature. `wsl --install` turns on the Windows features, but not the firmware setting.

## Install with one command

Follow these steps from Microsoft's [install WSL](https://learn.microsoft.com/en-us/windows/wsl/install) page:

1. Right-click **PowerShell** and choose **Run as administrator**.
2. Run:

```
wsl --install
```

3. Restart the machine.

The first start of a new distribution takes longer, because files are unpacked. Later starts are fast.

## Choose a different distribution

```
wsl --list --online
wsl --install -d <DistroName>
```

Replace `<DistroName>` with a name from the list.

## Create your Linux user

When you first open the distribution, you are asked for a **user name** and **password**. These belong to that distribution only and have nothing to do with your Windows account. Nothing appears while you type the password, which is normal. This user can run administrator commands with `sudo`.

Then update the packages. On Ubuntu or Debian:

```
sudo apt update && sudo apt upgrade
```

Windows does not update Linux packages for you, so repeat this regularly. See Microsoft's [WSL setup guide](https://learn.microsoft.com/en-us/windows/wsl/setup/environment).

## Check that it worked

Run this in PowerShell:

```
wsl.exe --list --verbose
```

The list shows each installed distribution and whether it runs on WSL 1 or WSL 2. New installations made with `wsl --install` use WSL 2. If an older distribution shows version 1, convert it with `wsl --set-version <Distro> 2`. Microsoft warns that a conversion can take a long time and can fail, so back up your files first.

## Offline or restricted PCs

If the PC cannot use the normal download, Microsoft describes an offline route: install the latest WSL package from the project's releases on GitHub, enable the Virtual Machine Platform feature, then install a distribution from a `.wsl` file. On company PCs, ask IT before you do this.

## Useful commands

| Command | Purpose |
| --- | --- |
| `wsl --list --verbose` | Show distributions and their WSL version |
| `wsl --set-default-version 2` | Use WSL 2 for new installs |
| `wsl --set-version <Distro> 2` | Convert one distribution |
| `wsl --update` | Update WSL |
| `wsl --shutdown` | Stop WSL |
| `wsl -u root` | Start as root |

## Where to keep your files

Keep projects you work on with Linux tools in the Linux file system. Keep files for Windows tools on Windows drives. Working across the two systems is much slower. From a Linux folder, run `explorer.exe .` to open it in File Explorer.

If you forget your password, run `wsl -u root` in PowerShell, then `passwd <username>` and `exit`. If it is not your default distribution, use `wsl -d <DistroName> -u root`.

## If it doesn't work

1. **wsl --install shows the help text.** WSL is already installed. Run `wsl --list --online`, then `wsl --install -d <DistroName>`.
2. **Download stays at 0.0%.** Run `wsl --install --web-download -d <DistroName>`.
3. **Error 0x80370102.** Turn on virtualization in the firmware and enable **Virtual Machine Platform**, as shown in [how to enable virtualization](https://www.m365.fm/community/u/mirko-p/blog/how-to-enable-virtualization-windows-11/). WSL 2 also needs a CPU with SLAT support.
4. **Error 0x8007019e.** The Windows Subsystem for Linux feature is not enabled. Turn it on in **Turn Windows features on or off** and restart.
5. **Error 0x80070003.** Check virtualization as in step 3. Microsoft's guide also says that distributions must be stored on the system drive. Check the setting for where new content is saved, under **Settings** > **System** > **Storage** > **Advanced storage settings**.
6. **Hypervisor is off.** In an administrator PowerShell, run `bcdedit /enum | findstr -i hypervisorlaunchtype`. If it says **Off**, back up your BitLocker recovery key first, because this changes the boot configuration ([BitLocker FAQ](https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/faq)). Then run `bcdedit /set hypervisorlaunchtype Auto` and restart.

More errors are listed in [Troubleshooting WSL](https://learn.microsoft.com/en-us/windows/wsl/troubleshooting). On a work PC, policies may block WSL, so ask your IT team (general experience).

## Remove a distribution

**Warning:** removing a distribution permanently deletes all its data, settings and software, including your files in the Linux file system. You cannot undo it, and a new installation starts empty.

1. Check the exact name with `wsl --list --verbose`.
2. Save a copy first: `wsl --export <Distro> C:\Backup\distro.tar`. Create the folder before you run it, and check that the file is there.
3. Only then run `wsl --unregister <Distro>`.

These commands are described in [Basic commands for WSL](https://learn.microsoft.com/en-us/windows/wsl/basic-commands).

## Common mistakes

- Expecting your Windows password to work in Linux.
- Running `wsl --unregister` to repair a problem without a backup.
- Storing a large code project on the Windows drive and building it from Linux, which is slow.

## Sources

- [Basic commands for WSL](https://learn.microsoft.com/en-us/windows/wsl/basic-commands)
- [Install WSL](https://learn.microsoft.com/en-us/windows/wsl/install)
- [Set up a WSL development environment](https://learn.microsoft.com/en-us/windows/wsl/setup/environment)
- [Troubleshooting WSL](https://learn.microsoft.com/en-us/windows/wsl/troubleshooting)
