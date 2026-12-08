---
title: "What Is Microsoft Purview Data Lifecycle Management?"
summary: "Microsoft Purview Data Lifecycle Management keeps Microsoft 365 content as long as needed and deletes the rest. Policies vs labels, scopes, mailboxes, licenses."
status: approved
publish: true
author: mirko-p
date: 2026-12-04
render: v2
topics: [microsoft-purview-data-lifecycle-management, retention-policies, retention-labels, exchange-online, microsoft-purview-records-management, purview]
video: FzBhJ4Y3BrM
video_title: "Microsoft Purview Data Lifecycle Management Explained"
video_date: 2026-12-02
keypoints:
  - "Static scopes with include lists are capped per policy, for example 1,000 mailboxes or 100 SharePoint sites. Adaptive scopes have no item limit."
  - "Retention policies cover whole locations such as mailboxes, sites, Teams chats and Copilot interactions. Retention labels cover single items."
  - "When settings overlap, keeping beats deleting and the longest retention period wins."
  - "Adaptive scopes use a daily query on attributes such as department, but need E5-level licenses. Static scopes work with E3 and Business Premium."
  - "An inactive mailbox only exists if a retain hold was on the mailbox before the account was deleted. It needs no license."
  - "Plan for up to seven days before a new retention policy applies to content."
faq:
  - q: "What is Microsoft Purview Data Lifecycle Management?"
    a: "It is the part of Microsoft Purview that keeps content for as long as you need it and deletes it when you don't. It includes retention policies, retention labels, archive mailboxes, inactive mailboxes and PST import. It was formerly called Microsoft Information Governance."
  - q: "How long does a new retention policy take to apply?"
    a: "New retention policies and published labels can take up to seven days to take effect. New adaptive scopes can take up to five days to populate, so plan the rollout with that delay in mind."
  - q: "Where does deleted retained content go?"
    a: "It is kept out of sight: in the Preservation Hold library for SharePoint and OneDrive, in Recoverable Items for Exchange, and in a hidden SubstrateHolds folder for Teams, Viva Engage and AI app messages. The Preservation Hold library counts against the site's storage quota."
  - q: "Which license do I need for adaptive scopes?"
    a: "According to the Microsoft Purview service description, adaptive policy scopes need Microsoft 365 or Office 365 E5/A5/G5, the Microsoft Purview Suite, or the E5 Information Protection and Governance add-on. Microsoft 365 E3 and Business Premium cover static retention policies only."
  - q: "Does an inactive mailbox need a license?"
    a: "No. The service description states that inactive mailboxes do not require a usage license. The mailbox must have a hold that retains content, such as a retention policy, before the user account is deleted."
---

Microsoft Purview Data Lifecycle Management is the part of Microsoft Purview that decides how long Microsoft 365 content stays and what happens when that time ends. It uses retention policies, retention labels, archive and inactive mailboxes and PST import. Microsoft describes it as the toolset to "retain the content that you need to keep, and delete the content that you don't". It was formerly called Microsoft Information Governance. An example: you keep all email for three years and then delete it, but signed contracts get their own ten-year rule.

## What does Microsoft Purview Data Lifecycle Management include?

The solution has five parts:

- **Retention policies** for whole locations.
- **Retention labels** for exceptions on individual items.
- **Archive mailboxes** with auto-expanding archiving for extra mailbox storage.
- **Inactive mailboxes** to keep a leaver's mailbox content.
- **PST import** by network upload or drive shipping.

Every retention setting does one of three things: retain only, delete only, or retain and then delete. For high-value business records, Microsoft recommends labels in [Microsoft Purview Records Management](https://www.m365.fm/entity/microsoft-purview-records-management/).

My recommendation: start with retention policies and a plan for inactive mailboxes. Add labels later, once the baseline runs.

## Retention policies vs retention labels

Use a policy when the same rule applies to everything in a location, and a label when a single item needs its own rule. A [retention policy](https://www.m365.fm/entity/retention-policies/) applies to a location. A [retention label](https://www.m365.fm/entity/retention-labels/) applies to an item.

| Capability | Retention policy | Retention label |
|---|---|---|
| Teams, Viva Engage, Copilot and AI apps | Yes | No |
| Exchange public folders | Yes | No |
| Applied by conditions (sensitive info types, keywords, trainable classifiers) | No | Yes |
| Applied manually by users | No | Yes |
| Moves with the content | No | Yes, within your tenant |
| Mark item as a record | No | Yes |
| Disposition review | No | Yes |
| Start the period based on an event | No | Yes |

The SharePoint side of this choice is covered in [Retention policy or retention label in SharePoint](https://www.m365.fm/community/u/mirko-p/blog/retention-policy-vs-retention-label-sharepoint/).

## What happens when retention settings overlap?

If priority cleanup isn't used, Microsoft applies these rules in order:

1. Retention wins over deletion.
2. The longest retention period wins.
3. For deletion, a label's delete action beats any policy's delete action.
4. Among policies only, a scoped policy (adaptive or with includes) beats an org-wide policy.
5. Among the remaining policies, the shortest deletion period wins.

Example: an org-wide policy keeps email for seven years, and a label on one message deletes it after three. It leaves the mailbox view after three years but can't be permanently deleted until year seven.

## Which locations does retention cover?

Retention policies support these locations:

- **Exchange:** mailboxes, public folders, Microsoft 365 Group mailboxes
- **Files:** SharePoint classic and communication sites, Microsoft 365 Group sites, OneDrive accounts
- **Messages:** Teams channel messages, Teams chats, Teams call logs, Viva Engage messages, Skype for Business
- **AI:** Microsoft Copilot experiences, Enterprise AI apps, Other AI apps

Microsoft 365 Copilot interactions have no extra charge, but these AI locations require pay-as-you-go billing to be set up.

Deleted retained content is kept out of sight: in the Preservation Hold library for SharePoint and OneDrive, in Recoverable Items for Exchange, and in a hidden SubstrateHolds folder for Teams, Viva Engage and AI app messages. For Teams, see [How long Teams chat and channel messages are kept](https://www.m365.fm/community/u/mirko-p/blog/teams-chat-and-channel-message-retention-how-long/).

## Adaptive vs static scopes

A **static scope** applies to all instances of a location, or to a list of included or excluded ones. An **adaptive scope** runs a query once a day against attributes such as department, country or site URL.

| | Static scope | Adaptive scope |
|---|---|---|
| Who is covered | All instances, or a fixed include/exclude list | Whoever matches the query today |
| Limits per policy (includes) | 1,000 mailboxes, 500 Microsoft 365 Groups, 100 sites, 100 OneDrive accounts | No item limit per policy |
| Skype for Business | Specific users only (max 1,000) | Not supported |
| Exchange public folders | Supported | Not supported |
| Preservation Lock | Supported | Not supported |
| License | E3 / Business Premium level | E5 level |

New adaptive scopes can take up to five days to populate.

My recommendation: use org-wide static policies for the baseline. Use adaptive scopes where the audience follows HR data, such as "all users in Finance", and only if you have the licenses.

## Archive and inactive mailboxes

- Enabling the archive adds up to 100 GB of storage.
- Exchange Online Plan 1 and Office 365 E1 cap it at 50 GB (per the Purview service description).
- Auto-expanding archiving goes up to 1.5 TB.
- E5-level licenses get 3 TB. Rollout started mid-October 2026, expected to finish late October. Records Management must stay enabled in the user's license settings.

The default archive policy moves items older than two years from the primary mailbox to the archive. For quotas in [Exchange Online](https://www.m365.fm/entity/exchange-online/), see [Exchange auto-expanding archive delay and mailbox quota](https://www.m365.fm/community/u/mirko-p/blog/exchange-auto-expanding-archive-delay-and-mailbox-quota/).

An inactive mailbox keeps a former employee's email without a license. It only exists if a hold was on the mailbox before the account was deleted. A delete-only policy doesn't create one. Without a hold, the data is gone 30 days after the account is removed.

## Which licenses does Data Lifecycle Management need?

Static retention policies work with E3 and Business Premium, adaptive scopes and auto-apply labels need E5-level licenses, and inactive mailboxes need none. These user rights come from the Microsoft Purview service description:

| Feature | Licenses that provide user rights (examples) |
|---|---|
| Static retention policies | Microsoft 365 E3/E5, Business Premium, Office 365 E3/E5, Purview Suite |
| Publish retention labels | All licenses above, plus Microsoft 365 F1/F3 and Office 365 E1/F3 |
| Adaptive scopes, auto-apply labels | Microsoft 365 or Office 365 E5, Purview Suite, E5 Information Protection and Governance |
| Auto-apply with trainable classifiers | Microsoft 365 E5, Purview Suite, E5 Information Protection and Governance (not Office 365 E5) |
| PST import | Exchange Online Plan 2, Microsoft 365 or Office 365 E3/E5 |
| Inactive mailboxes | No usage license required |

## Pitfalls to plan for

- **Up to seven days.** New policies and published labels can take up to seven days to take effect.
- **Storage growth.** The Preservation Hold library counts against the site's storage quota.
- **Deletion overlaps.** A label or scoped policy overrides an org-wide delete even when its period is longer. With an org-wide 5-year delete and a scoped 10-year delete, content stays 10 years.
- **Auto-expanding archives.** An inactive mailbox with one can't be recovered or restored, only exported with content search.
- **Missing roles.** Without the Retention Management role, for example through the Compliance Administrator role group, staff can't manage policies and labels. Don't fall back to Global Administrator.

My rule of thumb: agree on every deletion period with legal and the business owner in writing. Retention can be extended later. Deleted content can't come back.

## Sources

- [Learn about data lifecycle management (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)
- [Learn about retention policies and retention labels (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/retention)
- [Adaptive scopes (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/purview-adaptive-scopes)
- [Limits for retention policies and retention label policies (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/retention-limits)
- [Learn about archive mailboxes (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/archive-mailboxes)
- [Learn about inactive mailboxes (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/inactive-mailboxes-in-office-365)
- [Get started with data lifecycle management (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/get-started-with-data-lifecycle-management)
- [Microsoft Purview service description (Microsoft Learn)](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description)
