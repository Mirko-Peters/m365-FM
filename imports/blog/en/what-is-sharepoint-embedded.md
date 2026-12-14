---
title: "What Is SharePoint Embedded? Containers, Billing and Use Cases"
summary: "SharePoint Embedded is API-only file storage for apps that keeps content in the customer's Microsoft 365 tenant. How containers, billing and limits work."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [sharepoint-embedded, sharepoint, purview, graph, copilot-grounding, microsoft-loop]
video: wH5V9WEldbE
video_title: "SharePoint Embedded   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "SharePoint Embedded is a cloud-based, API-only file and document management system with no end-user interface and no no-code option. Apps reach it through Microsoft Graph."
  - "Apps store files in containers. A container is an API-only document library and its own security and compliance boundary."
  - "A container type defines the owning app, access privileges and billing accountability, and each owning app owns exactly one container type."
  - "Containers and content are stored in the consuming tenant, so that tenant's Microsoft Purview controls such as DLP, retention, sensitivity labels, eDiscovery and auditing apply."
  - "Storage is billed pay-as-you-go through an Azure subscription and doesn't count against Microsoft 365 storage entitlements."
  - "The billing model, standard or pass-through, is fixed when the container type is created and can only be changed by re-creating it."
  - "Deleted containers are permanently purged after 93 days unless a retention policy changes the outcome."
faq:
  - q: "Do I need a SharePoint site to use SharePoint Embedded?"
    a: "No. SharePoint Embedded doesn't create SharePoint sites. Your app creates containers through Microsoft Graph, and users work with the files inside your app. Containers do count toward the tenant limit of 2 million containers and sites."
  - q: "Can a trial container type be moved to production later?"
    a: "No. Microsoft Learn says a trial container type can't be converted to production. You create a new container type with standard or pass-through billing and move your test data yourself if you need it."
  - q: "Who manages SharePoint Embedded containers in a customer tenant?"
    a: "The consuming tenant's admins do. In the SharePoint admin center, the SharePoint Embedded node lists active, archived and deleted containers. The SharePoint Embedded Administrator role or a Global Administrator can manage them."
  - q: "Can Microsoft 365 Copilot read SharePoint Embedded content?"
    a: "Only after content discoverability is enabled on the container type. Microsoft Learn says nothing is exposed automatically and an app can't expose content by changing its own configuration, because tenant governance controls the setting."
  - q: "How large can a SharePoint Embedded container get?"
    a: "Microsoft Learn lists 25 TB of storage per container, 30 million files and folders per container and a 250 GB maximum file size. Storage per container type per consuming tenant is 100 TB by default and can be raised on request."
---

SharePoint Embedded is a cloud-based, API-only file and document management system that applications use to store files inside the customer's own Microsoft 365 tenant. It has no website or library for users to open. An app reaches it through Microsoft Graph and stores files in containers. Users only see the app, while the files stay under the tenant's Microsoft Purview rules and storage is billed through Azure.

## What is SharePoint Embedded used for?

SharePoint Embedded gives custom apps Microsoft 365 file storage, Office co-authoring and compliance without building those pieces from scratch. Microsoft names three groups of users: Microsoft products such as Loop and Designer, independent software vendors (ISVs) that embed document management in their apps, and enterprises that store app content outside their regular Microsoft 365 storage entitlements.

If you use Loop, you already use it: Loop app workspaces and Teams chat notes live in SharePoint Embedded containers (see [Microsoft Loop explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-loop-explained-components-teams-tips/)). Copilot Pages and Copilot Notebooks created before November 2025 also sit in a user-owned SharePoint Embedded container, while newer ones are stored in OneDrive (see [where Copilot stores its data](https://www.m365.fm/community/u/mirko-p/blog/copilot-data-retention-residency-and-storage-explained/)).

A typical ISV case is a contract tool sold to legal departments whose IT won't put contracts in a vendor cloud. With SharePoint Embedded, each customer's contracts stay in its tenant under its DLP and retention rules.

## How does SharePoint Embedded work?

An app stores files in containers, and containers are grouped by a container type that the app owns.

| Term | What it is |
|---|---|
| Container | The basic storage unit, an API-only document library. It holds files, folders and versions and defines a security and compliance boundary. |
| Container type | A resource that defines the relationship, access privileges and billing accountability between an app and a set of containers. |
| Owning application | The one app that owns a container type. The relationship is strictly 1:1. |
| Developer tenant | The Microsoft Entra ID tenant where the container type is created. |
| Consuming tenant | The tenant where the container type is used. Containers and content are stored here. |

An app can create many containers per consuming tenant, such as one per customer, project or case, each with its own permissions. The container type is an immutable property of every container. For an internal line-of-business app, the developer tenant and the consuming tenant are the same organization.

### What limits apply to SharePoint Embedded?

Default limits from Microsoft Learn, some adjustable on request:

- 25 container types per developer tenant, one of which can be a free trial.
- 25 TB per container and 30 million files and folders per container.
- 250 GB maximum file size and 500 versions per file by default.
- 3,000 resource units per minute per container and 12,000 per app per tenant for API calls.

My rule of thumb: plan containers around the per-container limit. One shared container for a busy app hits throttling much sooner than one per customer or project.

## Is SharePoint Embedded secure and compliant?

Yes, because the content never leaves the consuming tenant. It is subject to that tenant's settings, including Microsoft Purview eDiscovery, auditing, DLP, retention, sensitivity labels and Conditional Access.

The app builds none of this: existing [Microsoft Purview](https://www.m365.fm/entity/purview/) policies apply to its documents, and audits use the tenant's own records.

Deletion has two safety nets. Files go to the container's recycle bin. Deleted containers move to the deleted container collection and are permanently purged after 93 days unless a retention policy changes the outcome. Admins restore them under **SharePoint Embedded > Deleted containers** in the SharePoint admin center.

Microsoft 365 Copilot only sees this content when content discoverability is enabled on the container type, a setting under tenant governance that the app can't change through its own configuration. Apps can also ground their own agents on container content through the Copilot Retrieval API (in preview for the `sharePointEmbedded` data source).

## How is SharePoint Embedded billed?

SharePoint Embedded is billed pay-as-you-go through an Azure subscription, and its storage doesn't count against Microsoft 365 storage entitlements. Four meters apply: storage, archived storage, API transactions and egress. Downloads to Office desktop clients or Office for the web are exempt from egress charges.

| Billing model | Who pays | Fits |
|---|---|---|
| Standard | The tenant that owns or develops the app | Internal apps, vendors that absorb costs |
| Pass-through | The consuming tenant registered to use the app | ISVs selling to many customers |
| Trial | No Azure billing profile | Exploring in the developer tenant only |

The billing model is fixed when you create the container type. To switch, you delete it and create a new one. The trial runs for up to 30 days, allows up to five containers of up to 1 GB each, and can't be converted to production. Check the current Azure rates before you budget.

My recommendation: pick the billing model before writing production code, and set alerts on the Azure subscription early, because API transactions are metered and a runaway retry loop shows up on the bill.

## SharePoint Embedded vs SharePoint site vs Blob Storage: which should you choose?

Choose SharePoint Embedded when the app you build must be the only way to reach the files. Choose a SharePoint site when people need a ready-made place to work.

| Criterion | SharePoint site | SharePoint Embedded | Azure Blob Storage |
|---|---|---|---|
| User interface | Yes, browsable sites and libraries | None, your app is the UI | None |
| Where data lives | Customer tenant | Customer (consuming) tenant | Your storage account |
| Purview compliance | Yes | Inherited from the tenant | You build it |
| Office co-authoring | Yes | Yes, Word, Excel and PowerPoint on web and desktop | You build it |
| Storage billing | Microsoft 365 storage entitlement | Azure, pay-as-you-go | Azure |
| Users can bypass the app | Yes, if they have permission | No site to open | Depends on your design |

One practical catch: editing opens in Office for the web or desktop, not inside your app. To keep users in your interface, show a read-only preview and hand off to Office only for editing. There is no no-code path, so this stays a developer decision. The [SharePoint Embedded entity page](https://www.m365.fm/entity/sharepoint-embedded/) collects related topics.

## How do you get started with SharePoint Embedded?

1. Create a container type in your developer tenant: trial to explore, standard or pass-through billing for production.
2. Register the container type in each consuming tenant.
3. Have your app create containers through Microsoft Graph and set permissions per container.

SharePoint Embedded is available in the Microsoft 365 commercial cloud, Microsoft 365 GCC and Microsoft 365 operated by 21Vianet. It isn't yet available in GCC High or DoD.

## Sources

- [Overview of SharePoint Embedded](https://learn.microsoft.com/en-us/sharepoint/dev/embedded/overview)
- [SharePoint Embedded app architecture](https://learn.microsoft.com/en-us/sharepoint/dev/embedded/development/app-architecture)
- [Understand container types and containers](https://learn.microsoft.com/en-us/sharepoint/dev/embedded/plan/container-types-containers)
- [Understand limits and calling patterns](https://learn.microsoft.com/en-us/sharepoint/dev/embedded/plan/limits-calling-patterns)
- [Create and configure a container type](https://learn.microsoft.com/en-us/sharepoint/dev/embedded/build/create-container-type)
- [SharePoint Embedded billing](https://learn.microsoft.com/en-us/sharepoint/dev/embedded/administration/billing/billing)
- [Manage containers in SharePoint admin center](https://learn.microsoft.com/en-us/sharepoint/dev/embedded/admin/manage-containers-sharepoint-admin-center)
- [Add Microsoft 365 Copilot and agent experiences](https://learn.microsoft.com/en-us/sharepoint/dev/embedded/build/agent-experiences)
- [Office experiences in SharePoint Embedded](https://learn.microsoft.com/en-us/sharepoint/dev/embedded/development/content-experiences/office-experience)
- [Loop storage](https://learn.microsoft.com/en-us/microsoft-365/loop/loop-storage)
- [Copilot Pages and Copilot Notebooks storage](https://learn.microsoft.com/en-us/microsoft-365/loop/cpcn-storage)
