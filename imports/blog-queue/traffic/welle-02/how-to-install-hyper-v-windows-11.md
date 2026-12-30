---
title: "How to Install Hyper-V on Windows 11 Pro"
summary: "Install Hyper-V on Windows 11: check edition and hardware, enable it in Windows Features, PowerShell or DISM, and fix a missing or greyed-out option."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [hyper-v, windows-11]
keypoints:
  - "Enable Hyper-V in Turn Windows features on or off, or run Enable-WindowsOptionalFeature in PowerShell as administrator, then restart."
  - "Microsoft lists Windows 11 Pro and Enterprise. The Hyper-V role can't be installed on Windows 11 Home."
  - "You need a 64-bit processor with SLAT, VM Monitor Mode extensions and at least 4 GB of RAM."
  - "Run systeminfo and read the Hyper-V Requirements section to check your PC."
  - "Hardware virtualization (Intel VT or AMD-V) and hardware DEP must be enabled in BIOS or UEFI."
faq:
  - q: "Can I install Hyper-V on Windows 11 Home?"
    a: "No. Microsoft says the Hyper-V role can't be installed on Windows 10 Home or Windows 11 Home. To use it, upgrade the PC to Windows 11 Pro."
  - q: "Do I need to download Hyper-V?"
    a: "No. Hyper-V is built into Windows as an optional feature, so there is no separate download. You only turn it on and restart."
  - q: "How much RAM does Hyper-V need?"
    a: "Microsoft's minimum is 4 GB. You also need enough memory for Windows itself and for all virtual machines that run at the same time."
---
To install Hyper-V on Windows 11 Pro or Enterprise, right-click **Windows PowerShell**, select **Run as Administrator**, and run `Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All`. Enter **Y** to restart. Hyper-V is part of Windows, so there is nothing to download. It can't be installed on Windows 11 Home.

## Check your PC first

Microsoft lists these requirements:

| Requirement | What you need |
| --- | --- |
| Edition | Windows 11 Pro or Enterprise |
| Processor | 64-bit with Second Level Address Translation (SLAT) |
| CPU feature | VM Monitor Mode extensions |
| Memory | At least 4 GB, plus enough for your virtual machines |
| BIOS or UEFI | Intel VT or AMD-V, and hardware DEP (Intel XD or AMD NX), enabled |

To check the hardware, open PowerShell or a command prompt and run:

```
systeminfo
```

Scroll to the **Hyper-V Requirements** section. If every item says **Yes**, the PC can run Hyper-V. If the output says that a hypervisor has been detected, one is already running, so Windows does not list the items.

If an item says **No**, open your PC's BIOS or UEFI setup and look for the virtualization option. Check the manual for your model if you can't find it. Before you change firmware settings on an encrypted PC, have the BitLocker recovery key ready, because Windows can ask for it at the next start (general experience).

Not sure about your edition? Our comparison of [Windows 11 Home and Pro](https://www.m365.fm/community/u/mirko-p/blog/windows-11-home-vs-pro-differences/) shows what each one includes.

## Method 1: Windows Features

1. In the taskbar search, type **Turn Windows features on or off** and open the result.
2. Select **Hyper-V**. A tip from general experience: expand the entry and check that everything below it is selected, including **Hyper-V Management Tools**, which contains Hyper-V Manager.
3. Select **OK** and restart if Windows asks.

## Method 2: PowerShell

1. Select **Start** and type **Windows PowerShell**.
2. Right-click it and select **Run as Administrator**. Without administrator rights, the command fails.
3. Run:

```
Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All
```

4. Enter **Y** to restart and complete the installation.

## Method 3: DISM

DISM enables the same feature and is useful in setup scripts. In PowerShell run as administrator, enter:

```
DISM /Online /Enable-Feature /All /FeatureName:Microsoft-Hyper-V
```

A successful run ends with "The operation completed successfully." Restart the PC afterwards.

## Windows Server

On Windows Server, Hyper-V is a server role with a different command. Run PowerShell as administrator:

```
Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart
```

The server restarts when the installation finishes. Then run `Get-WindowsFeature Hyper-V` to confirm that the role is installed. On Server Core, this installs the Hyper-V PowerShell module only, so you manage the host with Hyper-V Manager from another computer.

## After the restart

Use **Hyper-V Manager** to create your first virtual machine. Plan memory and disk space first, because each virtual machine needs both.

If you remove Hyper-V later, back up or export any virtual machines you still need before you do so.

If you only want a Linux command line, you may not need a full virtual machine. Our article on the [Windows Subsystem for Linux](https://www.m365.fm/community/u/mirko-p/blog/what-is-wsl-windows-subsystem-for-linux-explained/) explains that option.

## Fix a missing or failed Hyper-V installation

- **Hyper-V is missing from Windows Features.** Check the edition. Home does not offer the role.
- **You see only Windows Hypervisor Platform.** Microsoft says this can mean the system is not compatible with Hyper-V. That feature is not the same as Hyper-V.
- **The PowerShell command fails.** Make sure the window was opened with **Run as Administrator**.
- **Requirements show No.** Enable virtualization and DEP in BIOS or UEFI, then run `systeminfo` again.
- **Other virtualization apps behave differently.** Microsoft's page notes that virtual machines in products such as VMware Workstation or VirtualBox might not start, or might run unreliably, while the Hyper-V hypervisor is running.

## Common mistakes

- Looking for a Hyper-V installer on the web. The feature is already in Windows, and unofficial packages are not needed.
- Planning with only 4 GB of RAM. This is the minimum, and each virtual machine needs memory in addition to the host.

If your PC still runs an older version of Windows, see [how to upgrade to Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-upgrade-to-windows-11/) first.

## Sources

- [Install Hyper-V in Windows and Windows Server (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/get-started/install-hyper-v)
- [System requirements for Hyper-V on Windows and Windows Server (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/host-hardware-requirements)
- [Remotely manage Hyper-V hosts (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/manage/remotely-manage-hyper-v-hosts)
