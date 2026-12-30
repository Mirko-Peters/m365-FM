---
title: "IRQL_NOT_LESS_OR_EQUAL in Windows 11: Fix Stop Code 0xA"
summary: "IRQL_NOT_LESS_OR_EQUAL is bug check 0xA, usually a faulty driver or hardware. Fix it in Windows 11 with these steps, from new devices to Driver Verifier."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "IRQL_NOT_LESS_OR_EQUAL is bug check 0xA. Windows or a kernel-mode driver accessed memory at an invalid address while running at a raised interrupt level."
  - "Microsoft says it usually appears after installing a faulty driver, system service or BIOS."
  - "During a Windows upgrade, an incompatible driver, service, virus scanner or backup tool can trigger it."
  - "Remove new hardware, check the System log for the driver, and test antivirus and services one at a time."
faq:
  - q: "What causes IRQL_NOT_LESS_OR_EQUAL?"
    a: "Microsoft points to kernel-mode drivers that use wrong memory addresses. In practice the error often follows a new driver, service or BIOS. Faulty hardware can cause it too."
  - q: "Is IRQL_NOT_LESS_OR_EQUAL the same as DRIVER_IRQL_NOT_LESS_OR_EQUAL?"
    a: "No. IRQL_NOT_LESS_OR_EQUAL is 0xA. DRIVER_IRQL_NOT_LESS_OR_EQUAL is a separate code, 0xD1. Microsoft's stop code guide suggests the latest cumulative updates and newer network drivers for 0xD1."
  - q: "Can antivirus software cause this blue screen?"
    a: "It can. Microsoft's reference suggests disabling the antivirus program to see whether the error stops, and contacting the vendor for an update if it does. Turn protection back on, or use Windows Security, as soon as the test is over."
---
IRQL_NOT_LESS_OR_EQUAL in Windows 11 usually comes from a faulty driver or faulty hardware. Remove hardware you added recently, then undo or update the newest driver in **Device Manager** and install updates under **Settings** > **Windows Update**. If the PC crashes before you can work, start in **Safe Mode**. Then read the **System** log in Event Viewer to find the driver or device involved.

## What stop code 0xA means

IRQL stands for interrupt request level. It is the priority at which Windows handles work. At higher levels, code must not touch memory that can be moved out to disk. Bug check 0xA means that Windows or a kernel-mode driver tried to reach paged memory at an invalid address while the level was raised. Microsoft names the cause as a bad memory pointer or a paging problem in driver code.

According to the reference, the error usually appears after a faulty driver, system service or BIOS is installed. If it appears during an upgrade to a newer Windows version, a driver, system service, virus scanner or backup tool may not be compatible with that version.

## Fix it in order

1. **Undo the last change.** Remove recently added hardware. If the error began after a driver update, roll that driver back.
2. **Disconnect extras during an upgrade.** Unplug devices you do not need, and update or uninstall third-party security and backup software. [Can't upgrade to Windows 11](https://www.m365.fm/community/u/mirko-p/blog/cant-upgrade-to-windows-11-fix/) covers more upgrade blocks.
3. **Start in Safe Mode** if Windows keeps crashing. Choose **Troubleshoot** > **Advanced options** > **Startup Settings** > **Restart** in the recovery environment, then press 4 or F4.
4. **Update drivers.** Go to **Settings** > **Windows Update** > **Advanced options** > **Optional updates** and install the driver updates offered there. Then open **Device Manager**, look for an exclamation point, right-click the device and choose **Update driver**. If nothing is found, check the PC maker's site.
5. **Test a suspect service.** Microsoft advises disabling the service and checking whether the error stops. If it does, ask the maker for an update. Only do this with services from other companies. Turning off a Windows service can stop the PC from starting.
6. **Test the antivirus program** the same way. Stay off the internet during the test and turn protection back on afterward.
7. **Check the memory and hardware.** Save your work, press **Windows key + R**, enter `mdsched` and choose to restart now. Windows shows the result after you sign in again. Also run the manufacturer's diagnostics. Replace or remove a part that fails.
8. **Restore Windows** from a restore point if nothing else helps.

## Read the clues

If the blue screen names a driver, write the name down. It is the most useful clue. The System log in Event Viewer can show critical errors from the same time.

IT staff with a kernel debugger can run `!analyze -v` and then view the call stack. The four parameters add detail:

| Parameter | Meaning |
|---|---|
| 1 | The address that could not be accessed. A value below 0x1000 likely means a null pointer |
| 2 | The interrupt level at the time (2 means DISPATCH_LEVEL) |
| 3 | The operation: 0x0 is a read, 0x1 a write, 0x8 an execute |
| 4 | The address of the instruction that failed |

## Use Driver Verifier with care

If the logs name no driver, run `verifier` from a Command Prompt as administrator. Verify as few drivers as possible, because the checks add load. Verifier can crash the PC on purpose when a driver misbehaves. Microsoft says to run it only on test computers, so leave it to IT staff, and back up first. To switch it off, run `verifier /reset` and restart. If Windows does not start, do this from Safe Mode.

## Match the fix to when it happens

| When you see it | Look at first |
|---|---|
| Right after a driver or BIOS update | That driver or BIOS version |
| During a Windows upgrade | Third-party drivers, services, antivirus and backup tools |
| After adding hardware | The new device and its driver |
| During startup | Recovery options and Safe Mode |
| At random on an unchanged PC | Failing hardware and memory diagnostics |

The table is a starting point, not a diagnosis. For an error during startup, Microsoft's reference points to the Windows repair options. In the recovery environment you can run Startup Repair, uninstall the latest update or use a restore point. For random crashes, note each time and what you were doing. A pattern, such as crashes only when a certain device is in use, helps you find the cause.

## If it does not work

- Check the PC maker's site for a BIOS update, or for a known problem with the current one.
- Use **Uninstall updates** in the recovery environment if the crash followed an update.
- Before any reset, save your files. [Resetting Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-factory-reset-windows-11/) removes installed apps.

## Common mistakes

- Looking only for a Windows fault. The usual causes are drivers, services and hardware.
- Installing drivers from unknown download sites.
- Updating the BIOS without reading the maker's instructions, or without the BitLocker recovery key.
- Leaving antivirus protection off after the test.

## Sources

- [Bug Check 0xA: IRQL_NOT_LESS_OR_EQUAL (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/debugger/bug-check-0xa--irql-not-less-or-equal)
- [How to fix Error 0xA: IRQL_NOT_LESS_OR_EQUAL (Microsoft Support)](https://support.microsoft.com/windows/experience/performance-optimization/how-to-fix-error-0xa-irql-not-less-or-equal)
- [Troubleshooting Windows unexpected restarts and stop code errors (Microsoft Support)](https://support.microsoft.com/windows/experience/performance-optimization/troubleshooting-windows-unexpected-restarts-and-stop-code-errors)
- [Stop code error or bug check troubleshooting (Microsoft Learn)](https://learn.microsoft.com/troubleshoot/windows-client/performance/stop-code-error-troubleshooting)
- [Driver Verifier (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/devtest/driver-verifier)
