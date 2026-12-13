---
title: "Power BI Dataflows: What They Are and When to Use Them"
summary: "Power BI dataflows clean data once in the cloud with Power Query and store reusable tables. When to use one, what needs Premium, and Gen1 vs Gen2."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [power-bi, power-platform-dataflows, power-query, dataflow-gen2, power-bi-premium, on-premises-data-gateway]
video: BVViDArUhxA
video_title: "Power BI Dataflows: Clean Data Once and Reuse It Everywhere"
video_date: 2026-12-05
keypoints:
  - "A Power BI dataflow is a cloud-based, self-service data preparation item built with Power Query that stores cleaned tables for reuse."
  - "Dataflows don't need a dataflow-specific license. In Power BI, Pro, Premium Per User and Premium workspace users can create them."
  - "Linked tables, computed tables, incremental refresh, the enhanced compute engine and DirectQuery to a dataflow require Power BI Premium (capacity or PPU)."
  - "Dataflows aren't available in My Workspace, can only be edited by their owner, and deleted dataflows can't be recovered."
  - "Power BI Dataflow Gen1 is in a legacy state with no new feature investment. Microsoft recommends Dataflow Gen2 for Premium customers with Fabric access."
  - "My rule of thumb: build a dataflow when two or more semantic models need the same expensive cleanup, not for a single report."
faq:
  - q: "Do I need a gateway to use Power BI dataflows with on-premises data?"
    a: "Yes. Dataflows run in the cloud, so an on-premises source needs an on-premises data gateway to bring the data up. Cloud sources don't need one. After a change of ownership, gateway mappings may have to be removed and reassigned."
  - q: "How do I back up a Power BI dataflow?"
    a: "Export the dataflow definition to a JSON file manually, or automate the export with Power Automate or Azure Logic Apps and store it in SharePoint or Azure Data Lake Storage Gen2. If the workspace uses your own ADLS Gen2 account, the model.json file and its snapshots are kept there and can be imported back."
  - q: "Can Pro users keep using Dataflow Gen1?"
    a: "Yes. Microsoft states that Dataflow Gen1 remains a supported option for Pro and PPU customers where it fits their needs. It no longer receives new features, so new investment goes into Dataflow Gen2."
  - q: "Why did my report refresh fail after I changed the dataflow?"
    a: "A new or renamed column in the dataflow isn't picked up by the semantic model automatically. The service refresh can fail until you refresh the model in Power BI Desktop and republish it. Also check that the credentials in Desktop match those used at publish."
  - q: "Is a dataflow the same as a semantic model?"
    a: "No. A dataflow prepares and stores clean tables. A semantic model defines relationships and calculations on top of those tables, and reports visualize the semantic model. You still need a semantic model and a report after you build a dataflow."
---

Power BI dataflows are a cloud-based, self-service data preparation feature: you connect to a source, clean and shape the data with Power Query, and store the result as tables that many semantic models and reports can reuse. Use one when several reports repeat the same cleanup; skip it when only one report needs the data.

Microsoft Learn covers the definition well. This guide focuses on the decisions around it: when a dataflow saves work, which features need Premium, which traps cost data, and whether to use Gen1 or Gen2.

## What are Power BI dataflows and how do they work?

A dataflow does three things in order: it extracts data from a source, transforms it with Power Query, and loads the result into cloud storage. It runs on a schedule or on demand in the Power BI service, not on your laptop.

Microsoft lists more than 80 supported data sources for dataflows. The transformation editor is Power Query Online, the same engine as **Get & Transform** in Excel and **Transform data** in Power BI Desktop, so existing [Power Query](https://www.m365.fm/entity/power-query/) skills carry over. If a source sits on a company server, an [on-premises data gateway](https://www.m365.fm/entity/on-premises-data-gateway/) carries the data to the cloud. When refresh credentials or the gateway cause trouble, see [Power BI data source credentials greyed out](https://www.m365.fm/community/u/mirko-p/blog/power-bi-data-source-credentials-greyed-out-scheduled-refresh-gateway/).

## Where does a Power BI dataflow store its data?

By default, Power BI stores dataflow data in internal storage it manages. Optionally, an admin connects a tenant-level Azure Data Lake Storage Gen2 account, or a workspace owner brings their own ADLS Gen2 account.

In your own storage account, Power BI writes the data in the Common Data Model (CDM) format: a model.json file with metadata, snapshots of previous versions, and a folder per table. Other Azure services can then read the same files. Two details matter before you switch: the ADLS Gen2 setting only affects Dataflow Gen1, and there is no automatic way back once a workspace uses your storage.

## Power BI dataflow vs semantic model: what's the difference?

A dataflow prepares the data, a semantic model defines relationships and measures, and a report visualizes the model. A dataflow replaces neither of the other two.

Picture three teams that need the same sales table. Without a dataflow, each [semantic model](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-semantic-model-in-fabric-and-the-basics/) repeats the cleanup and connects to the source on its own. With a dataflow, the cleanup runs once and all three models import the clean table. Microsoft lists these benefits: reusable transformation logic, a single source of truth, and less load on source systems, because report creators no longer need direct access to the source.

## When should you use a Power BI dataflow?

Use a dataflow when the shared part of your data preparation is the expensive part. It adds a refresh schedule, an owner and one more thing that can fail, so the reuse has to outweigh that overhead.

| Situation | Use a dataflow? | Why |
|---|---|---|
| Two or more semantic models clean the same source the same way | Yes | One definition, one refresh, consistent numbers |
| Analysts shouldn't get direct access to the source system | Yes | Expose curated tables instead of credentials |
| A slow source is hit by many report refreshes | Yes | One dataflow refresh replaces many source pulls |
| One person, one report | No | Clean inside the report, no extra layer |
| Two reports share a few trivial columns | Usually no | The extra hop costs more than it saves |
| Enterprise warehouse with deep history and audit needs | Usually no | A lakehouse or warehouse fits better |

My rule of thumb: build a dataflow when two or more semantic models need the same expensive cleanup. A quick test is whether two people would be annoyed if the clean table changed. If so, the table is truly shared, and a dataflow is a good home for it.

## Which dataflow features need Power BI Premium?

Basic dataflows work with Power BI Pro, Premium Per User and Premium. Dataflows don't need their own license; creating and running them is bundled with Power BI, Power Apps and Dynamics 365 Customer Insights licenses.

These Gen1 features require Premium, meaning a Premium capacity or PPU:

- **Linked tables:** reference tables from another dataflow, read-only
- **Computed tables:** in-storage calculations on existing dataflow tables
- **Incremental refresh:** load only new data instead of everything
- **Enhanced compute engine:** faster processing of supported operations on linked and computed tables
- **DirectQuery to a dataflow:** query without importing a copy

Refresh timeouts also depend on capacity. On shared capacity, a table gets 2 hours and a whole dataflow 3 hours. On Premium, the limit is 24 hours. Refreshing more than 10 dataflows across workspaces requires Premium.

## What are the common Power BI dataflow pitfalls?

Most dataflow problems come from ownership, schema changes and missing backups, not from Power Query itself.

- **No My Workspace:** dataflows only exist in shared workspaces.
- **Owner-only editing:** only the owner can modify a dataflow. After a Gen1 ownership transfer, data source connections become invalid until the new owner reauthenticates or remaps the gateway.
- **No recycle bin:** deleted dataflows can't be recovered. Export the JSON definition or use your own ADLS Gen2 storage as a backup.
- **Silent data drops:** modifying the schema, or switching between incremental and full refresh, drops all stored data until the next refresh.
- **Downstream breaks:** new or renamed columns aren't picked up by semantic models automatically; refresh in Desktop and republish.
- **PPU visibility:** data refreshed in a PPU context isn't visible to non-PPU users.

My recommendation: give every production dataflow a named backup owner and a scheduled JSON export before the first report depends on it.

## Dataflow Gen1 vs Gen2: which should you use?

Use Gen2 if your workspaces run on Fabric or Premium capacity. Microsoft states that Power BI Dataflow Gen1 is in a legacy state, receives no new features, and recommends [Dataflow Gen2](https://www.m365.fm/entity/dataflow-gen2/) for Premium customers with Fabric access.

Gen2 writes to data destinations such as a Fabric lakehouse, warehouse, eventhouse or Azure SQL Database, can run inside pipelines, and offers Copilot for Data Factory. It is not a strict superset: DirectQuery to a dataflow exists in Gen1 only, and Microsoft suggests connecting to the destination tables instead. Pro and PPU customers can keep using Gen1, which remains supported. For an end-to-end Gen2 example, see [Clean Excel data with Dataflow Gen2](https://www.m365.fm/community/u/mirko-p/blog/clean-excel-data-with-dataflow-gen2/).

## Sources

- [What are dataflows? (Power Query, Microsoft Learn)](https://learn.microsoft.com/en-us/power-query/dataflows/overview-dataflows-across-power-platform-dynamics-365)
- [Creating and using dataflows in Power BI](https://learn.microsoft.com/en-us/power-bi/service-dataflows-create-use)
- [Introduction to dataflows and self-service data prep](https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-introduction-self-service)
- [Premium features of dataflows](https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-fabric-capacity-features)
- [Dataflows considerations and limitations](https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-features-limitations)
- [Dataflows best practices](https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-best-practices)
- [Configure dataflow storage to use Azure Data Lake Gen 2](https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-azure-data-lake-storage-integration)
- [Upgrade from Dataflow Gen1 to Dataflow Gen2](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-migrate-from-dataflow-gen1)
