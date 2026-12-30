---
title: "Kernel Security Check Failure (0x139) in Windows 11: Fixes"
summary: "Kernel security check failure is bug check 0x139: Windows found corrupted critical kernel data. Find the cause and fix it, from drivers to memory tests."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "KERNEL_SECURITY_CHECK_FAILURE is bug check 0x139. It means the Windows kernel detected corruption of a critical data structure and stopped."
  - "Start by removing new hardware, then update or remove drivers and services that were added shortly before the first crash."
  - "Parameter 1 of the bug check names the type of corruption, for example a stack buffer overrun or a damaged linked list."
  - "Check Device Manager, the System log in Event Viewer and run a virus scan that covers the Master Boot Record."
faq:
  - q: "What does kernel security check failure mean?"
    a: "Microsoft says the kernel has detected the corruption of a critical data structure. Windows stops instead of continuing with damaged data. The stop code alone does not say which driver or part is at fault."
  - q: "Is kernel security check failure a virus?"
    a: "Not necessarily. Microsoft's list of causes and checks is mostly about drivers that damage kernel data. It does include running a virus scan that checks the Master Boot Record, so scan the PC, but also check recent drivers and hardware."
  - q: "Can bad RAM cause bug check 0x139?"
    a: "Damaged memory can corrupt data, so a memory test is a sensible check. Microsoft's general stop code guidance recommends hardware and memory tests. The 0x139 reference page itself focuses on drivers that corrupt kernel structures."
---
To fix kernel security check failure in Windows 11, restart, remove any newly added hardware, then open **Device Manager** and update or remove recently changed drivers. Install updates under **Settings** > **Windows Update**. If Windows keeps crashing, start in **Safe Mode** and check the **System** log in Event Viewer to find the driver behind the crash.

## What bug check 0x139 means

Windows runs checks on its own memory structures. The stop code KERNEL_SECURITY_CHECK_FAILURE (0x139) means that the kernel detected corruption of a critical data structure. When a check fails, Windows stops the PC on purpose, because continuing with damaged data could do more harm.

The bug check carries parameters. The first one says what kind of corruption was found. A few common values from Microsoft's table:

| Parameter 1 | What was detected |
|---|---|
| 0 or 2 | A stack buffer was overrun |
| 3 | A linked list entry (LIST_ENTRY) is corrupted |
| 5 | An invalid parameter went to a function that treats it as fatal |

Microsoft explains that a damaged linked list is hard to trace, because Windows often notices it long after the damage happened. Its listed causes are driver mistakes: corrupting timers or synchronization objects, removing a list entry twice, or using a list without proper locking. Check drivers first for this reason.

## Fix it step by step

1. **Remove new hardware.** Shut down, unplug or remove anything you added before the crashes began, and start again.
2. **Start in Safe Mode if Windows will not stay up.** See [how to start Windows 11 in Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/).
3. **Check Device Manager.** Right-click Start, open **Device Manager** and look for an exclamation point. Right-click the device and choose **Update driver**. If that does not help, disable or uninstall the device.
4. **Undo recent drivers and services.** Microsoft advises removing or updating device drivers and system services that were added recently. Security tools, VPN clients and hardware utilities often install their own.
5. **Install updates.** Go to **Settings** > **Windows Update** and select **Check for updates**. Also check your PC maker's site for a newer BIOS or firmware. Before a BIOS update, save the BitLocker recovery key, follow the maker's instructions and do not cut the power.
6. **Scan for malware.** Run a virus scan and make sure it checks the Master Boot Record.
7. **Test memory and hardware.** Search Start for **Windows Memory Diagnostic** and run it. It restarts the PC, so save your work. Also run your PC maker's hardware diagnostics.
8. **Return to an earlier state.** If the crashes started on a known day, use a restore point or uninstall the latest update. System Restore keeps personal files, but apps and drivers added after that date may be removed.

## Find the driver with the logs

Open Event Viewer and read the **System** log around the time of the crash. Note errors that name a driver or device. If the crash screen shows a module name under the stop code, write it down too.

For deeper analysis, IT staff can open the memory dump in the Windows debugger and run `!analyze -v`. Microsoft suggests comparing several dump files to see whether the same code is running each time.

Driver Verifier can also catch a faulty driver by testing it while it runs. Microsoft says to use it only on test computers, because it can crash the PC, even at every start. Leave this to IT staff: back up first, have the BitLocker key ready and test only a few suspect drivers. Run `verifier` from an administrator Command Prompt to set it up. To turn it off, run `verifier /reset` and restart. If Windows no longer starts, do this in Safe Mode, where the tool does not run.

## If it does not work

- Use **System Restore** or **Uninstall updates** in the Windows Recovery Environment.
- Use **Reset this PC** only after other options. It removes apps and settings, even if you keep your files. Back up first.
- If the PC is encrypted, keep the [BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/) at hand before you open recovery tools.
- If a clean installation still crashes, hardware is the likely cause. This is general experience, not a statement from the reference page. Contact the maker of the PC.

## Common mistakes

- Treating "security" in the name as proof of an attack. The code describes damaged kernel data.
- Updating every driver at once. Change one thing, then check whether the crashes stop.
- Enabling Driver Verifier for all drivers on a PC you need for work.
- Ignoring a security or utility program installed just before the first crash.

## Sources

- [Bug Check 0x139: KERNEL_SECURITY_CHECK_FAILURE (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/debugger/bug-check-0x139--kernel-security-check-failure)
- [Troubleshooting Windows unexpected restarts and stop code errors (Microsoft Support)](https://support.microsoft.com/windows/experience/performance-optimization/troubleshooting-windows-unexpected-restarts-and-stop-code-errors)
- [Stop code error or bug check troubleshooting (Microsoft Learn)](https://learn.microsoft.com/troubleshoot/windows-client/performance/stop-code-error-troubleshooting)
- [Driver Verifier (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/devtest/driver-verifier)
