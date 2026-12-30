---
title: "MEMORY_MANAGEMENT Stop Code (0x1A) in Windows 11: Fix"
summary: "The MEMORY_MANAGEMENT stop code is bug check 0x1A. Test your RAM with Windows Memory Diagnostic, then check drivers, disk and system files in Windows 11."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "MEMORY_MANAGEMENT is bug check 0x1A, a severe memory management error. Parameter 1 identifies the exact violation."
  - "Run Windows Memory Diagnostic first, using the Extended test if the quick run finds nothing."
  - "Some parameter values point to hardware, others to drivers that handle memory wrongly or to a corrupted page file read."
  - "Test memory modules, undo memory overclocking, update drivers and repair system files with DISM and SFC."
faq:
  - q: "Does MEMORY_MANAGEMENT mean my RAM is broken?"
    a: "Not always. Microsoft recommends testing memory, and several parameter values point to hardware errors. Other values describe drivers that free or lock memory incorrectly. Test the RAM, then look at drivers."
  - q: "How do I run Windows Memory Diagnostic?"
    a: "Select Start, search for Windows Memory Diagnostic and press Enter. Save your work, because the test runs after a restart. For a longer test, press F1, set Test Mix to Extended and press F10."
  - q: "Where do I see the memory test result?"
    a: "Open Event Viewer and look in the System log for an entry from MemoryDiagnostics-Results."
---
Test your RAM first when Windows 11 shows the MEMORY_MANAGEMENT stop code: select **Start**, search **Windows Memory Diagnostic** and run it. For a thorough check press **F1**, choose **Extended** and press **F10**. If memory passes, update drivers in **Device Manager**, repair system files, and check the drive.

## What bug check 0x1A means

Microsoft describes bug check 0x1A as a severe memory management error. The name does not say whether hardware or software is at fault. The first parameter of the bug check identifies the exact violation, and the list is long. These examples show how different the causes can be:

| Parameter 1 | Microsoft's description, in short |
|---|---|
| 0x31 | A relocation table or code stream is corrupted, probably a hardware error |
| 0x403 | Page tables are out of sync, probably a hardware error |
| 0x3f | A page read back from the page file failed its integrity check |
| 0x5305 | Code tried to free an invalid memory pool address |
| 0x41790 | A page table page is corrupted |

The 0x3f case involves data read from the page file, so it is sensible to check the drive too. This is our conclusion, not a step on the reference page.

## Step 1: Test the memory

1. Save your work.
2. Select **Start**, search for **Windows Memory Diagnostic** and press Enter.
3. Restart when asked. The test runs before Windows loads.
4. For the extended test, press **F1**, set **Test Mix** to **Extended** and press **F10**.
5. After Windows starts, open Event Viewer and check the **System** log for **MemoryDiagnostics-Results**.

If errors appear, turn off the PC and reseat the modules if your model allows it. With two or more modules, test one at a time to find the bad one. This method is general experience. Do not open a sealed laptop that is under warranty.

## Step 2: Return the memory to standard speed

If you overclocked the RAM or enabled a faster memory profile (often called XMP or EXPO) in the BIOS, set the memory back to its standard speed. This is general experience, not a step on the reference page. Have the BitLocker recovery key ready, and change only the memory setting. On some PCs, loading all BIOS defaults may also change the storage mode or boot mode, and then Windows may not start. Remove any newly added memory module and see whether the crashes stop. Use modules that your PC maker lists as compatible.

## Step 3: Drivers, updates and system files

1. In **Device Manager**, check for an exclamation point and update the affected driver.
2. Remove drivers or services added shortly before the first crash.
3. Run **Settings** > **Windows Update** > **Check for updates** and install BIOS updates from the PC maker. Before a BIOS update, save the BitLocker recovery key, follow the maker's instructions and do not cut the power.
4. Open Command Prompt as administrator, run `DISM.exe /Online /Cleanup-Image /RestoreHealth`, then `sfc /scannow`. See [how to repair Windows files](https://www.m365.fm/community/u/mirko-p/blog/how-to-run-sfc-and-dism-windows-11/) for the result messages.

## Step 4: Check the drive

Back up your files first, because a failing drive may get worse during a long scan. Then run `chkdsk C: /f /r` from an administrator Command Prompt. For the system drive, chkdsk asks whether to check it at the next restart. Type `Y`, press Enter and restart. The scan can take hours on a large disk, and Microsoft does not recommend interrupting it.

## Match the fix to the pattern

| Pattern | Where to look |
|---|---|
| Crashes started after adding RAM | The new module, its compatibility and BIOS settings |
| Crashes started after a driver or app install | That driver or app |
| Memory test reports errors | The modules or the memory slot |
| Memory test is clean, crashes continue | Drivers, system files, drive and firmware |

Write down the date, the stop code and any file name for every crash. Two or three entries often show a pattern that one crash does not. If you support several identical PCs and only one of them crashes, hardware in that unit is a stronger suspect than the shared driver set. This comparison is general experience.

## If it does not work

IT staff can open the dump in the Windows debugger and run `!analyze -v`, which shows parameter 1 and often a module name. If the same drivers or memory errors keep coming back, contact the hardware maker. You can also try a restore point, or [start in Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/) to see whether the crashes stop without third-party drivers.

## Common mistakes

- Relying on one quick memory test. Faults can appear only under longer testing.
- Replacing RAM before checking overclock settings.
- Ignoring a driver named on the crash screen because the stop code says "memory".
- Running a disk scan before you back up important files.

## Sources

- [Bug Check 0x1A: MEMORY_MANAGEMENT (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/debugger/bug-check-0x1a--memory-management)
- [Bug Check 0x154, with Memory Diagnostics steps (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/debugger/bug-check-0x154--unexpected-store-exception)
- [Use the System File Checker tool (Microsoft Support)](https://support.microsoft.com/windows/experience/backup-recovery/use-the-system-file-checker-tool-to-repair-missing-or-corrupted-system-files)
- [chkdsk command reference (Microsoft Learn)](https://learn.microsoft.com/windows-server/administration/windows-commands/chkdsk)
