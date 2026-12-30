---
title: "DPC_WATCHDOG_VIOLATION (0x133) in Windows 11: Fixes"
summary: "DPC_WATCHDOG_VIOLATION is bug check 0x133: a driver held the processor too long. Find the driver, update firmware and check new hardware in Windows 11."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "DPC_WATCHDOG_VIOLATION is bug check 0x133. A deferred procedure call ran too long, or the system stayed at a high interrupt level too long."
  - "Microsoft says it is generally caused by faulty driver code that does not finish its work in time."
  - "If the crash screen names a driver, disable it and check the maker for an update."
  - "Parameter 1 shows whether one routine overran (0) or time added up across many (1)."
faq:
  - q: "What is a DPC in Windows?"
    a: "A deferred procedure call is a piece of driver work that Windows runs shortly after a hardware interrupt. A watchdog checks that this work does not run too long. If it does, Windows stops with 0x133."
  - q: "Which driver causes DPC_WATCHDOG_VIOLATION?"
    a: "There is no single answer. It can be any driver that takes too long, such as for storage, network, audio or Bluetooth. Use the name on the crash screen, the System log or a dump analysis to find yours."
  - q: "Can new hardware cause 0x133?"
    a: "It can if it or its driver is not compatible with your Windows version. Microsoft advises confirming compatibility of newly installed hardware."
---
DPC_WATCHDOG_VIOLATION in Windows 11 usually means that a driver took too long. To find it, note any file named on the crash screen and check the **System** log in Event Viewer. Then disable or update that driver in **Device Manager**, install the maker's latest firmware and BIOS, and remove recently added hardware to see whether the crashes stop.

## What bug check 0x133 means

A watchdog timer in Windows checks how long driver work runs at high priority. It triggers bug check 0x133 when one deferred procedure call (DPC) takes too long, or when the system spends too much time at interrupt level DISPATCH_LEVEL or higher. Microsoft's guidance for developers is that a DPC should not run longer than 100 microseconds. The real limits that trigger a crash are much higher.

Microsoft states that the stop code is generally caused by faulty driver code that fails to finish in time.

| Parameter 1 | What happened | What it means for you |
|---|---|---|
| 0 | One DPC or interrupt routine exceeded its limit | The stack trace usually shows the responsible driver |
| 1 | Time at high interrupt level added up too long | The crash location may not show the real cause |

## Fix it step by step

1. **Disable a named driver.** If the message names a driver, disable it and look for a newer version from the manufacturer. Do not disable the storage controller, the system disk or entries under **System devices**, because Windows may not start again. Update those drivers instead.
2. **Check Event Viewer.** Open the **System** log and look for errors near the crash time that name a device or driver.
3. **Update drivers and firmware.** Pay attention to storage, network, chipset and Bluetooth drivers. Update the BIOS and device firmware. Save the BitLocker recovery key first, and never switch the PC off during the update. Some SSD makers also offer firmware for the drive. That is general experience, not a Microsoft step, so back up your files before you install it.
4. **Install Windows updates.** Go to **Settings** > **Windows Update** > **Check for updates**.
5. **Check new hardware.** Remove it for a test and confirm it is compatible with your Windows version.
6. **Undo recent software** that installs drivers, such as VPN, security or device utilities.

Unplug docks and USB devices for a day if the crash seems random. If it stops, reconnect them one at a time. This is general experience and helps to narrow down the device.

## Analyze the crash dump

IT staff can open the dump in the Windows debugger and run `!analyze -v`. For parameter 1 equal to 0, the output often names an image file. Microsoft's sample shows `BthA2DP.sys`, a Bluetooth audio driver file. The `k` command shows what code was running.

For parameter 1 equal to 1, Microsoft suggests event tracing to find the driver that runs longer than normal. The `!dpcs` command lists queued DPCs.

If no useful dump is written, open **Advanced system settings**, then **Settings** under **Startup and Recovery**, and set **Write debugging information** to **Automatic memory dump**. The full dump is saved as `%SystemRoot%\MEMORY.DMP` and small dumps go to `%SystemRoot%\Minidump`.

## Match the fix to when it crashes

| When it happens | Devices to check first |
|---|---|
| While copying or saving files | Storage controller and SSD |
| During downloads or calls | Network and audio drivers |
| With Bluetooth headphones or devices | Bluetooth driver |
| After docking or waking the PC | Dock, chipset and USB drivers |
| Right after adding a card or device | The new hardware |

These are starting points from general experience. The dump or the System log gives the real answer. Change one driver at a time and use the PC for a while before the next change. A fix is only proven when the crash does not return over a period longer than the usual gap between crashes. Keep the old driver installer, so you can go back if a newer version behaves worse.

## If it does not work

- [Start in Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/) to see whether the problem is gone without third-party drivers.
- IT staff can run `verifier` as administrator and check only the drivers they suspect. Microsoft says to use it only on test computers, because it can crash the PC. Turn it off with `verifier /reset` and restart, in Safe Mode if Windows does not start.
- Use **System Restore** or uninstall the latest update from the recovery environment.
- Before a reset, back up your files and note your [BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/).

## Common mistakes

- Replacing hardware before updating its driver and firmware.
- Relying on the named file without further checks when parameter 1 is 1.
- Turning on Driver Verifier for every driver at once.
- Ignoring Bluetooth and other small devices because they seem harmless.

## Sources

- [Bug Check 0x133: DPC_WATCHDOG_VIOLATION (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/debugger/bug-check-0x133-dpc-watchdog-violation)
- [Stop code error or bug check troubleshooting (Microsoft Learn)](https://learn.microsoft.com/troubleshoot/windows-client/performance/stop-code-error-troubleshooting)
- [Troubleshooting Windows unexpected restarts and stop code errors (Microsoft Support)](https://support.microsoft.com/windows/experience/performance-optimization/troubleshooting-windows-unexpected-restarts-and-stop-code-errors)
- [Driver Verifier (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/devtest/driver-verifier)
