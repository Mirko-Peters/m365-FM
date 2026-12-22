---
title: "What Is a Fabric Lakehouse? Files, Tables and SQL Endpoint"
summary: "A Fabric lakehouse stores raw files and Delta tables in one OneLake item, so Spark, a read-only SQL analytics endpoint and Power BI all use one copy of data."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [fabric-lakehouse, onelake, delta-table, sql-analytics-endpoint, medallion-architecture, direct-lake]
video: Pems1SGHtXU
video_title: "Microsoft Fabric Lakehouse: Data Lake vs. Data Warehouse Explained"
video_date: 2026-12-09
keypoints:
  - "A Fabric lakehouse combines data lake storage with warehouse-style querying: structured and unstructured data in one place, managed with Delta Lake, queried with Spark and SQL."
  - "Every lakehouse has two top-level folders: Tables for managed Delta tables and Files for unstructured or non-Delta data."
  - "Only Delta tables in the Tables folder appear in the SQL analytics endpoint. CSV, Parquet or JSON files in the Files folder are not queryable there."
  - "The SQL analytics endpoint is read-only: it can't insert, update or delete data. Changes go through Spark, notebooks, pipelines or dataflows."
  - "Since September 5, 2025, Fabric no longer creates a default semantic model automatically when you create a lakehouse."
  - "Every Fabric tenant has a single OneLake instance, and all Fabric engines store data there in the open Delta Parquet format."
  - "My rule of thumb: land source data unchanged in Files, publish cleaned data as Delta tables, and let reports read only those tables."
faq:
  - q: "Can I query a CSV file in a Fabric lakehouse with SQL?"
    a: "Not through the SQL analytics endpoint. It only exposes Delta tables in the Tables folder. Load the CSV into a Delta table first, for example with Load to tables in the lakehouse, a notebook or a Dataflow Gen2. Spark notebooks can read the raw CSV directly."
  - q: "Does a Fabric lakehouse still create a semantic model automatically?"
    a: "No. Since September 5, 2025, default semantic models are no longer created when you create a lakehouse, and existing ones were decoupled by November 30, 2025. You create a semantic model yourself and choose the tables, which usually gives a cleaner model anyway."
  - q: "How many lakehouses should I create for a medallion architecture?"
    a: "Microsoft recommends one lakehouse per layer (bronze, silver, gold) and ideally each in its own workspace for better governance. A small project can start with one lakehouse and separate folders or schemas, then split once more teams or stricter access rules appear."
  - q: "Do I need Spark skills to use a Fabric lakehouse?"
    a: "Not to start. Dataflows Gen2 and pipelines load data without code, and analysts query tables with T-SQL through the SQL analytics endpoint. Spark becomes useful for large transformations, but a first project can be built without writing Spark code."
  - q: "Is a lakehouse the same as OneLake?"
    a: "No. OneLake is the single data lake for the whole tenant. A lakehouse is an item inside a workspace that stores its files and tables in OneLake and adds table discovery, a SQL analytics endpoint and Spark access on top."
---

A Fabric lakehouse is a Microsoft Fabric item that stores raw files and structured Delta tables in one place on OneLake. Microsoft describes it as combining the scalability of a data lake with the querying capabilities of a warehouse. Data engineers shape data with Spark, analysts query it with T-SQL, and Power BI reads the same tables without a separate copy.

Most beginner mistakes come from three details: the Files and Tables split, the read-only SQL analytics endpoint and the end of automatic semantic models.

## What is a Fabric lakehouse made of?

A Fabric lakehouse is made of two storage areas, Files and Tables, plus a SQL analytics endpoint that Fabric creates automatically. All data sits in OneLake.

- **Files** holds unstructured or non-Delta data: CSV exports, JSON logs, images, Excel files exactly as they arrived.
- **Tables** holds managed Delta tables. When a Delta table lands there, Fabric validates it, reads column names and data types, and registers it in the metastore, so you can query it right away without writing `CREATE TABLE`.
- **SQL analytics endpoint** is a read-only T-SQL view over the Delta tables.

A Delta table is a table stored as Parquet files plus a transaction log. Microsoft lists ACID transactions, schema enforcement and time travel as the benefits. For the format itself, see [Delta Parquet in Microsoft Fabric](https://www.m365.fm/community/u/mirko-p/blog/delta-parquet-in-microsoft-fabric-explained/).

## Fabric lakehouse vs OneLake: what is the difference?

A lakehouse is an item in a workspace, while its data lives in OneLake. Every Fabric tenant has exactly one OneLake instance.

Workspaces carry ownership and access rules. Microsoft states that the Fabric engines (T-SQL, Apache Spark, Analysis Services and others) all store data in OneLake in the open Delta Parquet format, so SQL queries and Spark jobs work on one copy of the data. More on this in [What Is OneLake? The One Copy Principle](https://www.m365.fm/community/u/mirko-p/blog/what-is-onelake-one-copy-principle/).

[OneLake shortcuts](https://www.m365.fm/entity/onelake-shortcuts/) extend this: a shortcut is a reference to data in another workspace or an external location, so you can use a governed table without a daily copy job.

## Files vs Tables in a Fabric lakehouse: what goes where?

Put data in Files when you need to keep it as delivered, and in Tables when people or reports should query it.

| Question | Files folder | Tables folder |
|---|---|---|
| Typical content | CSV, JSON, Excel, images, logs | Cleaned Delta tables |
| Format | Any | Delta only (auto-registered) |
| Visible in SQL analytics endpoint | No | Yes |
| Readable by Spark notebooks | Yes | Yes |
| Usable in Power BI semantic models | Not directly | Yes |
| Typical medallion layer | Bronze | Silver and gold |

The most common surprise: a team uploads CSV files, opens the SQL analytics endpoint and finds nothing. Only Delta tables in the Tables folder appear there. Tables that reference data in the Files folder are not exposed.

## What can the lakehouse SQL analytics endpoint do?

The SQL analytics endpoint runs T-SQL queries over Delta tables, but you can't insert, update or delete data through it.

What it can do, per Microsoft Learn:

- Query Delta tables with T-SQL, including tables reached through shortcuts in the Tables section
- Persist views, functions and stored procedures
- Apply row-level and object-level security with SQL granular permissions
- Detect new or changed Delta tables automatically, without an import step

To change data, you go back to the engineering path: a notebook, Spark job definition, pipeline or Dataflow Gen2. That separation is useful: a row patched by hand would be overwritten by the next scheduled load. Fix the source or the transformation rule instead.

One limit worth knowing: a workspace supports up to 150 warehouse and SQL analytics endpoint items combined. The [data warehouse vs data lake vs lakehouse comparison](https://www.m365.fm/community/u/mirko-p/blog/data-warehouse-vs-data-lake-vs-lakehouse/) covers when a warehouse fits better.

## How does data get into a Fabric lakehouse?

Data gets into a Fabric lakehouse through low-code tools, code-first tools or shortcuts. The main options:

- **Lakehouse explorer:** browse and load data in the browser; **Load to tables** turns CSV or Parquet files into Delta tables
- **Dataflows Gen2:** low-code ingestion and transformation
- **Pipelines:** copy activity and scheduling for repeatable loads
- **Notebooks:** Spark code in Python, Scala, SQL or R
- **Spark job definitions:** compiled Spark applications in Java, Scala or Python for production ETL
- **Shortcuts:** live access to data without copying it

My recommendation: use direct uploads only while you learn. Any repeating load belongs in a pipeline or dataflow, so every number stays traceable.

## How does the medallion architecture work in a Fabric lakehouse?

The [medallion architecture](https://www.m365.fm/entity/medallion-architecture/) splits lakehouse data into three quality layers. Microsoft defines them as bronze (store everything exactly as it arrives), silver (fix errors, standardize formats, remove duplicates) and gold (organize for reports and dashboards).

Microsoft's guidance adds three practical points:

1. Keep bronze in its original format where possible, and use Delta tables for silver and gold.
2. Use one lakehouse per layer, ideally each in its own workspace for governance at layer level.
3. The gold layer can also be a warehouse instead of a lakehouse.

My rule of thumb: traceability matters more than layer names. If a gold number looks wrong, you should be able to walk back to the exact bronze file.

## How does Power BI use Fabric lakehouse tables?

Power BI reads lakehouse Delta tables through a semantic model, usually in Direct Lake mode. Direct Lake loads data from Delta tables in OneLake into memory, and a refresh copies only metadata instead of the full data.

Two points that older tutorials and some videos get wrong:

- **No automatic semantic model anymore.** Since September 5, 2025, Fabric no longer creates a default semantic model when you create a lakehouse. You build one yourself, choose the tables, set relationships and define measures.
- **Fallback depends on the Direct Lake variant.** Direct Lake on SQL can fall back to DirectQuery, for example when a table is a SQL view. Direct Lake on OneLake doesn't fall back through the SQL analytics endpoint.

For the mode choice, see [Direct Lake vs Import vs DirectQuery](https://www.m365.fm/community/u/mirko-p/blog/direct-lake-vs-import-vs-directquery/).

## When should you use a Fabric lakehouse?

Use a Fabric lakehouse when you need to store raw files and query tables in one item, and when most changes run through Spark, pipelines or dataflows. Choose a Fabric warehouse when your team needs full T-SQL writes and multi-table transactions.

For most teams new to Fabric, the lakehouse is the right place to start. It shows the whole route in one item: files land, become tables, get queried with SQL and feed a report. A lakehouse does not clean data on its own or decide what "revenue" means. Teams still need table owners and agreed rules, but they no longer need a chain of private copies to get there.

## Sources

- [What is a lakehouse in Microsoft Fabric?](https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-overview)
- [What is the SQL analytics endpoint for a lakehouse?](https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-sql-analytics-endpoint)
- [Implement medallion lakehouse architecture in Fabric](https://learn.microsoft.com/en-us/fabric/onelake/onelake-medallion-lakehouse-architecture)
- [OneLake overview](https://learn.microsoft.com/en-us/fabric/onelake/onelake-overview)
- [Direct Lake overview](https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview)
- [Load to tables in a lakehouse](https://learn.microsoft.com/en-us/fabric/data-engineering/load-to-tables)
