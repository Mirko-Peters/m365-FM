---
title: "Windows 11 High CPU Usage: How to Fix It"
summary: "Fix high CPU usage in Windows 11: find the process in Task Manager, handle Defender and Windows Search, test with a clean boot and repair files."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, powershell]
keypoints:
  - "Open Task Manager with Ctrl+Shift+Esc and sort the Processes tab by CPU to find the cause."
  - "Short peaks during updates, scans or indexing are normal. Steady high use when idle is worth checking."
  - "For Antimalware Service Executable, Microsoft offers the Defender performance analyzer."
  - "A clean boot shows whether a third-party service or startup app causes the load."
  - "Resource Monitor and Process Explorer give more detail than Task Manager."
faq:
  - q: "How do I find what is using my CPU in Windows 11?"
    a: "Press Ctrl+Shift+Esc, open the Processes tab and select the CPU column to sort. Watch for a few minutes, because short peaks are normal."
  - q: "Why is Antimalware Service Executable using so much CPU?"
    a: "It belongs to Microsoft Defender Antivirus and is busy during scans. If the load stays high, record a trace with the Defender performance analyzer to see which files and processes take the scan time. Do not turn protection off."
  - q: "Is it safe to end a process with high CPU usage?"
    a: "Ending your own app is usually safe, but unsaved work is lost. Do not end processes you do not recognize, especially Windows processes. Restart the PC instead."
---
High CPU usage in Windows 11? Press **Ctrl+Shift+Esc**, open the **Processes** tab and sort by **CPU** to see which process is responsible. Close or update that app, restart the PC and install updates. The right fix depends on the name at the top of the list.

## Find the process

Watch the list for a few minutes. A peak that fades is normal. A process that stays high while you do nothing is the one to fix. Before you end a task, save your work.

| Process you see | What it usually means | What to do |
|---|---|---|
| An app you installed | The app is busy or stuck | Close it, update it, reinstall it |
| Antimalware Service Executable | Defender is scanning | Wait, then analyze if it stays high |
| SearchIndexer or SearchHost | Windows Search is busy, often with indexing | Wait, then check indexing settings |
| System or Service Host | A Windows service or a driver | Expand the entry to see the service name, update, then clean boot |

The meanings in this table are general experience. Microsoft's [performance tips](https://support.microsoft.com/en-us/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows) cover the basics: close unneeded processes, review startup apps, update Windows and scan for malware.

## Basic fixes

1. Restart the PC.
2. Install updates, including **Advanced options**, **Optional updates** for drivers.
3. In Task Manager, open **Startup apps** and disable what you do not need.
4. Run a **Quick scan** under **Windows Security**, **Virus & threat protection**.

## Defender and search

For Defender, Microsoft has a [performance analyzer](https://learn.microsoft.com/en-us/defender-endpoint/performance-analyzer-reference). In an administrator PowerShell window, start a recording, reproduce the load, and press **Enter** to stop and save it. Then create the report:

```powershell
New-MpPerformanceRecording -RecordTo .\Defender-scans.etl
Get-MpPerformanceReport -Path .\Defender-scans.etl -TopScans 20
```

The second command shows the most expensive scans. Exclusions reduce protection, so add them only for folders you fully trust, and follow your company's policy.

For Windows Search, a very large index can cause high CPU. Microsoft says you may see performance issues above 400,000 indexed items, and high CPU use beyond 1 million. Reduce the indexed folders under **Privacy & security**, **Searching Windows**. See [Windows search not working](https://www.m365.fm/community/u/mirko-p/blog/windows-search-not-working-windows-11/) for the steps.

## Browsers and other apps

If a browser is at the top of the list, close tabs you do not need, then disable extensions one at a time and watch the CPU value.

For other apps, check for a newer version first. If the load started after you installed or updated something, removing or repairing that item is a reasonable test. Export settings or data before you uninstall.

## Check when it happens

Write down the time, the process name and what you were doing. A pattern helps you and your support team. For example, high load at the same time each day can come from a scheduled task, a scan or a backup.

## Use Resource Monitor and Process Explorer

To open Resource Monitor, select **Start**, type `resmon` and choose it. On the **CPU** tab, select the **Average CPU** column to sort. The average shows steady load better than a single reading. Microsoft documents these steps in a [Windows Server guide](https://learn.microsoft.com/en-us/troubleshoot/windows-server/performance/troubleshoot-high-cpu-usage-guidance). In general experience, they work the same way in Windows 11. Microsoft's [Process Explorer](https://learn.microsoft.com/en-us/sysinternals/downloads/process-explorer) shows the DLLs and handles each process uses. Do not end Windows processes from these tools unless you know what they do.

## If it doesn't work

**Clean boot.** Search for **msconfig**, check **Hide all Microsoft services** on the **Services** tab, select **Disable all**, disable startup apps and restart. If the load is gone, re-enable items in groups to find the cause. Then choose **Normal Startup** and turn services and startup apps back on.

**Repair system files** with `DISM.exe /Online /Cleanup-image /Restorehealth` and `sfc /scannow` as administrator.

**Safe Mode** helps to separate drivers from Windows itself: [how to start Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/).

**Reinstall the current version** with **Reinstall now** under **System**, **Recovery**. It keeps apps, files and settings.

If the PC is slow but CPU use is low, look at memory, disk activity and startup apps instead.

## Common mistakes

- Reacting to a short peak right after startup or an update.
- Turning off Defender instead of finding what it scans.

## Sources

- [Tips to improve PC performance in Windows](https://support.microsoft.com/en-us/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows)
- [Microsoft Defender Antivirus Performance Analyzer reference](https://learn.microsoft.com/en-us/defender-endpoint/performance-analyzer-reference)
- [Performance analyzer for Microsoft Defender Antivirus](https://learn.microsoft.com/en-us/defender-endpoint/tune-performance-defender-antivirus)
- [Troubleshoot Windows Search performance](https://learn.microsoft.com/en-us/troubleshoot/windows-client/shell-experience/windows-search-performance-issues)
- [Guidance for troubleshooting high CPU usage (Windows Server)](https://learn.microsoft.com/en-us/troubleshoot/windows-server/performance/troubleshoot-high-cpu-usage-guidance)
- [How to perform a clean boot in Windows](https://support.microsoft.com/en-us/windows/experience/startup-boot/how-to-perform-a-clean-boot-in-windows)
