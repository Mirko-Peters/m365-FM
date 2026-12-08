---
title: "Dataverse vs SharePoint Lists: Which to Use for Your App"
summary: "Dataverse vs SharePoint lists: use a list for simple team tracking on Microsoft 365 licenses, Dataverse when apps share related data with role-based security."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [dataverse, microsoft-lists, sharepoint, power-apps, power-apps-premium, power-apps-delegation, dataverse-security-roles, sharepoint-list-view-threshold]
video: VihobIAa3bs
video_title: "What is Microsoft Dataverse? The Ultimate Guide for Beginners"
video_date: 2026-10-17
keypoints:
  - "SharePoint lists need no premium Power Apps license. Dataverse is a premium connector: every app user needs a premium license, or the app runs on pay-as-you-go billing."
  - "A list can hold up to 30 million items, but views and queries are bound by the 5,000 item list view threshold, which can't be changed in SharePoint Online."
  - "Dataverse adds what lists lack: business units, security roles, field-level security, per-column change auditing, server-side business rules and mobile offline."
  - "In Power Apps, SharePoint delegation has gaps: Not doesn't delegate, ID columns only delegate with =, and Person columns only on Email and DisplayName."
  - "Rule of thumb: one team, one flat list, no sensitive columns means SharePoint. Several apps, related tables or per-role access means Dataverse."
faq:
  - q: "Can I start with a SharePoint list and move to Dataverse later?"
    a: "Yes, but plan for rework. A canvas app's formulas, lookups and person columns are written against the SharePoint connector, so switching the data source means rebuilding galleries, forms and filters. Moving early is cheaper than moving after the app has many users."
  - q: "Do guests work with Dataverse apps the same way as with SharePoint lists?"
    a: "Not quite. Microsoft's comparison says list guests can't create or delete lists, while Dataverse guests must exist in Microsoft Entra ID as B2B users. Guests running a Dataverse app also need the right license, so check that before inviting external partners."
  - q: "Should I use Azure SQL instead of Dataverse or SharePoint?"
    a: "Only if developers own the app. SQL Server is a delegable data source in Power Apps, but Microsoft classifies the SQL connector as premium, so users need the same premium license as for Dataverse. You also design the schema, security and backups yourself, which Dataverse gives you out of the box."
  - q: "How do I migrate a SharePoint list to Dataverse?"
    a: "In Power Apps, go to Tables > New table > Create with external data > SharePoint list (preview). Power Apps proposes columns, previews 20 rows and loads the full data after you save. Image, managed metadata, attachment and system columns aren't carried over, and there's no ongoing sync, so rebuild the app's data connections and permissions afterwards."
---

Dataverse vs SharePoint lists comes down to complexity and licensing. Use a SharePoint list for simple team tracking that runs on your existing Microsoft 365 licenses. Use Dataverse when several apps or teams share related data, need role-based security or business rules, and you can pay for premium Power Apps licenses or pay-as-you-go.

This guide shows where each option hits its limits, what it costs, and when an app has outgrown its list. If you're new to Dataverse itself, start with [What Is Microsoft Dataverse? A Beginner's Guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/) and come back here for the decision.

## How do Dataverse and SharePoint lists compare?

A SharePoint list is a flat list with site permissions. Dataverse is a relational database with its own security model and server-side logic. Sources for each row are listed at the end.

| | SharePoint list | Dataverse |
|---|---|---|
| Data types | 15 | 24 |
| Size | Up to 30 million items per list | No specified row limit, bound by your capacity |
| Query limit | 5,000 item list view threshold, can't be changed online | No list-view-style threshold; API request limits per user license apply |
| Security | Owners, Members, Visitors, Designers, Approvers and custom permission levels | Security roles, business units, hierarchy and field-level security, auditing, customer-managed keys |
| Logic | Calculations and rollups | Business rules, business workflows, calculations, rollups |
| Offline in canvas apps | No built-in offline; only workarounds with SaveData/LoadData | Built-in offline with sync and conflict handling |
| Developer options | REST API, Microsoft Graph | REST API, SDK, plug-ins, webhooks, Service Bus and Event Hub integration |
| Power Apps license | Covered by Microsoft 365 | Premium license per user, or pay-as-you-go |

## When should you use a SharePoint list instead of Dataverse?

Use a SharePoint list when one team owns a simple, flat set of records and everyone with site access may see all of it. Typical examples are an equipment loan tracker, a request log, an event sign-up or a small asset register.

Lists also fit a fixed budget. Microsoft Learn states that SharePoint is included with standard Microsoft 365 licensing and needs no premium connector licensing in Power Apps.

View formatting, notification rules and Power Automate cover a lot, as our [Microsoft Lists tips](https://www.m365.fm/community/u/mirko-p/blog/microsoft-lists-tips-views-rules-and-limits/) show.

## When is Dataverse the better choice?

Choose Dataverse when data is related, shared across apps, or must look different for different roles. Three signals point to it:

- **Related data.** Customers have contacts, contacts have cases, cases have activities. Lists can link with lookup columns, but Dataverse is built for relational data and has full Common Data Model support, so Dynamics 365 and Power Apps share the same account and contact tables.
- **Access by role.** A sales rep should only see their own customers, a manager the whole team, and nobody outside HR the salary column. Dataverse handles that with security roles, business units and field-level security that apply in every app touching the table. In a list, item-level permissions get messy fast. Microsoft supports up to 50,000 unique permissions per list but recommends staying under 5,000.
- **Rules that must always hold.** A Dataverse business rule runs on the table, not on one screen. If two apps write to the same table, both get the same validation.

My recommendation: if you catch yourself hiding columns in a canvas app because "users shouldn't see that", the data belongs in Dataverse. Hiding a field in the UI doesn't protect the list itself.

## How much does Dataverse cost compared to SharePoint lists?

A SharePoint list costs nothing extra beyond Microsoft 365. Dataverse needs a premium license for every user of the app, or pay-as-you-go billing. Microsoft Learn is explicit: Dataverse is a premium connector, so app users need premium licensing.

On Microsoft's US pricing page, Power Apps Premium costs $20.00 per user per month, billed yearly, with a volume price of $12.00 from 2,000 seats. Pay-as-you-go is an alternative that bills usage through an Azure subscription. The older Power Apps per app license is no longer available to new customers through some purchase channels since January 2, 2026.

Flows count too. Microsoft 365 licenses cover Power Automate with Microsoft 365 data and standard connectors, so a flow on a SharePoint list runs without extra licenses. Microsoft Learn states that a standalone Power Apps, Power Automate or Copilot Studio plan is needed to run apps, flows or bots with Dataverse.

Storage is the second cost line. Each Power Apps Premium license (formerly per user) adds 250 MB of database and 2 GB of file capacity to the tenant pool. Extra database capacity is listed at $40.00 per GB per month, billed yearly.

My own estimate: 15 users on Power Apps Premium cost about $300 per month. If working around list limits costs a maker more than a few hours a month, Dataverse pays for itself. For 2,000 users filling in a simple form, the same math gives $24,000 per month at the volume price, and Dataverse rarely pays for itself there.

## What breaks first when a SharePoint list app grows?

Delegation breaks first, and it fails quietly. The list view threshold comes next, and it shows up as blocked views and errors.

**Delegation.** Power Apps pushes filters to the data source where it can. When it can't, it only processes the first 500 rows by default, or up to 10,000 if you raise the data row limit. With SharePoint, Microsoft documents several gaps:

- `Not` doesn't delegate.
- ID columns only delegate with `=`, not `<` or `>`.
- Person columns delegate only on Email and DisplayName.
- `IsBlank` on text doesn't delegate, and `StartsWith` doesn't delegate on Choice or Lookup subfields.
- Sorting doesn't delegate on complex columns.

**List view threshold.** A list can store 30 million items, but any view or query that touches more than 5,000 at once is blocked, and Microsoft Support confirms that value can't be changed in SharePoint Online. Indexed columns and filtered views help. Our guide to [large lists and the list view threshold](https://www.m365.fm/community/u/mirko-p/blog/large-libraries-and-the-list-view-threshold/) shows how.

My tip: set the data row limit to 1 while you build, as Microsoft suggests. Anything that isn't delegated returns one record and you see the problem on day one instead of in production.

## Can you use SharePoint and Dataverse together?

Yes, and for documents you should. With SharePoint integration turned on, users of Dataverse apps create folders and manage Word, Excel and PowerPoint files that are stored in SharePoint, right from the Dataverse row. Records live in Dataverse, files in a SharePoint library. An admin has to set up server-based SharePoint integration for the environment and turn on document management for each table first.

## SharePoint list or Dataverse: which should you pick?

Pick a SharePoint list if most of these are true:

- One team owns the data, and all site members may see all rows.
- The data is a single flat table, or one or two lookups at most.
- Filtered views stay well under the 5,000 item list view threshold.
- Users only have Microsoft 365 licenses and that won't change.

Pick Dataverse if any of these are true:

- Several apps, flows or Dynamics 365 apps work on the same records.
- Access must differ by role, team or region, or columns hold sensitive data.
- You need record-level change auditing, business rules on the server, or mobile offline.
- The app is business-critical and will be deployed through solutions across environments.

Skip Dataverse for Teams. Since November 15, 2026 no new environments can be created, and environments that aren't upgraded are suspended on September 15, 2027 and decommissioned on October 30, 2027.

## Related

- [Microsoft Dataverse](https://www.m365.fm/entity/dataverse/)
- [Microsoft Lists](https://www.m365.fm/entity/microsoft-lists/)

## Sources

- [Set up SharePoint integration (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/set-up-sharepoint-integration)
- [Compare data sources: Lists, Dataverse for Teams and Dataverse (Microsoft Learn)](https://learn.microsoft.com/power-apps/teams/compare-data-sources)
- [Benefits of using Power Apps with SharePoint (Microsoft Learn)](https://learn.microsoft.com/training/modules/get-started-power-apps-sharepoint/benefits)
- [SharePoint limits (Microsoft Learn)](https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits)
- [Manage large lists and libraries (Microsoft Support)](https://support.microsoft.com/office/manage-large-lists-and-libraries-b8588dae-9387-48c2-9248-c24122f07c59)
- [Understand delegation in a canvas app (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/canvas-apps/delegation-overview)
- [Connect to SharePoint from a canvas app (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/canvas-apps/connections/connection-sharepoint-online)
- [Licensing overview for Microsoft Power Platform (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/pricing-billing-skus)
- [Power Platform licensing FAQs (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq)
- [Power Apps pricing (Microsoft)](https://www.microsoft.com/power-platform/products/power-apps/pricing)
- [Requests limits and allocations (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/api-request-limits-allocations)
- [Mobile offline for canvas apps overview (Microsoft Learn)](https://learn.microsoft.com/power-apps/mobile/canvas-mobile-offline-overview)
- [SharePoint, OneNote and OneDrive integration with Dataverse (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/data-platform/sharepoint-onedrive-onenote-intro)
- [Create a Dataverse custom table (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-create-entity)
- [Important changes coming in Power Platform (Microsoft Learn)](https://learn.microsoft.com/power-platform/important-changes-coming)
