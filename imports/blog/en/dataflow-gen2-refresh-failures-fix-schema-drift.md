---
title: "Dataflow Gen2 Refresh Failures: Fix Schema Drift for Good"
summary: "Dataflow Gen2 refresh failures usually come from schema drift, hardcoded values and full reloads. Find the cause in refresh history and harden the flow."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [dataflow-gen2, fabric-lakehouse, power-query-m, fabric-notebooks, delta-lake]
video: nAhqJlna9oE
video_title: "Why Your Data Flow Gen 2 is a Time Bomb (And How to Fix It)"
video_date: 2026-12-01
keypoints:
  - "Most Dataflow Gen2 refresh failures trace back to schema drift: a new, renamed or retyped column upstream that the destination table doesn't expect."
  - "With dynamic schema, a schema difference drops and recreates the destination table, which can remove relationships or measures added to it."
  - "With fixed schema, rows are replaced but the table stays intact, and publishing fails if the query schema no longer matches the destination."
  - "Refresh history keeps up to 50 refreshes or six months, and detailed logs stay downloadable for up to 28 days after a run."
  - "Incremental refresh in Dataflow Gen2 needs a fixed schema, the replace update method and a Date, DateTime or DateTimeZone column."
  - "Rule of thumb: parameterize every environment value, split logic into named queries and functions, and move heavy transformations to Spark."
faq:
  - q: "Why does my Dataflow Gen2 refresh fail with a null value error?"
    a: "The destination can detect a nullable column as non-nullable, and the refresh then fails with error E104100. Microsoft's workaround is to delete the destination table, remove the destination from the dataflow, set the column types to nullable with Table.TransformColumnTypes, and add the destination again."
  - q: "Why did my measures disappear after a Dataflow Gen2 refresh?"
    a: "The destination probably uses managed settings or a dynamic schema. Both drop and recreate the table when the schema changes, and relationships or measures you added to that table can be removed. Switch to manual settings with a fixed schema if other people build on the table."
  - q: "Can I change the destination table schema while the update method is append?"
    a: "No. Microsoft states that schema options only apply to the replace method and that schema changes aren't possible when you append. Plan new columns before you switch a query to append, or land the data in a new table."
  - q: "Do public parameters work together with incremental refresh?"
    a: "No. Microsoft lists incremental refresh as not compatible with public parameters mode. Parameters also can't change source or destination paths, so connections stay fixed to the authored location."
  - q: "Can I schedule a Dataflow Gen2 that uses public parameters?"
    a: "Only if none of its parameters are required. A dataflow with required public parameters can't be scheduled or manually triggered in Fabric, so you run it from a pipeline Dataflow activity or the REST API and pass the values there."
---

Dataflow Gen2 refresh failures in Microsoft Fabric are rarely random. Most come from schema drift (an upstream column that appears, disappears or changes type), from hardcoded paths and dates, or from full reloads that outgrow the capacity. Find the failing table in refresh history, then fix the destination schema settings, parameters and refresh strategy.

A dataflow that refreshed once is not finished. This guide covers how to diagnose the failure and how to design a [Dataflow Gen2](https://www.m365.fm/entity/dataflow-gen2/) that survives the next upstream change.

## Dataflow Gen2 refresh failures at a glance

| Symptom | Likely cause | Fix |
|---|---|---|
| Refresh fails with E104100 ("We can't insert null data into a non-nullable column") | A nullable column was detected as non-nullable | Delete the destination table, remove the destination, set nullable types, add the destination again |
| Relationships or measures disappear after a refresh | Managed settings or dynamic schema drop and recreate the table | Switch to manual settings with a fixed schema |
| Publish fails after you change a query's columns | The query schema no longer matches a fixed-schema destination | Align the query and the destination mapping on purpose |
| A query step fails after a column rename | Power Query steps reference columns by name | Update the steps that use the old name |
| A new column can't reach an append table | Schema changes aren't possible with append | Plan columns before go-live or land the data in a new table |
| Refreshes get slower as tables grow | Full reloads of every row | Use incremental refresh or move heavy steps to Spark |

## How do you find the cause of Dataflow Gen2 refresh failures?

Start in the workspace. A red exclamation mark in the Status column marks a failed refresh or save, and hovering over it shows a short error.

For detail, open the dataflow's **Recent runs**. The list keeps up to 50 refreshes or six months of history, whichever comes first. Select a start time to see:

- **Tables**: every query with loading enabled and its status
- **Activities**: each action, such as writing to the destination, with duration and rows or bytes read and written
- **Download detailed logs**: detailed diagnostic logs, available a few minutes after the run and kept for up to 28 days (at least the Viewer role required)

If a save or validation failed instead, open the dataflow in the editor and run validation there.

My recommendation: download the logs on the day of the failure. After 28 days they are gone, and "it broke last month" becomes guesswork.

## Why does schema drift break Dataflow Gen2?

Schema drift breaks Dataflow Gen2 because the query and the destination table each hold a column list, and the destination settings decide what happens when the two stop matching. Joins, filters and type steps in [Power Query M](https://www.m365.fm/entity/power-query-m/) also reference columns by name, so a renamed column fails inside the query before it reaches the destination.

The destination behavior depends on three choices: managed settings or manual settings, dynamic or fixed schema, and replace or append.

| Destination setting | What happens when the schema changes | Risk |
|---|---|---|
| Managed settings (default for new tables) | Mapping adjusts on republish; table is dropped and recreated on every refresh | Relationships and measures on the table can be removed |
| Manual, dynamic schema | Update the column mapping, then the refresh drops and recreates the table | Same loss of relationships and measures |
| Manual, fixed schema | Rows are replaced, table stays intact; publish fails on a schema mismatch | Failure is visible and early |
| Append (any schema option) | Schema changes aren't possible | New columns need a plan before go-live |
| Fabric Warehouse | Only fixed schema is supported | Same as fixed schema |

My rule of thumb: once anyone builds a semantic model, relationship or measure on a dataflow table, switch that destination to manual settings with a fixed schema. A publish that fails loudly is cheaper than a table that silently loses its relationships overnight.

One more trap: if you mapped to a table that already existed and someone deletes it, Dataflow Gen2 won't recreate it.

## Which Dataflow Gen2 errors come from data types?

Type mismatches are the other common cause. Microsoft documents a case where a nullable column is detected as non-nullable, which ends in error E104100 ("We can't insert null data into a non-nullable column"). The documented fix: delete the destination table, remove the destination from the dataflow, force nullable types with `Table.TransformColumnTypes` (for example `type nullable text`), then add the destination again.

Destinations also differ: DateTimeZone isn't supported for Lakehouse, Warehouse or Snowflake, and Time isn't supported for Lakehouse or Warehouse. Set explicit types as the last step of every query so the destination never guesses.

## How do you stop hardcoding paths and dates in Dataflow Gen2?

Replace every environment value with a parameter or a variable. Dataflow Gen2 with CI/CD supports two options:

- **Public parameters mode**: enable it under **Home > Options > Parameters**, then pass values from a pipeline Dataflow activity or the Fabric REST API. Parameters can't change source or destination paths, and the mode is not compatible with incremental refresh.
- **Fabric variable libraries**: reference values with `Variable.ValueOrDefault` or `Variable.Value`. The library must sit in the same workspace as the dataflow, and variables can't change connection information or schema mappings.

Use parameters for run-time inputs such as a date window, and variable libraries for values that differ between development, test and production.

## How do you make a Dataflow Gen2 easier to maintain?

Split long query chains into named, single-purpose queries and turn repeated logic into Power Query custom functions. A custom function maps input values to one output, and **Add Column > Invoke Custom Function** applies it to every row.

If you build the function from a sample query with **Create Function**, edit the sample query, not the function code. Changes replicate automatically. When you add a parameter later, existing invoke steps return errors until you supply the new argument, so check every query that calls the function.

My recommendation: if you can't describe a query in one sentence, split it.

## When should you use incremental refresh or Spark instead of a full reload?

Use incremental refresh when tables grow and only recent data changes. Dataflow Gen2 divides data into buckets by a Date, DateTime or DateTimeZone column and reloads only buckets whose maximum value changed. Requirements to know:

- Destination must be Lakehouse, Warehouse or Azure SQL Database, with **fixed schema** and the **replace** method
- The query should fully fold, and Microsoft strongly recommends keeping **Require incremental refresh query to fully fold** on
- Up to 50 buckets per query and 150 per dataflow; Lakehouse evaluates at most 10 buckets at once
- Set the destination before the first incremental refresh
- On Lakehouse, table maintenance such as OPTIMIZE and REORG TABLE isn't supported on incrementally refreshed tables

Microsoft's decision guide rates both Dataflow Gen2 and Spark for low to high data volumes. The difference is the skill set: Dataflow Gen2 is no code or low code with 300+ transformation functions, and Spark is code. My rule of thumb: if wide joins or deep transformations push refreshes past an acceptable window, move that step into [Fabric notebooks](https://www.m365.fm/entity/fabric-notebooks/) and keep the dataflow for lighter preparation. Long refreshes also consume capacity that other workloads need. See [preventing Fabric capacity throttling](https://www.m365.fm/community/u/mirko-p/blog/prevent-fabric-capacity-throttling-and-smoothing-overages/).

For table maintenance on the Lakehouse side, read [Delta schema evolution, compaction and vacuum in Fabric Lakehouse](https://www.m365.fm/community/u/mirko-p/blog/fabric-lakehouse-delta-schema-evolution-compaction-vacuum/).

## What should you check before you call a Dataflow Gen2 done?

1. Every query ends with explicit, nullable-aware column types.
2. Destination tables that others build on use manual settings with a fixed schema.
3. No paths, servers or dates are hardcoded; parameters and variable libraries hold them.
4. Large tables use incremental refresh or Spark.
5. Someone downloads the detailed logs of a failed run within 28 days.

## Sources

- [Dataflow Gen2 data destinations and managed settings (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-data-destinations-and-managed-settings)
- [View refresh history and monitor your dataflows (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflows-gen2-monitor)
- [Incremental refresh in Dataflow Gen2 (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-incremental-refresh)
- [Use public parameters in Dataflow Gen2 (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-parameters)
- [Use Fabric variable libraries in Dataflow Gen2 (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-variable-library-integration)
- [Using custom functions in Power Query (Microsoft Learn)](https://learn.microsoft.com/en-us/power-query/custom-function)
- [Fabric decision guide: copy activity, dataflow, Eventstream or Spark (Microsoft Learn)](https://learn.microsoft.com/fabric/fundamentals/decision-guide-pipeline-dataflow-spark)
