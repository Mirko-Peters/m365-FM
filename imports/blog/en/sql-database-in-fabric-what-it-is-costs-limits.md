---
title: "SQL Database in Fabric: What It Is, Costs and Limits"
summary: "SQL database in Fabric is a transactional database on the Azure SQL engine that mirrors itself to OneLake. What it is, how it uses capacity and its limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [sql-database-in-fabric, azure-sql-database, fabric-mirroring, sql-analytics-endpoint, onelake, fabric-capacity]
video: 3ynK2lUlJgI
video_title: "Microsoft Fabric SQL Database: The Ultimate Beginner's Guide"
video_date: 2026-12-03
keypoints:
  - "SQL database in Fabric is a transactional (OLTP) database based on Azure SQL Database and uses the same SQL Database Engine."
  - "Creating a SQL database in Fabric also creates a SQL analytics endpoint, a read-only way to query the mirrored data."
  - "Mirroring to OneLake starts automatically, covers all supported tables, stores Delta Parquet files and cannot be turned off."
  - "One Fabric capacity unit corresponds to 0.383 database vCores, so an F64 capacity equals about 24.5 SQL database vCores."
  - "After 15 minutes of inactivity the database releases all compute and the compute bill is zero; storage is still billed."
  - "A SQL database in Fabric is limited to 32 vCores and 4 TB, with 150 databases per workspace and three on a trial capacity."
  - "Always Encrypted, ledger tables, change data capture, SQL Agent, elastic pools and VNet service endpoints are not supported."
faq:
  - q: "Can I turn off mirroring for a SQL database in Fabric?"
    a: "No. Microsoft documents that mirroring is always on and can't be turned off, and all supported tables are mirrored with no option to skip tables. If you need full control over which tables reach OneLake, use Azure SQL Database with Fabric mirroring instead."
  - q: "How do I schedule jobs without SQL Server Agent?"
    a: "SQL database in Fabric has no SQL Agent. Microsoft suggests scheduled Data Factory pipelines or Apache Airflow jobs for recurring tasks such as maintenance scripts or data loads."
  - q: "How long are backups kept for a SQL database in Fabric?"
    a: "Backups are automatic, zone-redundant and kept for 7 days by default. Point-in-time restore is supported, but long-term retention and the BACKUP command are not, so plan your own export if you need copies for longer."
  - q: "How do I authenticate to a SQL database in Fabric?"
    a: "SQL database in Fabric relies on Microsoft Entra authentication. SQL logins are not supported, only users that represent Microsoft Entra principals. A user, service principal or group needs the Read item permission on the database to connect."
  - q: "Where do I see what a SQL database in Fabric costs?"
    a: "Install the Microsoft Fabric Capacity Metrics app and select the SQLDbNative item kind. The charges themselves appear in the Azure portal under your subscription in Microsoft Cost Management."
---

SQL database in Fabric is a transactional database inside Microsoft Fabric that runs on the same SQL Database Engine as Azure SQL Database. Your app reads and writes to it like any SQL database, while Fabric automatically mirrors every supported table into OneLake as Delta Parquet, so reports can query the data without an ETL pipeline. It has no separate price tag: it consumes your Fabric capacity, and it is capped at 32 vCores and 4 TB per database.

Microsoft calls it "the home in Fabric for OLTP workloads". It is a SaaS item: you create it in a workspace like a lakehouse or a report, give it a name and start writing T-SQL. There is no server to manage.

## What is a SQL database in Fabric?

A SQL database in Fabric is a developer-friendly OLTP database based on Azure SQL Database. **OLTP** (online transaction processing) means the small, frequent reads and writes an application makes, such as saving one order.

Creating the database produces more than one item in your workspace:

- the **SQL database** itself, where your app writes
- a **SQL analytics endpoint**, a read-only query surface over the mirrored copy
- the mirrored data in **OneLake**, Fabric's single storage layer, kept up to date "near real time"

You connect with the web-based query editor in the Fabric portal, SQL Server Management Studio or the MSSQL extension for Visual Studio Code. Authentication runs through Microsoft Entra ID only, and the database is integrated with Fabric CI/CD, including Git integration for source control. If Fabric itself is new to you, start with [what Microsoft Fabric is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/).

## How does SQL database in Fabric differ from Azure SQL Database?

The engine and T-SQL are the same. The platform around them differs. [Azure SQL Database](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-sql-database-beginners-guide/) gives you more configuration, while the Fabric version trades control for automatic mirroring and capacity billing.

| Feature | Azure SQL Database | SQL database in Fabric |
|---|---|---|
| Mirroring to OneLake | Yes, manually enabled | Yes, automatic for all eligible tables |
| Serverless pause and resume | Yes, in serverless tier | Yes, automatic |
| Point-in-time restore | Yes | Yes, 7-day retention, zone-redundant |
| Long-term backup retention | Yes | No |
| Always Encrypted, ledger | Yes | No |
| Change data capture | Yes, S3 tier and above | No |
| Elastic pools | Yes | No, use Fabric capacities and workspaces |
| SQL Agent | No, use elastic jobs | No, use Data Factory pipelines or Airflow |
| VNet service endpoints | Yes | No |
| Private Link | Yes | Tenant-level; workspace-level in preview |
| Server-level roles, SQL logins | Yes | No, Microsoft Entra principals only |

My rule of thumb: if the table above has a "No" on something your application or compliance team requires, stop here and use Azure SQL Database.

## How does automatic mirroring to OneLake work?

Mirroring starts when the database is created, with no user action and no settings. Microsoft states that all supported tables and their supported columns are mirrored as soon as they're created, with no option to skip tables, and that mirroring "can't be turned off."

The mirrored data is stored as Delta Parquet files in OneLake, in the same workspace as the database. Delta is an open table format, so any tool that reads Delta Lake tables can use the copy for data engineering, data science or reporting.

The SQL analytics endpoint points to those mirrored files, not the live database. Microsoft documents two consequences: the data is read-only, which protects the operational source from accidental writes or deletes, and analytics queries run without a performance penalty on the primary workload. Cross-database queries let you join the database's tables with a warehouse or lakehouse in one query using three-part names such as `ContosoWarehouse.dbo.ContosoSalesTable`.

Microsoft describes the replication as "near real time", not instant, and publishes no latency figure. Expect the copy to trail the live database by a short interval, which is fine for dashboards and a problem for anything that must read its own write.

## How much does SQL database in Fabric cost?

SQL database in Fabric is billed through your Fabric capacity, not as a separate SKU. It draws compute from your [Fabric capacity](https://www.m365.fm/entity/fabric-capacity/) and autoscales compute, with a minimum of 2 GB memory billed as compute while the database is online. Microsoft's conversion: 1 capacity unit corresponds to 0.383 database vCores, and 1 vCore to 2.611 capacity units. An F64 capacity therefore equals about 24.5 SQL database vCores.

Billing works in two parts:

- **Compute:** after 15 minutes of inactivity, all CPU and memory are released and the compute bill is zero. A database busy for two minutes is billed for 17 minutes of compute, because it stays online for 15 more.
- **Storage:** billed continuously for the full hour, even while compute is paused. Backup storage is free up to 100% of the provisioned database size; you pay only for the part above.

To stop one database from eating a shared capacity, set a maximum vCore limit (preview) under **Settings > Compute > Max vCore limit**. The options are 2, 4 or 32 vCores (default). A lower limit also lowers the storage ceiling: Microsoft lists 512 GB at 2 vCores and 756 GB at 4 vCores, against 4 TB at 32 vCores. If the database is already larger than the new ceiling, the lower vCore limit can't be enforced.

You see usage in the Capacity Metrics app under the **SQLDbNative** item kind. If several workloads share the capacity, read how to [prevent Fabric capacity throttling](https://www.m365.fm/community/u/mirko-p/blog/prevent-fabric-capacity-throttling-and-smoothing-overages/) before you put an app on it.

## What are the limits of SQL database in Fabric?

The hard limits are 32 vCores, 4 TB of storage, 1,024 GB of tempdb, 50 MB/s of log write throughput and 150 databases per workspace. A trial capacity allows only three databases.

| Limit | Value |
|---|---|
| Max vCores per database | 32 |
| Max storage per database | 4 TB (512 GB at a 2-vCore limit, 756 GB at a 4-vCore limit) |
| tempdb | 1,024 GB |
| Log write throughput | 50 MB/s |
| Databases per workspace | 150 (3 on a trial capacity) |
| Auto-pause after inactivity | 15 minutes |
| Backup retention | 7 days, no long-term retention |

Smaller rules that catch people in real projects:

- In-memory, ledger and Always Encrypted tables can't be created.
- Primary keys can't use **hierarchyid**, **sql_variant** or **timestamp**.
- Column names can't contain spaces or characters such as `,` `;` `(` `)`.
- A deleted database's name can't be reused in the workspace.
- The collation defaults to `SQL_Latin1_General_CP1_CI_AS` and can't be changed after deployment.
- A clustered columnstore index must be created with the table, or mirroring must be stopped.

SQL database in Fabric is available in most regions where Fabric is available.

## When should you use SQL database in Fabric?

Use it when your organization already runs on Fabric and you want operational data next to your analytics. Microsoft names four scenarios: intelligent apps and AI with vector data and RAG, reverse ETL that pushes curated data back into an app, an operational data store, and **translytical** apps, where transactional and analytical access hit the same data.

My recommendation: start with a small internal app, such as a request tracker, whose report today depends on a nightly copy job. If the report stays correct after the copy job is gone, the pattern works for you. If you don't use Fabric at all, or need VNet service endpoints, CDC or long-term backups, Azure SQL Database remains the simpler choice.

## Sources

- https://learn.microsoft.com/en-us/fabric/database/sql/overview
- https://learn.microsoft.com/en-us/fabric/database/sql/feature-comparison-sql-database-fabric
- https://learn.microsoft.com/en-us/fabric/database/sql/mirroring-overview
- https://learn.microsoft.com/en-us/fabric/database/sql/usage-reporting
- https://learn.microsoft.com/en-us/fabric/database/sql/control-compute-usage
- https://learn.microsoft.com/en-us/fabric/database/sql/limitations
