---
title: "Medallion Architecture in Fabric: Layers, Workspaces, Setup"
summary: "Medallion architecture in Fabric means bronze, silver and gold layers in OneLake. See what belongs in each, how to split workspaces and where to start."
status: approved
publish: true
author: mirko-p
date: 2026-12-26
render: v2
topics: [medallion-architecture, fabric-lakehouse, fabric-workspace, onelake-shortcuts, direct-lake, fabric]
video: "-G86BjnOxtI"
video_title: "Microsoft Fabric: The End of Data Fragmentation"
video_date: 2026-12-25
keypoints:
  - "Medallion architecture is Microsoft's recommended design approach for Fabric: bronze keeps raw data, silver cleans it, gold shapes it for reports."
  - "Microsoft recommends creating each lakehouse in its own workspace instead of keeping all layers in one workspace."
  - "Microsoft documents two patterns: lakehouses for all three layers, or bronze and silver lakehouses with a gold warehouse."
  - "Shortcuts let bronze reference data in OneLake, ADLS Gen2, Amazon S3 or Google Cloud Storage without copying it."
  - "Materialized lake views define the steps between layers in SQL and can drop bad rows or stop the refresh."
  - "Deployment pipelines move lakehouse metadata between stages. They never copy or overwrite the data in tables or files."
faq:
  - q: "Do I need all three medallion layers in Fabric?"
    a: "Not for every dataset. My rule of thumb: keep bronze and gold for anything you report on, and add silver as soon as two sources must be joined or two teams reuse the same cleaned table. Skipping bronze is the expensive shortcut, because you can't reprocess data you no longer have."
  - q: "Can all three layers live in one Fabric lakehouse?"
    a: "Yes. A single lakehouse with bronze, silver and gold schemas is the simplest option in Microsoft's training material and suits small teams or early projects. Schemas can already have different access permissions per layer. Separate lakehouses add clearer separation, and separate workspaces give the strongest isolation."
  - q: "Should bronze tables be partitioned?"
    a: "Microsoft calls partitioning in bronze acceptable but discourages it for new implementations. For silver and gold tables it recommends Liquid Clustering instead of partitioning."
  - q: "Does moving a lakehouse from dev to prod copy the data?"
    a: "No. Deployment pipelines track lakehouse metadata such as the name and shortcuts, not tables. By default the first deployment creates a new, empty lakehouse in the target workspace, so each stage needs its own load."
  - q: "Where do business rules belong in a medallion architecture?"
    a: "Put them in gold or in the semantic model. Silver should hold validated facts that any team can reuse, such as clean order lines. A definition like net revenue or active customer is a business decision, so keep it in one visible place."
---

Medallion architecture in Fabric is a design pattern that organizes OneLake data into three layers, usually lakehouses. Bronze stores data exactly as it arrives, silver cleans it, and gold shapes it for reports. Microsoft recommends giving each lakehouse its own workspace, but one lakehouse with three schemas is enough for a proof of concept.

## What are the bronze, silver and gold layers in Fabric?

The [medallion architecture](https://www.m365.fm/entity/medallion-architecture/) sorts data by quality, and each layer has one job.

| | Bronze | Silver | Gold |
|---|---|---|---|
| Question it answers | What arrived? | What is valid? | What does it mean? |
| Allowed changes | None | Fix errors, standardize formats, remove duplicates | Aggregate and model for reporting |
| Format | Original format, Parquet or Delta | Delta tables | Delta tables, often a star schema |
| Fabric item | Lakehouse | Lakehouse | Lakehouse or warehouse |
| Typical reader | Data engineers | Data engineers and analysts | Report builders and business users |

The "question" and "typical reader" rows are my own shorthand. The rest follows Microsoft's guidance.

My rule of thumb: if a rule would still be true in another department, it belongs in silver. If a department head could change it next quarter, it belongs in gold.

## Should you use one lakehouse or one workspace per layer?

Use one workspace per layer if different people own the layers or you need strict access control. Microsoft's architecture guidance recommends a separate workspace for each lakehouse because it gives you more control at the layer level.

Microsoft's training material describes three layouts:

| Layout | Fits when | What you give up |
|---|---|---|
| One lakehouse with bronze, silver and gold schemas | Small team, early project | Workspace-level separation |
| Separate lakehouses, same workspace | You want clearer separation and permissions per lakehouse | Workspace roles still span all layers |
| Separate workspaces | Regulated data, separate owners | More items and deployments to manage |

Workspace roles explain why the split matters. Admins, Members and Contributors can read and write lakehouse data across the whole workspace. A Contributor who only builds gold tables can also change bronze if both sit in the same workspace.

My recommendation: start with one lakehouse and three schemas for a proof of concept. Before the first report goes to a real audience, move bronze and silver into workspaces that report builders can't edit.

## How do you set up a medallion architecture in Fabric?

Build one data path from source to report first, then repeat it. Choose one source and one report that somebody already needs.

1. **Create the layers.** Create the workspaces and lakehouses, or one schema-enabled lakehouse for a small start.
2. **Land raw data in bronze.** Create a shortcut if the source supports it, such as OneLake, ADLS Gen2, Azure Blob Storage, Amazon S3, Google Cloud Storage or Dataverse. Use a pipeline, dataflow or notebook for other sources.
3. **Build silver.** Set data types, remove duplicates and reject invalid rows. Dataflow Gen2 suits low-code teams, notebooks suit complex logic, and materialized lake views suit logic you can write in SQL.
4. **Build gold.** Create fact and dimension tables. The [star schema vs flat table comparison](https://www.m365.fm/community/u/mirko-p/blog/power-bi-star-schema-vs-flat-table/) explains why this shape works well in Power BI.
5. **Connect Power BI.** [Direct Lake](https://www.m365.fm/entity/direct-lake/) reads the Delta tables in OneLake without an import copy. Microsoft calls it ideal for the gold layer.
6. **Break it on purpose.** Load a file with missing keys and wrong dates. If the bad rows reach the report, silver isn't finished.

## How do you structure Fabric workspaces for several teams?

Separate the shared platform from the business domains. For large or decentralized data estates, Microsoft suggests a data mesh: create Fabric domains such as sales or HR, then set up medallion layers inside each domain.

For midsize companies, I prefer a lighter variant:

1. **Platform workspaces** hold bronze and silver. One data team owns them.
2. **Domain workspaces** hold gold. Sales, finance and HR build their own models there.
3. **[OneLake shortcuts](https://www.m365.fm/entity/onelake-shortcuts/)** connect the two, so domains read silver tables without copying them.

Check two details before you rely on shortcuts:

- An internal shortcut normally uses the identity of the person who queries it. That person needs read permission on the silver table, not just on the shortcut. Direct Lake on SQL and T-SQL in delegated identity mode use the item owner's identity instead.
- A shortcut isn't automatically read-only. If a user has write permission on the target, deleting a file inside the shortcut deletes the original.

Assign workspace roles to Microsoft Entra groups. Name workspaces by domain, layer and stage, for example `sales-gold-prod`.

## How do you keep bad data out of silver and gold?

Turn each rule into a check that runs with every load. Materialized lake views have this built in. You define a constraint in the view and choose what happens when a row violates it:

- `ON MISMATCH DROP` removes the bad rows and continues. The lineage view shows how many rows were dropped.
- `ON MISMATCH FAIL` stops the refresh at the first violation. This is the default.

For example, this view drops orders without a customer (adapted from the syntax on Microsoft Learn, not executed):

```sql
CREATE MATERIALIZED LAKE VIEW silver.orders_clean
(CONSTRAINT has_customer CHECK (customerID IS NOT NULL) ON MISMATCH DROP)
AS
SELECT orderID, customerID, orderDate
FROM bronze.orders;
```

Microsoft announced general availability of materialized lake views in March 2026. Authoring them in PySpark is still marked as preview.

My recommendation: use FAIL for keys and amounts, because a wrong total is worse than a late one. Use DROP for less critical rules, and have someone review the dropped-row count. If one view defines both actions, FAIL takes precedence.

These constraints check one row at a time. Duplicate keys need a separate check on the whole column.

## Should gold be a lakehouse or a warehouse?

Choose by the skills of the people who maintain gold. Microsoft documents both patterns and bases the choice on preference and team expertise:

- **Gold as a lakehouse:** fits teams that work in Spark. Business users query it through the SQL analytics endpoint.
- **Gold as a warehouse:** fits teams that work in T-SQL. Business users connect to the warehouse endpoint.

Either way, all engines work on the same copy in OneLake. The [data warehouse vs data lake vs lakehouse guide](https://www.m365.fm/community/u/mirko-p/blog/data-warehouse-vs-data-lake-vs-lakehouse/) covers the differences in detail.

## Which mistakes break a medallion architecture?

I would look for these four first:

- **Cleaning in bronze.** You lose the original and can't reprocess it after a mistake.
- **KPI logic in silver.** Two teams then inherit a definition they never agreed on.
- **Copies instead of shortcuts.** Every extra copy of silver can drift from the original.
- **Expecting deployment to move data.** Deployment pipelines carry over lakehouse metadata only, so production needs its own load. The [Fabric CI/CD comparison](https://www.m365.fm/community/u/mirko-p/blog/fabric-ci-cd-github-vs-azure-devops-vs-deployment-pipelines/) covers the release options.

As a final test, pick one number in a gold report and trace it back to the bronze record it came from. If you can do that in a few minutes, the architecture works.

## Sources

- [Implement medallion lakehouse architecture in Fabric](https://learn.microsoft.com/fabric/onelake/onelake-medallion-lakehouse-architecture)
- [Implement a medallion architecture in Fabric (training)](https://learn.microsoft.com/en-us/training/modules/describe-medallion-architecture/3-implement-medallion-archecture-fabric)
- [Roles in workspaces in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces)
- [OneLake shortcuts](https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts)
- [Data quality in materialized lake views](https://learn.microsoft.com/en-us/fabric/data-engineering/materialized-lake-views/data-quality)
- [Materialized Lake Views in Microsoft Fabric: Generally Available](https://community.fabric.microsoft.com/t5/Fabric-Updates-Blog/Materialized-Lake-Views-in-Microsoft-Fabric-Generally-Available/ba-p/5172223)
- [Lakehouse deployment pipelines and git integration](https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-git-deployment-pipelines)
- [Direct Lake overview](https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview)
