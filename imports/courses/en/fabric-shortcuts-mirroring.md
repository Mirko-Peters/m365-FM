# SEO metadata

| Field | Value |
|---|---|
| Meta title | Fabric Shortcuts vs Mirroring: When to Use Which (48 characters) |
| Meta description | OneLake shortcuts point to data, mirroring copies it. Sources, permissions, costs, limits and a decision table for Microsoft Fabric, as of December 2026. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-shortcuts-mirroring/` |
| Main keyword | Fabric shortcuts vs mirroring |
| Search intent | Decision with practical follow-up: "Should I use a OneLake shortcut or mirroring to get this data into Fabric, and what breaks if I pick wrong?" Audience: data engineers, BI developers and Fabric admins who connect existing data to Fabric |
| Secondary keywords | OneLake shortcuts, Fabric mirroring, metadata mirroring, open mirroring, shortcut caching, shortcut permissions, delegated shortcut, mirroring cost, mirrored database limitations, zero-copy Fabric |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,515 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Fabric shortcuts vs mirroring when to use". Page one shows the Microsoft Learn overviews for mirroring and shortcuts, a Microsoft Q&A thread on shortcuts versus copy activity, several Fabric Community forum threads ("Shortcut vs mirroring"), a Skool community post, a Redgate Simple Talk walkthrough of Azure SQL mirroring and short vendor posts about Databricks mirroring versus shortcuts.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn: OneLake shortcuts, What is Mirroring in Fabric? | authoritative, complete source lists, limits, cost rules | two separate pages, no side-by-side decision, no failure scenarios |
| Fabric Community and Skool threads | real confusion from practitioners, quick rules of thumb | partly outdated, no sources, contradicting answers |
| Redgate Simple Talk mirroring walkthrough | clear click path for Azure SQL Database | one source only, no comparison with shortcuts, no permissions view |
| Vendor posts (Databricks mirror vs shortcut) | covers metadata mirroring | narrow, marketing tone |

**Gaps this article fills:** No page puts both features in one decision table with the questions that actually decide it: where the data lives, whether it is in Delta format, who needs to see it, what latency is acceptable and who pays. This article adds the permission model (passthrough versus delegated), the cost split between capacities, the deletion trap, source limitations that surprise teams and a worked example. The storage layer itself is covered in the OneLake unit, and lakehouse versus warehouse is the next unit, so both are only linked here.

---

# Fabric Shortcuts vs Mirroring: How to Use Data Where It Lives

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** A OneLake shortcut is a pointer. It makes data in another OneLake item, in Azure, Amazon S3, Google Cloud Storage, Dataverse or SharePoint appear as a folder or table in Fabric without copying it [1]. Mirroring is replication. It keeps a near real-time copy of an operational database, such as Azure SQL Database, Snowflake or Oracle, in OneLake as Delta tables [3]. Use a shortcut when the data is already in a lake in an open format. Use mirroring when the data sits in a database engine and you want analytics-ready tables without building pipelines.

> **Key takeaways**
> - Shortcuts behave like symbolic links. Deleting a shortcut leaves the target alone, but deleting a file inside a shortcut can delete it at the source if you have write access there [1].
> - Only shortcuts in the Tables folder of a lakehouse become tables, and only if the target is in a supported table format such as Delta [1].
> - Mirroring comes in three types: database mirroring (copies data), metadata mirroring (syncs catalog metadata and uses shortcuts) and open mirroring (you write change data into a landing zone) [3].
> - Database mirroring publishes changes as fast as every 15 seconds. The replication compute is free, and you get 1 TB of free mirroring storage per capacity unit, as of December 2026 [3].
> - Shortcut reads are charged to the capacity of the workspace that holds the shortcut, not the capacity that stores the data [5].
> - Mirroring does not carry source security along: row-level security, column permissions and dynamic data masking from Azure SQL Database are not propagated to OneLake [4].

> **About this unit:** This is unit 3 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit explained [OneLake and the one copy principle](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-onelake/). This unit shows the two ways to bring outside data into that one lake without classic ETL. The next unit helps you decide between [lakehouse and warehouse](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-lakehouse-vs-warehouse/).

## Why Fabric offers two ways to avoid copying data

Every analytics team knows the copy problem. Sales data is in one system, finance data in another, and a nightly job copies both into a third place. Now you have three versions, three bills for storage and a pipeline that fails on the one night the CFO needs the numbers. The first video of this unit, "Microsoft Fabric Shortcuts: Stop Copying Your Data", opens with exactly this picture: nobody can tell which copy of the customer list is the current one.

Fabric answers with two features that look similar from the outside but work in opposite ways.

- A **shortcut** does not move data at all. Microsoft defines shortcuts as "objects in OneLake that point to other storage locations" [1]. The location the shortcut points to is the *target path*. The place where it shows up is the *shortcut path* [1]. Every engine that reads OneLake (Spark, SQL, Real-Time Intelligence, Analysis Services) can read the shortcut as if the data were local [1].
- **Mirroring** does move data, but you do not build the movement. Microsoft calls it "a low-cost and low-latency solution" that continuously replicates "your existing data estate directly into Fabric's OneLake" [3]. You pick a source database, choose all tables or some, and Fabric keeps the replica in sync [3].

The difference matters because the source types are different. Shortcuts need a file system or another OneLake item at the other end. Mirroring needs a database engine (or a catalog, or your own code) that can deliver changes. If you remember one rule from this unit, make it this one: **shortcuts are for data that is already in a lake, mirroring is for data that is still in a database.**

## How OneLake shortcuts work

### Where you can create a shortcut

You can create shortcuts in lakehouses and in KQL databases, interactively in the Fabric portal or through the REST API [1]. For most analytics teams the lakehouse is where shortcuts live, and the folder you choose decides how the shortcut behaves.

| Lakehouse folder | Where allowed | What happens | Typical use |
|---|---|---|---|
| **Tables** | Top level only, no subfolders [1] | If the target holds a supported table format such as Delta, the lakehouse registers it as a table and syncs the schema automatically [1] | Data you want to query with SQL or use in Power BI |
| **Files** | Any level of the folder tree [1] | No table discovery. Any file format [1] | Raw CSV, JSON, Parquet or images you process with Spark first |

Two details from Microsoft's page cause most support tickets. First, Delta does not allow spaces in table names, so a shortcut with a space in its name is not recognized as a Delta table [1]. Second, shortcut names, parent paths and target paths cannot contain "%" or "+", and shortcuts do not support non-Latin characters [1].

In schema-enabled lakehouses you can also create a schema shortcut that points to a parent folder with many tables, not just one table [1].

The shortcuts video gives a simple rule that matches the documentation: use Tables when you want SQL queries and reports, use Files when the data is raw and still needs processing.

### What a shortcut can point to

Microsoft splits targets into internal and external shortcuts [1].

| Type | Targets (as of December 2026) | Authentication |
|---|---|---|
| Internal OneLake | KQL databases, lakehouses, mirrored Azure Databricks catalogs, mirrored databases, semantic models, SQL databases, warehouses [1] | Passthrough by default, delegated optional [2] |
| External | Amazon S3, S3-compatible storage, ADLS Gen2, Azure Blob Storage, Dataverse, Google Cloud Storage, Iceberg tables, OneDrive and SharePoint [1] | Always delegated through a cloud connection [2] |
| On-premises or network-restricted | Through the on-premises data gateway [1] | Delegated |

Internal shortcuts can point inside the same item, across items in one workspace or across workspaces, and the item types do not have to match. A lakehouse shortcut can point to a warehouse table [1].

### How engines read a shortcut

Once a shortcut exists, it simply looks like a folder. Microsoft shows the patterns [1]:

- **Spark** reads it with a relative path, for example `spark.read.format("delta").load("Tables/MyShortcut")`, or with Spark SQL if it sits in Tables.
- **T-SQL** reads Tables shortcuts through the SQL analytics endpoint of the lakehouse: `SELECT TOP (100) * FROM [MyLakehouse].[dbo].[MyShortcut]`.
- **Power BI** semantic models in Direct Lake mode read shortcut tables directly. Direct Lake has its own unit, [Direct Lake](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/).
- **Non-Fabric tools** use the OneLake API, which supports a subset of the ADLS Gen2 and Blob storage APIs [1].

One more rule from the SQL endpoint documentation: external Delta tables created with Spark code are not visible to the SQL analytics endpoint. To make them visible, put a shortcut in the Tables section [6].

### Shortcut caching for other clouds

Reading data from S3 or Google Cloud Storage every time costs egress fees at the other provider. Shortcut caching reduces this. OneLake stores files it reads through an external shortcut in a workspace cache and serves later reads from there [1]. The details, as of December 2026 [1]:

- Retention is 1 to 28 days and resets every time a file is read.
- If the remote file is newer than the cached copy, OneLake reads the remote file and refreshes the cache.
- Files larger than 1 GB are not cached.
- Caching works for Google Cloud Storage, S3, S3-compatible and on-premises gateway shortcuts.
- You turn it on in **Workspace settings** > **OneLake** > cache toggle and retention period. **Reset cache** empties it.

The video adds a practical point: the cache fills file by file as people read, so it does not help the very first reader. That is consistent with how Microsoft describes it.

### The deletion trap

This is the mistake that turns a tidy afternoon into a long night, as the video puts it. Shortcuts do not cascade deletes [1]:

- Delete the shortcut itself (`MyLakehouse\Files\MyShortcut`) and only the pointer is gone. The target data stays.
- Delete a folder *inside* the shortcut (`MyLakehouse\Files\MyShortcut\Foo\Bar`) and, if you have write permission at the target, you delete that folder at the source, for example in the ADLS Gen2 account [1].

The same applies to schema shortcuts in schema-enabled lakehouses [1]. Treat any folder under a shortcut like the original, because it is the original.

## How Fabric mirroring works

### Three types of mirroring

Microsoft lists three approaches [3]:

| Type | What moves | How it works | Example sources (as of December 2026) |
|---|---|---|---|
| **Database mirroring** | Data and metadata | The source publishes changes into a Fabric landing zone. A replicator engine merges them into Delta tables [3] | Azure SQL Database, Azure SQL Managed Instance, SQL Server, Azure Cosmos DB, Azure Database for PostgreSQL, Oracle, SAP, Google BigQuery, Snowflake, SharePoint List [3] |
| **Metadata mirroring** | Only catalog names, schemas and tables | Fabric mirrors the catalog structure and reaches the data through shortcuts [3] | Azure Databricks Unity Catalog, Snowflake, Dremio catalog (preview), SharePoint List [3] |
| **Open mirroring** | Change data you write yourself | You or a partner land files in a landing zone URL per the open mirroring specification; Fabric merges inserts, updates and deletes [3] | Any application that can write the format |

Azure Database for MySQL mirroring is still in preview, and Google BigQuery mirroring is now generally available, as of December 2026 [3]. SharePoint List mirroring still carries a preview label in the source table, but Microsoft listed it as generally available in September 2026 [8]. SQL database in Fabric mirrors itself automatically; that item has its own unit, [SQL database in Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-sql-database/).

Notice that metadata mirroring is really a shortcut with a catalog on top. That is why the line between the two features feels blurry. The deciding question is still where the bytes live: with metadata mirroring they stay at the source [3].

### What a mirrored database gives you

Creating a mirrored database adds two things to your workspace [3]:

1. A managed replication process that writes the data into OneLake as Delta tables (Parquet files with a transaction log).
2. A SQL analytics endpoint for read-only T-SQL queries, usable from the query editor, SQL Server Management Studio or Visual Studio Code [3].

Because the result is Delta in OneLake, everything else in Fabric can use it: Spark notebooks, cross-database T-SQL queries with three-part names, and Power BI in Direct Lake mode [3].

### How fast is "near real time"?

The second video in this unit promises in its title to "sync your database in 15 seconds". Microsoft's wording is more careful. Changes "can be published as fast as every 15 seconds", and Fabric merges them immediately [3]. Actual latency depends on the regions of source and destination, the volume and frequency of changes, network bandwidth and, for on-premises sources, the compute of the data gateway [3]. A backoff logic lowers the polling when the source is quiet [3]. Treat 15 seconds as a best case, not a service level.

### Retention and time travel

Mirroring runs vacuum automatically to remove old Delta files. For mirrored databases created after mid-June 2025 the default retention is one day; older ones keep seven days [3]. You change it under **mirrored database** > **Settings** > **Delta table management**, or with the `retentionInDays` API property [3]. A shorter retention saves storage. A longer one lets you use Delta time travel for "what did this table look like yesterday?" questions.

## Shortcuts vs mirroring side by side

| Question | OneLake shortcut | Mirroring (database) |
|---|---|---|
| Is data copied? | No, pointer only [1] | Yes, replica in OneLake [3] |
| Typical source | Lakes and file stores, other Fabric items | Operational databases and warehouses |
| Format needed at source | Delta (or Iceberg) for tables; anything for Files [1] | Any supported database; Fabric converts to Delta [3] |
| Freshness | Reads the source at query time; schema changes propagate automatically, timing can vary [1] | Changes published as fast as every 15 seconds [3] |
| Load on the source | Every query reads from the source (caching helps for some clouds) [1] | Change capture on the source; queries hit OneLake, not the source |
| Compute cost | Reads count against the capacity holding the shortcut; external transactions are billed by the external provider [5] | Replication compute is free; queries are billed normally [3] |
| Storage cost | Paid where the data is stored [5] | Free up to 1 TB per capacity unit, then OneLake storage rates [3] |
| If the source moves or is renamed | Shortcut breaks [1] | Replication fails until fixed |
| If the Fabric capacity is paused | Reads through the shortcut fail until it resumes; source data unaffected | No replication; storage billed while paused [3] |
| Security from the source | Passthrough can enforce target permissions [2] | Source RLS, column permissions and masking are not propagated (Azure SQL) [4] |

## Permissions: who can see what

### Creating and deleting shortcuts

To create a shortcut you need Write permission on the item where the shortcut goes and Read access on the target [2]. Deleting needs only Write on the shortcut path [2]. For external sources, binding a shortcut to a cloud connection is also a permission check: only users who have permission on the connection can create shortcuts with it [1].

### Reading through a shortcut

OneLake combines the permissions of shortcut path and target path and applies the more restrictive one. A user with write access in the lakehouse but read-only access at the target cannot write to the target, and the reverse is also true [2].

### Passthrough versus delegated

This is the most important concept for anyone who builds shortcuts for other teams [2]:

- **Passthrough** is the default for same-tenant OneLake to OneLake shortcuts. The user's own identity goes to the target, so each user only sees what they could see at the source.
- **Delegated** uses an intermediate credential, such as a service principal, another account or an account key. It is the only option for cross-tenant OneLake shortcuts and for all external shortcuts. You then control access on the consumer side with OneLake security roles.

To switch an existing shortcut between passthrough and delegated, you delete and recreate it [2].

There is one exception that surprises people. When users read shortcuts through Power BI semantic models using **Direct Lake over SQL**, or through T-SQL in **delegated identity mode**, the item owner's identity is passed to the target, not the end user's. OneLake security roles still filter what the user sees, but permissions set directly at the target path for that user are bypassed [1][2]. Microsoft's fix is to use **Direct Lake over OneLake** or T-SQL in **user identity mode** [1]. Row-level security as a modeling topic comes later in [unit 14](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-row-level-security/).

### Mirroring and source security

For mirroring the rule is simpler and stricter. Taking Azure SQL Database as the example, row-level security is supported at the source but not propagated to OneLake; object-level permissions and dynamic data masking are not propagated either, and Purview sensitivity labels defined in Azure SQL are not mirrored [4]. In other words, the mirror is a new data store and you secure it again in Fabric. You can share a mirrored database with users without giving them workspace access, which also grants access to its SQL analytics endpoint [3]. Plan the share before anyone builds a report on it.

## Costs and capacity: who pays for what

Costs are where shortcuts and mirroring differ most, and where the cost unit of this course, [capacity, pricing and cost control](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/), picks up.

**Shortcuts** [5]:

- Reading data through a shortcut counts against the capacity of the workspace where the shortcut lives.
- Storage is billed to the capacity where the data actually sits.
- Because consumption lands on the consumer, the producer's capacity can be paused without breaking readers on other capacities.
- For external targets such as ADLS, OneLake does not count CU usage for the external request; the external service bills those transactions to you.

**Mirroring** on F2 or larger capacities [3]:

- One free terabyte of mirroring storage per capacity unit. An F64 gives 64 TB for mirroring only.
- You pay normal OneLake storage rates above that limit, and also while the capacity is paused.
- Background replication compute is free and does not use capacity units.
- Queries on mirrored data with SQL, Power BI or Spark are charged at regular rates.
- A running capacity is required. If the capacity is paused or deleted, nothing replicates.

OneLake storage itself is billed pay-as-you-go per GB and does not consume capacity units [5]. Prices change; check the Microsoft Fabric pricing page before you budget.

## Decision checklist

Answer these questions in order. The first clear "yes" usually decides.

1. **Is the data already in Fabric (another lakehouse, warehouse, mirrored database, semantic model)?** Use an internal shortcut. Copying inside OneLake only creates a second version.
2. **Is the data in ADLS Gen2, S3 or Google Cloud Storage, in Delta or Iceberg?** Use an external shortcut in Tables. Turn on caching for S3 and Google Cloud Storage.
3. **Is it raw files (CSV, JSON, images) in a lake, SharePoint or OneDrive?** Use a shortcut in Files, then transform with Spark or a pipeline into a Delta table. Microsoft's medallion guidance recommends exactly this for the bronze layer: "create a shortcut in the bronze layer instead of copying the data across" [7].
4. **Is the data in Azure SQL, SQL Server, Cosmos DB, PostgreSQL, Oracle, Snowflake, BigQuery or SAP?** Use database mirroring. Check the source limitations first.
5. **Is the data in Azure Databricks Unity Catalog?** Use metadata mirroring, which keeps the data in Databricks and gives you the catalog in Fabric [3].
6. **Is the source not on any list, but you control the application?** Use open mirroring and write change files into the landing zone [3].
7. **Do you need heavy transformation, data residency in a specific region, or full control over table maintenance?** Copy the data with a pipeline or notebook. The shortcuts video names these three cases as the clear reasons to copy, and they are a sensible rule of thumb.

## Worked example: one executive lakehouse, four sources

*Illustrative scenario, based on the example in the shortcuts video and extended with mirroring.*

A retailer has four Fabric workspaces: Sales, Finance, Master Data and Executive Analytics. The executive team needs revenue, budget and customer data in one model. In addition, the order system runs on Azure SQL Database, and the marketing agency drops campaign files into an S3 bucket.

**Step 1: Mirror the order database.** In the Sales workspace, create a mirrored database for the Azure SQL Database. Before you start, check the source against Microsoft's limitation list [4]:

- The logical server needs a system-assigned or user-assigned managed identity as primary identity (user-assigned is in preview).
- The connecting principal needs `ALTER ANY EXTERNAL MIRROR` (included in `db_owner`).
- Change Data Capture or Azure Synapse Link must not be enabled, and the database must not be mirrored in another workspace.
- Only 1,000 tables are mirrored. With "Mirror all data" Fabric takes the first 1,000 alphabetically by schema and table name.
- Tables with `json` or `vector` columns cannot be mirrored, and `datetime2(7)` values lose the seventh decimal.
- A DDL change on a mirrored table triggers a full reseed of that table.

**Step 2: Shortcut the agency files.** In the Sales lakehouse, create an external S3 shortcut in **Files** for the raw CSV drop, using a connection owned by a service account. Turn on caching with a 7-day retention in **Workspace settings** > **OneLake**. A notebook converts the files into a Delta table `campaign_results` in Tables.

**Step 3: Build the executive lakehouse with internal shortcuts.** In Executive Analytics, create a lakehouse and add Tables shortcuts to: the mirrored `orders` and `order_lines` tables, `campaign_results` from Sales, `budget` from Finance and `dim_customer`, `dim_product` and `dim_date` from Master Data. Name them without spaces.

**Step 4: Decide on identity.** Executive users should see all data, but Finance wants to control budget access. Use passthrough for the Finance shortcut so Finance permissions apply. Plan the semantic model as Direct Lake over OneLake, so the user identity reaches the targets [1].

**Step 5: Check costs.** Query load from executive reports runs on the Executive Analytics capacity, not on Finance's [5]. The mirrored order data counts toward the free mirroring storage of the Sales capacity [3].

The report builder sees nine clean tables. Only two systems (the database replica and the converted campaign table) store data physically in Fabric. There are no nightly copy jobs between workspaces.

## Common mistakes and how to avoid them

| Mistake | What happens | Fix |
|---|---|---|
| Deleting folders inside a shortcut to "clean up" | Data is deleted at the source if you have write access [1] | Delete the shortcut object, never its content, unless you mean it |
| Putting a Delta shortcut in Files | It never shows up in the SQL analytics endpoint or Power BI [1][6] | Recreate it in Tables |
| Spaces, "%" or "+" in shortcut names | Not recognized as a table or not allowed [1] | Use snake_case names |
| Expecting source RLS to work in the mirror | Every Fabric reader sees all rows [4] | Rebuild security in Fabric (SQL permissions, OneLake security, semantic model RLS) |
| Mirroring a 3,000-table ERP with "Mirror all data" | Only the first 1,000 tables alphabetically arrive [4] | Select the tables you need |
| Pausing the capacity to save money | Mirroring stops and storage becomes billable [3] | Keep a small capacity running for mirroring, or accept the gap |
| Moving or renaming a target folder | Every shortcut to it breaks [1] | Treat target paths as a contract; document them |
| Assuming "15 seconds" is guaranteed | Reports show older data during heavy load [3] | Show a "data as of" timestamp in reports |

## Limits to know (as of December 2026)

From Microsoft's shortcut documentation [1]:

- Up to 100,000 shortcuts per Fabric item.
- Up to 100 unique data source connections per item for external shortcuts. Internal shortcuts do not count.
- Up to 10 shortcuts on a single OneLake path.
- At most 5 direct shortcut-to-shortcut links.
- It can take up to a minute until the Table API recognizes a new shortcut.
- Lineage for shortcuts to warehouses and semantic models is not available yet. The workspace lineage view only shows shortcut relationships inside one workspace.

From the mirroring documentation [3][4]:

- Mirroring needs a running Fabric capacity.
- Azure SQL Database mirroring: 1,000 tables per database, no cross-tenant mirroring, writable primary only.
- Data types and features that block mirroring differ per source. Always open the source-specific limitations page before you promise a date.

## FAQ

### What is the difference between a shortcut and mirroring in Microsoft Fabric?

A shortcut is a pointer to data that stays where it is, in OneLake or in external storage [1]. Mirroring replicates a database into OneLake as Delta tables and keeps the replica in sync [3]. Shortcuts suit lake data, mirroring suits operational databases.

### Do OneLake shortcuts copy data?

No. Shortcuts behave like symbolic links and only store the reference [1]. Shortcut caching for S3, Google Cloud Storage and gateway sources keeps temporary file copies for 1 to 28 days to reduce egress, but that is a cache, not a managed copy [1].

### Is Fabric mirroring free?

Partly, as of December 2026. Replication compute is free and you get 1 TB of mirroring storage per capacity unit on F2 or larger capacities. Querying the mirrored data, storage above the free limit and storage while the capacity is paused are billed [3].

### Can I mirror an on-premises SQL Server into Fabric?

Yes. SQL Server is a supported database mirroring source [3]. Replication speed then also depends on the compute you give the on-premises data gateway [3].

### Why does my shortcut not appear as a table?

Usual causes: the shortcut is in Files instead of Tables, it sits in a subfolder of Tables, the name contains a space, or the target is not in a supported table format such as Delta [1]. It can also take up to a minute before a new shortcut is recognized [1].

### Does row-level security from Azure SQL Database carry over to the mirror?

No. RLS, object-level permissions and dynamic data masking are currently not propagated to the replicated data in OneLake [4]. Secure the mirrored database again in Fabric.

### What happens if I delete a shortcut?

Only the shortcut is removed and the target data stays unchanged. Deleting files or folders inside the shortcut is different: with write permission at the target, they are deleted at the source [1].

### Can I use shortcuts across tenants?

Yes, with cross-tenant OneLake to OneLake shortcuts, which always use delegated authentication [2]. Mirrored databases can also be shared across tenants with OneLake external data sharing, which creates a read-only shortcut in the consumer tenant [3].

## Conclusion and next steps

Shortcuts and mirroring solve the same business problem, too many copies, from two sides. A shortcut leaves the bytes where they are and gives you one name for them in OneLake. Mirroring takes the bytes out of a busy database and keeps a fresh Delta copy that every Fabric engine can read without touching the source again. In practice you will use both, often in the same lakehouse, as the worked example shows.

Three things decide whether your setup stays healthy: protect target paths like contracts, choose passthrough or delegated identity on purpose, and rebuild security for every mirror. Then check who pays for reads, because shortcuts move the compute bill to the consumer.

Next steps:

1. Create one internal shortcut between two of your workspaces and query it from the SQL analytics endpoint.
2. Pick one operational database and read its mirroring limitations page before you promise anything.
3. Continue with [unit 4: lakehouse or warehouse](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-lakehouse-vs-warehouse/), where you decide where curated tables should live.
4. Later in the course, [governance, domains and lineage](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-governance-domains-lineage/) shows how to keep track of shortcuts across many workspaces.

The full course outline is on the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/). For background on the terms used here, see the m365.fm entries on [OneLake shortcuts](https://www.m365.fm/entity/onelake-shortcuts/), [Fabric Mirroring](https://www.m365.fm/entity/fabric-mirroring/) and [OneLake security](https://www.m365.fm/entity/onelake-security/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, Fabric and Power BI.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read from their published source files in the MicrosoftDocs/fabric-docs GitHub repository (main branch), because learn.microsoft.com blocks automated fetches; "last updated" is the `ms.date` of that file.

1. OneLake shortcuts (last updated November 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts (S)
2. OneLake shortcut security (last updated July 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcut-security (S)
3. What is Mirroring in Fabric? (last updated November 19, 2026; includes the mirrored sources table, updated August 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/mirroring/overview (S)
4. Limitations in Microsoft Fabric mirrored databases from Azure SQL Database (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/mirroring/azure-sql-database-limitations (S)
5. OneLake compute and storage consumption (last updated September 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/onelake-consumption (S)
6. What is the SQL analytics endpoint for a lakehouse? (last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-sql-analytics-endpoint (S)
7. Implement medallion lakehouse architecture in Fabric (last updated February 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/onelake-medallion-lakehouse-architecture (S)
8. What's new in Microsoft Fabric? (last updated November 16, 2026; SharePoint List mirroring GA, September 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/whats-new (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Q&A "When should OneLake Shortcuts be preferred over Copy Activity", Fabric Community "Shortcut vs mirroring", Skool Microsoft Fabric community post, Redgate Simple Talk "Fabric and Azure SQL in a few clicks: Mirroring a Database", Hubsite365 "Azure Databricks: Mirror vs Shortcut".

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 3 "Shortcuts and mirroring". Videos: RZyWJKe4YrM "Microsoft Fabric Shortcuts: Stop Copying Your Data" (14:27; German transcript read; no English summary available) and VXDH72fCxNI "Microsoft Fabric Mirroring: Sync Your Database in 15 Seconds" (14:56; no transcript and no English summary available, only the title was used).
- Video checks: shortcuts video statements on Tables/Files, space in names, target list, caching (1 to 28 days, 1 GB, supported sources), deletion behavior and the three "copy instead" cases match [1] or are presented as the video's rule of thumb. The video says source changes are visible "immediately"; [1] says propagation time can vary, so the article uses Microsoft's wording. The mirroring video title "15 seconds" is qualified as a best case per [3].
- Boundaries: OneLake basics (unit 2), lakehouse vs warehouse (unit 4), SQL database in Fabric (unit 5), capacity pricing (unit 6), Direct Lake (unit 11), RLS (unit 14) and lineage (unit 15) are only linked.
- Our recommendation, not from a source: the decision checklist order, the worked example (illustrative, extended from the video's four-workspace example), the common mistakes table.
- Volatile: mirroring source list and preview status, free mirroring storage per CU, shortcut limits, delegated identity exception. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of RZyWJKe4YrM, the title of VXDH72fCxNI and 7 Microsoft Learn sources opened today (via GitHub source files). No pre-written source article exists for this course.
- Internal links: course page (3x), units 2 (previous), 4 (next), 5, 6, 11, 14, 15 (slugs from `artikel-slugs.txt`; written in parallel); entities onelake-shortcuts, fabric-mirroring, onelake-security, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,478.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked [1] to [7] in fabric-docs main: shortcut targets, Tables/Files rules, caching (1 to 28 days, 1 GB, supported sources), deletion behavior, limits (100,000 shortcuts, 100 connections, 10 per path, 5 chained, one minute), passthrough/delegated, Direct Lake over SQL exception, mirroring types, 15-second wording, backoff, retention (one day after mid-June 2025), 1 TB free per CU on F2+, paused capacity billing, Azure SQL limitations. All confirmed.
- Shortcut sync wording kept as Microsoft's: automatic schema sync, propagation time can vary [1].
- Corrected SharePoint List mirroring: removed "(preview)", added it as a database mirroring source and noted the preview label in the source table versus the September 2026 GA entry in What's new (new source [8]).
- Added that user-assigned managed identity for Azure SQL mirroring is in preview [4].
- No prices in this article.
- Word count (`wc -w`, H1 to end of conclusion): 4,506.

### Round B: critic/SEO/expert 2026-12-08

- Search intent (shortcut or mirroring) answered with a rule in the short answer before the first H2; keyword in H1, intro and H2s; meta title 48, description 153 characters; previous (unit 2) and next (unit 4) links correct; course page linked.
- Expert fixes: comparison table row "capacity paused" for shortcuts now says reads through the shortcut fail until the capacity resumes (transactions on a paused capacity are rejected); decision checklist no longer suggests SharePoint holds Delta or Iceberg tables, SharePoint and OneDrive moved to the raw-files step.
- Overlap check: OneLake cost basics and medallion design stay in units 2 and 4.
- Word count (`wc -w`, H1 to end of conclusion): 4,515.
