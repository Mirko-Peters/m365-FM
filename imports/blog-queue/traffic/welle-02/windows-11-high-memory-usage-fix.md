---
title: "Windows 11 High Memory Usage: How to Fix It"
summary: "High memory usage in Windows 11? Find the app in Task Manager, cut startup apps, understand committed memory and check for leaks with RAMMap."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Sort the Processes tab in Task Manager by Memory to see which apps use the most."
  - "Disable startup apps and background permissions for apps you rarely use."
  - "The commit limit is physical memory plus page files. Reaching it can cause freezes and crashes."
  - "Keep the page file system-managed unless you have a specific reason to change it."
  - "RAMMap from Sysinternals shows how physical memory is used, including kernel and driver memory."
faq:
  - q: "Is high memory usage in Windows 11 a problem?"
    a: "Not by itself. It matters when apps become slow, freeze or close, or when Windows warns that memory is low. Check committed memory on the Performance tab of Task Manager."
  - q: "How do I free up RAM in Windows 11?"
    a: "Close apps and browser tabs you do not need, disable startup apps, uninstall unused software and restart the PC. A restart clears memory held by programs that did not release it."
  - q: "Should I disable the page file?"
    a: "No. The page file raises the commit limit. Without enough commit, programs can fail to get memory, which can cause freezing and crashes. Leave it system-managed."
---
To fix high memory usage in Windows 11, press **Ctrl+Shift+Esc**, open the **Processes** tab, select the **Memory** column and close or update the apps at the top. Then disable startup apps you do not need and restart the PC.

## Is it really a problem?

A high percentage alone is not an error. Look for symptoms: slow switching between apps, freezing, apps closing or a low memory warning. In general experience, Windows also uses free memory for cached files and releases it when programs need it.

On the **Performance** tab, select **Memory** and look at the committed value. Microsoft's [page file article](https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/introduction-to-the-page-file) explains the two numbers:

| Term | Meaning |
|---|---|
| Commit charge | Memory that Windows has promised to the system and processes |
| Commit limit | Physical memory plus all page files |

If the charge gets close to the limit, programs may not get memory, and the PC can freeze or crash.

## Reduce memory use

1. Close apps and browser tabs you do not need. Save your work first.
2. In Task Manager, open **Startup apps**, right-click an app and select **Disable**.
3. Under **Settings**, **Apps**, **Installed apps**, uninstall what you never use. For supported apps, set **Background app permissions** to **Never** under **Advanced options**.
4. Install Windows and driver updates.
5. Restart the PC.

See Microsoft's [performance tips](https://support.microsoft.com/en-us/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows) for these settings.

## Check the page file

A system-managed page file grows automatically when the commit charge reaches 90 percent of the limit, as long as the drive has enough free space. So keep it system-managed, and keep free space on the system drive. To check the setting, press **Windows+R**, type `sysdm.cpl`, open **Advanced**, **Performance**, **Settings**, **Advanced**, then **Change** under Virtual memory. The box for automatic management should be checked. If the drive is full, remove **Temporary files** under **Settings**, **System**, **Storage**, and read the list before you delete.

## Browsers and background apps

Browsers split their work into many processes, so the total can be large even with a few windows. Close tabs you do not need and switch off extensions you do not use.

Chat, meeting and sync apps often stay active after you close their window. Look in the area near the clock and exit the ones you do not need. Do not end Windows processes to free memory. The PC can become unstable and unsaved work can be lost.

## Find a memory leak

A leak is a program or driver that keeps taking memory and does not give it back. In general experience, the sign is use that grows for hours and drops only after a restart.

1. Note the memory use of the top processes after startup.
2. Check again after a few hours of normal work.
3. Update or remove the program that keeps growing.

If no process explains the total, download [RAMMap](https://learn.microsoft.com/en-us/sysinternals/downloads/rammap) from Microsoft Sysinternals. Its **Use Counts** tab summarizes memory by type, and it shows how much file data is cached and how much the kernel and drivers use. If driver memory is very large, update your drivers. You can save snapshots and compare them.

## If it doesn't work

**Clean boot.** Hide Microsoft services in **msconfig**, disable the rest and the startup apps, then restart. If memory use is normal now, bring items back in groups. When you are done, choose **Normal Startup** and turn services and startup apps back on. Testing in [Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/) also helps to separate Windows from third-party software.

**Scan for malware** with Windows Security.

**Repair system files** with `DISM.exe /Online /Cleanup-image /Restorehealth` followed by `sfc /scannow`.

**Consider more RAM.** If your normal workload fills the memory and nothing is leaking, the PC needs more RAM. Check whether your device allows an upgrade, because many laptops have soldered memory.

If the processor is busy too, read [high CPU usage](https://www.m365.fm/community/u/mirko-p/blog/windows-11-high-cpu-usage-fix/).

## Common mistakes

- Installing "RAM cleaner" tools instead of finding the app that uses the memory.
- Judging by one reading right after sign-in.
- Disabling Windows services without knowing what they do.

## Sources

- [Introduction to the page file (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/introduction-to-the-page-file)
- [RAMMap (Sysinternals)](https://learn.microsoft.com/en-us/sysinternals/downloads/rammap)
- [Tips to improve PC performance in Windows](https://support.microsoft.com/en-us/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows)
- [How to perform a clean boot in Windows](https://support.microsoft.com/en-us/windows/experience/startup-boot/how-to-perform-a-clean-boot-in-windows)
