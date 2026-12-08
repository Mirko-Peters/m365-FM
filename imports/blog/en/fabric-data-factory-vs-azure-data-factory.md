---
title: "Fabric Data Factory vs Azure Data Factory: Key Differences"
summary: "Fabric Data Factory vs Azure Data Factory: Fabric drops datasets and integration runtimes, bills on capacity and adds copy jobs and mirroring, but lacks SSIS."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [fabric-data-factory, azure-data-factory, fabric-data-pipelines, dataflow-gen2, fabric-copy-job, fabric-mirroring]
video: t2wd2fHeU04
video_title: "Microsoft Fabric Data Factory   Simply Explained"
video_date: 2026-10-31
keypoints:
  - "Microsoft describes Fabric Data Factory as the next generation of Azure Data Factory, built into Microsoft Fabric with OneLake as its unified storage layer."
  - "Fabric replaces linked services and datasets with connections and inline properties, and it handles the compute itself instead of using integration runtimes."
  - "Azure Data Factory bills pay-as-you-go per activity run, data movement and compute. Fabric Data Factory consumes capacity units (CUs) of a Fabric F SKU."
  - "Copy jobs replace ADF change data capture artifacts, and mirroring replaces Azure Synapse Link for near real-time replication into OneLake."
  - "SSIS integration and managed virtual networks with private endpoints are still listed as to be determined in Fabric Data Factory."
  - "New Fabric Data Factory features aren't backported to Azure Data Factory. The two products keep separate roadmaps."
faq:
  - q: "Can a Fabric pipeline run an existing Azure Data Factory pipeline?"
    a: "Yes, with the new Invoke pipeline activity. You choose Azure Data Factory or Synapse as the type, reference a registered connection and pick the pipeline. The legacy Invoke pipeline activity only calls Fabric pipelines in the same workspace."
  - q: "Do my ADF expressions still work in Fabric pipelines?"
    a: "Microsoft states that the expression language syntax is nearly identical, so existing expression knowledge transfers directly. Fabric also adds Copilot for Data Factory, which helps create and edit pipelines and dataflows from natural language."
  - q: "How do I reach on-premises data without a self-hosted integration runtime?"
    a: "Fabric Data Factory uses the on-premises data gateway in place of the self-hosted integration runtime. For sources inside an Azure virtual network you can deploy a virtual network data gateway, which runs in your own network and supports up to seven nodes."
  - q: "Is mirroring free in Fabric?"
    a: "Partly. Replication compute is free and doesn't consume capacity, and you get one free terabyte of mirroring storage per purchased capacity unit, so an F64 includes 64 TB. Queries on the mirrored data through SQL, Power BI or Spark are charged at normal rates, and a running capacity is required."
---

Fabric Data Factory is the next generation of Azure Data Factory (ADF), built into Microsoft Fabric with OneLake as its unified storage layer. The main differences: Fabric drops datasets and integration runtimes, bills on shared Fabric capacity instead of per activity run, and adds copy jobs and mirroring. It still lacks SSIS and managed virtual networks.

Whether your workloads should move depends on four things: billing, connectivity, missing features and how much you already use Fabric.

## What is Fabric Data Factory?

Fabric Data Factory is the Fabric workload that ingests, moves and transforms data with pipelines, Dataflow Gen2, copy jobs and mirroring. It connects to more than 170 data sources, according to Microsoft Learn, and it runs as part of Microsoft Fabric rather than as a separate Azure resource you deploy.

The four building blocks do different jobs:

- **Pipelines** orchestrate. They run copy steps, notebooks, stored procedures, dataflows and notifications in order, with loops and conditions, in a low-code designer.
- **Dataflow Gen2** transforms. It uses the Power Query experience with more than 300 transformations such as joins, aggregations and cleansing.
- **Copy jobs** move data with full, incremental or change data capture (CDC) delivery, without building a pipeline.
- **Mirroring** keeps a near real-time replica of an operational database in OneLake.

If you are new to the platform itself, start with [Microsoft Fabric in plain language](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/).

## Fabric Data Factory vs Azure Data Factory: what is different?

The concepts are the same, but Fabric removes most of the setup objects ADF needs. Microsoft's comparison page maps them like this:

| Azure Data Factory | Fabric Data Factory | What it means for you |
|---|---|---|
| Linked service | Connection | Easier to set up, created inline |
| Dataset | No dataset | Data properties are defined inside the activity |
| Azure integration runtime | Not needed | Fabric handles the compute |
| Self-hosted integration runtime | On-premises data gateway | Same gateway Power BI uses |
| Azure-SSIS integration runtime | To be determined | No SSIS in Fabric yet |
| Publish | Save and Run | No separate publish step |
| Debug mode | Interactive mode | Always interactive |
| Change Data Capture artifact | Copy job | Incremental movement is built in |
| Azure Synapse Link | Mirroring | Replication into OneLake |
| Execute pipeline | Invoke pipeline | Can call Fabric, ADF and Synapse pipelines |
| ARM templates and Git repo integration | Deployment pipelines and Git integration | Promote single items from Dev to Test to Production |
| Pay-as-you-go per activity run | Fabric F SKU capacity | Shared compute pool |

Microsoft states that roughly 90% of ADF activities are already available in Fabric. New ones include Office 365 Outlook and Teams activities for notifications, a semantic model refresh activity and the Dataflow Gen2 activity. Missing are the SSIS activity and the Synapse notebook and Spark job definition activities. The Azure Machine Learning Batch Execution and Update Resource activities aren't in Fabric either, because they're deprecated in ADF.

## How is Fabric Data Factory billed compared with ADF?

Azure Data Factory charges per activity run, data movement and compute. Fabric Data Factory consumes capacity units (CUs) from a Fabric capacity that all workloads share, so pipelines compete with Power BI, Spark and warehouses for the same pool.

Microsoft lists separate meters per item: pipelines use Data Orchestration and Data Movement, Dataflow Gen2 uses Standard Compute and High Scale Compute, and copy jobs use Data Movement and Data Movement – Incremental copy. Storage is billed as OneLake Storage. You watch all of it in the Fabric Capacity Metrics app.

My rule of thumb: if you already pay for a Fabric capacity with headroom, new pipelines there cost little extra. If you have no Fabric capacity and only a few small ADF pipelines, buying a capacity just for them rarely pays off. Compare your actual ADF bill with the capacity size you would need, and remember that heavy pipelines can push a shared capacity into throttling. See [how to prevent Fabric capacity throttling](https://www.m365.fm/community/u/mirko-p/blog/prevent-fabric-capacity-throttling-and-smoothing-overages/) before you load one capacity with everything.

## When should you use copy jobs or mirroring instead of pipelines?

Use a copy job when you want scheduled ingestion without building control flow. Use mirroring when an operational database should be continuously available in OneLake. Use a pipeline when several steps must run in order.

A copy job tracks the state of the last successful run itself. For watermark-based incremental copy it supports ROWVERSION, datetime, date, integer and strings interpreted as datetime. With CDC enabled on the source, it replicates inserts, updates and deletes. Write options include append, overwrite, merge and SCD Type 2 for supported databases, which keeps change history with effective dates. If a run fails, the next run resumes from the last successful one.

[Mirroring](https://www.m365.fm/entity/fabric-mirroring/) is different. Supported sources include Azure SQL Database, Azure SQL Managed Instance, SQL Server, Azure Cosmos DB, Snowflake, Oracle, Google BigQuery and others. Fabric merges incoming changes into Delta tables, and changes can be published as fast as every 15 seconds. Replication compute is free, and each purchased CU includes one terabyte of free mirroring storage.

My recommendation: mirroring first for supported databases you want to report on, copy jobs for everything else that is a plain source-to-table load, and pipelines only when you need orchestration around them.

## What is missing in Fabric Data Factory today?

Two gaps matter most: SSIS and managed networking. Microsoft lists both the Azure-SSIS integration runtime and managed virtual networks with private endpoints as "to be determined" in Fabric Data Factory.

For network isolation, Fabric offers the virtual network data gateway instead. It runs in a virtual network you own, so you control firewall, NSG rules and routing, but you deploy and operate it yourself, with up to seven nodes for high availability. For on-premises sources, the on-premises data gateway takes the place of the self-hosted integration runtime. The steps are in [connect on-premises SQL Server to a Fabric lakehouse](https://www.m365.fm/community/u/mirko-p/blog/connect-on-premises-sql-server-to-fabric-lakehouse-gateway/).

## Should you migrate from Azure Data Factory to Fabric?

Migrate when your data already ends up in Fabric. Stay on ADF when you depend on SSIS packages, need a Microsoft-managed virtual network, or have no other reason to run a Fabric capacity.

| Your situation | Better fit |
|---|---|
| Your data already lands in Fabric or OneLake | Fabric Data Factory |
| You want copy jobs, mirroring or Copilot for Data Factory | Fabric Data Factory |
| You run SSIS packages | Azure Data Factory |
| You need a Microsoft-managed virtual network with private endpoints | Azure Data Factory |
| You have no Fabric capacity and only a few small pipelines | Azure Data Factory |

Microsoft also notes that new Fabric Data Factory features are not backported to ADF or Synapse pipelines. The products have separate roadmaps, so Copilot for Data Factory, copy jobs and mirroring will stay on the Fabric side.

My recommendation: you don't need a big-bang migration. Build new workloads in Fabric, and call the ADF pipelines you keep from a Fabric pipeline with the Invoke pipeline activity. Move each old pipeline when you touch it anyway, and leave SSIS-based workloads on ADF until Microsoft documents SSIS support in Fabric.

## Sources

- https://learn.microsoft.com/en-us/fabric/data-factory/compare-fabric-data-factory-and-azure-data-factory
- https://learn.microsoft.com/en-us/fabric/data-factory/data-factory-overview
- https://learn.microsoft.com/en-us/fabric/data-factory/pricing-overview
- https://learn.microsoft.com/en-us/fabric/data-factory/what-is-copy-job
- https://learn.microsoft.com/en-us/fabric/mirroring/overview
- https://learn.microsoft.com/en-us/fabric/data-factory/invoke-pipeline-activity
