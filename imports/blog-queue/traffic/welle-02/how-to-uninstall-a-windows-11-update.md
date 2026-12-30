---
title: "How to Uninstall a Windows 11 Update (Settings and WinRE)"
summary: "Uninstall a Windows 11 update from Update history, from the recovery environment if Windows will not start, or with DISM. With risks and limits."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Open Settings, Windows Update, Update history, then Uninstall updates. Pick the update and select Uninstall."
  - "Some updates cannot be removed. Removing a security update also removes its protection."
  - "If Windows does not start, use the recovery environment: Troubleshoot, Advanced options, Uninstall Updates."
  - "For the combined cumulative update, wusa.exe /uninstall does not work. Microsoft points to DISM Remove-Package."
faq:
  - q: "How do I uninstall the last Windows 11 update?"
    a: "Open Settings, then Windows Update, then Update history. Select Uninstall updates, pick the newest entry that matches your problem and select Uninstall. Restart if Windows asks. If the Uninstall button is missing, that update cannot be removed this way."
  - q: "Can I uninstall an update if Windows 11 will not boot?"
    a: "Yes. Start the Windows Recovery Environment, select Troubleshoot, then Advanced options, then Uninstall Updates, and choose Uninstall latest quality update. Keep your BitLocker recovery key ready, because an encrypted PC can ask for it."
  - q: "Why does wusa /uninstall not work on a cumulative update?"
    a: "Microsoft's release notes explain that the package is combined with a servicing stack update, which cannot be removed from the system. Running wusa.exe with the uninstall switch on the combined package therefore fails. The notes point to the DISM Remove-Package option instead."
---
To uninstall a Windows 11 update, open **Settings**, go to **Windows Update**, select **Update history**, then **Uninstall updates**. Choose the update that caused the problem and select **Uninstall**, then restart. If Windows no longer starts, use **Troubleshoot**, **Advanced options**, **Uninstall Updates** in the recovery environment. Your files and apps stay in place.

## Before you remove anything

Removing a security update opens the holes it closed, until a newer update is installed. Remove one only if it causes a real problem, and only for a short time. On Windows 11, Microsoft suggests trying a [reinstall of the current version](https://support.microsoft.com/Windows/Deployment/Install-Upgrade/fix-issues-by-reinstalling-the-current-version-of-windows) first. It keeps your files, apps and settings. The steps are below.

Write down the KB number of the update (it is shown in Update history) and the date the problem started. Removing an update that was installed after the problem appeared will not help.

## Uninstall from Settings

1. Select **Start**, then **Settings**.
2. Select **Windows Update**.
3. Under **More options**, select **Update history**.
4. Under **Related settings**, select **Uninstall updates**.
5. Select the update and select **Uninstall**.
6. Restart the PC.

Not every update can be removed. If an entry has no uninstall option, leave it and use one of the other recovery methods.

## Uninstall from the recovery environment

Use this when Windows crashes, loops or shows a black screen after an update.

1. Start the Windows Recovery Environment. From a running PC, open **Settings**, **System**, **Recovery**, and next to **Advanced startup** select **Restart now**. On a PC that does not start, repeated failed boots lead there automatically.
2. Select **Troubleshoot**, then **Advanced options**, then **Uninstall Updates**.
3. Select **Uninstall latest quality update** for a monthly update. In general experience, the second option, for the latest feature update, removes a whole version upgrade. Do not pick it for a monthly update.
4. Follow the prompts.

An encrypted PC can ask for its key here. See [where to find your BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/) before you start.

## Remove the cumulative update with DISM

Many monthly updates ship as a combined package that contains a servicing stack update (SSU) and the cumulative update (LCU). Microsoft's release notes say that running `wusa.exe` with `/uninstall` on the combined package does not work, because the SSU cannot be removed. Use DISM for the cumulative part.

1. Open Command Prompt or Terminal as administrator.
2. List the installed packages: `DISM /Online /Get-Packages`
3. Find the cumulative update package and copy its full name. In general experience, the name starts with `Package_for_RollupFix`, and the entry with the newest install time is the latest update.
4. Remove it: `DISM /Online /Remove-Package /PackageName:<full name>`. Replace `<full name>`, including the angle brackets.
5. Restart.

Copy the name exactly. Do not remove packages you cannot identify, because that can break Windows features. The command works with package names and .cab files, not with .msu files.

## Reinstall the current version instead

Windows 11 can reinstall its current version through Windows Update and keep your files, apps and settings.

1. Back up important files, plug in the PC and connect it to the internet.
2. Open **Settings**, **System**, **Recovery**.
3. Under **Fix problems using Windows Update**, select **Reinstall now**, then **OK**.
4. Restart when the installation has finished.

You need Windows 11 version 22H2 or later with the February 2024 optional update or a newer one. The option can be missing on a PC managed by work or school.

## Find the right update

Compare the install date of each entry in Update history with the day the trouble started. If the fault began with a new driver, [roll the driver back in Device Manager](https://support.microsoft.com/help/4028443/windows-10-update-drivers) instead of removing a Windows update.

## Which method to use

| Situation | Method |
|---|---|
| Windows starts and the update is listed | Settings, Uninstall updates |
| Windows does not start | Recovery environment |
| Cumulative update, command line needed | DISM Remove-Package |
| Whole version upgrade causes trouble | Go back to the previous version |

For a full version upgrade, see [how to roll back from Windows 11 to Windows 10](https://www.m365.fm/community/u/mirko-p/blog/how-to-roll-back-from-windows-11-to-windows-10/).

## If it doesn't work

- **The update is not listed or has no button.** It may be permanent. Try System Restore, if you have a restore point from before the update.
- **The PC still has the problem.** The update may not be the cause. Repair system files with SFC and DISM, or read about [update errors 0x80073712 and 0x80070002](https://www.m365.fm/community/u/mirko-p/blog/fix-windows-update-error-0x80073712-0x80070002-dism-sfc/).
- **The problem only shows with drivers or startup apps.** Start in [Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/) to narrow it down.

## Common mistakes

- **Removing several updates at once.** You will not know which one caused the fault. Remove one, restart and test.
- **Leaving Windows Update running.** In general experience, the removed update can be offered again. Pause updates for a short time while you check the fix.
- **Never reinstalling.** Put the update back, or install the next one, as soon as a fix is available, so the PC is protected again.

## Sources

- [Microsoft Support: How to uninstall a Windows Update](https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/how-to-uninstall-a-windows-update)
- [Microsoft Support: Windows Recovery Environment](https://support.microsoft.com/en-us/windows/experience/backup-recovery/windows-recovery-environment)
- [Microsoft Support: Recovery options in Windows](https://support.microsoft.com/en-us/windows/experience/backup-recovery/recovery-options-in-windows)
- [Microsoft Support: KB5077181 release notes](https://support.microsoft.com/kb/5077181)
- [Microsoft Learn: DISM package servicing options](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/dism-operating-system-package-servicing-command-line-options?view=windows-11)
