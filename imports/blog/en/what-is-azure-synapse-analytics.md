---
title: "What Is Azure Synapse Analytics? SQL Pools, Spark, Pipelines"
summary: "What is Azure Synapse Analytics? One Azure workspace with dedicated and serverless SQL pools, Apache Spark pools, pipelines and Synapse Studio for analytics."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-synapse-analytics, apache-spark, azure-data-factory, azure-data-lake-storage, fabric-warehouse, power-bi]
video: vbTj0G1wenM
video_title: "Azure Synapse Analytics Explained: Data Warehouse & Big Data"
video_date: 2026-11-22
keypoints:
  - "Azure Synapse Analytics is an enterprise analytics service that brings data warehousing and big data analytics together in one workspace."
  - "A dedicated SQL pool reserves processing power for data stored in SQL tables. Its size is set in Data Warehousing Units (DWU)."
  - "Serverless SQL pool is a query service over files in the data lake with no infrastructure to manage. You're charged only for data processed by your queries."
  - "Apache Spark pools handle data preparation, data engineering, ETL and machine learning in C#, Scala, PySpark and Spark SQL."
  - "Synapse pipelines use the same data integration engine as Azure Data Factory and can ingest data from 90+ sources."
  - "A paused dedicated SQL pool stops compute charges, but storage is still billed until you delete the pool."
faq:
  - q: "Is Azure Synapse Analytics the same as Azure SQL Data Warehouse?"
    a: "Not exactly. According to Microsoft Learn, Azure SQL Data Warehouse (SQL DW) became the enterprise warehousing part of Synapse, now called dedicated SQL pool. Existing SQL DW instances were renamed dedicated SQL pool (formerly SQL DW) in November 2020 and weren't automatically upgraded to Synapse workspaces. Synapse added serverless SQL, Spark, pipelines and Synapse Studio around it. Not every dedicated SQL pool feature in a Synapse workspace applies to a dedicated SQL pool (formerly SQL DW), and the other way round."
  - q: "Can serverless SQL pool store data in tables?"
    a: "No. Serverless SQL pool has no local storage and keeps only metadata objects in its databases. Tables, triggers, materialized views and DML statements aren't supported. You query files in the lake through views and external objects, and write results back as files if needed."
  - q: "Do Spark tables show up in serverless SQL pool?"
    a: "Yes, for Parquet and CSV tables. Databases and their external and managed tables created in Spark become visible to the workspace serverless SQL pool as external tables in the dbo schema. Spark views stay inside the Spark pools because only a Spark engine can process them."
  - q: "How do I stop a serverless SQL query from running up costs?"
    a: "Set a data processed budget in Synapse Studio or with sp_set_data_processed_limit. Budgets are in TB per day, week or month. A running query isn't stopped when the limit is crossed, but new queries are rejected until the period resets."
  - q: "Should a new warehouse project start in Synapse or Fabric?"
    a: "Microsoft Learn says that if you're new to data warehousing, start with Fabric Data Warehouse. Existing dedicated SQL pool workloads can move there with the Fabric Migration Assistant for Data Warehouse. Learn doesn't announce a retirement for Synapse, so running workloads don't have to move on a deadline."
---

Azure Synapse Analytics is Microsoft's enterprise analytics service that combines a SQL data warehouse and big data processing in one Azure workspace. It bundles dedicated and serverless SQL pools, Apache Spark pools, data pipelines and Data Explorer, and you manage all of it in Synapse Studio. Microsoft describes it as a service that "accelerates time to insight across data warehouses and big data systems".

In practice, Synapse is used to load data into a data lake, clean and transform it, and serve it to reports such as Power BI. Underneath, it's a few engines with clear jobs that share one workspace and work on the same data lake. Once you know which engine does what, choosing where a workload goes gets much easier.

## What are the main parts of Azure Synapse Analytics?

Azure Synapse Analytics has five parts: two SQL resource models (dedicated and serverless), Apache Spark pools, pipelines and Data Explorer, all reached through Synapse Studio.

| Component | What it does | Key fact from Learn | Best for |
|---|---|---|---|
| Dedicated SQL pool | Reserves processing power for data in SQL tables with columnar storage | Sized in DWU; compute and storage billed separately | Steady dashboard and reporting load on a curated warehouse |
| Serverless SQL pool | Queries files in the lake (Parquet, Delta Lake, delimited text), Azure Cosmos DB or Dataverse | Charged only for data processed by queries | Ad hoc exploration, logical data warehouse over files |
| Apache Spark pool | Data preparation, data engineering, ETL and machine learning | Autoscale; shuts down 5 minutes after the last job by default | Cleaning messy data, notebooks, ML |
| Pipelines | Data integration and ETL/ELT, same engine as Azure Data Factory | Ingests from 90+ data sources | Scheduled copy and orchestration into the lake |
| Data Explorer (preview) | Interactive queries over system-generated logs and time series | Marked as preview on Learn | Log and telemetry analytics |

Synapse Studio is the single interface for building, maintaining and securing these parts. It isn't a separate engine.

## What is a dedicated SQL pool in Azure Synapse?

A dedicated SQL pool is a provisioned data warehouse that reserves compute for SQL tables. It's the enterprise data warehousing part of Synapse. Standalone pools that existed before Synapse workspaces are called "dedicated SQL pool (formerly SQL DW)" on Learn.

Its size is set in Data Warehousing Units (DWU). Data sits in relational tables with columnar storage, and you can load large volumes with PolyBase T-SQL queries. A distributed query engine then runs your analytics. Learn recommends it "for predictable performance and cost".

The billing model matters more than any setting. You pay for DWUs and stored data separately. Pausing the pool stops compute charges, but storage keeps billing. Only deleting the pool stops both.

My rule of thumb: if a dedicated pool sits idle at night or on weekends, schedule a pause. An idle pool doesn't cost less than a busy one.

## What is serverless SQL pool and when do you use it?

Serverless SQL pool is a query service over the data in your data lake. Every Synapse workspace comes with a serverless endpoint, so you can query files with T-SQL as soon as the workspace exists, without setting up infrastructure.

You're charged only for the data your queries process. Each query counts at least 10 MB, and data processed is rounded up to the nearest MB. To cap spend, you can set budgets in TB per day, week and month in Synapse Studio or with `sp_set_data_processed_limit`. When a budget is used up, new queries are rejected. A query that is already running finishes.

There's one limit to understand early: serverless SQL pool has no local storage. It can't hold tables, triggers or materialized views, and it doesn't support DML. It's a lens on files, not a database you load.

### Dedicated vs serverless SQL pool at a glance

| | Dedicated SQL pool | Serverless SQL pool |
|---|---|---|
| Setup | Provisioned, sized in DWU | Built into every workspace, no infrastructure |
| Where data lives | Relational tables with columnar storage | Files in the data lake, no local storage |
| Billing | DWUs and storage billed separately | Data processed by queries, at least 10 MB per query |
| Cost control | Pause to stop compute charges | Data processed budgets per day, week or month |
| Typical use | Predictable reporting on curated tables | Ad hoc exploration over lake files |

## What do Apache Spark pools do in Azure Synapse?

Spark pools are the big data and engineering engine. Learn lists data preparation, data engineering, ETL and machine learning as their job, with code in C#, Scala, PySpark and Spark SQL in notebooks.

Practical behavior worth knowing:

- Pools can autoscale by adding or removing nodes.
- By default, an instance shuts down 5 minutes after the last job, unless a notebook connection keeps it alive.
- Data lives in Azure Storage or Data Lake Storage, so shutting down a pool loses no data.

Spark and serverless SQL share metadata. Databases and Parquet or CSV tables you create in Spark appear in serverless SQL pool as external tables, so a report author can query the clean result in T-SQL without copying it.

## How do Synapse pipelines move data?

Synapse pipelines contain the same data integration engine and experiences as [Azure Data Factory](https://www.m365.fm/entity/azure-data-factory/). You build ETL and ELT pipelines inside the Synapse workspace and ingest from 90+ data sources.

A typical flow: a pipeline copies daily exports into [Azure Data Lake Storage](https://www.m365.fm/entity/azure-data-lake-storage/), a Spark notebook fixes column names and broken dates, and the clean tables are served to Power BI through a dedicated pool or a serverless view.

## Is Azure Synapse Analytics being replaced by Microsoft Fabric?

Microsoft Learn doesn't announce a retirement for Azure Synapse Analytics. Learn does recommend Fabric Data Warehouse to people who are new to data warehousing, and it documents an upgrade path for existing dedicated SQL pool workloads.

That path is the Fabric Migration Assistant for Data Warehouse, plus a guide with manual migration methods for dedicated SQL pools. Learn frames migration as a major effort that needs planning and a code assessment. If you want to understand the destination first, read [what Microsoft Fabric is in plain language](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/).

My recommendation: keep running and maintaining existing Synapse workloads, but don't start a new warehouse there without a reason Fabric can't cover. The concepts carry over. Lake, warehouse, Spark and pipelines exist in both.

## Which Azure Synapse mistakes cost beginners the most?

Most surprises come from compute that keeps running and from scans that are bigger than expected.

1. Leaving a dedicated SQL pool running when nobody queries it.
2. Running serverless queries over CSV folders without a budget. Each query is billed by data processed, with a 10 MB minimum.
3. Using the warehouse as a filing cabinet. Raw files belong in the lake. The warehouse holds curated tables people actually query.
4. Learning everything at once. Start with one pipeline, one Spark notebook and one report.

## Sources

- https://learn.microsoft.com/en-us/azure/synapse-analytics/overview-what-is
- https://learn.microsoft.com/en-us/azure/synapse-analytics/sql-data-warehouse/sql-data-warehouse-overview-what-is
- https://learn.microsoft.com/en-us/azure/synapse-analytics/sql-data-warehouse/pause-and-resume-compute-portal
- https://learn.microsoft.com/en-us/azure/synapse-analytics/sql/overview-difference-between-formerly-sql-dw-workspace
- https://learn.microsoft.com/en-us/azure/synapse-analytics/sql/on-demand-workspace-overview
- https://learn.microsoft.com/en-us/azure/synapse-analytics/sql/data-processed
- https://learn.microsoft.com/en-us/azure/synapse-analytics/spark/apache-spark-overview
- https://learn.microsoft.com/en-us/azure/synapse-analytics/metadata/overview
- https://learn.microsoft.com/en-us/fabric/data-warehouse/migration-synapse-dedicated-sql-pool-warehouse
