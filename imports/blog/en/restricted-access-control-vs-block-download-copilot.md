---
title: "Restricted Access Control vs Block Download: Which Stops Copilot?"
summary: "Restricted access control vs block download: RAC removes a site from Copilot and search for non-members, block download only stops copies leaving the browser."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [restricted-access-control, block-download-policy, restricted-content-discovery, sharepoint-advanced-management, oversharing]
video: 7k4sVe88JJc
video_title: "SharePoint Premium Governance   SAM, DAG, Restricted Access and How To Keep Copilot From Seeing Too"
video_date: 2026-12-08
keypoints:
  - "Restricted access control limits a SharePoint site or OneDrive to members of up to 10 Microsoft 365 or Microsoft Entra security groups."
  - "Users outside the restricted access control groups cannot open the site or its files, even with earlier permissions or a sharing link."
  - "Microsoft states that organization-wide search and Microsoft Copilot honor restricted access control."
  - "The block download policy gives browser-only access: no download, print or sync, and no opening files in Microsoft 365 desktop apps."
  - "Microsoft does not document any effect of the block download policy on Copilot, and Copilot surfaces data users have at least view permission to."
  - "Restricted Content Discovery hides a site from organization-wide search and Copilot responses without changing permissions."
  - "Restricted access control and block download are both included for SharePoint admins once at least one Microsoft Copilot license is assigned in the tenant."
faq:
  - q: "Can I use restricted access control and block download on the same site?"
    a: "Yes. They are separate site properties set with Set-SPOSite, so one site can have both. Restricted access control decides who gets in at all, and block download decides what the people inside can take away. Use both on a board or deal site where members may only read in the browser."
  - q: "How long does it take before Copilot stops showing a restricted site?"
    a: "File access is enforced when a user opens the site or file. Search and Copilot depend on the index, and Microsoft only says this can take some time depending on the number of items. Microsoft gives no fixed duration, so test with a non-member account before you report the site as protected."
  - q: "Does adding a user to the restricted access control group give them access?"
    a: "No. Group membership only narrows who may use existing permissions. A user needs both membership in a control group and a normal permission to the site or file. Plan for both when you onboard a new team member."
  - q: "Do private and shared channel sites inherit restricted access control from the team?"
    a: "No. Shared and private channel sites are separate site collections, so the policy on the team-connected site does not cover them. Microsoft says to configure each channel site separately as a non-group-connected site."
  - q: "Can site owners manage restricted access control themselves?"
    a: "Only if an admin turns on delegation with Set-SPOTenant -DelegateRestrictedAccessControlManagement $true. Delegation is off by default. Site admins who change the policy then have to enter a justification."
---

Restricted access control vs block download comes down to one question: should a person see the content at all? Restricted access control (RAC) limits a SharePoint site or OneDrive to members of named groups, and everyone else is denied access, including in Copilot and search. The block download policy keeps content readable in the browser and only stops download, print and sync. If Copilot must not use the content, you need RAC, not block download.

## What is the difference between restricted access control and block download?

RAC controls who can enter a site. Block download controls what people who are already inside can take with them.

[Restricted access control](https://www.m365.fm/entity/restricted-access-control/) limits a site and its content to members of specified control groups. Users outside those groups cannot open the site or its files, even if they had permissions before or hold a sharing link. The check happens when the user opens a site or file.

The [block download policy](https://www.m365.fm/entity/block-download-policy/) gives users browser-only access. They cannot download, print or sync files, and they cannot open them in apps such as the Microsoft 365 desktop apps. Files also cannot be moved to other SharePoint sites, including through Power Automate. The policy is set per site, not for the whole organization.

| Question | Restricted access control | Block download policy | Restricted Content Discovery |
|---|---|---|---|
| What it limits | Who can open the site | Download, print, sync, desktop apps | Discovery in org-wide search and Copilot |
| Changes who can read content | Yes, non-members are denied | No | No |
| Honored by Copilot | Yes, per Microsoft | Not documented | Yes, for Copilot discovery |
| Existing sharing links | No longer work for non-members | Not changed; access is browser-only | Not changed |
| Scope | Site or OneDrive, up to 10 groups | Site or OneDrive, per site | SharePoint sites only |
| Typical use | Deal room, HR case files, research vault | External reviewers, auditors | Temporary hide during cleanup |

## Does block download stop Copilot from seeing a file?

Not by any documented mechanism, and no Microsoft page says it does. Microsoft's Copilot privacy documentation says Copilot surfaces organizational data that individual users have at least view permission to, and block download leaves view access intact.

The block download page does not mention Copilot at all. The only exemption it names is for apps that run in app-only mode, such as antivirus apps and search crawlers. My conclusion from these two documented facts, not a Microsoft statement: the policy does not keep a file out of the index, and a user who can read the file in the browser can still be shown its content in a Copilot answer.

My rule of thumb: treat block download as a control against file copies, never as a control against AI. If the risk is "the wrong people learn what is in this document", block download does not address it.

## How does restricted access control keep Copilot out?

RAC removes access for non-members, and Copilot only works with what the user can access. Microsoft states that organization-wide search and Microsoft Copilot honor the policy.

Three details matter in practice:

- **Membership is not permission.** A user needs both a control group membership and a normal site or file permission.
- **The index lags.** File access is enforced right away, but Microsoft says search and Copilot can take some time to reflect the policy, depending on item count.
- **Channel sites are separate.** Shared and private channel sites need their own policy, because they are separate site collections.

You can set RAC in the SharePoint admin center under **Sites > Active sites >** the site **> Settings > Restricted site access**, after allowing it tenant-wide under **Policies > Access control > Site-level access restriction**. In PowerShell:

```powershell
Set-SPOTenant -EnableRestrictedAccessControl $true
Set-SPOSite -Identity <siteurl> -RestrictedAccessControl $true
Set-SPOSite -Identity <siteurl> -AddRestrictedAccessControlGroups <group GUIDs>
```

Microsoft says enabling the tenant setting can take up to one hour. For setup details and examples, see the [restricted access control guide](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-restricted-access-control-guide/).

## When should you use block download instead of restricted access control?

Use block download when people must read the content but must not keep a copy. Typical cases are auditors reviewing financial drafts, an external design reviewer or a board pack before a meeting.

The policy is turned on with PowerShell:

```powershell
Set-SPOSite -Identity <SiteURL> -BlockDownloadPolicy $true -ExcludeBlockDownloadPolicySiteOwners $true
```

You can exclude Microsoft Entra groups with `-ExcludedBlockDownloadGroupIds`, make the site read-only with `-ReadOnlyForBlockDownloadPolicy $true`, or tie the policy to a sensitivity label. Microsoft warns that it can affect some apps, including some Office apps, Power Apps and Power Automate, and recommends a pilot with some users first. What it does not stop is covered in [block download in SharePoint: what it stops and what it does not](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-block-download-policy-limits/).

## Where does Restricted Content Discovery fit?

[Restricted Content Discovery](https://www.m365.fm/entity/restricted-content-discovery/) is the middle option. It hides a site from organization-wide search and Copilot responses, but it does not change permissions.

People with access can still open the content directly. Microsoft also says it does not affect searches from the site itself or Copilot working on a document the user already has open, and it does not remove content from the search index. Microsoft describes it as a control for the period while reviews take place, not a permanent boundary.

My recommendation: use Restricted Content Discovery to buy time on a large overshared site, and RAC once you know who should really be inside.

## Which licenses do these controls need?

Both are [SharePoint Advanced Management](https://www.m365.fm/entity/sharepoint-advanced-management/) features. Microsoft's licensing page says SharePoint admins get access to SAM features once at least one Microsoft Copilot license is assigned in the organization, and it lists restricted access control and the block download policy, including for Teams meeting recordings, as included.

The video calls the bundle "SharePoint Premium". Check the licensing page rather than old bundle names, because the feature list and exceptions change.

## How do you choose for a specific site?

Ask two questions in this order:

1. Should anyone outside a known group learn what is in this site, by any route? If no, apply RAC.
2. Of the people allowed in, should anyone be prevented from keeping a copy? If yes, add block download.

If you are unsure, the first question decides. Based on the documented permission model, a site that is protected only by block download stays readable for Copilot by everyone who can view it. To find which sites need either control, start with the [data access governance reports](https://www.m365.fm/entity/data-access-governance-reports/) and their [oversharing](https://www.m365.fm/entity/oversharing/) signals.

## Sources

- [Restricted access control for SharePoint and OneDrive (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/restricted-access-control)
- [Block download policy for SharePoint sites and OneDrive (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/block-download-from-sites)
- [Restrict discovery of SharePoint sites and content (Microsoft Learn)](https://learn.microsoft.com/sharepoint/restricted-content-discovery)
- [Data, privacy and security for Microsoft Copilot (Microsoft Learn)](https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy)
- [SharePoint Advanced Management licensing (Microsoft Learn)](https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-licensing)
- [Microsoft Copilot best practices with SharePoint (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices)
- [Implement SharePoint Advanced Management tools to prepare for Microsoft 365 Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/training/modules/implement-microsoft-365-copilot/3-implement-sharepoint-advanced-management-tools)
