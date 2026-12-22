---
title: "Power BI Report Slow? Find the Cause in 4 Layers and Fix It"
summary: "A slow Power BI report usually traces back to one of four layers: data source, semantic model, report page or capacity. Here is how to find and fix the cause."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [power-bi, power-bi-performance-analyzer, semantic-model, star-schema, fabric-capacity, directquery]
video: MXVYUmhxEY8
video_title: "Why Your Power BI Report is Slow (And How to Fix It)"
video_date: 2026-12-06
keypoints:
  - "A slow Power BI report is rarely a bug. The cause sits in the data source, the semantic model, the report page or the environment."
  - "Performance Analyzer on the Optimize ribbon in Power BI Desktop logs DAX query, Direct query, Visual display and Other time for every visual."
  - "Microsoft recommends a star schema: dimension tables for filtering and grouping, fact tables for summarization."
  - "Microsoft advises limiting visuals per page and moving detail to drillthrough pages and report page tooltips."
  - "A Top N filter caps table visuals. Microsoft suggests a maximum above what users need, for example 10,000 items."
  - "Keep data sources, gateways and the Power BI capacity as close together as possible, preferably in the same region."
  - "On a Fabric capacity, interactive jobs are delayed by 20 seconds once smoothed usage exceeds 10 minutes of future capacity."
faq:
  - q: "Why is my Power BI report fast in Desktop but slow in the service?"
    a: "My assessment: Desktop runs on your own machine with only you clicking. In the service, the report shares capacity with every other report and refresh in it, and DirectQuery or gateway traffic may travel further. Check the Fabric Capacity Metrics app and the region of your data source and gateway before changing the report."
  - q: "Does upgrading to a bigger Fabric capacity fix a slow report?"
    a: "Only if the capacity is actually overloaded. Microsoft notes that slow performance is often due to the design of an item and only sometimes due to capacity throttling. Confirm throttling in the Capacity Metrics app first, otherwise you pay more for the same slow model."
  - q: "How do I find which visual is slowing down a page?"
    a: "Open Performance Analyzer, select Start recording, then Refresh visuals, and compare the Duration (ms) values to find the slowest visual. In my experience: if DAX query dominates, work on the model or measure; if Visual display dominates, simplify the visual."
  - q: "Can Copilot fix a slow Power BI report for me?"
    a: "My assessment: Copilot can help you understand DAX and suggest changes, but it does not replace measurement. Treat its suggestions as hypotheses, apply one change at a time and confirm the effect in Performance Analyzer before you publish."
  - q: "Should I switch from Import to DirectQuery to make a report faster?"
    a: "Usually not. Microsoft notes that DirectQuery may be slower than Import and Direct Lake, because queries go to the source. My assessment: Import is the predictable choice for most reports; use DirectQuery when the numbers must be current to the minute."
---

A slow Power BI report is almost never a bug. The cause sits in one of four layers: the data source, the semantic model, the report page or the environment. Measure with Performance Analyzer, identify the layer, and fix only that layer. In my experience, the model is the most common culprit.

## Why is my Power BI report slow?

A Power BI report is slow because one of its four layers does too much work per click. The spinner appears in the report, but the cause is often further down.

| Symptom | Likely layer | Who usually owns the fix | First tool |
|---|---|---|---|
| Whole page takes long to open | Report (too many visuals) | Report author | Performance Analyzer |
| One chart is slow after every filter change | Semantic model or DAX | Model owner | Performance Analyzer, DAX query view |
| Slow only at busy times of day | Environment (capacity) | Capacity admin | Fabric Capacity Metrics app |
| Slow only for users in one region | Environment (network, gateway) | Admin, data platform team | Region and gateway check |
| Slow only on certain devices or browsers | Client | Support | Support ticket |

This mapping follows Microsoft's [report performance troubleshooting guide](https://learn.microsoft.com/power-bi/guidance/report-performance-troubleshoot): on a Premium or Fabric capacity, check capacity pressure first, then time-of-day, regional and device patterns. If none explains it, use Performance Analyzer and optimize the report, model or DAX.

My rule of thumb: find out who owns the slow layer before fixing. A report author cannot change a shared model, and a model owner cannot move a capacity.

## How do you find the cause with Performance Analyzer?

Performance Analyzer records how long each visual takes, split into categories. In Power BI Desktop, it sits on the **Optimize** ribbon. In the Power BI service, open the report, select **Edit**, then **View** and **Performance Analyzer**.

Select **Start recording**, use the report like a reader, then **Stop**. Each visual is logged with:

- **DAX query:** time between the visual sending its query and the model returning results.
- **Direct query:** for DirectQuery tables, the time for the external query to return.
- **Visual display:** time to draw the visual, including web images or geocoding.
- **Other:** preparing queries, waiting for other visuals, background processing.
- **Evaluated parameters** (preview): time spent evaluating field parameters within a visual.

In my experience, a large DAX query value points at the model or measure, and a large Other value on many visuals usually means the page has too many visuals queuing behind each other. More on the tool: [Performance Analyzer entity page](https://www.m365.fm/entity/power-bi-performance-analyzer/).

### Which Optimize ribbon settings help while you build?

Three settings reduce queries:

- **Pause visuals** stops DAX queries for the entire report. You can make many field changes without waiting for each one.
- **Optimization presets:** *Query reduction* turns off cross-highlighting and cross-filtering and adds an Apply button to the filter pane, and Microsoft calls it best for DirectQuery connections. *Interactivity* is the default and suits Import. *Customize* lets you pick individual settings.
- **Apply all slicers** and **Clear all slicers** buttons apply or clear all slicers on a page with one click, which reduces unnecessary visual queries.

## How do you fix a slow Power BI semantic model?

Fix the model shape first: a star schema with small dimension tables and lean fact tables. Microsoft's star schema guidance says dimension tables enable filtering and grouping, fact tables enable summarization, and you should avoid mixing the two in one table. Every visual queries the model, so the model's shape decides how much data each click touches. See [Power BI star schema vs flat table](https://www.m365.fm/community/u/mirko-p/blog/power-bi-star-schema-vs-flat-table/) for a practical comparison.

Then reduce what the model holds. Microsoft's data reduction guidance for Import models includes:

1. Remove columns that serve no filtering, grouping or calculation purpose.
2. Load as few rows as possible, for example by limiting data history.
3. Group and summarize when reports never need row-level detail.
4. Optimize column data types.
5. Disable auto date/time.

High-cardinality columns deserve special attention. For text and other non-numeric columns, the VertiPaq storage engine uses hash encoding and assigns a numeric identifier to every unique value, and Microsoft notes the biggest data reduction comes from removing columns with unique or high-cardinality values. Remove or split such columns unless a report really needs them.

### Does the storage mode make a report slow?

Yes. Import reads from an in-memory copy, so responses are predictable. With DirectQuery, each query goes to the source, so the report is only as fast as that database. Direct Lake reads Delta tables in OneLake and requires a Fabric capacity. Its refresh (framing) copies only metadata and can take a few seconds.

Direct Lake has per-SKU guardrails. On an F2, Microsoft lists 300 million rows per table and 10 GB maximum model size on disk. Direct Lake on SQL analytics endpoints can fall back to DirectQuery when it cannot read a Delta table directly, for example from a SQL view. Microsoft notes DirectQuery may be slower than Direct Lake. Direct Lake on OneLake does not fall back this way. Compare all three in [Direct Lake vs Import vs DirectQuery](https://www.m365.fm/community/u/mirko-p/blog/direct-lake-vs-import-vs-directquery/).

## How do you make a Power BI report page faster?

Show fewer visuals and less data per visual. Microsoft recommends limiting visuals on a page to what is necessary and using drillthrough pages and report page tooltips for extra detail. Each visual sends its own query when the page opens.

Table visuals with hundreds of thousands of rows are expensive. Microsoft's fix is a **Top N** filter with a maximum larger than users would need, for example 10,000 items. Also test custom visuals with real data, because Microsoft warns that poorly optimized visuals can slow the entire report.

My recommendation: record the page before and after each change. Removing the visual people open daily is not an optimization.

## Is the Fabric capacity or the network the problem?

Check the environment when slowness depends on time of day or location. The Fabric Capacity Metrics app shows whether the capacity is overloaded and which items consume the most.

Fabric smooths interactive operations over a minimum of five minutes and background operations over 24 hours. When smoothed usage exceeds 10 minutes of future capacity, interactive jobs are delayed by 20 seconds. Above 60 minutes they are rejected. Microsoft notes that slow performance is often due to the design of an item and only sometimes due to throttling. The remedies are to optimize heavy items, increase the SKU size or load balance across multiple capacities. Details: [how to prevent Fabric capacity throttling](https://www.m365.fm/community/u/mirko-p/blog/prevent-fabric-capacity-throttling-and-smoothing-overages/).

Distance matters too. Microsoft advises keeping data sources, gateways and your Power BI capacity as close as possible, preferably in the same region. My rule of thumb: bring your admin numbers from the Capacity Metrics app and Performance Analyzer, not "the dashboard feels slow."

## Sources

- https://learn.microsoft.com/power-bi/guidance/report-performance-troubleshoot
- https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization
- https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-performance-analyzer
- https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-optimize-ribbon
- https://learn.microsoft.com/en-us/power-bi/guidance/star-schema
- https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction
- https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview
- https://learn.microsoft.com/en-us/fabric/enterprise/throttling
