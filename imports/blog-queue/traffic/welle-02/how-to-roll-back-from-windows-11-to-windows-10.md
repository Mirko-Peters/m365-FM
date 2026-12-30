---
title: "How to Roll Back From Windows 11 to Windows 10"
summary: "Go back from Windows 11 to Windows 10 within the 10-day window, what you keep and lose, what to check first, and your options after the deadline."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, bitlocker]
keypoints:
  - "Open Settings, System, Recovery and select Go back. In most cases you have 10 days after the upgrade."
  - "Personal files are kept. Apps and drivers installed after the upgrade, and settings changes, are removed."
  - "Do not delete the Windows.old or $windows.~bt folders, or the option stops working."
  - "Windows 10 support ended on October 14, 2025, so plan security updates before you go back."
faq:
  - q: "How long do I have to go back to Windows 10?"
    a: "Microsoft says that in most cases you have 10 days after the upgrade. After that, Windows removes the files of the previous version to free space, and the Go back option is no longer available."
  - q: "Will I lose my files if I roll back?"
    a: "Microsoft says personal files are kept. Apps and drivers installed after the upgrade are removed, and so are changes you made to settings. Back up important files anyway, because any change to the operating system carries some risk."
  - q: "Can I go back after 10 days?"
    a: "Not with the Go back button. What remains is a clean installation of Windows 10 from installation media. Microsoft says this removes everything on the device, so back up your files first and check that you have your licenses and app installers."
  - q: "Is Windows 10 still safe to use?"
    a: "Support ended on October 14, 2025. Only devices enrolled in Extended Security Updates still get security fixes. The consumer program ends on October 12, 2027 and requires Windows 10 version 22H2. Without it, new security holes stay open."
---
You can roll back from Windows 11 to Windows 10 in **Settings**. Select **System**, then **Recovery**, then **Go back**, and follow the prompts. In most cases you have **10 days** after the upgrade. Your personal files are kept, but apps and drivers installed after the upgrade are removed.

This works only if you upgraded an existing Windows 10 PC. A PC that shipped with Windows 11, or one with a clean installation, has no previous version to return to (in general experience).

## Check these points first

Microsoft names a few conditions for going back:

- Keep the `windows.old` and `$windows.~bt` folders. Deleting them removes the way back.
- Remove user accounts that you added after the upgrade. Copy their files to another drive first, because deleting an account can delete its files.
- If you upgraded from a USB drive, have that drive ready.

Also back up your files to an external drive or cloud storage. If the drive is encrypted, save the [BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/) somewhere outside the PC. Save your work, close all apps and plug in a laptop.

## Go back to Windows 10

1. Select **Start**, then **Settings**.
2. Select **System**, then **Recovery**.
3. Select **Go back**. If the button is not available, the window has passed or the old files are gone.
4. Answer the questions and follow the instructions.
5. Wait until the PC has restarted and signed you in. Do not switch it off.

## What you keep and what you lose

| Item | After going back |
|---|---|
| Personal files | Kept |
| Apps installed after the upgrade | Removed |
| Drivers installed after the upgrade | Removed |
| Settings changed after the upgrade | Removed |
| Apps added, removed or updated after the upgrade | May need repair or reinstall |

Make a list of apps you installed on Windows 11 so you can reinstall them.

## Why the deadline exists

Windows deletes the previous version automatically 10 days after an upgrade to free disk space. You can also delete it yourself through **Settings**, **System**, **Storage**, **Temporary files** and **Previous version of Windows**. If you may want to go back, do not select that item. Microsoft warns that this deletion cannot be undone.

## After the 10 days

The Go back button will not return. What remains is a clean installation of Windows 10 from installation media. According to Microsoft, this **removes everything on the device**: files, apps and settings. Back up everything, note your licenses, and test that the backup opens.

Before you do that, check whether your real problem can be fixed on Windows 11. A single bad update can be removed, see [how to uninstall a Windows 11 update](https://www.m365.fm/community/u/mirko-p/blog/how-to-uninstall-a-windows-11-update/). A reset is another option, explained in [how to factory reset Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-factory-reset-windows-11/).

## Think about Windows 10 support

Windows 10 support ended on **October 14, 2025**. Microsoft no longer provides regular security updates, feature updates or technical help for it. The consumer Extended Security Updates (ESU) program delivers security updates until **October 12, 2027**, but only to enrolled devices.

Check the main conditions before you go back:

- The PC must run Windows 10 version 22H2 with the latest update installed.
- You need a Microsoft account with administrator rights on the PC. A child account does not work.
- There are three ways to enroll: sync your PC settings at no extra cost, redeem 1,000 Microsoft Rewards points, or make a one-time payment of 30 US dollars plus tax.

## Before you go back

- Check on the maker's website that your printer, scanner and other hardware have Windows 10 drivers.
- Export browser bookmarks and app settings that are not synced.

## If it doesn't work

- **Go back is grayed out.** More than 10 days have passed, or the old Windows folders were deleted.
- **Windows asks you to remove accounts.** Delete the accounts created after the upgrade, but save their files first.
- **Windows 11 does not start at all.** Use the recovery environment to remove the latest update first, or restore from a backup.

## Common mistakes

- **Running Disk Cleanup right after upgrading.** It can remove the files needed for the rollback if you select the previous Windows version.
- **Waiting too long.** Test your important apps and hardware in the first days after the upgrade.
- **Skipping the backup** because files are "kept". A backup protects you if something goes wrong.

## Sources

- [Microsoft Support: Go back to the previous version of Windows](https://support.microsoft.com/en-us/windows/deployment/install-upgrade/go-back-to-the-previous-version-of-windows)
- [Microsoft Support: Delete your previous version of Windows](https://support.microsoft.com/en-us/windows/deployment/install-upgrade/delete-your-previous-version-of-windows)
- [Microsoft: Windows 10 Consumer Extended Security Updates](https://www.microsoft.com/en-GB/windows/extended-security-updates)
- [Microsoft Support: Recovery options in Windows](https://support.microsoft.com/help/12415/)
- [Microsoft Support: Windows 10 support has ended](https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/windows-10-support-has-ended-on-october-14-2025)
