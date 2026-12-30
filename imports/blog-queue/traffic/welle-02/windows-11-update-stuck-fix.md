---
title: "Windows 11 Update Stuck: How to Fix It"
summary: "Windows 11 update stuck at 0%, downloading or installing? Run the troubleshooter, clear the update cache, repair system files and reinstall safely."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Restart, check the internet connection and free disk space first."
  - "Run the Windows Update troubleshooter under System, Troubleshoot, Other troubleshooters."
  - "Stop the Windows Update service and empty SoftwareDistribution to clear the download cache."
  - "For a version upgrade, Microsoft lists at least 20 GB of free space on a 64-bit system."
  - "DISM, sfc /scannow and Reinstall now are the next steps if the cache reset fails."
faq:
  - q: "How do I fix a Windows 11 update stuck at 0% or 100%?"
    a: "Restart the PC, check the internet connection and free disk space. If it stays stuck, run the Windows Update troubleshooter and then clear the SoftwareDistribution folder."
  - q: "Can I delete the SoftwareDistribution folder contents?"
    a: "Yes, after you stop the Windows Update service. Windows downloads the files again. Delete the contents, then start the service."
  - q: "Can I turn off my PC while an update is stuck?"
    a: "Wait first, because installation can be slow. Forcing power off during installation can damage Windows. If nothing changes for a long time, unplug accessories, then restart and run the fixes."
---
If a Windows 11 update is stuck in Settings, restart the PC, check your connection and free disk space, then run the troubleshooter under **Settings**, **System**, **Troubleshoot**, **Other troubleshooters**, **Windows Update**, **Run**. If it still hangs, clear the update cache. If a full-screen update message shows, wait first.

## Check the basics

The first step depends on where the update stops. The 51 to 99% row and the error codes follow Microsoft's [update troubleshooting article](https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/troubleshoot-problems-updating-windows). The first row is general experience.

| Stuck at | First step |
|---|---|
| 0% or 100% | Restart, check connection, free disk space |
| 51 to 99% | Check for updates again, run the troubleshooter |
| An error code | Search for that code in Microsoft's article |

Then:

1. Plug in the PC and keep it online.
2. Disconnect external drives, docks and other devices you do not need.
3. Free space. Microsoft lists at least 20 GB for an upgrade of a 64-bit system, and Windows 11 is always 64-bit. Remove temporary files or move large files to another drive.
4. Check that date and time are set automatically under **Time & language**, **Date & time**.
5. Select **Check for updates** again.

## Run the troubleshooter

Microsoft's article suggests the Windows Update troubleshooter first. On Windows 11 it can also run in the **Get Help** app. From Settings, the path is **System**, **Troubleshoot**, **Other troubleshooters**, then **Run** next to **Windows Update**. Follow the prompts, restart and check for updates again.

The next steps need an account with administrator rights. If you added new hardware recently, get the latest driver from the maker's website.

## Is it really stuck?

A percentage that does not move for a few minutes is not always a fault. Downloads depend on your internet speed and the size of the update, according to Microsoft's [Windows Update FAQ](https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/windows-update-faq). Staying plugged in and connected helps.

Look for disk or network activity in Task Manager. If there is none for a long time and the value stays the same after a restart, move on to the fixes below. You can also pause updates under **Windows Update** while you prepare, but only for a limited time.

## Clear the update cache

Do this only when no update is being installed. Save your work and back up important files first.

1. Press **Windows+R**, type `services.msc` and press **Enter**.
2. Right-click **Windows Update** and select **Stop**.
3. Open `C:\Windows\SoftwareDistribution` and delete everything inside it. Do not delete other Windows folders.
4. Back in Services, right-click **Windows Update** and select **Start**.
5. Check for updates.

## Rename the folders instead

If files cannot be deleted, open Command Prompt as administrator and run these one by one:

```
net stop bits
net stop wuauserv
ren %systemroot%\softwaredistribution softwaredistribution.bak
ren %systemroot%\system32\catroot2 catroot2.bak
net start bits
net start wuauserv
```

Restart the PC and try again. If the `catroot2` line reports that access is denied, run `net stop cryptsvc`, repeat that line, then run `net start cryptsvc` (general experience). If a `.bak` folder already exists from an earlier try, use another name.

## Repair system files and disk

Run these in an administrator Command Prompt:

1. `DISM.exe /Online /Cleanup-image /Restorehealth`
2. `sfc /scannow`

For error codes such as 0x80073712, see [fix update errors with DISM and SFC](https://www.m365.fm/community/u/mirko-p/blog/fix-windows-update-error-0x80073712-0x80070002-dism-sfc/). If you suspect disk errors, back up your files, then run `chkdsk /f C:` and restart.

## If it doesn't work

**Clean boot.** Disable non-Microsoft services and startup apps with **msconfig**, restart and update. Afterwards choose **Normal Startup** and turn services and startup apps back on. Third-party security software can also block updates. Microsoft suggests removing it temporarily and reinstalling it after the update, so make sure you can reinstall it and have your product key.

**Reinstall the current version.** **Settings**, **System**, **Recovery**, then **Reinstall now**. Apps, files and settings are kept. It needs version 22H2 or later and may be missing on managed PCs.

**Undo a bad update.** **Windows Update**, **Update history**, **Uninstall updates**. If Windows does not start, use **Uninstall Updates** in the recovery environment. See [stuck on restarting or black screen](https://www.m365.fm/community/u/mirko-p/blog/windows-11-stuck-on-restarting-or-black-screen/).

**Clean install** is the last step. It erases data, so back up files and your BitLocker recovery key first. Use [official installation media](https://www.m365.fm/community/u/mirko-p/blog/windows-11-bootable-usb/).

On a work PC, updates are often controlled by IT. Report the problem instead of changing services yourself.

## Common mistakes

- Switching the PC off during installation.
- Trying a clean install before the cache reset and repair.
- Leaving security software removed after the update.

## Sources

- [Troubleshoot problems updating Windows](https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/troubleshoot-problems-updating-windows)
- [Windows Update: FAQ](https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/windows-update-faq)
- [Fix issues by reinstalling the current version of Windows](https://support.microsoft.com/en-us/windows/deployment/install-upgrade/fix-issues-by-reinstalling-the-current-version-of-windows)
- [How to uninstall a Windows Update](https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/how-to-uninstall-a-windows-update)
