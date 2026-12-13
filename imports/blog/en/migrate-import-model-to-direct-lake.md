---
title: "Migrate an Import Model to Direct Lake in Fabric: Step by Step"
summary: "Migrate an import model to Direct Lake: land the data as Delta tables in OneLake, rebuild the semantic model, recreate security, then rebind and test reports."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [direct-lake, semantic-model, fabric-lakehouse, dataflow-gen2, semantic-link-labs, power-bi]
video: Nmy3F6hVX1A
video_title: "Microsoft Fabric Ecosystem Explained Unifying OneLake, Lakehouse, Governance, and Power BI for AI"
video_date: 2026-10-21
keypoints:
  - "Direct Lake is a semantic model storage mode that loads data into memory straight from Delta tables in OneLake, so the data must land as Delta first."
  - "Direct Lake semantic models require a Fabric capacity. Microsoft says new deployments should use F SKUs because P SKUs are being retired."
  - "Direct Lake on OneLake supports only cloud connections, so on-premises gateways can't feed a Direct Lake table."
  - "Direct Lake on SQL doesn't support calculated columns. Direct Lake on OneLake supports them only for user-context expressions."
  - "A Direct Lake refresh copies only metadata (framing) and can finish in a few seconds, while an import refresh copies the data."
  - "On F64, a Direct Lake table is limited to 1,500 million rows and 5,000 Parquet files. F2 to F32 cap tables at 300 million rows."
  - "My rule of thumb: migrate one star-shaped model with real refresh pain first and keep the old model read-only until the numbers match."
faq:
  - q: "Do I have to rebuild my reports when I move to Direct Lake?"
    a: "Usually not. The Power BI REST API has a Rebind Report In Group operation that points an existing report at a different semantic model. Reports rebind cleanly when table names, column names and measure names stay the same, so keep the old naming in the new model."
  - q: "Can I keep some tables in import mode after the migration?"
    a: "Yes. Microsoft documents that Direct Lake on OneLake models can combine Direct Lake tables with import tables, created through Power BI web modeling. This helps when a small lookup table comes from a source you can't land in OneLake yet, but every import table brings back a scheduled refresh."
  - q: "Does SQL-based row-level security on the lakehouse protect a Direct Lake on OneLake model?"
    a: "No. Microsoft documents that with Direct Lake on OneLake, queries succeed and SQL-based RLS is not applied. Define row-level security as roles in the semantic model instead, and use a fixed identity cloud connection as Microsoft recommends."
  - q: "Can I build the new Direct Lake model in Power BI Desktop?"
    a: "Yes. Open the OneLake catalog in Power BI Desktop, select a lakehouse or warehouse, choose the tables and a workspace, and Desktop creates a Direct Lake on OneLake model. Changes are saved live to the workspace, there is no undo, and RLS roles have to be validated in the service."
---

To migrate an import model to Direct Lake, you move the data first and the model second: land every source table as a Delta table in a Fabric lakehouse or warehouse, recreate the semantic model on those tables in Direct Lake mode, recreate the security roles, then rebind the existing reports and compare results before you retire the old model.

The common mistake is to treat this as a storage mode switch. It isn't. Import models hide a lot of logic in Power Query and calculated columns, and Direct Lake can't run either the same way. Below is the order of steps I use, with the limits from Microsoft's documentation that decide whether a model is ready.

The migration in six steps:

1. Inventory the import model and check its tables against the Direct Lake guardrails.
2. Land every source as a Delta table in a lakehouse or warehouse, with former calculated columns as real columns.
3. Validate row counts and key totals against the old model.
4. Create a new Direct Lake semantic model and copy relationships and measures with the same names.
5. Recreate the row-level security roles in the model and test them in the service.
6. Rebind the reports, compare numbers during a short overlap, then retire the old model.

## What does it take to migrate an import model to Direct Lake?

It takes three things: Delta tables in OneLake, a Fabric capacity, and a model whose logic lives in the tables rather than in Power Query.

[Direct Lake](https://www.m365.fm/entity/direct-lake/) is a Power BI semantic model storage mode in Microsoft Fabric that loads data into memory directly from Delta tables in OneLake. Microsoft states that Direct Lake semantic models require a Fabric capacity license, that new deployments should use F SKUs, and that Power BI Premium P SKUs are being retired. Direct Lake on OneLake supports only cloud connections, so gateway-based sources must be landed in OneLake before the model can use them.

| Item in the import model | What happens in Direct Lake | What to do |
|---|---|---|
| Power Query transformations | Not part of a Direct Lake table | Move them into Dataflow Gen2, pipelines or notebooks |
| Calculated columns | Not supported on SQL; user-context only on OneLake | Compute them as columns in the silver or gold Delta table |
| Calculated tables | Preview on OneLake; on SQL only calculation groups, what-if parameters and field parameters | Materialize them as Delta tables |
| SQL views as sources | Not supported on OneLake; fall back to DirectQuery on SQL | Use tables or lakehouse materialized views |
| Gateway sources | Not supported | Land the data in OneLake with pipelines, Dataflow Gen2 or mirroring |
| Partitions and hybrid tables | Not supported | Partition at the Delta table level |
| Binary, GUID or complex column types | Not supported | Convert to strings or supported types |

## Which models should you migrate first?

Start with star-shaped models that already hurt at refresh time and whose sources you can land as Delta. Leave the executive model with years of patches for later.

Before you touch anything, inventory each import model: size, refresh schedule, sources, gateway dependencies, RLS roles and attached reports. [Fabric lineage](https://www.m365.fm/community/u/mirko-p/blog/fabric-lineage-and-permissions-track-access/) shows which reports depend on which model. Then check table sizes against the Direct Lake guardrails. On F64, Microsoft lists 1,500 million rows, 5,000 Parquet files and 5,000 row groups per table. F2 to F32 allow 300 million rows per table. If a table exceeds a guardrail on Direct Lake on OneLake, Microsoft says the refresh fails and the model can't be queried.

My rule of thumb: pick one model with a clean fact and dimension shape and a refresh that takes long enough that people complain. Migrate in waves, not all at once.

## How do you land the data as Delta tables?

Create a lakehouse or warehouse in the right workspace (dev first), then rebuild each source query so it writes a Delta table instead of feeding the model.

Simple Power Query steps move almost unchanged into [Dataflow Gen2](https://www.m365.fm/entity/dataflow-gen2/), which uses the same Power Query engine and can write to a lakehouse. Heavier logic belongs in pipelines or Spark notebooks. Keep the bronze, silver and gold layering: raw data in bronze, typed and conformed data with surrogate keys in silver, business-ready tables in gold. Every former calculated column becomes a real column in silver or gold.

Validate before you build the model. Compare row counts and a few key totals per table against the old import model. Small sample slices catch broken joins faster than a full report comparison does.

## How do you recreate the semantic model in Direct Lake mode?

Build a new Direct Lake model on the gold tables, then copy relationships, measures, formats and display folders over with the same names.

In Power BI Desktop, open the **OneLake catalog**, select the lakehouse or warehouse, press **Connect**, name the model, pick a workspace and select the tables. Microsoft documents that this creates a model in Direct Lake on OneLake mode, saves every change live to the workspace and has no undo. You need Write permission on the model, Viewer on the lakehouse and XMLA read-write enabled on the capacity. TMDL view helps you paste measures from the old model in bulk.

For larger estates, the open-source [Semantic Link Labs](https://www.m365.fm/entity/semantic-link-labs/) library includes a Direct Lake migration notebook that copies tables, measures, relationships, roles and other objects to a new Direct Lake model and rebinds reports. Its own documentation says calculated columns in regular tables move over only as user-context Direct Lake calculated columns (preview) when the required library version is present, calculated columns inside calculated tables are not migrated, and the package is marked alpha. Treat it as an accelerator and check every result.

## What happens to row-level security during the migration?

Roles defined in the semantic model work in Direct Lake, but you must recreate or verify them in the new model and test them with real identities.

If you rebuild the model by hand, nothing carries over by itself. One trap: with Direct Lake on OneLake, Microsoft states that SQL-based RLS on the source is not applied and queries succeed anyway. Security has to live as roles in the semantic model. Power BI Desktop can't validate RLS roles during live editing, so test them in the service.

## How do you switch reports over and retire the old model?

Rebind the existing reports to the new model, keep the old model read-only for a short overlap, then remove it and its gateway connections.

The Power BI REST API operation **Rebind Report In Group** points a report in a workspace at a different semantic model. Reports rebind cleanly when field and measure names match, which is why the naming matters in the previous step. Freeze edits on the old model, announce the cutover window, rebind in a planned order and compare numbers for a few days.

After cutover, refresh means something different. A Direct Lake refresh copies only metadata (framing) and can finish in a few seconds. If visuals suddenly feel like DirectQuery, read [why Direct Lake falls back to DirectQuery](https://www.m365.fm/community/u/mirko-p/blog/direct-lake-fallback-to-directquery-find-the-cause/). For the storage mode decision itself, see [Direct Lake vs Import vs DirectQuery](https://www.m365.fm/community/u/mirko-p/blog/direct-lake-vs-import-vs-directquery/).

My recommendation: measure refresh duration, report load time and failed refreshes before and after. Those three numbers make the case for the next model.

## Sources

- https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview
- https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-power-bi-desktop
- https://learn.microsoft.com/en-us/rest/api/power-bi/reports
- https://pypi.org/project/semantic-link-labs/
