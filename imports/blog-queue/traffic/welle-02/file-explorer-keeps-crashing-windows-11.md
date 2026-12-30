---
title: "File Explorer Keeps Crashing in Windows 11: Fixes"
summary: "File Explorer keeps crashing or won't open in Windows 11? Update and restart, repair system files, run a clean boot and reinstall Windows safely."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Install updates and restart the PC first. These are Microsoft's first two steps for File Explorer."
  - "Restart Windows Explorer from Task Manager to get a frozen desktop and File Explorer back."
  - "Run DISM and sfc /scannow as administrator to repair system files."
  - "A clean boot helps find a third-party program that crashes File Explorer."
  - "Reinstall now keeps apps, files and settings, so try it before any reset."
faq:
  - q: "Why does File Explorer keep crashing in Windows 11?"
    a: "Typical areas to check are a missing update, damaged system files and third-party software that loads with Windows or adds itself to File Explorer. A clean boot helps you separate these causes."
  - q: "How do I restart File Explorer?"
    a: "Press Ctrl+Shift+Esc, right-click Windows Explorer in Task Manager and select Restart. If it is not listed, choose File, Run new task, type explorer.exe and press Enter."
  - q: "Will I lose files if File Explorer crashes?"
    a: "A crash closes the windows, but it does not by itself delete your files. A file copy or move that was running may be incomplete, so compare source and target before you delete anything."
---
If File Explorer keeps crashing in Windows 11, first install updates through **Start**, **Settings**, **Windows Update**, **Check for updates**, and restart the PC. If it is frozen now, restart **Windows Explorer** in Task Manager. Then repair system files with **DISM** and **sfc /scannow**, and use a clean boot to find a program that interferes.

## Update and restart

Microsoft's page [Fix File Explorer if it won't open or start](https://support.microsoft.com/en-us/windows/experience/fileexplorer/fix-file-explorer-if-it-won-t-open-or-start) begins with these two steps:

1. Select **Start**, **Settings**, **Windows Update**, then **Check for updates**. Install what is offered.
2. Restart the device, even if no update asks for it.

If Explorer is frozen right now, press **Ctrl+Shift+Esc**, right-click **Windows Explorer** and select **Restart**. In general experience, the taskbar disappears briefly and running file copies stop.

## Find the trigger

The moment of the crash can show you where to look. This table is general experience, not a Microsoft rule.

| When it crashes | Likely area |
|---|---|
| On right-click | A shell extension added by another program |
| In one folder only | A damaged or unusual file in that folder |
| With a USB or network drive | The drive, the network or its driver |
| Right after an update | The update or a driver |
| Everywhere | System files or startup software |

## Check for a crash record

To see which program or file was involved, search for **Event Viewer** and open the **Application** log under Windows Logs. Look for errors with the time of the crash that mention explorer.exe. A module name in the error can point to the program that added it. Treat that as a clue, not as proof.

Write the time and the module name down. They are useful if you contact your IT team or send a report about the crash.

## Repair system files

Open Command Prompt with **Run as administrator** and run these in order:

1. `DISM.exe /Online /Cleanup-image /Restorehealth`
2. `sfc /scannow`

Wait for each one to finish, then restart. More background is in our guide to [fixing update errors with DISM and SFC](https://www.m365.fm/community/u/mirko-p/blog/fix-windows-update-error-0x80073712-0x80070002-dism-sfc/).

## Use a clean boot

A clean boot starts Windows with a minimal set of drivers and startup programs. You can undo it completely. It helps you test for third-party software such as archive tools or cloud clients. Some functions may be missing until you switch back.

1. Sign in as administrator, search for **msconfig** and open **System Configuration**.
2. On the **Services** tab, check **Hide all Microsoft services**, select **Disable all**, then **Apply**.
3. On the **Startup** tab, select **Open Task Manager** and disable each enabled startup app. Note what you change.
4. Select **OK** and restart.

If the crashes stop, enable items again in small groups until they return. Then update or remove that program. To go back, choose **Normal Startup** on the **General** tab and enable services and startup apps again. Removing software may remove its settings, so export anything you need.

## If it doesn't work

**Check Safe Mode.** A stable File Explorer in Safe Mode points to drivers or third-party software. See [how to start Windows 11 in Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/).

**Remove a recent update** if the crashes began with it: **Windows Update**, **Update history**, **Uninstall updates**.

**Reinstall the current version.** Go to **Settings**, **System**, **Recovery** and select **Reinstall now** under **Fix problems using Windows Update**. Apps, files and settings stay. This needs Windows 11 version 22H2 or later.

**Reset your PC** is the step Microsoft names if File Explorer still will not open. It can remove apps and files, depending on your choice. Back up first and keep the BitLocker recovery key ready.

If File Explorer opens fine but cannot find files, see [Windows search not working](https://www.m365.fm/community/u/mirko-p/blog/windows-search-not-working-windows-11/). If it still misbehaves, send a report in **Feedback Hub**.

## Common mistakes

- Resetting the PC before a clean boot.
- Running only `sfc /scannow` and skipping DISM when errors remain.
- Deleting a folder that crashes Explorer without copying important files. Try another app or the command line to reach them.

## Sources

- [Fix File Explorer if it won't open or start](https://support.microsoft.com/en-us/windows/experience/fileexplorer/fix-file-explorer-if-it-won-t-open-or-start)
- [How to perform a clean boot in Windows](https://support.microsoft.com/en-us/windows/experience/startup-boot/how-to-perform-a-clean-boot-in-windows)
- [Using System File Checker in Windows](https://support.microsoft.com/en-us/windows/experience/backup-recovery/using-system-file-checker-in-windows)
- [Fix issues by reinstalling the current version of Windows](https://support.microsoft.com/en-us/windows/deployment/install-upgrade/fix-issues-by-reinstalling-the-current-version-of-windows)
- [Troubleshooting blank screens in Windows](https://support.microsoft.com/en-us/windows/hardware/display-graphics/troubleshooting-blank-screens-in-windows)
