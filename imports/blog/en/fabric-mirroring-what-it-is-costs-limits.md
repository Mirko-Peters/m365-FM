---
title: "Fabric Mirroring: What It Is, How It Works, Costs and Limits"
summary: "Fabric mirroring keeps a read-only, near real-time copy of your database in OneLake without pipelines. How it syncs, what it costs and the limits to check."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [fabric-mirroring, onelake, sql-analytics-endpoint, direct-lake, fabric-capacity, cosmos-db]
video: VXDH72fCxNI
video_title: "Microsoft Fabric Mirroring: Sync Your Database in 15 Seconds"
video_date: 2026-12-01
keypoints:
  - "Fabric mirroring is a fully managed service that replicates an operational database into OneLake as Delta tables, without ETL pipelines."
  - "Microsoft says changes can be published as fast as every 15 seconds, but it gives no latency SLA. Treat 15 seconds as the best case."
  - "Replication compute is free and mirroring storage is free up to 1 TB per capacity unit, so an F64 includes 64 TB. Queries are billed at normal rates."
  - "A paused or deleted Fabric capacity stops replication, and storage is then charged. Pausing to save money leaves you with a stale copy."
  - "The mirrored copy is read-only. It is not a backup, not a migration tool and cannot write back to the source."
  - "Source rules decide feasibility: Azure SQL DTU databases under 100 DTUs, Cosmos DB accounts outside API for NoSQL and SQL Server 2025 on Linux are excluded."
faq:
  - q: "Does Fabric mirroring slow down my source database?"
    a: "Mirroring is designed to keep load low, and Microsoft says it backs off during quiet periods. The initial snapshot can still raise CPU and IOPS on SQL Server, and long-running transactions can make the transaction log grow. For Azure Cosmos DB, Microsoft states replication doesn't consume the request units of your transactional workload."
  - q: "Can I mirror only some tables?"
    a: "Yes. When you set up a mirrored Azure SQL Database or SQL Server, you can keep Mirror all data or select individual tables. Both sources have a cap of 1,000 mirrored tables. With Mirror all data, the first 1,000 tables in alphabetical order by schema and table name are used."
  - q: "What happens if I stop mirroring and start it again?"
    a: "Stopping mirroring disables replication completely. When you start it again, all tables are reseeded from a fresh snapshot. On large databases that means another full initial load, so plan restarts outside peak hours."
  - q: "Does row-level security from my source database carry over?"
    a: "No. For Azure SQL Database, Microsoft states that row-level security, object-level permissions and dynamic data masking are not propagated to OneLake. You define security again on the mirrored database, which supports row-level and object-level security, or you share the item with specific users."
  - q: "Is my database behind a firewall a problem?"
    a: "It needs extra setup. Microsoft documents an on-premises data gateway or a virtual network data gateway for sources that aren't publicly reachable. The gateway becomes one more component you have to size, patch and monitor."
---

Fabric mirroring is a fully managed Microsoft Fabric feature that keeps a read-only, near real-time copy of an existing database in OneLake, without pipelines or nightly jobs. You point Fabric at a supported source, it takes a snapshot, then it applies only the changes. You use it to report on live operational data without querying the production system.

| Question | Short answer |
|---|---|
| What does it copy? | Whole databases or selected tables, stored in OneLake as Delta tables (metadata mirroring copies only metadata) |
| How fresh is the copy? | Changes can be published as fast as every 15 seconds, with no latency SLA |
| What does it cost? | Replication compute is free. Storage is free up to 1 TB per capacity unit, but charged while the capacity is paused. Queries use your capacity |
| Can I write to it? | No. The copy is read-only and never writes back to the source |
| What stops it? | A paused or deleted capacity or stopping mirroring. A restart reseeds all tables. Unsupported sources, such as small DTU tiers, can't be mirrored at all |

## What is Fabric mirroring?

Fabric mirroring is a low-cost, low-latency replication service that copies data from operational sources into OneLake in Delta Lake format. Microsoft describes it as fully managed: you don't build ETL, allocate extra compute or manage data movement.

Creating a mirror leaves two things in your workspace. The **mirrored database** item shows replication status and lets you start, stop and monitor it. The **SQL analytics endpoint** is a read-only T-SQL surface over the copied tables, which most people end up querying. You can explore tables, create views and connect tools such as SQL Server Management Studio.

Microsoft distinguishes three types:

- **Database mirroring** replicates whole databases or selected tables into OneLake.
- **Metadata mirroring** syncs only catalog names, schemas and tables and uses [OneLake shortcuts](https://www.m365.fm/entity/onelake-shortcuts/) to read data in place. Azure Databricks works this way.
- **Open mirroring** lets developers write change data into a mirrored database through a landing zone and public APIs, using the open Delta Lake format.

## How does Fabric mirroring keep data in sync?

After an initial snapshot, Fabric replicates only changes, and Microsoft says they can be published as fast as every 15 seconds. How changes are captured depends on the source:

- **SQL Server 2016 to 2022** uses Change Data Capture (CDC).
- **SQL Server 2025** uses the Fabric mirroring change feed.
- **Azure Cosmos DB** reads the initial data once from continuous backup, then reads inserts, updates and deletes from the live container. It doesn't use the change feed or analytical store.

Microsoft publishes no latency SLA. Real latency depends on source and destination regions, change volume, network bandwidth and, for on-premises sources, the compute behind the data gateway. During low activity, backoff logic reduces checks against the source.

My rule of thumb: design dashboards for "within a minute or two" and treat 15 seconds as a bonus.

## Which sources can you mirror into Fabric?

The list keeps growing, and status differs per source, so confirm on Microsoft Learn before you commit.

| Source | Mirroring type |
|---|---|
| Azure SQL Database, Azure SQL Managed Instance | Database |
| SQL Server 2016 to 2025 | Database |
| Azure Database for PostgreSQL | Database |
| Azure Database for MySQL (preview) | Database |
| Azure Cosmos DB | Database |
| Snowflake | Database, metadata |
| Google BigQuery | Database |
| Oracle, SAP | Database |
| SharePoint list (preview) | Database, metadata |
| Azure Databricks | Metadata |
| Your own app (open mirroring) | Open |

In the Microsoft Learn overview, Azure Database for MySQL and SharePoint list are marked as preview, and Microsoft notes that Google BigQuery mirroring is generally available.

SharePoint list mirroring is the quiet win for Microsoft 365 teams: a request or project list that people currently export to Excel can become a queryable table.

## How much does Fabric mirroring cost?

The copy is cheap. Querying is not free. Microsoft's cost model has three parts:

- **Storage:** free up to 1 TB per [capacity unit](https://www.m365.fm/entity/fabric-capacity/) you buy. An F64 capacity includes 64 TB of free mirroring storage. Beyond that, OneLake storage is billed.
- **Replication compute:** the background compute that keeps the copy current is free and doesn't consume capacity units.
- **Queries:** SQL queries, Power BI reports and Spark jobs against the copy are charged at normal Fabric rates against your capacity.

The catch: mirroring needs a **running** capacity. If you pause or delete it, no data replicates, and storage is charged while the capacity is paused. Pausing overnight saves compute money but hands you a stale copy in the morning. If reports become heavy, watch for [capacity throttling](https://www.m365.fm/community/u/mirko-p/blog/prevent-fabric-capacity-throttling-and-smoothing-overages/).

Retention also affects storage. Mirroring automatically removes old Delta files. The default is one day for mirrored databases created after mid-June 2025 and seven days for older ones. You change it under **Settings** > **Delta table management**.

## What are the limitations of Fabric mirroring?

The copy is read-only, and each source has rules that can exclude it entirely. Check these before you plan anything:

- **Azure SQL Database:** DTU databases in the Free, Basic or Standard tiers with fewer than 100 DTUs aren't supported. All vCore tiers are. Mirroring is capped at 1,000 tables. Tables with json or vector columns can't be mirrored, and xml and computed columns aren't copied.
- **SQL Server 2025:** on-premises only, not on Linux, not on Azure VMs, and it requires Azure Arc. SQL Server 2016 to 2022 also runs on Linux and Azure VMs.
- **Azure Cosmos DB:** API for NoSQL only, continuous backup (7-day or 30-day) required, no multi-region write accounts and no sovereign clouds such as Azure Government. A property whose type changes to something that doesn't fit becomes null.
- **Networking:** sources behind a firewall need an on-premises or virtual network data gateway. For SQL Server, see the [on-premises gateway setup](https://www.m365.fm/community/u/mirko-p/blog/connect-on-premises-sql-server-to-fabric-lakehouse-gateway/).
- **Security:** source row-level security and masking aren't carried over to OneLake.

My recommendation: mirroring is not a backup, not a migration path and not two-way sync. Keep your backup and disaster recovery plan as it is, and use mirroring only for analytics.

## How does mirroring fit with Power BI and Microsoft 365?

Power BI is where mirroring pays off. In [Direct Lake](https://www.m365.fm/entity/direct-lake/) mode, a semantic model reads the mirrored Delta tables in OneLake directly, without an import or scheduled refresh. Cross-database queries with three-part names can join a mirrored database with a warehouse or lakehouse in one T-SQL statement, so live orders and historical marketing data meet without exports.

The mental model: Azure or your server room holds the live system, Fabric keeps the read-only copy, and Power BI, Teams and Copilot are where people look at it. If Fabric itself is still new to you, start with [what Microsoft Fabric is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/).

## Sources

- https://learn.microsoft.com/en-us/fabric/mirroring/overview
- https://learn.microsoft.com/en-us/fabric/mirroring/sql-server
- https://learn.microsoft.com/en-us/fabric/mirroring/sql-server-limitations
- https://learn.microsoft.com/en-us/fabric/mirroring/azure-sql-database
- https://learn.microsoft.com/en-us/fabric/mirroring/azure-sql-database-limitations
- https://learn.microsoft.com/en-us/fabric/mirroring/azure-cosmos-db
- https://learn.microsoft.com/en-us/fabric/mirroring/azure-cosmos-db-limitations
- https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview
