---
title: "Microsoft 365 Backup: What It Covers, Costs and Misses"
summary: "Microsoft 365 Backup protects SharePoint sites, OneDrive accounts and Exchange mailboxes for $0.15 per GiB a month. Coverage, billing traps and gaps."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [microsoft-365-backup, sharepoint, onedrive, exchange-online, teams, ransomware]
video: MEyve7x9Gv8
video_title: "Microsoft 365 Backup: Why You Need More Than a Recycle Bin"
video_date: 2026-12-06
keypoints:
  - "Microsoft 365 Backup is a paid, pay-as-you-go backup service from Microsoft for SharePoint sites, OneDrive accounts and Exchange mailboxes. Microsoft Entra directory objects can be added in preview."
  - "Exchange support covers user and shared mailboxes. Room mailboxes and group mailboxes are not supported."
  - "Teams chats and other content stored on Teams servers are not protected. Files shared in Teams channels are covered through the SharePoint site."
  - "The list price is $0.15 per GiB per month of protected content, which includes second-stage recycle bins, online archives and deleted or versioned mailbox items."
  - "Deleting content does not lower the bill right away, because the backup keeps the deleted content until the recovery window lapses."
  - "The default recovery window is one year. Microsoft Learn allows up to 10 years for SharePoint and OneDrive and up to 2 years for Exchange, while the product page still describes one year."
  - "Granular file and folder restore for SharePoint and OneDrive only reaches back 14 days. Older restore points support full site or account restore only."
faq:
  - q: "Is Microsoft 365 Backup turned on automatically?"
    a: "No. An admin has to set up pay-as-you-go billing with an Azure subscription and create backup policies that select the sites, OneDrive accounts and mailboxes to protect. Content is protected through these policies."
  - q: "Are restores charged separately?"
    a: "The Microsoft Learn pricing page bills protected content per GiB per month and lists no separate charge for restores. Restores for real recovery are not limited, but Microsoft asks you to limit test restores to no more than twice a month per protection unit."
  - q: "Can I restore a single email to another mailbox?"
    a: "No. Microsoft Learn says mailbox items can only be restored to the current mailbox. Drafts are not backed up, and items that were only moved to the Deleted Items folder are not restored by Microsoft 365 Backup."
  - q: "What happens to my backups if I turn off pay-as-you-go billing?"
    a: "Disabling the tool in the pay-as-you-go billing setup starts offboarding, which pauses and deletes all policies and then deletes the backed-up data after a grace period. The offboarding page refers to a 90-day grace period, and shortening it to seven days requires approval from a second admin."
  - q: "Does a longer recovery window give me older restore points right away?"
    a: "No. Microsoft Learn says increasing the recovery window does not create older recovery points. History only builds up from the moment protection began."
---

Microsoft 365 Backup is a paid Microsoft service that keeps point-in-time copies of SharePoint sites, OneDrive accounts and Exchange mailboxes and rolls them back after ransomware, mass deletion or a bad change. It is billed pay-as-you-go through an Azure subscription at a list price of $0.15 per GiB per month. It does not cover Teams chats.

## What is Microsoft 365 Backup?

Microsoft 365 Backup is a first-party backup tool that runs inside the Microsoft 365 trust boundary. Per Microsoft Learn, backup data stays within that boundary and your data residency locations, and backups are immutable unless an admin deletes them through offboarding.

Built-in recovery features fix small, recent mistakes. Rolling a whole site back to last Tuesday is the job of Microsoft 365 Backup. You run it from the Microsoft 365 admin center or through a partner application on the same platform, which then manages and bills it.

## What does Microsoft 365 Backup protect?

It protects SharePoint sites, OneDrive accounts and Exchange mailboxes. Microsoft Learn calls each protected site, account or mailbox a **protection unit**.

- **Exchange:** user and shared mailboxes are supported. Room and group mailboxes are not.
- **SharePoint:** some special templates are not supported, including SharePoint Embedded containers, Review Center, Policy Center, the tenant admin site and the MySite host.
- **Microsoft Entra (preview):** Microsoft Entra Backup and Recovery Premium can be enabled through Microsoft 365 Backup. It covers directory objects such as users, groups, service principals and Conditional Access policies, with daily backups kept up to 30 days, billed per object.

## How is it different from the recycle bin and version history?

The free tools fix single mistakes quickly. Microsoft 365 Backup handles large rollbacks over a longer window.

| Tool | How far back | Best for |
|---|---|---|
| SharePoint and OneDrive recycle bins | 93 days in total, counted from the original deletion | One deleted file or folder |
| Restore this library | Last 30 days | Undoing changes in one library |
| Exchange deleted item retention | 14 days by default, up to 30 days | Recently deleted mail |
| Microsoft 365 Backup | SharePoint/OneDrive: 10-minute points for 14 days, then weekly through the recovery window (default one year). Exchange: 10-minute RPO | Ransomware, mass deletion, whole-site or mailbox rollback |

Retention policies and legal holds are not backup: they keep content for compliance but do not return a damaged site to a working state. For the ransomware angle, see [Version History vs Ransomware: Is SharePoint Versioning Enough?](https://www.m365.fm/community/u/mirko-p/blog/version-history-ransomware-sharepoint-versioning-enough/).

Rule of thumb: if your worst realistic incident is one deleted file noticed the same day, the free tools suffice. If it is a site encrypted overnight, they do not.

## How far back can Microsoft 365 Backup restore?

Full SharePoint site and OneDrive account restores have a 10-minute recovery point objective (RPO) for the trailing two weeks, then weekly points through the recovery window. Exchange Online has a 10-minute RPO.

Microsoft's pages disagree on the maximum window:

- **Microsoft Learn (What's new, October 31, 2026, and the FAQ):** SharePoint and OneDrive policies support 3 months, 6 months or any whole number of years from 1 through 10. Exchange policies support 3 months, 6 months, 1 year or 2 years. The default is one year.
- **Product page:** says backups are retained for a year, with Exchange restore points every 10 minutes for the full prior year.

I plan with Learn, the more detailed and newer source. Increasing the window never creates older restore points: history starts when protection begins.

### What is the difference between a full restore and a granular restore?

- **Full restore in place** rolls a site or OneDrive account back to the chosen point in time. Content, metadata and permissions revert; later changes are lost.
- **Full restore to a new URL** creates a new, read-only site with an "R" and a number appended to the URL.
- **Granular file and folder restore** brings back selected items, but only from restore points in the last 14 days (roughly daily) and one folder at a time, to the original location or a new timestamped folder. It does not support IRM-enabled libraries or locked sites.
- **Exchange item restore** works only into the current mailbox. Drafts are not backed up.

Unsure which point is clean? Restore to a new URL first and compare before overwriting.

## How much does Microsoft 365 Backup cost?

Microsoft 365 Backup costs $0.15 per GiB per month of protected content, according to the Microsoft Learn pricing page. The product page says $0.15 per GB. Billing runs through an Azure subscription and depends on protected storage, not user count.

The catch is what counts as protected content:

- sites and OneDrive accounts, including the first-stage recycle bin
- the second-stage (site collection) recycle bin
- the live mailbox plus its online archive
- deleted and versioned items in protected mailboxes

Microsoft's example: a 1 GiB site with 0.5 GiB in its second-stage recycle bin plus a 1 GiB mailbox with a 1 GiB archive is billed as 3.5 GiB, not 2 GiB.

Deleting data does not shrink the bill right away. If a protected 1 GiB site with a one-year window drops to 0.5 GiB, you still pay for 1 GiB until the deleted content leaves the recovery window. Restore point frequency barely affects cost. Microsoft offers an Excel calculator to estimate usage.

The Entra preview is billed per object: Learn lists $0.025 per protected Microsoft Entra object per month.

## What does Microsoft 365 Backup not cover?

Microsoft states that Teams chats and other content stored on Teams servers are not currently protected. Channel files live in the team's SharePoint site and can come back if that site is protected; the chat around them cannot.

Two more gaps are my assessment, based on the documented supported workloads, not an explicit exclusion list:

- **Tenant configuration:** mail flow rules, admin role assignments and other tenant settings are not part of a data restore; export them separately. Microsoft 365 Backup covers Conditional Access policies and named locations only through the Entra preview.
- **Other apps:** Planner, Forms, Loop and Power Platform are not named as supported workloads. Count only on content stored in a protected site, account or mailbox.

For how long Teams messages are kept, see [Teams chat and channel message retention](https://www.m365.fm/community/u/mirko-p/blog/teams-chat-and-channel-message-retention-how-long/).

## Common mistakes before you rely on it

- **Assuming it is on.** Nothing is backed up until you set up billing and create policies.
- **Selective policies that drift.** New sites and mailboxes fall outside hand-picked policies unless someone owns the list.
- **Turning off billing casually.** It starts offboarding, which deletes all backups after the grace period.
- **Testing during an incident.** Microsoft asks for at most two test restores a month per protection unit, so plan them.

For one deleted file, start with [restoring deleted SharePoint files beyond the recycle bin](https://www.m365.fm/community/u/mirko-p/blog/restore-deleted-sharepoint-files-beyond-recycle-bin/). The [Microsoft 365 Backup entity page](https://www.m365.fm/entity/microsoft-365-backup/) collects related topics.

## Sources

- [Microsoft Learn: Overview of Microsoft 365 Backup](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)
- [Microsoft Learn: Frequently asked questions about Microsoft 365 Backup](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-faq?view=o365-worldwide)
- [Microsoft Learn: What's new in Microsoft 365 Backup](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-whats-new?view=o365-worldwide)
- [Microsoft Learn: Microsoft 365 Backup pricing model](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-pricing?view=o365-worldwide)
- [Microsoft Learn: Set up Microsoft 365 Backup](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-setup?view=o365-worldwide)
- [Microsoft Learn: Create, view, and edit backup policies](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-view-edit-policies?view=o365-worldwide)
- [Microsoft Learn: Restore data in Microsoft 365 Backup](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-restore-data?view=o365-worldwide)
- [Microsoft Learn: Offboard Microsoft 365 Backup](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-offboarding?view=o365-worldwide)
- [Microsoft: Microsoft 365 Backup product page](https://www.microsoft.com/en-us/microsoft-365/microsoft-365-backup)
- [Microsoft Support: Restore deleted items from the site collection recycle bin](https://support.microsoft.com/en-us/sharepoint/admin/restore-deleted-items-from-the-site-collection-recycle-bin)
- [Microsoft Support: Restore a shared library](https://support.microsoft.com/en-us/sharepoint/documents-and-library/restore-a-shared-library)
- [Microsoft Learn: Recoverable Items folder in Exchange Online](https://learn.microsoft.com/en-us/exchange/security-and-compliance/recoverable-items-folder/recoverable-items-folder)
