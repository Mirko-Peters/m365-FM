---
title: "How to Enable Virtualization in Windows 11 (BIOS/UEFI)"
summary: "Enable virtualization in Windows 11: restart into UEFI, turn on Intel VT-x or AMD-V, add Virtual Machine Platform and check that it worked."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, hyper-v]
keypoints:
  - "Go to Settings, System, Recovery, Restart now, then Troubleshoot, Advanced options, UEFI settings."
  - "Turn on the CPU virtualization option in UEFI, such as Intel VT-x or AMD-V, then save and exit."
  - "Turn on Virtual Machine Platform in Windows features if your software needs it."
  - "Run systeminfo and read the Hyper-V Requirements section to check the result."
  - "Back up your BitLocker recovery key and change only the settings you need."
faq:
  - q: "How do I check if virtualization is enabled?"
    a: "Run systeminfo and look at the Hyper-V Requirements section. If every item is Yes, the system can run Hyper-V."
  - q: "Where is the virtualization setting in BIOS?"
    a: "It depends on the maker. It is often under CPU or advanced settings, with a name such as Intel VT-x or AMD-V. Use your PC maker's instructions."
  - q: "Why does systeminfo say a hypervisor has been detected?"
    a: "A hypervisor such as Hyper-V is already running, so systeminfo does not show the requirement lines."
---
To enable virtualization in Windows 11, go to **Settings** > **System** > **Recovery**, select **Restart now** under **Advanced startup**, then choose **Troubleshoot** > **Advanced options** > **UEFI Settings** > **Restart**. In the firmware, turn on **Intel VT-x** or **AMD-V**, save and exit. Many PCs already have it enabled.

You need it for virtual machines, the Windows Subsystem for Linux 2 and several emulators.

## Check first

Open Command Prompt or PowerShell and run:

```
systeminfo
```

Scroll to **Hyper-V Requirements**. Microsoft's [Hyper-V requirements page](https://learn.microsoft.com/en-us/virtualization/hyper-v-on-windows/reference/hyper-v-requirements) says that if every item is **Yes**, the system can run Hyper-V. If you see "A hypervisor has been detected. Features required for Hyper-V will not be displayed.", a hypervisor is already active.

In general experience, Task Manager is quicker: open **Performance** > **CPU** and read the **Virtualization** line.

## Turn it on in UEFI

**Before you start:** find your PC's maker and model. If the drive is encrypted, back up your BitLocker recovery key. Microsoft's [BitLocker FAQ](https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/faq) lists firmware and boot configuration changes among those that can trigger a recovery prompt, and without the key you cannot open the drive. See [where to find the recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/).

Microsoft's article on how to [enable virtualization](https://support.microsoft.com/windows/experience/enable-virtualization-on-windows) gives these steps:

1. Save your work.
2. Go to **Settings** > **System** > **Recovery**.
3. Under **Advanced startup**, select **Restart now**.
4. Choose **Troubleshoot** > **Advanced options** > **UEFI Settings** > **Restart**. The entry can also be called **UEFI Firmware Settings**.
5. Find the virtualization setting with your maker's guide.
6. Enable it, save and exit.

The label differs by maker. Look for names such as Intel VT-x, Intel Virtualization Technology or AMD-V, often in CPU, Advanced or Security menus. In general experience, many AMD boards call it **SVM Mode**. **Change only what you need.** Other changes might stop Windows from starting. Surface devices have virtualization enabled already.

If you cannot reach the firmware this way, see [how to open the BIOS in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-open-bios-windows-11/).

## Turn on Virtual Machine Platform

1. Select **Start** and search for **Windows features**.
2. Open **Turn Windows features on or off**.
3. Check **Virtual Machine Platform**.
4. Select **OK** and restart if asked.

Hyper-V is a separate feature in the same list, and it needs Windows 11 Pro or Enterprise.

## Which steps do you need?

The firmware setting is the base for everything else. The Windows features come on top, and only some software needs them:

- For the Windows Subsystem for Linux 2, you need the firmware setting and **Virtual Machine Platform**. The command `wsl --install` can turn on the Windows side for you.
- For Hyper-V virtual machines, you need the firmware setting and the Hyper-V feature.
- For other virtual machine programs or emulators, check the vendor's requirements first.

Turn on only what you use. Fewer features mean fewer things to check when something fails.

## What each part does

| Part | Where | Purpose |
| --- | --- | --- |
| VT-x or AMD-V | UEFI firmware | Lets the CPU run virtual machines |
| Virtual Machine Platform | Windows features | Base support used by WSL 2 |
| Hyper-V | Windows features | Full virtual machine management |

## If it doesn't work

1. **Setting missing in firmware.** First check that the CPU supports virtualization. Hyper-V also needs a 64-bit processor with SLAT and at least 4 GB of RAM. If the CPU supports it, look for a firmware update and follow the maker's instructions, with the BitLocker recovery key at hand.
2. **Task Manager still says disabled.** Shut the PC down fully and check the firmware setting again.
3. **A program still reports no virtualization.** Check that the hypervisor is set to start. In an administrator prompt, run `bcdedit /enum | findstr -i hypervisorlaunchtype`. If it shows **Off**, back up your BitLocker recovery key first, because this changes the boot configuration. Then run `bcdedit /set hypervisorlaunchtype Auto` and restart. Microsoft documents this in the [WSL troubleshooting guide](https://learn.microsoft.com/en-us/windows/wsl/troubleshooting).
4. **Older third-party virtual machine software fails.** Microsoft's guide says to use versions that support Hyper-V, such as VMware 15.5.5 or later and VirtualBox 6 or later.
5. **Windows runs inside a virtual machine.** Nested virtualization has to be enabled on the host.

If Windows does not start after a firmware change, set the option back.

To run Linux tools on this PC, continue with [how to install WSL](https://www.m365.fm/community/u/mirko-p/blog/how-to-install-wsl-on-windows-11/).

## Common mistakes

- Enabling only the Windows feature and not the firmware setting.
- Editing boot settings on a work PC without asking IT.

## Sources

- [Enable virtualization on Windows](https://support.microsoft.com/windows/experience/enable-virtualization-on-windows)
- [Windows 11 Hyper-V system requirements](https://learn.microsoft.com/en-us/virtualization/hyper-v-on-windows/reference/hyper-v-requirements)
- [BitLocker FAQ](https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/faq)
- [Troubleshooting Windows Subsystem for Linux](https://learn.microsoft.com/en-us/windows/wsl/troubleshooting)
