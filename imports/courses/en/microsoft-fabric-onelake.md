# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Fabric OneLake: One Copy, Security, Costs (51 characters) |
| Meta description | How Microsoft Fabric OneLake works: one lake per tenant, open Delta tables, ADLS-compatible access, two-plane security, storage and transaction costs. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-onelake/` |
| Main keyword | Microsoft Fabric OneLake |
| Search intent | Informational with a practical follow-up: "What is OneLake, how does the one copy idea work in practice, how do we connect to it, secure it and pay for it?" Audience: Power BI developers, data engineers and Fabric admins planning their first workspaces |
| Secondary keywords | what is OneLake, OneLake one copy, OneLake vs ADLS Gen2, OneLake security, OneLake file explorer, OneLake catalog, OneLake storage cost, OneLake endpoint, OneLake Delta Parquet, OneLake disaster recovery |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,441 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Microsoft Fabric OneLake explained one copy". Page one is Microsoft Learn ("What is OneLake?" and the training module "Understand OneLake"), the Fabric blog post "Microsoft OneLake in Fabric, the OneDrive for data" from 2023, the microsoft.com OneLake feature page and community threads asking whether "one copy" really means no copies.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "What is OneLake?" (March 9, 2026) | official definition, hierarchy, shortcuts, mirroring, security overview | no URI examples, no cost logic, no first-week plan |
| Fabric blog "OneDrive for data" (2023) | the original metaphor and vision | written before OneLake security, the catalog and storage tiers existed |
| microsoft.com OneLake feature page | positioning | marketing level |
| Community threads on "single copy" | real confusion from practitioners | no structured answer |

**Gaps this article fills:** The top results define OneLake but don't answer the follow-up questions: where exactly does my data sit, what is the path, who can read it, what does each read cost, and what happens if a region fails. This article explains the one lake per tenant model, the URI and endpoint format, the one copy principle with its real limits, the two security planes, the cost model (storage billed per GB, transactions from capacity) and resilience options. Shortcuts and mirroring have their own unit and are only introduced here.

---

# Microsoft Fabric OneLake: How One Lake and One Copy Work in Practice

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** OneLake is the single, logical data lake that every Microsoft Fabric tenant gets automatically. All Fabric workloads store their data there, and tables use the open Delta Parquet format (with Iceberg support), so Spark, T-SQL and Power BI can work on the same copy of the data [1]. OneLake is built on Azure Data Lake Storage and speaks the same APIs, so existing ADLS tools can connect to it [1][2]. You pay for storage per GB, while reads and writes draw from your Fabric capacity [6][7].

> **Key takeaways**
> - One tenant, one OneLake. You can't delete it or create a second one, and there is no infrastructure to provision [1].
> - The hierarchy is tenant, workspace, item, then folders and tables. In API terms, a workspace is a container and an item is a folder [1][2].
> - "One copy" means every Fabric engine reads the same Delta tables without exports. It does not mean your organization will never copy data again [1].
> - Security works on two planes: workspace and item roles control what you can do; OneLake security roles control which data Viewers can see, down to rows and columns [3].
> - Storage is billed pay-as-you-go per GB and does not consume capacity units. Transactions do consume capacity units, as of December 2026 [6].
> - Data is zone-redundant where available, soft delete keeps deleted files for seven days by default, and cross-region disaster recovery is a capacity setting you switch on [1][8].

> **About this unit:** This is unit 2 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit explains OneLake: the storage layer under every Fabric workload. The previous unit gave the [overview of Microsoft Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/what-is-microsoft-fabric/), and the next unit covers [shortcuts and mirroring](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-shortcuts-mirroring/).

## The problem OneLake solves

The second video in this unit, "Stop the Data Mess: How Microsoft Fabric OneLake Works", opens with a scene most data teams know. A sales table exists in a warehouse, a lakehouse, a Power BI import model and three team folders. Each copy started for a good reason. Soon the numbers no longer match, and the meeting turns into a debate about which number to trust. The video's point is sharp: the problem is not storage, it is trust.

Microsoft describes the same pattern from the platform side. Before OneLake, "organizations often created multiple lakes for different business groups", which made collaboration hard and "increased the risk of duplication" [1]. Every extra lake needs its own access model, monitoring and backup, and every extra copy needs a pipeline that can fail.

OneLake answers with two ideas:

1. **One lake for the whole organization.** "Every Fabric tenant comes with a single OneLake instance. You can't delete OneLake or create multiple OneLakes, and there's no infrastructure to provision or manage" [1].
2. **One copy of data for many engines.** "All Fabric analytics engines work with data directly in OneLake. You don't need to copy data to use it with another engine" [1].

Microsoft's own metaphor is "OneDrive for data": the overview page compares working in OneLake to "using OneDrive in Microsoft Office" [11]. The video "Microsoft Fabric OneLake: The 'OneDrive for Data' Explained" uses it well. With OneDrive, you save a file once and every Office app opens it. With OneLake, you land a table once and every Fabric engine reads it. The metaphor also holds for ownership: OneDrive does not force all departments into one folder, and OneLake does not force all teams into one workspace.

## One lake, many owners: the OneLake hierarchy

A single lake for a whole company sounds like a single giant folder where everybody steps on each other's work. Fabric avoids that with structure. Microsoft calls the model "centrally managed with distributed ownership" [1].

| Level | What it is | Who typically owns it |
|---|---|---|
| Tenant | The root of OneLake. "Tenant-level policies automatically protect any data that lands in OneLake" [1] | Fabric administrators |
| Domain (optional) | A logical grouping of workspaces, such as Finance or Operations [9] | Domain admins, business data owners |
| Workspace | A container that distributes "ownership and access policies". Each workspace is part of a capacity tied to a region and billed separately [1] | Team or project lead |
| Item | Lakehouses, warehouses, eventhouses, KQL databases, SQL databases and more, each built for a workload [1] | Engineers and analysts who build it |
| Folders and tables | `Tables/` and `Files/` in a lakehouse, schemas and tables in a warehouse [3] | The item owners |

The video "Stop the Data Mess" makes the right practical point: finance owns its workspace and decides who gets in, operations owns its own, and neither has to wait for a central team to create every folder. The tenant admin controls the outer boundary only.

### Regions inside one lake

One lake does not mean one region. A workspace sits on a capacity, and the capacity is tied to a region [1][8]. So one tenant's OneLake can hold finance data in West Europe and plant data in East US. The single namespace is logical. Where data physically lives follows the capacity, which matters for data residency and for cross-region costs.

## Where your data sits: paths, endpoints and tools

Because OneLake is built on ADLS Gen2 and supports its APIs, you can reach it with many tools you already have [1][2]. The details are worth knowing, because most connection errors come from small mistakes in the path.

### The OneLake URI

Every file in your tenant has an address made of workspace, item and path [2]:

```http
https://onelake.dfs.fabric.microsoft.com/<workspace>/<item>.<itemtype>/<path>/<fileName>
```

Three rules from the documentation [2]:

- **The account name is always `onelake`.** The container is your workspace name. The path starts at the item, for example `/SalesLakehouse.Lakehouse/Files/`.
- **The item type is part of the name.** Item names can repeat across types, so you must add the type as an extension, such as `.lakehouse` or `.warehouse`.
- **GUIDs are safer than names.** You can use the workspace GUID and item GUID instead. GUIDs never change, even if someone renames the workspace or item. You find them in the URL in the Fabric portal.

For Spark and other tools that use the ABFS driver, the format changes [2]:

```http
abfss://<workspace>@onelake.dfs.fabric.microsoft.com/<item>.<itemtype>/<path>/<fileName>
```

The ABFS format doesn't allow spaces or other special characters in the workspace name. Use GUIDs in that case, or avoid spaces in workspace names from the start [2].

### Regional endpoints and data residency

The global endpoint works everywhere. But Microsoft warns that if you query data in another region through it, "there's a possibility that data could leave your region during the endpoint resolution process" [2]. If residency matters, use the regional endpoint of the workspace's capacity: `https://<region>-onelake.dfs.fabric.microsoft.com`, for example `https://westus-onelake.dfs.fabric.microsoft.com` [2]. For private endpoints, you must use the workspace fully qualified domain name instead [2].

### Authentication

OneLake uses Microsoft Entra ID. Tools pass a bearer token, and OneLake "only requires your user token and doesn't care about your Azure subscription" [2]. Tokens must be in the `Storage` audience [2]. Service principals work too, but a tenant admin must allow them in the developer tenant settings first [3].

### Tools that connect

| Tool | Use it for | Notes |
|---|---|---|
| Fabric portal | Browsing items, loading files, previewing tables | The default for most users |
| OneLake file explorer for Windows | Drag-and-drop uploads, opening files in Excel | Creates placeholders, downloads on double-click [5] |
| Azure Storage Explorer | Admin-style browsing and bulk upload | Uses ADLS APIs [1][2] |
| Azure Databricks, Azure Synapse Analytics | Reading or writing Delta tables from outside Fabric | Through the ADLS-compatible endpoint [1] |
| Python, .NET, Java SDKs for ADLS | Scripts and applications | Swap the ADLS endpoint for the OneLake one [2] |

If an ADLS tool refuses to connect, the most common cause is URL validation. OneLake uses `dfs.fabric.microsoft.com`, not `dfs.core.windows.net`, and some tools reject the unknown endpoint [2].

Some operations don't work through ADLS APIs at all. Because OneLake is SaaS, "managing permissions or updating items, must be done through Fabric experiences" [2].

### OneLake file explorer in practice

The file explorer app brings OneLake into Windows File Explorer. You see every workspace and item you can access. Syncing pulls metadata and creates placeholders; data downloads only when you open a file [5]. Things to know, as of December 2026 [5]:

- It runs on Windows 10 and 11. Local content sits under `%USERPROFILE%\OneLake - Microsoft\`.
- Changes you make locally sync up automatically. Changes made elsewhere don't sync down until you right-click and select **OneLake > Sync from OneLake**.
- It doesn't support environments that need a network proxy.
- OneLake is case sensitive and Windows is not. If two files differ only in case, Windows shows only the oldest one.
- Admins can turn it off with the tenant setting **Users can sync data in OneLake with the OneLake File Explorer app**.

The file explorer is a good bridge for business users who still keep reference data in Excel. It is not a replacement for a pipeline.

## The one copy principle, and where it stops

"One copy" is the most quoted OneLake idea and the most misunderstood one. Here is what it means precisely.

### What one copy means

All Fabric engines, T-SQL, Apache Spark, Analysis Services and others, store tables in OneLake in "the open Delta Parquet format" [1]. Delta Lake is "the standard table format across all Fabric workloads" [9]. Because the format is shared, the engines can read each other's tables.

Microsoft's own example [1]: SQL engineers build a warehouse with T-SQL. A data scientist attaches a Spark notebook and reads those tables directly, "without any special connectors or data exports. Both the SQL queries and the Spark jobs operate on the one copy of the data in OneLake." Business users then build Power BI reports with Direct Lake, which "loads and refreshes large volumes of data quickly without making a copy" [1].

OneLake also handles Apache Iceberg. Through metadata virtualization, Iceberg tables can be read as Delta tables in Fabric, and Delta tables can be read by Iceberg readers such as Snowflake [1].

### What one copy does not mean

The third video, "Microsoft Fabric OneLake: The One Copy Principle Explained", is accurate on the mechanics. In practice, keep these limits in mind:

- **Medallion layers are still copies.** Bronze, silver and gold tables are deliberate, transformed versions of the data. One copy removes copies made only to switch engines. It doesn't remove copies that add value.
- **Import models are still copies.** A Power BI semantic model in import mode loads data into its own storage. Only Direct Lake reads the Delta tables in place. [Unit 11 on Direct Lake](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/) explains the trade-offs.
- **Data outside OneLake needs a shortcut or mirroring.** A shortcut is "a reference to data stored in other file locations" such as ADLS, Amazon S3 or another workspace [1]. Database mirroring "continuously replicates data from an operational database into OneLake as analytics-ready Delta tables" [1]. That replica is a copy, managed for you. [Unit 3](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-shortcuts-mirroring/) covers when to use which.
- **Writes are single-engine.** Several engines can read a table, but Microsoft notes that "Fabric supports only single-engine writes to data" [10]. A warehouse table is written by the warehouse; a lakehouse table by Spark or other lakehouse tools. [Unit 4 on lakehouse vs warehouse](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-lakehouse-vs-warehouse/) helps you pick.

A useful way to say it in a design review: one copy per meaning, not one copy per tool.

## Security on two planes

OneLake security is where many first Fabric projects go wrong. People grant workspace roles generously, then wonder why a Viewer can't query a table, or why a Contributor can see everything. The documentation explains the model with two planes [3].

| Axis | Control plane | Data plane |
|---|---|---|
| What it governs | Management actions on items: create, configure, share, delete | Access to the data itself: read and write tables and files |
| Where it's set | Workspace roles and item permissions | OneLake security roles on an item |
| Granularity | Item level | Down to rows and columns |
| Who it affects | Everyone in the workspace | Mainly Viewers or users with Read permission |

### Workspace roles and data

The default data access of each workspace role, as documented on September 1, 2026 [3]:

| Role | Can edit OneLake security? | Can write data and create items? | Can read data in OneLake? |
|---|---|---|---|
| Admin | Yes | Yes | Yes |
| Member | Yes | Yes | Yes |
| Contributor | No | Yes | Yes |
| Viewer | No | No | No, unless a OneLake security role grants it |

The key lesson: **Admin, Member and Contributor can read and write all data in the workspace.** OneLake security roles don't restrict them [3]. If someone must see only part of the data, give them Viewer or item-level Read, not Contributor.

### OneLake security roles

Admins and Members can create OneLake security roles on an item. Each role has a permission (Read or ReadWrite), a type (only Grant roles exist), the data in scope (tables, folders, schemas, with optional row-level and column-level security) and its members [3][10]. The model is "deny-by-default": users have no data access unless a role grants it [10]. Lakehouses start with a **DefaultReader** role that gives anyone with the ReadAll permission access to the data. Edit or delete it if that is too broad [3].

The big promise is consistency. Microsoft says OneLake "stores these roles and automatically enforces them across all analytics experiences", whether a user queries via SQL, runs a Spark notebook or opens a Power BI report [1]. Two limits from the documentation [10]: roles that grant ReadWrite can't contain row-level or column-level rules, and non-schema lakehouses don't support data preview for row- and column-secured tables, so use schema-enabled lakehouses with OneLake security.

On status: Microsoft announced at FabCon 2026 that OneLake security would become generally available within weeks [12], and the security documentation shows no preview label as of December 2026 [3][10]. Authorized third-party engines that enforce OneLake security are still in preview [3]. Row-level security in semantic models is a separate topic, covered in [unit 14 on Fabric row-level security](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-row-level-security/).

### Tenant settings, labels, audit and encryption

- **External apps.** The tenant setting **Users can access data stored in OneLake with apps external to Fabric** decides whether ADLS tools and the file explorer can reach OneLake at all. When it is off, internal engines such as Spark still work [3]. It must be on to use shortcuts with OneLake security [3].
- **Sensitivity labels and DLP.** You can label OneLake items like documents, and DLP policies can detect sensitive uploads or downloads [1].
- **Audit.** OneLake diagnostics, enabled per workspace, streams data access events into a lakehouse you choose. Control-plane changes, such as role or shortcut changes, go to the Fabric audit log [1][3].
- **Encryption.** Data is encrypted at rest with Microsoft-managed keys by default, with customer-managed keys as an option. Data in transit uses at least TLS 1.2 [3].

The first OneLake video mentions Purview lineage and labels and managed private endpoints as answers to the "single point of failure" worry. That matches the documentation in principle. Its phrase that "Synapse" analyzes the lake uses older branding. Today these are the Fabric Data Engineering and Data Science workloads [9]. Its claim that the Fabric tenant switch is off by default is checked in [unit 1](https://www.m365.fm/learn/course/fabric-analytics-professional/what-is-microsoft-fabric/).

## Find and govern data: the OneLake catalog

A single lake is only useful if people can find things in it. The **OneLake catalog** is "the central experience in Microsoft Fabric for discovering data, understanding governance status, and managing security" [4]. You open it with the OneLake icon in the Fabric navigation pane. It has three tabs [4]:

| Tab | Use it to | Typical user |
|---|---|---|
| Explore | Find, browse and inspect items with filters by domain, workspace, type and endorsement | Everyone |
| Govern | See governance insights and recommended actions; reach tenant settings, capacities and workspaces | Data owners, Fabric admins |
| Secure | Review workspace roles and OneLake security roles across items, audit permissions | Workspace and security admins |

The catalog is also embedded in Teams, Excel and Copilot Studio, and there is a Catalog Search REST API [4]. Items carry metadata such as descriptions, owners, schema, lineage and usage, and owners see sensitivity label coverage, tags and endorsements [1]. Domains, endorsement and lineage are part of [unit 15 on governance](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-governance-domains-lineage/).

## What OneLake costs

OneLake has two cost dimensions, and they are billed differently [6][7].

**Storage.** "OneLake storage is billed at a pay-as-you-go rate per GB of data used and doesn't consume Fabric Capacity Units" [6]. Your bill shows a separate "OneLake Storage" line [7]. Billing is pro-rated through the month: storing 1 TB from day 1 adds about 33 GB of billable storage per day [7]. Soft-deleted data is billed at the same rate as active data [6][7]. Mirroring storage is free up to a limit that depends on your capacity SKU [6].

**Transactions.** Reads, writes and listings "consume Fabric Capacity Units" from the capacity of the workspace [6][7]. OneLake counts a transaction per 4 MB block for larger files. The rate table lists, for example, 104 CU seconds per 10,000 hot reads [6]. The table also shows hot, cool and cold rates, so storage tier affects transaction cost.

**Paused capacities.** Paused capacities still pay for storage, but all transactions to them are rejected [6]. Data in a paused capacity remains readable through a shortcut from an active capacity, because shortcut reads are billed to the reader's capacity [7]. [Unit 3](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-shortcuts-mirroring/) covers that cost split.

**Monitoring.** Use the **Storage** tab of the Fabric Capacity Metrics app for totals per workspace, and **Workspace settings > OneLake > Storage report** for per-item sizes [6]. Since May 2026 the metrics app reports OneLake compute at workspace level under one **OneLake** item; use OneLake diagnostics for item detail [7].

Two changes to watch, as of December 2026. On-demand billing for OneLake, including a zero-provisioned F0 capacity, is in preview [6]. And Microsoft says that from November 15, 2026, OneLake operations that Spark workloads generate are fully reported, so Spark-heavy capacities might see higher OneLake CU consumption [6]. Prices and sizing are covered in [unit 6](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/).

## Resilience: redundancy, soft delete and disaster recovery

The "one lake" idea raises a fair question, which the first video in this unit asks out loud: is one lake a single point of failure? The documentation answers in layers [8]:

- **In the region.** OneLake uses zone-redundant storage (ZRS) where available, copying data across three availability zones. Elsewhere it uses locally redundant storage (LRS). Microsoft quotes at least 12 nines of durability for ZRS and 11 nines for LRS over a year.
- **Across regions.** Disaster recovery is a capacity setting. When on, data is geo-replicated to the Azure paired region, which you can't choose. Replication is asynchronous at file level, so a regional failover "can result in data loss and inconsistencies between files" [8]. Geo-replicated storage is billed as BCDR storage [6].
- **Against mistakes.** Soft delete keeps deleted files for seven days by default. Workspace admins can change the period or turn it off [8].

For most analytics workloads, ZRS plus soft delete is enough. Turn on disaster recovery for capacities that hold data you can't rebuild from source systems.

## Worked example: setting up OneLake for a sales analytics team

**Situation.** A wholesaler with 2,000 employees has an F64 capacity in West Europe. Sales, finance and supply chain each want their own analytics. A data engineer, two Power BI developers and one finance analyst form the first team.

**Step 1: structure.** The Fabric admin creates three workspaces: *Sales-Data*, *Finance-Data* and *Sales-Reports*. Names have no spaces, so ABFS paths work without GUIDs [2]. All three are assigned to the F64 capacity.

**Step 2: roles.** The data engineer is Admin on *Sales-Data*. The two report developers are Contributors on *Sales-Reports* but only Viewers on *Sales-Data*. The finance analyst is Viewer on *Sales-Data* [3].

**Step 3: data.** The engineer loads ERP extracts into a schema-enabled lakehouse *SalesLakehouse* and builds silver and gold Delta tables with a notebook [10].

**Step 4: data-plane security.** The engineer edits the DefaultReader role so it no longer covers everything. A new OneLake security role *Sales-Gold-Read* grants the report developers Read on the gold schema, with column-level security that hides the purchase cost column of the margin table. A second role *Finance-Margin* grants the finance analyst Read on the full margin table [3][10]. Keep the two groups separate, because a user in both roles gets the combined access.

**Step 5: consumption.** The report developers build a Direct Lake semantic model in *Sales-Reports* on the gold tables. The finance analyst opens the same tables from Excel through the OneLake catalog [4].

**Step 6: cost and safety.** The engineer enables OneLake diagnostics on *Sales-Data*, checks the storage report monthly and leaves soft delete at seven days. Disaster recovery stays off because all data can be reloaded from the ERP [8].

**Result.** One set of gold tables, read by Spark, SQL, Power BI and Excel, with one security definition. The team made exactly the copies it wanted (bronze, silver, gold) and no others.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Making analysts Contributors "so they can work" | They can read and write all data in the workspace | Separate data and report workspaces; Viewer plus OneLake security roles on data [3] |
| Leaving DefaultReader unchanged | Everyone with ReadAll sees the whole lakehouse | Review and narrow default roles [3] |
| Spaces and special characters in workspace names | ABFS paths fail, file explorer sync breaks | Short names without spaces, or use GUIDs [2][5] |
| Using the global endpoint for cross-region reads | Possible data residency issue | Use the regional endpoint [2] |
| Calling every table "one copy" | Import models and mirrored replicas are forgotten in cost and security plans | One copy per meaning; document deliberate copies |
| Ignoring soft-deleted data in cost reviews | Storage bill higher than expected | Soft-deleted files are billed like active data [6] |
| Assuming disaster recovery is on | Region outage means downtime or loss | Enable it per capacity where needed [8] |

## Limits to know (as of December 2026)

- **One OneLake per tenant.** You can't create a second lake or delete it [1].
- **ADLS parity is not complete.** Permissions and item updates must be done in Fabric, not through ADLS APIs [2].
- **OneLake security roles are Grant only.** There are no Deny roles, and ReadWrite roles can't carry row or column rules [10].
- **File explorer** is Windows only and doesn't work behind a network proxy [5].
- **Trial capacities** store up to 1 TB in OneLake, as covered in unit 1.
- **Disaster recovery** depends on an Azure paired region where Fabric is supported, and you can't choose the secondary region [8].
- **Preview features.** On-demand billing and authorized third-party engines for OneLake security are preview [3][6].

## FAQ

### What is OneLake in Microsoft Fabric?

The single logical data lake that comes with every Fabric tenant. All Fabric workloads store data there, tables use open Delta Parquet or Iceberg formats, and it is built on Azure Data Lake Storage [1].

### Is OneLake the same as Azure Data Lake Storage Gen2?

It is built on ADLS and supports ADLS Gen2 and Blob APIs, so many tools work unchanged [1][2]. But OneLake is SaaS: there is no storage account to create, one lake per tenant, workspace-based security and capacity-based transaction billing [1][6].

### Does OneLake really avoid copying data?

For Fabric engines, yes. Spark, T-SQL and Power BI Direct Lake read the same Delta tables [1]. Your own transformation layers, import models and mirrored databases are still copies. Shortcuts avoid copies for data outside OneLake [1].

### How much does OneLake storage cost?

Storage is billed pay-as-you-go per GB per month and doesn't consume capacity units. Reads and writes consume capacity units from your Fabric capacity [6]. See Microsoft's Fabric pricing page for current regional prices and [unit 6](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/) for sizing.

### How do I access OneLake from outside Fabric?

Use any ADLS-compatible tool with the endpoint `onelake.dfs.fabric.microsoft.com`, the workspace as container and the item with its type as the first folder [2]. The tenant setting for apps external to Fabric must be on [3].

### Who can see data in OneLake?

Workspace Admins, Members and Contributors can read all data in the workspace. Viewers and users with item Read permission see only what OneLake security roles grant them, down to rows and columns [3].

### Can I recover deleted files in OneLake?

Yes, within the soft delete period, seven days by default. Workspace admins can change it [8].

## Conclusion and next steps

OneLake is the part of Fabric you never create but always use. One lake per tenant gives you one namespace and one set of rules. Workspaces give teams ownership inside it. Open Delta tables let every engine read the same data, which removes the copies made only to switch tools. Security works on two planes, so keep data workspaces tight and grant data through OneLake security roles. Storage costs per GB, transactions cost capacity, and resilience is layered.

Start this week:

1. Draw your planned workspaces and decide which ones hold data and which hold reports.
2. Check who is Contributor or higher on data workspaces.
3. Review the DefaultReader role on existing lakehouses.
4. Open the OneLake catalog and the storage report to see what you already have.
5. Decide, per capacity, whether disaster recovery is needed.

Next, continue with [unit 3 on shortcuts and mirroring](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-shortcuts-mirroring/), which shows how to bring data from outside into OneLake without building copy pipelines. Glossary entries on m365.fm: [OneLake](https://www.m365.fm/entity/onelake/), [OneLake security](https://www.m365.fm/entity/onelake-security/), [OneLake shortcuts](https://www.m365.fm/entity/onelake-shortcuts/), [Delta Lake](https://www.m365.fm/entity/delta-lake/), [Azure Data Lake Storage](https://www.m365.fm/entity/azure-data-lake-storage/) and [Fabric lakehouse](https://www.m365.fm/entity/fabric-lakehouse/). The full course is on the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, Fabric, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown in the page metadata. Microsoft Learn pages were read from their published source files in the MicrosoftDocs/fabric-docs GitHub repository; [12] was opened with WebFetch.

1. What is OneLake? (last updated March 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/onelake-overview (S)
2. Connecting to Microsoft OneLake (OneLake access and APIs; last updated May 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/onelake-access-api (S)
3. Data security in OneLake (get started with OneLake security; last updated September 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/security/get-started-security (S)
4. OneLake catalog overview (last updated August 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/governance/onelake-catalog-overview (S)
5. Use OneLake file explorer to access Fabric data (last updated August 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/onelake-file-explorer (S)
6. OneLake compute and storage consumption (last updated September 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/onelake-consumption (S)
7. Fabric capacity and OneLake consumption (last updated May 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/onelake-capacity-consumption (S)
8. Disaster recovery and data protection for OneLake (last updated March 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/onelake-disaster-recovery (S)
9. Microsoft Fabric terminology (last updated July 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/fabric-terminology (S)
10. How OneLake security controls data access (last updated August 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/security/data-access-control-model (S)
11. What is Microsoft Fabric? (last updated March 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/microsoft-fabric-overview (S)
12. FabCon and SQLCon 2026: What's new in Microsoft OneLake (2026). Microsoft Fabric Updates Blog. https://blog.fabric.microsoft.com/en-us/blog/fabcon-and-sqlcon-2026-whats-new-in-microsoft-onelake/ (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Fabric blog "Microsoft OneLake in Fabric, the OneDrive for data" (2023), microsoft.com OneLake feature page, Microsoft Learn training unit "Understand OneLake", Fabric community thread "Fabric OneLake Single Copy".

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 2 "OneLake" ("One data lake for the whole tenant and the one copy principle"). Videos: VCfNFz0aGro "Microsoft Fabric OneLake: The 'OneDrive for Data' Explained" (19:23; no English summary; German transcript read in parts; "Synapse" branding flagged; "Fabric switch off by default" flagged: the current enable page gives no default; linked to unit 1), HUHTLc6pHvw "Stop the Data Mess: How Microsoft Fabric OneLake Works" (16:49; no English summary; German transcript read in parts; copy-chaos scenario and ownership model reused in prose), d48b57nuleg "Microsoft Fabric OneLake: The One Copy Principle Explained" (14:26; English summary read; mechanics match [1]).
- Boundaries: tenant, capacity, licensing and enabling Fabric are in unit 1; shortcuts and mirroring in unit 3; lakehouse vs warehouse in unit 4; pricing in unit 6; Direct Lake in unit 11; semantic model RLS in unit 14; domains and lineage in unit 15. Only introduced and linked here.
- OneLake security status: Learn pages [3][10] carry no preview label; the FabCon 2026 blog [12] says GA "in the coming weeks" (post undated in the fetched copy). Text says GA was announced at FabCon 2026 as coming within weeks, with no date (corrected in Round A).
- "One copy per meaning" and the worked example are our recommendation and illustration, not from a source.
- Volatile: storage tiers and CU rates, on-demand billing (preview), metrics app reporting change (May 2026), Spark reporting correction (November 15, 2026), OneLake catalog tabs. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary of d48b57nuleg, German transcripts of all three videos and 12 sources opened today (11 Microsoft Learn, 1 Fabric blog). No pre-written source article existed for this course.
- Internal links: course page (3x), units 1 (previous), 3 (next), 4, 6, 11, 14, 15 (slugs from `artikel-slugs.txt`; written in parallel); entities onelake, onelake-security, onelake-shortcuts, delta-lake, azure-data-lake-storage, fabric-lakehouse, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,446.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked [1][2][3][5][6][7][8][10] in fabric-docs main: hierarchy, URI and ABFS rules, regional endpoint, file explorer behavior, storage and transaction billing (104 CU seconds per 10,000 hot reads, 33 GB per day example, May 2026 metrics change, November 15, 2026 Spark reporting, F0 on-demand preview), ZRS/LRS durability, seven-day soft delete, workspace role table. All confirmed; dates match `ms.date`.
- OneLake security status corrected: the FabCon 2026 post [12] says GA "in the coming weeks", not that GA was declared at FabCon. Text now says that and cites the missing preview label in [3][10]. A separate Fabric blog post "OneLake security (Generally Available)" exists in search results but could not be opened, so no GA date is given.
- No prices in this article.
- Word count (`wc -w`, H1 to end of conclusion): 4,451.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered before the first H2; keyword in H1, intro and H2s; meta title 51, description 150 characters; previous (unit 1) and next (unit 3) links correct; course page linked.
- Expert fix: worked example step 4 described column-level security backwards (a Read role on the margin table "hiding" cost from non-members). Now the report developers' role carries the CLS and finance gets a separate full-read role, with a note that roles combine for users in both.
- Repetition with unit 3: shortcut cost split condensed to one sentence with a link; repeated "tenant switch off by default" discussion reduced to a pointer to unit 1.
- Word count (`wc -w`, H1 to end of conclusion): 4,441.
