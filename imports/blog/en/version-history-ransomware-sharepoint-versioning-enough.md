---
title: "Version History vs Ransomware: Is SharePoint Versioning Enough?"
summary: "Version history helps against ransomware that encrypts files in place, but version limits, permanent trimming and admin access make it no backup. What to add."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [ransomware, intelligent-versioning, microsoft-365-backup, sharepoint, onedrive, retention-policies]
video: OGB5MbeNn9c
video_title: "The M365 Ransomware Trap: How the 501 Version Attack Wipes Data"
video_date: 2026-10-20
keypoints:
  - "Microsoft states that SharePoint and OneDrive versioning retains at least 500 versions of a file by default, so an encrypted file can usually be rolled back."
  - "When versions exceed a library's limits, the excess versions are permanently deleted and bypass the recycle bin."
  - "Items under a retention policy or eDiscovery hold ignore the library's versioning limits until the retention period ends or the hold is released."
  - "Restore this library and Restore your OneDrive undo changes from the last 30 days only."
  - "Microsoft 365 Backup keeps restore points in append-only storage for up to 10 years for SharePoint and OneDrive."
  - "My rule of thumb: version history is an undo button, retention is a safety net, and a separate backup is the recovery plan."
faq:
  - q: "Can ransomware push clean versions out of version history?"
    a: "In principle, yes. Microsoft documents that versions beyond a library's limits are permanently deleted without passing through the recycle bin. Enough automated edits on one file could therefore crowd out older clean versions, unless a retention policy or hold suspends the limits for that file."
  - q: "Does a retention policy stop versions from being trimmed?"
    a: "Yes. For items under a retention policy or an eDiscovery hold, the library's versioning limits are ignored until the retention period ends or the hold is released. Retained content is kept in the Preservation Hold library."
  - q: "Can an attacker use Purview priority cleanup to wipe retained data?"
    a: "Not on their own. Priority cleanup requires the Priority Cleanup Admin role, and every item needs at least one other person to approve the deletion. Deleted items go to the second-stage recycle bin, and the process can be tracked in the audit log."
  - q: "Is Microsoft 365 Backup immutable?"
    a: "Microsoft describes it as append-only storage that prevents changes to existing restore points. Backups can still be deleted by offboarding the product, and there is a fixed 90-day grace period after offboarding for OneDrive, SharePoint and Exchange."
  - q: "Does Microsoft 365 Backup cover Teams?"
    a: "The Microsoft 365 Backup overview lists OneDrive, SharePoint, Exchange Online and Entra directory objects (Entra Backup and Recovery Premium is in preview). The overview does not mention Teams as a separate workload, so check the current documentation before you rely on it for Teams content."
---

Is SharePoint versioning enough against ransomware? No, not on its own. Version history helps against ransomware that encrypts files in place, because you can restore an earlier version. It is not a backup. Version counts are capped, trimmed versions are deleted permanently, and an attacker with admin rights works inside the same tenant. Pair versioning with retention policies and Microsoft 365 Backup.

The idea behind the "501 version attack" is simple: if a library keeps 500 versions, 501 junk edits would push the clean original out. I could not find Microsoft documentation that confirms real attacks at that scale or speed, so this article sticks to what Microsoft documents about how versions are kept, trimmed and restored, and what that means for your recovery plan.

## How does SharePoint version history protect against ransomware?

Version history lets you restore a file to an earlier state after ransomware has overwritten it. Microsoft calls it an integral part of the built-in data protection in SharePoint and OneDrive and names ransomware as one reason to restore a version.

According to Microsoft's ransomware guidance, versioning retains at least 500 versions of a file by default. If ransomware edits and encrypts a file, you recover a previous version. If ransomware writes a new encrypted copy and deletes the original, the recycle bin keeps the deleted file for 93 days. The restored version becomes the new current version, so the bad versions remain in the history.

## Can ransomware overwrite all versions of a file?

In principle, yes, if the attacker can create more edits than the limit allows and no retention applies. Microsoft states that when versions exceed the library's limits, the matching versions are marked for permanent deletion, bypass the recycle bin and cannot be recovered from it.

The **Automatic** setting keeps all versions within a 500 count limit in the first 30 days, then thins to hourly, daily and weekly versions. That saves storage, but a burst of edits in one day still fills the count. The interface does not allow fewer than 100 versions or 30 days, yet public APIs can set lower values, and Microsoft warns that such values can cause data loss. Check that nobody has lowered limits on critical sites. How limits and trimming affect storage is covered in [version history and SharePoint storage](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-version-history-storage/).

## What stops version limits from deleting clean versions?

A retention policy or eDiscovery hold does. For items under a retention policy or hold, Microsoft says the library's versioning limits are ignored until the retention period ends or the hold is released. Trim jobs stamp an expiration date on such versions instead of deleting them, and versions of records cannot be deleted at all.

Retained content is also kept in the Preservation Hold library, which gives you a second place to look. Since July 2022, all versions of a non-record document are stored there together in a single file; versions of records are still copied as separate files. The difference between policies and labels is explained in [retention policy vs retention label](https://www.m365.fm/community/u/mirko-p/blog/retention-policy-vs-retention-label-sharepoint/) and the hold library itself in [the Preservation Hold library](https://www.m365.fm/community/u/mirko-p/blog/preservation-hold-library-sharepoint/).

What about the claim that admins can wipe retained data with priority cleanup? Purview priority cleanup can override retention and holds, but it requires the Priority Cleanup Admin role, and every item needs at least one other person to approve the deletion. Deleted items land in the second-stage recycle bin, and the process can be traced in the audit log. Records and regulatory records are excluded. That is a real risk to monitor, not a one-click wipe.

## Which Microsoft 365 recovery options work after ransomware?

Each built-in option covers a different failure. The table compares them by what Microsoft documents.

| Option | Covers | How far back | Main limit |
|---|---|---|---|
| Version history | Single files encrypted in place | Until the version limit or expiration is reached | Excess versions deleted permanently |
| Recycle bin (two stages) | Deleted files and folders | 93 days in total | Gone once removed from the site collection recycle bin |
| Restore this library | A whole document library | Last 30 days | Site admins only, not for deleted libraries |
| Restore your OneDrive | A user's OneDrive | Last 30 days | Files permanently deleted from the bin are gone |
| Retention policy | Versions and deleted content kept for a set period | Retention period you configure | Compliance tool, not built for bulk restore |
| Microsoft 365 Backup | SharePoint sites, OneDrive accounts, Exchange mailboxes | 3 months to 10 years (SharePoint, OneDrive) | Pay-as-you-go billing, set up separately |

Restore this library sits under **Settings > Restore this library** and undoes all file and folder actions of the last 30 days. Microsoft says only site admins can start it, and it cannot bring back files already removed from the site collection recycle bin. For files that are gone from the bins, see [restoring permanently deleted SharePoint files](https://www.m365.fm/community/u/mirko-p/blog/restore-deleted-sharepoint-files-beyond-recycle-bin/).

## Is Microsoft 365 Backup isolated enough against ransomware?

[Microsoft 365 Backup](https://www.m365.fm/entity/microsoft-365-backup/) is the documented answer for bulk recovery. It keeps restore points every 10 minutes for the prior two weeks, then weekly through a recovery window of up to 10 years for SharePoint and OneDrive. Microsoft says OneDrive, SharePoint and Exchange backups use append-only storage, so existing backup content is never changed, only added to.

It is not fully immutable. Deletion of backups is not blocked: you can offboard the product, with a fixed 90-day grace period afterward in which backups can still be recovered, and a multi-admin email notification warns a preset group of admins about potentially harmful actions. The data stays inside the Microsoft 365 trust boundary, so the tool shares your tenant's identity layer.

The video argues for a vault in a separate tenant with its own admins. Microsoft's ransomware guidance recommends Microsoft 365 Backup or a partner solution built on the Microsoft 365 Backup Storage platform, and warns that partner solutions which only copy your data to another location will likely not offer enough restore performance for ransomware recovery. Whichever route you pick, the deciding factor is who can delete the backup.

My recommendation: protect the roles that can delete or offboard backups as carefully as Global Administrator. Use few accounts, phishing-resistant sign-in, alerts on changes, and a second person for anything destructive.

## How do you protect SharePoint against ransomware beyond versioning?

Use each layer for what it does well. Keep versioning on Automatic and check for low limits set by script. Put business-critical sites under a retention policy so version limits cannot erase history. Back up the same sites with Microsoft 365 Backup and test a restore to a new URL before you need it. Practice the 30-day library and OneDrive restores so site owners know them.

My rule of thumb: version history is an undo button, retention is a safety net, and a separate backup is the recovery plan. If an attacker with one admin account can remove all three, you have one layer, not three.

## Sources

- https://learn.microsoft.com/en-us/compliance/assurance/assurance-shared-ransomware-protection
- https://learn.microsoft.com/en-us/sharepoint/version-overview
- https://learn.microsoft.com/en-us/sharepoint/document-library-version-history-limits
- https://learn.microsoft.com/en-us/sharepoint/plan-version-storage
- https://learn.microsoft.com/en-us/purview/retention-policies-sharepoint
- https://learn.microsoft.com/en-us/purview/priority-cleanup-onedrive-sharepoint
- https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview?view=o365-worldwide
- https://support.microsoft.com/en-us/sharepoint/documents-and-library/restore-a-shared-library
- https://support.microsoft.com/office/restore-your-onedrive-fa231298-759d-41cf-bcd0-25ac53eb8a15
