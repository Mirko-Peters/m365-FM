---
title: "How to Recover Deleted Emails in Outlook"
summary: "Recover deleted emails in Outlook from Deleted Items or Recoverable Items. Steps for new Outlook, classic Outlook and Outlook.com."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [outlook, outlook-web]
keypoints:
  - "First look in Deleted Items and Junk Email, then move the message back."
  - "In new Outlook, use Recover next to Recover items deleted from this folder."
  - "In classic Outlook, use Recover Deleted Items From Server on the Home tab."
  - "Outlook.com allows 30 days for recovery. Microsoft 365 work accounts have 14 days by default, and administrators can change this."
faq:
  - q: "Can I recover permanently deleted emails in Outlook?"
    a: "Often yes, for a limited time. Messages removed from Deleted Items or deleted with Shift+Delete go to a hidden Recoverable Items area. Use the recover option in Deleted Items, or ask your administrator."
  - q: "How long can I recover deleted emails?"
    a: "In Outlook.com, you can recover messages for 30 days after they leave Deleted Items. In Microsoft 365 work accounts, the default is 14 days, and your administrator can raise it to 30 days."
  - q: "Why is Recover Deleted Items From Server missing?"
    a: "Your account type probably does not support it. This is the case if you see a Trash folder instead of Deleted Items."
---
To recover a deleted email in Outlook, open **Deleted Items**, select the message and move it back to your inbox. If it is not there, use **Recover items deleted from this folder** in new Outlook or on Outlook.com, or **Recover Deleted Items From Server** in classic Outlook. Act quickly, because there is a time limit.

**Until you have found the message, do not empty Deleted Items or Junk Email.** Also avoid any command that purges the recoverable items list.

Check the Junk Email and Archive folders too. A missing message is not always a deleted one.

## New Outlook

**From Deleted Items or Junk Email:**

1. Open **Deleted Items** or **Junk Email**. If you cannot see the folders, select the **Show Navigation Pane** button.
2. Select the check box next to each message.
3. On the **Home** tab, select **Move** and choose a folder. You can also drag the items, or right-click and select **Restore**.

**If the message is no longer in Deleted Items:**

1. Open **Deleted Items**.
2. Next to **Recover items deleted from this folder**, select **Recover**.
3. Select the messages, then select **Restore** on the **Home** ribbon.
4. Select **Go back to deleted items**.

## Classic Outlook

**From Deleted Items or Junk Email:** select the messages, right-click, select **Move** and choose a folder. You can also use **Home** > **Move** or drag them.

**If they are no longer in Deleted Items:**

1. Make sure you are online and connected to the mail server.
2. Select **Deleted Items**.
3. On the **Home** tab, select **Recover Deleted Items From Server**.
4. Select the items, then **Restore Selected Items** and **OK**.

If you see **Trash** instead of Deleted Items, or the command is missing, your account does not support this method. Check with your email provider.

## Outlook.com in the browser

1. Open **Deleted Items**. If the message is there, select it and choose **Restore**.
2. If not, select **Recover items deleted from this folder** above the message list.
3. Restore what you need.

Outlook.com keeps these items recoverable for 30 days. In general experience, Outlook on the web for work accounts shows the same link, but your organization sets the period. This step needs a computer, because the mobile app cannot do it. Messages deleted from a child account cannot be recovered.

## Where restored messages appear

Messages recovered from the hidden Recoverable Items area appear in your **Inbox** or in **Deleted Items**, depending on the Outlook version. Check both folders, then move the message where you want it.

| Where the message was | Where to look |
| --- | --- |
| Deleted Items | Move it straight back to any mail folder |
| Removed from Deleted Items | Recover, then look in Inbox and Deleted Items |
| Junk Email | Move it to the Inbox |
| Archive | Open Archive and use Move to |

## Recover a deleted folder

In classic Outlook, expand **Deleted Items**, find the folder and drag it back to your folder list. This works only while the folder is still in Deleted Items. A permanently deleted folder cannot be restored as a folder, but you can recover its messages with the steps above.

## How long you have

Items go to Recoverable Items when you delete them from Deleted Items, empty that folder, or use **Shift+Delete**. How long they stay there depends on the account:

| Account | Deleted Items folder | After that, recoverable for |
| --- | --- | --- |
| Outlook.com (personal) | Emptied automatically after 30 days | 30 days |
| Microsoft 365 work or school | Set by your administrator, for example 30 days | 14 days by default, 30 days at most |
| POP or IMAP from another provider | Set by the provider | Often no recovery, ask the provider (general experience) |

Your organization may use different values. A legal hold can keep items longer.

Junk Email is different. Outlook deletes junk mail automatically, and you cannot recover it afterwards. Microsoft gives periods between 10 and 30 days, so check this folder first.

## If you still cannot find it

1. Search all folders. If search fails, read [Outlook search not working](https://www.m365.fm/community/u/mirko-p/blog/outlook-search-not-working-fix/).
2. Sort the list by date and remove any filter.
3. Check your rules, since one may have moved the message.
4. Look in the Archive folder. See [how to archive emails](https://www.m365.fm/community/u/mirko-p/blog/how-to-archive-emails-in-outlook/).
5. For a work account, contact your administrator. They may still be able to recover the message after your own recovery period has ended.

If neither you nor your administrator can find it, it most likely cannot be recovered.

Be careful with third-party recovery tools that ask for your password. Do not share it.

## Sources

- [Recover and restore deleted items in Outlook (Microsoft Support)](https://support.microsoft.com/en-us/outlook/mail/recover-and-restore-deleted-items-in-outlook)
- [Recover deleted items or email (Microsoft Support)](https://support.microsoft.com/en-us/office/recover-deleted-items-or-email-in-outlook-web-app-c3d8fc15-eeef-4f1c-81df-e27964b7edd4)
- [Email is missing from your Outlook.com inbox (Microsoft Support)](https://support.microsoft.com/en-us/outlook/email-is-missing-from-your-outlook-com-inbox)
- [Storage limits in Outlook.com (Microsoft Support)](https://support.microsoft.com/en-gb/outlook/storage-limits-in-outlook-com)
- [Change how long permanently deleted items are kept in Exchange Online (Microsoft Learn)](https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention)
