---
title: "Outlook Mailbox Full: How to Free Up Space"
summary: "Outlook mailbox full? Check storage, empty Deleted Items, remove large attachments and use cleanup tools in new Outlook, classic Outlook and the web."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [outlook, exchange-online]
keypoints:
  - "Empty Deleted Items first. Deleted mail still counts toward your storage until that folder is emptied."
  - "New Outlook shows usage per folder under Settings, Accounts, Storage."
  - "Classic Outlook has Mailbox Cleanup under File, Tools."
  - "Work mailboxes hold 2, 50 or 100 GB depending on the plan, and admins can set lower limits."
  - "Free Outlook.com accounts have 15 GB of mail storage, Microsoft 365 subscribers 100 GB."
faq:
  - q: "I deleted emails but the mailbox is still full. Why?"
    a: "Deleted messages move to Deleted Items and still count. Empty that folder. Swept messages also count until they are removed from Deleted Items. Large folders such as Sent Items are often overlooked."
  - q: "What happens when the mailbox is full?"
    a: "You cannot send or receive messages once you are over the limit, and people who write to you get an error saying your mailbox is full."
  - q: "Can I get more space?"
    a: "For a work account, ask your IT admin. For Outlook.com, a Microsoft 365 subscription raises the mailbox to 100 GB. Subscribers who reach 100 GB have to free up space."
---
If your Outlook mailbox is full, first check and empty **Deleted Items** and **Junk Email**, then remove the largest messages. In new Outlook, open **Settings**, **Accounts**, **Storage** to see which folders take the space. In classic Outlook, use **File**, **Tools**, **Mailbox Cleanup**. Deleted mail counts until it is permanently removed.

## Know your limit

| Account | Mail storage |
|---|---|
| Work or school: Business Basic, Standard, Premium, E3, E5 | 100 GB |
| Work or school: Office 365 E1, Exchange Online Plan 1 | 50 GB |
| Work or school: Office 365 F3, Exchange Online Kiosk | 2 GB |
| Shared mailbox without a license | 50 GB |
| Outlook.com, free | 15 GB |
| Outlook.com with Microsoft 365 | 100 GB |

Admins can set a lower limit for any work mailbox.

For Outlook.com, attachments also count toward your Microsoft cloud storage, which is shared with OneDrive. Free accounts have 5 GB of it. If you go over that limit, you cannot send or receive email either, even when the mailbox itself has room.

## Before you delete

**Permanent deletion can be impossible to undo.** For a limited time, you may still find items in new Outlook with **Recover** in **Deleted Items**, or in classic Outlook with **Recover Deleted Items From Server** on the **Home** tab. At work, your admin decides how long. A folder that was permanently deleted cannot be recovered. If you may need old mail, save it first with an [export to PST](https://www.m365.fm/community/u/mirko-p/blog/how-to-export-outlook-emails-to-pst/) and open the file to check it. In general experience, work mailboxes may also be under company retention rules.

## Step 1: empty Deleted Items and Junk Email

**Look through both folders before you empty them.** Emptying a folder deletes everything in it.

1. Empty **Deleted Items**.
2. Empty **Junk Email**.
3. Check **Sent Items**, which often holds large attachments.

You can also select a single message and press **Shift+Delete**, which deletes it permanently and skips Deleted Items. Use it only for mail you are sure you do not need.

## Step 2: find what is large

**New Outlook:**

1. Open **Settings**, then **Accounts**, then **Storage**.
2. Look at the space each folder uses.
3. Empty a folder, or delete only items older than 3, 6 or 12 months.

Check the folder name before you confirm, because this deletes permanently.

**Outlook.com:** The same kind of page is under **Settings**, **Account**, **Storage**.

**Classic Outlook:**

1. Select **File**, then **Tools**, then **Mailbox Cleanup**.
2. View the mailbox size and folder sizes.
3. Find items older than a date or larger than a size.
4. Empty **Deleted Items** or delete conflicts from the same window.

## Step 3: move attachments out

Sort or filter messages by size. Save large attachments to **OneDrive** or your computer, then delete the original email and remove it from **Deleted Items** too. For future mail, send links instead of files, as described in [attachment size limits](https://www.m365.fm/community/u/mirko-p/blog/outlook-attachment-too-large-size-limit/).

## Step 4: clean up senders

**Sweep** removes mail from a sender, keeps only their latest message, or removes mail older than 10 days. Use it for newsletters and notifications. Swept items still count until they also leave **Deleted Items**.

## Step 5: archive

Work accounts may have an online archive mailbox. Moving old mail there frees space in your main mailbox. Ask your admin if you have one. Admins who run into quota questions can read about [auto-expanding archives and mailbox quota](https://www.m365.fm/community/u/mirko-p/blog/exchange-auto-expanding-archive-delay-and-mailbox-quota/).

In classic Outlook, you can also archive to a .pst file with AutoArchive. That file sits on your PC, so include it in your backup. You cannot open it on your phone.

## Local file versus server mailbox

Classic Outlook can **compact** a data file to shrink it on disk: **File**, **Account Settings**, **Account Settings**, **Data Files**, select the file, **Settings**, then **Compact Now**. For Exchange or Outlook.com accounts, open **Advanced**, then **Outlook Data File Settings** first. This helps a large local file. It does not replace deleting mail on the server.

## If the warning stays

- Empty **Deleted Items** again after cleanup.
- In general experience, the storage figure can take some time to update, so close and reopen Outlook.
- Check the Archive folder and other subfolders. They count toward the same mailbox limit.
- Ask IT which limit your mailbox has and whether it can be raised.

After the cleanup, send a test message to yourself to confirm that sending and receiving work again.

While you are over the limit, messages sent to you are returned. Ask important senders to send again after you have made room.

## Common mistakes

- Cleaning the Inbox and ignoring Sent Items.
- Keeping a local .pst file as the only copy of your mail.
- Compacting the file and expecting the server quota to drop.

## Sources

- [Mailbox storage limits in Outlook (Microsoft Support)](https://support.microsoft.com/en-us/outlook/mailbox-storage-limits-in-outlook)
- [Exchange Online limits (Microsoft Learn)](https://learn.microsoft.com/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits)
- [Storage limits in Outlook.com (Microsoft Support)](https://support.microsoft.com/en-us/Outlook/storage-limits-in-outlook-com)
- [Manage my mailbox size in Outlook (Microsoft Support)](https://support.microsoft.com/en-us/outlook/manage-my-mailbox-size-in-outlook)
- [Reduce the size of your mailbox and Outlook data files (Microsoft Support)](https://support.microsoft.com/en-us/outlook/reduce-the-size-of-your-mailbox-and-outlook-data-files-pst-and-ost)
