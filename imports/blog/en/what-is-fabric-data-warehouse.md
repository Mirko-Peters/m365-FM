---
title: "What Is Fabric Data Warehouse? T-SQL on OneLake, Explained"
summary: "Fabric Data Warehouse is a T-SQL relational warehouse that stores tables as Delta Parquet in OneLake. What it does and when to pick it over a lakehouse."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [fabric-warehouse, onelake, fabric-lakehouse, sql-database-in-fabric, transact-sql, delta-table]
video: akoHJ_DBDNE
video_title: "Microsoft Fabric Warehouse Explained: More Than Just a SQL Database"
video_date: 2026-12-08
keypoints:
  - "Microsoft defines Fabric Data Warehouse as an enterprise scale relational warehouse on a data lake foundation."
  - "Warehouse tables are Delta tables: Parquet data files with a file-based transaction log, stored in OneLake."
  - "The warehouse supports full multi-table ACID transactions, views, functions, stored procedures and full DML such as INSERT, UPDATE and DELETE."
  - "The SQL analytics endpoint of a lakehouse uses the same SQL engine but is read-only for data."
  - "Time travel with OPTION (FOR TIMESTAMP AS OF ...) reads a table as it was in the past. Default retention is 30 days, configurable from 1 to 120 days."
  - "CREATE TABLE AS CLONE OF makes a zero-copy clone that copies only metadata and references the same Parquet files."
  - "Microsoft recommends SQL database in Fabric for OLTP workloads and Fabric Data Warehouse for SQL-based BI and OLAP."
faq:
  - q: "Is Fabric Data Warehouse the same as Azure Synapse dedicated SQL pools?"
    a: "No. Fabric Data Warehouse is a separate item in Microsoft Fabric that stores its tables as Delta Parquet in OneLake. Microsoft describes autonomous workload management with no knobs to turn, and the engine scales compute up and down with query volume and complexity."
  - q: "Can Spark or Power BI read warehouse tables directly?"
    a: "Yes. Warehouse data is stored in OneLake in the open Delta format, and Microsoft states that all Fabric engines can access this shared data without redundancy. Writes, however, are handled by the warehouse itself, mostly through T-SQL."
  - q: "How long can I time travel in a Fabric warehouse?"
    a: "The default retention is 30 calendar days, and you can configure it from 1 to 120 days. Time zone is always UTC. Schema changes are only queryable from the moment they were made, and dropping and recreating a table removes its history."
  - q: "Can I query a lakehouse and a warehouse in one SQL statement?"
    a: "Yes, as long as both are in the same workspace. You add the lakehouse's SQL analytics endpoint to the query editor and reference its tables with three-part naming, for example LakehouseName.dbo.TableName."
  - q: "Do table clones cost extra storage?"
    a: "Microsoft describes clones as near-instantaneous with minimal storage costs, because only metadata is copied. Clones are independent after creation, so new changes on either side are stored separately. Clones across warehouses or workspaces are not supported."
---

Fabric Data Warehouse is a relational data warehouse in Microsoft Fabric that you build and query with T-SQL, but it stores every table as an open Delta Parquet table in OneLake. You get schemas, tables, views, stored procedures and multi-table transactions like in SQL Server, while Spark, Power BI and other Fabric engines read the same single copy of the data.

## What is Fabric Data Warehouse?

Microsoft defines Fabric Data Warehouse as "an enterprise scale relational warehouse on a data lake foundation." It is primarily developed with T-SQL and shares a large surface area with the SQL Database Engine.

The key difference from a classic warehouse is storage. Fabric warehouse data "is stored in Delta tables, which are Parquet data files with a file-based transaction log." Those files live in [OneLake](https://www.m365.fm/entity/onelake/), the single data lake under every Fabric item. If you want the background on why that matters, read [what OneLake is and the one-copy principle](https://www.m365.fm/community/u/mirko-p/blog/what-is-onelake-one-copy-principle/).

"Fabric Data Warehouse" covers two items in Microsoft's docs:

- **Warehouse:** the item you create yourself, with full DDL and DML.
- **SQL analytics endpoint:** created automatically for every lakehouse and SQL database in Fabric. It can define and query objects, but it can't change data.

When people search for a Fabric warehouse, they usually mean the Warehouse item.

## How does Fabric Data Warehouse work under the hood?

The warehouse uses a distributed query engine that reads Delta Parquet files directly from OneLake and caches them in memory and on SSD. Storage and compute are separated, and compute scales automatically with query volume, data size and complexity.

Two details are worth knowing:

- **Separate compute pools.** The engine runs `SELECT` queries and ingestion tasks in two pools. Microsoft's own example: your nightly ETL jobs won't delay morning dashboards.
- **No tuning knobs.** Microsoft describes autonomous workload management with "no knobs to turn," and says consistent performance doesn't require manual T-SQL query tuning.

My rule of thumb: treat the warehouse as a SQL front door to OneLake, not as a database that owns its data. The data stays readable for every other Fabric engine.

## What can you do in a Fabric warehouse that a lakehouse can't?

You can write data with T-SQL and wrap several tables in one transaction. The lakehouse's SQL analytics endpoint uses the same SQL engine but is read-only for data.

| Capability | Warehouse | Lakehouse SQL analytics endpoint |
|---|---|---|
| Query with T-SQL | Yes | Yes |
| `INSERT`, `UPDATE`, `DELETE` | Yes | No (read-only) |
| Multi-table ACID transactions | Yes | No |
| Stored procedures, views, functions | Yes | Yes (logic only, no data changes) |
| Main way to load data | T-SQL (`COPY INTO`, `INSERT`, `CREATE TABLE AS SELECT`), pipelines, dataflows | Into the lakehouse via Spark, pipelines, dataflows, shortcuts |
| Time travel | Yes | Yes, with conditions |
| Zero-copy table clone | Yes | No |

To load a warehouse, Microsoft lists `COPY INTO`, pipelines, dataflows and cross-database options such as `CREATE TABLE AS SELECT`, `INSERT...SELECT` and `SELECT INTO`.

## Fabric warehouse vs lakehouse vs SQL database: which should you use?

Use a warehouse when your team writes T-SQL, your data is structured and you need multi-table transactions for analytics. Use a lakehouse for Spark and mixed or unknown data, and SQL database in Fabric for operational OLTP apps.

Microsoft's lakehouse vs warehouse decision guide asks three questions: Do you need multi-table transactions? Do you develop in Spark or T-SQL? Is the data structured only? Two "warehouse" answers usually settle it. For the wider data store guide, Microsoft maps the four stores like this:

| Store | Ideal use case (Microsoft) | Primary language |
|---|---|---|
| Fabric Data Warehouse | Enterprise data warehouse, SQL-based BI, OLAP, full SQL transaction support | T-SQL, no code |
| Lakehouse | Big data, machine learning, unstructured or semi-structured data | Spark |
| SQL database in Fabric | Operational transactional, OLTP or normalized database | T-SQL |
| Eventhouse | Streaming event data and granular activity data | KQL, T-SQL |

The confusing pair is warehouse vs [SQL database in Fabric](https://www.m365.fm/community/u/mirko-p/blog/sql-database-in-fabric-what-it-is-costs-limits/), because both speak T-SQL. The difference is the workload: SQL database in Fabric serves an operational application with many small reads and writes, and Microsoft's guide picks it when strongly enforced foreign keys are required. The warehouse serves reports that scan and aggregate large tables.

My recommendation: land raw data in a lakehouse, then build the cleaned, modeled gold layer in a warehouse when your BI team works in SQL. For the general architecture view, see [data warehouse vs data lake vs lakehouse](https://www.m365.fm/community/u/mirko-p/blog/data-warehouse-vs-data-lake-vs-lakehouse/).

## How does time travel work in Fabric Data Warehouse?

Time travel lets a `SELECT` query read a table as it existed at a past moment. You add `OPTION (FOR TIMESTAMP AS OF '...')` with a UTC timestamp.

```sql
SELECT *
FROM dbo.Sales
OPTION (FOR TIMESTAMP AS OF '2026-12-01T14:00:00');
```

The default retention is 30 calendar days and can be set from 1 to 120 days. Results are read-only, the hint only works in queries that start with `SELECT`, and view definitions can't contain it. Schema changes are only visible from the point they were made, and dropping and recreating a table removes its history.

## What is a zero-copy table clone?

A zero-copy clone is a new table that copies only the metadata and keeps referencing the same Parquet files in OneLake. You create it with `CREATE TABLE ... AS CLONE OF`, either from the current state or from a point in time within the retention period.

After creation, the clone is independent: changes on the source don't reach the clone, and vice versa. Clones across warehouses, across workspaces and on the lakehouse SQL analytics endpoint are not supported.

In practice: clone the table before every risky `UPDATE` or `DELETE` on a production table. Microsoft calls clones near-instantaneous, and the clone gives you a rollback copy without a restore.

## Can you query a warehouse and a lakehouse together?

Yes. Within the current workspace, you can join warehouse tables with lakehouse tables through three-part naming (`database.schema.table`), without copying data. You can connect with the Fabric query editor, SQL Server Management Studio or VS Code with the MSSQL extension through the T-SQL connection string.

For reporting, Direct Lake is the storage mode for new Power BI semantic models created on a warehouse. Power BI reads the Parquet files directly into memory, without importing a copy or querying the warehouse, and falls back to DirectQuery when it hits limits. The [Direct Lake vs Import vs DirectQuery comparison](https://www.m365.fm/community/u/mirko-p/blog/direct-lake-vs-import-vs-directquery/) explains the trade-offs, and the [Fabric Warehouse entity page](https://www.m365.fm/entity/fabric-warehouse/) collects related articles.

## Sources

- https://learn.microsoft.com/en-us/fabric/data-warehouse/data-warehousing
- https://learn.microsoft.com/fabric/data-warehouse/architecture
- https://learn.microsoft.com/en-us/fabric/fundamentals/decision-guide-lakehouse-warehouse
- https://learn.microsoft.com/en-us/fabric/fundamentals/decision-guide-data-store
- https://learn.microsoft.com/fabric/data-warehouse/time-travel
- https://learn.microsoft.com/fabric/data-warehouse/clone-table
- https://learn.microsoft.com/en-us/fabric/data-warehouse/query-warehouse
- https://learn.microsoft.com/en-us/fabric/data-warehouse/semantic-models
