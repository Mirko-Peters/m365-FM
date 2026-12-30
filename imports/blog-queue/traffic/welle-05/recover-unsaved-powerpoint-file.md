---
title: "How to Recover an Unsaved PowerPoint File"
summary: "Recover an unsaved PowerPoint file with Recover Unsaved Presentations, the Document Recovery pane, the AutoRecover folder or version history."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [powerpoint, microsoft-365-apps]
keypoints:
  - "Open File, Home, Recover Unsaved Presentations. The same list is under File, Info, Manage Presentation."
  - "After a crash, PowerPoint usually reopens the AutoRecover copy. Save it before you edit or close it."
  - "For files in OneDrive or SharePoint, use version history to restore an earlier version."
  - "AutoRecover saves every 10 minutes by default. You can shorten this in the Save options."
  - "AutoSave needs a Microsoft 365 subscription and a file in OneDrive or SharePoint."
faq:
  - q: "Can I recover a PowerPoint after I clicked Don't Save?"
    a: "On Windows, often yes, if AutoRecover was on and had already saved a copy. On a Mac, the AutoRecover file is deleted when you choose Don't Save, so check OneDrive version history or other copies."
  - q: "Where are unsaved PowerPoint files stored?"
    a: "On Windows there are two places. Presentations you never saved are usually in AppData\\Local\\Microsoft\\Office\\UnsavedFiles inside your user folder. AutoRecover copies are in AppData\\Roaming\\Microsoft\\PowerPoint by default. The Save options show the actual folder if it was changed."
  - q: "How do I get back an older version of a saved presentation?"
    a: "If the file is in OneDrive or SharePoint, open it, click the file title and select Version history. Open a version and select Restore."
---
Open PowerPoint, select **File** > **Home**, then select **Recover Unsaved Presentations** at the bottom of the screen to find an unsaved file. If it is not there, use **File** > **Info** > **Manage Presentation**. Open the file and save it at once. After a crash, PowerPoint usually opens the recovered copy by itself.

Most sections are for Windows, and there is a separate Mac section. Start as soon as possible, and don't save over the old file until you have checked what you recovered.

## Pick your situation

| What happened | Try first |
|---|---|
| Crash or power cut | Document Recovery pane |
| Closed without saving a new file | Recover Unsaved Presentations |
| Closed a saved file without the last changes | Manage Presentation |
| Saved over good content | Version history |
| Can't find a saved file | Search File Explorer and OneDrive |

## After a crash

Open PowerPoint again. PowerPoint for Microsoft 365 normally reopens the AutoRecover file on the next start. In Office 2021 and earlier, the **Document Recovery** pane appears on the side. If names are cut off, drag the edge of the pane to widen it.

Open each copy, pick the most complete one, and save it with a new name before you edit or close it.

## Recover Unsaved Presentations

1. Open PowerPoint.
2. Select **File**, then **Home**.
3. Select **Recover Unsaved Presentations** at the bottom.
4. Select a file, then **Open**.
5. Select **Save As** and store it in a folder you know.

There is a second way to the same list: **File** > **Info** > **Manage Presentation** > **Recover Unsaved Presentations**. Use it if your version does not show the button under **Home**.

## If the file was saved before

If you closed a saved file without keeping your last changes, AutoRecover may have a newer copy.

1. Open the presentation.
2. Select **File** > **Info**.
3. Under **Manage Presentation**, select the entry marked **(when I closed without saving)**.
4. Check the content. To be safe, use **File** > **Save As** to keep it under a new name.
5. Select **Restore** in the bar at the top only if you are sure. It overwrites the version you saved before.

## Look in the AutoRecover folder

1. Open File Explorer.
2. Paste this path into the address bar, with your own user name: `C:\Users\<username>\AppData\Roaming\Microsoft\PowerPoint`
3. Look for recent files and open them in PowerPoint.
4. If you never saved the presentation, also check `C:\Users\<username>\AppData\Local\Microsoft\Office\UnsavedFiles`. Answers on Microsoft Q&A name this folder for files closed without saving.

If the folder was changed, the real location is shown under **File** > **Options** > **Save**, in **AutoRecover File Location**.

## On a Mac

PowerPoint normally offers the recovered file when you open it again after a crash. Save it right away. To look for the files yourself:

1. In Finder, select **Go** > **Go to Folder**.
2. Enter this path with your own user name: `/Users/<username>/Library/Containers/com.Microsoft.Powerpoint/Data/Library/Preferences/AutoRecovery`
3. Open the files you find and save them in a normal folder.

If you chose **Don't Save** when closing, the AutoRecover file is deleted.

## Restore an earlier version

This works only for files stored in OneDrive or SharePoint in Microsoft 365.

1. Open the file.
2. Click the file title at the top and select **Version history**.
3. Select a version. It opens in a separate window.
4. If the current file has anything you still need, save a copy of it first.
5. Select **Restore** if the older version is the one you want.

Personal Microsoft accounts keep the last 25 versions. For work or school accounts, the number depends on the library settings. If your files disappeared from the folder altogether, see [why OneDrive files disappear](https://www.m365.fm/community/u/mirko-p/blog/onedrive-files-disappeared-causes-and-fixes/).

## If you find nothing

- Search File Explorer for `.pptx` and sort by date.
- Check the Recycle Bin on your PC and in OneDrive.
- Check email attachments or chat messages where you sent an earlier copy.
- At work, ask IT whether a backup exists.

In general experience, a file that was never saved and has no AutoRecover copy can't be brought back.

## Prevent it next time

**AutoSave** saves your file every few seconds. It needs a Microsoft 365 subscription, a current format such as .pptx (not .ppt) and a file in OneDrive, OneDrive for Business or SharePoint Online. It is on by default for such files.

**AutoRecover** is crash protection and works without a subscription. To shorten the interval:

1. Select **File** > **Home**, then **Options** > **Save**.
2. Change **Save AutoRecover information every x minutes** from the default of 10 to a smaller number.

| Feature | Saves to | Needs |
|---|---|---|
| AutoSave | The original file | Subscription and cloud location |
| AutoRecover | A temporary recovery copy | Nothing extra |

## Common mistakes

- Closing the recovered file without saving it.
- Treating AutoRecover as a backup. It is only crash protection.
- Keeping important work only on a local drive with no copy elsewhere.

To set up cloud saving, read [OneDrive basics](https://www.m365.fm/community/u/mirko-p/blog/onedrive-basics-sign-in-sync-share-restore-files/) and [how to sync OneDrive](https://www.m365.fm/community/u/mirko-p/blog/how-to-sync-onedrive/).

## Sources

- [Recover your PowerPoint files (Microsoft Support)](https://support.microsoft.com/en-us/powerpoint/recover-your-powerpoint-files)
- [Recover an earlier version of an Office file (Microsoft Support)](https://support.microsoft.com/en-US/Office/collab-files/recover-an-earlier-version-of-an-office-file)
- [Recover files in Office for Mac (Microsoft Support)](https://support.microsoft.com/office/collab-files/recover-files-in-office-for-mac)
- [View previous versions of Office files (Microsoft Support)](https://support.microsoft.com/en-us/office/view-previous-versions-of-office-files-5c1e076f-a9c9-41b8-8ace-f77b9642e2c2)
- [What is AutoSave? (Microsoft Support)](https://support.microsoft.com/en-US/Office/collab-files/what-is-autosave)
