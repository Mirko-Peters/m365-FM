---
title: "SYSTEM_SERVICE_EXCEPTION (0x3B) in Windows 11: Fixes"
summary: "SYSTEM_SERVICE_EXCEPTION is bug check 0x3B, an error while a program call entered the kernel. Fix drivers, starting with graphics, and system files."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "SYSTEM_SERVICE_EXCEPTION is bug check 0x3B. An exception happened while a routine moved from user mode into the kernel."
  - "The exception code is often 0xC0000005, an access violation, such as from a bad pointer or freed memory."
  - "Note any driver file named on the screen, then update, roll back or remove that driver."
  - "Microsoft notes past links to heavy paged pool use from graphics drivers, so check the display driver early."
faq:
  - q: "What does SYSTEM_SERVICE_EXCEPTION mean?"
    a: "An exception occurred in code that was switching from the user side of Windows to the kernel. Causes include bad memory access, memory freed too early and corrupted data."
  - q: "Is it a graphics driver problem?"
    a: "It can be. Microsoft says the error has been linked in the past to graphics drivers passing bad data to the kernel. It is not the only cause, so check which file the crash names."
  - q: "What is 0xC0000005 in a 0x3B crash?"
    a: "It is the access violation status. Code tried to read or write memory in a way that is not allowed. It appears as the first parameter of the bug check."
---
When Windows 11 stops with SYSTEM_SERVICE_EXCEPTION, note the file named on the crash screen, then open **Device Manager** and update or roll back that driver, starting with **Display adapters** if no file is shown. Install updates in **Settings** > **Windows Update**, then repair system files with **DISM** and **sfc /scannow**.

## What bug check 0x3B means

A program asked Windows for a service and something failed inside the kernel. Microsoft's reference for 0x3B says an exception happened while running a routine that goes from non-privileged code to privileged code.

The page names these causes: a null or wrong pointer, memory released too early, and damaged data structures. The first parameter is the exception code. Two common values are:

| Code | Meaning |
|---|---|
| 0xC0000005 | Access violation: invalid memory access |
| 0x80000003 | A breakpoint or assert was hit with no debugger attached |

The page also says the error has been linked in the past to high paged pool use, which can happen when user-mode graphics drivers send bad data to kernel code.

## Fix it in order

1. **Read the screen.** A driver file name, often ending in .sys, is the best clue. Microsoft's example is nvlddmkm.sys, a graphics driver file.
2. **Think about what changed.** A new driver, app, device or update is a candidate. Undo it first.
3. **Fix the driver.** In **Device Manager**, right-click the device and choose **Update driver**. If the trouble began after a driver update, roll back to the previous version, or disable or uninstall the device for a test. [Updating drivers in Device Manager](https://www.m365.fm/community/u/mirko-p/blog/how-to-open-device-manager-update-drivers-windows-11/) shows each click.
4. **Use the maker's driver** for graphics, chipset and audio rather than a random download.
5. **Install Windows updates** and check for BIOS updates. Have the BitLocker recovery key ready before a BIOS update, and keep the PC on power until it finishes.
6. **Repair system files.** In an administrator Command Prompt run `DISM.exe /Online /Cleanup-Image /RestoreHealth`, then `sfc /scannow`.
7. **Test memory** with Windows Memory Diagnostic if crashes are random.

## If the PC crashes too fast

[Start in Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/). It loads fewer drivers. If the PC is stable there, a third-party driver or service is a likely cause. Uninstall recent software and drivers while you are in Safe Mode. In recovery you can also use **Uninstall updates** or a restore point.

## Analyze the dump

IT staff can open the dump file in the Windows debugger:

- `!analyze -v` summarizes the crash and lists the arguments.
- `dx KiBugCheckDriver` shows the responsible driver, if Windows could identify one.
- `!error 00000000c0000005` decodes the exception code.

If you have several dumps, look for the same code in each stack. Small dumps are stored in `%SystemRoot%\Minidump`.

Driver Verifier is the next tool. Microsoft says to run it only on test computers, because it can crash the PC. Back up first, run `verifier` as administrator and check as few drivers as possible. `verifier /reset` followed by a restart turns it off. If Windows no longer starts, do this in Safe Mode.

## Match the fix to when it crashes

| When it happens | Start with |
|---|---|
| While gaming or playing video | Graphics driver |
| When plugging in a device | That device's driver |
| After installing security or VPN software | Uninstall it for a test |
| During startup | Safe Mode, then recovery options |
| After a Windows update | Uninstall updates in recovery |

These pairings are practical starting points, not rules from Microsoft. The file name on the screen or in the dump is more reliable than a guess. If the named file is a core Windows file, such as `ntoskrnl.exe`, it is often only the place where the failure was noticed. Look for third-party drivers in the same stack or System log before you blame Windows itself.

## If it does not work

Use a restore point from before the first crash. As a later step, use **Reset this PC** and keep your files. Apps and settings are removed, so save installers and license information. If crashes continue on a clean system, ask the PC maker to check the hardware. That last point is general experience.

## Common mistakes

- Reinstalling the same faulty graphics driver repeatedly.
- Changing many drivers in one go, so you never learn which one was at fault.
- Deleting .sys files by hand. Uninstall the driver or software instead.

## Sources

- [Bug Check 0x3B: SYSTEM_SERVICE_EXCEPTION (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/debugger/bug-check-0x3b--system-service-exception)
- [Update drivers through Device Manager in Windows (Microsoft Support)](https://support.microsoft.com/help/4028443)
- [Use the System File Checker tool (Microsoft Support)](https://support.microsoft.com/windows/experience/backup-recovery/use-the-system-file-checker-tool-to-repair-missing-or-corrupted-system-files)
- [Stop code error or bug check troubleshooting (Microsoft Learn)](https://learn.microsoft.com/troubleshoot/windows-client/performance/stop-code-error-troubleshooting)
- [Driver Verifier (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/devtest/driver-verifier)
