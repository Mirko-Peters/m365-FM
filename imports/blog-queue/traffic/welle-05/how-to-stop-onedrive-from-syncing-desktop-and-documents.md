---
title: "Stop OneDrive From Syncing Desktop and Documents"
summary: "Stop OneDrive syncing Desktop and Documents in Windows with Manage backup, choose where the files stay and handle errors and work PC policies."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [onedrive, onedrive-sync-engine]
keypoints:
  - "Open OneDrive settings, go to Sync and backup, select Manage backup and turn off the folder."
  - "Choose carefully: keeping files only in OneDrive removes them from the PC, and keeping them only on the PC removes them from OneDrive."
  - "Download cloud-only files with Always keep on this device before you stop the backup."
  - "Close open files first. OneNote notebooks cannot be moved."
  - "On work or school PCs, a policy from your IT department may control folder backup."
faq:
  - q: "How do I stop OneDrive from syncing my Desktop and Documents?"
    a: "Open OneDrive settings from the cloud icon, go to Sync and backup, select Manage backup and turn off the toggle for Desktop and for Documents. Then choose where to keep the files."
  - q: "Will I lose files when I turn off folder backup?"
    a: "Not if you choose correctly, but read the prompt. One option keeps the files only in OneDrive and removes them from the computer. The other keeps them only on your PC and removes them from OneDrive."
  - q: "Why does OneDrive say some files couldn't be moved?"
    a: "Cloud-only files must be downloaded first, open files must be closed, and OneNote notebooks can't be moved."
  - q: "Can I stop the backup on a work computer?"
    a: "It depends on your organization's policy. IT can move known folders into OneDrive and block users from moving them back."
---
To stop OneDrive from syncing Desktop and Documents, select the OneDrive cloud icon near the clock, open **Help & Settings** > **Settings** > **Sync and backup** > **Manage backup**, and turn off **Desktop** and **Documents**. Then choose whether the files stay **only in OneDrive** or **only on my PC**. Read that choice carefully before you confirm.

These steps are for the OneDrive app on Windows, not for a Mac. They stop only the folder backup. OneDrive continues to sync your OneDrive folder.

## Before you start

1. **Make a copy of important files** on an external drive or another place.
2. **Download cloud-only files.** Files that exist only online can block the change. Right-click them and select **Always keep on this device**.
3. **Close open documents.** Open files can't be moved.
4. **Check the free space** on your drive if you plan to keep everything on the PC.

## Turn off folder backup

1. Select the OneDrive cloud icon in the notification area.
2. Select the **Help & Settings** icon, then **Settings**.
3. Open the **Sync and backup** tab.
4. Select **Manage backup**.
5. Turn off the toggle for **Desktop**, then for **Documents**. The same works for **Pictures**.
6. Choose where the files should stay.

## What the two choices mean

| Choice | Files on your PC | Files in OneDrive | Use it when |
|---|---|---|---|
| Only in OneDrive | Removed | Kept | You work mostly online |
| Only on my PC | Kept | Removed | You want local folders without cloud copies |

**Warning:** with **only on my PC**, the files leave OneDrive, so you can no longer open them on your phone, on the web or on another computer. With **only in OneDrive**, they leave this computer. Make the copy from the first section before you choose.

If you want to keep working with the files on this computer, **only on my PC** is usually the right option. Check both places afterwards before you delete any backup copy.

## Other ways to stop syncing

Turning off folder backup is different from these actions:

- **Pause syncing** stops syncing for 2, 8 or 24 hours. It does not change where folders are.
- **Unlink this PC** is under **Settings** > **Account**. It disconnects the whole account from this computer. Your files stay available on OneDrive.com.
- **Turning OneDrive off** completely is explained in [how to disable OneDrive](https://www.m365.fm/community/u/mirko-p/blog/how-to-disable-onedrive/).

If only some cloud folders take up space on the PC, you can instead choose which OneDrive folders sync.

## Work and school computers

Your organization can move the Desktop, Documents and Pictures folders into OneDrive automatically. It can also block you from moving them back. The policy for this is called **Prevent users from redirecting their Windows known folders to their PC**. IT can also restrict folder backup through Microsoft Intune.

If the toggle is missing or grayed out, do not edit the registry to get around it. Ask your IT department. Admins who plan this setup can read [configure Known Folder Move silently with Intune](https://www.m365.fm/community/u/mirko-p/blog/configure-onedrive-known-folder-move-silently-with-intune/).

## Fix errors when you stop the backup

**"Some files couldn't be moved."** There are cloud-only files. Set them to **Always keep on this device**, wait for the download and try again.

**Open file error.** Save and close the file and the app, then try again.

**OneNote notebooks can't be moved.** Microsoft lists this as a limitation. Leave the notebooks where OneNote manages them.

**The original folder looks empty.** The files may still be in the OneDrive folder. Open your OneDrive folder in File Explorer and on OneDrive.com and check the Desktop and Documents folders there before you do anything else. In general experience, you can move them back by hand after the backup is off.

**Error 0x80070005.** Microsoft says this happens when the group policy **Prohibit User from manually redirecting Profile Folders** is enabled. The files may now be in folders with the same names inside your OneDrive folder, while the original folders look empty. Move the contents back to the original folders and ask your administrator whether the policy can be changed.

**Errors during redirection.** See [known folder move errors](https://www.m365.fm/community/u/mirko-p/blog/onedrive-known-folder-move-errors-blocked-stuck-redirect/).

## Common mistakes

- **Deleting files from the OneDrive folder to stop the sync.** In general experience, the deletion syncs too, so the files disappear from the cloud as well.
- **Removing the OneDrive app first.** Turn off folder backup before you uninstall, so you know where the files are.
- **Using folder backup as your only backup.** It is a synced copy. Keep a separate copy of files you cannot replace.

## Sources

- [Back up your folders with OneDrive (Microsoft Support)](https://support.microsoft.com/en-us/office/back-up-your-folders-with-onedrive-d61a7930-a6fb-4b95-b28a-6552e77c3057)
- [How to cancel or stop sync in OneDrive (Microsoft Support)](https://support.microsoft.com/en-us/onedrive/how-to-cancel-or-stop-sync-in-onedrive)
- [Use OneDrive policies to control sync settings (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/use-group-policy)
