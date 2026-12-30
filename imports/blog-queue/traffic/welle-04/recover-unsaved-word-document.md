---
title: "How to Recover an Unsaved Word Document"
summary: "Recover an unsaved Word document with File, Info, Manage Document, Recover Unsaved Documents. Also AutoRecover folders, Mac steps and prevention."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [word, onedrive]
keypoints:
  - "In Word for Windows, go to File, Info, Manage Document, Recover Unsaved Documents and open your file."
  - "Then use Save As right away, because the recovered copy is only stored temporarily."
  - "Check the AutoRecover and UnsavedFiles folders under your user profile, and search for .asd and .wbk files."
  - "On a Mac, open the AutoRecovery folder with Go To Folder, because the folder is hidden."
  - "Keep AutoRecover on with a short interval, or save to OneDrive or SharePoint so that AutoSave works."
faq:
  - q: "How do I recover a Word document I closed without saving?"
    a: "Open Word and go to File, Info, Manage Document, Recover Unsaved Documents. Select your file and open it, then save it with Save As. If the document was saved earlier, look under Manage Document for the version marked as closed without saving."
  - q: "Where are unsaved Word files stored?"
    a: "On Windows, check C:\\Users\\<UserName>\\AppData\\Local\\Microsoft\\Office\\UnsavedFiles and C:\\Users\\<UserName>\\AppData\\Roaming\\Microsoft\\Word. On a Mac, the AutoRecovery folder sits inside the Word container in your Library folder."
  - q: "Can I recover a Word document that was never saved?"
    a: "Often, but not always. It depends on whether AutoRecover saved a copy before Word closed. Try Recover Unsaved Documents first, then search for .asd files. If neither shows anything, there may be no copy on the computer."
---
To recover an unsaved Word document on Windows, open Word and go to **File** > **Info** > **Manage Document** > **Recover Unsaved Documents**. Select your file, select **Open**, then use **Save As** immediately. If it is not listed, search for AutoRecover files with the **.asd** extension. On a Mac, check the hidden **AutoRecovery** folder.

Follow the sections in order. Recovery depends on whether [Word](https://www.m365.fm/entity/word/) saved a temporary copy before it closed.

## 1. Restart Word and look for Document Recovery

Word looks for AutoRecover files when it starts.

1. Save any other open documents, close Word and open it again.
2. If the **Document Recovery** pane appears, check the date and time under each file.
3. Open the newest version.
4. Save it with **File** > **Save As** as a .docx file.

Some versions show a message bar saying that this is a recovered file stored temporarily. Select **Save**. If Word asks whether to remove recovered files, keep them until you have saved what you need.

## 2. Use Recover Unsaved Documents

1. Open Word.
2. Go to **File** > **Info** > **Manage Document**.
3. Select **Recover Unsaved Documents**.
4. Choose the file and select **Open**.
5. In the bar at the top, select **Save As**.

If you had saved the file before and then closed without saving your latest edits, open that file. Under **File** > **Info**, look for an entry labeled **when I closed without saving**. Open it and select **Compare** first to check the differences. **Restore** overwrites the version you saved before, so make a copy of that file if you may still need it.

## 3. Search the recovery folders on Windows

Paste these paths into File Explorer and replace `<UserName>` with your account name:

- `C:\Users\<UserName>\AppData\Local\Microsoft\Office\UnsavedFiles`
- `C:\Users\<UserName>\AppData\Roaming\Microsoft\Word`

You can also select **Start** and search for these patterns:

| Pattern | What it is | How to open |
|---|---|---|
| `*.asd` | AutoRecover file | **File** > **Open** > **Browse**, set file type to **All Files** |
| `*.wbk` | Backup copy | Double-click a file named "Backup of ..." |
| `*.tmp` or `~` | Temporary file | Check the date and time, then open from the folder |

Backup files exist only if **Always create backup copy** was turned on under **File** > **Options** > **Advanced**, in the **Save** section.

## 4. Check the Recycle Bin and cloud bins

If the file was saved and then deleted, look in the Windows **Recycle Bin** and restore it. For files in OneDrive, SharePoint or Teams, check the recycle bin there. See [how to recover deleted files from OneDrive](https://www.m365.fm/community/u/mirko-p/blog/how-to-recover-deleted-files-from-onedrive/).

## Recover on a Mac

1. Open **Finder**.
2. Select **Go** > **Go To Folder**, or press **Shift+Command+G**.
3. Enter `/Users/<username>/Library/Containers/com.Microsoft.Word/Data/Library/Preferences/AutoRecovery`, with your own user name.
4. Open the file you find and save it under a new name.

If you closed a document and selected **Don't Save**, Word for Mac deletes its AutoRecover file. Saving manually also removes earlier AutoRecover files.

## If nothing shows up

- Search for part of the document name from **Start**. It may be saved in an unexpected folder.
- Check your email sent items and Teams chats for a copy you shared.
- If the file exists but is damaged, on a Mac use **File** > **Open** and the **Recover Text** option. If you need to, first turn on **Confirm file format conversion at Open** under **Word** > **Preferences** > **General**.
- If neither Word nor the search finds a copy, the text was probably never saved on the computer. The steps in this article cannot recover it.

## Prevent the next loss

1. On Windows, open **File** > **Options** > **Save**.
2. Keep **Save AutoRecover information every x minutes** turned on. Microsoft recommends five minutes or less.
3. Also keep **Keep the last autorecovered version if I close without saving** turned on.
4. On a Mac, open **Word** > **Preferences** > **Save** and set the interval under **Save AutoRecover info**.
5. Save new documents to OneDrive or SharePoint and keep **AutoSave** on.

If OneDrive does not sync, see [OneDrive not syncing fixes](https://www.m365.fm/community/u/mirko-p/blog/onedrive-not-syncing-fix/).

## Common mistakes

- Opening a recovered file and closing it again without saving.
- Treating AutoRecover as a backup. It is meant for crashes and does not replace saving.
- Searching only the Documents folder.
- Choosing the option to remove recovered files before checking them.

## Sources

- [How to recover unsaved Word documents (Microsoft Learn)](https://learn.microsoft.com/office/troubleshoot/word/recover-lost-unsaved-corrupted-document)
- [Recover an earlier version of a Word file (Microsoft Support)](https://support.microsoft.com/article/66b112fb-d2c0-8f40-a0be-70a367cc4c85)
- [Recover your Word files and documents (Microsoft Support)](https://support.microsoft.com/topic/5851ef9c-dcd6-4c42-9364-ad3416d8497d)
- [Help protect your files in case of a crash (Microsoft Support)](https://support.microsoft.com/en-us/office/collab-files/help-protect-your-files-in-case-of-a-crash)
- [Recover files in Office for Mac (Microsoft Support)](https://support.microsoft.com/office/recover-files-in-office-for-mac-6c6425b1-6559-4bbf-8f80-4f038402ff02)
