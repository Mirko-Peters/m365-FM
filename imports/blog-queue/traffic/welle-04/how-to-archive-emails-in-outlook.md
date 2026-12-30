---
title: "How to Archive Emails in Outlook (and Find Them)"
summary: "Archive emails in new Outlook, classic Outlook and on the web, find them again, and set up AutoArchive in classic Outlook. Also explains storage limits."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [outlook, outlook-web]
keypoints:
  - "To archive, select the message and select Archive. In classic Outlook you can also press Backspace."
  - "Archived messages move to the Archive folder and stay searchable."
  - "Archiving does not reduce your mailbox size."
  - "AutoArchive works in classic Outlook only, not in new Outlook."
faq:
  - q: "Where do archived emails go in Outlook?"
    a: "They move to the Archive folder in your folder list. You can open it like any other folder, and the messages also appear in search."
  - q: "How do I unarchive an email in Outlook?"
    a: "Open the Archive folder, select the message, use Move to and choose your Inbox or another folder."
  - q: "Does archiving free up mailbox space?"
    a: "No. The Archive folder is part of your mailbox. To free space, delete mail you do not need or use an online archive if your organization offers one."
---
To archive an email in Outlook, select it and select **Archive**. In classic Outlook, this is **Home** > **Archive**, and the **Backspace** key does the same. The message moves to the **Archive** folder, where you can still open and search it. Archiving does not delete anything.

Archiving is a good way to empty your inbox without losing information. It suits messages you have dealt with but may need again, such as confirmations, project updates or answers from colleagues. You do not need to decide on a folder for each one.

## Archive in new Outlook

1. Select the message.
2. Select **Archive** on the toolbar.
3. Check the short notice. It confirms the action and offers **Undo**.

To archive several messages, hold **Ctrl** and click each one, then select **Archive** on the **Message** tab.

## Archive in classic Outlook

1. Select one or more messages.
2. Select **Home** > **Archive**, or press **Backspace**.

Be careful with the **Backspace** key. If messages seem to disappear while you work in the list, look in the Archive folder.

## Archive in Outlook on the web

1. Select one or more messages.
2. Right-click and select **Archive**, or select **Archive** on the toolbar.

## Find and restore archived mail

Open **Archive** in your folder list, or use the search box. To bring a message back on the web, select it in the Archive folder, select **Move to** and choose a folder such as Inbox. In general experience, the desktop versions work the same way with the **Move** command, or you can drag the message.

Microsoft 365, Outlook.com and Exchange accounts have a built-in Archive folder that cannot be deleted. For Microsoft 365 and Exchange accounts, you also cannot change its location. With POP or IMAP accounts, you can create an Archive folder or choose an existing one. Company retention policies also apply to archived mail.

## Archive folder, online archive or file

| Option | What it is | Frees mailbox space |
| --- | --- | --- |
| Archive folder | A normal folder in your mailbox | No |
| Online Archive | A Microsoft 365 feature for organizations | Yes |
| Archive to a .pst file | A file on your computer, classic Outlook | Yes, mail moves out of the mailbox into the file |

If your mailbox is full, the Archive button will not help. Delete large messages or ask your IT team about Online Archive.

## Archive older mail manually in classic Outlook

**Read this first:** this method moves messages out of your mailbox into a .pst file on this computer. In general experience, they then no longer appear on your phone or on the web. The file may become the only copy, so include it in your backup.

1. Select **File** > **Info** > **Tools** > **Clean up old items**.
2. Select **Archive this folder and all subfolders** and choose the folder.
3. Under **Archive items older than**, enter a date.
4. Select **OK**.

The command may be missing if your profile connects to an Exchange server or your organization has a retention policy.

## Set up AutoArchive in classic Outlook

AutoArchive moves old items to a .pst file on a schedule, so the backup advice above applies here too.

1. Select **File** > **Options** > **Advanced**.
2. Under **AutoArchive**, select **AutoArchive Settings**.
3. Turn on **Run AutoArchive every n days** and enter the number of days.
4. Under the cleanup options, choose **Move old items to** if you want to keep the mail.
5. Check the other options before you select **OK**.

**Warning:** the option **Permanently delete items** removes old items without an archive copy. **Delete expired items** also deletes mail and is off by default. **Apply these settings to all folders now** changes every folder at once.

For one folder, right-click it, select **Properties** and open the **AutoArchive** tab.

AutoArchive is not available in new Outlook. It may also be unavailable with an Exchange account or where your organization has a retention policy.

To stop it, open the same settings and clear the **Run AutoArchive every n days** box.

## If archiving does not work

- **The message is gone but not in Archive.** In new Outlook, use **Undo** in the notice if it is still shown, or check Deleted Items. See [how to recover deleted emails](https://www.m365.fm/community/u/mirko-p/blog/how-to-recover-deleted-emails-in-outlook/).
- **Search does not find archived mail.** Search all folders, and read [Outlook search not working](https://www.m365.fm/community/u/mirko-p/blog/outlook-search-not-working-fix/).
- **AutoArchive settings are missing.** You are probably in new Outlook, or your organization controls retention.
- **You want sorting, not just clearing.** Use folders or rules instead.

## Sources

- [Archive in Outlook for Windows (Microsoft Support)](https://support.microsoft.com/outlook/mail/archive-in-outlook-for-windows)
- [Archive messages (Microsoft Support)](https://support.microsoft.com/en-us/office/archive-messages-ba83768c-f33f-4160-8e53-00da23232ca1)
- [Archive items manually (Microsoft Support)](https://support.microsoft.com/en-US/Outlook/archive-items-manually)
- [AutoArchive settings explained (Microsoft Support)](https://support.microsoft.com/en-us/outlook/autoarchive-settings-explained)
- [Organize your inbox in Outlook on the web (Microsoft Support)](https://support.microsoft.com/en-us/outlook/organize-your-inbox-with-archive-sweep-and-other-tools-in-outlook-on-the-web)
