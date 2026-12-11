---
title: "What Is Azure Databricks? The Lakehouse Platform Explained"
summary: "What is Azure Databricks? A managed Apache Spark lakehouse on Azure: your data stays in your storage, Delta Lake keeps it reliable, Unity Catalog governs it."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [azure-databricks, delta-lake, unity-catalog, apache-spark, azure-data-lake-storage, fabric-lakehouse]
video: pLWhuCNPCvw
video_title: "Azure Databricks Explained: What is a Lakehouse? (Beginner's Guide)"
video_date: 2026-12-03
keypoints:
  - "Azure Databricks is a unified, open analytics platform on Azure for data, analytics and AI that uses Apache Spark as its processing engine."
  - "A data lakehouse combines the benefits of data lakes and data warehouses: validated data in standard formats in cloud object storage plus an optimized metadata layer."
  - "All tables on Azure Databricks are Delta Lake tables by default: Parquet files plus a transaction log that provides ACID transactions."
  - "In classic workspaces, the classic compute resources and the workspace storage account are in your own Azure subscription."
  - "Azure Databricks bills in Databricks units (DBUs), units of processing capability per hour based on the VM instance type."
  - "Unity Catalog governs data with a three-level namespace (catalog.schema.object), access control, lineage and audit logs."
  - "Databricks calls storing data in DBFS root or DBFS mounts a deprecated pattern and recommends Unity Catalog instead."
faq:
  - q: "Is Azure Databricks a database?"
    a: "No. Azure Databricks is an analytics platform that processes data stored in cloud storage. A Delta table is a set of Parquet files plus a transaction log. Databricks supplies the engine, the table format and the governance on top of that storage."
  - q: "Do I need to know Spark to start with Azure Databricks?"
    a: "Not deeply. You can query tables with SQL in a notebook or the SQL editor and let the platform distribute the work. Python is the usual next step. Spark concepts like the driver and worker nodes matter once you size compute or tune slow jobs."
  - q: "What is the difference between all-purpose and job compute?"
    a: "You create all-purpose compute yourself, share it for interactive analysis, and can terminate and restart it. The job scheduler creates a job cluster for one run and terminates it when the job completes. You can't restart a job cluster."
  - q: "Can Power BI and Microsoft Fabric read Azure Databricks data?"
    a: "Yes. Fabric can mirror an Azure Databricks Unity Catalog without copying the data: only the catalog structure is mirrored and the tables are read through shortcuts. Power BI can then report on them in Direct Lake mode. Changes can take seconds to minutes to show up in Fabric."
  - q: "Why does my Azure Databricks bill keep growing when nobody works?"
    a: "Usually an all-purpose cluster is still running. Compute counts DBUs for every hour it runs, and with classic compute you also pay for the Azure VMs. Set an auto termination period in minutes when you create compute so idle clusters shut down."
---

Azure Databricks is a managed analytics platform on Azure where you run Apache Spark code against data in your own cloud storage to build pipelines, reports and machine learning models. It follows the lakehouse model: one copy of open files, made reliable by Delta Lake and governed by Unity Catalog, instead of separate copies in a lake and a warehouse.

Microsoft calls it "a unified, open analytics platform" for data, analytics and AI. The short version: Azure supplies the storage and the machines, Databricks supplies the engine, the table format and the governance. Below are its five parts, plus the mistake beginners make with each.

## What is Azure Databricks made of?

Azure Databricks is made of five parts: a lakehouse storage model, the Spark engine, notebooks, compute, and the Unity Catalog governance layer.

| Part | What it is | What it does for you | Beginner trap |
|---|---|---|---|
| Lakehouse (Delta Lake) | Parquet files plus a transaction log in cloud storage | Reliable tables on open storage | Thinking Databricks "owns" the data |
| Apache Spark | Distributed processing engine | Splits big jobs across many machines | Over-sizing clusters for small data |
| Notebooks | Web pages with code, results and notes | Interactive SQL, Python, R and Scala | Running nightly production work interactively |
| Compute | Serverless, classic or SQL warehouses | Provides the machines, billed in DBUs | Leaving all-purpose clusters running |
| Unity Catalog | Governance layer for data and AI | Permissions, lineage, audit, discovery | Building new work on DBFS mounts |

My rule of thumb: storage holds the data, compute processes it, Unity Catalog decides who may touch it.

## What is a data lakehouse?

A **data lakehouse** is a data management system that combines the benefits of data lakes and data warehouses, according to Microsoft. It keeps one set of files in open formats and adds a metadata and transaction layer on top.

The problem it solves is the two-copy setup. Microsoft notes that many data warehouses rely on proprietary formats, which often limit support for machine learning. Many organizations use data lakes for data science and machine learning, but not for BI reporting, because the data is unvalidated. So teams keep two copies, and the copies drift apart.

Inside a lakehouse, data usually moves through three layers, known as the **medallion architecture**:

- **Bronze** contains raw, unvalidated data.
- **Silver** holds validated, cleaned and enriched versions of the data.
- **Gold** holds highly refined views that drive analytics, dashboards, ML and applications.

## What is Delta Lake in Azure Databricks?

**Delta Lake** is the optimized storage layer that provides the foundation for tables in a lakehouse on Databricks. It is open source software that extends Parquet data files with a file-based transaction log for ACID transactions and scalable metadata handling.

ACID means a write either completes fully or not at all, so a report never reads half a batch. Three behaviors follow from the transaction log:

- **Versions:** each write creates a new table version, and you can query previous versions to inspect or recover from a bad load.
- **Schema enforcement:** Delta validates the schema on write, so data that doesn't match the table's requirements isn't written.
- **Defaults:** unless you specify otherwise, all tables on Azure Databricks are Delta Lake tables.

The log uses an open protocol that any system can read. That is why other engines, including Microsoft Fabric, can work with the same Delta files. For housekeeping on the Fabric side, see [Delta schema evolution, compaction and vacuum in Fabric lakehouses](https://www.m365.fm/community/u/mirko-p/blog/fabric-lakehouse-delta-schema-evolution-compaction-vacuum/).

## Where does Azure Databricks store your data?

Azure Databricks processes data in cloud storage in your account. It is not a database that locks data inside a product. For classic workspaces, Microsoft documents that classic compute resources and the workspace storage account are in your Azure subscription; serverless compute runs in a serverless compute plane in your Azure Databricks account. The control plane, including the web application, sits in the Azure Databricks account.

Your business data usually lives in [Azure Data Lake Storage](https://www.m365.fm/entity/azure-data-lake-storage/), registered as tables in Unity Catalog. Don't delete the workspace storage account: Microsoft warns that the workspace can't be recovered without it.

## What are notebooks and clusters in Azure Databricks?

A **notebook** is a web-based interface that contains runnable commands, visualizations and narrative text. One notebook can mix SQL, Python, R and Scala cells. Git folders sync notebooks to a remote Git repository.

**Compute** is the set of computation resources and configurations on which you run notebooks and jobs. You choose between serverless compute, which scales on demand and is managed for you, classic compute, which you configure yourself, and SQL warehouses for analytics queries. Classic clusters are used in two ways:

- **All-purpose clusters** are created by you, shared for interactive analysis, and can be terminated and restarted.
- **Job clusters** are created by the job scheduler for one run and terminated when the job completes. You can't restart them.

A cluster has one driver node, which coordinates the work, and worker nodes, which run the distributed Spark processing. **Pools** keep idle, ready-to-use instances to cut start and autoscaling times.

My recommendation: explore on a small all-purpose cluster, and move anything that runs on a schedule into a job.

## How does Azure Databricks pricing work?

Azure Databricks bills in **Databricks units (DBUs)**, units of processing capability per hour based on the VM instance type. With classic compute, the virtual machines also run in your Azure subscription, so the Azure infrastructure costs come on top of the DBUs.

The classic beginner mistake: an all-purpose cluster left running over lunch keeps counting hours. Set an auto termination period in minutes when you create compute, so idle clusters shut down. Rates change, so check the Azure pricing calculator for your region instead of trusting numbers in blog posts.

## What is Unity Catalog in Azure Databricks?

**Unity Catalog** is the unified governance layer for data and AI built into Azure Databricks. It enforces access control when you query a table, tracks lineage, and logs activity for auditing.

Objects follow a three-level namespace, `catalog.schema.object`. An account can include multiple workspaces, and Unity Catalog provides centralized access control, auditing, lineage and data discovery across them.

Databricks is explicit about the older approach: storing data in DBFS root or DBFS mounts is a deprecated pattern, and Unity Catalog is the recommended way to manage access to all data.

## When should you use Azure Databricks instead of Fabric?

Azure Databricks makes sense when the work is large-scale data engineering, machine learning or streaming, and your team wants control over the engine and compute. If the main deliverable is Power BI reports, [Microsoft Fabric](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/) is often the shorter path.

You don't always have to choose. Fabric can mirror an Azure Databricks Unity Catalog without data movement: only the catalog structure is mirrored, and the data is read through shortcuts. Engineering stays in Databricks, and reporting happens in Fabric with Direct Lake.

My recommendation: start with one workspace, Unity Catalog from day one, serverless or small clusters with auto termination, and a bronze, silver, gold layout. Add complexity only when a real workload asks for it.

## Sources

- https://learn.microsoft.com/azure/databricks/introduction/
- https://learn.microsoft.com/en-us/azure/databricks/lakehouse/
- https://learn.microsoft.com/en-us/azure/databricks/lakehouse/medallion
- https://learn.microsoft.com/en-us/azure/databricks/delta/
- https://learn.microsoft.com/en-us/azure/databricks/getting-started/concepts
- https://learn.microsoft.com/en-us/azure/databricks/getting-started/high-level-architecture
- https://learn.microsoft.com/en-us/azure/databricks/compute/
- https://learn.microsoft.com/en-us/azure/databricks/compute/configure
- https://learn.microsoft.com/en-us/azure/databricks/data-governance/unity-catalog/
- https://learn.microsoft.com/en-us/fabric/mirroring/azure-databricks
