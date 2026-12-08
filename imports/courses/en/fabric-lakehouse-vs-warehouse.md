# SEO metadata

| Field | Value |
|---|---|
| Meta title | Fabric Lakehouse vs Warehouse: How to Choose (44 characters) |
| Meta description | Lakehouse or warehouse in Microsoft Fabric? Delta tables, the SQL analytics endpoint, transactions, security and a decision path, as of December 2026. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-lakehouse-vs-warehouse/` |
| Main keyword | Fabric lakehouse vs warehouse |
| Search intent | Decision: "Should my team build a lakehouse or a warehouse in Fabric, and what can the SQL analytics endpoint do so we maybe need neither twice?" Audience: data engineers, SQL developers and BI developers starting a Fabric project |
| Secondary keywords | Fabric Data Warehouse, Fabric lakehouse, SQL analytics endpoint, Delta tables Fabric, medallion architecture Fabric, multi-table transactions, metadata sync, T-SQL in Fabric, warehouse vs lakehouse vs data lake |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3,823 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Fabric lakehouse vs warehouse which to choose". Page one is dominated by Microsoft Learn's decision guide (in several locales), the "choose a data store" guide and a Learn training module, followed by Redgate Simple Talk ("Fabric Lakehouse vs Warehouse: How to Choose"), Fabric Community threads and many LinkedIn posts with the same three-question flowchart.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn decision guide | official, three decision questions, capability table | no failure modes, no metadata sync delay, no security differences between engines |
| Microsoft Learn "choose a data store" | wider view including eventhouse and SQL database | lakehouse versus warehouse only a few lines |
| Redgate Simple Talk | practitioner tone, examples | partly older (default semantic models, preview features) |
| LinkedIn posts and forum threads | quick rules of thumb | copy the same flowchart, no sources, often outdated |

**Gaps this article fills:** Most pages stop at "Spark means lakehouse, T-SQL means warehouse". This article explains why both items share one storage format and one SQL engine, what the read-only SQL analytics endpoint really can and cannot do, where security rules apply and where they do not, how metadata sync can make fresh data look stale, and how to combine both in a medallion design. It closes with a decision path, a worked example and the common mistakes. Shortcuts and mirroring were the previous unit and SQL database in Fabric is the next, so both are only linked.

---

# Fabric Lakehouse vs Warehouse: Delta Tables, the SQL Endpoint and How to Choose

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** In Microsoft Fabric, a lakehouse and a warehouse both store data as Delta tables in OneLake and both use the same SQL engine [1]. Choose the **lakehouse** when your team develops with Spark (Python, Scala, Spark SQL, R), when you have unstructured or mixed data, or when you are not sure yet. Choose the **warehouse** when your team works in T-SQL, needs multi-table transactions and only has structured data [1]. Every lakehouse automatically gets a read-only SQL analytics endpoint, so many teams need only a lakehouse for reporting, and add a warehouse when they need T-SQL writes [3][4].

> **Key takeaways**
> - Microsoft's decision guide uses three questions: development approach, multi-table transactions and data type [1].
> - Both items write open Delta tables (Parquet files plus a transaction log) to OneLake, so Spark, T-SQL and Power BI read the same files without copies [1][7].
> - The lakehouse SQL analytics endpoint is read-only for data. You can create views, functions, stored procedures and SQL permissions on it, but no `INSERT`, `UPDATE` or `DELETE` [4].
> - SQL security on the endpoint applies only to queries through the endpoint, not to Spark or other paths [4].
> - The warehouse offers full DDL and DML with ACID transactions across tables, using table-level locking [1][6].
> - New lakehouse data can look missing in SQL until metadata sync catches up; new metadata sync and a manual refresh fix that [5].
> - Microsoft recommends the medallion architecture (bronze, silver, gold) and explicitly allows a lakehouse for bronze and silver with a warehouse for gold [8].

> **About this unit:** This is unit 4 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [shortcuts and mirroring](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-shortcuts-mirroring/), the ways to get data into OneLake without copying. This unit is about where curated data should live once it is there. The next unit covers [SQL database in Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-sql-database/) for operational data.

## Warehouse, data lake, lakehouse: the one question behind all three

The first video in this unit, "Data Warehouse vs Lake vs Lakehouse: Which One Do You Need?", explains the three patterns with one question: how much cleaning and structuring happens *before* data is stored, and how much is left for later?

- A **data warehouse** applies structure on the way in ("schema on write"). Data is cleaned, typed and sorted into tables before anyone can query it. Queries are fast and the numbers are easy to trust, but every new column or source means rework. Free text, images and audio do not fit well.
- A **data lake** stores everything raw and cheaply and applies structure when someone reads it ("schema on read"). Storage and compute are separate, which made lakes the default for machine learning and archives. Without labels and catalogs, the lake turns into a "data swamp": three versions of the customer list and nobody knows which is right. The video also points out that classic lakes lack transactions and row-level control.
- A **lakehouse** puts warehouse discipline on top of lake storage. An open table format such as Delta Lake adds the guarantees a database gives: all-or-nothing writes, enforced schemas and a version history you can go back to.

That last point is what Fabric builds on. Microsoft describes Delta Lake as two elements: **Parquet files**, a columnar storage format for analytics, and a **transaction log** that records every change and enables ACID guarantees [7]. OneLake stores all data as Delta Parquet by default [7], and Fabric adds V-Order, a write optimization that reorganizes data for faster reads across all engines [7].

The video makes two claims we could not verify against a primary source in this session: a Gartner forecast that "80% of data lakes" would fall short, and the date of the blog post that coined "data lake". Treat them as background color, not as facts to quote.

## What Fabric actually gives you: two items, one storage layer

Open a Fabric workspace and you can create a **Lakehouse** and a **Warehouse** side by side. Microsoft's decision guide sums up the relationship: both store data in Delta Lake format in OneLake and share the same SQL engine, "but they suit different development styles, data types, and workloads" [1].

### The lakehouse

A lakehouse "combines the scalability of a data lake with the querying capabilities of a warehouse" [3]. It has two top-level folders [3]:

- **Tables** for managed Delta tables. Put Delta data here and Fabric validates it, extracts column names and types, and registers it as a table automatically, with no `CREATE TABLE` needed.
- **Files** for unstructured or non-Delta data: CSV, JSON, images, PDFs, raw exports.

You load and transform data with notebooks, pipelines, Dataflows Gen2, Spark job definitions and shortcuts [3]. You can query it with Spark SQL right in the Lakehouse explorer, and the **Analyze data with** menu opens the SQL analytics endpoint, an eventhouse endpoint or a notebook [3].

One limit to know: for lakehouses without schemas, the metadata size is capped at 10 GB, and Microsoft recommends schema-enabled lakehouses or splitting when you approach it [3].

### The warehouse

Fabric Data Warehouse is "an enterprise scale relational warehouse on a data lake foundation" [2]. It is developed primarily with T-SQL and offers full multi-table ACID transactions, materialized views, functions and stored procedures [2]. You load it with `COPY INTO`, pipelines, dataflows or cross-database T-SQL such as `CREATE TABLE AS SELECT`, `INSERT ... SELECT` and `SELECT INTO` [2]. Microsoft names star or snowflake schemas, curated corporate data marts and governed semantic models for BI as the ideal use cases [2]. Storage and compute are separated, and workload management is autonomous, with no knobs to tune [2].

The warehouse also writes Delta tables to OneLake. That means a Spark notebook in a lakehouse can read warehouse tables through a shortcut, which is exactly the "one copy" idea from the previous units.

### The SQL analytics endpoint

Every lakehouse automatically gets a SQL analytics endpoint, with nothing to set up [4]. It runs on the same engine as the warehouse. Mirrored databases, SQL databases and other items get one too [4]. The endpoint is the reason many teams do not need a warehouse at first.

What you **can** do through the endpoint [4]:

- Run `SELECT` queries in T-SQL against every Delta table in the Tables folder, including tables reached through shortcuts.
- Create views, functions and stored procedures to hold business logic.
- Apply SQL granular permissions, including row-level and object-level security.
- Connect Power BI semantic models through the TDS endpoint.
- Join tables across lakehouses and warehouses with three-part names.

What you **cannot** do [4]:

- Insert, update or delete data. "To modify data, switch to the lakehouse and use Apache Spark."
- See Delta tables outside the Tables folder, or Parquet and CSV files in Files.
- See external Delta tables created with Spark code unless you add a shortcut in Tables.

The second video in this unit, "Microsoft Fabric Explained: OneLake, Lakehouse vs Warehouse & Why Delta", covers this same architecture. One detail that may be outdated in older Fabric videos: when you created a lakehouse, Fabric used to create a default semantic model automatically. That stopped on September 5, 2025, and existing default models were decoupled into normal semantic models by November 30, 2025 [3]. Today you create the semantic model yourself, which is the topic of [unit 10](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model/).

## Lakehouse vs warehouse at a glance

The table combines Microsoft's decision guide and the product pages, as of December 2026.

| Criterion | Lakehouse (with SQL analytics endpoint) | Warehouse |
|---|---|---|
| Primary development tool | Apache Spark: Python, Scala, Spark SQL, R [3] | T-SQL [1] |
| Data types | Structured, semi-structured, unstructured [1] | Structured [1] |
| Multi-table transactions | No [3] | Yes, full ACID [1][6] |
| Delta tables | Spark reads and writes; endpoint reads only [1] | Reads and writes [1] |
| T-SQL support | Full queries, no DML, limited DDL (views, table-valued functions) [1] | Full DQL, DML and DDL [1] |
| Data loading | Spark, pipelines, dataflows, shortcuts [1] | `COPY INTO`, `INSERT`, `CTAS`, pipelines, dataflows [1] |
| Typical personas | Data engineers, data scientists [10] | Warehouse developers, data architects, SQL developers [10] |
| Best for | Data engineering, data science, medallion layers, staging, archive [1][3] | Enterprise and departmental warehousing, SQL-first BI, dimensional models [1][2] |
| Storage | Delta in OneLake [1] | Delta in OneLake [1] |

## How to choose: a decision path

Microsoft's guide starts with three questions [1]. We add three practical ones that often decide real projects.

**Microsoft's questions:**

1. **How do you want to develop?** Spark: lakehouse. T-SQL: warehouse.
2. **Do you need multi-table transactions?** Yes: warehouse. No: lakehouse.
3. **What data do you analyze?** Unstructured and structured, or not sure: lakehouse. Structured only: warehouse.

**Our additional questions:**

4. **Who writes the data, and who only reads it?** If the writers are Spark engineers and the SQL people only read, a lakehouse with its endpoint is enough. That is Microsoft's own "Rob" scenario: a mixed team where T-SQL users only consume [10].
5. **Is there existing T-SQL code to migrate?** Stored procedures that update several tables need the warehouse. Microsoft's "Susan" scenario notes that most existing SQL Server warehouse code works in Fabric Data Warehouse [10], and the Migration Assistant supports Azure Synapse Analytics, SQL Server and Teradata [2].
6. **Do you need operational transactions with enforced foreign keys and high concurrency?** Then neither is the right home. Use SQL database in Fabric, covered in the [next unit](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-sql-database/) [10].

Microsoft adds a reassuring point: you can always add the other item later, and both use the same SQL engine for T-SQL queries [2].

## Transactions, locking and constraints

The phrase "multi-table transactions" decides many projects, so it helps to see what it means in practice.

In the warehouse you can wrap changes in `BEGIN TRAN` and `COMMIT TRAN`. If a purchase order update touches three tables, readers either see all three changes or none [6]. Schema changes such as several `ALTER TABLE` statements can run as one atomic unit and roll back together [6]. Transactions can span warehouses in the same workspace and can read from a lakehouse's SQL analytics endpoint [6].

Two details matter for design:

- **Table-level locking.** The warehouse locks the whole table, whether a statement touches one row or many [6]. Many small concurrent updates to the same table will queue. That is fine for batch loads and a poor fit for application-style writes.
- **Constraints are not enforced.** Primary key, unique and foreign key constraints are added with the `NOT ENFORCED` keyword [6]. They help the optimizer and documentation, but your load process must keep keys clean.

In a lakehouse, each Delta table write is atomic on its own, because of the Delta transaction log [7]. What you do not get is one commit across several tables [3]. Spark pipelines usually handle this with idempotent loads and a final "publish" step.

## Security: where your rules apply

- **SQL analytics endpoint security is endpoint-only.** Rules you set there, including row-level and object-level security, apply when data is read through the endpoint. They do not apply when the same data is read through Spark or other tools [4]. Users with workspace access can still reach the files through those other paths, so you also need [workspace roles and item permissions](https://www.m365.fm/entity/fabric-workspace/) or OneLake security [4].
- **Warehouse security** uses the same SQL permission model, and because the warehouse is the only writer, one rule set covers SQL users. It has the same gap: SQL permissions don't apply to the Delta files underneath. Workspace Admins, Members and Contributors, and anyone you share the warehouse with **Read all data using Apache Spark** (ReadAll), can read those files in OneLake without SQL filters [12]. Grant ReadAll only to people who may see every row.
- **Semantic model security** in Power BI is a separate layer again, covered in [unit 14 on row-level security](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-row-level-security/).

Practical rule: if business users should only ever see curated data with row filters, give them access to a gold warehouse or a semantic model, not to the lakehouse workspace.

## Metadata sync: why new data can look missing

The SQL analytics endpoint reads the Delta logs in the `/Tables` folder and keeps its SQL metadata up to date in the background. It discovers new tables, picks up data changes and detects schema changes [5]. Usually that is invisible. Sometimes a notebook writes new rows and a report built on the endpoint still shows yesterday.

What to know as of December 2026 [5]:

- **New metadata sync** keeps data queryable "within seconds" of landing in the lakehouse. It detects schema and data changes separately and refreshes on demand when a read query finds stale data.
- You enable it per workspace in **Workspace settings** > **Data Warehouse** > **New metadata sync**. This does not upgrade existing endpoints. You check an endpoint's version in its item details (**Legacy** means V1) and upgrade existing ones with a preflight assessment and the upgrade API.
- You can refresh manually with the **Refresh** button in the endpoint's Explorer toolbar, with the refresh metadata REST API, or with `EXEC sys.sp_dw_refresh_ext_table 'dbo.tablename'` for data-only changes on one table.

Also from the endpoint limitations [4]: `varchar(max)` is only supported on endpoints with the new metadata sync, otherwise strings are truncated at 8 KB. Delta column mapping by ID is not supported, and adding a foreign key constraint between endpoint tables blocks further schema changes.

## Lakehouse and warehouse together: the medallion pattern

Microsoft calls the medallion architecture "the recommended design approach for Fabric" [8]. It has three layers:

| Layer | Content | Microsoft's guidance [8] |
|---|---|---|
| Bronze (raw) | Data exactly as it arrives, no changes allowed | Original format; shortcuts instead of copies where the source is OneLake, ADLS, S3 or Google |
| Silver (enriched) | Errors fixed, formats standardized, duplicates removed | Delta tables |
| Gold (curated) | Organized for reports and dashboards | Delta tables, often a star schema |

Microsoft describes a pattern where bronze and silver are lakehouses and gold is a data warehouse, so business users query through the warehouse [8]. That combination gives engineers Spark for the messy work and gives SQL developers transactions and full T-SQL for the curated layer. The [star schema unit](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-star-schema-modeling/) explains how to design that gold layer.

Whether gold should be a warehouse or a third lakehouse depends on the questions above. If the gold tables are rebuilt by Spark and only read with SQL, a lakehouse gold layer with its endpoint is simpler. If SQL developers maintain gold with stored procedures and multi-table loads, use a warehouse.

Cross-database queries make the mix cheap. From a warehouse you can join a lakehouse table with three-part naming, for example `ContosoLakehouse.dbo.Customer`, in the same workspace without copying data [9].

## Worked example: a sales analytics platform

*Illustrative scenario. Names and volumes are made up.*

A wholesale company wants daily sales reporting. Sources: an ERP on Azure SQL Database, web clickstream files (JSON, several GB per day) and supplier price lists in Excel. The team: two data engineers who know PySpark, one SQL developer with 15 years of stored procedures, and four Power BI report builders.

**Step 1: Bronze lakehouse.** Create `lh_bronze`. Mirror the ERP database (previous unit) and add a shortcut to the mirrored tables in Tables. Land clickstream JSON and supplier Excel files in Files with a pipeline.

**Step 2: Silver lakehouse.** Create `lh_silver` with schemas enabled. Notebooks flatten the JSON, standardize product codes, remove duplicate customers and write Delta tables such as `silver.web_sessions` and `silver.price_list`. There is no multi-table transaction requirement here; each table is reloaded independently.

**Step 3: Gold warehouse.** The SQL developer creates `wh_gold`. Stored procedures load `fact_sales`, `dim_customer`, `dim_product` and `dim_date` from silver with `INSERT ... SELECT` across databases in one transaction per load, so a failed product load never leaves facts pointing to missing products [6][9]. Primary and foreign keys are declared `NOT ENFORCED`, and the procedure checks orphan keys before commit.

**Step 4: Security.** Report builders get access only to `wh_gold` (item permissions plus SQL permissions), not to the lakehouse workspace. Engineers keep the lakehouses.

**Step 5: Freshness.** Both lakehouse endpoints use new metadata sync. Before the gold load starts, the SQL developer runs `sys.sp_dw_refresh_ext_table` on the silver SQL analytics endpoint for the tables the load reads, so silver changes from the last minutes are visible [5].

**Step 6: Reporting.** The report builders build one semantic model on the gold warehouse. Whether that model uses Direct Lake or Import is a separate decision covered in [unit 11 on Direct Lake](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/).

**Alternative:** If the SQL developer leaves and nobody maintains stored procedures, the team can rebuild gold as a third lakehouse with notebooks. Reports keep working through the SQL analytics endpoint, because the storage format does not change.

## Common mistakes and how to avoid them

| Mistake | What happens | Fix |
|---|---|---|
| Choosing by name ("we are a warehouse shop") | Spark engineers fight a T-SQL-only tool, or the reverse | Decide by who writes the data, not by tradition [1] |
| Trying `UPDATE` on the lakehouse SQL endpoint | Error, the endpoint is read-only [4] | Update with Spark, or move that layer to a warehouse |
| Saving Parquet or CSV in Files and expecting SQL access | Tables do not appear in the endpoint [3][4] | Convert to Delta and write to Tables |
| Securing only the SQL endpoint | Spark users still see all rows [4] | Combine SQL permissions with workspace roles and OneLake security |
| Relying on enforced foreign keys in the warehouse | Constraints are `NOT ENFORCED`, orphan keys slip in [6] | Add validation steps to the load |
| Many small concurrent updates in the warehouse | Table-level locks cause waits [6] | Batch the writes, or use SQL database in Fabric for operational data |
| Reports look stale after a notebook load | Legacy metadata sync has not caught up [5] | Enable new metadata sync or refresh the table |
| Building one giant schema-less lakehouse | 10 GB metadata limit blocks model publishing [3] | Use schema-enabled lakehouses and split by domain |
| Joining items across regions | Cross-region connections are not supported [11] | Keep connected items in the same region |

## Limits and licensing (as of December 2026)

- Both lakehouse and warehouse are available in Fabric capacities [1]. Compute for Spark and SQL runs on the capacity of the workspace; storage is billed as OneLake storage. Details are in the [capacity and pricing unit](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/).
- A workspace supports up to 150 warehouse and SQL analytics endpoint items combined [4].
- Warehouse and SQL analytics endpoint connections must be in the same region; cross-region connections are not supported [11].
- Fabric Data Warehouse does not support every T-SQL statement available in SQL Server [11]. Check the T-SQL surface area page before you migrate code.
- Cross-database queries work within the current workspace [9]. For data in other workspaces, use shortcuts.
- Lakehouses without schemas have a 10 GB metadata limit [3].

## FAQ

### What is the difference between a lakehouse and a warehouse in Microsoft Fabric?

Both store Delta tables in OneLake and use the same SQL engine [1]. The lakehouse is built for Spark and any data type, with a read-only SQL endpoint. The warehouse is built for T-SQL with full read and write support and multi-table transactions [1][2].

### Can I write to a Fabric lakehouse with SQL?

Not through the SQL analytics endpoint, which is read-only for data. You can create views, functions and stored procedures there, but data changes need Spark in the lakehouse [4]. Spark SQL in notebooks can write to lakehouse tables.

### Do I need a warehouse if I already have a lakehouse?

Often not. The SQL analytics endpoint gives analysts T-SQL queries and Power BI a connection point [3][4]. Add a warehouse when you need T-SQL writes, multi-table transactions or a team that maintains logic in stored procedures [1].

### Can a warehouse query lakehouse tables?

Yes. Cross-database queries with three-part names join warehouse tables and lakehouse tables in the same workspace without copying data [9]. For other workspaces, create a shortcut first.

### Why don't my new lakehouse tables show up in the SQL analytics endpoint?

Check that the data is Delta and in the Tables folder [4]. If it is, metadata sync may not have caught up; refresh from the Explorer toolbar, the REST API or `sys.sp_dw_refresh_ext_table`, or enable new metadata sync [5].

### Is a Fabric warehouse the same as Azure Synapse dedicated SQL pools?

No. Microsoft calls Fabric Data Warehouse "not a traditional enterprise data warehouse" but a lake warehouse that stores data in open Delta format in OneLake, with storage and compute separated [2]. A Migration Assistant exists for moving from Azure Synapse Analytics, SQL Server and other platforms [2].

### Which is better for Power BI, lakehouse or warehouse?

Both work. Semantic models can sit on the lakehouse SQL analytics endpoint or on a warehouse, and since September 2025 you create the model yourself [3]. The choice depends on how the gold layer is built and maintained, not on Power BI.

## Conclusion and next steps

"Lakehouse or warehouse?" sounds like a choice between two systems, but in Fabric it is a choice between two ways of working on the same Delta tables. The lakehouse suits Spark, mixed data and teams who are not sure yet. The warehouse suits T-SQL teams who need write access and transactions across tables. The SQL analytics endpoint bridges both, as long as you remember that it is read-only, that its security rules only cover SQL access and that metadata sync can lag.

For most analytics projects the best answer is both: lakehouses for bronze and silver, and a gold layer in whichever item matches the people who maintain it.

Next steps:

1. Sketch your bronze, silver and gold layers and write down who writes each layer and with which tool.
2. Check whether your existing SQL analytics endpoints use new metadata sync.
3. Continue with [unit 5: SQL database in Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-sql-database/) for operational workloads that neither item is built for.
4. Revisit [unit 3 on shortcuts and mirroring](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-shortcuts-mirroring/) to fill your bronze layer without copies.

The full outline is on the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/). For short definitions, see the m365.fm entries on the [Fabric lakehouse](https://www.m365.fm/entity/fabric-lakehouse/), [Fabric Data Warehouse](https://www.m365.fm/entity/fabric-warehouse/) and [Delta Lake](https://www.m365.fm/entity/delta-lake/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, Fabric and Power BI.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read from their published source files in the MicrosoftDocs/fabric-docs GitHub repository (main branch), because learn.microsoft.com blocks automated fetches; "last updated" is the `ms.date` of that file.

1. Microsoft Fabric decision guide: Choose between Warehouse and Lakehouse (last updated September 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/decision-guide-lakehouse-warehouse (S)
2. What is Fabric Data Warehouse? (last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-warehouse/data-warehousing (S)
3. What is a lakehouse in Microsoft Fabric? (last updated May 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-overview (S)
4. What is the SQL analytics endpoint for a lakehouse? (last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-sql-analytics-endpoint (S)
5. SQL analytics endpoint metadata sync (last updated November 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-engineering/sql-analytics-endpoint-metadata-sync (S)
6. Transactions in warehouse tables in Microsoft Fabric (last updated June 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-warehouse/transactions (S)
7. Delta Lake in Microsoft Fabric overview (last updated May 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/delta-lake-overview (S)
8. Implement medallion lakehouse architecture in Fabric (last updated February 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/onelake-medallion-lakehouse-architecture (S)
9. Query the SQL analytics endpoint or Warehouse in Microsoft Fabric (last updated January 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-warehouse/query-warehouse (S)
10. Microsoft Fabric decision guide: choose a data store (last updated September 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/decision-guide-data-store (S)
11. Limitations of Fabric Data Warehouse (last updated July 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-warehouse/limitations (S)
12. Share your warehouse and manage permissions (last updated July 14, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-warehouse/share-warehouse-manage-permissions (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Redgate Simple Talk "Fabric Lakehouse vs Warehouse: How to Choose" and "Choosing Between the Lakehouse and Warehouse in Microsoft Fabric", Microsoft Learn training module "Evaluate lakehouse capabilities", Fabric Community threads "Fabric Warehouse vs Lakehouse", several LinkedIn posts "How to Decide Between Lakehouse vs Warehouse".

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 4 "Lakehouse or warehouse?". Videos: jWQ7ClfCskY "Data Warehouse vs Lake vs Lakehouse: Which One Do You Need?" (14:13; German transcript read; no English summary) and -v26-BG0vHI "Microsoft Fabric Explained OneLake, Lakehouse vs Warehouse & Why Delta" (19:21; no transcript and no English summary, only the title was used).
- Video checks: schema on write/read, Delta guarantees, Fabric decision rules, SQL analytics endpoint and medallion layers match [1][3][4][7][8]. Not verified and flagged in the text: the Gartner "80% of data lakes" forecast and the date of the "data lake" blog post. The video's statement that Fabric became generally available in November 2023 is not used. Default semantic model behavior flagged as possibly outdated in older videos per [3].
- Boundaries: shortcuts and mirroring (unit 3), SQL database in Fabric (unit 5), pricing (unit 6), semantic models (unit 10), Direct Lake (unit 11), star schema (unit 12), RLS (unit 14) are only linked.
- Our recommendation, not from a source: the three additional decision questions, the gold-layer rule (warehouse if SQL developers maintain it), the worked example (illustrative), the common mistakes table.
- Volatile: new metadata sync rollout, `varchar(max)` support, 150-item workspace limit, Delta column mapping preview. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of jWQ7ClfCskY, the title of -v26-BG0vHI and 11 Microsoft Learn sources opened today (via GitHub source files). No pre-written source article exists for this course.
- Internal links: course page (3x), units 3 (previous), 5 (next), 6, 10, 11, 12, 14 (slugs from `artikel-slugs.txt`; written in parallel); entities fabric-workspace, fabric-lakehouse, fabric-warehouse, delta-lake, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 3,773.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked [1] to [11] in fabric-docs main: decision guide questions, warehouse description and Migration Assistant sources, lakehouse Tables/Files and 10 GB metadata limit, endpoint read-only and security scope, 150-item limit, varchar(max) and 8 KB truncation, column mapping by ID, metadata sync settings and `sp_dw_refresh_ext_table`, table-level locking, NOT ENFORCED constraints, cross-workspace transaction scope, cross-region limit, medallion guidance, default semantic model dates. All confirmed; dates match `ms.date`.
- Unverified video claims (Gartner "80% of data lakes", "data lake" blog date) stay clearly labelled as unverified background.
- No corrections needed. No prices in this article.
- Word count (`wc -w`, H1 to end of conclusion): 3,773.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered before the first H2; keyword in H1, intro and H2s; meta title 44, description 150 characters; previous (unit 3) and next (unit 5) links correct; course page linked.
- Expert fixes: "free" SQL analytics endpoint changed to "automatic" (endpoint queries use capacity); warehouse security bullet now states that SQL permissions don't cover OneLake file access by Contributors and above or users with ReadAll (new source [12]); worked example step 5 runs `sp_dw_refresh_ext_table` on the silver endpoint.
- Repetition: default semantic model takeaway (already in unit 1) replaced by a metadata sync takeaway; filler sentence removed from the security section.
- Word count (`wc -w`, H1 to end of conclusion): 3,823.
