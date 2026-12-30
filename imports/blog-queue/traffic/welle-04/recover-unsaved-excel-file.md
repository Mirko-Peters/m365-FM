---
title: "Recover an Unsaved Excel File: Step by Step"
summary: "Recover an unsaved or overwritten Excel file with Recover Unsaved Workbooks, AutoRecover or version history, and set up Excel so it does not happen again."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel, onedrive]
keypoints:
  - "For a never-saved workbook, use File, Info, Manage Document, Recover Unsaved Workbooks."
  - "For a saved file closed without saving, open it and check File, Info for a version marked as closed without saving."
  - "Files in OneDrive or SharePoint have version history, so you can restore an older version."
  - "Turn on AutoRecover and the option to keep the last autorecovered version."
faq:
  - q: "Does Recover Unsaved Workbooks exist in Excel for Mac?"
    a: "The menu path here is for Excel on Windows. On a Mac, AutoRecover files are in a hidden folder that you open in Finder with Go, Go to Folder. Microsoft describes the path under Recover files in Office for Mac."
  - q: "How do I get back an older version of an Excel file?"
    a: "If the file is in OneDrive or SharePoint, right-click it in its folder and select Version history. Choose an older version and select Restore."
  - q: "Does AutoRecover replace saving?"
    a: "No. AutoRecover is a backup for crashes. Save your work often, or store the file in OneDrive or SharePoint and turn on AutoSave."
---
You can recover an Excel file that you never saved. Open Excel and go to **File** > **Info** > **Manage Document** > **Recover Unsaved Workbooks**. Select your file, select **Open**, then use **Save As** right away. If you see **Manage Workbook** instead of **Manage Document**, use that button. These steps are for Excel on Windows.

Do this soon. Recovery depends on AutoRecover, and in general experience, Excel does not keep the temporary copies permanently.

| Your situation | Where to look |
|---|---|
| New workbook, never saved | Recover Unsaved Workbooks |
| Saved file, closed without saving | File, Info, Manage Workbook |
| Saved and overwritten, stored in OneDrive or SharePoint | Version history |
| Excel crashed | Reopen Excel and check for recovered files |

## Recover a never-saved workbook

1. Open Excel and a blank workbook.
2. Select **File** > **Info**.
3. Select **Manage Document** (or **Manage Workbook**) > **Recover Unsaved Workbooks**.
4. Select the file and select **Open**.
5. Select **Save As** in the bar at the top and choose a folder.

If the list holds several files, compare the date and time and open the newest one first. Check the content before you save.

## Recover a saved file closed without saving

1. Open the file.
2. Select **File** > **Info**.
3. Under **Manage Workbook**, select the entry marked **(when I closed without saving)**.
4. Compare the content. **Restore** overwrites the saved file, so if you are not sure, use **Save As** to keep a separate copy first.
5. In the bar at the top, select **Restore**.

## Restore an older version from OneDrive or SharePoint

Changes made after the version you restore are lost from the current file. If you might need them, download or copy the current file first.

1. Go to the folder that holds the file.
2. Right-click the file and select **Version history**. If you use OneDrive and do not see it, look under **OneDrive** > **Version history**.
3. Choose a version with the right date and time.
4. Select the three dots or the arrow next to it, then **Restore**.

## After a crash

Start Excel again. If it offers recovered files, open each one, compare the content and save the right one under a new name. If Excel does not start at all, see [Excel not opening or not responding](https://www.m365.fm/community/u/mirko-p/blog/excel-not-opening-or-responding-fix/). If a file is damaged, try **File** > **Open**, select the file, then the arrow next to **Open** and **Open and Repair**.

## Set up Excel for next time

1. Select **File** > **Options** > **Save**.
2. Check **Save AutoRecover information every** and pick a short interval, for example 5 minutes.
3. Check **Keep the last autorecovered version if I close without saving**.
4. Store important files in OneDrive or SharePoint and turn on **AutoSave**.

A shorter interval means less lost work after a crash. A longer interval can make Office a little faster.

AutoSave saves changes while you work, and that includes mistakes. Before you make large changes, make a copy of the file, or use version history to go back. A [password on the workbook](https://www.m365.fm/community/u/mirko-p/blog/how-to-password-protect-an-excel-file/) controls who can open it. It does not bring back lost changes.

## If it doesn't work

- Nothing is listed: AutoRecover may have been off, or the file was never autorecovered. Excel cannot recover work that was never stored.
- You saved a local file over itself: in general experience, Excel keeps no version history for files that are only on your computer. Check your backups, such as a backup drive.
- The file was deleted: check the Recycle Bin, and for cloud files the OneDrive or SharePoint recycle bin.

## Common mistakes

- Choosing **Don't Save** and waiting days before looking.
- Assuming that AutoSave works for every file. The file must be saved in OneDrive or SharePoint.

## Sources

- [Recover an earlier version of an Office file (Microsoft Support)](https://support.microsoft.com/en-us/office/collab-files/recover-an-earlier-version-of-an-office-file)
- [Help protect your files in case of a crash (Microsoft Support)](https://support.microsoft.com/en-us/office/collab-files/help-protect-your-files-in-case-of-a-crash)
- [Restore a previous version of an Excel file (Microsoft Support)](https://support.microsoft.com/en-us/Excel/restore-a-previous-version-of-an-excel-file)
- [Repair a corrupted workbook (Microsoft Support)](https://support.microsoft.com/en-us/excel/repair-a-corrupted-workbook)
- [Recover files in Office for Mac (Microsoft Support)](https://support.microsoft.com/office/collab-files/recover-files-in-office-for-mac)
