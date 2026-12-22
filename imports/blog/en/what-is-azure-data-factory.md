---
title: "What Is Azure Data Factory? Pipelines, Runtimes, Triggers"
summary: "What is Azure Data Factory? Azure's cloud ETL and data integration service: pipelines move and transform data, runtimes run it, triggers schedule it."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [azure-data-factory, integration-runtime, mapping-data-flows, etl, sql-server-integration-services, fabric-data-factory]
video: jGzQqKAQTd8
video_title: "Azure Data Factory Explained: The Ultimate Beginner's Guide"
video_date: 2026-12-02
keypoints:
  - "Azure Data Factory is Microsoft's cloud-based ETL and data integration service for orchestrating data movement and transforming data at scale."
  - "A pipeline is a logical grouping of activities. Activities come in three types: data movement, data transformation and control activities."
  - "A linked service defines the connection to a data source, and a dataset represents the structure of the data inside it."
  - "An integration runtime is the compute that runs activities. The three types are Azure, self-hosted and Azure-SSIS."
  - "Azure Data Factory supports schedule, tumbling window and event-based triggers. Only the tumbling window trigger supports backfill, retry and concurrency limits."
  - "Azure Data Factory is billed per use: activity runs, Data Integration Unit hours for copy, and vCore hours for data flows."
  - "Microsoft Learn advises people who are new to data integration to start with Data Factory in Microsoft Fabric."
faq:
  - q: "Is Azure Data Factory an ETL tool?"
    a: "Yes. Microsoft Learn describes it as a cloud-based ETL and data integration service. It can also run ELT patterns, where you copy raw data first and transform it later inside the destination, for example with a stored procedure activity."
  - q: "Do I need to know Spark to use mapping data flows?"
    a: "No. Mapping data flows are designed visually without writing code. Azure Data Factory runs them on Apache Spark clusters that it manages, and you never have to size or maintain those clusters yourself."
  - q: "Can Azure Data Factory reach an on-premises SQL Server?"
    a: "Yes, through a self-hosted integration runtime. You install it on a Windows machine inside your network, and it runs copy activities between the private data store and the cloud. The self-hosted IR is only supported on Windows, and Microsoft Learn lists the Java Runtime Environment as a dependency on the same host."
  - q: "How many activities can one pipeline hold?"
    a: "Microsoft Learn lists a default soft limit of 120 activities per pipeline, including inner activities of containers such as ForEach. If you get close, split the work into child pipelines and call them with an Execute Pipeline activity."
  - q: "Where can I see what a pipeline run cost?"
    a: "In the Monitor view, select the Consumption button next to a pipeline run. It shows the consumption aggregated across all activities of that run. For a single activity, open its Output and look for the billableDuration property."
---

Azure Data Factory (ADF) is Microsoft's cloud-based ETL and data integration service. It builds data-driven workflows, called pipelines, that copy data from many sources, transform it at scale and load it into a destination such as Azure SQL Database or a data warehouse. It runs on a schedule or on events, with no servers to manage, and you pay only for what runs.

## What is Azure Data Factory used for?

Azure Data Factory collects scattered data, cleans it and delivers it to where reports and analytics can use it. It replaces custom glue code for each source.

Microsoft's own example: a gaming company joins cloud game logs with on-premises customer data on Spark and publishes the result to a warehouse such as [Azure Synapse Analytics](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-synapse-analytics/), daily and whenever new files land.

Typical scenarios:

- Daily loads from files or SaaS sources into Azure SQL Database or a warehouse
- Hybrid copies from on-premises databases to the cloud
- Lifting existing SSIS packages to Azure
- Orchestrating other compute, such as Databricks notebooks or stored procedures

## What are the main components of Azure Data Factory?

The core building blocks of Azure Data Factory are pipelines, activities, linked services, datasets, integration runtimes and triggers. In short: a trigger starts a pipeline, its activities read and write data through datasets and linked services, and an integration runtime supplies the compute.

| Component | What it is |
|---|---|
| Pipeline | Logical grouping of activities that performs a unit of work |
| Activity | One processing step: data movement, transformation or control |
| Linked service | Connection information, much like a connection string |
| Dataset | Structure of the data inside a store: table, file, folder |
| Integration runtime | Compute where an activity runs or is dispatched from |
| Trigger | Unit that decides when a pipeline run starts |

### What is the difference between a pipeline and an activity?

A pipeline is the container; an activity is a single step inside it. Activities can run in sequence or in parallel, and a pipeline has a default soft limit of 120 activities, including inner activities of containers.

Activities fall into three groups. Data movement is mostly the Copy activity. Data transformation includes Data Flow, Stored Procedure, Databricks Notebook and Azure Function. Control activities add logic: ForEach loops over a collection, If Condition branches on true or false, and Lookup reads a value that later steps can use. Parameters are read-only key-value pairs passed in at run time, and variables hold temporary values during a run.

### What is the difference between a linked service and a dataset?

A linked service defines the connection to a data source, and a dataset represents the structure of the data in it. To copy a CSV file from Azure Blob Storage into Azure SQL Database, you create two linked services (Azure Blob Storage and Azure SQL Database) and two datasets (a delimited text dataset for the container and folder, and a table dataset for the destination). The Copy activity then reads from one dataset and writes to the other.

My recommendation: authenticate linked services with a [managed identity](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-managed-identity/) where the connector supports it, so no secrets live in connection strings.

## What is an integration runtime in Azure Data Factory?

An integration runtime (IR) is the compute infrastructure that actually runs your activities. Microsoft Learn calls it the bridge between activities and linked services: the activity says what to do, the linked service says where, and the IR supplies the machine.

| IR type | What it does | When you need it |
|---|---|---|
| Azure | Fully managed, serverless compute in Azure; runs copy between cloud stores and mapping data flows | Default for cloud-to-cloud work |
| Self-hosted | Software you install on a Windows machine in your network; reaches private data stores | On-premises or private network sources |
| Azure-SSIS | Fully managed cluster of Azure VMs that natively runs SSIS packages | Lift and shift of existing SSIS workloads |

If you choose nothing, the service uses an autoresolve Azure IR in the public network. For a copy activity, it tries to use the region of your sink data store or the closest one in the same geography.

## What triggers does Azure Data Factory support?

A trigger decides when a pipeline run begins. Each run gets a unique run ID (a GUID) for monitoring and troubleshooting.

- **Schedule trigger:** runs on a wall-clock schedule, such as every weekday at 06:00. It is "fire and forget": the trigger run counts as successful once the pipeline run starts.
- **Tumbling window trigger:** runs on fixed periodic windows and keeps state. It waits for the pipeline run to finish, supports backfill for past windows and retries, and allows 1 to 50 concurrent runs.
- **Event-based trigger:** reacts to events, for example a file arriving in or being deleted from Blob Storage, or a custom Event Grid event.

My rule of thumb: use tumbling window triggers for anything that must not miss a time slice, such as hourly or daily incremental loads.

## What are mapping data flows?

Mapping data flows are visually designed transformations that need no code. Azure Data Factory runs them on Apache Spark clusters that it starts and stops as needed. Debug mode shows a data preview after each step while you build. A data flow runs as a Data Flow activity inside a pipeline, so it is scheduled, parameterized and monitored like any other activity.

## How is Azure Data Factory priced?

Azure Data Factory is consumption-based, with no upfront commitment. The main meters are orchestration activity runs, Data Integration Unit (DIU) hours for copy activities on the Azure IR, and vCore hours for data flow execution and debugging. The Azure-SSIS IR bills by instance type and duration.

Data flows are the expensive part. The smallest data flow cluster (Small) has 8 cores in total, 4 driver and 4 worker cores, and Microsoft Learn recommends at least 16 cores (8+8, General Purpose) for most production workloads. Microsoft recommends trial runs on sample data, then projecting the full volume with the pricing calculator. After go-live, the Consumption button in the Monitor view shows what each run used.

My recommendation: copy raw data with the Copy activity and transform in the destination when it is a SQL engine anyway. Use data flows where you need their visual logic, not by default.

## Azure Data Factory vs Fabric Data Factory: which should you use?

For new projects, Microsoft points to Fabric. Microsoft Learn calls Data Factory in Microsoft Fabric the next generation of Azure Data Factory and advises anyone new to data integration to start there. Pipelines, activities and expressions carry over. Azure Data Factory remains the better fit when you need the Azure-SSIS IR, pay-per-use billing without a Fabric capacity, or already run many ADF pipelines. The details are in [Fabric Data Factory vs Azure Data Factory](https://www.m365.fm/community/u/mirko-p/blog/fabric-data-factory-vs-azure-data-factory/) and on the [Azure Data Factory entity page](https://www.m365.fm/entity/azure-data-factory/).

## Sources

- https://learn.microsoft.com/en-us/azure/data-factory/introduction
- https://learn.microsoft.com/en-us/azure/data-factory/concepts-pipelines-activities
- https://learn.microsoft.com/en-us/azure/data-factory/concepts-integration-runtime
- https://learn.microsoft.com/en-us/azure/data-factory/concepts-pipeline-execution-triggers
- https://learn.microsoft.com/en-us/azure/data-factory/concepts-data-flow-overview
- https://learn.microsoft.com/en-us/azure/data-factory/control-flow-execute-data-flow-activity
- https://learn.microsoft.com/en-us/azure/data-factory/concepts-integration-runtime-performance
- https://learn.microsoft.com/en-us/azure/data-factory/pricing-concepts
