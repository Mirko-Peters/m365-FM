# SEO metadata

| Field | Value |
|---|---|
| Meta title | SQL Database in Fabric: Mirroring, Costs and Limits (51 characters) |
| Meta description | How SQL database in Fabric works: automatic mirroring to OneLake, the SQL analytics endpoint, capacity billing, limits and when Azure SQL fits better. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-sql-database/` |
| Main keyword | SQL database in Fabric |
| Search intent | Informational and evaluative: "What is SQL database in Microsoft Fabric, how does its data reach OneLake, what does it cost on my capacity, and should I use it instead of Azure SQL Database?" Audience: data engineers, Power BI developers and app developers who already work with Fabric or plan to |
| Secondary keywords | Fabric SQL database vs Azure SQL Database, SQL database mirroring OneLake, SQL analytics endpoint, translytical Fabric, Fabric SQL database pricing, Fabric SQL database limitations, max vCore limit, Fabric SQL database backup |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4582 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "SQL database in Microsoft Fabric vs Azure SQL Database". Page one is almost entirely Microsoft Learn: the SQL database overview, the limitations page (the old "feature comparison" and "decision guide" URLs now redirect to it), a Microsoft Fabric blog post ("SQL database in Fabric: built for SaaS, ready for AI") and translated copies of the same pages.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com SQL database overview (October 2, 2026) | official positioning, use cases, cross-database queries | no cost reasoning, no decision path, limits spread over other pages |
| learn.microsoft.com Limitations (August 24, 2026) | complete feature table against Azure SQL Database | a reference table, not advice; contains a TDE contradiction |
| Microsoft Fabric blog | product story, AI scenarios | marketing level, no admin paths, no billing math |

**Gaps this article fills:** Nobody puts the four questions a Fabric team actually asks on one page: what gets created, how the data reaches OneLake and what does not, what the database costs on a shared capacity (with worked CU math), and when Azure SQL Database is still the better choice. This article adds a decision table, a mirroring checklist with the data types and security settings that do not travel to OneLake, a worked billing example and a list of common mistakes. Lakehouse versus warehouse (unit 4), mirroring of external sources (unit 3) and capacity pricing in general (unit 6) are only linked.

---

# SQL Database in Fabric: How It Works, What It Costs and When to Use It

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** SQL database in Fabric is a transactional (OLTP) database inside a Fabric workspace. It uses the same SQL Database Engine as Azure SQL Database, so your T-SQL and tools work as before [1]. Its key difference: every supported table is mirrored automatically and near real time into OneLake as Delta tables, and a read-only SQL analytics endpoint lets Power BI and other Fabric items query that copy without touching the live database [1][2]. It runs serverless on your Fabric capacity and is billed in capacity units, with compute released after 15 minutes of inactivity [5].

> **Key takeaways**
> - Creating a SQL database gives you two items: the database and a SQL analytics endpoint over its mirrored copy in OneLake [2].
> - Mirroring starts on its own and cannot be switched off in the portal. Views, computed columns and several data types (xml, geography, json, vector and more) do not reach OneLake [2][3].
> - Row-level security, object permissions, dynamic data masking and sensitivity labels are not carried over to the OneLake copy, as of December 2026 [3]. Secure the endpoint separately.
> - One capacity unit equals 0.383 database vCores. An F64 gives the database up to about 24.5 vCores of throughput, shared with every other workload on the capacity [5].
> - A max vCore setting (2, 4 or 32 vCores, preview in the portal) caps how much of the capacity one database can take [6].
> - It lacks some Azure SQL Database features: no SQL Server Agent, no VNet integration, no Always Encrypted, no ledger tables, no CDC, no geo-replication [4].

> **About this unit:** This is unit 5 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit compared the [lakehouse and the warehouse](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-lakehouse-vs-warehouse/). This unit adds the operational side: a database your apps write to, and how its data reaches OneLake. The next unit covers [Fabric capacity, pricing and cost control](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/).

## What SQL database in Fabric is, in one page

Microsoft describes SQL database in Fabric as "a developer-friendly transactional database, based on Azure SQL Database, that allows you to easily create your operational database in Fabric" [1]. Three words in that sentence matter.

**Transactional.** This is a database for the work an application does all day: insert an order, update a ticket, read a customer record. The lakehouse and warehouse from unit 4 are built for large analytical reads; this database is built for many small writes. Microsoft calls it "the home in Fabric for OLTP workloads" [1].

**Based on Azure SQL Database.** The engine is the same SQL Database Engine as Azure SQL Database [1]. Tables, stored procedures, triggers, indexes, temporal tables and row-level security work the way SQL Server developers expect. You connect with SQL Server Management Studio, the MSSQL extension for Visual Studio Code, sqlcmd or the web query editor in the Fabric portal [1][4].

**In Fabric.** The database is an item in a workspace, like a lakehouse or a report. It runs on the workspace's Fabric capacity, authenticates only with Microsoft Entra ID, and is part of Fabric source control and deployment pipelines [1][4]. Most important: its data is "kept up-to-date in a queryable format in OneLake" [1].

The unit video, "Microsoft Fabric SQL Database: The Ultimate Beginner's Guide", sums it up well: the app database and the reporting warehouse always lived in two worlds, bridged by a scheduled copy. SQL database in Fabric removes that copy job for supported tables. The video is accurate on the engine, tools, cost model and most limits. Two statements are outdated and flagged below: that you cannot choose tables to mirror, and the fixed seven-day backup retention.

### What gets created

When you create a SQL database in a workspace, Fabric provisions [2]:

1. **The SQL database itself.** It stores data in .mdf files, just like Azure SQL Database. This is the read-write side your app uses.
2. **The SQL analytics endpoint.** A read-only, T-SQL queryable view over the mirrored Delta tables in OneLake. It works like the lakehouse SQL analytics endpoint and shares its limitations [4][9].

Between the two sits mirroring: a background process that replicates every supported table into OneLake as Delta Parquet files, in the same workspace [2].

## How to create a SQL database in Fabric

The prerequisites are short [8]:

- SQL database in Fabric is enabled by default in the tenant.
- You need a Fabric capacity (F SKU, Power BI Premium P SKU with Fabric enabled, or a trial capacity) [8][10].
- You must be in the **Admin** or **Member** workspace role to create the database [8].
- The feature must be available in both your tenant's home region and the capacity region. If the tile is missing even though your capacity region is supported, check the home region first [10].

Steps in the Fabric portal [8]:

1. In the Fabric portal, select **Databases**.
2. Under **New**, select the **SQL database** tile.
3. Enter a name and select **Create**. Names must be unique in the workspace, and a deleted database's name cannot be reused [4].
4. On the database home page, pick a start: **Sample data** loads a sample, **T-SQL** opens the web editor with templates, **Connection strings** shows what you need for SSMS or VS Code.
5. Connect the workspace to Git if your team versions database objects. Note that database-level settings such as collation and compatibility level are not part of source control [4].

A trial capacity allows three SQL databases. Other capacities have no database limit, but a single workspace can hold up to 150 [4].

### Who can do what

Access works through workspace roles and item permissions [13]. Admin, Member and Contributor roles get full administrative and data access. The **Viewer** role can connect and read data and metadata [13]. That surprises teams who treat Viewer as "can see reports only". If a workspace holds an operational database with personal data, review who sits in the Viewer role.

Item permissions let you share a single database without giving access to the whole workspace: **Read** (connect), **ReadData** (read data and metadata), **ReadAll** (read the mirrored files directly from OneLake) and **Share** [13]. Sharing the database also grants access to its SQL analytics endpoint [1]. Inside the database, you can still manage users and database roles with T-SQL, but only Microsoft Entra principals; SQL logins are not supported [4].

## How the data reaches OneLake: automatic mirroring

This is the part that makes SQL database in Fabric different from a database you run elsewhere. Microsoft states it plainly: "Mirroring starts upon creation of your SQL database in Fabric with no user action required. By default, all supported tables and their supported columns are mirrored as soon as you create them" [2].

What that means in practice:

- **No pipeline, no schedule.** You create a table, insert rows, and the rows appear in OneLake as Delta Parquet a short time later. Microsoft's FAQ answers the latency question with "Near real-time latency" [10]. The video quotes a user who measured two to three minutes on a trial capacity; that is plausible but not a documented figure, so plan for "fast", not "instant".
- **Same workspace only.** Mirrored data lands in the workspace where the database lives [3].
- **Always on.** Microsoft's comparison table says mirroring "is always on and can't be turned off" in the portal [2]. The FAQ points to a Fabric REST API to stop and start mirroring for special cases [10].
- **Table choice is possible.** The video says you cannot pick tables. That is outdated. The mirroring overview now says you "have control over what tables to mirror by using the **Configure Replication** button in the **Replication** tab" [2].
- **Automatic lifecycle.** When the capacity pauses or the workspace is deleted, Fabric pauses or deletes the mirror for you. A point-in-time restore creates a new database, and mirroring for it starts automatically with a snapshot [2].
- **Serverless pause.** If the database pauses for inactivity, pending mirroring work pauses too and resumes where it stopped [2].
- **Data stays in your tenant.** The FAQ states data is not staged outside the customer environment; the landing zone is in the customer's OneLake [10].

### What does not travel to OneLake

The mirroring limitations page is the one to read before you design tables [3]. The most important points:

| Area | Not mirrored or limited | What to do |
|---|---|---|
| Objects | Views, stored procedures, temporal history tables, ledger history tables, external tables, graph and in-memory tables | Recreate views on the SQL analytics endpoint |
| Data types | image, text/ntext, xml, rowversion/timestamp, sql_variant, user-defined types, geometry, geography, hierarchyid | Store a mirrorable copy (for example, WKT text for geography) if analytics needs it |
| Table-level types | Tables with **json** or **vector** columns cannot be mirrored at all | Keep AI or JSON payloads in a separate table from the columns you report on |
| Computed columns | Skipped | Recompute in a view on the endpoint |
| Precision | datetime2(7) and datetimeoffset(7) lose the seventh digit; datetimeoffset also loses the time zone | Use precision 6 or store UTC |
| Large objects | LOB values above 1 MB are truncated to 1 MB | Keep large documents outside the reporting path |
| Scale | Maximum 1,000 mirrored tables per database | Split very wide schemas |
| Columnstore | A clustered columnstore index cannot be added to an existing mirrored table | Decide on CCI at table creation, knowing that table will not mirror |
| DDL | A DDL change restarts a full snapshot of the changed table | Batch schema changes outside peak hours |

All entries from [3], as of December 2026. The json and vector rule deserves a second look, because Microsoft promotes the database for AI apps with vector search [1]. If you add a vector column to your product table, that whole table drops out of OneLake. Put embeddings in their own table keyed to the product.

### Security does not travel either

This is the most important limitation for anyone who builds reports. According to Microsoft, row-level security is supported in the database, "but permissions are currently not propagated to the replicated data in Fabric OneLake". The same applies to object-level permissions, dynamic data masking and Microsoft Purview sensitivity labels [3].

In plain terms: if your app relies on RLS so that a sales rep sees only their accounts, a user with ReadData or ReadAll on the endpoint or the OneLake files may see every row. You must define security again on the analytics side, for example with SQL object-level security on the SQL analytics endpoint [9] and row-level security in the semantic model (unit 14 covers [row-level security in Fabric and Power BI](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-row-level-security/)).

## The SQL analytics endpoint and translytical apps

The SQL analytics endpoint is "read-only mode over SQL database in Fabric Delta tables" [9]. You can create views, functions and object-level security on it, but you cannot insert, update or delete data through it [9]. Microsoft lists two benefits: analytical queries do not put load on the primary workload, and the read-only copy is protected from accidental writes or deletes [2].

What you can do with it:

1. **Cross-database queries.** From the endpoint, you can join mirrored tables with other SQL databases, mirrored databases, warehouses and lakehouse endpoints in one T-SQL query, using three-part names such as `ContosoWarehouse.dbo.ContosoSalesTable` [1]. Azure SQL Database cannot do three-part queries across databases; it needs elastic query instead [4].
2. **Power BI in Direct Lake mode.** The FAQ confirms that Power BI reports on SQL database in Fabric can use Direct Lake, because the mirrored tables are V-Ordered Delta tables [10]. Unit 11 explains [Direct Lake and its fallback rules](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/).
3. **Notebooks and Spark.** With the right permissions, mirrored data follows the same access patterns as other Fabric data, including notebooks and shortcuts [2].

### Watch the collation

A small detail causes real bugs. A SQL database uses a case-insensitive collation by default, but its SQL analytics endpoint uses the workspace's Data Warehouse collation, which is case-sensitive (`Latin1_General_100_BIN2_UTF8`) by default [9]. A filter like `WHERE Status = 'open'` can return rows in the database and none on the endpoint if the data says "Open". You can change the workspace default to a case-insensitive collation, but it only applies to new endpoints [9]. Set it before you create the database if your reports expect case-insensitive matching.

### What "translytical" means here

Microsoft lists four best-fit patterns [1]:

- **Intelligent applications and AI:** vector data types, RAG patterns, integration with frameworks such as LangChain and Semantic Kernel.
- **Reverse ETL:** push curated results from a warehouse or lakehouse back into an operational database so apps and APIs can use them.
- **Operational data store (ODS):** consolidate data from several systems into one near real-time store for operational reporting.
- **Translytical applications:** one database serves both the app (transactions) and the analysts (analytics) through the mirrored copy.

The video's example: a ticket app writes cases into the database, and a dashboard on the SQL analytics endpoint shows open cases minutes later, with no reporting database or refresh schedule.

## What SQL database in Fabric costs

There is no separate price list. Microsoft's FAQ states that compute and data storage are charged to your Fabric capacity, and backup billing started after April 1, 2025 [10]. The cost is "the summation of compute cost and storage cost", and compute is "based on vCore and memory used" [5].

### Capacity units and vCores

The conversion is fixed: "1 Fabric capacity unit corresponds to 0.383 Database vCores, or, 1 Database vCore corresponds to 2.611 Fabric capacity unit" [5].

| Fabric SKU | Capacity units | SQL database vCores (whole capacity) |
|---|---|---|
| F2 | 2 | 0.766 |
| F4 | 4 | 1.532 |
| F8 | 8 | 3.064 |
| F16 | 16 | 6.128 |
| F32 | 32 | 12.256 |
| F64 | 64 | 24.512 |
| F128 | 128 | 49.024 |

Values from [5]. This is the whole capacity, shared with reports, notebooks, pipelines and other databases.

### How compute is metered

- The database autoscales and keeps a minimum of 2 GB memory while online. Memory is converted to vCores at 3 GB per vCore, and you are billed for whichever is higher, CPU or memory [5].
- After 15 minutes of inactivity, all compute is released and the compute bill is zero. Microsoft's example: two minutes of activity in an hour costs 17 minutes of compute (two minutes of work plus 15 minutes kept online) [5].
- Most SQL database operations are reported as interactive with five-minute smoothing in the Capacity Metrics app [5]. That means a busy database counts against the capacity's interactive throttling limits, and statements can show the status **Rejected** when the capacity throttles [5]. Unit 6 explains smoothing and throttling in detail.

### How storage is metered

Storage is billed for the full hour, whether compute is running or not [5]. Two meters appear: allocated SQL storage (the database size) and SQL database backup storage. Backup storage is free up to 100% of the allocated database size; you pay only for backup storage above that [5]. In the Azure Retail Prices API for East US, the "SQL Backup Storage Data Stored" meter lists at $0.10 per GB per month, as of December 2026 [11].

### Worked example: a ticketing app on an F8

A support team runs a ticketing app on a SQL database in Fabric. The workspace sits on an F8 together with a few Power BI reports. Assumptions: the database averages 1 vCore of CPU (and less than 3 GB memory) during 10 working hours, and is idle overnight.

| Step | Calculation | Result |
|---|---|---|
| Active compute per day | 1 vCore × 36,000 s × 2.611 | 93,996 CU seconds (about 26.1 CU hours) |
| Idle tail after work ends | 0.6667 vCore (2 GB minimum) × 900 s × 2.611 | about 1,567 CU seconds (0.4 CU hours) |
| F8 daily budget | 8 CU × 24 h | 192 CU hours |
| Share of the F8 | 26.5 ÷ 192 | about 14% of the day's capacity |

The rules come from [5]; the workload is our own illustration. If short bursts keep waking the database, each adds up to 15 minutes of minimum-memory billing, and a job that touches it every 10 minutes prevents it from ever pausing.

If the same work ran on on-demand billing (preview), the "SQL database in Microsoft Fabric OD On-Demand Usage CU" meter lists at $0.36 per CU hour in East US, twice the $0.18 per CU hour of the provisioned capacity meter [11][14]. On-demand billing runs SQL Database outside the capacity's shared CU limit; it is in preview as of December 2026, and unit 6 explains the model [14].

### Guardrails: the max vCore limit

To stop one database from taking over a shared capacity, set a maximum vCore limit [6]:

1. Open the database in the Fabric portal and select **Settings**.
2. Select **Compute**.
3. Under **Max vCore limit**, choose a value and select **Save**.

| Max vCores | 2 | 4 | 32 (default) |
|---|---|---|---|
| Max memory | 6 GB | 12 GB | 96 GB |
| Max storage | 512 GB | 756 GB | 4 TB |

Values from [6]. The portal setting is in preview as of December 2026 [6]. Lowering the vCore limit also lowers the maximum storage. If the database is already larger than the new storage cap, the setting cannot be enforced [6]. Use 2 or 4 vCores for development and test databases on a production capacity; leave production databases at the default unless monitoring shows a problem.

### Where to see the usage

- **Fabric Capacity Metrics app:** choose **SQLDbNative** in the item kind filter. Operations appear under **SQL Usage**. Storage appears as "Allocated SQL storage" and "SQL database Backup Storage" [5].
- **Microsoft Cost Management** in the Azure portal: your capacity charges appear under your Azure subscription [5].

## Backup, restore and portability

Backups are automatic from the moment the database exists: full backups weekly, differential backups every 12 hours and transaction log backups about every 10 minutes [7]. They are stored on zone-redundant storage where available, otherwise locally redundant storage [7]. You cannot change the schedule or disable backups [7].

**Retention:** the default is seven days. The video presents seven days as fixed. That is outdated: you can extend it "up to 35 days" under **Settings** > **Backup retention policy** [7]. Longer retention increases backup storage, which counts against the free allowance described above [5][7].

**Restore:** point-in-time restore creates a new database in the workspace, and mirroring for it starts automatically [2]. You need the Admin, Member or Contributor role [7].

**Portability:** SqlPackage can export a database to a .bacpac and import it elsewhere, or deploy schema changes from a .dacpac [1]. There is no native BACKUP command and no restore to SQL Server; use BACPAC or BCP [4].

**Migration:** to move an existing SQL Server database in, use the **Fabric Migration Assistant for SQL database**. It imports the schema from a DACPAC, checks compatibility, helps fix incompatible objects and copies the data with a Data Factory copy job [12]. Azure Database Migration Service and Data Migration Assistant do not support this target [4].

## SQL database in Fabric vs Azure SQL Database

The engine is shared, so the decision is about the platform around it. Microsoft's own summary: "Most of the standard SQL language, query processing, and database management features are identical" [4]. The differences:

| Topic | Azure SQL Database | SQL database in Fabric |
|---|---|---|
| Mirroring to OneLake | Manual setup, you choose tables | Automatic for eligible tables [4] |
| Billing | Per database or elastic pool, in Azure | Fabric capacity units, shared [5] |
| Scaling | Choose tier and size, or serverless | Automatic serverless, cap with max vCore [4][6] |
| Authentication | Entra ID and SQL logins | Entra ID only [4] |
| Network | VNet service endpoints, private link | No VNet integration; tenant-level private links, workspace-level in preview [4] |
| Job scheduling | Elastic jobs | No agent; use Data Factory pipelines or Apache Airflow jobs [4] |
| Always Encrypted, ledger | Yes | No [4] |
| Change data capture | Yes (S3 and above) | No [4] |
| Geo-replication, failover groups, geo-restore, long-term retention | Yes | No [4] |
| Cross-database three-part queries | No (elastic query) | Yes, through the SQL analytics endpoint [4] |
| Max size | Depends on tier | 32 vCores, 4 TB, 1,024 GB tempdb, 50 MB/s log write [4] |

### A five-question decision path

1. **Is the main consumer a Fabric report, notebook or warehouse?** If yes, SQL database in Fabric saves you a copy pipeline.
2. **Do you need VNet isolation, Always Encrypted, ledger, CDC or geo-failover?** If yes, choose Azure SQL Database, as of December 2026 [4].
3. **Is the workload large and steady (above 32 vCores or 4 TB)?** Then Azure SQL Database or Hyperscale fits; Fabric SQL database tops out at 32 vCores and 4 TB [4].
4. **No Fabric capacity at all?** Then Azure SQL Database is usually simpler, as the video also says.
5. **Do your apps depend on row-level security for confidentiality?** Fabric SQL database works, but plan the second security layer on the analytics side [3].

If you already run Azure SQL Database and only need its data in OneLake, keep it there and use database mirroring. Unit 3 explains [shortcuts and mirroring](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-shortcuts-mirroring/).

### A note on encryption

Data at rest is encrypted with Microsoft-managed keys. For customer-managed keys, enable workspace-level keys from Azure Key Vault: Fabric then turns on transparent data encryption (TDE) for every SQL database in the workspace, including tempdb and new backups [15]. SQL Database is a supported item, but 4,096-bit keys are not, as of December 2026 [15]. One bullet on the limitations page still says both are unsupported [4]; the dedicated encryption pages say otherwise.

## Common mistakes

| Mistake | Why it hurts | Fix |
|---|---|---|
| Assuming RLS protects the reports | RLS, masking and labels do not reach OneLake [3] | Secure the endpoint and the semantic model separately |
| Putting a vector or json column in a core table | The whole table stops mirroring [3] | Separate table for embeddings and JSON |
| Building reports on views in the database | Views are not mirrored [3] | Recreate the views on the SQL analytics endpoint |
| Ignoring collation | Endpoint is case-sensitive by default [9] | Set the workspace collation before creating the database |
| Leaving dev databases at 32 vCores on a production capacity | A load test can throttle reports [6] | Max vCore 2 or 4 for non-production |
| Polling jobs every few minutes | The database never pauses; each wake adds a 15-minute tail [5] | Batch jobs, or accept the cost knowingly |
| Treating Viewer as read-only for reports | Viewer can read all data in the database [13] | Use item permissions for broad audiences |
| Expecting SQL Server Agent | Not available [4] | Schedule with Data Factory pipelines (unit 8) |

## Limits and licensing (as of December 2026)

- **License:** a Power BI Premium capacity, a Fabric capacity or a trial capacity is required [10]. There is no per-database license.
- **Resource limits:** up to 32 vCores, 4 TB storage, 1,024 GB tempdb, 50 MB/s log write, 150 databases per workspace, 3 databases on a trial capacity [4].
- **Mirroring:** up to 1,000 tables per database, same workspace only [3].
- **Backups:** 7 days by default, up to 35 days [7].
- **Connection policy:** Default only. Clients need outbound access on port 1433 to the gateway and ports 11000 to 11999 to Azure SQL addresses in the region [4].
- **Preview features:** the max vCore setting in the portal, full-text search, workspace-level private links, ALTER DATABASE SET options, on-demand billing [4][6][14].
- **Region:** must be available in the tenant home region and the capacity region [10].

## FAQ

### Is SQL database in Fabric the same as Azure SQL Database?

Same engine, mostly identical T-SQL [1][4]. The platform differs: Fabric capacity billing, automatic mirroring to OneLake, Entra ID only, and no VNet integration, SQL Server Agent, Always Encrypted or geo-replication [4].

### How much does SQL database in Fabric cost?

There is no separate price. Compute is charged in capacity units on your Fabric capacity (one vCore equals 2.611 CUs), and storage is billed per GB per month. Backup storage is free up to the database size [5]. Compute stops after 15 minutes of inactivity [5].

### Can I turn off mirroring to OneLake?

Not in the portal. Mirroring is always on, but you can choose tables with **Configure Replication** [2], and Microsoft documents a REST API to stop and start mirroring [10].

### Can Power BI use Direct Lake on a Fabric SQL database?

Yes. The mirrored tables are V-Ordered Delta tables, so Direct Lake works over them [10].

### Does row-level security work on the SQL analytics endpoint?

Not automatically. RLS defined in the database is not propagated to the mirrored data in OneLake, as of December 2026 [3]. Define security again on the endpoint or in the semantic model.

### Why don't I see the SQL database option in Fabric?

Check that the workspace runs on a Fabric, Premium or trial capacity, that you are Admin or Member, and that the feature is available in both your tenant's home region and the capacity region [8][10].

## Conclusion and next steps

SQL database in Fabric is an Azure SQL engine next to your analytics. Its value is the automatic, near real-time copy into OneLake and the read-only endpoint on top, which removes the nightly copy job for supported tables [1][2]. Its costs come out of the shared capacity, so a max vCore cap and the Capacity Metrics app belong in your setup from day one [5][6]. Its gaps are real: no VNet integration, no agent, no Always Encrypted, and no security propagation to the OneLake copy [3][4].

Your next steps:

1. Create a test database on a non-production capacity, set max vCore to 2 and load sample data.
2. Check the Replication tab: which tables mirror, which show **NotSupported**, and why.
3. Query the SQL analytics endpoint and compare a case-sensitive filter with the database.
4. Watch the **SQLDbNative** item kind in the Capacity Metrics app for a week.
5. Write down your security model for the analytics side before any report goes live.

Continue with unit 6, [Fabric capacity, pricing and cost control](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/), to understand the capacity your database draws from. For scheduling, see [Data Factory pipelines](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-data-factory-pipelines/), and for versioning database objects, [Git and PBIP](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-git-integration-pbip/). Background entries: [SQL database in Fabric](https://www.m365.fm/entity/sql-database-in-fabric/), [Azure SQL Database](https://www.m365.fm/entity/azure-sql-database/), [SQL analytics endpoint](https://www.m365.fm/entity/sql-analytics-endpoint/), [Fabric mirroring](https://www.m365.fm/entity/fabric-mirroring/) and [OneLake](https://www.m365.fm/entity/onelake/). All units are on the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Fabric, Power BI, Copilot and security.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read from their published source files in the MicrosoftDocs/fabric-docs repository (main branch), because learn.microsoft.com blocks scripted access; "last updated" dates are the ms.date values in those files.

1. SQL database in Microsoft Fabric (overview; last updated October 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/database/sql/overview (S)
2. Mirroring Fabric SQL database in Microsoft Fabric (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/database/sql/mirroring-overview (S)
3. Limitations for Fabric SQL database mirroring (last updated February 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/database/sql/mirroring-limitations (S)
4. Limitations in SQL database in Microsoft Fabric (feature, platform, limits and tools comparison with Azure SQL Database; last updated August 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/database/sql/limitations (S)
5. Billing and utilization reporting for SQL database in Microsoft Fabric (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/database/sql/usage-reporting (S)
6. Control compute usage (max vCore limit; last updated June 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/database/sql/control-compute-usage (S)
7. Automatic backups in SQL database in Microsoft Fabric (last updated September 25, 2025) and Restore from a backup (last updated July 12, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/database/sql/backup and https://learn.microsoft.com/en-us/fabric/database/sql/restore (S)
8. Create a SQL database in the Fabric portal (last updated September 5, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/database/sql/create (S)
9. What is the SQL analytics endpoint for a SQL database in Fabric? (last updated August 14, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/database/sql/sql-analytics-endpoint (S)
10. Frequently asked questions for SQL database in Fabric (last updated May 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/database/sql/faq (S)
11. Azure Retail Prices API, Microsoft Fabric meters, region eastus (SQL database capacity and on-demand meters, SQL Backup Storage). Microsoft. https://prices.azure.com/api/retail/prices?$filter=serviceName eq 'Microsoft Fabric' and armRegionName eq 'eastus' (S)
12. Fabric Migration Assistant for SQL database (last updated August 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/database/sql/migration-assistant (S)
13. Authorization in SQL database in Microsoft Fabric (workspace roles and item permissions; last updated October 11, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/database/sql/authorization (S)
14. On-demand billing in Microsoft Fabric (preview; last updated November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/on-demand-billing (S)
15. Data encryption in SQL database in Microsoft Fabric (last updated March 18, 2026) and Customer-managed keys for Fabric workspaces (last updated December 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/database/sql/encryption and https://learn.microsoft.com/en-us/fabric/security/workspace-customer-managed-keys (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Fabric blog "SQL database in Fabric: built for SaaS, ready for AI", Microsoft Learn "SQL database in Fabric" in the SQL Server docs, translated copies of the overview.

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 5 "SQL database in Fabric". Video: 3ynK2lUlJgI "Microsoft Fabric SQL Database: The Ultimate Beginner's Guide" (14:30). No English summary in `data/video_seo/en.json.gz`; German transcript read in full.
- Video checks: engine, tools, 0.383 vCore per CU, F64 = 24.5 vCores, 15-minute pause, 17-minute example, max vCore 2/4/32 with 512 GB/756 GB/4 TB, 150 per workspace, 3 on trial, four use cases, missing features, private links, Migration Assistant: all confirmed by [1][4][5][6][12]. Outdated: "you cannot choose tables" (now Configure Replication [2]); "backups kept seven days" (default 7, up to 35 [7]). Not verifiable: "two to three minutes latency" (attributed to a user in the video; Microsoft says near real time [10]).
- Boundaries: lakehouse vs warehouse (unit 4), external mirroring (unit 3), capacity pricing, smoothing and throttling (unit 6), RLS (unit 14), Direct Lake (unit 11) only linked.
- Contradiction in [4]: TDE and customer-managed keys "not supported" bullet vs TDE "Yes" in the feature table. Resolved in Round A with [15]: workspace-level customer-managed keys support SQL database and enable TDE automatically.
- Our own content, not from a source: the decision path, the common mistakes table, the F8 worked example (illustrative workload; rules from [5]), the security recommendation for the analytics side.
- Volatile: preview status of max vCore portal setting, on-demand billing, mirroring data type support (json/vector), encryption features. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of 3ynK2lUlJgI and 14 sources opened today (all Microsoft, Learn pages read from the fabric-docs source repo; prices from the Azure Retail Prices API). No source article existed for this course.
- Internal links: course page (2x), unit 4 (previous), unit 6 (next, 2x), units 3, 8, 11, 14, 16 (slugs from `artikel-slugs.txt`; written in parallel); entities sql-database-in-fabric, azure-sql-database, sql-analytics-endpoint, fabric-mirroring, onelake, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4585.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Encryption: the "contradiction" note was outdated. Workspace-level customer-managed keys support SQL database and switch on TDE automatically (incl. tempdb and new backups); 4,096-bit keys not supported. Rewrote "A note on encryption", added source [15] (encryption page and workspace CMK page, opened today). The limitations page [4] still carries the old "not supported" bullet; noted in text.
- Confirmed: backup retention 7 days default, 1 to 35 days configurable, short-term retention only [7]; on-demand billing in preview with SQL Database as a category [14]; Retail Prices API East US: SQL database capacity meter $0.18, on-demand meter $0.36, SQL Backup Storage $0.10 per GB/month [11] (queried today via WebFetch; curl to prices.azure.com is blocked by the proxy).
- Removed two unsourced sentences (restore duration "hours, not minutes", "exit path") to stay within the word limit.
- Word count (`wc -w`, H1 to end of conclusion): 4591.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer before the first H2; meta title 51 and description 151 characters; keyword in H1, intro and H2s; 6 FAQ; course page 2x; prev (unit 4) and next (unit 6) links correct.
- Overlap with unit 6: shortened the on-demand billing explanation to one sentence with a pointer to unit 6; figures ($0.18, $0.36 per CU hour) identical across units 5, 6 and 8.
- Fixed wording in the common mistakes table ("A test load test").
- Word count (`wc -w`, H1 to end of conclusion): 4582.
