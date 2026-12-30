---
title: "UNEXPECTED_STORE_EXCEPTION (0x154) in Windows 11: Fix"
summary: "UNEXPECTED_STORE_EXCEPTION is bug check 0x154, an error in the kernel memory store. Back up, test memory, check the drive and drivers in Windows 11."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "UNEXPECTED_STORE_EXCEPTION is bug check 0x154. The kernel memory store component caught an exception it did not expect."
  - "Microsoft's reference names no single cause, so check logs, memory, drivers and system files in turn."
  - "Back up your files first, then check the System log for errors at the time of the crash."
  - "Run the extended Windows Memory Diagnostic test and sfc /scannow, and update flagged drivers."
faq:
  - q: "What does UNEXPECTED_STORE_EXCEPTION mean?"
    a: "A part of the Windows kernel that manages a memory store hit an unexpected exception. Microsoft's reference does not state a specific cause."
  - q: "Does it mean my SSD is failing?"
    a: "The reference page does not say that. From general experience, drive problems are worth ruling out, so back up, check the drive health with the maker's tool and look for disk errors in the System log."
  - q: "How do I run the extended memory test?"
    a: "Search Start for Windows Memory Diagnostic and open it. When the test starts after restart, press F1, set Test Mix to Extended and press F10."
---
**Back up your files first** when Windows 11 shows UNEXPECTED_STORE_EXCEPTION. Then check the **System** log with **eventvwr.msc**, run the extended **Windows Memory Diagnostic** test, update drivers flagged in **Device Manager** and repair system files with **sfc /scannow**. Check the drive too, especially if Windows has become slow or freezes.

## What bug check 0x154 means

The kernel memory store component caught an unexpected exception. Microsoft's reference page for 0x154 does not name a cause. There is no single fix, so you need to collect clues. "Store" here refers to a memory component in the kernel. It has nothing to do with the Microsoft Store app.

## Step 1: Secure your data

Copy important files to an external drive or cloud storage now. If the drive is encrypted, find the [BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/) before you use recovery tools.

## Step 2: Read the System log

Press **Win+R**, type `eventvwr.msc` and press Enter. Open the **System** log and look for errors around the time of the blue screen. Repeated disk, storage controller or driver errors before the crash are strong clues.

## Step 3: Test memory

1. Search Start for **Windows Memory Diagnostic** and open it.
2. Save your work, then restart when asked.
3. Press **F1**, set **Test Mix** to **Extended** and press **F10**.

If it reports errors, contact the PC maker or replace the faulty module.

## Step 4: Check drivers

Open **Device Manager** and look for an exclamation point. Review the events in the device's properties, then update the driver. Also check the PC maker's site for storage and chipset drivers.

## Step 5: Repair system files

Open Command Prompt as administrator and run these two commands in this order. Wait for the first one to finish:

1. `DISM.exe /Online /Cleanup-Image /RestoreHealth`
2. `sfc /scannow`

## Step 6: Check the drive

These steps go beyond the bug check page and are general troubleshooting:

- Run the drive maker's or PC maker's diagnostic tool.
- Check the SSD maker's site for a firmware update. Install it only after a backup, and do not cut the power.
- Run `chkdsk C: /f /r` as administrator, but only after the backup. For the system drive, type `Y` and restart. The scan can take hours, and Microsoft does not recommend interrupting it.
- Check that the drive has free space. Microsoft's general advice is to keep about 10% to 15% free. Our guide shows [how to free up disk space](https://www.m365.fm/community/u/mirko-p/blog/how-to-free-up-disk-space-windows-11/).

## If the PC crashes before you can work

[Start in Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/) and copy your files from there. Then remove recently added drivers, apps and hardware. In the recovery environment, **Uninstall updates** or a restore point can undo a recent change.

## Analyze the dump

For IT staff: open the dump in the Windows debugger and run `!analyze -v`. Microsoft suggests comparing several dump files to see whether the same code is running. Parameter 2 carries the exception information.

## Match the fix to what you notice

| What you notice | Start with |
|---|---|
| Long freezes before the crash | Backup, then drive diagnostics and firmware |
| Disk or controller errors in the System log | Storage driver, cable and drive |
| Crash after a new driver or security tool | Remove that software |
| Random crashes with no log clues | Extended memory test |

These pairings come from general troubleshooting and are not stated on the bug check page. On a desktop PC, a loose drive cable is easy to check: shut down, unplug the power and reseat the connections. Leave sealed devices to the maker. After each change, use the PC normally for a while, so you know which step helped.

## If it does not work

If the drive or memory fails a test, replace it. If all tests pass and the crashes continue, ask the PC maker for support before you reset Windows. A reset removes apps and does not repair a bad part.

## Common mistakes

- Searching the Microsoft Store settings because of the word "Store".
- Running repair scans before copying important files.
- Assuming a passed memory test rules out the drive.
- Reinstalling Windows onto a drive that is failing.

## Sources

- [Bug Check 0x154: UNEXPECTED_STORE_EXCEPTION (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/debugger/bug-check-0x154--unexpected-store-exception)
- [Use the System File Checker tool (Microsoft Support)](https://support.microsoft.com/windows/experience/backup-recovery/use-the-system-file-checker-tool-to-repair-missing-or-corrupted-system-files)
- [Troubleshooting Windows unexpected restarts and stop code errors (Microsoft Support)](https://support.microsoft.com/windows/experience/performance-optimization/troubleshooting-windows-unexpected-restarts-and-stop-code-errors)
- [chkdsk command reference (Microsoft Learn)](https://learn.microsoft.com/windows-server/administration/windows-commands/chkdsk)
