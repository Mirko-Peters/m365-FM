---
title: "Real-Time Dashboard vs Power BI Report in Fabric: Which to Use"
summary: "Real-Time Dashboard vs Power BI report in Fabric: use the dashboard for live monitoring on an eventhouse and Power BI for governed analysis over time."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [fabric-real-time-intelligence, power-bi, eventhouse, directquery, kql, fabric-data-activator]
video: eGvAxTs7Hl4
video_title: "Microsoft Fabric Real-Time Intelligence: Explained in Plain English"
video_date: 2026-12-10
keypoints:
  - "Microsoft positions Real-Time Dashboards for operational monitoring and Power BI reports for historical analysis and interactive exploration."
  - "Each Real-Time Dashboard tile is based on a KQL query against a data source such as an eventhouse or KQL database."
  - "Live refresh is the recommended refresh setting for Real-Time Dashboards and refreshes a visual only when new data is detected."
  - "Power BI semantic models on shared capacity allow eight scheduled refreshes per day, and up to 48 on Premium, PPU or Fabric capacity."
  - "Automatic page refresh in Power BI works only with DirectQuery and some LiveConnect sources, not with Import mode."
  - "Sharing a Real-Time Dashboard does not grant access to the underlying data source when pass-through identity is used."
faq:
  - q: "Can I build a Power BI report directly on an eventhouse?"
    a: "Yes. From a KQL queryset or a KQL database you can select Power BI to build a report, and the query output becomes the semantic model. In Power BI Desktop you can connect to a KQL database in Import or DirectQuery mode. Microsoft recommends DirectQuery for large data sets or when you need near real-time data."
  - q: "Can Activator send alerts from a Real-Time Dashboard tile?"
    a: "Yes. Open the dashboard and select Set alert on the ribbon or on the tile. Some visuals are not supported, including tables, maps, funnel charts, anomaly visuals, scatter charts, heatmaps, time charts and markdown tiles. For charts with a time axis, Activator reads each point only once, so exclude the current, still-changing period."
  - q: "Does a Real-Time Dashboard need a Fabric capacity?"
    a: "Yes. Microsoft Learn lists a workspace with a Microsoft Fabric-enabled capacity and a KQL database with data as prerequisites for creating a Real-Time Dashboard."
  - q: "Why do some Real-Time Dashboard visuals still refresh on a timer?"
    a: "Live refresh detects new data with a lightweight background query based on ingestion_time(). Visuals or data sources that don't support this detection use the fallback refresh interval that the editor sets in the refresh settings."
  - q: "Can I keep a Real-Time Dashboard in source control?"
    a: "Yes. On the Manage tab, Download file exports the dashboard as JSON, which you can use for version control or as a template. Replace with file restores or updates the dashboard from that JSON."
---

A Real-Time Dashboard is the better choice in Microsoft Fabric when people need to watch streaming data as it lands and react within minutes. A Power BI report is the better choice for governed, reusable analysis over days, months or years. The choice is less about speed than about purpose: operational monitoring versus analysis. Many teams use both on the same eventhouse.

## What is the difference between a Real-Time Dashboard and a Power BI report?

A Real-Time Dashboard is a Fabric item that shows live data from an eventhouse with minimal latency. A Power BI report is built on a semantic model and is meant for structured analysis and exploration.

Microsoft Learn describes the split directly: Power BI reports are "typically built on imported datasets refreshed on a schedule and are best for historical analysis and interactive exploration," while Real-Time Dashboards "are designed for operational monitoring and immediate insight." Both are covered in [Fabric Real-Time Intelligence explained](https://www.m365.fm/community/u/mirko-p/blog/fabric-real-time-intelligence-explained/).

### How is a Real-Time Dashboard built?

A Real-Time Dashboard is a set of tiles, and each tile is based on a [KQL](https://www.m365.fm/entity/kql/) query. By default a tile shows the query result as a table, and you change the visual in the tile editor.

You can create a dashboard from the workspace with **+ New item** > **Real-Time Dashboard**, from a KQL queryset with **Save to dashboard**, from a JSON file, or by describing it to Copilot. Data sources must be in the same workspace as the dashboard. Microsoft lists Eventhouse or KQL database, Ontology, Azure Data Explorer and Azure Monitor as source types. Each tile supports one visual.

### How is a Power BI report built on the same data?

A Power BI report reads a semantic model. From a KQL queryset or KQL database you can select **Power BI**, and the query output becomes the semantic model saved in your workspace. In Power BI Desktop you choose between Import mode, which copies the data into Power BI, and [DirectQuery](https://www.m365.fm/entity/directquery/), which queries the KQL database directly.

## Real-Time Dashboard vs Power BI report: comparison table

| Criterion | Real-Time Dashboard | Power BI report |
|---|---|---|
| Main purpose | Operational monitoring, immediate insight | Historical analysis, interactive exploration |
| Typical audience | Operations teams reacting to live data | Business analysts and managers reviewing trends |
| Data layer | KQL query per tile against the source | Semantic model (Import or DirectQuery) |
| Default update behavior | Live refresh (recommended setting), triggered by new data | Scheduled refresh (Import) or automatic page refresh (DirectQuery) |
| Refresh limits | Refresh rate limit and fallback interval set by the editor | 8 scheduled refreshes per day on shared capacity, 48 on Premium, PPU or Fabric capacity |
| Viewer data access | Pass-through identity by default, or the editor's identity | Through the semantic model |
| Alerts | Activator via **Set alert** on supported tiles | Activator on report visuals; data alerts only on pinned dashboard tiles, optionally with Power Automate |

## How fresh is the data in each option?

A Real-Time Dashboard updates when new data arrives. A Power BI report updates on a schedule or on a polling interval, depending on its storage mode.

Live refresh in a Real-Time Dashboard runs one lightweight background query per visual based on the `ingestion_time()` function and refreshes the visual only when it detects new data. Microsoft marks Live refresh as the recommended option in the refresh settings. Editors can set a refresh rate limit and a fallback refresh interval for visuals that don't support ingestion detection. Microsoft notes that the detection queries still consume some resources.

In Power BI, an Import model is only as fresh as its last refresh. Microsoft limits semantic models on shared capacity to eight scheduled refreshes per day, and allows up to 48 on Premium, PPU or Fabric capacity. Automatic page refresh is available only for DirectQuery and some LiveConnect sources, not for Import. On shared capacity the minimum interval is 30 minutes and change detection is not available. On dedicated capacity the capacity admin sets the minimum, with a default of five minutes for fixed interval and five seconds for change detection.

## When should you use a Real-Time Dashboard?

Use a Real-Time Dashboard when someone has to act on data within minutes of it landing in an eventhouse. Typical signs: the audience is an operations team, the questions are about the current state, and alerts on thresholds matter more than a polished layout.

A simple test: if the business question is "what is happening right now?", start with a Real-Time Dashboard. If it is "why did this happen and how does it compare to last quarter?", build a Power BI report.

## When should you use a Power BI report instead of a Real-Time Dashboard?

Use a Power BI report when you need governed, reusable measures and a model that many reports share. Microsoft recommends Power BI "when you need structured, reusable, and governed analytics built on semantic models stored in OneLake."

Monthly sales, quarterly reviews and campaign analysis don't change a decision within minutes. A nightly or hourly refresh serves them well.

My recommendation: do not rebuild an existing Power BI report as a Real-Time Dashboard just because the data now lands in an [eventhouse](https://www.m365.fm/entity/eventhouse/). Add a DirectQuery report on the eventhouse if people need fresher numbers in a familiar format, and keep the Real-Time Dashboard for the operations team.

## How do permissions and alerts differ?

Sharing a Real-Time Dashboard shares the item, not the data. With the default pass-through identity, viewers see tile data only if they already have access to the underlying data source. The alternative is the dashboard editor's identity, which lets viewers see data without direct access to the source. Pick this option on purpose, because it widens who can read the data.

For alerts, Activator works directly on Real-Time Dashboard tiles through **Set alert**. Tables, maps, funnel charts, anomaly visuals, scatter charts, markdown tiles, heatmaps and time charts are not supported. For charts with a time axis, Activator reads each point once and ignores later changes, so Microsoft suggests excluding the current period in the query or using a card or KPI visual. For the Power BI side, see [Power BI data alerts vs Activator vs Power Automate](https://www.m365.fm/community/u/mirko-p/blog/power-bi-alerts-data-alerts-vs-activator-vs-power-automate/).

## Can you use both together?

Yes, and that is the most common pattern. The same eventhouse can feed a Real-Time Dashboard for the live view and a Power BI report for longer-term analysis.

A practical split:

1. **Operations team:** Real-Time Dashboard with live refresh, a few KQL tiles and Activator alerts on the thresholds that matter.
2. **Analysts and managers:** Power BI report on a semantic model, in DirectQuery for near real-time needs or Import for historical trends.
3. **Governance:** export the dashboard JSON for version control, and check who uses pass-through identity versus the editor's identity.

In short: one eventhouse, two audiences, two tools. Decide by who looks at the data and what they do next.

## Sources

- [Track and visualize data in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/fundamentals/track-visualize-data)
- [Create a Real-Time Dashboard](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/dashboard-real-time-create)
- [Real-Time Dashboard live refresh](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/dashboard-live-refresh)
- [Real-Time Dashboard permissions](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/dashboard-permissions)
- [Create Activator alerts from a Real-Time Dashboard](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-get-data-real-time-dashboard)
- [Visualize data in a Power BI report](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/create-powerbi-report)
- [Use data from a KQL database in Power BI Desktop](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/power-bi-data-connector)
- [Automatic page refresh in Power BI](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-automatic-page-refresh)
- [Data refresh in Power BI](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)
- [Visualize real-time data (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/get-started-kusto-fabric/4b-visualize-data)
