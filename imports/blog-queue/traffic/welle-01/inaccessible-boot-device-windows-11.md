---
title: "Inaccessible Boot Device (0x7B) in Windows 11: How to Fix"
summary: "Inaccessible boot device is bug check 0x7B: Windows lost access to the system partition at startup. Check BIOS storage mode, then repair from recovery."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, bitlocker]
keypoints:
  - "INACCESSIBLE_BOOT_DEVICE is bug check 0x7B. Windows lost access to the system partition during startup."
  - "Undo recent hardware and BIOS changes first, especially a changed storage controller mode such as legacy to AHCI."
  - "In the recovery environment, use diskpart to confirm the disk and volumes are visible before repairing anything. Do not use clean or format."
  - "After a failed update, DISM with RevertPendingActions can undo pending changes. Back up and keep the BitLocker key ready."
faq:
  - q: "What causes inaccessible boot device in Windows 11?"
    a: "Microsoft lists damaged or missing storage drivers, file system corruption, changes to BIOS or storage controller settings, moving the disk to another controller, faulty hardware and updates that did not finish."
  - q: "Can I fix inaccessible boot device without losing files?"
    a: "Often yes. Reverting a BIOS change, Startup Repair, reverting pending updates and file checks do not delete your documents. Back up what you can first, because a damaged drive can fail further."
  - q: "Where do I get the BitLocker recovery key?"
    a: "Look on another device before you start. Recovery tools can ask for the key when the drive is encrypted."
---
To fix inaccessible boot device in Windows 11, first undo recent changes: remove new drives or controllers and restore the previous **storage mode** in the BIOS/UEFI. If nothing changed, open the Windows Recovery Environment and run **Troubleshoot** > **Advanced options** > **Startup Repair**. Keep your BitLocker recovery key ready.

## What bug check 0x7B means

During startup, Windows lost access to the system partition. That is how Microsoft's reference explains INACCESSIBLE_BOOT_DEVICE (0x7B). The disk may be fine, but Windows cannot use it at that moment. The troubleshooting guide lists causes such as:

- Missing or damaged storage drivers or filter drivers
- File system corruption
- A changed controller mode or BIOS setting
- A disk moved to a PC with a different storage controller
- Faulty motherboard, controller or drive
- Windows updates that did not complete properly

## Fix 1: Undo hardware and BIOS changes

Remove recently added drives, cards or controllers. Open the UEFI setup and check whether the storage setting changed, for example between legacy (IDE), RAID and AHCI. Note the current value, then set it back to the one Windows was installed with. Change nothing else. On an encrypted drive, firmware changes can bring up the BitLocker recovery screen. A BIOS update or loading the BIOS defaults may also change the storage mode or boot mode. [How to open the BIOS in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-open-bios-windows-11/) explains the entry keys.

If the drive does not appear in the BIOS at all, check the connection or cable. A missing drive points to hardware.

## Fix 2: Open the recovery environment

Turn the PC on and hold the power button until it switches off, before Windows finishes loading. Do this twice. On the third start choose **Advanced options**. You can also boot from Windows installation media and choose **Repair my PC**. Run **Troubleshoot** > **Advanced options** > **Startup Repair** first. If Windows starts in **Safe Mode** (**Startup Settings**, then 4, 5 or 6), restart normally afterward. Microsoft notes that this can restore access to storage.

## Fix 3: Check that Windows can see the disk

In recovery, open **Command Prompt** and run:

1. `diskpart`
2. `list disk`
3. `list vol`
4. `exit`

These commands only display information. Do not run `clean` or `format` in diskpart, because they erase data.

The Windows disk should be listed as **Online**, with healthy system, Windows and recovery volumes. If the disk is missing, contact the PC maker. Drive letters in recovery can differ from normal, so check which letter holds the Windows folder: run `dir C:\`, then `dir D:\` and so on until you see **Windows** and **Users**. The commands below use C:. Replace it everywhere if your letter is different.

## Fix 4: Revert a failed update

Try **Troubleshoot** > **Advanced options** > **Uninstall updates** first. It is the easier way and keeps your files.

If that does not help, run `dism /Image:C:\ /Get-Packages` in Command Prompt and look for packages marked as pending. Only if there are any, run `dism /Image:C:\ /Cleanup-Image /RevertPendingActions` and restart.

## Fix 5: Check the file system and system files

If the drive may be failing, copy your files to another disk before you start. An encrypted drive must be unlocked with the BitLocker recovery key.

1. `chkdsk C: /f /r`
2. `sfc /scannow /offbootdir=C:\ /offwindir=C:\Windows`

The first command can take hours on a large or damaged disk. Microsoft does not recommend interrupting it.

## Fix 6: Boot configuration (advanced)

A wrong change here can stop Windows from starting at all, so use this only if the earlier fixes failed.

1. `bcdedit` shows the boot entries.
2. `bcdedit /export C:\bcdbackup` saves a copy. Do this before any change.
3. `bootrec /rebuildbcd` rebuilds the boot configuration. Microsoft's guide uses it when the store is damaged or cannot be opened.

The guide also covers removing third-party storage filter drivers through the registry. That can make things worse, so back up the registry and leave it to experienced staff.

## Which fix fits your case

| What happened before the error | Start with |
|---|---|
| BIOS update or settings reset | Fix 1, the storage mode |
| Disk moved to another PC or new controller | The original hardware. A fresh installation is the last resort and erases data |
| Windows update that did not finish | Fix 4 |
| Power loss or forced shutdown | Fix 5 |
| Nothing obvious | Startup Repair, then Fix 3 |

A cloned or moved disk is a special case. Windows was set up for one storage controller, and the new PC may need a driver that does not load at startup. Put the disk back in the original PC if you can, confirm that it starts, and plan the move with the new storage drivers in mind. This advice is general experience.

## If it does not work

Try **Troubleshoot** > **Advanced options** > **System Restore**, which keeps personal files. **Troubleshoot** > **Point-in-time restore** (Windows 11 24H2 or later) also rolls back personal files, so newer changes on the PC are lost. Run the PC maker's disk diagnostics. A clean installation is the last step and erases data, so copy your files off the drive first, for example by connecting it to another PC.

If the disk is encrypted, you need the [BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/) to read it elsewhere.

## Common mistakes

- Reinstalling Windows while the only problem is a changed BIOS storage mode.
- Assuming drive C in recovery is the Windows drive without checking.
- Changing registry filter values without a backup.
- Running long repairs on a failing drive before saving important files.

## Sources

- [Bug Check 0x7B: INACCESSIBLE_BOOT_DEVICE (Microsoft Learn)](https://learn.microsoft.com/windows-hardware/drivers/debugger/bug-check-0x7b--inaccessible-boot-device)
- [Stop error 7B troubleshooting (Microsoft Learn)](https://learn.microsoft.com/troubleshoot/windows-client/performance/stop-error-7b-or-inaccessible-boot-device-troubleshooting)
- [Windows recovery environment (Microsoft Support)](https://support.microsoft.com/windows/experience/backup-recovery/windows-recovery-environment)
- [Startup Repair (Microsoft Support)](https://support.microsoft.com/windows/experience/startup-boot/startup-repair)
