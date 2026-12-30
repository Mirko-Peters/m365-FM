---
title: "Taskbar Not Working in Windows 11: How to Fix It"
summary: "Windows 11 taskbar frozen, missing or not responding? Restart Windows Explorer, check taskbar settings, install updates and repair system files."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Restart Windows Explorer first: press Ctrl+Shift+Esc, right-click Windows Explorer and select Restart."
  - "A taskbar that only disappears may be set to hide. Right-click it, select Taskbar settings and check Automatically hide the taskbar."
  - "Run DISM and then sfc /scannow in an administrator Command Prompt to repair damaged system files."
  - "A clean boot shows whether a third-party service or startup app is behind the problem."
  - "Reinstall now under System, Recovery repairs Windows and keeps your apps, files and settings."
faq:
  - q: "How do I restart the taskbar in Windows 11?"
    a: "Press Ctrl+Shift+Esc to open Task Manager. Find Windows Explorer, right-click it and select Restart. If it is not listed, use File, Run new task, type explorer.exe and press Enter."
  - q: "Why did my taskbar disappear?"
    a: "It may be set to hide automatically. Right-click the taskbar area, choose Taskbar settings, expand Taskbar behaviors and turn off Automatically hide the taskbar. If the taskbar is gone completely, restart Windows Explorer from Task Manager."
  - q: "Can I move the Windows 11 taskbar to the top or side?"
    a: "The setting may be available on newer builds. Go to Settings, Personalization, Taskbar, Taskbar behaviors and look for Taskbar position. It has been rolling out gradually since September 2026. If you do not see it, install updates and wait. Without this setting, the taskbar stays at the bottom."
---
If the taskbar is not working in Windows 11, press **Ctrl+Shift+Esc** to open Task Manager, find **Windows Explorer**, right-click it and select **Restart**. Your other apps stay open. If the problem comes back, check the taskbar settings, install updates and repair system files, in that order.

## Restart Windows Explorer

The taskbar belongs to the Windows Explorer process, so restarting it is the quickest fix. Microsoft gives these steps on its page about [blank screens](https://support.microsoft.com/en-us/windows/hardware/display-graphics/troubleshooting-blank-screens-in-windows):

1. Press **Ctrl+Shift+Esc**.
2. Find **Windows Explorer** in the list.
3. Right-click it and select **Restart**.

If Windows Explorer is not listed, select **File**, then **Run new task**, type `explorer.exe` and press **Enter**.

In general experience, open File Explorer windows close and a running file copy stops, so let copies finish first.

Also restart the whole PC once if you have not done so for a while.

## Check the taskbar settings

Right-click the taskbar and select **Taskbar settings**. If right-click does nothing, press **Windows+R**, type `ms-settings:taskbar` and press **Enter**.

| What you see | What to check |
|---|---|
| Taskbar slides away | **Automatically hide the taskbar** under **Taskbar behaviors** |
| Search box or Task view is gone | **Taskbar items**. With a taskbar on the left or right side, the search box is not supported |
| Icons moved to the middle or left | **Taskbar alignment** |
| Taskbar is on another side of the screen | **Taskbar position** (may be available on newer builds) |
| No taskbar on the second screen | **Show my taskbar on all displays** |
| A background app icon is missing | **Other system tray icons** |

The labels come from Microsoft's [taskbar page](https://support.microsoft.com/en-us/windows/experience/personalization/customize-the-taskbar-in-windows). That page still describes a fixed taskbar, but **Taskbar position** may be available on newer builds. Microsoft's [September 2026 release notes](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/09/kb5124006-windows-11-26h1-update) list it as a gradual rollout, so two PCs with the same update can differ. If Windows does not find your second monitor, see [second monitor not detected](https://www.m365.fm/community/u/mirko-p/blog/second-monitor-not-detected-windows-11/).

## Narrow down the problem

These short tests come from general experience.

- **Does the Start button work but not the app icons?** Unpin one app, pin it again and try it.
- **Does only one app misbehave on the taskbar?** Close it, update it and restart it.
- **Does a second user account have the same problem?** If not, the cause is likely in your profile or its startup apps.
- **Did it start after installing a tool that changes the taskbar or Start?** Uninstall or update that tool first, and export its settings if you want to keep them.

The answers tell you whether to repair Windows or only one program.

## Install updates

Open **Start**, **Settings**, **Windows Update** and select **Check for updates**. Restart when asked. If the taskbar broke right after an update, you can remove it: go to **Windows Update**, **Update history**, **Uninstall updates**, pick the update and select **Uninstall**. Not every update can be removed. Removing one also removes its fixes, so install the replacement when it arrives.

## Repair system files

Damaged system files can break parts of the Windows interface. Search for Command Prompt, right-click it and select **Run as administrator**. Run these two commands, one after the other:

1. `DISM.exe /Online /Cleanup-image /Restorehealth`
2. `sfc /scannow`

Wait until the first one reports success before you start the second. Restart afterwards. If DISM itself fails with an error, see [how to fix update errors with DISM and SFC](https://www.m365.fm/community/u/mirko-p/blog/fix-windows-update-error-0x80073712-0x80070002-dism-sfc/).

## If it doesn't work

**Start with a clean boot.** It shows whether third-party software is interfering. Open **msconfig**, go to the **Services** tab, check **Hide all Microsoft services** and select **Disable all**. On the **Startup** tab, open Task Manager and disable the startup apps, then restart. If the taskbar now works, turn items back on in small groups until it fails again. When you finish, set **Normal Startup** on the **General** tab, enable all services again and turn your startup apps back on.

**Test in Safe Mode.** Our guide on [how to start Windows 11 in Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/) shows the ways in.

**Reinstall Windows without losing data.** Go to **Settings**, **System**, **Recovery** and select **Reinstall now** under **Fix problems using Windows Update**. Microsoft says this keeps your apps, files and settings. It needs Windows 11 version 22H2 or later, and the button may be missing on a work or school PC. Keep the PC plugged in and online.

**Reset only as the last step.** **Reset this PC** can remove apps or even all files. Back up first, and save your BitLocker recovery key if the drive is encrypted.

## Common mistakes

- Resetting the PC before trying the Explorer restart and the settings check.
- Leaving the PC in clean boot after testing.
- Forcing the taskbar to another side with registry tweaks or unknown tools. Use **Taskbar position** if your build has it.

## Sources

- [Troubleshooting blank screens in Windows](https://support.microsoft.com/en-us/windows/hardware/display-graphics/troubleshooting-blank-screens-in-windows)
- [Customize the Taskbar in Windows](https://support.microsoft.com/en-us/windows/experience/personalization/customize-the-taskbar-in-windows)
- [September 22, 2026 update for Windows 11, KB5124006 (release notes)](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/09/kb5124006-windows-11-26h1-update)
- [Using System File Checker in Windows](https://support.microsoft.com/en-us/windows/experience/backup-recovery/using-system-file-checker-in-windows)
- [How to perform a clean boot in Windows](https://support.microsoft.com/en-us/windows/experience/startup-boot/how-to-perform-a-clean-boot-in-windows)
- [Fix issues by reinstalling the current version of Windows](https://support.microsoft.com/en-us/windows/deployment/install-upgrade/fix-issues-by-reinstalling-the-current-version-of-windows)
