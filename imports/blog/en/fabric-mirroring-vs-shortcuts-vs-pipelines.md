---
title: "Fabric Mirroring vs Shortcuts vs Pipelines: Which to Use"
summary: "Fabric mirroring vs shortcuts vs pipelines: mirror whole databases, point shortcuts at open-format data, build pipelines for transformations and control."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [fabric-mirroring, onelake-shortcuts, fabric-data-pipelines, fabric-copy-job, eventstream, onelake]
video: b3sZbl8ykdA
video_title: "Microsoft Fabric Mirroring: Sync Your Database in 15 Seconds"
video_date: 2026-12-03
keypoints:
  - "A OneLake shortcut is a pointer to selected tables, folders or files. The data stays at its source, and shortcuts work with open formats only."
  - "Fabric mirroring adds an entire external database or catalog to Fabric and either replicates it into OneLake or reaches it in place, depending on the source."
  - "Microsoft states that if your source stores data in a proprietary format, mirroring is your only option of the two."
  - "Microsoft's decision guide calls mirroring the simplest and most cost-effective choice for curated gold data you only need to report on."
  - "Pipelines with copy activities fit complex orchestration, custom SQL extraction, transformations and multiple destinations, at the cost of building and maintaining them."
  - "Mirroring and shortcuts combine: mirror a source once, then give each team shortcuts to the mirrored tables without creating another copy."
faq:
  - q: "Does a shortcut to a mirrored table create a second copy of the data?"
    a: "No. Microsoft states that if mirroring replicates the source data into OneLake, shortcuts to that data don't create another copy or add storage cost. Shortcuts to mirrored tables inherit the mirrored item's security model and are read-only."
  - q: "Can I schedule mirroring to run only at night?"
    a: "No. Mirroring replicates continuously and has no custom scheduling option in Microsoft's decision guide. If you need a fixed window such as every four hours, use a Copy job or a pipeline instead."
  - q: "Can I transform data while mirroring it?"
    a: "No. Mirroring has a fixed behavior and writes to a single read-only destination in OneLake. Transform the data afterward with notebooks, SQL or Dataflow Gen2, or use a Copy job or pipeline if the transformation must happen during the load."
  - q: "Where does Copy job fit between mirroring and pipelines?"
    a: "Microsoft positions Copy job in the middle: more control than mirroring and less complexity than pipelines with copy activities. It supports bulk copy, incremental copy and CDC replication, custom schedules and upsert, without you building a pipeline."
  - q: "Can shortcuts reach data that isn't in an open format?"
    a: "No. Shortcuts work with open formats such as Delta or Iceberg in OneLake, ADLS Gen2, Amazon S3, Google Cloud Storage or Dataverse. For a database that stores data in its own format, such as Azure SQL Database, mirroring is the documented path."
---

Fabric mirroring vs shortcuts vs pipelines comes down to scope, format and control. Use a shortcut to point at selected open-format tables or files without copying them. Use mirroring to bring a whole database or catalog into OneLake with almost no setup. Build a pipeline when you need transformations, custom schedules or several destinations, and accept the maintenance that comes with it.

The three often get mixed up because mirroring sometimes uses shortcuts under the hood.

## What is the difference between Fabric mirroring, shortcuts and pipelines?

A shortcut references data, mirroring adds a whole database, and a pipeline is data movement you build yourself.

- A **[OneLake shortcut](https://www.m365.fm/entity/onelake-shortcuts/)** is an object in OneLake that points to another storage location. It works at the table, folder or file level, and the data stays at its source. Deleting a shortcut leaves the target untouched.
- **[Fabric mirroring](https://www.m365.fm/entity/fabric-mirroring/)** adds an external database or catalog to Fabric as a unit. Depending on the source, it continuously replicates the data into OneLake as Delta tables or reaches it in place. It writes to a single, read-only destination.
- A **[pipeline](https://www.m365.fm/entity/fabric-data-pipelines/)** with copy activities is Data Factory's classic ETL and ELT tool. You decide what is copied, when, how it is transformed and where it lands.

| | Shortcut | Mirroring | Pipeline (copy activity) |
|---|---|---|---|
| Scope | Selected tables, folders, files | Entire database or catalog | Whatever you design |
| Source formats | Open formats only | Open and proprietary | All supported sources and formats |
| Copies data? | No | Proprietary sources: yes. Open sources: no | Yes |
| Destination | Appears in a lakehouse or other item | Read-only tables in OneLake | All supported destinations |
| Schedule | None needed | Continuous | Custom |
| Transformations | No | No | Yes |
| Effort | Minutes | Minutes, fixed behavior | Build, test, monitor, repair |

## When should you use Fabric mirroring instead of a shortcut?

Use mirroring when the source stores data in a proprietary database format, or when you want the whole database rather than a few tables. Microsoft puts it plainly: if your source stores data in a proprietary format, mirroring is your only option.

The format decides what mirroring actually does. For Azure SQL Database, SQL Server, Azure SQL Managed Instance, Azure Cosmos DB, Azure Database for PostgreSQL, Oracle, SAP and Google BigQuery, mirroring replicates the data into OneLake. For Azure Databricks catalogs, metadata mirroring syncs the catalog and uses shortcuts to reach the data where it lives, so no second copy is stored. Snowflake supports both database and metadata mirroring. Azure Database for MySQL, the Dremio catalog and SharePoint lists are still in preview.

A shortcut is the better tool when the data already sits in an open format, such as Delta or Iceberg files in ADLS Gen2, Amazon S3, Google Cloud Storage or another lakehouse, and you only need a specific table or folder. It is also the standard way to share one table across workspaces.

My rule of thumb: ask what shape the data is in. If it's locked inside a database engine, expect mirroring. If it already sits in open files, expect a shortcut.

## When do you need a pipeline instead of mirroring?

You need a pipeline when the load itself must do work: custom SQL extraction, business transformations, several destinations, or coordination with validation and notification steps.

Mirroring deliberately gives up control. Microsoft's data movement decision guide lists no custom scheduling, no table and column management, no append or upsert choice and no user-defined query for mirroring. It runs continuously and lands read-only tables in OneLake. If any of those gaps matter, mirroring is the wrong tool.

In Microsoft's own scenario, a data engineer extracting from Oracle with custom SQL, applying transformations, writing to several destinations and chaining validation steps picks copy activities in pipelines. The price is that someone has to build, monitor and fix the pipeline when the source changes, and handle incremental loads without the native watermark-based incremental copy that Copy job offers.

Between the two sits [Copy job](https://www.m365.fm/entity/fabric-copy-job/). It offers bulk, incremental and CDC copy, custom schedules and upsert without building a pipeline. For streaming events, Microsoft points to [Eventstream](https://www.m365.fm/entity/eventstream/) instead.

## Which should you choose: mirroring, shortcuts or a pipeline?

Microsoft's data movement decision guide maps each option to the state of your data:

| Your situation | Recommended option |
|---|---|
| Curated gold data that you only need to report on | Mirroring, "the simplest and most cost-effective choice" |
| Raw bronze data that needs mapping, scheduling and incremental loads | Copy job |
| Low-latency, event-driven data | Eventstream |
| Complex orchestration, parameterized, metadata-driven ingestion | Copy activities in pipelines |
| Selected open-format tables or files, shared across workspaces | Shortcut |

The shortcut row comes from Microsoft's unify-data guidance, not the data movement guide, because shortcuts don't move data at all.

A concrete example: a small team keeps sales data in Azure SQL Database and wants a live Power BI report without transformations. Mirroring fits, and Power BI can read the mirrored Delta tables in [Direct Lake](https://www.m365.fm/entity/direct-lake/) mode. If the same team later needs five sources blended into one reshaped table every night, that is pipeline or Copy job work.

## How do mirroring and shortcuts work together?

They aren't mutually exclusive. Microsoft describes a "mirror once, consume everywhere" pattern: you mirror a source in a central workspace and give each team shortcuts to the tables it needs.

Microsoft states that shortcuts to replicated mirrored data don't create another copy or add storage cost. Those shortcuts inherit the mirrored item's security model and are read-only. One connection to the source then feeds every team, and nobody maintains a duplicate.

## What do mirroring, shortcuts and pipelines cost?

Mirroring is the only option the decision guide marks as free of cost. Background replication doesn't consume [capacity](https://www.m365.fm/entity/fabric-capacity/) units, and mirrored storage is free up to 1 TB per capacity unit, so an F64 includes 64 TB. You still pay normal rates for querying with SQL, Power BI or Spark, and for storage beyond the limit or while the capacity is paused. A paused or deleted capacity stops replication.

Shortcuts store no copy, but querying the data still runs on your capacity. Cross-cloud access can also cause egress costs. Shortcut caching reduces them for Amazon S3, S3-compatible, Google Cloud Storage and on-premises data gateway shortcuts. Pipelines and Copy jobs consume capacity for every run.

For the full cost and limit details of mirroring, see [Fabric Mirroring: What It Is, How It Works, Costs and Limits](https://www.m365.fm/community/u/mirko-p/blog/fabric-mirroring-what-it-is-costs-limits/). For the reporting side, [Direct Lake vs Import vs DirectQuery](https://www.m365.fm/community/u/mirko-p/blog/direct-lake-vs-import-vs-directquery/) explains which storage mode to pick on top.

My recommendation: start with mirroring or a shortcut and move to Copy job or a pipeline only when a concrete requirement (a schedule, a transformation, a destination outside OneLake) forces you to.

## Sources

- [Unify data sources with OneLake shortcuts and mirroring (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/onelake/unify-data)
- [Mirroring in Microsoft Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/mirroring/overview)
- [Decision guide: Choose a data movement strategy (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/decision-guide-data-movement)
- [OneLake shortcuts (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts)
- [Get data into Microsoft Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/fundamentals/get-data)
