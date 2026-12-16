---
title: "Power BI Incremental Refresh: What It Is and How to Set It Up"
summary: "Power BI incremental refresh splits a large import table into partitions and reloads only recent data. What it does, how to set it up, licenses and limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [incremental-refresh, power-bi, power-bi-desktop, query-folding, import-mode, power-query]
video: 8DolsExQQM4
video_title: "Power BI Incremental Refresh: Fix Slow Refreshes Forever"
video_date: 2026-12-02
keypoints:
  - "Incremental refresh is a policy on an import table. The service splits the table into partitions and refreshes only the partitions in the refresh period."
  - "The policy needs two Date/Time parameters with the reserved, case-sensitive names RangeStart and RangeEnd."
  - "The filter must use an equal sign on RangeStart or RangeEnd, but not both, or a row can land in two partitions and be duplicated."
  - "Incremental refresh works with Power BI Pro, Premium per user, Premium and Embedded. The real-time DirectQuery partition excludes Pro."
  - "A full refresh can use up to double the memory of the model, because the service keeps a snapshot of the model until the refresh completes."
  - "Scheduled refresh on shared capacity with Pro has a two-hour limit. Premium capacity raises it to five hours."
  - "After the policy is live, republishing the same model from Power BI Desktop removes the existing partitions and data."
faq:
  - q: "Does Power BI incremental refresh need a Premium license?"
    a: "No. Microsoft lists Power BI Pro, Premium per user, Premium and Embedded as supported. Only the optional real-time DirectQuery partition is limited to Premium, Premium per user and Embedded."
  - q: "Why is the first refresh after publishing so slow?"
    a: "The first refresh in the service creates the partitions and loads the whole store period. Microsoft recommends running it manually. Later refreshes only reload the refresh period and are much faster."
  - q: "Can I use incremental refresh if my date column is an integer like 20240105?"
    a: "Yes. Convert the RangeStart and RangeEnd parameters to the same integer format with a small Power Query function, and filter the integer column with it. Convert the parameters, not the column, so the filter can still fold to the source."
  - q: "Does incremental refresh remove rows that were deleted in the source?"
    a: "Not if the row sits in a historical partition. Only partitions in the refresh period are reloaded, so a row deleted from the source stays in an older partition until that partition is refreshed or leaves the store period. Detect data changes relies on an audit date column, which a hard-deleted row no longer has."
  - q: "Can I download the .pbix after publishing a model with incremental refresh?"
    a: "No. Microsoft states that a model with an incremental refresh policy can't be downloaded back as a .pbix file. Keep the Desktop file under version control and use metadata-only deployment on Premium to change the published model."
---

Power BI incremental refresh is a policy you set on an import table so that each refresh reloads only recent data instead of the whole table. The service splits the table into date-based partitions, keeps older partitions as they are, and refreshes only the newest ones. You set it up in Power BI Desktop with two parameters, a filter and a policy, then publish. It works with Power BI Pro, so Premium isn't required.

## What is incremental refresh in Power BI?

Incremental refresh is a table-level policy that partitions an import table by date and refreshes only the partitions inside a recent window. It is not a separate tool or data source.

Without it, a published table is one partition, and each refresh pulls every row from the source again. Microsoft notes that a full refresh "can use as much as double the amount of memory required by the model alone", because the service keeps a snapshot of the model in memory until the refresh completes.

With a policy, the first refresh in the service creates historical and incremental partitions. The partitions aren't visible in the service. As time moves forward, historical partitions are merged into less granular ones. With a five-year store period, for example, complete past years sit in year partitions and the current year sits in quarter, month or day partitions. Partitions that fall outside the store period are removed. Microsoft calls this the rolling window pattern.

| Setting | Dialog label | What it controls | Example |
|---|---|---|---|
| Store period | Archive data starting | How much history the model keeps | 5 years |
| Refresh period | Incrementally refresh data starting | How much recent data reloads on every refresh | 3 days |
| Only refresh complete days | Optional setting | Skips a day that isn't finished yet | On for daily loads |
| Detect data changes | Optional setting | Refreshes only periods where an audit date changed | Needs a separate last-modified column |
| Real-time DirectQuery | Optional setting (Premium, PPU, Embedded) | Adds a live partition for the newest rows | Hybrid table |

The two periods are independent. A model can keep five years of history and still reload only the last three days.

## How do you set up incremental refresh in Power BI Desktop?

You create the RangeStart and RangeEnd parameters, filter the date column with them, and define the policy on the table. Microsoft's configuration steps are:

1. On the **Home** ribbon, select **Transform data** to open Power Query Editor.
2. Select **Manage Parameters** > **New Parameter**. Name it `RangeStart`, set **Type** to **Date/Time** and enter a start value. Create `RangeEnd` the same way.
3. On the date column, select **Date Filters** > **Custom Filter** and filter it between the two parameters.
4. Select **Close & Apply**.
5. In the Data pane, right-click the table and select **Incremental refresh**.
6. Turn on **Incrementally refresh this table**, then set **Archive data starting** and **Incrementally refresh data starting**.
7. Select **Apply**, save and publish. Run the first refresh in the service.

The names `RangeStart` and `RangeEnd` are reserved and case-sensitive. The values you type in Desktop only control the sample loaded into your local file. The service overrides them after publishing. Keep them to a few days of recent data.

### Where should the equal sign go in the RangeStart and RangeEnd filter?

Put the equal sign on one parameter only. Microsoft's example is `[OrderDate] >= RangeStart and [OrderDate] < RangeEnd`. If both conditions include equals, a row on the boundary can satisfy two partitions and appear twice in the model.

If the source stores dates as integers such as `20240105`, write a function that converts the parameters into that format. Microsoft's example is `(x as datetime) => Date.Year(x)*10000 + Date.Month(x)*100 + Date.Day(x)`. Convert the parameters, never the column.

## Why does query folding decide whether incremental refresh works?

Incremental refresh only saves time when the date filter folds, meaning the source receives the filter and returns only the rows in the window. If the filter doesn't fold, the mashup engine can retrieve all rows and filter locally, which Microsoft says can be slow and exhaust resources in the service or gateway.

Power BI Desktop shows a warning in the policy dialog when it can't confirm folding. Microsoft states this check is reliable for SQL Database, Azure Synapse, Oracle and Teradata. For other sources, verify with Power Query diagnostics or SQL Profiler. A common cause of folding failure is a data type mismatch: both the parameters and the filtered column must be Date/Time. For background, see the [query folding entity page](https://www.m365.fm/entity/query-folding/).

My rule of thumb: load a window of a few thousand rows in Desktop first. If that still takes long, the filter isn't reaching the source, and you fix that before publishing.

## Which Power BI licenses support incremental refresh, and what are the limits?

Incremental refresh works with Power BI Pro, Premium per user, Premium and Power BI Embedded. The optional real-time DirectQuery partition requires Premium, Premium per user or Embedded. That hybrid setup is covered in [Power BI hybrid tables with a DirectQuery partition](https://www.m365.fm/community/u/mirko-p/blog/power-bi-hybrid-tables-real-time-directquery-partition-setup/).

| Limit | Pro (shared capacity) | PPU, Premium or Fabric capacity |
|---|---|---|
| Scheduled refreshes per day | Up to 8 | Up to 48 |
| Time limit per scheduled refresh | 2 hours | 5 hours (Premium capacity) |

Microsoft states that refreshes through the XMLA endpoint on Premium have no time limit. On Premium, very large models can also be bootstrapped so the initial refresh doesn't time out.

## What are the most common incremental refresh mistakes?

These causes come up most often:

- **Changing the partition date.** An update to the filtered date column is treated as a delete plus an insert. If the delete falls in the historical range, it isn't picked up, which can cause refresh failures from partition-key conflicts or duplicate-value errors.
- **Hard deletes.** Historical partitions aren't reloaded, so a row deleted from the source stays in the model. Detect data changes can't see it either, because the row no longer has an audit date.
- **Republishing from Desktop.** Republishing removes existing partitions and data. On Premium, push changes with a metadata-only deployment through the XMLA endpoint, as described in [Power BI semantic model deployment via XMLA](https://www.m365.fm/community/u/mirko-p/blog/power-bi-semantic-model-deployment-xmla-endpoint-service-principal/).
- **Windows too large for the source.** Azure Data Explorer, Log Analytics and Application Insights limit query results to 64 MB compressed. Log Analytics and Application Insights truncate the data without an error. Use smaller refresh and store periods.
- **More than one data source.** All partitions must query a single source.

## When should you not use incremental refresh?

Skip it for small tables, sources that can't fold the date filter, and models that already run on DirectQuery or a live connection, because there is no stored copy to refresh. Compare storage modes in [Direct Lake vs import vs DirectQuery](https://www.m365.fm/community/u/mirko-p/blog/direct-lake-vs-import-vs-directquery/).

My recommendation: use incremental refresh for a large, growing import table with a stable transaction date, a source that folds, and a refresh period that covers only the data that can still change.

## Sources

- https://learn.microsoft.com/power-bi/connect-data/incremental-refresh-overview
- https://learn.microsoft.com/power-bi/connect-data/incremental-refresh-configure
- https://learn.microsoft.com/power-bi/connect-data/incremental-refresh-troubleshoot
- https://learn.microsoft.com/power-bi/refresh-scheduled-refresh
