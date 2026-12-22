---
title: "Microsoft 365 Backup vs Third-Party Backup: Which to Choose"
summary: "Microsoft 365 Backup vs third-party backup: native restores fast inside the Microsoft 365 boundary, a separate vault adds isolation. How to decide."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [microsoft-365-backup, ransomware, immutable-backup, disaster-recovery, sharepoint, exchange-online]
video: bp5miMxrFtg
video_title: "Why Your M365 Backup Will Fail: The Sync Trap Explained"
video_date: 2026-12-10
keypoints:
  - "Microsoft 365 Backup protects SharePoint sites, OneDrive accounts and Exchange mailboxes, with backup data that never leaves the Microsoft 365 data trust boundary."
  - "Microsoft 365 Backup uses append-only storage, but Microsoft states that deletion of backups is not blocked, because customers can offboard the tool."
  - "After offboarding, backups of OneDrive, SharePoint and Exchange stay recoverable for a fixed 90-day grace period."
  - "Microsoft lists restore speeds of up to 1-3 TB per hour for up to 1,000 average-sized sites or mailboxes, with the fastest restores in place."
  - "Microsoft warns that partner tools which only copy data to another location will likely not restore fast enough for ransomware recovery."
  - "My rule of thumb: pick native or partner for restore speed, and add separation of admin identities for the case where your tenant itself is compromised."
faq:
  - q: "Does Microsoft 365 Backup cover Microsoft Teams?"
    a: "The Microsoft 365 Backup overview lists OneDrive, SharePoint and Exchange Online, plus Entra directory objects through a separate plan. Teams is not listed as a workload. Do not count on Microsoft 365 Backup for Teams chats or channel messages unless the current documentation adds them."
  - q: "Can a Global Administrator delete Microsoft 365 Backup data?"
    a: "Backups can be deleted by offboarding the tool, which is done in the pay-as-you-go billing setup. Deleted backups stay recoverable for 90 days. Shortening that grace period to seven days for specific items requires two approvals from aged approvers under the Backup critical action approval feature."
  - q: "Do Purview retention policies shorten Microsoft 365 Backup retention?"
    a: "No. Microsoft states that retention and deletion policies, for example from Purview, do not affect the backup recovery window, which stays isolated from those policies. The recovery window is set on the backup policy itself."
  - q: "Is a third-party backup still needed for Entra ID?"
    a: "Not necessarily. Microsoft Entra Backup and Recovery backs up users, groups, apps, service principals and Conditional Access policies once a day. The Standard plan keeps seven days and is included with Entra ID P1 and P2, while Premium (preview) keeps 30 days."
  - q: "How long does a first backup take with Microsoft 365 Backup?"
    a: "Microsoft states that a new policy takes on average up to 60 minutes to process and another 60 minutes to create restore points. Initial backups take about 15 minutes per 1,000 protection units, so plan the rollout before you need a restore."
---

Microsoft 365 Backup vs third-party backup comes down to one trade-off: Microsoft's native tool restores very fast because the backup stays inside the Microsoft 365 data trust boundary, while an independent backup vault can sit outside your tenant and its admin accounts. Choose native or a Microsoft 365 Backup Storage partner for restore speed, and add identity separation if a tenant takeover is your main risk.

## What is the difference between Microsoft 365 Backup and third-party backup?

Microsoft 365 Backup is Microsoft's own pay-as-you-go backup tool. It keeps copies within the data boundaries of the protected services. A third-party backup comes from another vendor. It either builds on the Microsoft 365 Backup Storage platform or copies your data to storage elsewhere.

That second split matters more than the brand. In practice there are three routes:

- **Microsoft 365 Backup:** managed in the Microsoft 365 admin center and billed pay-as-you-go based on consumption. See the [Microsoft 365 Backup entity page](https://www.m365.fm/entity/microsoft-365-backup/).
- **Partner on Microsoft 365 Backup Storage:** independent software vendors integrate with the same storage platform. Microsoft states that the partner application then manages and bills the tool.
- **Copy-out backup:** a vendor exports data through APIs to its own or your storage, often in another cloud.

## Microsoft 365 Backup vs third-party backup: how do they compare?

Native wins on restore speed and simplicity, while copy-out wins on separation from your production tenant. The table uses Microsoft's documented facts for the native side and describes the copy-out side in general terms, because each vendor differs.

| Criterion | Microsoft 365 Backup (or partner on Backup Storage) | Copy-out third-party backup |
|---|---|---|
| Where backups live | Inside the Microsoft 365 data trust boundary | Vendor or customer storage outside the tenant |
| Workloads | SharePoint, OneDrive, Exchange Online; Entra through a separate plan; Teams not listed | Depends on the vendor |
| Recovery points | Every 10 minutes for two weeks, then weekly (SharePoint, OneDrive) | Depends on the vendor's schedule |
| Recovery window | 3 months to 10 years (SharePoint, OneDrive), up to 2 years (Exchange) | Depends on vendor and storage |
| Bulk restore speed | Median rate of up to 1-3 TB per hour across up to 1,000 average-sized sites, accounts or mailboxes | Data must be copied back; Microsoft warns it is likely too slow for ransomware recovery |
| Protection of backup data | Append-only; deletion possible through offboarding with a 90-day grace period | Depends on vendor immutability features |
| Admin identity | Tied to your Microsoft 365 tenant roles | Can use a separate identity and admin team |

## Is Microsoft 365 Backup immutable?

Partly. Microsoft states that OneDrive, SharePoint and Exchange backups use append-only storage, so existing backups are protected from malicious overwrites. Microsoft also states that the backups "are immutable unless expressly deleted by the Backup tool admin via product offboarding."

Deletion happens through offboarding, which pauses and deletes all policies and backed-up data. Two safeguards limit the damage:

1. **90-day grace period:** offboarded backups stay recoverable, and an admin can cancel the deletion with **Undo Deletion** before it becomes permanent.
2. **Backup critical action approval:** shortening the grace period from 90 to seven days requires two approvals from approvers who have passed a two-day aging window. Only a Global Admin or Backup Admin can nominate approvers, and nobody can add themselves.

There is also a multi-admin email notification that warns a preset group of admins when a potentially harmful action is taken in the tool. Purview retention and deletion policies do not affect the backup recovery window.

My recommendation: set up at least three approvers for critical actions on day one. With fewer than two aged approvers, the tenant stays at 90 days, which is safe. A third approver keeps the requestor from counting toward the quorum.

## Is Microsoft 365 Backup isolated from a compromised tenant?

Only in part. Backup data is separated from Purview policies and protected against overwrite, but the tool is administered with the same tenant roles you use for production. If an attacker owns a Global Administrator account, they reach the backup console too, and the safeguards above are what slow them down.

This is the real argument for a separate vault. A copy-out product can run under its own sign-in, with admins who have no account in your production tenant. The cost is restore speed: Microsoft's ransomware guidance warns that partner solutions that only copy data to another location "will likely not provide sufficient performance restoration capabilities to meet your ransomware recovery needs." Microsoft recommends Microsoft 365 Backup or a partner built on the Microsoft 365 Backup Storage platform.

Whichever tool you choose, harden the roles that can touch backups. [Entra built-in roles and PIM](https://www.m365.fm/community/u/mirko-p/blog/entra-built-in-roles-and-pim-explained/) shows how to make Global and Backup Administrator eligible instead of permanent.

## What does Microsoft 365 Backup cost compared to third-party tools?

Microsoft 365 Backup is billed per gigabyte, not per user. Microsoft lists $0.15 per GB per month for all data protected in OneDrive, SharePoint and Exchange, and restores are free. Entra Backup and Recovery Premium is billed per protected directory object.

Third-party pricing varies by vendor and is often per user or per protected account. Which option is cheaper depends on how much data each user holds. Compare on protected gigabytes, not on headcount. Version history and large mailboxes raise the native bill, so trim what you do not need before you create a backup policy.

## When should you choose a third-party backup for Microsoft 365?

Choose a third-party or additional backup when your risk analysis or regulator demands copies outside the Microsoft 365 boundary, or when you need workloads Microsoft 365 Backup does not list, such as Teams chats and channel messages. Choose Microsoft 365 Backup or a Backup Storage partner when fast bulk restore after ransomware is the main goal.

My rule of thumb:

- **Small and mid-sized tenants:** Microsoft 365 Backup with critical action approval, few privileged accounts and a tested restore to a new URL.
- **Regulated or high-risk tenants:** a Backup Storage partner for fast restore, plus an independent copy of the most critical sites and mailboxes under separate admin identities.
- **Everyone:** do not treat version history as backup. Why it is not enough is covered in [version history vs ransomware](https://www.m365.fm/community/u/mirko-p/blog/version-history-ransomware-sharepoint-versioning-enough/).

Test the restore, not the backup job. Microsoft states that full site and OneDrive restores are fastest in place rather than to a new URL, and that a restore rolls the whole site back to the chosen point in time.

## Sources

- [Microsoft 365 Backup overview](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview?view=o365-worldwide)
- [Microsoft 365 Backup offboarding and critical action approval](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-offboarding)
- [Shared ransomware protection in Microsoft 365](https://learn.microsoft.com/en-us/compliance/assurance/assurance-shared-ransomware-protection)
- [Microsoft Entra Backup and Recovery overview](https://learn.microsoft.com/en-us/entra/backup/overview)
