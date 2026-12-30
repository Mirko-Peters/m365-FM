---
title: "Show File Extensions and Hidden Files in Windows 11"
summary: "Show file name extensions and hidden items in Windows 11 File Explorer through View and Show, plus what to know before you rename or delete files."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, powershell]
keypoints:
  - "In File Explorer select View, Show, then File name extensions."
  - "Use View, Show, Hidden items to see hidden files and folders."
  - "Renaming an extension does not convert the file into another format."
  - "Treat hidden and system items with care. Do not delete what you do not understand."
faq:
  - q: "How do I show file extensions in Windows 11?"
    a: "Open File Explorer, select View, then Show, and select File name extensions. Names then appear with endings such as .docx, .pdf or .exe."
  - q: "How do I see hidden files in Windows 11?"
    a: "In File Explorer select View, then Show, then Hidden items. Hidden files and folders appear, including folders such as AppData in your user profile."
  - q: "Can I change a file type by renaming the extension?"
    a: "No. Microsoft says renaming does not convert the file to another format or change anything except the name. To convert a file, open it in an app and save or export it in the format you want."
---
To show file extensions and hidden files in Windows 11, open **File Explorer**, select **View**, then **Show**, and select **File name extensions**. Open the same menu again and select **Hidden items**. A check mark shows that each option is on. Select it again to hide them.

## Show file name extensions

1. Open **File Explorer** from the taskbar, or press **Windows key + E**.
2. Select **View** on the toolbar.
3. Select **Show**.
4. Select **File name extensions**.

Extensions tell you what a file really is. A file called `invoice.pdf.exe` is a program, not a PDF. With extensions hidden, you might only see `invoice.pdf`. Do not open files like that.

## Show hidden files and folders

1. In File Explorer, select **View**, then **Show**.
2. Select **Hidden items**.

Your user folder contains hidden folders such as AppData, where many apps keep settings.

## Why these settings matter

Two files can have the same name and differ only in the ending, for example `report.docx` and `report.pdf`. With extensions visible, you pick the right one for an upload or an email.

Hidden items are useful when you look for an app's settings folder, an old profile file or a log. Turn the option off again when you are done, so that you do not move or delete something by accident.

To open a known hidden folder faster, type its path, such as `%appdata%`, into the address bar of File Explorer. This opens the folder even while hidden items are not shown (general experience).

## Common extensions

| Extension | File type |
|---|---|
| .docx, .doc | Word document |
| .xlsx, .xls | Excel workbook |
| .pptx, .ppt | PowerPoint presentation |
| .pdf | Portable Document Format |
| .csv, .txt | Plain data or text |
| .jpg, .png, .gif | Images |
| .mp4, .mp3 | Video and audio |
| .zip, .rar | Archives |
| .exe, .msi | Program and installer |

## Rename an extension with care

Changing `.jpg` to `.png` does not convert the picture. Only the name changes, and the file may stop opening with the expected app. To convert a file, save or export it from an app that supports the target format. To change which app opens a type, change the default app in Windows instead.

## Protected system files

In general experience, some system files stay hidden even when **Hidden items** is on. A separate option in the Folder Options dialog, **Hide protected operating system files (Recommended)**, controls them.

**Warning:** deleting, moving or renaming these files can stop Windows from starting. Leave the option on unless a trusted support instruction asks you to change it, and turn it back on right afterward.

## Use the command line

PowerShell can list hidden items without changing Explorer settings (general experience). Run this in the folder you want to check:

```
Get-ChildItem -Force
```

If a file stays hidden because it has the Hidden attribute, the `attrib` command can clear it:

```
attrib -h "C:\Folder\file.txt"
```

If the file also has the System attribute, you must clear that first or in the same command: `attrib -s -h "C:\Folder\file.txt"`. Use `/s` to include matching files in all subfolders, and add `/d` after `/s` to include folders too. Check the path twice before you press Enter. Use it only on your own files, never on a whole drive or the Windows folder, because it would expose system files to accidental deletion.

## If it doesn't work

- **A file is still missing.** Search the whole drive and check the Recycle Bin and your cloud folder. Files in OneDrive may be in another location than you expect, see [how to add OneDrive to File Explorer](https://www.m365.fm/community/u/mirko-p/blog/how-to-add-onedrive-to-file-explorer/).
- **The files are on a network share.** First make sure the drive is connected, see [how to map a network drive](https://www.m365.fm/community/u/mirko-p/blog/map-network-drive-windows-11/).
- **Folders look empty after a virus warning.** Run a security scan before you change attributes.

## Common mistakes

- **Deleting hidden folders to free space.** AppData holds app settings and profiles. Removing it can break apps and delete your data.
- **Removing the extension while renaming.** Rename only the part before the last dot.
- **Trusting the icon.** Read the extension instead, because it shows the file type.

If you need to document the setting for a colleague, [take a screenshot of the View menu](https://www.m365.fm/community/u/mirko-p/blog/how-to-take-screenshot-on-windows-11/).

## Sources

- [Microsoft Support: File Explorer in Windows](https://support.microsoft.com/en-us/windows/experience/fileexplorer/file-explorer-in-windows)
- [Microsoft Support: Common file name extensions in Windows](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/common-file-name-extensions-in-windows)
- [Microsoft Learn: attrib command](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/attrib)
