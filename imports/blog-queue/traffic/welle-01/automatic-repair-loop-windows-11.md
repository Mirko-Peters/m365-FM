---
title: "Automatic Repair Loop in Windows 11: How to Get Out"
summary: "Stuck in an automatic repair loop on Windows 11? Unplug devices, run Startup Repair and Safe Mode, undo updates, then repair the disk and boot files."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, bitlocker]
keypoints:
  - "Unplug external devices, then open the recovery environment and try Startup Repair from Troubleshoot, Advanced options."
  - "Next try Safe Mode, Uninstall updates, System Restore or point-in-time restore before any reset."
  - "Copy your files first, then use Command Prompt for chkdsk, an offline SFC scan and DISM to revert pending update actions."
  - "Recovery tools can ask for the BitLocker recovery key. Reset, cloud rebuild and reinstall delete data or apps."
faq:
  - q: "Why is Windows 11 stuck in an automatic repair loop?"
    a: "Windows opens recovery after several failed starts. If the cause of the failure remains, such as a bad update, driver, damaged file or disk fault, you return to the same screen."
  - q: "Can I fix the loop without losing files?"
    a: "Often. Startup Repair, Safe Mode, uninstalling updates and file checks keep your documents. Reset this PC can keep personal files but removes apps and settings."
  - q: "How do I open recovery if the PC does not show it?"
    a: "Turn the PC on and hold the power button before Windows finishes loading, twice. On the third start choose Advanced options. You can also boot from Windows installation media and choose Repair my PC."
---
To get out of an automatic repair loop in Windows 11, unplug all external devices, open the recovery screen and choose **Advanced options** > **Troubleshoot** > **Advanced options** > **Startup Repair**. If that fails, try **Startup Settings** for **Safe Mode**, then **Uninstall updates** or **System Restore**. Keep your BitLocker recovery key ready.

## Why the loop happens

After Windows fails to start several times, it opens the Windows Recovery Environment (WinRE). If nothing changes, the next start fails too, and you see the same screen again. Common causes are a bad update or driver, damaged system files or boot data, and hardware faults.

## Before you start

- Find the [BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/) on another device. Some recovery tools need it.
- Unplug USB drives, docks, printers and other extras.
- If you added internal hardware recently, remove it. Switch off and unplug the PC first.

To force recovery, turn the PC on and hold the power button until it switches off, before Windows finishes loading. Do this twice, then choose **Advanced options** on the third start. A USB installation drive also works: boot from it and select **Repair my PC**. See [how to create a Windows 11 bootable USB](https://www.m365.fm/community/u/mirko-p/blog/windows-11-bootable-usb/).

## Fixes from safe to drastic

| Order | Tool | Effect on your data |
|---|---|---|
| 1 | Startup Repair, then Quick machine recovery if offered | Repairs startup |
| 2 | Safe Mode | No changes by itself |
| 3 | Uninstall updates | Keeps files and apps |
| 4 | System Restore | Keeps personal files, may remove newer apps and drivers |
| 5 | Point-in-time restore | Rolls back everything, newer files on the PC are lost |
| 6 | Command Prompt repairs | Changes system or disk data |
| 7 | Reset, rebuild, reinstall | Removes apps or everything |

**Startup Repair.** Go to **Troubleshoot** > **Advanced options** > **Startup Repair**. It looks for damaged system files, boot configuration data, the master boot record, incompatible drivers and registry errors. If your PC offers **Quick machine recovery**, described below, try it next.

**Safe Mode.** Choose **Startup Settings** > **Restart**, then press 4 or F4. If Windows starts, uninstall the last driver or app.

**Uninstall updates.** Find it under **Advanced options**.

**Restore.** **System Restore**, under **Advanced options**, rolls back system files and settings but keeps personal files. **Troubleshoot** > **Point-in-time restore** (Windows 11 24H2 or later) returns the whole PC to a state from the last three days. Files you changed after that point are lost, unless they are in OneDrive or another cloud service.

**Quick machine recovery.** On a network connection, choose **Troubleshoot** > **Advanced options** > **Quick machine recovery**. It looks for Microsoft fixes for widespread startup problems.

## Command Prompt repairs

These commands change the disk or the boot files. Copy your files first, as shown further down. In recovery, drive letters can differ. Run `dir C:\`, then `dir D:\` and so on until you see the **Windows** and **Users** folders. If the letter is not C, replace `C:` in every command.

1. `chkdsk C: /f /r` checks and repairs the disk. It can take hours, and Microsoft does not recommend interrupting it.
2. `sfc /scannow /offbootdir=C:\ /offwindir=C:\Windows` checks system files.
3. `dism /Image:C:\ /Get-Packages` lists updates. If some are marked as pending, `dism /Image:C:\ /Cleanup-Image /RevertPendingActions` undoes them.
4. `bcdedit /export C:\bcdbackup` saves a copy of the boot configuration. Always do this before step 5.
5. `bootrec /rebuildbcd` rebuilds a damaged boot configuration. Use it only if the other steps failed.

Microsoft's startup guide also lists `bcdedit /set {default} recoveryenabled no` for a PC stuck on the recovery options screen. It turns off automatic recovery so you can see the real error. It does not repair anything. Have a Windows installation USB ready first, because failed starts may no longer open recovery while this setting is off. When Windows works again, run `bcdedit /set {default} recoveryenabled yes` from the same place, or from an administrator Command Prompt in Windows. Microsoft's guide does not describe this last step. It is general experience.

## When Startup Repair says it could not repair your PC

That message means the tool did not find or fix the cause. The PC may still be repairable. Continue with the next tool in the table. In Command Prompt, run `notepad C:\Windows\System32\LogFiles\Srt\Srttrail.txt`, with the drive letter you found above, and read the lines near the end. They can name a damaged file or a failed check.

If the loop began after an update, start with **Uninstall updates**. If it began after a driver or a new device, remove the device and use Safe Mode. If it began after a power cut, check the disk and system files. If the PC also shows a stop code, search for that code, because it narrows the cause.

## Copy your files before a reset

You can often reach your files even when Windows does not start. In Command Prompt, run `notepad`, choose **File** > **Open**, set the file type to **All files**, and browse to your folders. Copy them to a USB drive from that window. This is a widely used workaround and general experience, not an official backup method. Copy a few folders at a time and check that they arrived. An encrypted drive must be unlocked with the BitLocker key first.

## If it does not work

Copy your files first if you can. Then use **Troubleshoot** > **Reset this PC** and choose to keep files. Apps and settings are removed. **Troubleshoot** > **Cloud rebuild** removes personal files, apps and settings. A clean installation from media removes everything. If the disk is missing in `diskpart`, or diagnostics report faults, repair the hardware first.

## Common mistakes

- Resetting the PC before trying **Uninstall updates**.
- Choosing "remove everything" without a backup.
- Running boot commands on the wrong drive letter.
- Interrupting chkdsk before it finishes.

## Sources

- [Windows recovery environment (Microsoft Support)](https://support.microsoft.com/windows/experience/backup-recovery/windows-recovery-environment)
- [Recovery options in Windows (Microsoft Support)](https://support.microsoft.com/windows/experience/backup-recovery/recovery-options-in-windows)
- [Startup Repair (Microsoft Support)](https://support.microsoft.com/windows/experience/startup-boot/startup-repair)
- [Advanced troubleshooting for Windows startup issues (Microsoft Learn)](https://learn.microsoft.com/troubleshoot/windows-client/performance/windows-boot-issues-troubleshooting)
- [Quick machine recovery in Windows (Microsoft Support)](https://support.microsoft.com/windows/experience/backup-recovery/quick-machine-recovery-in-windows)
