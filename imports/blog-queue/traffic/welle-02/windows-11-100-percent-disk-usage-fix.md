---
title: "Windows 11 100% Disk Usage: How to Fix It"
summary: "Fix 100% disk usage in Windows 11: find the process, wait out updates and indexing, cut startup apps, check drive health and repair disk errors."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Sort Task Manager's Processes tab by Disk to see which process reads or writes the most."
  - "Updates, scans and search indexing can keep the disk busy for a while."
  - "Back up your files before drive checks, especially if the PC freezes or you see disk errors."
  - "Run chkdsk /f C: as administrator to repair file system errors."
  - "Windows drive health warnings cover NVMe SSDs only, not SATA SSDs or hard disks."
faq:
  - q: "Why is my disk at 100% in Windows 11?"
    a: "Something is reading or writing constantly, such as an update, a virus scan, search indexing or an app. On a slow or failing drive even small tasks can fill it. Sort Task Manager by Disk to see the process."
  - q: "Is 100% disk usage bad for the drive?"
    a: "A short period is normal during updates and scans. If it lasts for a long time, the PC stutters or you see errors, back up your files and check the drive."
  - q: "How do I check my drive health in Windows 11?"
    a: "Go to Settings, System, Storage, Advanced storage settings, Disks and volumes, and select Properties for the disk. Windows monitors the health of NVMe SSDs only. For other drives use the maker's tool."
---
When Windows 11 shows 100% disk usage, find the busy process first: press **Ctrl+Shift+Esc**, open the **Processes** tab and select the **Disk** column. Let updates and scans finish, then disable unneeded startup apps. If the disk stays at 100%, back up your files and check the drive.

## Identify the cause

The Disk column shows activity, not how full the drive is.

| What is at the top | What to do |
|---|---|
| Windows Update or installer processes | Let it finish, then restart |
| Antimalware Service Executable | Let the scan finish |
| Search indexer | Wait, then limit indexed folders |
| A cloud sync app | Pause sync or wait for it |
| An app you do not need | Close or uninstall it |

The table reflects general experience. If the name does not explain the load, open Resource Monitor: select **Start**, type `resmon` and look at the **Disk** tab. It shows which files each process reads and writes.

## Quick fixes

1. Restart the PC and install updates under **Windows Update**.
2. In Task Manager, open **Startup apps** and disable what you do not need.
3. Under **Settings**, **System**, **Storage**, remove **Temporary files** after reading the list.
4. Run a **Quick scan** in **Windows Security**.
5. Search for **Defragment and Optimize Drives**, select the drive and choose **Optimize**.

These come from Microsoft's [performance tips](https://support.microsoft.com/en-us/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows).

## Reduce search indexing

After many new files, indexing can keep the disk busy. Open **Settings**, **Privacy & security**, **Searching Windows** and use **Classic** instead of **Enhanced**, or remove large folders from the indexed locations. Microsoft's article on [search performance](https://learn.microsoft.com/en-us/troubleshoot/windows-client/shell-experience/windows-search-performance-issues) notes that very large indexes, beyond 1 million items, can cause high disk use. For more help, see [Windows search not working](https://www.m365.fm/community/u/mirko-p/blog/windows-search-not-working-windows-11/).

## Short peak or real problem?

The disk can reach 100% for a moment when you sign in, open a large program or install updates. That is normal. It becomes a problem when the value stays there for many minutes while you are not doing anything, and apps respond slowly.

Watch the Processes tab for a while before you change settings. Note which name stays at the top. If no single process explains the load and the PC freezes, the drive may be failing, so back up first.

## Keep enough free space

A very full drive leaves little room for updates and temporary files. Check **Settings**, **System**, **Storage** to see what takes the space. Run **Storage Sense** if you want Windows to clean up, and check your Downloads folder before you allow it to be removed.

## Check the drive

**Back up first.** A failing drive can get worse during a long check. If the drive is encrypted, have your BitLocker recovery key at hand.

Go to **Settings**, **System**, **Storage**, **Advanced storage settings**, **Disks & volumes**, then **Properties** for the disk. Microsoft says that [drive health warnings](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/what-to-do-about-a-critical-warning-for-a-storage-device) apply to NVMe SSDs only. A warning such as low spare capacity or degraded reliability means: back up and get the drive replaced or contact support.

To repair file system errors, open Command Prompt as administrator and run:

```
chkdsk /f C:
```

For the system drive you are asked to schedule the check. Type **Y**, press **Enter** and restart. Microsoft advises against interrupting [chkdsk](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/chkdsk), so do not switch the PC off while it runs.

## If it doesn't work

**Clean boot** in **msconfig**: hide all Microsoft services, disable the rest, disable startup apps, restart. If the disk is quiet now, re-enable in groups. Afterwards choose **Normal Startup** and turn services and startup apps back on.

**Repair system files** with `DISM.exe /Online /Cleanup-image /Restorehealth` and then `sfc /scannow`.

**Check memory use.** When memory is short, Windows writes more to the page file. Check the **Memory** column too.

**Upgrade the drive.** If the system still runs on a mechanical hard disk, an SSD usually makes the biggest difference (general experience). You can also test in [Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/) to separate Windows from third-party software.

## Common mistakes

- Switching off services such as SysMain, Windows Search or Windows Update for good because of a short peak. You lose their functions and may hide the real cause.
- Forcing the PC off during an update or disk check.

## Sources

- [Tips to improve PC performance in Windows](https://support.microsoft.com/en-us/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows)
- [What to do if a storage device shows a critical warning](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/what-to-do-about-a-critical-warning-for-a-storage-device)
- [Troubleshoot problems updating Windows](https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/troubleshoot-problems-updating-windows)
- [Troubleshoot Windows Search performance](https://learn.microsoft.com/en-us/troubleshoot/windows-client/shell-experience/windows-search-performance-issues)
