---
title: "Power BI SharePoint List Slow? Causes and Fixes for Refresh"
summary: "Power BI SharePoint list slow to refresh? Most delays come from extra columns, lookup expansions and full reloads. Fix the query, the view and the schedule."
status: approved
publish: true
author: mirko-p
date: 2026-12-22
render: v2
topics: [power-bi, sharepoint, microsoft-lists, power-query, incremental-refresh, query-folding]
video: zdsBvMDbez4
video_title: "How Power BI Turns SharePoint Chaos Into Clarity   Fix Slow Lists, Shadow Apps and Reporting Pain In"
video_date: 2026-12-08
keypoints:
  - "A slow SharePoint list refresh in Power BI usually comes from loading columns the report never uses, expanding lookups and reloading every row on each refresh."
  - "With the 2.0 SharePoint Online list connector, the Default view mode returns only the columns of the list's default view, so a lean view means a lean query."
  - "The 2.0 connector allows a maximum of 12 join operations per query, so lists with many lookup columns can fail rather than just slow down."
  - "On shared capacity, a semantic model refresh must finish in less than two hours, and up to eight scheduled refreshes per day are allowed."
  - "Incremental refresh is supported with Power BI Pro, but if the date filter doesn't fold to the source, Power Query retrieves all rows and the refresh stays slow."
  - "SharePoint in Microsoft 365 has a list view threshold of 5,000 items that can't be changed, while a list can store up to 30 million items."
faq:
  - q: "Does switching from the 1.0 to the 2.0 SharePoint list connector fix slow refresh?"
    a: "Not automatically. Microsoft describes the 2.0 connector as using improved APIs with greater usability, and it adds the All and Default view modes. The bigger win is Default view mode with a lean list view. The two versions aren't backwards compatible, so test the switch in a copy of the report."
  - q: "Can I refresh a SharePoint list report more than eight times a day?"
    a: "Not on shared capacity, where Power BI allows eight scheduled refreshes per day. Semantic models on Premium, Premium Per User or Fabric capacity can schedule up to 48 refreshes per day. Manual Refresh now runs don't count against the quota."
  - q: "Do I need a gateway to refresh a SharePoint Online list?"
    a: "A SharePoint Online list is a cloud source, so a gateway is usually not involved. If your report combines the list with on-premises data, the semantic model uses a gateway connection, and Microsoft notes that a semantic model can only use a single gateway connection. Microsoft also warns that a refresh that retrieves all rows can run out of resources in an on-premises data gateway."
  - q: "Why is the Power Query editor slow while I build the SharePoint query?"
    a: "The preview has to render again each time you add a step. Microsoft recommends a Keep First Rows step while you develop the query and removing it once all steps are in place. Doing expensive operations such as sorts last also keeps the preview fast."
  - q: "When should a SharePoint list be replaced as a Power BI source?"
    a: "When the list gets close to the limits of lookups, refresh duration or item counts, or when several apps write to it. At that point a relational source such as Dataverse or a database usually refreshes more predictably. Compare the options before migrating, because forms and flows depend on the list too."
---

A Power BI SharePoint list report is slow to refresh mostly because the query pulls every column, expands lookup columns and reloads all rows each time. Fix it in three places: shrink the query with the 2.0 connector's Default view mode, remove unused columns early in Power Query, and match the refresh schedule and method to the list size.

## Why is my Power BI SharePoint list refresh slow?

Power BI reads the list through the SharePoint API and gets its full storage structure: system columns, nested records for person and lookup fields, and every row on every refresh.

| Symptom | Likely cause | Fix |
|---|---|---|
| Refresh takes minutes for a few hundred rows | Many system and unused columns, expanded records | Default view mode with a lean view, remove columns early |
| Query fails on a list with many lookups | 2.0 connector limit of 12 join operations per query | Default view with fewer than 12 lookup columns |
| Columns missing after switching views | Default view is a Calendar or Board view | Set a standard list view as default |
| Refresh fails in the service but works in Desktop | Two-hour limit on shared capacity | Reduce data, incremental refresh, or capacity |
| Editor freezes while you add steps | Preview renders again for each new step | Keep First Rows while developing |
| Report itself feels slow after refresh | Model or visuals, not the source | Check the report layers separately |

My rule of thumb: if refresh is slow but the report is fast once loaded, the problem is the query. If both are slow, start with [the four layers of a slow Power BI report](https://www.m365.fm/community/u/mirko-p/blog/power-bi-report-slow-causes-fixes/).

## How do you reduce the columns Power BI loads from a SharePoint list?

Use the 2.0 SharePoint Online list connector with view mode **Default**, and point the list's default view at only the columns you report on.

The 2.0 connector offers two view modes. **All** returns all user-created and system-defined columns. **Default** returns the columns of whichever view is set as default in the list, and changes to that view flow through the connector. Microsoft notes that if the default view is a **Calendar** or **Board** view, SharePoint only returns the columns in that view, even when you choose All.

Setup:

1. In the list, create a standard view named something like "Power BI" with only the reporting columns.
2. Ask the list owner whether that view can be the default. If not, keep All and remove columns in Power Query instead.
3. In Power BI Desktop, connect with implementation **2.0** and view mode **Default**.

Microsoft's refresh guidance makes the same point in general terms: include only the tables and columns your reports and dashboards use. Every extra column costs time at the source, in Power Query and in model size. If you are new to the connector, the full setup is in [connect a SharePoint list to Power BI](https://www.m365.fm/community/u/mirko-p/blog/connect-sharepoint-list-to-power-bi/).

If you read the list through an OData feed instead of the connector, note the URL limit of about 2,100 characters. Long `$select` or `$filter` strings can reach it.

## Why do lookup and person columns slow down the query?

Each lookup is a join that SharePoint must resolve, and the 2.0 connector uses an API with a maximum of 12 join operations per query. If a query exceeds it, the query fails. Microsoft's workaround is to create a default view with fewer than 12 lookup columns.

In Power Query, expand a person or lookup column once and keep only the field you need, such as the display name or the title.

Microsoft's best practices say to filter data early, do expensive operations such as sorting last, and set the correct data type for each column. My recommendation: remove columns and filter rows in the first steps after the source, then expand, then rename and type.

## How do you shorten refresh for a large SharePoint list?

Use incremental refresh only after you verify that the date filter reaches the source, and keep the schedule realistic.

[Incremental refresh](https://www.m365.fm/entity/incremental-refresh/) is supported for Power BI Pro, Premium Per User, Premium and Embedded models. It needs the `RangeStart` and `RangeEnd` date/time parameters. The catch: if the filter doesn't fold, the mashup engine can apply it locally, which retrieves all rows from the source. Microsoft warns this can make incremental refresh slow and can run out of resources. The SharePoint Online list connector documentation doesn't say whether the connector folds filters. Microsoft notes that folding verification is reliable for SQL-based sources, while other sources might need query tracing. So test with a large list before you rely on incremental refresh. The setup steps are in the [Power BI incremental refresh guide](https://www.m365.fm/community/u/mirko-p/blog/power-bi-incremental-refresh-setup-guide/).

The refresh limits that matter:

| Capacity | Scheduled refreshes per day | Maximum refresh duration |
|---|---|---|
| Shared (Pro) | 8 | Less than 2 hours |
| Premium, PPU or Fabric capacity | Up to 48 | 5 hours on Premium |

Microsoft also advises against constantly refreshing an Import mode model and suggests scheduling refreshes for less busy times.

My recommendation: refresh SharePoint list reports at most as often as people actually look at them. A project status report rarely needs more than two or three refreshes a day.

## Does the SharePoint list view threshold affect Power BI?

The 5,000-item list view threshold is a SharePoint limit on database operations. In SharePoint in Microsoft 365 it can't be changed, while a list can store up to 30 million items. Microsoft's support article doesn't describe how it affects Power BI, so don't treat it as the cause of a slow refresh without evidence.

What it does tell you: a list growing into tens of thousands of items is being used as a database. Expect its Power BI refresh to grow longer with every month of data.

## When is a SharePoint list the wrong source for Power BI?

When you hit the lookup limit, refreshes come close to the two-hour window, or several apps write to the same list. A relational source such as [Dataverse](https://www.m365.fm/entity/dataverse/) handles relationships and volume more predictably.

Keep the list if it has fewer than a few thousand items, has few lookups and refreshes in minutes. Plan a move once you are adding workarounds every quarter. [Dataverse vs SharePoint lists](https://www.m365.fm/community/u/mirko-p/blog/dataverse-vs-sharepoint-lists-which-to-use/) covers the decision.

## Checklist: fix a slow SharePoint list refresh in Power BI

1. Confirm the delay is in refresh, not in the model or visuals.
2. Use the 2.0 connector, view mode Default and a lean standard view with fewer than 12 lookups.
3. Remove columns and filter rows first, then expand lookups to one field.
4. Test that the incremental refresh filter folds before relying on it.
5. Refresh only as often as people open the report.
6. Move to Dataverse or a database once workarounds pile up.

## Sources

- https://learn.microsoft.com/power-query/connectors/sharepointonlinelist
- https://learn.microsoft.com/power-query/best-practices
- https://learn.microsoft.com/power-bi/connect-data/refresh-data
- https://learn.microsoft.com/power-bi/connect-data/incremental-refresh-overview
- https://support.microsoft.com/en-us/office/manage-large-lists-and-libraries-b8588dae-9387-48c2-9248-c24122f07c59
