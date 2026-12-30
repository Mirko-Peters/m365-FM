---
title: "How to Recover Deleted Files From OneDrive"
summary: "Recover deleted files from OneDrive with the recycle bin, check the 30 and 93 day limits, restore your whole OneDrive and search for moved files."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [onedrive]
keypoints:
  - "Sign in at onedrive.com, open Recycle bin, select the items and choose Restore."
  - "Personal accounts keep deleted items for 30 days. Work or school accounts keep them for 93 days unless an admin changed it."
  - "Items you permanently delete from the OneDrive recycle bin cannot be restored."
  - "Microsoft 365 subscribers can restore the whole OneDrive to a point in the last 30 days."
  - "You can only restore items from your own OneDrive, not files that others shared with you."
faq:
  - q: "How long can I recover deleted files from OneDrive?"
    a: "For personal accounts, within 30 days. For work or school accounts, within 93 days unless an administrator changed the setting."
  - q: "Can I recover files after emptying the OneDrive recycle bin?"
    a: "Microsoft says items permanently deleted from the OneDrive recycle bin can't be restored. For work accounts, you can ask your IT department whether another copy exists."
  - q: "How do I restore my entire OneDrive?"
    a: "With a Microsoft 365 subscription, sign in at onedrive.com, open the restore option in Settings, pick a date within the last 30 days and select Restore."
  - q: "Why is a shared file missing from my recycle bin?"
    a: "You can only restore items from your own OneDrive. Ask the owner of the shared file to check their recycle bin."
---
To recover deleted files from OneDrive, sign in at **onedrive.com**, select **Recycle bin** in the navigation pane, select the circle check box next to each file or folder, and choose **Restore**. Act soon: personal accounts keep deleted items for 30 days, and work or school accounts for 93 days unless an administrator changed this.

## Restore from the OneDrive recycle bin

1. Go to **onedrive.com** and sign in with the account that held the file.
2. Select **Recycle bin**.
3. Point to each item you need and select its circle check box.
4. Select **Restore**.

If the file was in your Personal Vault, use **Show Personal Vault items** in the recycle bin first.

## How long OneDrive keeps deleted files

| Account type | Recovery window | Note |
|---|---|---|
| Personal Microsoft account | 30 days | Counted for items in the recycle bin |
| Work or school account | 93 days | An administrator can change it |
| Permanently deleted items | None | Microsoft says they can't be restored |

Be careful with **Empty recycle bin** and permanent delete. Do not use them while you are still looking for a file.

## Check the computer too

If you deleted a file from the OneDrive folder on your PC, also look in the Windows **Recycle Bin**. On a Mac, check the **Trash**. In general experience, restoring from there puts the file back into the folder.

## The file may not be deleted

The file may have been moved or saved in another place. Check these:

1. **Search.** Use the search box at the top of OneDrive.com. Search by words in the name, tags, dates or places.
2. **Other account.** Many people have a personal and a work account. Sign out and sign in with the other one.
3. **Personal Vault.** Files there do not appear in search results.
4. **Local folders.** Search with File Explorer or Finder. The file may have been saved outside OneDrive.

More causes are covered in [OneDrive files disappeared](https://www.m365.fm/community/u/mirko-p/blog/onedrive-files-disappeared-causes-and-fixes/).

## Restore your whole OneDrive

Use this when many files were deleted, overwritten or damaged, for example after a mistake with many files or a malware attack. It needs an active Microsoft 365 subscription for personal accounts.

**Read this first:** restoring rolls back changes. Files and folders created after the date you choose are moved to the recycle bin, so download recent work you still need first. Files that were permanently deleted from the recycle bin do not come back.

1. Sign in at onedrive.com.
2. Open the restore page. On a personal account with Microsoft 365, go to **Settings** > **Options** > **Restore your OneDrive**. On a work or school account, go to **Settings** > **Restore OneDrive**.
3. Pick a date from the list, or choose **Custom date and time**. You can go back up to 30 days.
4. Check the activity chart and activity feed to see what will be undone.
5. Select **Restore**.

If you chose the wrong point, you can run the restore again and select the earlier restore action to reverse it. Albums are not restored. For attacks, see [restore OneDrive after ransomware](https://www.m365.fm/community/u/mirko-p/blog/restore-onedrive-to-point-in-time-after-ransomware/).

## Recover an earlier version instead

If the file still exists but the content is wrong, you do not need the recycle bin. On OneDrive.com, right-click the file, select **Version history**, open the menu next to the version you want and select **Restore**. Microsoft says version history is kept for 30 days. On a work or school account, an administrator may have turned versioning off. This changes only that one file.

## If you still can't find or restore the file

**The file is not in the recycle bin.** Check the other account, the computer's Recycle Bin and the time limit. If someone else shared the file with you, ask the owner, because you can only restore items from your own OneDrive.

**The work account limit has passed.** Ask your IT department. Administrators may have other backup or retention options, but this is not certain.

**It was a SharePoint or Teams file.** Those files live in a SharePoint site, not in your OneDrive. See [restore deleted SharePoint files](https://www.m365.fm/community/u/mirko-p/blog/restore-deleted-sharepoint-files-beyond-recycle-bin/).

**The restore button is missing.** Restoring the whole OneDrive needs a Microsoft 365 subscription on a personal account. Without it, restore files one by one from the recycle bin.

## Common mistakes

- **Waiting too long.** The time limit runs from the deletion, not from the moment you notice it.
- **Restoring the whole OneDrive for one file.** Restore the single item instead.
- **Treating OneDrive sync as a backup.** In general experience, sync copies deletions too. Keep a separate copy of important files.

## Sources

- [Restore files deleted from your OneDrive (Microsoft Support)](https://support.microsoft.com/en-us/onedrive/restore-your-onedrive-files)
- [Restore your OneDrive (Microsoft Support)](https://support.microsoft.com/en-us/onedrive/restore-your-onedrive)
- [Find lost or missing files in OneDrive (Microsoft Support)](https://support.microsoft.com/help/0d929e0d-8682-4295-982b-4bd75a3daa01)
- [Restore a previous version of a file stored in OneDrive (Microsoft Support)](https://support.microsoft.com/en-US/onedrive/restore-a-previous-version-of-a-file-stored-in-onedrive)
