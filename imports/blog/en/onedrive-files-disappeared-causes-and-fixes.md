---
title: "OneDrive Files Disappeared? 6 Causes and How to Get Them Back"
summary: "OneDrive files disappeared? Usually they sit in another account, online-only, in a backed-up folder or the Recycle bin. Check these six causes in order."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [onedrive, onedrive-files-on-demand, microsoft-365-backup, sharepoint]
video: qfBn8vzpANU
video_title: "Why Your OneDrive Files Disappear (And How to Fix It)"
video_date: 2026-11-24
keypoints:
  - "Most missing OneDrive files are not deleted: they sit in another account, are online-only, were moved by folder backup or wait in the Recycle bin."
  - "A personal Microsoft account and a work or school account are separate OneDrives. Signing in to the wrong one makes your files look gone."
  - "Online-only files (blue cloud icon) can't be opened without an Internet connection, but they still exist in OneDrive."
  - "Turning off folder backup with 'Keep the files only in OneDrive' removes them from the PC. They stay in the OneDrive folder online."
  - "Deleted files stay in the OneDrive Recycle bin for 30 days on personal accounts and 93 days on work or school accounts unless an admin changed it."
  - "Restore your OneDrive rolls the whole OneDrive back to a date within the last 30 days. Personal accounts need a Microsoft 365 subscription for it."
faq:
  - q: "Can I get back a file after I emptied the OneDrive Recycle bin?"
    a: "Microsoft Support says items permanently deleted from the OneDrive Recycle bin can't be restored by you. On a work or school account, ask IT quickly: SharePoint-based storage has a second-stage recycle bin and, where configured, Microsoft 365 Backup. A personal account has no such second layer."
  - q: "Why do files someone shared with me disappear from OneDrive?"
    a: "Shared files live in the owner's OneDrive, not yours. If the owner deletes them, moves them or stops sharing, they vanish from your view. Microsoft notes you can only restore items from your own OneDrive, so ask the owner to restore them from their Recycle bin."
  - q: "Does reinstalling OneDrive delete my files?"
    a: "No. Microsoft Support states that you won't lose files or data by disabling or uninstalling OneDrive on your computer. The files remain in your OneDrive online, and the sync app downloads or shows them again once you sign in with the same account."
  - q: "Why did my Desktop suddenly become empty after a new PC setup?"
    a: "Folder backup (Known Folder Move) may point your Desktop to another OneDrive account or folder. Microsoft Learn describes that a user whose known folders were redirected to another organization's OneDrive sees an empty desktop and must move files manually. Check the OneDrive folder in File Explorer first."
  - q: "Can Storage Sense delete my OneDrive files?"
    a: "Storage Sense doesn't delete them from OneDrive. When turned on, it changes locally available OneDrive files back to online-only after the period you select. The files remain in the cloud and download again when you open them while connected."
---

OneDrive files that seem to disappear are rarely deleted. In most cases you are signed in to the wrong account, the files are online-only, folder backup moved them, or they sit in the Recycle bin for 30 or 93 days. Check those causes in order, and use Restore your OneDrive only when many files are gone at once.

Start with OneDrive on the web, not the PC. Sign in at onedrive.com with the account you expect the files in. If they are there, nothing is lost and the problem is on the PC: the account, sync or folder backup. If they are missing online too, go to the Recycle bin next.

## Why did my OneDrive files disappear?

The six common causes, from most to least likely:

| Symptom | Likely cause | First fix |
|---|---|---|
| Whole OneDrive looks empty or different | Wrong account (personal vs work) | Check the signed-in account, add the other one |
| Files show but won't open offline | Online-only files (Files On-Demand) | Reconnect, or mark them "Always keep on this device" |
| Desktop or Documents suddenly empty | Folder backup (Known Folder Move) moved them | Look in the OneDrive folder in File Explorer |
| Single files or folders gone | Deleted here or on another synced device | OneDrive Recycle bin on the web |
| Many files gone or renamed at once | Bulk delete, sync accident or malware | Restore your OneDrive to an earlier date |
| Shared files gone from your view | Owner deleted, moved or stopped sharing | Ask the owner to restore |

## Am I signed in to the wrong OneDrive account?

Often, yes. OneDrive is one name for two products: OneDrive with a personal Microsoft account and OneDrive for work or school with an account from your organization. They are separate storage with separate files, and they [differ in recovery periods and admin control](https://www.m365.fm/community/u/mirko-p/blog/onedrive-personal-vs-onedrive-for-work-or-school-differences/).

Look at the address you signed in with. Personal accounts usually use outlook.com, hotmail.com or your own address; work accounts use your company's domain. Both can sync on the same PC at once. In OneDrive settings, the **Account** tab shows who is signed in, and **Add an account** connects the second one. Microsoft allows only one personal account per sync app. The setup is covered in [using multiple OneDrive accounts on one PC](https://www.m365.fm/community/u/mirko-p/blog/use-multiple-onedrive-accounts-on-one-pc/).

## Why can't I open my OneDrive files offline?

Because they are online-only. [Files On-Demand](https://www.m365.fm/entity/onedrive-files-on-demand/) shows every file in File Explorer but downloads it only when you open it. Microsoft states that you can't open online-only files when your device isn't connected to the Internet.

The icons tell you the state:

- **Blue cloud:** online-only, uses no local disk space.
- **Green check mark (outline):** locally available because you opened it; opens offline until you free up space.
- **Solid green circle with white check:** always kept on this device.

Before a trip, right-click the folders you need and choose **Always keep on this device**. Also check Storage Sense: when turned on, it changes locally available OneDrive files back to online-only after the period you choose. That looks like files "going back to the cloud", but nothing is deleted.

## Did OneDrive move my Desktop and Documents?

Possibly. Folder backup, which admins call Known Folder Move, redirects Windows folders such as Desktop, Documents and Pictures into OneDrive. Windows may offer it during setup, and IT can turn it on for everyone with the policy **Silently move Windows known folders to OneDrive**.

Your files then live under the OneDrive folder, with the same names. Check backup status under **Settings > Sync and backup > Manage backup**.

The real trap is turning backup off. Microsoft Support describes two choices: keep the files only in OneDrive, which removes them from your computer, or keep them only on your PC, which removes them from OneDrive. The files don't stay in both places. If you chose the first option, your Desktop looks empty, but the files are in OneDrive online.

Two edge cases from Microsoft documentation:

- With error 0x80070005, the group policy "Prohibit User from manually redirecting Profile Folders" is enabled, and files can be moved into identically named folders in OneDrive while the original locations stay empty. Move them back and ask IT about the policy.
- If your folders were already redirected to another organization's OneDrive, moving them to your new organization creates new folders and you see an empty desktop. The old files must be moved manually.

My recommendation: on a personal PC, turn folder backup on yourself during setup, so the move is a decision you made and not a surprise.

## How do I restore deleted OneDrive files?

Go to onedrive.com, select **Recycle bin** in the navigation pane, select the items and choose **Restore**. Personal accounts can restore items deleted in the last 30 days. Work or school accounts get 93 days unless an administrator changed the setting.

Deletions travel through sync. Microsoft Support states that deleting an online-only file on one device deletes it from OneDrive on all devices and online. A colleague who cleans up a synced folder on their laptop removes the file for you too.

Limits that matter:

- You can only restore items from your own OneDrive, not files others shared with you.
- Items permanently deleted from the OneDrive Recycle bin can't be restored by you.
- Files deleted from Personal Vault appear only after you select **Show Personal Vault items** in the Recycle bin.

On work or school accounts, IT has more options. Microsoft notes that deleted OneDrive files follow the SharePoint recycle bin path, including a second-stage (site collection) recycle bin that keeps items for 93 days in total from the first deletion, and some tenants use [Microsoft 365 Backup](https://www.m365.fm/entity/microsoft-365-backup/). The steps for that layer are in [restoring deleted SharePoint files beyond the recycle bin](https://www.m365.fm/community/u/mirko-p/blog/restore-deleted-sharepoint-files-beyond-recycle-bin/).

## How do I restore my whole OneDrive to an earlier date?

Use Restore your OneDrive when many files were deleted, overwritten, corrupted or encrypted by malware at once. It rolls the entire OneDrive back to a date within the last 30 days.

- Personal account with a Microsoft 365 subscription: **Settings > Options > Restore your OneDrive**.
- Work or school account: **Settings > Restore OneDrive**.

Without a subscription, a personal account can restore single files but not the whole OneDrive. Files created after the restore date go to the Recycle bin, albums aren't restored, and you can undo a restore by running it again. For a single overwritten document, open its version history instead and restore an earlier version.

## Could OneDrive delete my files because storage is full?

It can, but not right away. When you exceed your quota, existing files become read-only and you can't upload, edit or sync new files. Microsoft says that after six months it might delete your OneDrive and all files in it, and they can't be recovered after that. If you see "Account frozen" or error 0x8004def7, get back under quota first.

At work, ask IT before you assume the worst. Admins control sync, storage and sharing settings, and a missing option is often a policy, not a fault.

## Sources

- https://support.microsoft.com/en-us/office/restore-deleted-files-or-folders-in-onedrive-949ada80-0026-4db3-a953-c99083e6a84f
- https://support.microsoft.com/office/restore-your-onedrive-fa231298-759d-41cf-bcd0-25ac53eb8a15
- https://support.microsoft.com/office/back-up-your-folders-with-onedrive-d61a7930-a6fb-4b95-b28a-6552e77c3057
- https://support.microsoft.com/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows
- https://support.microsoft.com/en-us/office/sync-with-multiple-accounts-8ba5d09d-12f6-484c-af08-ce9da19163ad
- https://support.microsoft.com/en-us/office/onedrive-shows-you-re-syncing-a-different-account-error-88e73727-8b99-40ce-9229-0c5b173953dd
- https://support.microsoft.com/onedrive/microsoft-storage-faqs
- https://learn.microsoft.com/en-us/sharepoint/redirect-known-folders
- https://learn.microsoft.com/sharepoint/onedrive-overview
- https://support.microsoft.com/en-us/sharepoint/admin/restore-deleted-items-from-the-site-collection-recycle-bin
- https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview
