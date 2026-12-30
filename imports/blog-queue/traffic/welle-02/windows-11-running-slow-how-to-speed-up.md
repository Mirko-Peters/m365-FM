---
title: "Windows 11 Running Slow? How to Speed It Up"
summary: "Windows 11 running slow? Speed it up with updates, fewer startup apps, free disk space, power mode and resource checks in Task Manager."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "First check in Task Manager whether CPU, memory or disk is at its limit."
  - "Restart the PC, install updates and disable startup apps you do not need."
  - "Free space with Storage Sense or by removing temporary files under System, Storage."
  - "Power mode Best performance can help, but drains a laptop battery faster."
  - "Older hardware may gain little from software changes."
faq:
  - q: "How do I speed up a slow Windows 11 PC?"
    a: "Restart it, install Windows and optional driver updates, scan for malware, free disk space, uninstall unused apps and turn off startup apps. Then check Task Manager for processes that use many resources."
  - q: "Which startup apps can I disable?"
    a: "Disable apps you do not need right after sign-in, such as chat tools or launchers you rarely use. Keep security software and drivers for your hardware. Disabling a startup app does not uninstall it."
  - q: "Do visual effects slow down Windows 11?"
    a: "They can on weaker hardware. Search for Adjust the appearance and performance of Windows and select Adjust for best performance on the Visual Effects tab."
---
To speed up a slow Windows 11 PC, press **Ctrl+Shift+Esc** and check whether CPU, memory or disk is at its limit. Then restart, install updates, and turn off startup apps: open **Startup apps**, right-click an app and select **Disable**. Free disk space if the system drive is nearly full.

## Find the bottleneck

Open Task Manager and look at the **Processes** and **Performance** tabs while the PC is slow. Look for the resource that stays near its limit:

- Processor busy: [fix high CPU usage](https://www.m365.fm/community/u/mirko-p/blog/windows-11-high-cpu-usage-fix/).
- Memory full: close heavy apps and check browser tabs.
- Disk at full activity: check indexing, updates and drive health.
- Nothing near its limit: go through startup apps, power mode and visual effects below.

## When did it get slow?

The timing often points to the cause. These are patterns from general experience, so treat them as a starting point.

- **Right after sign-in:** too many startup apps, or sync and update tasks that start together. Wait a few minutes and check the list again.
- **After an update:** background work may still be running. If it stays slow for days, check for newer updates and drivers.
- **Only in one program:** update or repair that program before you change Windows settings.
- **Only on battery:** check the **Power mode** setting described below.
- **Slowly, over months:** look at free space, installed software and browser extensions.

Change one thing at a time and restart in between. Then you know which step helped, and you can undo a change that did not.

## Quick steps

1. **Restart.** Close apps and browser tabs you no longer need, then choose **Start**, **Power**, **Restart**.
2. **Update.** Go to **Settings**, **Windows Update**, **Check for updates**. Under **Advanced options**, **Optional updates**, check the list and install the updates you need.
3. **Scan for malware.** Open **Settings**, **Privacy & security**, **Windows Security**, **Virus & threat protection** and select **Quick scan**.

These steps follow Microsoft's [tips to improve PC performance](https://support.microsoft.com/en-us/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows).

## Cut what runs in the background

Startup apps are also listed under **Settings**, **Apps**, **Startup**. Task Manager shows a startup impact for each one, which helps you pick.

For an app you do not need at all, go to **Settings**, **Apps**, **Installed apps**, select the **…** button and choose **Uninstall**. Check that you no longer need the app and its data before you remove it. For some apps, **Advanced options** in the same menu offers **Background app permissions**, where you can select **Never**.

## Free up disk space

Under **Settings**, **System**, **Storage**, run **Storage Sense** or open **Temporary files**, check what you want to delete and select **Remove files**. Read the list first: it can include your Downloads folder.

## Tune settings

| Setting | Where | Trade-off |
|---|---|---|
| Power mode: **Best performance** | **Settings**, **System**, **Power & battery** | More power use, shorter battery life |
| **Adjust for best performance** | Search "Adjust the appearance and performance of Windows", **Visual Effects** tab | Fewer animations and effects |
| Notifications | **Settings**, **System**, **Notifications** | Fewer alerts |
| **Optimize** drives | Search "Defragment and Optimize Drives" | Takes some time |

## Check the drive

Under **Settings**, **System**, **Storage**, **Advanced storage settings**, **Disks & volumes**, select **Properties** for your disk. Windows shows health warnings for NVMe SSDs only. If you see a warning, back up your files first. See Microsoft's page about [storage device warnings](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/what-to-do-about-a-critical-warning-for-a-storage-device).

## If it doesn't work

**Run a clean boot.** In **msconfig**, hide all Microsoft services, disable the others, and disable startup apps. Then restart. If the PC is now fast, a third-party program is the cause. Afterwards choose **Normal Startup**, enable the services again, turn your startup apps back on and restart.

**Repair system files** with `DISM.exe /Online /Cleanup-image /Restorehealth` and then `sfc /scannow` in an administrator Command Prompt.

**Reinstall or reset.** **Reinstall now** under **System**, **Recovery** keeps apps, files and settings. **Reset this PC** is more drastic. Back up first and save your BitLocker recovery key. See [how to factory reset Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-factory-reset-windows-11/).

**Think about hardware.** Microsoft notes that older PCs with outdated hardware may not improve much from these steps. In that case, more memory or an SSD can help more (general experience).

## Common mistakes

- Installing several "PC booster" programs.
- Disabling security software to gain speed.
- Deleting files in Windows system folders by hand.

## Sources

- [Tips to improve PC performance in Windows](https://support.microsoft.com/en-us/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows)
- [Configure Startup applications in Windows](https://support.microsoft.com/en-us/windows/experience/startup-boot/configure-startup-applications-in-windows)
- [How to perform a clean boot in Windows](https://support.microsoft.com/en-us/windows/experience/startup-boot/how-to-perform-a-clean-boot-in-windows)
- [Recovery options in Windows](https://support.microsoft.com/en-us/windows/experience/backup-recovery/recovery-options-in-windows)
