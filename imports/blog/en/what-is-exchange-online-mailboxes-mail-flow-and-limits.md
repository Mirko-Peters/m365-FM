---
title: "What Is Exchange Online? Mailboxes, Mail Flow and Limits Explained"
summary: "Exchange Online explained simply: what it is, how mailboxes, shared mailboxes and mail flow work, why SPF, DKIM and DMARC matter, hybrid versus cloud only, and the official mailbox and sending limits from Microsoft Learn."
status: approved
publish: true
author: mirko-p
date: 2026-12-02
render: v2
topics: [exchange-online, outlook, shared-mailbox, spf, dkim, dmarc]
video: mfe0z2Pk0Nw
video_title: "Exchange Online - Simply Explained"
video_date: 2026-10-29
keypoints:
  - "Exchange Online is the Microsoft-hosted email, calendar and contacts service behind Outlook in Microsoft 365."
  - "Primary mailboxes are 100 GB in Microsoft 365 Business Basic, Business Premium and E3/E5, and 50 GB in Office 365 E1 and Exchange Online Plan 1."
  - "Shared mailboxes let a team work from one address. Microsoft Learn lists 50 GB as the standard shared mailbox size."
  - "Sending limits: 10,000 recipients per day, 30 messages per minute and up to 1,000 recipients per message."
  - "Deleted items stay recoverable for 14 days by default, and you can have up to 300 mail flow rules."
faq:
  - q: "What is Exchange Online in simple terms?"
    a: "Exchange Online is Microsoft's cloud email service. It stores mailboxes, calendars and contacts in Microsoft's data centers and delivers mail for your domain, so you don't run your own Exchange servers. Users reach it through Outlook on Windows, Mac, the web and mobile."
  - q: "How big is an Exchange Online mailbox?"
    a: "According to the Exchange Online limits page on Microsoft Learn, the primary mailbox is 100 GB in Microsoft 365 Business Basic, Business Premium and E3/E5 and in Exchange Online Plan 2. It is 50 GB in Office 365 E1 and Exchange Online Plan 1, and 2 GB in F3 and Exchange Online Kiosk."
  - q: "How many emails can I send per day in Exchange Online?"
    a: "Microsoft Learn lists a recipient rate limit of 10,000 recipients per day and a message rate limit of 30 messages per minute. A single message can have up to 1,000 recipients, and admins can lower that limit."
  - q: "What is the difference between Exchange Online and Outlook?"
    a: "Outlook is the app you read mail in. Exchange Online is the service that stores the mailbox and moves the mail. The same Exchange Online mailbox can be opened in Outlook for Windows, new Outlook, Outlook on the web or Outlook mobile."
  - q: "How long can deleted emails be recovered in Exchange Online?"
    a: "Microsoft Learn lists a retention period of 14 days for items removed from the Deleted Items folder, after which they move out of reach for the user. Holds and retention policies can keep items longer for compliance."
---

Exchange Online is the email engine inside Microsoft 365. It holds your mailbox, your calendar and your contacts, and it runs on Microsoft's servers instead of a machine in your office. When you open Outlook at work, you are almost always looking at an Exchange Online mailbox.

This article explains what Exchange Online does, how mailboxes and shared mailboxes work, how mail travels in and out, why SPF, DKIM and DMARC matter, and which limits you should know. Numbers come from the Exchange Online limits page on Microsoft Learn, linked at the end.

## What Exchange Online is

Exchange Online is the cloud version of Exchange Server, operated by Microsoft. You don't patch servers, buy storage or plan for hardware failures. Microsoft runs the service, and your admins manage users, mailboxes and policies in the **Exchange admin center** at admin.exchange.microsoft.com or with Exchange Online PowerShell.

You get Exchange Online either as part of a Microsoft 365 or Office 365 plan, or as a standalone plan (Exchange Online Plan 1, Plan 2 or Kiosk). Exchange Online Protection, Microsoft's mail filtering service, protects Exchange Online mailboxes by default.

## Inside your mailbox

A mailbox is more than an inbox. It holds email, calendar, contacts, tasks and notes, and it powers meeting scheduling across the organization. The size depends on your plan. These are the primary mailbox sizes on Microsoft Learn:

| Plan | Primary mailbox |
|---|---|
| Microsoft 365 Business Basic, Business Premium, E3/E5 | 100 GB |
| Office 365 E3/E5 | 100 GB |
| Office 365 E1 | 50 GB |
| Exchange Online Plan 1 | 50 GB |
| Exchange Online Plan 2 | 100 GB |
| Office 365 F3, Exchange Online Kiosk | 2 GB |

Users get a warning at about 98 GB (on a 100 GB mailbox), can no longer send at 99 GB, and can no longer send or receive at 100 GB. Archive mailboxes come on top. Microsoft Learn lists up to 1.5 TB of archive storage for Business Premium, E3/E5 and Exchange Online Plan 2, and 50 GB for Business Basic, E1 and Plan 1. Kiosk and F3 have no archive.

## Shared mailboxes

A shared mailbox is one address, such as info@ or support@, that a whole team reads and answers from. Members open it next to their own mailbox in Outlook and can send as or on behalf of the shared address if an admin grants that permission. Microsoft Learn lists 50 GB as the standard shared mailbox size, with larger sizes depending on licensing (see the footnotes on the limits page).

Shared mailboxes are the right tool when several people handle the same inbox. For discussions and shared files, a Microsoft 365 group is often the better fit.

## How mail travels

When someone sends you a message, the sending server looks up your domain's **MX record** in DNS. For Exchange Online that record points to Microsoft. The message passes through Exchange Online Protection, which checks for spam, malware and phishing, and is then delivered to the mailbox. Outbound mail takes the opposite route through the same filtering.

Three DNS records decide whether the rest of the internet trusts mail from your domain:

- **SPF** lists which servers may send mail for your domain.
- **DKIM** adds a cryptographic signature that proves the message was not changed in transit.
- **DMARC** tells receiving servers what to do when SPF or DKIM checks fail, and sends you reports.

Without all three, your mail is more likely to end up in spam, and attackers can spoof your domain more easily.

## Mail flow rules

Mail flow rules, also called transport rules, inspect messages in transit and act on them: add a disclaimer, block attachments, redirect messages or require encryption. Microsoft Learn sets the maximum at **300 rules** per organization. Test new rules carefully, because a wrong condition can affect every message in the tenant.

## Sending limits that matter

Exchange Online is built for person-to-person mail, not bulk mailings. Microsoft Learn lists these limits:

- **Recipient rate limit:** 10,000 recipients per day.
- **Message rate limit:** 30 messages per minute.
- **Recipients per message:** customizable up to 1,000.
- **Deleted items:** recoverable for 14 days after they leave the Deleted Items folder.

If you need to send newsletters or large campaigns, use a service designed for bulk email instead of a user mailbox.

## Hybrid or cloud only

Many organizations still have Exchange Server on premises. In a **hybrid** setup, on-premises and cloud mailboxes share one address space, so users see one global address list and can move mailboxes to the cloud step by step. **Cloud only** means every mailbox lives in Exchange Online and you can retire the on-premises servers once nothing depends on them. For the security side of a hybrid setup, read [Hybrid Mail Security Explained](https://www.m365.fm/community/u/mirko-p/blog/exchange-online-protection-and-hybrid-mail-security-explained/).

## Where admins work

Most daily tasks happen in the Exchange admin center: create shared mailboxes, manage permissions, add mail flow rules and run message traces. Anything you repeat or do in bulk is faster in PowerShell. Our step-by-step guide shows how to [connect to Exchange Online PowerShell](https://www.m365.fm/community/u/mirko-p/blog/connect-to-exchange-online-powershell/).

## Related

- [Exchange Online](https://www.m365.fm/entity/exchange-online/)
- [Shared mailbox](https://www.m365.fm/entity/shared-mailbox/)
- [DMARC](https://www.m365.fm/entity/dmarc/)

## Sources

- [Exchange Online limits (Microsoft Learn)](https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits)
