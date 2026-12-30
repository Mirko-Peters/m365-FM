---
title: "How to Free Up Disk Space in Windows 11 (Safe Steps)"
summary: "Free up disk space in Windows 11 with Cleanup recommendations, temporary files, Storage Sense and OneDrive. The steps start with the safest."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, onedrive-files-on-demand]
keypoints:
  - "Open Settings, System, Storage, Cleanup recommendations to see what you can remove and how much space it frees."
  - "Storage Sense can remove temporary files and old Recycle Bin content automatically on the system drive."
  - "Removing the previous Windows installation frees space but ends the option to roll back."
  - "Deleted files stay in the Recycle Bin until you empty it."
  - "OneDrive Files On-Demand keeps placeholders on the PC instead of full copies."
faq:
  - q: "What can I safely delete to free up space in Windows 11?"
    a: "Start with the items in Cleanup recommendations, such as temporary files. Check the Downloads folder yourself, and remove apps you no longer use. Don't delete files from the Windows folder manually."
  - q: "Can I delete Windows.old?"
    a: "Yes, through Settings, System, Storage, Temporary files. After that you can't go back to the previous Windows version. Windows removes it automatically 10 days after an upgrade."
  - q: "Does Storage Sense delete my Downloads?"
    a: "Only if you set it to. Storage Sense has a separate option for files in Downloads that you haven't opened for a chosen time."
---
To free up disk space in Windows 11, open **Start** > **Settings** > **System** > **Storage** > **Cleanup recommendations**, select the items you no longer need and select **Clean up** in each section. Then turn on **Storage Sense**, remove unused apps and move large files to another drive or the cloud.

## 1. Use Cleanup recommendations

1. Go to **Settings** > **System** > **Storage** > **Cleanup recommendations**.
2. Look at the categories: **Temporary files**, **Large or unused files**, **Files synced to the cloud** and **Unused apps**.
3. Select only items that you recognize. **Large or unused files** can include your own documents and videos, so check each one. Windows shows how much space you get back.
4. Select **Clean up**.

## 2. Empty the Recycle Bin and check Downloads

Deleted files still use space until you empty the Recycle Bin. Check its contents first, then empty it. In File Explorer, sort **Downloads**, **Videos**, **Pictures** and **Music** by size to find the biggest files.

## 3. Turn on Storage Sense

1. Go to **Settings** > **System** > **Storage**.
2. Turn **Storage Sense** on and open its settings.
3. Choose how often it runs.
4. Set when it deletes files from the Recycle Bin and, if you want, from Downloads.

Storage Sense works on the system drive, usually C:. It applies per user. Check the Downloads option carefully, because people often keep important files there.

## 4. Remove apps you don't use

Large games and editing tools often take the most space. See [how to uninstall apps in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-uninstall-apps-windows-11/).

## 5. Move files off the drive

- Copy large files to an external drive or USB stick, check that they open, then delete the originals.
- To save new files elsewhere, go to **Settings** > **System** > **Storage** > **Advanced storage settings** > **Where new content is saved**.
- With OneDrive, **Files On-Demand** keeps small placeholders on the PC. In Storage Sense settings, you can also make cloud files online-only if you haven't opened them for a while. Files marked **Always keep on this device** stay local.

Check your cloud limit before you move data there. See [OneDrive storage limits and how to free up space](https://www.m365.fm/community/u/mirko-p/blog/onedrive-storage-limits-check-usage-free-up-space/).

## 6. Remove the previous Windows version

After an upgrade, Windows keeps the old system for a short time.

1. Go to **Settings** > **System** > **Storage** > **Temporary files**.
2. Select **Previous version of Windows**. The wording can differ slightly between versions.
3. Select **Remove files**.

**Warning:** This deletes the `Windows.old` folder. You can't roll back to the earlier version afterwards, and this can't be undone. Copy any files you still need from that folder first. You need administrator rights. Windows deletes the folder automatically after 10 days.

## Risk of each step

| Step | Risk |
|---|---|
| Cleanup recommendations, temporary files | Low |
| Empty Recycle Bin | Deleted files are gone |
| Uninstall apps | App settings and data may be lost |
| Move files to another drive or cloud | Low if you verify the copy |
| Remove previous Windows version | No rollback |

## If the drive is still full

- **Low disk space error returns.** Microsoft notes that the Temp folder can fill with Microsoft Store app files. Under **Settings** > **System** > **Troubleshoot** > **Other troubleshooters**, run **Windows Store Apps**. Then press **Windows + R** and run `wsreset.exe` to clear the Store cache. Next, run **Windows Update** in the same list of troubleshooters. Restart the PC.
- **Another drive is full.** Go to **Storage** > **Advanced storage settings** > **Storage used on other drives**.
- **Free space drops for no clear reason.** Run a scan with **Windows Security**. Malware can use up space.
- **A feature update needs more room.** You can use an external drive for the update when Windows offers it.
- **The C: drive is simply too small.** You may be able to [resize partitions](https://www.m365.fm/community/u/mirko-p/blog/how-to-partition-a-drive-windows-11/), but back up first.

## Common mistakes

- Deleting files from `C:\Windows` or `Program Files` manually.
- Removing `Windows.old` on the day of an upgrade, before you know that everything works.
- Using third-party "cleaner" or registry tools. They are not needed for these steps.
- Moving files to another partition on the same disk and treating them as a backup.

## Sources

- [Free up drive space in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/free-up-drive-space-in-windows)
- [Manage drive space with Storage Sense (Microsoft Support)](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/manage-drive-space-with-storage-sense)
- [Delete your previous version of Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/deployment/install-upgrade/delete-your-previous-version-of-windows)
- [Disk cleanup in Windows (Microsoft Support)](https://support.microsoft.com/en-au/windows/disk-cleanup-in-windows-8a96ff42-5751-39ad-23d6-434b4d5b9a68)
