---
title: "Outlook Attachment Too Large: Size Limits and Fixes"
summary: "Outlook says the file is bigger than the server allows? See the attachment size limits and send large files with a OneDrive link instead."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [outlook, exchange-online]
keypoints:
  - "The quickest fix is to upload the file to OneDrive or SharePoint and send a link instead of the file."
  - "The Outlook app allows 20 MB for internet accounts such as Gmail and 10 MB by default for Exchange Server accounts."
  - "On the Outlook.com website, a whole email can be up to 25 MB."
  - "Exchange Online mailboxes default to 35 MB for sending, and admins can set up to 150 MB."
  - "Email encoding makes files grow on the way, and the recipient's server has its own limit."
faq:
  - q: "What is the maximum attachment size in Outlook?"
    a: "It depends on the account and the app. The Outlook app uses 20 MB for internet accounts and 10 MB by default for Exchange Server accounts. The Outlook.com website allows 25 MB per email. Exchange Online mailboxes send up to 35 MB by default, and admins can set 1 MB to 150 MB."
  - q: "Why is my file under the limit but still rejected?"
    a: "The limit covers the whole email, and encoding can add about a third to the size. The recipient's server may also accept less than yours."
  - q: "Does zipping a file help?"
    a: "It can, if the file compresses well. Photos, videos and many modern Office files are already compressed."
---
If Outlook says your attachment is too large, upload the file to **OneDrive** and send a link: select **Attach File**, pick the file from your cloud storage and choose **Send a link**. The Outlook app allows 20 MB for internet accounts such as Outlook.com or Gmail, and 10 MB by default for Exchange Server accounts.

## The error

The message usually reads: "The file you're attaching is bigger than the server allows. Try putting the file in a shared location and sending a link instead." It means the file is over the limit of your account or of the mail server.

## Size limits at a glance

| Where | Limit |
|---|---|
| Internet accounts in the Outlook app (POP, IMAP, Outlook.com, Gmail) | 20 MB |
| Outlook.com website, whole email | 25 MB |
| Exchange Server account, default | 10 MB |
| Exchange Online mailbox, default send limit | 35 MB |
| Exchange Online mailbox, default receive limit | 36 MB |
| Highest limit an Exchange Online admin can set | 150 MB |
| Exchange Online, message that leaves Microsoft's datacenters | 112 MB |
| Outlook on the web with a work account, highest | 112 MB |
| Outlook for iOS and Android | 33 MB message size |

The numbers differ because each one belongs to a different place: the Outlook app, the Outlook.com website, an Exchange server in your company, or Exchange Online in Microsoft 365. The lowest limit between you and the recipient applies. For an Outlook.com account, keep the total under 20 MB and it fits in both the app and the website. Your company can set its own value. Outlook on the web also allows less than the configured number: Microsoft says it restricts sent messages to 25% below the setting. With a setting of 100 MB, you can send up to 75 MB.

The limit counts the whole email, not only the file. Encoding can add about a third to the size on the way to external recipients. More details are in [Exchange Online limits](https://www.m365.fm/community/u/mirko-p/blog/exchange-online-limits-message-size-recipients-rate-limits/).

## Fix 1: send a link (new Outlook)

For a file that is already in OneDrive or SharePoint:

1. In a new message, select **Attach File** on the **Message** tab.
2. Choose the file from your cloud location.
3. Select **Send a link**.
4. Select the arrow next to the file name to check who can open it.

For a file on your PC:

1. Select **Attach File**, then **Browse This Computer**, and choose the file.
2. Select the down arrow on the attachment.
3. Choose **Upload to OneDrive** and pick a folder.

The permission choices include **Recipients can View** and **Organization can Edit**. In a business environment, a link may allow everyone in your organization to edit by default. Change it to view access for documents that must not change.

## Fix 2: send a link from classic Outlook or the web

In classic Outlook and Outlook on the web, upload the file in the OneDrive or SharePoint website, select **Share**, copy the link and paste it into your email. Microsoft also names Dropbox, iCloud and Google Drive as places to share a link from. Use only services your company allows.

## Fix 3: make the file smaller

- Put the files in a ZIP folder. In Windows, select the files, right-click and compress them.
- In general experience, it helps to save photos at a lower resolution before you attach them. Changing the size of a picture inside the message only changes how it looks, not the file size.
- Send only the pages or files the reader needs.

Sending the files in several emails also works, but recipients find it harder to follow.

## Before you send the link

Open the link settings and think about who needs the file. A colleague may need to edit it. A customer usually only needs to read it. Keep the file in its folder after sending. In general experience, moving or deleting it can leave the reader without access.

## Change the limit

**Exchange accounts:** Only an admin can change the server limit. Ask IT whether a higher limit is allowed. A higher limit on your side does not help if the recipient's server refuses large mail.

**Internet accounts in classic Outlook:** Microsoft documents a registry value named **MaximumAttachmentSize** (a DWORD, in KB) under `HKEY_CURRENT_USER\Software\Microsoft\Office\16.0\Outlook\Preferences`. For example, 30720 means 30 MB. **Back up the registry before you change it, and close Outlook first.** A wrong registry edit can cause problems. This only changes what Outlook allows. Your mail provider's own limit still applies. It does not apply to Exchange accounts.

## If it still fails

- Read the returned message and check whether it comes from your server or from the recipient's.
- If the message stays in the Outbox, see [emails stuck in the Outbox](https://www.m365.fm/community/u/mirko-p/blog/outlook-emails-stuck-in-outbox/). Delete or edit the large message there.
- If the recipient cannot open your link, check the link permissions and whether your company allows external sharing.

## Common mistakes

- Assuming the limit applies only to the file and not to the whole message.
- Sending a link that only people in your organization can open to someone outside it.
- Editing the registry for an Exchange account.

## Sources

- [Reduce attachment size to send large files with Outlook (Microsoft Support)](https://support.microsoft.com/en-us/outlook/reduce-attachment-size-to-send-large-files-with-outlook)
- [Attachment size exceeds the allowable limit (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/outlook/message-body/attachment-size-exceeds-the-allowable-limit-error)
- [Exchange Online limits (Microsoft Learn)](https://learn.microsoft.com/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits)
- [Unable to attach files in Outlook.com (Microsoft Support)](https://support.microsoft.com/en-us/office/9e1f02c0-ac68-4e7b-b6fe-7a4075976e42)
- [Add pictures or attach files to emails in Outlook (Microsoft Support)](https://support.microsoft.com/en-us/outlook/mail/add-pictures-or-attach-files-to-emails-in-outlook)
