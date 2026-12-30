---
title: "How to Zip and Unzip Files in Windows 11"
summary: "Zip and unzip files in Windows 11 with File Explorer or PowerShell, which archive formats work, and the limits for passwords and very large files."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, powershell]
keypoints:
  - "Right-click the files, choose Show more options, Send to, Compressed (zipped) folder."
  - "To unzip, right-click the archive and select Extract All."
  - "Windows 11 version 24H2 opens ZIP, RAR, 7z and TAR, and creates 7z and TAR through Compress to. Encrypted archives do not work."
  - "PowerShell has Compress-Archive and Expand-Archive, with a 2 GB file limit for compression."
faq:
  - q: "How do I zip a file in Windows 11?"
    a: "Right-click the file or folder, select Show more options, then Send to, then Compressed (zipped) folder. A zip file with the same name appears in the same folder."
  - q: "Can Windows 11 open 7z and RAR files?"
    a: "Microsoft says Windows 11 version 24H2 supports ZIP, RAR, 7z and TAR archives. It does not support encrypted archives, so password-protected files need another app."
  - q: "Can I password protect a zip file in Windows 11?"
    a: "The built-in tools do not handle encrypted archives. Microsoft suggests non-Microsoft apps such as 7-Zip or WinRAR for that. For Office files, you can also protect the document itself with a password."
---
Windows 11 can zip and unzip normal zip files without extra software. To zip, select the files in File Explorer, right-click, choose **Show more options**, then **Send to** and **Compressed (zipped) folder**. To unzip, right-click the zip file and select **Extract All**, choose a folder and follow the instructions.

## Zip files or a folder

1. Open **File Explorer** and find the items.
2. To zip several, hold **Ctrl** and select each one.
3. Right-click a selected item.
4. Select **Show more options**, then **Send to**, then **Compressed (zipped) folder**.
5. To change the name, right-click the new file and select **Rename**.

The originals stay where they are.

## Create a 7z or TAR archive

Windows 11 version 24H2 can also create 7z and TAR archives from the right-click menu. Right-click the file or folder and point to **Compress to**, then choose a format. **Additional options** opens more choices, such as the compression level. If you do not see **Compress to**, use the steps above. Choose ZIP when you send files to other people, because Microsoft names 7z, RAR and TAR support only for version 24H2.

## Unzip files

1. Right-click the zip file.
2. Select **Extract All**.
3. Pick a destination and follow the instructions.

To take out only one item, open the zip file like a folder and drag the item to another place. Extract everything before you run a program from an archive, because programs often need the other files next to them.

## Add files to an existing zip

Drag the new files onto the zipped folder.

## Formats and limits

| Topic | What to expect |
|---|---|
| ZIP | Supported |
| 7z, TAR | Open and create in Windows 11 version 24H2 |
| RAR | Open only, in Windows 11 version 24H2 |
| Password-protected or encrypted archives | Not supported; use an app such as 7-Zip or WinRAR |
| JPEG and other compressed files | Get only a little smaller |

Be careful with encrypted files. Microsoft warns that encrypted files added to a zipped folder are unencrypted when extracted, which can expose sensitive data. To protect a spreadsheet itself, see [how to password protect an Excel file](https://www.m365.fm/community/u/mirko-p/blog/how-to-password-protect-an-excel-file/).

## Zip and unzip with PowerShell

Compress a folder:

```
Compress-Archive -Path C:\Reference -DestinationPath C:\Archives\Draft.zip
```

Use `C:\Reference\*` if you want the contents without the top folder. Add `-Update` to add newer files to an existing archive. `-Force` replaces an existing archive, and its old content is lost.

Extract an archive:

```
Expand-Archive -Path C:\Archives\Draft.zip -DestinationPath C:\Restore
```

`Expand-Archive` creates the destination folder if needed. It does not overwrite existing files unless you add `-Force`. With `-Force`, files of the same name in the target folder are replaced.

Two limits matter. `Compress-Archive` ignores hidden files and folders, and the maximum file size it can handle is 2 GB. Check the result before you delete any originals. To see which files are hidden, [show hidden files in File Explorer](https://www.m365.fm/community/u/mirko-p/blog/how-to-show-file-extensions-and-hidden-files-windows-11/).

## When zipping helps

A zip file keeps many items together, so you can attach or upload one file instead of dozens.

Before you send the archive, open it once and check that all files are inside. After you extract a download, delete the zip file only when you have confirmed that the extracted files open.

## If it doesn't work

- **Extract All is missing.** Check that the file really ends in `.zip`, and look under **Show more options** too.
- **You get a password prompt or an error.** The archive is probably encrypted. Use a tool that supports encryption.
- **The archive seems damaged.** Download or copy it again.
- **The zip is still too big to email.** Share it through cloud storage instead, such as [OneDrive in File Explorer](https://www.m365.fm/community/u/mirko-p/blog/how-to-add-onedrive-to-file-explorer/).

## Common mistakes

- **Opening files inside the zip and saving them there.** Extract first and then edit.
- **Extracting unknown archives.** Only open archives from senders you trust, and scan them.
- **Deleting originals too early.** Open the zip and check the contents first.

## Sources

- [Microsoft Support: Zip and unzip files](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/zip-and-unzip-files)
- [Microsoft Learn: What's new in Windows 11, version 24H2](https://learn.microsoft.com/en-us/windows/whats-new/whats-new-windows-11-version-24h2)
- [Microsoft Learn: Compress-Archive](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.archive/compress-archive?view=powershell-7.6)
- [Microsoft Learn: Expand-Archive](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.archive/expand-archive?view=powershell-7.6)
