---
title: "Does Microsoft 365 Back Up Your Data? What Is and Isn't Covered"
summary: "Does Microsoft 365 back up your data? Not by default. Microsoft keeps the service available; recovery from deletion or ransomware is your job."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [microsoft-365-backup, sharepoint, exchange-online, retention-policies, ransomware]
video: PwD2CGvqrjw
video_title: "Does Microsoft 365 Back Up Your Data? (The Truth)"
video_date: 2026-11-24
keypoints:
  - "Microsoft 365 does not include a point-in-time backup of your tenant by default. Microsoft 365 Backup is a separate pay-as-you-go service."
  - "In Microsoft's shared responsibility model, the customer always retains responsibility for its data, accounts and access management, including in SaaS."
  - "Microsoft's disaster recovery copies keep the current state of content, not historical versions, so deletions and encryption are copied too."
  - "Deleted SharePoint items stay in the recycle bins for 93 days in total, and deleted SharePoint sites are kept for 93 days."
  - "Permanently deleted Exchange Online items stay in Recoverable Items for 14 days by default, configurable up to 30 days."
  - "SharePoint keeps backups for 14 more days after deletion, and only Microsoft support can start a full site collection restore from them."
  - "Retention policies and legal holds keep data for compliance and export, not for fast mass restore after an incident."
faq:
  - q: "Can Microsoft support restore my whole tenant after a ransomware attack?"
    a: "There is no documented tenant-wide restore on request. For SharePoint, Microsoft keeps backups for 14 days beyond deletion and support can start a full site collection or subsite point-in-time restore. For mailboxes and longer time spans you need your own backup."
  - q: "Is a retention policy enough as a backup?"
    a: "No. A retention policy keeps copies so content can't be permanently deleted before the retention period ends, which serves compliance and eDiscovery. Microsoft notes that holds are optimized for export, not for mass restore, and retention doesn't give you a one-click rollback of a site or mailbox."
  - q: "Do I lose a user's mailbox when I delete the account?"
    a: "Exchange Online keeps a deleted mailbox for 30 days, and removing the Exchange Online license also starts a 30-day grace period. After that the mailbox is permanently deleted and can't be recovered, unless a hold made it an inactive mailbox before deletion."
  - q: "Does Microsoft 365 Backup replace the recycle bin and version history?"
    a: "No, they work side by side. Recycle bins and versions are fast for single files and recent mistakes. Microsoft 365 Backup adds restore points for whole sites, OneDrive accounts and mailboxes across a recovery window you configure."
  - q: "How much does Microsoft 365 Backup cost?"
    a: "Microsoft Learn lists $0.15 per GiB per month of protected content. Billing is pay-as-you-go, and Azure is used as the payment processor, with no additional Azure API or storage costs."
---

Does Microsoft 365 back up your data? Not in the way most people assume. Microsoft keeps the service available and stores your content redundantly, but a standard tenant has no point-in-time backup you can roll back to. Recycle bins and retention windows cover recent mistakes for a limited time. Real recoverability needs Microsoft 365 Backup or a third-party tool.

The confusion is understandable. "It's in Microsoft's cloud" sounds like "it's backed up." This guide separates what Microsoft does for you, what the native tools cover and where the gaps are.

## Does Microsoft 365 back up your data automatically?

No. Microsoft 365 keeps redundant copies to survive hardware and data center failures, but it doesn't keep a historical copy of your tenant that you can restore on request.

Three terms help here:

- **Availability** means you can reach your data right now.
- **Durability** means the data survives disk, server or data center failures.
- **Recoverability** means you can return to a known good state from before the damage.

Microsoft is strong on the first two. Recoverability is where it falls short. Microsoft's own FAQ for Microsoft 365 Backup says a disaster recovery copy "maintains the current state of content, not any historical versions from prior points in time." If a user deletes a library, a script overwrites thousands of files or ransomware encrypts them, the redundant copies hold the damaged state just as faithfully.

## Who is responsible for Microsoft 365 data: Microsoft or you?

You are. Microsoft's shared responsibility model states that, regardless of the deployment type, the customer always retains responsibility for data, endpoints, accounts and access management. That also applies to SaaS like Microsoft 365.

In practice, Microsoft runs the platform: data centers, hardware, network and application uptime. You decide who can delete what, which admin accounts exist, how long content is kept and how you get it back after a mistake or an attack. Most data loss in Microsoft 365 doesn't come from outages. It comes from people, compromised accounts and automation doing exactly what they were allowed to do.

## What do the native recovery tools actually cover?

Native tools cover single items and recent deletions for fixed windows. They are safety nets, not a backup.

| Native feature | What it keeps | How long | Main limit |
|---|---|---|---|
| SharePoint recycle bins (site and second stage) | Deleted files, folders, list items | 93 days in total from deletion | Clock doesn't reset in the second stage; purging is permanent |
| Deleted SharePoint sites | Whole site with content and settings | 93 days | Permanently deleted afterwards |
| SharePoint service backups | All site content | 14 days beyond deletion | Restore only through Microsoft support, whole site collection or subsite |
| Version history | Earlier versions of files | Per library version limits | Versions trimmed by limits bypass the recycle bin |
| Exchange Recoverable Items | Permanently deleted mail items | 14 days default, max 30 days | Item-level only |
| Deleted Exchange mailboxes | Whole mailbox | 30 days | Permanently deleted afterwards |
| Retention policies and holds | Copies kept for compliance | As configured | Built for eDiscovery export, not mass restore |

### How long are deleted SharePoint files kept?

Deleted SharePoint items stay in the recycle bins for 93 days from the moment of deletion. If someone empties the site recycle bin, the items move to the second-stage (site collection) recycle bin for the rest of the 93 days. Only site collection administrators or owners can see it. Items deleted from the second stage are purged immediately.

A typical trap: a user deletes a rarely opened folder in February, and nobody notices until an audit in June. By then the window has closed.

### Does version history protect against ransomware?

Partly. Versions let users roll back individual files, but Microsoft notes that this "doesn't scale well for large-scale ransomware attacks" and that versions can be exhausted by the library's version limit. Versions deleted because of version limits bypass the recycle bin and can't be recovered from it. For more detail, see [Version History vs Ransomware: Is SharePoint Versioning Enough?](https://www.m365.fm/community/u/mirko-p/blog/version-history-ransomware-sharepoint-versioning-enough/).

### How long are deleted emails and mailboxes kept?

Permanently deleted Exchange Online items stay in the Recoverable Items folder for 14 days by default, and admins can raise that to 30 days. A deleted mailbox is kept for 30 days. After that it is permanently deleted and can't be recovered, unless a hold turned it into an inactive mailbox first. There is no native way to roll a whole mailbox back to last month.

## Is retention the same as backup?

No. Retention keeps content from being permanently deleted before a set period ends. It answers "can we still prove or find it?", not "can we put it back quickly?"

In Exchange, retained items live in the Recoverable Items folder, which only people with eDiscovery permissions can view in another user's mailbox. Microsoft states that legal holds are "optimized for export (for example, via eDiscovery), not for mass restore." Restoring a whole site or hundreds of mailboxes from retained copies is slow manual work.

My rule of thumb: retention is your compliance answer, backup is your recovery answer. You usually need both, and one doesn't replace the other.

## How do you close the Microsoft 365 backup gap?

Add a real backup that keeps point-in-time copies of whole sites, OneDrive accounts and mailboxes for longer than the native windows.

You have two options:

1. **Microsoft 365 Backup.** Microsoft's own pay-as-you-go service backs up SharePoint sites, OneDrive accounts and Exchange mailboxes, with Microsoft Entra objects in preview. Recovery windows reach up to 10 years for SharePoint and OneDrive and up to 2 years for Exchange. Retention and deletion policies from Purview don't affect the backup recovery window. For details, see [Microsoft 365 Backup: What It Covers, Costs and Misses](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-backup-what-it-covers-costs-misses/).
2. **Third-party backup.** Separate vendors store copies outside your tenant, which adds isolation from a compromised admin account. The trade-offs are covered in [Microsoft 365 Backup vs Third-Party Backup](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-backup-vs-third-party-backup/).

My recommendation: whichever you choose, test a restore before you need one. Restore one site and one mailbox to a known date, time the process and document the steps. A backup you have never restored from is an assumption, not a plan.

## What should you check this week?

- Who can delete sites and mailboxes, and are those admin accounts protected with MFA and Conditional Access?
- Which sites and mailboxes would hurt most if they were gone tomorrow?
- Is any of that content older than the 93-day or 30-day native windows when someone would notice the loss?
- Does your incident plan name the tool and the person that restores data after ransomware?

If you can't answer the last question, you don't yet have a backup strategy for Microsoft 365.

## Sources

- https://learn.microsoft.com/en-in/azure/security/fundamentals/shared-responsibility
- https://learn.microsoft.com/en-us/microsoft-365/backup/backup-limitations
- https://learn.microsoft.com/microsoft-365/backup/backup-overview
- https://learn.microsoft.com/microsoft-365/backup/backup-pricing
- https://learn.microsoft.com/en-us/sharepoint/sharepoint-data-deletion
- https://learn.microsoft.com/sharepoint/restore-deleted-site-collection
- https://support.microsoft.com/office/restore-deleted-items-from-the-site-collection-recycle-bin-5fa924ee-16d7-487b-9a0a-021b9062d14b
- https://learn.microsoft.com/en-us/SharePoint/document-library-version-history-limits
- https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/change-deleted-item-retention
- https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/delete-or-restore-mailboxes
- https://learn.microsoft.com/purview/retention-policies-exchange
