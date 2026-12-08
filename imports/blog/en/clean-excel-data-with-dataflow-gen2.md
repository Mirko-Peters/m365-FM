---
title: "Clean Excel Data With Dataflow Gen2: Automate It in Fabric"
summary: "Clean Excel data with Dataflow Gen2 by saving Power Query steps once, loading the result to a Fabric table and refreshing it on a schedule, not by hand."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [dataflow-gen2, power-query, fabric-lakehouse, fabric-warehouse, fabric-capacity]
video: qxbp582rDz8
video_title: "Stop Cleaning Excel Manually! Microsoft Fabric Dataflows Gen2"
video_date: 2026-11-25
keypoints:
  - "Dataflow Gen2 connects to an Excel workbook with the Excel connector, records every cleanup action as an applied Power Query step and reruns them on each refresh."
  - "Power Query Online can't open password-protected Excel files or files encrypted by a sensitivity label other than Public or Non-Business."
  - "Legacy .xls and .xlsb workbooks need the ACE OLEDB provider, which only works through an on-premises data gateway."
  - "Loading into a Fabric Warehouse requires staging and, currently, a warehouse in the same workspace as the dataflow."
  - "Dataflow Gen2 (CI/CD) standard compute costs 12 CU per second for the first 10 minutes of each query and 1.5 CU per second after that."
  - "Since April 2026 all new Dataflow Gen2 items are created with CI/CD and Git integration support."
faq:
  - q: "Can Dataflow Gen2 handle an Excel file whose name changes every week?"
    a: "The Excel connector reads the workbook path you provide, so a new file name means a new path. Keep the export at a fixed path and overwrite it, or point the dataflow at a folder and filter to the latest file in Power Query. Test the pattern before you schedule it."
  - q: "Why does my Excel query turn dates into text after promoting headers?"
    a: "Microsoft documents that the useHeaders option of Excel.Workbook converts numbers and dates to text using the current culture. It recommends using Table.PromoteHeaders instead. Promote headers as a separate step, then set the data types explicitly."
  - q: "Will the dataflow keep relationships and measures I added to the destination table?"
    a: "Not with automatic settings. When automatic settings are on, the table is dropped and recreated on every refresh, which can remove relationships or measures added earlier. Map to an existing table with manual settings if you need to keep them."
  - q: "Do I need a Fabric capacity to run Dataflow Gen2?"
    a: "Yes. Microsoft states that Dataflow Gen2 requires a Fabric capacity, a Fabric trial capacity or a Power BI Premium capacity. A Pro workspace alone isn't enough."
  - q: "What happens to staged data if I turn staging off?"
    a: "Microsoft says that when you disable staging and refresh, the staged data is garbage collected after 30 days. Deleting the dataflow removes its staged data directly. Don't touch the staging items yourself, as direct access isn't supported."
---

To clean Excel data with Dataflow Gen2, connect to the workbook once, record each fix as a Power Query step, pick a Fabric destination such as a lakehouse table, publish and schedule a refresh. The dataflow then repeats the same cleanup on every new export, so nobody fixes dates, blank rows and renamed columns by hand on Monday morning.

The hard part isn't the editor. It's the decisions around it: which file formats work, where the table lands, whether staging is on, and what each output query costs in capacity.

## What does Dataflow Gen2 do with a messy Excel export?

Dataflow Gen2 is the Power Query-based, low-code data preparation item in Microsoft Fabric Data Factory. It reads a source, applies saved transformation steps and writes the result to a destination you choose.

Every action you take in the editor, such as removing a column, filtering rows, changing a type or merging two tables, lands in the **Applied steps** list. Under the hood Power Query writes M code, so each click becomes a readable step. On the next refresh the dataflow runs the same steps against the new file. If the file changes so much that a step can't run, for example a column disappeared, the refresh fails rather than quietly loading wrong numbers. My view: that failure is a feature, because a broken refresh is easier to fix than a report nobody noticed was wrong.

If you know [Power Query in Excel](https://www.m365.fm/community/u/mirko-p/blog/power-query-in-excel-how-to-use/), the transformations are the same. What changes is where the result goes and who can reuse it.

## How do you clean Excel data with Dataflow Gen2 step by step?

Create a dataflow in your workspace, select **Get data**, choose **Excel workbook**, provide the path and select **Transform Data** to open the Power Query editor. The connector supports import only.

1. In your workspace, create a new Dataflow Gen2 item.
2. Select **Get data**, search for the connector and pick **Excel workbook**.
3. Provide the path to the workbook. For files on a network share, use the fully qualified name, for example `\\ServerName.domain.com\FolderName\File.xlsx`. Microsoft warns that short names can cause refresh failures after publishing.
4. Select an on-premises data gateway if the file needs one, then sign in.
5. In **Navigator**, pick the sheet or table and select **Transform Data**.
6. Add the cleanup steps: remove empty rows, promote the header row, rename drifting columns, set data types, filter out test accounts and remove columns nobody uses.
7. Set a data destination for each output query, publish, and schedule the refresh.

Typical Excel problems map to these Power Query steps:

| Problem in the export | Power Query step |
|---|---|
| Empty rows between blocks | **Remove rows** > **Remove blank rows** |
| Header row not in row one | **Remove rows** > **Remove top rows**, then **Use first row as headers** |
| Extra spaces in text | **Format** > **Trim** |
| Numbers or dates stored as text | **Data type**, set explicitly per column |
| Months spread across columns | **Unpivot columns** |
| Columns nobody uses | **Remove columns** |

My rule of thumb for step 6: promote headers with `Table.PromoteHeaders` and set types explicitly. Microsoft notes that the `useHeaders` option of `Excel.Workbook` converts numbers and dates to text using the current culture.

## Which Excel files can't Dataflow Gen2 read?

Power Query Online can't open password-protected workbooks or encrypted ones. A file carrying a sensitivity label other than Public or Non-Business is encrypted, so it fails too.

Legacy `.xls` and `.xlsb` files need the Access Database Engine OLEDB (ACE) provider. ACE can't be installed in cloud services, so these files only work through a gateway that has ACE installed. My recommendation: ask the source team to export `.xlsx` before you build anything else.

## Where should the cleaned Excel data land in Fabric?

Pick the destination by who uses the table next. A Fabric lakehouse table suits shared use across Fabric workloads, a warehouse suits SQL-first reporting teams, and external targets suit systems outside Fabric.

Microsoft lists these destinations: Azure SQL database, Azure Data Explorer, Azure Data Lake Gen2, Fabric Lakehouse Tables and Files, Fabric Warehouse, Fabric KQL database, Fabric SQL database, SharePoint Files, Snowflake and PostgreSQL. Destinations apply only to tabular queries, not to functions or lists.

| Decision | Lakehouse table | Warehouse |
|---|---|---|
| Staging | Off by default | Required for every query that loads to it |
| Workspace | No same-workspace rule documented | Currently only the same workspace as the dataflow |
| Schema on publish (replace) | Dynamic or fixed | Fixed only |
| Automatic settings | Supported | Not supported |
| Best for | Shared table for notebooks, SQL endpoint, semantic models | SQL-centric reporting teams |

Automatic settings use **replace**, managed mapping and drop-and-recreate. That handles drifting columns, but it also removes relationships or measures someone added to the table. **Append** adds each refresh to existing rows, and schema changes aren't possible with it. The [Fabric lakehouse](https://www.m365.fm/entity/fabric-lakehouse/) is the safe default for most Excel cleanup jobs.

## Should you turn staging on or off for Excel queries?

Leave the default unless a test shows a gain. Microsoft says staging is most useful when transformations don't fold to the source or when heavy joins, group-bys and filters should run on Fabric compute.

Query folding means Power Query hands steps back to the source, such as SQL Server, to run there. An Excel file can't run your filters, so the work happens in the mashup engine or, with staging, on the Lakehouse or Warehouse SQL engine. Staging writes to the system items **DataflowsStagingLakehouse** and **DataflowsStagingWarehouse**. Microsoft strongly advises not to access or modify their data, so leave them alone.

## How much capacity does a Dataflow Gen2 refresh use?

Dataflow Gen2 (CI/CD) standard compute is billed per query: 12 CU per second for the first 10 minutes, then 1.5 CU per second. Older non-CI/CD items pay a flat 16 CU per second. High-scale compute with staging costs 6 CU per second, and fast copy 1.5 CU per second.

A query that runs three minutes therefore uses 2,160 CU seconds. Ten output queries that each read the same workbook multiply that. My recommendation: build one base query that reads and cleans the workbook, then create query references for each output table, and keep intermediate queries from loading anywhere. If refreshes collide with other workloads, read [how to prevent Fabric capacity throttling](https://www.m365.fm/community/u/mirko-p/blog/prevent-fabric-capacity-throttling-and-smoothing-overages/).

Since April 2026, every new [Dataflow Gen2](https://www.m365.fm/entity/dataflow-gen2/) is created with CI/CD and Git integration support. Existing classic items keep working and can be converted with **Save As**.

## When is Dataflow Gen2 the wrong tool?

When the job becomes orchestration or heavy code. Use a pipeline to chain copy, wait, stored procedure and refresh steps with dependencies, and a notebook for large window functions, slowly changing dimensions or custom Python. A dataflow can still be one activity inside that pipeline.

## How do you check the cleaned data before others use it?

Before others rely on the table, compare row counts with the source, check totals the business already knows, and watch a few scheduled runs in the Monitoring hub and refresh history. Name queries for what they do, such as `sales_source_clean`, not `Query1`.

## Sources

- [Excel connector in Dataflow Gen2 (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/connector-excel-dataflows)
- [Dataflow Gen2 data destinations and managed settings (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-data-destinations-and-managed-settings)
- [Dataflow Gen2 staged data options (Microsoft Learn)](https://learn.microsoft.com/fabric/data-factory/dataflow-gen2-staged-data-options)
- [Data in staging items (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/data-in-staging-items)
- [Dataflow Gen2 pricing (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/pricing-dataflows-gen2)
- [What is Dataflow Gen2? (Microsoft Learn)](https://learn.microsoft.com/fabric/data-factory/dataflows-gen2-overview)
