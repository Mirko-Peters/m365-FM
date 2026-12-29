---
title: "SharePoint sync vs Add shortcut to OneDrive: which to use?"
summary: "SharePoint sync vs Add shortcut to OneDrive: shortcuts follow you to every device, sync stays on one PC. Compare limits, deletion risks and how to switch."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [onedrive-shortcuts, onedrive-sync-engine, onedrive, sharepoint, sharepoint-document-libraries]
video: 2XkHGXyKDfo
video_title: "Stop Syncing Folders Why SharePoint Shortcuts Are Breaking Your Enterprise Data Strategy"
video_date: 2026-12-05
keypoints:
  - "Microsoft recommends OneDrive shortcuts over the Sync button as the more versatile option, with better performance."
  - "A OneDrive shortcut is available on all of a user's devices, while a library added with the Sync button belongs to one computer."
  - "Remove shortcut takes a shared folder out of your OneDrive only. Delete removes the folder for everyone."
  - "Microsoft Support allows up to 100 folder shortcuts from one person's OneDrive or Teams site and 1,000 shortcuts in total."
  - "A shortcut to a folder can block syncing of the same SharePoint library, so use only one method per library."
  - "Hiding the Sync button with Set-SPOTenant blocks new syncs but leaves existing syncs running."
  - "Limited, web-only access stops unmanaged devices from downloading, printing or syncing SharePoint files."
faq:
  - q: "Do OneDrive shortcuts use my storage quota?"
    a: "No. Microsoft Support says shortcuts to shared folders don't count against your OneDrive storage. Disk space on your computer is separate: files you open or mark as Always keep on this device are downloaded and take up space there."
  - q: "Can I rename a OneDrive shortcut without affecting my team?"
    a: "Yes. According to Microsoft Support, a new name for a shortcut you added is visible only to you. Changes to items inside the folder are visible to everyone who shares it."
  - q: "Can I add a shortcut to a single file?"
    a: "Plan with folders. Microsoft Support says only folders can be added this way, although one of its limits mentions files and folders. For a single document, a link or a browser favorite is simpler."
  - q: "Why did my shortcut turn into a .url file?"
    a: "Microsoft lists this as a known issue: some shortcuts can appear as .url files that open in a browser instead of as folders. They convert back to folders once the issue is resolved. Until then, you can reach the content on OneDrive.com."
  - q: "Can admins turn off Add shortcut to OneDrive?"
    a: "Set-SPOTenant includes the parameter DisableAddShortcutsToOneDrive. An answer on Microsoft Q&A describes it as a setting for the whole tenant. In a Microsoft Tech Community thread, admins quote the command's notice that existing shortcuts keep working. I would keep shortcuts available."
---

SharePoint sync vs Add shortcut to OneDrive: use the shortcut in most cases. It follows you to every device, and Microsoft recommends it over the Sync button. Use Sync only when a library belongs on one specific computer. Don't use both for the same library, and always remove a shortcut with **Remove shortcut**, never with **Delete**.

## What is the difference between SharePoint sync and Add shortcut to OneDrive?

The Sync button connects a SharePoint library to one computer. Add shortcut to OneDrive places a link to a shared folder in your OneDrive, so it appears wherever you use OneDrive.

| Criterion | Sync button | Add shortcut to OneDrive |
|---|---|---|
| Available on | One specific device | All your devices |
| Visible in File Explorer or Finder | Yes | Yes, if the OneDrive app syncs your OneDrive |
| Setup on a new PC | Repeat for each library | Sign in to OneDrive; the shortcuts are already there |
| Performance | Baseline | Better, according to Microsoft |
| Where it appears | Folder named after your organization | My files in OneDrive |
| How to undo it | **Stop sync**; local copies stay on the PC | **Remove shortcut**; the folder also leaves your synced computers |
| Main risk | Forgotten local copies | Users delete the folder instead of the shortcut |

For the button-by-button setup, see [how to sync Teams and SharePoint files to File Explorer](https://www.m365.fm/community/u/mirko-p/blog/how-to-sync-teams-and-sharepoint-files-to-file-explorer/).

## Does a OneDrive shortcut download files to your computer?

It can. A shortcut is a link in the cloud, but on a PC the same OneDrive sync app shows its contents, and files you open are stored locally.

Shortcuts are not a "no local data" feature. With Files On-Demand, online-only files take up no disk space until you open them. **Always keep on this device** downloads them permanently. Online-only files can't be opened without an internet connection.

The Sync button doesn't have to create a full copy either, because Files On-Demand also covers SharePoint files.

## When should you use sync vs a shortcut?

Use a OneDrive shortcut unless the library should stay on one PC, you need SharePoint features such as views, or the files are too sensitive for the device. These are my recommendations:

| Your situation | Use |
|---|---|
| You work on several devices or change PCs | Shortcut |
| You need one project folder from a large library | Shortcut to that folder |
| The library should be on one shared or dedicated PC only | Sync button |
| You rely on columns, views or approval | Browser |
| You only read a file now and then | Link or browser |
| The library holds sensitive files and people use personal devices | Browser, enforced by policy |

My rule of thumb: add shortcuts only to folders you open every week.

## What happens if you delete a OneDrive shortcut?

It depends on the command. **Remove shortcut** takes the folder out of your OneDrive and leaves the content alone. **Delete** removes the folder from everyone's OneDrive, and the folder owner must restore it, according to Microsoft Support.

I consider this the biggest practical risk of shortcuts. A shared folder under **My files** looks like a personal folder, so someone tidying up can delete team content. Three rules prevent most accidents:

1. On OneDrive.com, use **Remove shortcut from My files**. In File Explorer, right-click the folder and select **Remove shortcut**, or **OneDrive** > **Remove shortcut**.
2. Treat everything inside the folder as team property. Deletions and edits there affect everyone.
3. Don't move files out of the folder to "sort" them. Microsoft warns that an item moved from a shared to an unshared folder is no longer shared with anyone.

If someone has already deleted a folder, act quickly: SharePoint keeps deleted items for 93 days. After that, few [restore options beyond the recycle bin](https://www.m365.fm/community/u/mirko-p/blog/restore-deleted-sharepoint-files-beyond-recycle-bin/) remain.

## Can you use sync and a OneDrive shortcut at the same time?

Yes for different libraries, but not for the same one. An existing shortcut to a folder can stop you from syncing the library it belongs to. The typical message is: "Sorry, we can't sync this folder. You're already syncing a shortcut to a folder from this shared library."

The fix reported on Microsoft Q&A is to remove the shortcut from OneDrive and then sync the library again. If you prefer the shortcut, I recommend the reverse: stop the sync first.

A second error appears when shortcuts are nested: a folder "can't be synced under" another "because it's already syncing as a shortcut." Remove the shortcut to the subfolder and keep the parent. If you can't find a shortcut, Microsoft suggests searching for `ProgID:"AddToOneDrive.MountPoint"` on the OneDrive website.

## What are the limits for OneDrive sync and shortcuts?

Plan for no more than 300,000 synced items and 1,000 shortcuts in total.

- **Items:** Microsoft recommends syncing no more than 300,000 items in total across your cloud storage. Performance can suffer above that even if you don't sync everything. Support for 1,000,000 items per sync instance is in public preview, with hardware and Insider requirements.
- **Shortcuts:** up to 100 folder shortcuts from one person's OneDrive or Teams site, and 1,000 in total.
- **Permissions:** Microsoft's instructions for personal accounts say only folders marked **Can edit** can be added.

My recommendation: don't treat shortcuts as a way around the item limit. I found no Microsoft page that gives them a higher one.

## How do you switch from SharePoint sync to OneDrive shortcuts?

Check that everything has uploaded, stop the sync, then add the shortcut, one library at a time. Microsoft documents the commands; the order and safety checks are my own practice.

1. Wait until the OneDrive icon shows no pending changes or errors.
2. Open a recently changed file in the browser and confirm that your edits are there.
3. In OneDrive, open **Settings** > **Account** and select **Stop sync** next to the site.
4. Rename the leftover local folder, for example to "OLD". Its files stay on the PC but no longer update.
5. In the SharePoint library, open the folder you need and select **Add shortcut to OneDrive**. The shortcut appears under **My files**.
6. Check that the folder appears in File Explorer under OneDrive, then delete the old local copy.

Don't skip step 4: edits in the leftover folder never reach your team.

## How can admins hide the Sync button in SharePoint?

Admins can hide the Sync button for the whole tenant with one PowerShell setting. I recommend doing this once users know shortcuts. Run this in the SharePoint Online Management Shell:

```powershell
Set-SPOTenant -HideSyncButtonOnTeamSite $true
```

This blocks new syncs only, so existing syncs need the switch described above.

Neither button is a security control. For personal devices, use **Access control** > **Unmanaged devices** > **Allow limited, web-only access** in the SharePoint admin center. Users on those devices then can't download, print or sync files. The setting relies on Microsoft Entra Conditional Access and applies to all users.

The guide to [blocking downloads on unmanaged devices](https://www.m365.fm/community/u/mirko-p/blog/block-downloads-unmanaged-devices-conditional-access-session-controls/) covers the alternatives, including policies for a single site.

## Sources

- [Sync in SharePoint and OneDrive (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/sharepoint-sync)
- [Add shortcuts to shared folders in OneDrive (Microsoft Support)](https://support.microsoft.com/en-us/onedrive/add-shortcuts-to-shared-folders-in-onedrive)
- [Sync SharePoint and Teams files with your computer (Microsoft Support)](https://support.microsoft.com/office/6de9ede8-5b6e-4503-80b2-6190f3354a88)
- [OneDrive sync app error: unable to sync shortcut (Microsoft Support)](https://support.microsoft.com/en-us/onedrive/onedrive-sync-app-error-unable-to-sync-shortcut)
- [Restrictions and limitations in OneDrive and SharePoint (Microsoft Support)](https://support.microsoft.com/en-us/onedrive/restrictions-and-limitations-in-onedrive-and-sharepoint)
- [Save disk space with OneDrive Files On-Demand (Microsoft Support)](https://support.microsoft.com/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows)
- [Control access from unmanaged devices (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices)
- [Restore deleted items from the site collection recycle bin (Microsoft Support)](https://support.microsoft.com/en-us/sharepoint/admin/restore-deleted-items-from-the-site-collection-recycle-bin)
- [Set-SPOTenant (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant?view=sharepoint-ps)
- [OneDrive error: we can't sync your shortcut (Microsoft Q&A)](https://learn.microsoft.com/en-us/answers/questions/8c4fc692-869a-4338-8301-9347cd2d52eb/onedrive-error-we-cant-sync-your-shortcut-however?forum=msoffice-all)
- [You're already syncing a shortcut to a folder from this shared library (Microsoft Q&A)](https://learn.microsoft.com/en-us/answers/questions/197665/onedrive-error-youre-already-syncing-a-shortcut-to)
- [View SharePoint files in File Explorer (Microsoft Support)](https://support.microsoft.com/en-us/onedrive/sync/documents-and-library/view-sharepoint-files-in-file-explorer)
- [Remove Add shortcut to OneDrive from SharePoint sites (Microsoft Tech Community)](https://techcommunity.microsoft.com/t5/sharepoint/remove-quot-add-shortcut-to-onedrive-quot-from-sharepoint-sites/td-p/2065350)
- [Cancel Add shortcut to OneDrive (Microsoft Q&A)](https://learn.microsoft.com/en-us/answers/questions/5358091/cancel-add-shortcut-to-onedrive)
