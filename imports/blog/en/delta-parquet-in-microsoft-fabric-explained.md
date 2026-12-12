---
title: "Delta Parquet in Microsoft Fabric: What It Is and Why It Matters"
summary: "Delta Parquet in Microsoft Fabric is the open table format behind every lakehouse and warehouse: Parquet files plus a transaction log for ACID and time travel."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [delta-lake, apache-parquet, onelake, fabric-lakehouse, fabric-warehouse, direct-lake]
video: "-v26-BG0vHI"
video_title: "Microsoft Fabric Explained OneLake, Lakehouse vs Warehouse & Why Delta Parquet Keeps Your Data San"
video_date: 2026-12-03
keypoints:
  - "Delta Parquet is Parquet files plus a Delta Lake transaction log. Parquet stores data in columns; the log records every change and enables ACID transactions."
  - "Microsoft states that OneLake stores all data as Delta Parquet by default, so Spark, T-SQL, KQL and Power BI Direct Lake can work on one copy of a table."
  - "A Fabric warehouse stores user tables as Parquet and publishes Delta Lake logs. Other engines can read those tables but can't write to them."
  - "The lakehouse SQL analytics endpoint is read-only and only shows Delta tables in the Tables folder. Files in the Files folder are not exposed."
  - "Warehouse time travel keeps 30 calendar days of history by default, configurable from 1 to 120 days, and uses UTC timestamps."
  - "V-Order is a Fabric write-time optimization that keeps files Parquet compliant. It is disabled by default in new workspaces, and writes often take around 15% longer."
faq:
  - q: "Is Delta Parquet a Microsoft-only format?"
    a: "No. Parquet is an open columnar file format and Delta Lake is an open-source storage layer on top of it. Fabric adds its own optimizations such as V-Order, but Microsoft states that V-Ordered files remain open-source Parquet compliant, so other Delta readers can still open them."
  - q: "Can I update warehouse tables from a Spark notebook?"
    a: "No. Spark and other engines can read warehouse tables through the published Delta Lake logs, for example via a lakehouse shortcut, but that access is read-only. Microsoft requires all inserts, updates and deletes to go through the warehouse itself to keep ACID compliance."
  - q: "Why does my CSV file not show up in the SQL analytics endpoint?"
    a: "The SQL analytics endpoint only discovers Delta Parquet tables in the Tables folder of the lakehouse. CSV, JSON or plain Parquet files in the Files folder are not exposed. Load or convert the file into a Delta table first, for example with a notebook, a pipeline or a Dataflow Gen2."
  - q: "Does VACUUM affect time travel in a lakehouse?"
    a: "Yes. Time travel needs the old data files to exist. VACUUM keeps unreferenced files for seven days by default, and once it removes them older versions can no longer be queried, even if they still appear in the table history."
  - q: "Do all Fabric engines support every Delta Lake feature?"
    a: "No. Microsoft publishes a compatibility matrix per engine. For example, the Delta library behind Python notebooks doesn't support features such as deletion vectors or column mapping, pipelines write Delta tables in overwrite mode only, and Delta Lake 4.x features such as collations or the variant type are limited to Spark."
---

Delta Parquet in Microsoft Fabric is the storage format behind every lakehouse and warehouse table: data sits in open Parquet files, and a Delta Lake transaction log records every change. That combination gives you fast columnar reads, ACID transactions and time travel, and it lets Spark, T-SQL and Power BI read the same copy of a table.

This guide covers how Delta differs from plain Parquet, which engines read and write it, how to create Delta tables, and when time travel and V-Order help.

## What is Delta Parquet in Microsoft Fabric?

Delta Parquet combines two open technologies. Microsoft describes Delta Lake as Parquet files plus a transaction log that enables ACID guarantees, and states that OneLake stores all data as Delta Parquet by default.

- **Parquet** is a columnar file format. A query that needs three columns reads only those columns, not every row in full. Per-column compression keeps files small.
- **Delta Lake** adds a transaction log in the `_delta_log` folder next to the Parquet files. Every commit creates a new table version. Readers see a consistent snapshot, and a failed write doesn't leave a half-updated table.

My rule of thumb: Parquet makes the data fast, Delta makes it trustworthy. You need both once more than one person or engine touches a table.

## What is the difference between Parquet and Delta?

Parquet is a file format; Delta is a table format built on Parquet files. A folder of plain Parquet files has no history, no transactions and no rules for concurrent writers. A Delta table has all three.

| Capability | Plain Parquet files | Delta Parquet table |
|---|---|---|
| Columnar storage and compression | Yes | Yes (same Parquet files) |
| ACID transactions | No | Yes, through the transaction log |
| Schema enforcement on write | No | Yes, writes that don't match are rejected |
| Time travel to older versions | No | Yes, while the old files still exist |
| Visible in the lakehouse SQL analytics endpoint | No | Yes, if stored in the Tables folder |
| Readable by Power BI Direct Lake | No | Yes |

## Why do lakehouse and warehouse both use Delta Parquet?

Because Fabric wants one copy of data for all engines. Microsoft's lakehouse vs. warehouse decision guide lists "Open Delta format in OneLake" as the storage for both items. The difference is the engine and the experience, not the file format.

- The **lakehouse** stores data as Delta Lake by default. Spark notebooks read and write tables, and every lakehouse gets a SQL analytics endpoint for T-SQL queries.
- The **warehouse** stores user tables as Parquet files and publishes Delta Lake logs for them. That's why a Spark notebook or a Direct Lake semantic model can read warehouse tables without an export.

Two limits matter in practice. The lakehouse SQL analytics endpoint is read-only: you can't insert, update or delete through it. Access to warehouse tables from other engines is read-only too. Microsoft requires all changes to go through the warehouse to keep ACID compliance. To choose between the two items, the [plain-language guide to Microsoft Fabric](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/) gives the bigger picture.

## Which Fabric engines read and write Delta tables?

Almost all of them, in different roles. Microsoft's Delta Lake interoperability page splits them like this:

| Role | Fabric engines |
|---|---|
| Write only | Warehouse, eventstreams, Power BI semantic models exported to OneLake |
| Read only | SQL analytics endpoint, Power BI Direct Lake semantic models |
| Read and write | Spark runtime, Dataflows Gen2, pipelines, KQL databases |

Feature support isn't identical. Python notebooks use delta-rs, DuckDB and Polars instead of Spark, and the versions Fabric pins don't support some table features, including deletion vectors, column mapping, liquid clustering writes and type widening. Pipelines write Delta tables in overwrite mode only. Delta Lake 4.x features such as collations or the variant type aren't supported outside the lakehouse with Spark notebooks and jobs. Microsoft also lists special characters you must not use in table names, including quotes, backticks, `#`, `%`, `+`, `:` and `?`.

If Spark writes a table and Python notebooks or other tools read it, check the compatibility matrix before you turn on newer table features.

## How do you turn files into Delta Parquet tables?

Load them into the Tables folder of a lakehouse. Microsoft says Delta format is applied automatically when you load data into tables.

- **Load to Tables:** the lakehouse explorer offers a visual way to load common file formats, such as CSV or Parquet, from the Files folder into Delta tables.
- **Spark notebooks:** in Fabric, the default Spark table format (`spark.sql.sources.default`) is `delta`, so a `saveAsTable` without a format writes a Delta table. In Azure Synapse Analytics the default is `parquet`.
- **Automatic discovery:** when you open a lakehouse, Fabric scans the Tables section and lists the Delta tables it finds, including tables that a shortcut points to.

Once a table sits in the Tables folder as Delta Parquet, the SQL analytics endpoint and Direct Lake can use it without another copy.

## How does time travel work with Delta Parquet?

Time travel queries a table as it looked at an earlier point. It's read-only and doesn't roll the table back.

- **Lakehouse (Spark):** use `VERSION AS OF` or `TIMESTAMP AS OF`, and run `DESCRIBE HISTORY` first to see the available versions. `RESTORE` makes an older version current again.
- **Warehouse (T-SQL):** add `OPTION (FOR TIMESTAMP AS OF '...')` to a `SELECT`. The default retention is 30 calendar days, configurable from 1 to 120 days, and timestamps are in UTC.

The catch in the lakehouse is VACUUM. It keeps unreferenced files for seven days by default. Once it removes the files an older version needs, that version can't be queried anymore, even though it still appears in the history. Set VACUUM retention to match your recovery needs, not the other way around. The details are in [Fabric lakehouse Delta tables: schema evolution, compaction and VACUUM](https://www.m365.fm/community/u/mirko-p/blog/fabric-lakehouse-delta-schema-evolution-compaction-vacuum/).

## What is V-Order and should you enable it?

V-Order is a Fabric write-time optimization that reorganizes the layout, encoding and compression of Parquet files to speed up reads. Microsoft states the files remain open-source Parquet compliant.

V-Order is disabled by default in newly created workspaces because writes take longer, often around 15% on average. The `ReadHeavy` and `readHeavyforSpark` resource profiles turn it on automatically. Enable it for gold tables that feed dashboards and [Direct Lake](https://www.m365.fm/entity/direct-lake/) models, and leave it off for staging tables that are written often and rarely read. For the Power BI side, see [Direct Lake vs Import vs DirectQuery](https://www.m365.fm/community/u/mirko-p/blog/direct-lake-vs-import-vs-directquery/).

## Common mistakes with Delta Parquet in Fabric

- **Dropping CSV or JSON into the Files folder and expecting tables.** The SQL analytics endpoint only shows Delta tables in the Tables folder.
- **Treating time travel as a backup.** It only reaches as far back as retention and VACUUM allow.
- **Writing warehouse tables from Spark.** That access is read-only. Load through the warehouse.
- **Copying tables between workspaces.** A [OneLake](https://www.m365.fm/entity/onelake/) shortcut to the Delta table usually does the job without a second copy.

## Sources

- https://learn.microsoft.com/en-us/fabric/fundamentals/delta-lake-overview
- https://learn.microsoft.com/en-us/fabric/fundamentals/delta-lake-interoperability
- https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-and-delta-tables
- https://learn.microsoft.com/en-us/fabric/data-engineering/delta-lake-schema-evolution
- https://learn.microsoft.com/en-us/fabric/fundamentals/decision-guide-lakehouse-warehouse
- https://learn.microsoft.com/en-us/fabric/data-warehouse/query-delta-lake-logs
- https://learn.microsoft.com/fabric/data-engineering/lakehouse-sql-analytics-endpoint
- https://learn.microsoft.com/fabric/data-warehouse/time-travel
- https://learn.microsoft.com/en-us/fabric/data-engineering/delta-lake-time-travel
- https://learn.microsoft.com/en-us/fabric/data-engineering/delta-optimization-and-v-order
