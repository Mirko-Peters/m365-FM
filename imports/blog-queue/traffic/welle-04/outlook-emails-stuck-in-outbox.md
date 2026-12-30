---
title: "Outlook Emails Stuck in Outbox: How to Send Them"
summary: "Emails stuck in the Outlook Outbox? Turn on Work Offline, move or delete the message, shrink large attachments and reconnect. Steps for each version."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [outlook, outlook-web]
keypoints:
  - "In classic Outlook, select Send/Receive, Work Offline, then open the Outbox and move or delete the message."
  - "Large attachments are a common cause. Remove them and share a link instead."
  - "If Work Offline is highlighted, you are disconnected. Turn it off and select Send All."
  - "Check your password, connection and mailbox storage if several messages wait."
faq:
  - q: "Why is my email stuck in the Outbox?"
    a: "Common causes are an attachment that is too large, Outlook working offline, a changed password, no internet connection or a full mailbox."
  - q: "How do I delete an email stuck in the Outlook Outbox?"
    a: "Select Send/Receive, Work Offline, open the Outbox, select the message and press Delete. Copy any text you need first. Then turn Work Offline off again."
  - q: "What is the attachment size limit for sending?"
    a: "It depends on the account. Outlook.com does not send attachments over 25 MB. Classic Outlook allows 20 MB in total for internet accounts such as POP and IMAP. Microsoft 365 work accounts send messages up to 35 MB by default. An on-premises Exchange server has a default of 10 MB. Administrators can change the last two limits."
---
To free an email stuck in the Outbox in classic Outlook, select **Send/Receive** > **Work Offline**, open the **Outbox**, then delete the message or drag it to **Drafts**. Remove a large attachment, select **Work Offline** again to reconnect, and send. In other versions, open the message, remove or replace the large attachment and check your connection.

Start with the simple checks. A message may be waiting only because you are offline, or because the connection dropped while it was being sent. If a large message is stuck, look at its attachments first.

## Quick checks

1. **Connection:** open a website in your browser.
2. **Offline mode, classic Outlook:** on the **Send/Receive** tab, a highlighted **Work Offline** button means you are disconnected. Select it until it is no longer highlighted, then select **Send All**.
3. **Password:** if you changed it recently, update it in Outlook. New Outlook asks you to sign in again when you select the account and **Continue**.
4. **Storage:** a full mailbox or full Microsoft cloud storage blocks sending.

## Classic Outlook: remove the stuck message

Working offline stops Outlook from trying to send while you change the message. If you still need the text, drag the message to Drafts instead of deleting it.

1. Select **Send/Receive** > **Work Offline**.
2. Open the **Outbox**.
3. Select the message and press **Delete**, or drag it to **Drafts**.
4. If you kept it, open it in Drafts and delete the attachment.
5. Select **Send/Receive** > **Work Offline** again to go back online.
6. Send the message again.

**If Outlook says it is sending the message** and you cannot move it, close Outlook. Start it again and repeat steps 2 and 3.

If Outlook will not close, you can end it by force. This can lose unsaved work, so save open drafts first. Press **Ctrl+Alt+Delete**, open Task Manager and end Outlook (`outlook.exe`) on the **Processes** tab.

To let Outlook send as soon as it connects, select **File** > **Options** > **Advanced** and turn on **Send immediately when connected**.

## New Outlook

1. Open the **Outbox** and check the oldest message first.
2. Remove any large attachment and add a smaller file or a link.
3. Send it again.
4. Update your password if prompted.

## Outlook.com and Outlook on the web

1. Look in **Drafts** and **Outbox** for the message.
2. If an attachment is over 25 MB, remove it. Upload the file to OneDrive and add a link.
3. If your mailbox is full, open **Junk Email** and move any good messages out first. Emptying the folder deletes everything in it. Then right-click **Junk Email**, choose **Empty folder** and try again.

## Fix the attachment problem

The limit depends on the account, not only on the app:

| Account | Limit named by Microsoft |
| --- | --- |
| Outlook.com | 25 MB. Another Microsoft page names 20 MB, so stay below 20 MB |
| POP or IMAP account in classic Outlook | 20 MB for all attachments together |
| Microsoft 365 work account | 35 MB per message by default, 1 to 150 MB if the administrator changes it |
| Exchange server run by your company | 10 MB by default, set by the administrator |

A message sent outside Microsoft 365 grows by about a third because of encoding. A file just under the limit can therefore still fail.

| Situation | What to do |
| --- | --- |
| File over your limit | Upload it to OneDrive and send a link |
| Many large photos | Send fewer per message, or share a folder |
| Recipient rejects the size | Use a link, since their limit may be lower |

## If it still does not send

- Read any non-delivery message. It names causes such as an invalid address, a full recipient mailbox or a server issue.
- Remove your signature and send again. In general experience, a signature with large images can cause trouble. See [how to change your signature](https://www.m365.fm/community/u/mirko-p/blog/how-to-change-signature-in-outlook/).
- Do not remove the whole account or profile as the first step.
- Send the same text from the web version. If that works, the problem is in the desktop app.
- A new Outlook.com account has a low sending limit that rises over time.
- If you also get no new mail, read [Outlook not receiving emails](https://www.m365.fm/community/u/mirko-p/blog/outlook-not-receiving-emails-fix/).

Check that the message is not simply waiting for a later time. In general experience, a message with delayed delivery in classic Outlook waits in the Outbox until then. See [how to schedule an email](https://www.m365.fm/community/u/mirko-p/blog/how-to-schedule-an-email-in-outlook/).

## Sources

- [Fix messages that are stuck in the Outbox (Microsoft Support)](https://support.microsoft.com/en-US/Outlook/fix-messages-that-are-stuck-in-the-outbox)
- [Outlook email stuck (Microsoft Support)](https://support.microsoft.com/outlook/outlook-email-stuck)
- [Attachment size exceeds the allowable limit (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/outlook/message-body/attachment-size-exceeds-the-allowable-limit-error)
- [Exchange Online limits (Microsoft Learn)](https://learn.microsoft.com/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits)
- [Can't send or receive email in Outlook.com (Microsoft Support)](https://support.microsoft.com/en-us/outlook/can-t-send-or-receive-email-in-outlook-com)
