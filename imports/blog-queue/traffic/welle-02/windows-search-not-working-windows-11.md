---
title: "Windows 11 Search Not Working: Fixes That Help"
summary: "Windows 11 search not working or finding no files? End SearchHost.exe, check indexing settings, rebuild the index and reset Windows Search."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, powershell]
keypoints:
  - "End the SearchHost.exe process on the Details tab of Task Manager, then try searching again."
  - "If files are missing from results, check Classic or Enhanced mode under Privacy & security, Searching Windows."
  - "Rebuild the index from Advanced indexing options. It can take up to 24 hours."
  - "Microsoft offers a ResetWindowsSearchBox.ps1 script to reset Windows Search."
  - "Restarting the Windows Font Cache Service and installing updates are also on Microsoft's list."
faq:
  - q: "How do I restart Windows Search in Windows 11?"
    a: "Open Task Manager, go to the Details tab, right-click SearchHost.exe, select End task and confirm. Then open search again. If it still fails, restart the PC."
  - q: "Why does Windows search not find my files?"
    a: "In Classic mode, Windows indexes Documents, Pictures, Music and the desktop by default. Files elsewhere may not show up quickly. Add the folder under Customize search locations or switch to Enhanced."
  - q: "How do I rebuild the search index in Windows 11?"
    a: "Go to Settings, Privacy & security, Searching Windows, Advanced indexing options, Advanced, Rebuild. Leave the PC on. Microsoft says the indexer can need up to 24 hours."
---
Windows 11 search not working? Restart the search process: press **Ctrl+Shift+Esc**, open the **Details** tab, right-click **SearchHost.exe** and select **End task**, then search again. If only some files are missing, the cause is usually the indexing settings, not a broken search.

## First, identify the problem

| Symptom | Start here |
|---|---|
| Search box does not open or stays blank | Restart the search process |
| Apps open, but files are missing | Indexing mode and locations |
| Old or wrong results | Rebuild the index |
| Nothing helps | Reset Windows Search |

If search in your mail program does not work, that is a separate problem. See [Outlook search not working](https://www.m365.fm/community/u/mirko-p/blog/outlook-search-not-working-fix/).

## Restart search and update Windows

1. Open Task Manager and select **Details**.
2. Right-click **SearchHost.exe** and select **End task**, then confirm with **End process**.
3. If search still fails, restart the PC.
4. Open **Windows Update** in Settings and select **Check for updates**.

Microsoft's article [Fix problems in Windows Search](https://learn.microsoft.com/en-us/troubleshoot/windows-client/shell-experience/fix-problems-in-windows-search) also suggests restarting the font cache: press **Windows+R**, type `services.msc`, right-click **Windows Font Cache Service**, select **Stop**, try a search, then select **Start** for the same service.

Microsoft also warns that some antivirus and "optimize your PC" programs switch off the **Windows Search** service. If you use such a program, look for **Windows Search** in `services.msc` and check that it is running.

## Test the search in two places

Try the search box on the taskbar and then the search field in File Explorer. The comparison helps you choose the next step. This is general experience.

- If both fail, restart the search process and repair Windows.
- If only the taskbar search fails, focus on the search process and the reset script.
- If only file results are missing, check the indexing settings and the folder location.

Also check how you search. Type part of the file name, and check that the file has not been moved, renamed or left only in cloud storage that you are not signed in to.

## Check the indexing mode

Open **Settings**, **Privacy & security**, then **Search** or **Searching Windows**, depending on your build. Under **Find my files**:

- **Classic** indexes Documents, Pictures, Music and the desktop by default.
- **Enhanced** indexes the entire PC, including all user folders. It gives more complete results but can use more system resources.

In Classic mode, select **Customize search locations**, then **Modify**, to add folders. Under **Advanced**, the **File Types** tab controls whether Windows indexes only file properties or also the contents.

## Rebuild the index

Go to **Settings**, **Privacy & security**, **Searching Windows** (**Search** on newer builds), **Advanced indexing options**, **Advanced**, then **Rebuild**. Microsoft's article on [search performance](https://learn.microsoft.com/en-us/troubleshoot/windows-client/shell-experience/windows-search-performance-issues) says to allow up to 24 hours. Results are incomplete until it finishes, so keep the PC plugged in and switched on.

A very large index can also cause problems. Microsoft says performance issues may begin above 400,000 indexed items. Exclude folders you never search, such as build output or large archives.

## Reset Windows Search

For Windows 11, Microsoft provides a PowerShell script. You need administrator rights.

1. Open PowerShell as administrator and run `Get-ExecutionPolicy`. Write down the result.
2. If it is not Unrestricted, run `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy Unrestricted` and confirm with **Y**.
3. Download **ResetWindowsSearchBox.ps1** from [Microsoft Download Center](https://www.microsoft.com/download/details.aspx?id=100295).
4. Right-click the file and select **Run with PowerShell**. Select **Yes** if Windows asks for permission.
5. When it shows **Done**, press any key. If you changed the policy, run `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy <PreviousValue>` with the value you wrote down, and confirm with **Y**.

Do not skip step 5. On a work PC, ask IT before you change the execution policy.

## If it doesn't work

Create a second Windows account and test search there. If it works in the new account, the problem is in your profile. Microsoft then describes deleting the search package folder and a registry key and registering the package again. Deleting the wrong folder or key can damage your profile. Back up the registry and your data first, and follow the article step by step.

To repair system files, run `DISM.exe /Online /Cleanup-image /Restorehealth` and then `sfc /scannow` in an administrator Command Prompt. Our article on [using DISM and SFC](https://www.m365.fm/community/u/mirko-p/blog/how-to-run-sfc-and-dism-windows-11/) explains both.

As a later step, **Reinstall now** under **Settings**, **System**, **Recovery** repairs Windows and keeps apps, files and settings. You can also report the problem in **Feedback Hub**.

## Common mistakes

- Starting another rebuild while the first rebuild is still running.
- Leaving the execution policy on Unrestricted.

## Sources

- [Fix problems in Windows Search (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/windows-client/shell-experience/fix-problems-in-windows-search)
- [Troubleshoot Windows Search performance (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/windows-client/shell-experience/windows-search-performance-issues)
- [Search indexing in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/experience/performance-optimization/search-indexing-in-windows)
- [Using System File Checker in Windows](https://support.microsoft.com/en-us/windows/experience/backup-recovery/using-system-file-checker-in-windows)
