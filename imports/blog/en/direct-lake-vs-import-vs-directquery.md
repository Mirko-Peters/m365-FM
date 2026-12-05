---
title: "Direct Lake vs Import vs DirectQuery: Which Power BI Mode?"
summary: "Direct Lake vs Import vs DirectQuery: Import copies data, DirectQuery queries the source live, Direct Lake reads OneLake Delta tables but needs Fabric."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [direct-lake, import-mode, directquery, power-bi, fabric-capacity, onelake]
video: 9FGS6o6R3c4
video_title: "Power BI Direct Lake: The End of Import vs DirectQuery?"
video_date: 2026-12-01
keypoints:
  - "Direct Lake is a Power BI semantic model storage mode in Microsoft Fabric that loads Delta tables from OneLake into memory without a full data copy."
  - "Import copies all data into the model and works with any Fabric or Power BI license. DirectQuery sends every query to the source."
  - "A Direct Lake refresh, called framing, copies only metadata and in most cases takes a few seconds."
  - "Direct Lake requires a Fabric capacity (F SKU). It does not run in My Workspace or through a gateway."
  - "Direct Lake on SQL endpoints can fall back to DirectQuery. Direct Lake on OneLake doesn't fall back and fails instead."
  - "My rule of thumb: Direct Lake for large, frequently changing lakehouse data, Import for small or self-service models, DirectQuery for non-Fabric sources that must stay live."
faq:
  - q: "Can I combine Direct Lake and Import tables in one semantic model?"
    a: "Yes, with Direct Lake on OneLake. Microsoft Learn says these models can also have Import tables added from other data sources. Direct Lake on SQL endpoints doesn't support composite tables in the same semantic model, but in Power BI Desktop you can build a composite model on top of it and extend it with new tables."
  - q: "Do report viewers need a Pro license for a Direct Lake report?"
    a: "It depends on the capacity size. On F64 or larger, users with a Fabric (Free) license can view Power BI content if they have the viewer role on the workspace. On F SKUs smaller than F64, each viewer needs Pro, PPU or an individual trial."
  - q: "Can I try Direct Lake without buying a capacity?"
    a: "Yes. A Fabric trial runs for 60 days and gives you a trial capacity with the same compute size as F64. That is enough to build a proof of concept, which Microsoft recommends before you commit to Direct Lake."
  - q: "Why does my Direct Lake report show old data after new rows landed?"
    a: "A framed model points at a specific Delta table version. New data appears only after the next framing. Check that the setting Keep your Direct Lake data up to date is still on, or reframe the model by refreshing it after each load."
  - q: "Does Direct Lake support calculated columns and calculated tables?"
    a: "Only partly. Direct Lake on OneLake supports calculated columns (user context only) and calculated tables, both in preview. Direct Lake on SQL endpoints doesn't support them, except calculation groups, what-if parameters and field parameters."
---

Direct Lake vs Import vs DirectQuery comes down to where the data lives and how fresh it must be. Import copies data into the model for speed but freezes it until the next refresh. DirectQuery asks the source on every click. Direct Lake reads Delta tables in OneLake into memory without a full copy, but needs a Fabric capacity.

The short answer: choose Direct Lake for large, frequently changing data that already sits in a Fabric lakehouse or warehouse. Choose Import for smaller or self-service models and when you have no Fabric capacity. Choose DirectQuery for sources outside Fabric that must stay live. Below, the three modes are compared on licensing, refresh, limits and failure behavior.

## How do Direct Lake, Import and DirectQuery compare?

Direct Lake behaves like Import at query time and like DirectQuery for data volume. The table is based on the storage mode comparison on Microsoft Learn.

| Capability | Direct Lake | Import | DirectQuery |
|---|---|---|---|
| Licensing | Fabric capacity (F SKU) only | Any Fabric or Power BI license | Any Fabric or Power BI license |
| Data source | Delta tables in Fabric items | Any connector | Any connector that supports DirectQuery |
| Large data without refresh | Yes | No | Yes |
| Reduce data latency | Yes, with automatic updates or reframing | No | Yes |
| Hybrid tables | No | Yes | Yes |
| User-defined aggregations | No | Yes | Yes |
| Model partitions | No, partition the Delta table | Yes | No |

**Import mode** copies the full dataset into the model and answers every query from memory. The cost is that each refresh copies the data again. Import also supports data preparation in Power Query inside the model.

**DirectQuery** stores no data in the model. It translates each query into the source's syntax, such as SQL, so numbers stay current, but performance depends on the source.

**Direct Lake** is a Fabric semantic model storage mode that loads Delta tables from OneLake into memory quickly, without a scheduled data copy.

## How does Direct Lake refresh without copying data?

A Direct Lake refresh is called framing. It copies only metadata: it reads the latest Delta table version and points the model to the current Parquet files. According to Microsoft, it takes only a few seconds in most cases.

Framing sets a point in time. The model shows the data as of the last framing, not necessarily the latest state of the table. The setting **Keep your Direct Lake data up to date**, in the Refresh section of the semantic model settings, is enabled by default and reframes the affected tables whenever it detects changes.

Data loads on demand. When a query first needs a column, Direct Lake loads it into memory (transcoding). Columns stay there until they're evicted after a refresh, after a period without use, or under memory pressure. That is why the first query after a change can feel slower. If cold starts bother you, see [how to diagnose Direct Lake cold starts](https://www.m365.fm/community/u/mirko-p/blog/diagnose-direct-lake-cold-starts-and-slow-queries/).

## What is the difference between Direct Lake on OneLake and Direct Lake on SQL?

The two flavors differ mainly in fallback. Direct Lake on SQL endpoints falls back to DirectQuery when it can't load data from a Delta table. Direct Lake on OneLake never falls back.

| | Direct Lake on OneLake | Direct Lake on SQL endpoints |
|---|---|---|
| Sources | One or more Fabric items | A single Fabric item with a SQL analytics endpoint |
| Fallback to DirectQuery | No, queries fail instead | Yes, controlled by Direct Lake behavior |
| SQL views | Not supported (use materialized views) | Supported, but fall back to DirectQuery |
| Composite with Import tables | Yes | Not in the same model |
| Over capacity guardrails | Refresh fails | Falls back, refresh succeeds with a warning |

On Direct Lake on SQL, the **Direct Lake behavior** property has three values. **Automatic** (the default) falls back silently. **DirectLakeOnly** fails with an error. **DirectQueryOnly** always uses DirectQuery, which helps you measure fallback performance. Fallback happens when SQL row-level security, object-level security or dynamic data masking is set at the endpoint, when a table is an unmaterialized view, when a table exceeds a guardrail, or when the model wasn't framed after the tables changed. For a step-by-step diagnosis, see [Direct Lake falls back to DirectQuery](https://www.m365.fm/community/u/mirko-p/blog/direct-lake-fallback-to-directquery-find-the-cause/).

My recommendation: in production, keep Automatic but monitor fallback. A silently slow report is harder to notice than an error.

## When should you use Direct Lake, Import or DirectQuery?

Use Direct Lake when the data is large, already lives in OneLake as Delta tables and changes too often for a nightly import. Microsoft names IT-driven, lake-centric analytics projects as the primary use case.

Import still wins in three cases:

- **Self-service models.** Import suits analysts who need to act quickly without depending on IT.
- **No write access to the lake.** Import shapes data in Power Query. Direct Lake moves data preparation upstream to OneLake.
- **No Fabric capacity.** Import and DirectQuery work with any Fabric or Power BI license. Direct Lake doesn't.

DirectQuery remains the option for sources outside Fabric that must stay live. Direct Lake doesn't work through a gateway and supports only cloud connections.

My rule of thumb: if you would have to build a lakehouse only to use Direct Lake, the data is probably small enough for Import.

## What limits should you check before choosing Direct Lake?

Capacity size sets guardrails per table. On Direct Lake on OneLake, a table over the limit makes refresh fail. On SQL endpoints, it triggers fallback. Max memory is not a guardrail: above it, queries slow down from paging.

| Fabric SKU | Rows per table | Parquet files per table | Max memory |
|---|---|---|---|
| F2 to F8 | 300 million | 1,000 | 3 GB |
| F32 | 300 million | 1,000 | 10 GB |
| F64 | 1.5 billion | 5,000 | 25 GB |
| F256 | 6 billion | 5,000 | 100 GB |

Other limits from Microsoft Learn: the model can't be in My Workspace, the model and data source must be in the same region, Binary and GUID semantic types aren't supported, and the related columns of a relationship need matching data types.

Viewer licensing also depends on capacity size: below F64, every viewer needs Pro, PPU or an individual trial.

## Why does Direct Lake feel slow, and how do you fix it?

Slow Direct Lake models usually have untidy Delta tables. Microsoft recommends V-Order and row groups of 1 to 16 million rows.

- **Don't overwrite large tables.** Overwrite erases the Delta log, so Direct Lake can't use incremental framing and reloads all data. Append new data instead.
- **Run OPTIMIZE.** It merges small Parquet files into fewer, larger ones.
- **Partition on low-cardinality columns.** Microsoft suggests fewer than 100 to 200 distinct values.
- **Vacuum with care.** A framed model references a specific Delta version. If VACUUM deletes those files before the next framing, users get query errors.

For background, read [what a semantic model in Fabric is](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-semantic-model-in-fabric-and-the-basics/) and the [Direct Lake entity page](https://www.m365.fm/entity/direct-lake/).

## Sources

- https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview
- https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-how-it-works
- https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-understand-storage
- https://learn.microsoft.com/en-us/fabric/enterprise/licenses
