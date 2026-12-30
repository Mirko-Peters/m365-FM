---
title: "Outlook Not Receiving Emails: How to Fix It"
summary: "Outlook not receiving emails? Check storage, Junk and Other folders, filters, rules, blocked senders, sync and your password, in a safe order."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [outlook, outlook-web]
keypoints:
  - "Check mailbox and cloud storage first. When full, incoming mail is returned to senders."
  - "Look in Junk Email, the Other tab, Archive and Deleted Items."
  - "Rules, filters, forwarding and blocked senders can hide or divert mail."
  - "If nothing new arrives at all, check your connection, password and sync."
faq:
  - q: "Why am I not receiving emails in Outlook?"
    a: "Common causes are a full mailbox or cloud storage, mail filtered to Junk Email or the Other tab, a rule or forwarding setting, a blocked sender, a changed password or a sync problem."
  - q: "Why am I not receiving emails from one person?"
    a: "Check Junk Email and your blocked senders list, then your rules. Ask the sender whether they got a delivery error message."
  - q: "Can I get back emails that bounced while my mailbox was full?"
    a: "No. Microsoft states that messages sent while storage was full are bounced and cannot be recovered. Ask the sender to send them again."
---
If Outlook is not receiving emails, first check that your mailbox and Microsoft cloud storage are not full. Then look in **Junk Email**, the **Other** tab, **Archive** and **Deleted Items**. Next, check filters, rules, forwarding and blocked senders. If nothing arrives at all, check your internet connection, password and sync.

In general experience, two tests help. Send a message to yourself from another account, and sign in to the web version. If the mail shows there but not in the desktop app, the problem is on your computer.

## 1. Check your storage

A full mailbox stops mail. Incoming messages bounce back to the sender, and they must send them again after you free space. On Outlook.com, full Microsoft cloud storage also blocks email, even when the mailbox itself has room.

In Outlook.com, check usage under **Settings** > **Account** > **Storage**. Deleted Items counts toward your quota too.

**Before you delete:** look through Deleted Items and save what you need. Emptying a folder removes everything in it, and you can recover the messages only for a limited time, if at all. Then delete large or old messages and empty Deleted Items.

## 2. Look in the other places

- **Junk Email:** open the folder. In Outlook.com, select the message and choose **Report** > **Not junk**. Junk is deleted automatically. In Outlook.com it cannot be recovered afterward. Microsoft gives periods between 10 and 30 days, so check soon.
- **Other tab:** with Focused Inbox, mail can appear there. Right-click or select the message and move it to Focused.
- **Deleted Items and Archive:** the message may have been moved by accident. See [how to recover deleted emails](https://www.m365.fm/community/u/mirko-p/blog/how-to-recover-deleted-emails-in-outlook/).
- **Filters and sorting:** select **Filter** above the list and choose **All**, then sort by date.

## 3. Check rules, forwarding and blocks

1. Open your inbox rules and turn off any rule that moves or deletes the missing mail. In new Outlook, they are under **File** > **Settings** > **Mail** > **Rules**. In classic Outlook, select **File** > **Info** > **Manage Rules & Alerts**. On the web, select **Settings** > **Mail** > **Rules**.
2. In Outlook.com, check whether email forwarding is turned on.
3. Open your blocked senders list and remove anyone you want to hear from. In new Outlook and on the web, this is under **Settings** > **Mail** > **Junk email**. In classic Outlook, open **Junk E-mail Options** from the **Junk** or **Block** menu on the **Home** tab.
4. Add important senders to your safe senders list.

## 4. Check connection, password and sync

1. Open a browser and load a website such as bing.com. If it fails, fix the network first.
2. If you changed your password, new Outlook needs it too. Select the account name, select **Continue** in the prompt and enter the new password. Some providers require an app password.
3. In new Outlook, select the **Sync** button on the **View** tab. This button is not available for third-party accounts such as Gmail, Yahoo or iCloud.
4. In classic Outlook, look at the **Send/Receive** tab. If **Work Offline** is highlighted, select it to reconnect.
5. You can also select **Send/Receive** > **Send/Receive All Folders** in classic Outlook.

## Quick guide by symptom

In general experience, this is where to look first for each symptom:

| Symptom | Check first |
| --- | --- |
| No new mail at all | Storage, connection, password, offline mode |
| One sender missing | Junk, blocked list, rules |
| Mail on web but not desktop | Sync, offline mode, profile |
| Mail arrives in odd folders | Rules, Focused Inbox |

## If it still does not work

- Ask the sender for the delivery error they received. It often names the reason, such as a full mailbox or an invalid address.
- For Outlook.com, a mailbox can be closed after a year without sign-in, and its mail is deleted. Unusual sign-in activity can also temporarily block an account.
- For work accounts, ask your IT team to trace the message. They can see whether it reached the organization.
- Before you remove an account, check where its mail is stored. With POP accounts, mail may exist only on your computer, so back it up first.
- If classic Outlook does not start correctly, read [Outlook will not start or opens the wrong profile](https://www.m365.fm/community/u/mirko-p/blog/outlook-will-not-start-or-opens-wrong-profile-fixes/).

## Sources

- [Can't send or receive email in Outlook.com (Microsoft Support)](https://support.microsoft.com/en-us/outlook/can-t-send-or-receive-email-in-outlook-com)
- [I can't send or receive messages in Outlook (Microsoft Support)](https://support.microsoft.com/en-us/outlook/i-can-t-send-or-receive-messages-in-outlook)
- [Email is missing from your Outlook.com inbox (Microsoft Support)](https://support.microsoft.com/en-us/outlook/email-is-missing-from-your-outlook-com-inbox)
- [Storage limits in Outlook.com (Microsoft Support)](https://support.microsoft.com/en-gb/outlook/storage-limits-in-outlook-com)
- [Fix messages that are stuck in the Outbox (Microsoft Support)](https://support.microsoft.com/en-US/Outlook/fix-messages-that-are-stuck-in-the-outbox)
