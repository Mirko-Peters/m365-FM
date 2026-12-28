---
title: "Teams App Governance: A 15-Minute Checklist for Custom Apps"
summary: "Teams app governance means every custom app or card has two owners, a governed data source, a limited scope and an end date. Use this 15-minute checklist."
status: approved
publish: true
author: mirko-p
date: 2026-12-29
render: v2
topics: [teams, governance, adaptive-card-extensions, sharepoint-framework, teams-admin-center, purview]
video: IKnIq7GEdFk
video_title: "Stop Building Apps in Teams: The SharePoint ACE Trap"
video_date: 2026-12-28
keypoints:
  - "Teams app governance covers who owns an app, which data it reads, who can use it, which permissions it holds and when it is removed."
  - "In the shared SharePoint Framework model, approved API permissions aren't limited to the package or site that requested them."
  - "Retention policies don't cover SharePoint list items, but retention labels do."
  - "A sensitivity label on a team or site isn't inherited by the content stored in it."
  - "Removing a SharePoint Framework solution doesn't revoke the API permissions that were granted for it."
faq:
  - q: "Who should be responsible for Teams app governance?"
    a: "Split the work. A Teams Administrator controls availability in the Teams admin center, and a SharePoint administrator can review SharePoint Framework packages. Microsoft says a Global Administrator must approve Microsoft Graph requests from those packages. Each app also needs a business owner who decides whether it is still useful."
  - q: "Can users upload custom Teams apps without approval?"
    a: "Yes, if you let them. Microsoft Learn says a custom app uploaded by a user needs no admin approval, and admins control who can upload. The Upload custom apps option is in the Teams admin center under Teams apps > Setup policies. An app submitted for the whole organization does need admin approval."
  - q: "How long does it take to remove access to a Teams app?"
    a: "Plan for a day. Microsoft says availability changes in app centric management take up to 24 hours to take effect. In rare cases, the client can take up to six days to show them. Don't rely on this setting alone in an urgent incident. Fix or restrict the data source as well."
  - q: "Do I need a paid license to review app owners regularly?"
    a: "Not for a manual review with a list and a calendar reminder. Recurring access reviews in Microsoft Entra, which check group membership and app access, require Microsoft Entra ID Governance or Microsoft Entra Suite, although some capabilities work with Microsoft Entra ID P2. They can run weekly, monthly, quarterly or annually."
---

Teams app governance is the set of rules that decides who owns an app, which data it uses, who can open it and when it is removed. For custom apps and dashboard cards, check five things before approval: two named owners, a governed data source, reviewed permissions, a limited audience and an end date.

## What belongs on a Teams app governance checklist?

A Teams app governance checklist should ask for evidence on ten points. The checks and stop rules are my recommendation, not a Microsoft standard. They cover custom apps and Adaptive Card Extensions (ACEs).

An [ACE](https://www.m365.fm/entity/adaptive-card-extensions/) is a SharePoint Framework (SPFx) component that adds a card to the dashboard of the SharePoint app in Teams, formerly Viva Connections.

| # | Check | Evidence | Stop if |
|---|---|---|---|
| 1 | Inventory | Entry with solution ID, version, publisher and scope | There is no entry |
| 2 | Owners | One business owner and one technical owner | Only one person is named |
| 3 | Native option | Reason why a built-in card or app isn't enough | Nobody has checked |
| 4 | Data source | Link to the list, library or table | The data is a private copy |
| 5 | Retention and labels | Name of the retention label or policy | None is named |
| 6 | API permissions | List of scopes with a reason for each | A scope has no reason |
| 7 | Write access | Read-only, or a documented write path | Writes have no support owner |
| 8 | Audience | Named groups or sites | Nobody can justify "Everyone" |
| 9 | End date | Review date for the app and expiry for its content | There is no date |
| 10 | Rollback | Previous package and removal steps | Nobody has tested removal |

Fifteen minutes is enough if the requester brings the evidence. Run the list at intake, before production and once a quarter.

## What are the most common Teams app governance failures?

I would look for these five first:

- **Sprawl:** Each department gets its own card. Microsoft recommends about 20 cards at most per dashboard.
- **Missing owners:** The person who uploaded the package leaves.
- **Data silos:** Each card has its own list and column names.
- **Compliance gaps:** The card shows content that has no retention setting.
- **No end of life:** Old content stays visible because nobody set a date.

## Do Purview retention and sensitivity labels cover Teams app data?

Only partly. It depends on where the app stores its data. Three details of [Microsoft Purview](https://www.m365.fm/entity/purview/) catch teams out:

1. **Retention policies don't support SharePoint list items.** Retention labels do, except for items in system lists.
2. **Container labels aren't inherited.** A sensitivity label on a team or site can control privacy, external sharing and access from unmanaged devices. Microsoft says the items inside don't inherit it.
3. **Sensitivity labels in SharePoint are documented for files.** Microsoft's page covers Office files and, if enabled, PDFs. It doesn't mention list items.

The video suggests Purview retention labels on the source list or Dataverse table. That works for lists. [Dataverse](https://www.m365.fm/entity/dataverse/) has its own feature, long-term data retention, whose policies need a Managed Environment.

Audience targeting filters what users see but doesn't restrict access, according to a Microsoft Tech Community article. Set permissions on the source.

## How should you structure a governed Teams app or card?

Treat the app or card as a thin display layer. Deleting it should never delete data.

| Layer | Practical control |
|---|---|
| Identity | Microsoft Entra groups as owners and readers |
| Contract | One content type or Dataverse table per kind of content |
| Data pipeline | A flow or function that validates before it writes |
| Policy | Purview labels and policies, source permissions |
| Deployment | App catalog, app availability, dashboard |
| Display | ACE, tab or built-in card |

### Set up identity, contract and pipeline in that order

- **Identity:** Give a group ownership of the source site and keep two people in it.
- **Contract:** A data contract is a fixed list of required fields. For an announcement, I would use ID, title, start date, end date and owner.
- **Pipeline:** Let a flow or function check the fields and dates before it writes the item.

Microsoft warns never to put credentials or client secrets in a browser bundle, so a card must not carry an API key.

### Can an ACE write data?

Yes. The video advises keeping cards read-only, but that is a design rule. Quick views can handle Submit actions in code. Once a card writes data, review it as an application and check that the API rejects unauthorized users.

## How do you limit the scope of a custom Teams app?

Choose the narrowest scope that meets the need, and check Teams availability, SharePoint deployment and API permissions separately.

- **Teams availability:** In the [Teams admin center](https://www.m365.fm/entity/teams-admin-center/), app centric management offers **Everyone**, **Specific users or groups** and **No one**. It replaces app permission policies.
- **SharePoint deployment:** If a package supports tenant-wide deployment, **Enable this app and add it to all sites** is selected by default. Clear it unless you need it. A site collection app catalog limits a solution to one site collection.
- **API permissions:** In the shared SPFx model, other components and scripts that use the same principal can use a grant in the signed-in user's context, even if your package is limited to one site.

The [Teams app permission audit](https://www.m365.fm/community/u/mirko-p/blog/audit-teams-app-permissions-and-admin-consent-policies/) covers consent in detail.

## When should you block a custom Teams app?

Block it when the data source or permissions are unclear.

| Situation | Decision |
|---|---|
| A built-in card does the job | Use the built-in card |
| Read-only, governed source, two owners, end date | Approve for a pilot group |
| Owner or end date is missing | Return to the requester |
| Custom card collects or changes data | Review as a full application |
| Unknown data source, unexplained API scope or secret in the code | Block |

Check the built-in cards first, such as News, Events, Approvals, Quick links, Web link and Power Apps. The card designer needs no custom code. For your own card, follow the [ACE build guide](https://www.m365.fm/community/u/mirko-p/blog/adaptive-card-extension-viva-connections-dashboard-spfx/).

## How do you review and remove existing Teams apps?

In the Teams admin center, open **Teams apps** > **Manage apps** and export the catalog as a CSV file. Add the SPFx packages from your app catalogs and the cards on your dashboard. Confirm the owner, data source and end date of each entry, then keep, restrict or retire it.

If nobody claims an app, I recommend this order:

1. Set its availability to **No one**, or delete the dashboard card.
2. Check that the source data keeps its owner and retention.
3. Remove the package. For SPFx, check for page references first. For a custom Teams app, select **More commands** > **Actions** > **Delete** on its details page. Existing users lose it too.
4. Revoke its API permissions manually if no other solution needs them. Removing the package doesn't.

## Sources

- [Overview of agent and app management and governance in Teams admin center (Microsoft Learn)](https://learn.microsoft.com/en-us/MicrosoftTeams/manage-apps)
- [App centric management in Teams admin center](https://learn.microsoft.com/en-us/microsoftteams/app-centric-management)
- [Custom app policies and settings in Teams](https://learn.microsoft.com/en-us/microsoftteams/teams-custom-app-policies-and-settings)
- [SharePoint Framework enterprise guidance](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/enterprise-guidance)
- [Connect to Entra ID-secured APIs in SPFx](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/use-aadhttpclient)
- [Tenant-scoped solution deployment for SPFx](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/tenant-scoped-deployment)
- [Site collection app catalog](https://learn.microsoft.com/en-us/sharepoint/dev/general-development/site-collection-app-catalog)
- [Advanced quick view functionality](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/viva/get-started/advanced-quick-view-functionality)
- [Overview: SharePoint app in Teams](https://learn.microsoft.com/en-us/viva/connections/viva-connections-overview)
- [Edit the SharePoint app in Teams dashboard](https://learn.microsoft.com/en-us/sharepoint/homesites/create-dashboard)
- [Available dashboard cards](https://learn.microsoft.com/en-us/viva/connections/available-dashboard-cards)
- [Retention for SharePoint and OneDrive](https://learn.microsoft.com/en-us/purview/retention-policies-sharepoint)
- [Sensitivity labels for Teams, groups and sites](https://learn.microsoft.com/en-us/purview/sensitivity-labels-teams-groups-sites)
- [Sensitivity labels for files in SharePoint and OneDrive](https://learn.microsoft.com/en-us/purview/sensitivity-labels-sharepoint-onedrive-files)
- [Dataverse long-term data retention](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-retention-overview)
- [Access reviews in Microsoft Entra](https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview)
- [SharePoint audience targeting compared with permissions (Microsoft Tech Community)](https://techcommunity.microsoft.com/t5/healthcare-and-life-sciences/understanding-the-difference-between-sharepoint-audience/ba-p/4440269)
