---
title: "Start Menu Not Opening in Windows 11: How to Fix It"
summary: "Start menu not opening in Windows 11? Restart Explorer, install updates, repair system files and re-register the Start package with PowerShell."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, powershell]
keypoints:
  - "Press Ctrl+Shift+Esc, right-click Windows Explorer and select Restart to reload the shell."
  - "Install pending updates, then run DISM and sfc /scannow as administrator."
  - "The Start menu runs as the StartMenuExperienceHost package, which you can check and register with PowerShell."
  - "Register the package in a normal PowerShell window, not an elevated one, so it registers for your user."
  - "A clean boot or Safe Mode shows whether third-party software is blocking Start."
faq:
  - q: "Why is my Start menu not opening in Windows 11?"
    a: "Microsoft lists several areas to check: recent updates, a Start package that is not registered for your user, crashes of the Start process, policy or registry changes, and third-party drivers or apps."
  - q: "How do I open Task Manager if Start does not work?"
    a: "Press Ctrl+Shift+Esc. From there you can restart Windows Explorer, and with File, Run new task you can start programs without the Start menu."
  - q: "How do I re-register the Start menu in Windows 11?"
    a: "Open a normal, non-elevated PowerShell window and run Add-AppxPackage with the AppxManifest.xml of the StartMenuExperienceHost folder under C:\\Windows\\SystemApps, using the Register and DisableDevelopmentMode switches."
---
When the Start menu is not opening in Windows 11, restart Windows Explorer first: press **Ctrl+Shift+Esc**, right-click **Windows Explorer** in Task Manager and select **Restart**. If that does not help, install updates, repair system files with **DISM** and **sfc /scannow**, and then register the Start menu package again with PowerShell.

## Quick fixes

1. **Restart Windows Explorer.** In Task Manager, right-click **Windows Explorer** and select **Restart**. Let running file copies finish first. If it is missing, use **File**, **Run new task**, type `explorer.exe` and press **Enter**.
2. **Restart the PC.**
3. **Install updates.** Press **Windows+I** to open Settings, select **Windows Update**, then **Check for updates**. Microsoft's [Start menu troubleshooting article](https://learn.microsoft.com/en-us/troubleshoot/windows-client/shell-experience/troubleshoot-start-menu-errors) lists current feature and cumulative updates as the first thing to check.

Think about what changed. Did Start stop working right after an update, a registry edit or a new policy? The `winver` command shows your Windows version and build.

## Work without the Start menu

You can still use the PC while you troubleshoot. In Task Manager, **File**, **Run new task** opens programs by name. Some useful ones:

| Type this | It opens |
|---|---|
| `explorer.exe` | Windows Explorer, desktop and taskbar |
| `ms-settings:taskbar` | Taskbar settings |
| `msconfig` | System Configuration |
| `winver` | Windows version and build |

Save your open work before you restart the PC.

## Repair system files

Open Task Manager, select **File**, **Run new task**, type `cmd`, check the box to run it with administrator rights and select **OK**. Then run:

1. `DISM.exe /Online /Cleanup-image /Restorehealth`
2. `sfc /scannow`

Restart when both have finished.

## Check and register the Start menu package

In Windows 11, the Start menu runs as a process called **StartMenuExperienceHost**. These steps come from Microsoft's Learn article.

Open a **normal** PowerShell window (not as administrator) and check whether the package is registered for your user:

```powershell
Get-AppxPackage -Name Microsoft.Windows.StartMenuExperienceHost
```

To register it again:

```powershell
Add-AppxPackage -Path "C:\Windows\SystemApps\Microsoft.Windows.StartMenuExperienceHost_cw5n1h2txyewy\AppxManifest.xml" -Register -DisableDevelopmentMode
```

Use the normal window on purpose. From an elevated prompt, the package is registered to the administrator account instead of you.

If nothing is returned for any user (check with `Get-AppxPackage *StartMenu* -AllUsers` in an administrator window), Microsoft says there is no supported way to install the Start files by hand. The fix is then to roll back the update, restore a backup or reset the PC. Back up your files before a restore or reset.

## Find the cause

| Check | Where to look |
|---|---|
| Is the process running? | `Get-Process StartMenuExperienceHost -IncludeUserName` (administrator PowerShell) |
| Does it crash? | Application event log, event IDs 1000 and 1001 |
| Activation errors | Log **Microsoft-Windows-TWinUI/Operational** |
| Deployment errors | Logs starting with **Microsoft-Windows-AppXDeployment** |
| Company settings | Group Policy or MDM changes to the Start layout |

On a managed PC, send these results to your IT department. Policies that were written for older Windows versions can cause Start problems. Microsoft also describes [a Start and Explorer fault on managed PCs](https://support.microsoft.com/en-us/servicing/os/windows/docs/2025/11/kb5072911-explorer-the-start-menu-and-other-xaml-dependent-apps-might-not-start-or-close-unexpectedl) with versions 24H2 and 25H2. Its fix began to roll out with updates from June 23, 2026, and the fault is very unlikely on personal devices.

## If it doesn't work

- **Clean boot.** Run `msconfig`, hide all Microsoft services, disable the rest, disable startup apps in Task Manager and restart. Afterwards choose **Normal Startup**, enable the services again and turn your startup apps back on.
- **Safe Mode.** If Start works there, a third-party driver or app is a likely cause. See [how to start Windows 11 in Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/).
- **Reinstall the current version.** Under **Settings**, **System**, **Recovery**, select **Reinstall now**. Apps, files and settings are kept. This needs version 22H2 or later.
- **Reset this PC.** This is the last resort. Back up your files and your BitLocker recovery key first, and read our guide on [factory resetting Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-factory-reset-windows-11/).

If the whole taskbar is also frozen, work through [taskbar not working in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/taskbar-not-working-windows-11/).

## Common mistakes

- Copying a long "re-register all apps" script from a forum before checking the Start package alone.
- Deleting profile folders without a backup.

## Sources

- [Troubleshoot Start menu errors (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/windows-client/shell-experience/troubleshoot-start-menu-errors)
- [Using System File Checker in Windows](https://support.microsoft.com/en-us/windows/experience/backup-recovery/using-system-file-checker-in-windows)
- [How to perform a clean boot in Windows](https://support.microsoft.com/en-us/windows/experience/startup-boot/how-to-perform-a-clean-boot-in-windows)
- [Fix issues by reinstalling the current version of Windows](https://support.microsoft.com/en-us/windows/deployment/install-upgrade/fix-issues-by-reinstalling-the-current-version-of-windows)
