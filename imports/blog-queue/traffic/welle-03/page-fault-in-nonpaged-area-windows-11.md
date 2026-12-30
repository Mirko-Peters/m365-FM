---
title: "Page Fault in Nonpaged Area (0x50) in Windows 11: Fixes"
summary: "Page fault in nonpaged area is bug check 0x50: invalid system memory was referenced. Check drivers, antivirus, the disk with chkdsk, and RAM."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "PAGE_FAULT_IN_NONPAGED_AREA is bug check 0x50. The system referenced invalid memory, often a wrong or already freed address."
  - "Microsoft lists faulty drivers and services, antivirus software, a corrupted NTFS volume and faulty or new hardware as causes."
  - "Note the driver named on the screen, then update or disable it."
  - "Run chkdsk /f /r for the file system and Windows Memory Diagnostic for RAM, after backing up your files."
faq:
  - q: "What does page fault in nonpaged area mean?"
    a: "Windows tried to use a memory address in the kernel that is not valid. Data there should always be available, so the system stops with bug check 0x50."
  - q: "Is page fault in nonpaged area caused by bad RAM?"
    a: "It can be. Microsoft names defective RAM, including cache and video memory, as one hardware cause. Drivers, antivirus software and disk corruption are on the list as well."
  - q: "Does chkdsk delete my files?"
    a: "chkdsk repairs the file system and is not designed to remove your documents, but a damaged disk can lose data during repair. Back up first."
---
If Windows 11 stops with page fault in nonpaged area, note any file named on the blue screen, then update or disable that driver. Remove recently added hardware and apps. Next, **back up your files**, open **Command Prompt** as administrator, run **chkdsk C: /f /r**, type **Y** and restart. Then test RAM with **Windows Memory Diagnostic**.

## What bug check 0x50 means

Microsoft says that with this stop code, invalid system memory was referenced. The address is usually wrong, or it points to memory that was already freed. Nonpaged memory is meant to stay in RAM at all times, so a failed access there is serious.

The reference lists these causes:

| Cause | First check |
|---|---|
| Faulty driver or system service | Driver name on screen, Event Viewer |
| Antivirus software | Disable for a short test |
| Corrupted NTFS volume | `chkdsk /f /r` |
| Faulty hardware, often RAM | Memory and hardware diagnostics |
| Recently installed hardware | Remove it for a test |

## Fix it in order

1. **Check the log.** Open Event Viewer, then the **System** log, and look for errors at the time of the crash.
2. **Fix a named driver.** Get an update from the vendor. If none exists, disable the driver in **Device Manager** and watch whether the PC stays stable. Do not disable the storage controller or entries under **System devices**, because Windows may not start again.
3. **Undo recent changes.** Uninstall or reinstall applications added or updated just before the first crash. Remove new hardware.
4. **Test a service or antivirus.** Disable it and check whether the error stops. If it does, contact its maker for an update. Leave Windows services alone, stay off the internet while protection is off, and turn it back on when you are done.
5. **Check the disk.** Back up your files first. Then run `chkdsk C: /f /r` from an administrator Command Prompt. For the system drive, type `Y` to run it at the next restart, then restart.
6. **Test memory.** Run **Windows Memory Diagnostic**, then look for **MemoryDiagnostics-Results** in the System log.
7. **Update Windows** and the BIOS. A BIOS update can trigger the BitLocker recovery screen, so find the key first and do not interrupt the update.

The `/r` switch searches for bad sectors and can take hours on a large disk. Microsoft does not recommend interrupting it. As a precaution, keep a laptop plugged in until it finishes.

## If the PC keeps restarting

[Start in Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/), then disable the driver or uninstall the software there. If Windows does not start at all, open the recovery environment and use **Startup Repair**, **Uninstall updates** or a restore point.

## Look deeper

The bug check parameters help IT staff. Parameter 1 is the address referenced. Parameter 2 shows the type of access: on current 64-bit PCs, 0 is a read, 2 a write and 10 an execute. Parameter 3 is the instruction address, when known.

In the Windows debugger, `!analyze -v` gives MODULE_NAME and FAULTING_MODULE, and `dx KiBugCheckDriver` shows the driver Windows identified. Driver Verifier, started with `verifier`, can test a small set of suspect drivers. Microsoft says to use it only on test computers, because it can cause crashes. `verifier /reset` and a restart turn it off, in Safe Mode if Windows does not start.

## Match the fix to when it crashes

| When it happens | Start with |
|---|---|
| After installing antivirus or a utility | Disable or uninstall that program |
| After a power cut or forced shutdown | Disk check with chkdsk |
| After adding memory or another part | Remove it and test again |
| While using one device or app | Its driver or a reinstall |
| Randomly, with different file names | Memory diagnostics |

The pairings are practical starting points. Crashes that name a different driver each time often point to memory or other hardware, not to a single driver. That is general experience, so confirm it with a test before you buy parts.

## Read the memory test result

Windows Memory Diagnostic runs after a restart. Save your work before you accept it. When you are back on the desktop, open Event Viewer, select the **System** log and find the **MemoryDiagnostics-Results** entry. If it reports errors, remove recently added modules first and test again. For a longer run, press **F1** during the test, set **Test Mix** to **Extended** and press **F10**.

## If it does not work

Use System Restore, or uninstall the latest update with our guide to [uninstalling a Windows 11 update](https://www.m365.fm/community/u/mirko-p/blog/how-to-uninstall-a-windows-11-update/). If the disk or memory test reports errors, replace the part. A reset comes last and removes apps.

## Common mistakes

- Running chkdsk before backing up a disk that makes noises or reports errors.
- Running two antivirus products and testing neither.
- Stopping after one memory test without errors while crashes continue.
- Forgetting to turn antivirus protection back on after the test.

## Sources

- [Bug Check 0x50: PAGE_FAULT_IN_NONPAGED_AREA (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/debugger/bug-check-0x50--page-fault-in-nonpaged-area)
- [Stop code error or bug check troubleshooting (Microsoft Learn)](https://learn.microsoft.com/troubleshoot/windows-client/performance/stop-code-error-troubleshooting)
- [chkdsk command reference (Microsoft Learn)](https://learn.microsoft.com/windows-server/administration/windows-commands/chkdsk)
- [Driver Verifier (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/devtest/driver-verifier)
