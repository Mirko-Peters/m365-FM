---
title: "Power BI SharePoint List Slow? How to Speed Up the Refresh"
summary: "Power BI SharePoint list refresh slow? Use the 2.0 connector with Default view mode, a lean reporting view, early column removal and Query Diagnostics."
status: review
publish: false
author: mirko-p
date: 2026-12-21
render: v2
topics: [power-bi, sharepoint, microsoft-lists, power-query, power-bi-desktop]
video: zdsBvMDbez4
video_title: "How Power BI Turns SharePoint Chaos Into Clarity – Fix Slow Lists, Shadow Apps and Reporting Pain"
video_date: 2026-12-08
keypoints:
  - "The SharePoint Online list 2.0 connector uses a different API than 1.0 and has been generally available since September 2022."
  - "With ViewMode set to Default, the 2.0 connector returns only the columns of the list's default view, so the list owner controls what Power BI loads."
  - "If ViewMode is not specified in SharePoint.Tables, it is set to All, which includes all user-created and system-defined columns."
  - "The 2.0 connector allows a maximum of 12 join operations per query; Microsoft's workaround is a default view with fewer than 12 lookup columns."
  - "Incremental refresh on a source that doesn't fold can retrieve all rows and apply the filter locally, which can make the refresh slow."
  - "Scheduled refreshes on shared capacity must complete in less than two hours; on Premium the maximum is five hours."
  - "Query Diagnostics in the Power Query editor Tools tab shows the HTTP requests Power Query sends to the data source."
faq:
  - q: "Does switching from the 1.0 to the 2.0 connector break my existing report?"
    a: "It can. Microsoft states that the 2.0 connector isn't backwards compatible with usage of the 1.0 version, so column names and steps may differ. Build the 2.0 query next to the old one, compare the output, then repoint visuals. Don't edit the Implementation value in a production report and publish blindly."
  - q: "Should I use DirectQuery to avoid slow SharePoint list refreshes?"
    a: "The SharePoint Online list connector page doesn't list DirectQuery as a capability, so plan for Import mode. If your numbers must be close to real time, schedule more refreshes within your capacity limits or move the data to a store built for reporting, such as Dataverse or a SQL database."
  - q: "Why is the refresh fast in Power BI Desktop but slow in the service?"
    a: "The editor preview shows only the first rows, while the service refresh loads every item and every expanded lookup. Run Query Diagnostics in Desktop on a full refresh to see the real request count. Also check whether the semantic model is configured to use a gateway, because that adds another component to the refresh path."
  - q: "Can I use incremental refresh on a SharePoint list?"
    a: "Incremental refresh needs a date filter with RangeStart and RangeEnd. Microsoft warns that if the filter doesn't fold, the engine may retrieve all rows and filter locally, which defeats the purpose. My recommendation: test it on a copy first and compare refresh durations before you rely on it."
  - q: "How many scheduled refreshes per day can a SharePoint list report have?"
    a: "On shared capacity Power BI allows eight scheduled refreshes per day. On Premium, Premium per user or Fabric capacity you can schedule up to 48. A slow source makes each of those runs longer, so speed matters more as the schedule gets denser."
---

When a Power BI report on a SharePoint list is slow to refresh, the usual cause is loading too much: every column, every system field and every expanded lookup. To fix it, switch to the 2.0 connector with ViewMode set to Default, limit the list's default view to the columns you report on, remove everything else in the first Power Query steps and measure the result with Query Diagnostics.

If you haven't built the connection yet, start with [how to connect a SharePoint list to Power BI](https://www.m365.fm/community/u/mirko-p/blog/connect-sharepoint-list-to-power-bi/). This article assumes the report works and is just too slow.

## Why is my SharePoint list slow in Power BI?

The refresh pulls every item and every selected column from SharePoint, and each lookup or person column adds a join on the SharePoint side. A list with a few thousand items and dozens of columns can therefore be slow even when the data volume looks small.

Three things make it worse:

- **All columns by default.** In the `SharePoint.Tables` function, ViewMode defaults to "All", which includes all user-created and system-defined columns.
- **Lookup and person columns.** Each one is a join on the SharePoint side. The 2.0 connector is limited to 12 join operations per query.
- **Removing columns too late.** If you expand records first and delete columns afterward, the data has already been downloaded.

## Which SharePoint list connector is fastest in Power BI?

Use the SharePoint Online list connector with Implementation 2.0. Microsoft describes it as having "improved APIs and greater usability", and it is the only version that supports the view mode setting that keeps refreshes lean.

| Option | What it loads | Main limit | When I use it |
|---|---|---|---|
| 1.0 connector (`Implementation` null) | All columns; time zone values can differ from the browser | No view mode | Only in old reports I can't rebuild yet |
| 2.0 connector, ViewMode "All" | All user and system columns | 12 joins; a Calendar or Board default view limits the columns even with All | Quick exploration |
| 2.0 connector, ViewMode "Default" | Columns of the list's default view | 12 joins; Calendar or Board default views return only their own columns | Production reports |
| OData feed on the list's REST endpoint | What your URL selects | URL limit of about 2,100 characters | Advanced cases with a fixed column set |

My recommendation: 2.0 with Default for every production report. The OData route gives precise control, but it gets hard to maintain as the URL grows.

## How do you load fewer columns from a SharePoint list?

Use the 2.0 connector, set ViewMode to Default and control the default view in SharePoint. Changes to that view, including added or removed columns, propagate through the connector.

In the Advanced Editor the source step looks like this:

```powerquery-m
Source = SharePoint.Tables(
    "https://contoso.sharepoint.com/sites/projects",
    [Implementation = "2.0", ViewMode = "Default"]
)
```

Then in SharePoint:

1. Create a view called "Power BI" with only the reporting columns.
2. Keep lookup and person columns below 12.
3. Make it a standard list view, not Calendar or Board, because those views return only the columns they show.
4. Set it as the default view, or agree with the list owner that the default view is the reporting contract.

My rule of thumb: if a column doesn't appear in a visual, filter or relationship, it doesn't belong in the view. The [Power Query](https://www.m365.fm/entity/power-query/) side stays short, and the list owner can see exactly what feeds the report.

## Which Power Query step order makes the refresh faster?

Remove columns and filter rows right after the navigation step, before you expand anything. Microsoft's Power Query guidance says to filter data as early as possible and, to keep the editor preview fast, to perform expensive operations such as sorting last.

A sequence that works for most lists:

1. Source and navigation to the list.
2. **Choose columns** to keep only what you need.
3. Filter rows, for example drop closed items older than two years.
4. Expand person and lookup records, keeping only the display field.
5. Rename columns and set data types.
6. Convert dates. Microsoft notes that with the 1.0 connector time zone data can differ from what you see in the browser; with either version, compare a few values with the list before converting.

While you build the query, Microsoft suggests a **Keep First Rows** step to limit the data processed. Remove it before you publish, or the report shows only a sample.

The `SharePoint.Tables` function also has a `DisableAppendNoteColumns` option, which stops the connector from using a separate endpoint for note (multi-line text) columns. My recommendation: test it if your list has several multi-line text columns, and compare the output before keeping it.

## How do you find out why the refresh is slow?

Use Query Diagnostics in Power BI Desktop. It is on the **Tools** tab of the Power Query editor ribbon and records the queries or HTTP requests Power Query sends to the source.

Start diagnostics, refresh the query, then stop diagnostics. Without the stop step the traces are lost. Look at the "Data source query" column. My rule of thumb: a long series of similar requests means too many rows, and extra requests for lookup data point to columns you could drop. If you use Power Query Online, for example in a dataflow, the step folding indicators show which steps run at the source.

For the model side (visual speed after the refresh), see [why a Power BI report is slow](https://www.m365.fm/community/u/mirko-p/blog/power-bi-report-slow-causes-fixes/). Refresh time and report speed are separate problems.

## What if the SharePoint list refresh still times out?

Refreshes on shared capacity must finish in less than two hours; on Premium the maximum is five hours. If a SharePoint list hits those limits, the list is usually doing a job it wasn't designed for.

Options, in the order I try them:

- **Split history.** Archive closed items to a second list and report on it with a slower schedule.
- **Use a dataflow as a buffer.** One dataflow reads the list, several semantic models read the dataflow. See [Power BI dataflows: when to use them](https://www.m365.fm/community/u/mirko-p/blog/power-bi-dataflows-what-they-are-when-to-use/).
- **Be careful with incremental refresh.** Microsoft warns that without folding the engine may retrieve all rows and filter locally, "effectively defeating the purpose of incremental refresh." Read [how to fix query folding breaks in incremental refresh](https://www.m365.fm/community/u/mirko-p/blog/fix-query-folding-breaks-power-bi-incremental-refresh/) before you try it.
- **Move the data.** When the list has become an application backend, a store such as Dataverse or SQL is the honest fix.

My recommendation: fix the view and column order first. In my experience that solves most slow SharePoint list reports without any architecture change.

## Sources

- [SharePoint Online list connector (Microsoft Learn)](https://learn.microsoft.com/en-us/power-query/connectors/sharepoint-online-list)
- [SharePoint.Tables function (Microsoft Learn)](https://learn.microsoft.com/en-us/powerquery-m/sharepoint-tables)
- [Power Query best practices (Microsoft Learn)](https://learn.microsoft.com/en-us/power-query/best-practices)
- [Query Diagnostics (Microsoft Learn)](https://learn.microsoft.com/en-us/power-query/query-diagnostics)
- [Query folding indicators (Microsoft Learn)](https://learn.microsoft.com/en-us/power-query/step-folding-indicators)
- [Incremental refresh overview (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview)
- [Data refresh in Power BI (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)
