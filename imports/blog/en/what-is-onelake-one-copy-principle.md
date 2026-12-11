---
title: "What Is OneLake? The One Copy Principle in Microsoft Fabric"
summary: "OneLake is the single data lake in every Fabric tenant. Spark, SQL and Power BI read one copy of Delta Parquet data instead of moving it between tools."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [onelake, fabric, onelake-shortcuts, fabric-mirroring, delta-lake, onelake-security]
video: d48b57nuleg
video_title: "Stop Copying Data! Microsoft Fabric OneLake & The One Copy Principle"
video_date: 2026-10-20
keypoints:
  - "Every Fabric tenant has exactly one OneLake. You can't delete it, create a second one, or provision any storage infrastructure for it."
  - "OneLake is built on Azure Data Lake Storage and stores tables in the open Delta Parquet or Iceberg formats."
  - "The one copy principle means T-SQL, Apache Spark and Analysis Services work on the same files in OneLake, so no engine needs its own copy."
  - "Shortcuts point to data in other locations such as ADLS Gen2, Amazon S3, Google Cloud Storage or Dataverse without copying it."
  - "Mirroring does copy data into OneLake, continuously, and includes one free terabyte of mirroring storage per purchased capacity unit."
  - "OneLake security roles can limit Viewers to specific folders, tables, schemas, rows and columns of an item."
faq:
  - q: "Can I use existing Azure Storage tools with OneLake?"
    a: "Yes. OneLake supports the ADLS Gen2 APIs and SDKs, so existing ADLS Gen2 applications can work with it. Each workspace appears as a container and each data item as a folder inside it. On Windows you can also browse OneLake with the OneLake file explorer."
  - q: "Does turning on OneLake availability for an Eventhouse double my storage?"
    a: "No. Microsoft states there is no extra storage cost for OneLake availability. Expect a delay, though: by default the eventhouse writes Parquet files to OneLake after up to 3 hours or once files reach a sufficient size, and you can lower that per table to as little as 5 minutes."
  - q: "Do shortcuts to Amazon S3 cause egress costs every time I query?"
    a: "They can, because the data stays in the other cloud. Shortcut caching reduces this for Google Cloud Storage, S3, S3-compatible and on-premises gateway shortcuts. You set a retention of 1 to 28 days, and files larger than 1 GB are not cached."
  - q: "Who can read data in OneLake by default?"
    a: "Workspace Admins, Members and Contributors can read and write all data in the workspace. Viewers can't read OneLake data directly until you grant them access through a OneLake security role on the item."
  - q: "Is mirroring free?"
    a: "The background compute that replicates data into OneLake is free and doesn't consume capacity, and storage is free up to one terabyte per purchased capacity unit. Querying mirrored data with SQL, Power BI or Spark is charged at regular rates, and mirroring needs a running capacity."
---

OneLake is the single, tenant-wide data lake behind Microsoft Fabric. Lakehouses and warehouses store their tables there in the open Delta Parquet format, and every Fabric engine reads the same files. That is the one copy principle: data lands once, and Spark, T-SQL and Power BI use it in place instead of each engine keeping its own copy.

A comparison of my own, not Microsoft's: if you know OneDrive, the mental model is similar, one storage location per organization that you use without managing servers. The difference is that OneLake holds tables and files for analytics, not documents. For the bigger picture of the platform around it, see [What Is Microsoft Fabric?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/).

## What is OneLake in Microsoft Fabric?

OneLake is a fully managed storage layer built on Azure Data Lake Storage. Microsoft states that every Fabric tenant comes with a single OneLake instance, that you can't delete it or create more than one, and that there is no infrastructure to provision.

The structure has three levels:

- **Tenant:** one OneLake. Tenant-level policies apply to all data that lands in it.
- **Workspaces:** each workspace distributes ownership and access. Each one belongs to a capacity tied to a specific region.
- **Data items:** lakehouses, warehouses, eventhouses and KQL databases store their data inside the workspace.

OneLake supports the ADLS Gen2 APIs and SDKs. A workspace appears as a container and each item as a folder, so existing ADLS tools and scripts keep working.

## What is the one copy principle?

The one copy principle means one physical copy of data serves every engine. Microsoft's wording: all Fabric analytics engines work with data directly in OneLake, and you don't need to copy data to use it with another engine.

In practice, a data engineer cleans a sales table with a Spark notebook, an analyst aggregates it with T-SQL, and a Power BI report reads it through Direct Lake mode. All three use the same Delta Parquet files. Direct Lake loads data for the report without making a separate import copy.

The classic pattern looked different: lake to warehouse, warehouse to semantic model, each step a scheduled copy that could fail or run late. Fewer copies mean fewer pipelines, less duplicated storage and no debate about which version is current.

Because tables use open formats (Delta Parquet or Iceberg), tools outside Fabric that read those formats can work with the data as well.

## How does OneLake differ from Azure Data Lake Storage?

Azure Data Lake Storage is the technology underneath. Microsoft describes it as a set of capabilities you turn on in an Azure Storage account by enabling the hierarchical namespace. OneLake is built on top of it and adds Fabric's workspaces, permissions and governance.

| Question | Azure Data Lake Storage Gen2 | OneLake |
|---|---|---|
| Who provisions storage? | You enable the hierarchical namespace on your own Azure Storage account | Nothing to provision, one per tenant |
| How many? | As many accounts as you create | Exactly one per tenant |
| Access model | Azure RBAC and POSIX ACLs on directories and files | Fabric workspace roles and OneLake security roles |
| Table format | Whatever you write | Delta Parquet (or Iceberg) by default |
| APIs | ADLS Gen2 APIs and SDKs | Same ADLS Gen2 APIs and SDKs |
| Billing | Priced at Azure Blob Storage levels | Each workspace's capacity is billed separately |

My rule of thumb: keep ADLS where other Azure services already write to it, and reach it from Fabric with a shortcut instead of moving it.

## How do shortcuts and mirroring fit the one copy idea?

Shortcuts reference data where it already lives. Mirroring replicates a database into OneLake so Fabric engines can query a local copy. Both remove pipelines you would otherwise build.

**Shortcuts** behave like symbolic links. You create them in lakehouses and KQL databases, pointing to other OneLake items or to external sources: ADLS Gen2, Azure Blob Storage, Amazon S3 and S3-compatible storage, Google Cloud Storage, Dataverse, Iceberg sources, OneDrive and SharePoint. On-premises locations work through the on-premises data gateway.

Deleting a shortcut leaves the target untouched. For internal OneLake shortcuts, OneLake checks the calling user's own permissions on the target. Query speed depends on the source, and for cross-cloud sources shortcut caching (1 to 28 days retention) can reduce egress. The secure setup is covered in [Secure cross-workspace OneLake shortcuts](https://www.m365.fm/community/u/mirko-p/blog/secure-cross-workspace-onelake-shortcuts-role-based-access/).

**[Mirroring](https://www.m365.fm/entity/fabric-mirroring/)** continuously replicates sources such as Azure SQL Database, SQL Server, Azure Cosmos DB, Snowflake, Oracle or Google BigQuery into OneLake in Delta format. Changes can be published as fast as every 15 seconds. The replication compute is free, and you get one free terabyte of mirroring storage per capacity unit, so an F64 includes 64 TB. Querying the mirrored data is billed normally, and a paused capacity stops replication.

| Need | Use | Copies data? |
|---|---|---|
| Files or Delta tables already in ADLS, S3 or GCS | Shortcut | No |
| A curated table from another Fabric workspace | Shortcut | No |
| An operational database you query often | Mirroring | Yes, kept in sync |
| Streaming data in an Eventhouse | OneLake availability | Logical copy, no extra storage cost |

My recommendation: start with a shortcut. Switch to mirroring when queries against the remote source are too slow or the source is a transactional database.

## How do lakehouse, warehouse and eventhouse share OneLake?

They are different interfaces on the same storage, so the one copy principle applies across all three. A lakehouse handles files and Delta tables for Spark and data engineering. A warehouse serves T-SQL workloads. An eventhouse stores streaming data for KQL and, with OneLake availability turned on, exposes its tables in Delta Lake format to Power BI Direct Lake, warehouses, lakehouses and notebooks.

The eventhouse is the one place with built-in delay: by default it writes to OneLake after up to 3 hours or once files reach a sufficient size, and you can shorten that per table to 5 minutes.

## How is OneLake data secured?

Access works in two layers. Workspace roles come first: Admins, Members and Contributors can read and write all data in a workspace. Viewers can't read OneLake data until you grant it through a [OneLake security](https://www.m365.fm/entity/onelake-security/) role.

Those roles are defined per item and can scope access down to folders, tables, schemas, rows and columns. Because every engine reads the same files, you set the rule once instead of in each tool. For discovery and ownership across workspaces, the [OneLake catalog](https://www.m365.fm/community/u/mirko-p/blog/onelake-catalog-find-and-govern-data-in-fabric/) is the central view.

My advice: keep Contributor rights small. Contributors aren't affected by OneLake security roles, so anyone who only needs to read data should be a Viewer with a role.

## What doesn't OneLake solve?

One lake doesn't automatically mean one truth. Two teams can still build two different "customer" tables in their own workspaces. The one copy principle removes technical duplicates. Agreed definitions, endorsement and ownership still need governance work.

## Sources

- https://learn.microsoft.com/en-us/fabric/onelake/onelake-overview
- https://learn.microsoft.com/en-us/azure/storage/blobs/data-lake-storage-introduction
- https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts
- https://learn.microsoft.com/en-us/fabric/mirroring/overview
- https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-house-onelake-availability
- https://learn.microsoft.com/en-us/fabric/onelake/security/get-started-security
