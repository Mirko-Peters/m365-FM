---
title: "Power BI in Microsoft 365: Teams, Excel, PowerPoint, SharePoint"
summary: "Power BI in Microsoft 365 puts live reports in Teams, Excel, PowerPoint, SharePoint and Outlook. Which integration fits which job, and what viewers need."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [power-bi, teams, excel, powerpoint, sharepoint, power-bi-pro]
video: I3qJ1KgHWek
video_title: "Power BI in Microsoft 365   Embedded Analytics, Fabric & How To Finally Kill Data Silos"
video_date: 2026-12-03
keypoints:
  - "Power BI integrates with Teams, Excel, PowerPoint, SharePoint, OneDrive and Outlook, so people can use live reports where they already work."
  - "Embedding a Power BI report in Teams or SharePoint never grants access. Viewers still need permission to the item in Power BI."
  - "Excel connects live to Power BI semantic models and needs a Power BI license plus Build permission or at least the Contributor role."
  - "The Power BI add-in for PowerPoint shows live, interactive report pages and visuals. The data stays in Power BI and respects row-level security."
  - "Viewers of embedded content need Power BI Pro or PPU unless the content sits in Power BI Premium or Fabric F64 or larger capacity."
  - "Each Microsoft 365 E5 license includes one Power BI Pro license, so many E5 tenants already own the license that embedded reports need."
faq:
  - q: "Does Microsoft 365 E5 include Power BI?"
    a: "Yes. Microsoft Learn states that each Microsoft 365 E5 license includes one Power BI Pro license that you can assign to a user. Users whose plan doesn't include Pro need a separate Pro or PPU license, or the content must sit in Premium or Fabric F64 or larger capacity."
  - q: "Can free Power BI users see reports embedded in SharePoint?"
    a: "Only if the report and its semantic model are stored in Power BI Premium or Fabric F64 or larger capacity. On a smaller Fabric SKU, every viewer needs a Pro or PPU license. Free users also can't open .pbix files in the browser from OneDrive or SharePoint."
  - q: "Can guest users see Power BI reports embedded in SharePoint or PowerPoint?"
    a: "No. Microsoft lists Azure B2B guest accounts as not supported for the SharePoint Online web part, and B2B scenarios as not supported for the PowerPoint add-in. For external partners, share through Power BI itself instead of an embedded page."
  - q: "Do sensitivity labels follow Power BI data into Excel?"
    a: "Yes. When you connect Excel to a Power BI semantic model, the workbook inherits the sensitivity label from Microsoft Purview Information Protection and the endorsement label. That keeps protection in place when people analyze the data outside Power BI."
---

Power BI in Microsoft 365 means using live Power BI reports and semantic models inside Teams, Excel, PowerPoint, SharePoint, OneDrive and Outlook instead of a separate portal. Each app has its own integration: a Teams tab, a SharePoint web part, a PowerPoint add-in, a live Excel connection and the Power BI app in Outlook. None of them grants data access by itself.

The point is fewer screenshots and fewer "final_v7.xlsx" files. When the report sits in the chat, the deck or the intranet page, people look at the same numbers instead of exporting their own. This guide maps each integration to the job it does, and to the license and permission checks that decide whether people can actually see the data.

## Which Microsoft 365 apps integrate with Power BI?

Five places matter for most teams: Teams, SharePoint and OneDrive, PowerPoint, Excel, and Outlook with the Microsoft 365 app. Microsoft documents them together under Power BI collaboration and sharing.

| App | Integration | Best for | What viewers need |
|---|---|---|---|
| Teams | Power BI tab, link previews, Power BI app | Discussing a report next to the data | Permission to the item in Power BI |
| SharePoint Online | Power BI web part | Intranet pages and project sites | SharePoint page access plus Power BI permission and license |
| OneDrive and SharePoint | In-browser .pbix viewer | Quick look at a file without Desktop | Pro, PPU or E5 license and read access |
| PowerPoint | Power BI add-in | Presenting live data in meetings | Power BI access; Pro unless in Premium or F64+ |
| Excel | Live connection to a semantic model | PivotTables on governed data | Power BI license plus Build permission or Contributor role |
| Outlook | Power BI app | Opening Power BI content from Outlook | Power BI access |

My rule of thumb: discuss in Teams, publish in SharePoint, present in PowerPoint, analyze in Excel.

## Which Power BI items can you add to Teams?

Add a **Power BI** tab to a channel or chat and pick a report, paginated report, scorecard or organizational app from a workspace. You need at least the Viewer role in the workspace that hosts the item.

Microsoft's list of supported items doesn't include dashboards. URL filters aren't supported, cross-tenant links don't work, and the tab isn't available in national or regional clouds. The full Teams walkthrough, including link previews and notifications, is in [What is Power BI in Teams?](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-bi-in-teams-embed-reports-and-chat/).

## How do you embed a Power BI report in SharePoint Online?

In the Power BI service, open the report and select **File** > **Embed report** > **SharePoint Online**, then copy the URL. On the SharePoint page select **Edit**, add the **Power BI** web part from the **Data analysis** section, paste the link or browse your workspaces, and select **Publish changes**.

The author needs a Power BI Pro or Premium Per User (PPU) license. Viewers need Pro or PPU, unless the workspace sits in Power BI Premium or Fabric F64 or larger capacity. Azure B2B guest accounts aren't supported. Guests see the Power BI logo loading but never the report. Classic SharePoint Server isn't supported either.

Separately, OneDrive and SharePoint can open .pbix files in the browser. This requires a Pro, PPU or E5 license, files up to 1 GB, and import mode or a live connection to a published semantic model. Files with row-level security still have to be downloaded and opened in Power BI Desktop.

## How do you use Power BI data in Excel?

In Excel, go to **Data** > **Get Data** > **From Power BI**, pick a semantic model and select **Connect**. From the Power BI service, the same result comes from **More options (...)** > **Analyze in Excel**, which downloads a workbook with a live connection.

You need a Power BI license and either **Build** permission on the [semantic model](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-semantic-model-in-fabric-and-the-basics/) or at least the **Contributor** role in its workspace. The tenant setting "Users can work with Power BI semantic models in Excel using a live connection" must be on. The workbook inherits the sensitivity label and endorsement of the model, and it works in Excel desktop and Excel for the web.

My recommendation: point finance and controlling teams to certified semantic models in Excel. They keep their PivotTables, and the numbers stop drifting from the reports.

## How do you show live Power BI data in PowerPoint?

Use the **Power BI add-in for PowerPoint** to add a report page or a single visual to a slide. During the presentation you can filter and drill down without leaving the deck.

The data stays in Power BI and isn't exported, so row-level security and all Power BI permissions still apply. Requirements: Office version 2312 (Build 17126) or higher, the "Optional connected experience" Office admin setting enabled, and an active Power BI account with access to the data. The add-in button appears in the ribbon of the PowerPoint desktop app for Windows, not in PowerPoint for the web or on a Mac. If the report isn't in Premium or Fabric F64 or larger capacity, a Power BI Pro license is needed. Dashboards, paginated reports and B2B scenarios aren't supported.

## Can you use Power BI in Outlook?

Yes. The Power BI app runs in Outlook for the web, Outlook for Windows and the Microsoft 365 app. If you install the Power BI app in Teams, it's also installed in Outlook and Microsoft 365. Full-screen view and deep links aren't supported yet, so items open in a new browser tab.

## Is Power BI included in Microsoft 365?

Power BI Pro is included in Microsoft 365 E5: each E5 license includes one [Power BI Pro](https://www.m365.fm/entity/power-bi-pro/) license that you assign to a user. Plan the license before the rollout, because embedding only moves the report, not the entitlement. Users whose plan doesn't include Pro need Pro or PPU, or the content must sit in Power BI Premium or Fabric F64 or larger capacity so that free users can consume it.

Embedding also never grants access. Microsoft states this for SharePoint and Teams alike: viewers need permission to the report or app in Power BI. When an embedded report shows up empty for someone, check this gap first.

## How do Microsoft Fabric and OneLake fit in?

Embedding solves the "where do people look" problem. It doesn't solve the "which numbers are right" problem. If finance, HR and sales still build separate models, the Teams tab only makes the disagreement more visible.

[OneLake](https://www.m365.fm/entity/onelake/) is the single data lake every Microsoft Fabric tenant includes automatically. Power BI reports can read it through Direct Lake mode without copying data, and shortcuts reference data in other locations instead of duplicating it. Shared semantic models on top of that data are what give every app the same definitions. For the bigger picture, see [What is Microsoft Fabric?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/).

My recommendation: certify one semantic model per business domain first, then embed reports built on it. Embedding uncertified models spreads the silos into more apps.

## Sources

- https://learn.microsoft.com/en-us/power-bi/collaborate-share/collaborate-share-overview
- https://learn.microsoft.com/en-us/power-bi/collaborate-share/office-integration/service-embed-report-microsoft-teams
- https://learn.microsoft.com/en-us/power-bi/collaborate-share/office-integration/service-embed-report-spo
- https://learn.microsoft.com/en-us/power-bi/collaborate-share/office-integration/service-sharepoint-viewer
- https://learn.microsoft.com/en-us/power-bi/collaborate-share/office-integration/service-connect-power-bi-datasets-excel
- https://learn.microsoft.com/en-us/power-bi/collaborate-share/office-integration/service-power-bi-powerpoint-add-in-about
- https://learn.microsoft.com/en-us/power-bi/collaborate-share/office-integration/service-power-bi-outlook-office
- https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-admin-purchasing-power-bi-pro
- https://learn.microsoft.com/en-us/fabric/onelake/onelake-overview
