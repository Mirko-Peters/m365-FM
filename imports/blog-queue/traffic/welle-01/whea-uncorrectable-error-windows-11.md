---
title: "WHEA_UNCORRECTABLE_ERROR (0x124) in Windows 11: Fix"
summary: "WHEA_UNCORRECTABLE_ERROR is bug check 0x124, a fatal hardware error. Turn off overclocking, check cooling, test memory and get hardware diagnosed."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "WHEA_UNCORRECTABLE_ERROR is bug check 0x124. It reports a fatal hardware error from the Windows Hardware Error Architecture."
  - "Possible causes are heat, defective hardware or memory, and a failing processor. A driver is possible but less likely."
  - "Disable overclocking, check that fans and cooling work, then run memory and hardware diagnostics."
  - "Parameter 1 names the error source, such as a machine check (0x0) or a PCI Express error (0x4)."
faq:
  - q: "Is WHEA_UNCORRECTABLE_ERROR a hardware problem?"
    a: "Usually yes. Microsoft ties this bug check to physical hardware failure, including heat, defective parts, memory or the processor. A driver can cause it, but that is less likely."
  - q: "Can Windows reinstallation fix bug check 0x124?"
    a: "Do not expect it to, because the code reports a hardware error. Try the hardware checks first. Reinstalling removes your apps and can leave the real fault in place."
  - q: "Can overclocking cause 0x124?"
    a: "Microsoft's reference says to disable overclocking if it is enabled. Return the processor, memory and graphics card to default settings and see whether the crashes stop."
---
Treat WHEA_UNCORRECTABLE_ERROR in Windows 11 as a hardware warning. **Turn off all overclocking** in the BIOS and tuning apps, check that fans and air vents work, then run **Windows Memory Diagnostic** and your PC maker's hardware tests. Back up your files now, before the next crash.

## What bug check 0x124 means

WHEA stands for Windows Hardware Error Architecture, the part of Windows that receives error reports from hardware. Microsoft says bug check 0x124 means that a fatal hardware error occurred. It lists heat, defective hardware, defective memory and a processor that is failing or has failed. A driver causing the hardware to fail is possible, but less likely.

The first parameter names the source of the error:

| Parameter 1 | Error source |
|---|---|
| 0x0 | Machine check exception, reported by the processor |
| 0x3 | Non-maskable interrupt |
| 0x4 | Uncorrectable PCI Express error |
| 0x5 | Generic hardware error |
| 0x7 | Boot error |

A PCI Express source points to a device on that bus, such as a graphics card, NVMe drive or add-in card. A machine check does not automatically mean the processor is faulty.

## Fix it in order

1. **Back up your files.** A hardware fault can get worse.
2. **Remove overclocking.** Reset only the processor, memory and graphics tuning in the BIOS, and close or uninstall tuning tools. Memory performance profiles (often called XMP or EXPO) also run the RAM faster than standard, so turn them off for the test. This advice on memory profiles is general experience.
3. **Check cooling.** Make sure fans spin, vents are not blocked and the PC sits on a hard surface. If the crash comes under heavy load, heat is a likely cause.
4. **Test memory.** Search Start for **Windows Memory Diagnostic**. Press **F1**, set **Test Mix** to **Extended**, then press **F10** for a longer test. Check the **System** log for **MemoryDiagnostics-Results**.
5. **Run the maker's diagnostics** for processor, drive and system board.
6. **Remove new hardware** and unnecessary cards and USB devices.
7. **Update firmware.** Install BIOS, chipset and device firmware from the PC or component maker.

Opening a desktop PC to reseat cards and memory can help, but only with power disconnected and if your warranty allows it. This is general experience.

Before you change anything in the BIOS, save the [BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/) and take photos of the current settings. Avoid **Load defaults** if you can. It may also change the storage mode or boot mode, and then Windows may not start. During a firmware update, do not cut the power.

## Read the error record

Open Event Viewer and check the **System** log around the crash time. IT staff can analyze the dump with the Windows debugger: run `!analyze -v`, then `!errrec` with the address given in parameter 2. The record shows what the hardware reported. `!whea` and `!errpkt` give further detail.

## Use the timing as a clue

| When it crashes | What to check |
|---|---|
| Under heavy load, such as games or video export | Temperature, cooling, power supply and overclocking |
| At idle or after sleep | BIOS and chipset firmware |
| After installing a card or drive | That part and its slot or connection |
| At any time, more and more often | Memory, processor and system board diagnostics |

This table reflects general troubleshooting experience and does not replace a diagnosis. A monitoring tool from your PC maker can show temperatures and fan speed. If the PC shuts down or crashes only when hot, stop heavy work until the cooling is fixed.

## What to do on a laptop

You can do less inside a laptop than in a desktop. Use it on a flat, hard surface, keep the vents free and test with the original power adapter. Disconnect the dock and external devices. Then run the maker's built-in diagnostics and check its support site for firmware updates for your exact model. If a test fails, keep the error code for the support call.

## If it does not work

Contact the manufacturer, especially if the PC is under warranty. Give them the stop code, parameter values, dates of the crashes and what you tried. If you manage many PCs of the same model, compare their firmware versions and crash times.

You can [open the BIOS from Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-open-bios-windows-11/) to check these settings.

## Common mistakes

- Keeping an overclock because it worked for years. Parts and cooling get worse with age.
- Waiting to back up until the PC no longer starts.

## Sources

- [Bug Check 0x124: WHEA_UNCORRECTABLE_ERROR (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/debugger/bug-check-0x124---whea-uncorrectable-error)
- [Stop code error or bug check troubleshooting (Microsoft Learn)](https://learn.microsoft.com/troubleshoot/windows-client/performance/stop-code-error-troubleshooting)
- [Bug Check 0x154, with Memory Diagnostics steps (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/debugger/bug-check-0x154--unexpected-store-exception)
- [Bug Check 0x50, with the memory test log entry (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/debugger/bug-check-0x50--page-fault-in-nonpaged-area)
