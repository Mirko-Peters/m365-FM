---
title: "SharePoint ECM: How to Build an Audit-Ready Document System"
summary: "SharePoint works as an ECM system when you pair it with Microsoft Purview. See the setup steps, license needs and pitfalls for audit-ready documents."
status: approved
publish: true
author: mirko-p
date: 2026-12-29
render: v2
topics: [sharepoint, purview, sharepoint-content-types, sharepoint-document-libraries, retention-labels, dlp]
video: BBromZjXajY
video_title: "Microsoft Purview & SharePoint: Build an Audit-Ready ECM Fortress"
video_date: 2026-12-28
keypoints:
  - "SharePoint ECM needs two layers: SharePoint for sites, libraries and metadata, and Microsoft Purview for retention, records, sensitivity labels and DLP."
  - "A retention label can start its clock when a file is created, modified or labeled, or when an event occurs. It can't simply read a contract date column."
  - "A locked record can be moved to another SharePoint site only if it was never unlocked. Moves within the same site are allowed."
  - "Encrypted files that contain Document IDs can't be processed by SharePoint if the encryption was applied in desktop apps."
  - "Default library labels, event-based retention and labels that declare records require E5-level licensing, while manual retention labels are included in E3."
faq:
  - q: "Do I need a Records Center site in SharePoint?"
    a: "No. Microsoft lists the Record Center site template as unsupported since January 2025 and recommends retention labels instead. A normal site with a records library and Purview retention labels is the better starting point for a new setup."
  - q: "Can I still use SharePoint information management policies?"
    a: "Avoid them. Microsoft's deprecation timeline lists information management policies and in-place records management as unsupported from April 2026. Microsoft doesn't migrate the configuration to Purview for you, and it warns that older features might disappear from the user interface or stop working as expected."
  - q: "How long do new retention labels take to appear in SharePoint?"
    a: "Microsoft says published labels typically appear within one day in SharePoint and OneDrive, but you should allow up to seven days. Plan this delay before a pilot or an import, so users don't start filing contracts without a label."
  - q: "Can SharePoint block downloads to private laptops?"
    a: "Yes. You can block unmanaged devices or allow limited, web-only access, for the whole organization or for single sites. With limited access, users can't download, print or sync files. The feature relies on Microsoft Entra Conditional Access policies."
---

SharePoint ECM means using SharePoint as your enterprise content management system: SharePoint stores and structures documents, and Microsoft Purview controls how long they are kept and helps stop risky sharing. To make it audit-ready, give each site one purpose, separate drafts from records, use content types, then add retention labels, sensitivity labels and DLP.

## Is SharePoint an ECM system?

Yes, but only together with Microsoft Purview. SharePoint alone covers part of ECM: it provides sites, libraries, versions, metadata and permissions. Retention, records, disposition and data loss prevention (DLP) come from [Microsoft Purview](https://www.m365.fm/entity/purview/).

| ECM task | Tool | License level per Microsoft |
|---|---|---|
| Structure and find documents | Content types and columns | SharePoint |
| Keep or delete by rule, label set manually | Published retention labels | E3 or E5 |
| Label a whole library by default | Default retention label | E5 level |
| Declare a record | Record label | E5 level |
| Start retention at an event, such as contract end | Event-based retention label | E5 level |
| Classify and encrypt manually | Sensitivity labels | E3 or E5 |
| Classify automatically | Auto-labeling | E5 level |
| Stop risky sharing of files | DLP for SharePoint | E3 or E5 |

"E5 level" is my shorthand for Microsoft 365 E5 and qualifying alternatives such as the Purview Suite. Check the service description below.

My recommendation: if you need locked records, event-based retention or labels that users don't have to set themselves, budget for E5-level licenses first.

## Why do SharePoint ECM projects fail?

In my view, they fail when a deep folder tree is copied from a file share and nobody defines owners, document types or retention. A folder path doesn't tell a policy whether a file is a signed contract.

Three legacy ideas add trouble:

- **The Records Center as a central vault.** Microsoft ended support for the site template in January 2025 and recommends retention labels instead.
- **Information management policies.** Microsoft lists them as unsupported from April 2026 and doesn't migrate them automatically.
- **"Search will find it."** Search can't tell an auditor which of three copies was approved.

## How do you set up SharePoint as an ECM system?

Start with one site. Give it one purpose, one owner and a deputy, then separate content by its stage. I would start with three libraries:

| Library | Content | Control |
|---|---|---|
| Working drafts | Documents in progress | Team can edit, versioning on |
| Published | Approved policies and procedures | Few editors, many readers |
| Records | Signed contracts, final evidence | Retention label that declares a record |

Build it in this order:

1. **Write the file plan.** List document type, owner, retention period, start of the period and action at the end. Legal or compliance has to approve the periods.
2. **Create the content types.** Use the **Content type gallery** in the SharePoint admin center, so each type can be reused across sites.
3. **Add only useful columns.** For contracts, I would use contract ID, counterparty, status and end date. My rule of thumb: five to seven columns at most.
4. **Set simple permissions.** Work with owners, members and visitors. Record a reason and an end date for each exception.
5. **Turn on versioning.** Retention can keep all versions of a file only if versioning is on.

The guide to [SharePoint metadata vs folders](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-metadata-vs-folders/) shows when a folder is still the right choice.

### Should records stay in the same site?

Yes, in most cases. A record can always be moved within its site. Across sites, a locked record can be moved only if it was never unlocked. If you plan a separate archive site, move the file before anyone unlocks it.

## How do retention labels make SharePoint content audit-ready?

A retention label attaches the retention rule to the document itself. The settings travel with the file when it moves within your Microsoft 365 tenant. A label that declares a record also blocks deletion, and blocks content edits while the record is locked.

The video suggests keeping contracts for years "from effective date", but Purview can't start from a date column. Microsoft documents four options: created, last modified, labeled, or an event. For contracts, use event-based retention, which needs E5-level licensing:

1. Create a label with an event type such as "Contract ended".
2. Give the documents an asset ID, for example the contract number.
3. When the contract ends, create the event with that asset ID and the date.

Don't leave the asset ID empty. Otherwise, all content with labels of that event type gets the same retention date, and a triggered event can't be canceled.

"Record" also doesn't mean "nobody can ever change it". By default, users with Contribute permissions can unlock a record, edit it and lock it again. The earlier version is kept. An admin can turn off record versioning. See [Microsoft Purview Records Management explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-purview-records-management-explained/).

## How do sensitivity labels protect SharePoint documents?

Sensitivity labels classify a file and can encrypt it, so the protection stays with the file after download. Retention labels only answer how long you keep it. A document can carry one of each.

Encryption has side effects. Sensitivity label support for SharePoint files must be turned on for the tenant. Without it, search, eDiscovery and DLP can't process encrypted files. Even with it:

- Files encrypted in desktop apps can't be processed if they contain **Document IDs**.
- Files can't be processed if their label sets an expiration for user access, and they don't appear in search.
- Labeled, encrypted Office files over 12 MB can no longer be processed after you copy or move them to another site.

My recommendation: don't encrypt every record. Use encryption for the few types that need it, and test search, eDiscovery and a move between sites with real files.

## How does DLP stop leaks from SharePoint?

A DLP policy checks files for sensitive content and can block people outside your organization from accessing them. It can also show a policy tip and, if you allow it, let users override the block with a justification.

Start in simulation mode. For SharePoint, it evaluates existing, new and changed items without enforcing anything. A simulation runs for up to 15 days, and its data is kept for 30 days. The steps are in [your first DLP policy for SharePoint](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-dlp-policy/).

## How do you keep a SharePoint ECM system audit-ready?

Audit-ready means you can show, for any record, who approved it, which version applies, how long it is kept and who has access. To stay there, review on a fixed schedule and practice retrieving evidence. My suggested routine:

- **Every two weeks:** check DLP overrides and new external shares.
- **Every quarter:** confirm owners, permissions and exceptions.
- **Every year:** confirm the site's purpose and the file plan.
- **Twice a year:** pick one signed contract and show its version history, retention label and access list.

The video promises retrieval in under five minutes with a prepared eDiscovery case template. Treat that as a target, not a product feature.

No setting makes you compliant with ISO 27001, GDPR or SOC 2 on its own. Your file plan, approvals and reviews have to explain the evidence.

## Sources

- [Learn about retention policies and retention labels](https://learn.microsoft.com/purview/retention)
- [Records management: compare restrictions](https://learn.microsoft.com/en-us/purview/records-management#compare-restrictions-for-what-actions-are-allowed-or-blocked)
- [Record versioning](https://learn.microsoft.com/en-us/purview/record-versioning)
- [Event-based retention](https://learn.microsoft.com/en-us/purview/event-driven-retention)
- [Create and apply retention labels](https://learn.microsoft.com/en-us/purview/create-apply-retention-labels)
- [Retention for SharePoint and OneDrive](https://learn.microsoft.com/en-us/purview/retention-policies-sharepoint)
- [Sensitivity labels for files in SharePoint and OneDrive](https://learn.microsoft.com/en-us/purview/sensitivity-labels-sharepoint-onedrive-files)
- [Learn about data loss prevention](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
- [DLP simulation mode](https://learn.microsoft.com/en-us/purview/dlp-simulation-mode-learn)
- [Create or customize a content type](https://learn.microsoft.com/en-us/sharepoint/create-customize-content-type)
- [Control access from unmanaged devices](https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices)
- [Microsoft Purview eDiscovery](https://learn.microsoft.com/en-us/purview/edisc)
- [Microsoft Purview service description](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description)
- [Create a Records Center (Microsoft Support)](https://support.microsoft.com/en-us/sharepoint/admin/create-a-records-center)
- [Deprecation timeline for older SharePoint records features](https://learn.microsoft.com/sharepoint/use-microsoft-purview-risk-and-compliance-solutions)
- [Learn about sensitivity labels](https://learn.microsoft.com/en-us/purview/sensitivity-labels)
