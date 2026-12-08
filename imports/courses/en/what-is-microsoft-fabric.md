# SEO metadata

| Field | Value |
|---|---|
| Meta title | What Is Microsoft Fabric? Workloads, Capacity, Power BI (55 characters) |
| Meta description | What Microsoft Fabric is, which workloads it includes, how tenant, capacity and workspace fit together and what it changes for Power BI teams. (142 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/what-is-microsoft-fabric/` |
| Main keyword | what is Microsoft Fabric |
| Search intent | Informational with a practical follow-up: "What is Microsoft Fabric, how is it built, what does it mean for our Power BI setup, and how do we try it safely?" Audience: Power BI developers, BI leads and Microsoft 365 or data admins who meet Fabric for the first time |
| Secondary keywords | Microsoft Fabric workloads, Fabric capacity, Fabric workspace, Fabric items, Fabric vs Power BI, enable Microsoft Fabric, Fabric tenant setting, Fabric trial, Fabric free license, F SKU |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,410 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "what is Microsoft Fabric". Page one is dominated by Microsoft: the Learn overview "What is Microsoft Fabric?", the microsoft.com "Data 101: What is Fabric" page and the original Azure blog announcement from 2023.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "What is Microsoft Fabric?" (March 18, 2026) | official workload list, architecture diagram, OneLake and Real-Time hub | no licensing logic, no admin path, nothing on what changes for existing Power BI teams |
| microsoft.com "What is Fabric" (Data 101) | plain-language positioning | marketing level, no setup steps, no limits |
| Azure blog announcement (2023) | history and original vision | outdated product names and workload list |

**Gaps this article fills:** The top results explain the workloads but not the four building blocks a team must understand before it creates anything: tenant, capacity, workspace and item. They also skip the question most readers actually have: "We already run Power BI. What changes?" This article maps the workloads, explains the license and capacity logic in plain terms, shows the exact admin path to turn Fabric on for a pilot group, lists what the 60-day trial includes and excludes, and gives a worked pilot plan. OneLake, lakehouse versus warehouse, pricing and the Premium transition each have their own unit in this course and are only introduced here.

---

# What Is Microsoft Fabric? Workloads, Capacity and What Changes for Power BI

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft Fabric is Microsoft's software-as-a-service analytics platform. It brings data integration, data engineering, data warehousing, data science, real-time analytics, databases and Power BI into one environment that shares one storage layer, OneLake, and one compute model, capacity [1]. Power BI is not replaced. It is one of the Fabric workloads [1][4]. To build Fabric items such as lakehouses or notebooks, you need the tenant setting turned on and a workspace on an F, P or trial capacity [3][4].

> **Key takeaways**
> - Fabric is one platform with several workloads: Data Factory, Data Engineering, Data Warehouse, Data Science, Real-Time Intelligence, Databases, Fabric IQ (preview), Industry Solutions and Power BI [1][2].
> - Every workload stores its data in OneLake, one logical data lake per tenant, in the open Delta Lake format by default [1][2].
> - Four building blocks decide what users can do: the tenant, the capacity, the workspace and the item [2][3].
> - Per-user licenses such as Power BI Pro and Premium Per User do not provide Fabric capacity. Non-Power BI items need an F, P or trial capacity [3][4].
> - Admins control Fabric with the **Users can create Fabric items** tenant setting, for everyone or for specific security groups, and capacity admins can override it [4].
> - The free trial gives a capacity for 60 days, but Copilot, data agents and Private Link are not included, as of December 2026 [5].

> **About this unit:** This is unit 1 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit gives you the map: what Fabric is, how it is built and what it changes for Power BI teams. The next unit explains [OneLake and the one copy principle](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-onelake/).

## Why Fabric exists: from a tool chain to one platform

Most analytics estates grew one tool at a time. A data lake in one Azure subscription, a SQL warehouse somewhere else, an integration tool that copies data between them, a streaming service for logs, and Power BI at the very end of the chain. Each tool has its own security model, its own copy of the data and its own bill. When a number in a report looks wrong, the team traces it back through four systems.

Microsoft's answer is a single SaaS platform. In Microsoft's words, Fabric "supports end-to-end data workflows, including data ingestion, transformation, real-time stream processing, analytics, and reporting", with experiences that "operate over a shared compute and storage model" [1]. Three design choices follow from that sentence:

1. **One storage layer.** All workloads read and write OneLake, "a unified logical data lake built on Azure Data Lake Storage" [1]. You don't copy data from the engineering tool to the reporting tool. Unit 2 covers this in depth.
2. **One open table format.** Delta Lake is "the standard table format across all Fabric workloads", and ingested data is stored as Delta tables by default [2]. Spark, T-SQL and Power BI read the same tables.
3. **One compute pool.** A capacity is "a dedicated set of resources" that all workloads draw from, measured in capacity units (CUs) [2]. You don't buy a separate server for each engine.

Because Fabric is SaaS, you don't manage resource groups, regions or redundancy settings for the storage. Microsoft states plainly: "You don't need an Azure account to use Fabric" [1]. You do need Azure if you want to buy F capacity there, but the platform itself runs in the Fabric portal.

The first video in this unit, "What Is Microsoft Fabric? Unified Data Platform Explained", tells the same story with a building metaphor: every tool is a room in one house, and OneLake is the shared foundation. That matches the documentation. Two statements in the video need a caution. It says mirroring is "free" with no extra cost. Microsoft's consumption page is more precise: mirroring storage is free "up to a certain limit" based on the capacity SKU you buy [9]. Unit 3 gives the current numbers. The video also quotes a 36 percent performance gain over six months. We could not verify that figure in current Microsoft documentation, so treat it as a claim from a specific announcement, not a planning number.

## The Fabric workloads at a glance

A workload is "a collection of capabilities targeted to a specific functionality" [2]. Each workload brings its own item types. The table summarizes the workloads Microsoft lists as of December 2026 [1][2]. The third column is our short version of who uses it and why.

| Workload | Typical items | Who uses it and for what |
|---|---|---|
| Data Factory | Pipelines, Dataflows Gen2, copy jobs | Integration teams: ingest and orchestrate data from more than 200 connectors [1] |
| Data Engineering | Lakehouses, notebooks, Spark job definitions | Data engineers: large-scale transformation with Apache Spark |
| Data Warehouse | Warehouses | SQL teams: transactional T-SQL warehousing, data stored in Delta format [1] |
| Data Science | Notebooks, experiments, ML models | Data scientists: train and deploy models, feed predictions into reports |
| Real-Time Intelligence | Eventstreams, eventhouses, KQL databases | Operations and IoT teams: analyze data in motion, such as logs and sensor readings |
| Databases | SQL database in Fabric, mirrored databases | App and database teams: operational databases and replication into OneLake |
| Fabric IQ (preview) | Ontology, data agents, operations agents, semantic models | Business and AI teams: shared business semantics and agents [1] |
| Industry Solutions | Industry data solutions | Sector-specific data models and analytics |
| Power BI | Semantic models, reports, dashboards, paginated reports, apps | Analysts and report developers: modeling, visualization and sharing |

Two shared services sit under all of them. **OneLake** is the storage. The **OneLake catalog** is the place to find, explore, govern and secure items across the tenant [1][10]. Copilot features run across workloads, and Microsoft Purview adds protection and compliance controls for supported Fabric data [1].

Microsoft also describes Fabric as an implementation of a "data mesh architecture" [1]. In practice, that means each business area can own its own workspaces and data products, while the tenant sets common rules. Domains, covered later in this course, are how you express that ownership.

### How the workloads connect

The value of Fabric is not any single workload. It is that the output of one workload is the input of the next without a copy. A typical flow:

1. A Data Factory pipeline lands raw sales files in a lakehouse.
2. A Spark notebook cleans them into Delta tables.
3. A warehouse or the lakehouse SQL analytics endpoint exposes them to SQL users.
4. A Power BI semantic model in Direct Lake mode reads the same tables from OneLake, "without importing data or using DirectQuery" [2].
5. A report and, later, a data agent answer business questions on top.

The second video, "Microsoft Fabric Ecosystem: OneLake, Lakehouse and Power BI", walks through exactly this chain with bronze, silver and gold layers. It mentions the "default semantic model" that a lakehouse creates. That is outdated: since September 5, 2025, default semantic models are no longer created automatically, and existing ones were decoupled into independent semantic models by November 30, 2025 [8]. Create your semantic model on purpose. [Unit 10 on the Fabric semantic model](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model/) shows how.

## The four building blocks: tenant, capacity, workspace, item

Almost every Fabric question ("Why can't I create a lakehouse?", "Who pays for this notebook?", "Why can my colleague see this report but not the table?") comes back to four terms. Microsoft defines them in its terminology page [2] and its licensing page [3].

| Building block | Microsoft definition (short) | What it decides |
|---|---|---|
| Tenant | "A single instance of Fabric for an organization, aligned with a Microsoft Entra tenant" [2] | Tenant settings, the one OneLake, identity |
| Capacity | "A dedicated set of resources that you can use at a given time" [2] | Compute power, region, which items can run, billing |
| Workspace | "A collection of items ... It acts as a container that uses capacity ... and provides controls for who can access the items" [2] | Access roles, collaboration boundary, capacity assignment |
| Item | "An object in Fabric, such as a lakehouse, notebook, warehouse, or eventhouse" [2] | The actual work: data, code, reports |

### Tenant

Fabric runs in your Microsoft Entra tenant. Most organizations have one tenant, so they have one Fabric instance and one OneLake [3][7]. Tenant settings, managed by people with the Fabric administrator role, decide which features users get [4].

### Capacity

A capacity is a pool of compute. Each capacity has a size (its SKU), lives in a region and is billed separately [3][7]. The licensing page lists two kinds as of December 2026 [3]:

- **F SKUs (Azure).** Bought in Azure, billed per second with a one-minute minimum and no commitment, with an optional yearly reservation. Microsoft calls F SKUs "the recommended capacities for Fabric". Sizes run from F2 to F8192.
- **P SKUs (Power BI Premium).** Available only to customers who have them on an active Enterprise Agreement. They support Fabric once you enable it. EM and A SKUs only support Power BI items.

There is also a **trial** capacity, which the licensing page lists at 64 CUs, comparable to F64 [3]. The trial page says a trial can also start at F4 size [5]. More on the trial below. Sizing, pausing and cost control are the subject of [unit 6 on Fabric pricing and capacity](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/).

### Workspace

A workspace is where people collaborate. It has four roles: Admin, Member, Contributor and Viewer [11]. Each workspace has a **workspace type** (Microsoft renamed "license mode" to workspace type) that decides which capacity it uses [3]. By default, new workspaces land in the tenant's shared capacity, which supports Power BI Pro and PPU workspaces but not lakehouses, warehouses or notebooks [3][11]. To build those, you assign the workspace to an F, P or trial capacity in **Workspace settings** [11].

### Item

Items are what you build. The licensing page splits them into two groups, and this split explains most license questions [3]:

- **Power BI items:** reports, semantic models, dashboards, paginated reports, scorecards, dataflows, datamarts, org apps and explorations.
- **Non-Power BI Fabric items:** everything else, such as lakehouses, warehouses, notebooks, pipelines, eventhouses and KQL databases.

### Domains

Above workspaces, Fabric offers **domains**. A domain "lets your organization group workspaces into logical business areas, such as 'Finance' or 'Marketing'" and lets admins "delegate management and apply governance policies above the workspace level" [2]. You don't need domains on day one, but plan your workspace names with them in mind. [Unit 15 on governance, domains and lineage](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-governance-domains-lineage/) goes deeper.

## What Fabric means for Power BI teams

The third video in this unit carries the title "Is Power BI Dead?". The short answer is no. Microsoft's admin documentation says it directly: "Power BI is part of Fabric. The Power BI portal mentioned in this article is now the Fabric portal" [4]. Your reports, semantic models and apps keep working. What changes is the space around them.

### What stays the same

- Power BI Desktop, report authoring, DAX and the semantic model.
- Workspaces with the Power BI Pro or PPU workspace type.
- Per-user licenses. Power BI Pro and Premium Per User "continue as-is" [6].
- The rule that you need a Pro or PPU license to create Power BI items in shared workspaces other than *My workspace* [3].

### What is new

- **Upstream work moves closer.** A report developer can now build a lakehouse, a Dataflow Gen2 or a pipeline in the same portal and the same workspace as the report. The video's point is fair: BI people no longer have to sit at the end of somebody else's pipeline.
- **Direct Lake.** Semantic models can read Delta tables in OneLake directly. Microsoft says Direct Lake "combines the performance of import mode with the data freshness of DirectQuery" [2]. [Unit 11 on Power BI Direct Lake](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/) explains when that is true and when it falls back.
- **Capacity matters more.** A Fabric item cannot run without a capacity. A Pro license alone doesn't give you one [4].
- **The admin portal is moving.** Tenant settings, capacities and workspace management now open from **OneLake catalog > Govern** [4][10]. Older runbooks that start with "Power BI admin portal" still describe the same settings, but the entry point is different.

### The license reality check

Here is the simplified logic as of December 2026, based on the licensing page [3]. It is a planning view, not a licensing statement.

| Person wants to... | Needs |
|---|---|
| View Power BI content in a workspace on F64 or larger (or P) | Microsoft Fabric (Free) license and the Viewer role |
| View Power BI content in a workspace on F2 to F32 | Power BI Pro, PPU or an individual trial |
| Create and share Power BI items in a shared workspace | Power BI Pro or PPU |
| Create lakehouses, warehouses, notebooks, pipelines | Fabric (Free) license, a workspace on F or trial capacity (or P with Fabric enabled), and a contributing workspace role |
| Use Premium Per User features | PPU license. PPU "doesn't provision a Fabric capacity" [3] |

The Free license is "automatically granted on first Fabric sign-in (if Fabric is enabled in the tenant)" [3]. That surprises many admins. Nobody needs to buy a license to build a lakehouse on an F capacity. The cost sits in the capacity.

### The Premium transition in one paragraph

Microsoft is retiring Power BI Premium per-capacity P SKUs. "Each P SKU subscription ends at the end of its current agreement term, and Microsoft no longer sells new P SKUs", and the path forward is F SKUs [6]. Customers with an active Enterprise Agreement can renew P capacity until the agreement ends. After a P subscription expires, there is a 30-day grace period, then throttling, and from day 91 all operations are rejected until you move the workspaces [6]. Pro, PPU and embedded SKUs are not affected [6]. If your tenant still runs on P capacity, read [unit 7 on Power BI Premium vs Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-premium-vs-fabric/) before you plan anything else.

## How to turn Fabric on for a pilot group

Turning Fabric on needs two things: the tenant setting that lets users create Fabric items, and a capacity that supports Fabric workloads [4]. You need the **Fabric administrator** Microsoft Entra role [4].

### Step by step: tenant setting

As documented on August 27, 2026 [4]:

1. In Fabric, select **OneLake catalog > Govern > Configurations > Tenant settings**.
2. Under **Microsoft Fabric**, expand **Users can create Fabric items**.
3. Turn the switch on.
4. Choose **Specific security groups** and add your pilot group. Or use **Except specific security groups** to exclude people.
5. Select **Apply**.

The setting is automatically delegated to capacity admins, so the **Delegate settings to other admins** option is not available [4].

### Step by step: capacity override

Microsoft calls the tenant setting "a recommendation for the entire organization" [4]. Capacity admins can override it for their capacity:

1. Go to **OneLake catalog > Govern > Capacities**.
2. Next to the capacity, select **More options > Settings**.
3. Open **Delegated tenant settings > Microsoft Fabric > Users can create Fabric items**.
4. Check **Override tenant admin selection** and set the switch and groups you want.
5. Select **Apply**.

This is useful in two directions. You can enable Fabric only on a sandbox capacity while production P capacity stays Power BI only. Or you can block Fabric items on one capacity for security reasons while the rest of the tenant has them [4].

### What happens after you switch it on

- Nothing migrates by itself. Existing reports, semantic models and workspaces stay as they are. New item types appear in the **New item** menu of workspaces on a Fabric-capable capacity.
- Users without Fabric enabled can still **see** Fabric items in workspaces they can read [4].
- If you turn the setting off again, users keep view permissions for existing Fabric items [4].

One of the OneLake videos in unit 2 says this switch is off by default. The current documentation does not state a default. Many tenants have had it on for a long time. Check the setting in your own tenant instead of assuming either way.

## Try Fabric: the 60-day trial

The trial is the quickest way to learn Fabric without buying capacity. As documented on November 26, 2026 [5]:

**What you get:**

- A trial capacity of F4 or F64 size, plus a Power BI individual trial if you don't already have PPU. An F4 trial might be eligible for an increase to 64 CUs.
- All workloads, including Data Factory, Data Engineering, Data Science, Real-Time Intelligence and Power BI.
- Up to 1 TB of data in OneLake.
- The Capacity Metrics app for monitoring.

**What you don't get:**

- Copilot and Trusted Workspace Access.
- AI experiences such as data agents, AI functions and AI services.
- Private Link.

**How to start:** Select your profile picture in the upper right of the Fabric home page to open the Account manager, then **Start trial**. Pick the trial capacity region carefully: moving a workspace with Fabric items to another region later means deleting those items first [5]. If you don't see **Start trial**, trials might be disabled in your tenant [5]. Microsoft also says trial availability and size are not guaranteed: new tenants may get no trial or only an F4 trial [5].

**When it ends:** Workspaces on the trial capacity move to the Pro workspace type. Non-Power BI items stay in the tenant but become inactive. Content stays in OneLake for 14 days and can be reactivated by assigning the workspace to a paid F or P capacity [5]. Plan that move before day 60, not after.

The third video warns that trials "often have similar-sounding names", such as a PPU trial and a Fabric trial. That advice still holds. A PPU trial gives you Premium Power BI features, not a Fabric capacity [3].

## Worked example: a Power BI team's first Fabric pilot

**Situation.** A retail company with 1,200 employees runs Power BI on Pro licenses. A central BI team of five maintains 40 reports. Sales data comes from an ERP database through Power Query, with scheduled refresh twice a day. Store managers want same-day numbers. The CIO asks: "Should we use Fabric?"

**Week 1: decide the scope.**

- The team picks one question: daily sales by store, refreshed every hour.
- The Fabric administrator creates a security group *Fabric-Pilot* with the five BI developers and one data engineer from IT.
- The tenant setting **Users can create Fabric items** is enabled for *Fabric-Pilot* only [4].

**Week 2: get capacity.**

- One developer starts a trial from the Account manager and becomes capacity admin of the trial [5]. The trial region is the same as the company's existing Azure resources.
- A new workspace *Sales-Pilot* is created and assigned to the trial capacity. Workspace roles: BI team as Contributor, BI lead as Admin, two store managers as Viewer [11].

**Weeks 3 to 6: build the chain.**

- A pipeline or Dataflow Gen2 lands ERP sales data in a lakehouse every hour.
- A notebook or SQL view shapes a clean sales table.
- A new semantic model reads the table in Direct Lake mode, and one report is rebuilt on top.

**Weeks 7 and 8: measure and decide.**

- The team uses the Capacity Metrics app to see how many CUs the hourly load and the report use.
- Result: the workload fits comfortably in a small F SKU. The team writes a one-page decision: buy an F capacity in Azure for production, keep all other reports on Pro workspaces for now, and expand in stages.
- Before day 60, the workspace is reassigned to the new F capacity. Nothing is lost [5].

**Why this works.** The pilot answers one business question, uses a security group instead of a tenant-wide switch, and produces a measured capacity number instead of a guess. It also leaves the 40 existing reports untouched.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Treating Fabric as "Power BI Premium 2" | Teams expect only report features and miss the platform change | Plan storage, capacity and ownership, not only reports |
| Enabling Fabric for everyone on day one | Uncontrolled lakehouses and notebooks on shared capacity | Enable for a security group, then widen [4] |
| Expecting a Pro license to unlock Fabric | "Why can't I create a lakehouse?" tickets | Assign the workspace to F, P or trial capacity [3][4] |
| Starting a trial in the wrong region | Region move needs deleting Fabric items | Choose the region at trial start [5] |
| Letting the trial expire unnoticed | Items go inactive, users lose access | Reassign to paid capacity before day 60 [5] |
| Waiting for a default semantic model | It is no longer created [8] | Create the semantic model deliberately |
| Following old admin runbooks literally | Paths point to the old admin portal | Use **OneLake catalog > Govern** [4][10] |

## Limits and licensing to know (as of December 2026)

- **Per-user licenses don't run Fabric items.** Pro and PPU don't provide Fabric capacity [4].
- **Free viewing needs F64 or larger.** On F2 to F32, every viewer of Power BI content needs Pro, PPU or an individual trial [3].
- **The trial excludes AI features.** Copilot, data agents and AI functions need a paid capacity [5].
- **Region availability.** Fabric availability is restricted in some regions [4], and Fabric isn't available in sovereign clouds, which is why P SKUs remain supported there [6].
- **P SKUs are on the way out.** No new P SKUs are sold, and each subscription ends with its agreement term [6].
- **Fabric IQ is preview.** The workload and some of its items are labeled preview on the overview page [1].
- **Product names change often.** Workloads were renamed several times since 2023 (for example, the older "Synapse" prefix on data engineering and data science [2]). The first video also describes Azure Synapse as a room in the Fabric building, which is outdated (see the FAQ). Check current names on Microsoft Learn.

## FAQ

### What is Microsoft Fabric in simple terms?

A single cloud platform for analytics. It combines data integration, engineering, warehousing, data science, real-time analytics, databases and Power BI, and all of them store data in one place, OneLake [1]. You work in one portal, under one security model, with one pool of compute.

### Is Microsoft Fabric replacing Power BI?

No. Power BI is a workload inside Fabric, and Microsoft says "Power BI is part of Fabric" [4]. Your reports keep working. Fabric adds the data platform underneath, so report developers can build pipelines, lakehouses and Direct Lake models in the same place.

### Is Microsoft Fabric free?

The platform has a free per-user license, granted on first sign-in when Fabric is enabled [3]. But Fabric items need a capacity. You either use a 60-day trial capacity [5] or pay for an F capacity in Azure (or use existing P capacity) [3]. Unit 6 covers prices.

### Do I need an Azure subscription to use Fabric?

Not to use it. Microsoft says "You don't need an Azure account to use Fabric" [1]. You need an Azure subscription if you want to buy F capacity, because F SKUs are purchased and billed through Azure [3].

### What is the difference between a Fabric capacity and a workspace?

A capacity is the compute pool you pay for. A workspace is the container where people collaborate and where items live. You assign a workspace to a capacity, and everything in that workspace draws compute from it [2][3].

### Why can't I create a lakehouse in my workspace?

Three usual reasons. The tenant setting **Users can create Fabric items** is off for you [4]. The workspace runs on the shared capacity or a Pro or PPU workspace type instead of F, P or trial capacity [3]. Or your workspace role is Viewer. Check them in that order.

### Is Microsoft Fabric the same as Azure Synapse Analytics?

No. Azure Synapse Analytics is a separate Azure service with its own workspaces and billing. Fabric is a SaaS platform that reuses ideas such as Spark and T-SQL engines, and early Fabric workloads carried the "Synapse" name [2]. [Unit 4](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-lakehouse-vs-warehouse/) compares the Fabric warehouse with Synapse dedicated SQL pools.

### How long is the Microsoft Fabric free trial?

60 days, unless you cancel earlier. After it ends, content stays in OneLake for 14 days and can be reactivated on a paid capacity [5]. Trial extensions go through your Microsoft sales contact [5].

## Conclusion and next steps

Microsoft Fabric is not a new reporting tool. It is the platform under Power BI: one storage layer, one table format, one compute model and several workloads for different roles. The four building blocks decide almost everything. The tenant holds the settings and the one OneLake, the capacity provides compute, the workspace sets access, and the item does the work. Licensing follows the same logic. People get a free license, and the capacity carries the cost.

Start this week:

1. Check the **Users can create Fabric items** setting in your tenant and who it applies to.
2. List your capacities and their types: shared, P, F or trial.
3. Create a pilot security group and one pilot workspace.
4. Start a trial in the right region, or assign a small F capacity.
5. Pick one business question to answer end to end in Fabric.

Next, continue with [unit 2 on OneLake](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-onelake/), because every Fabric workload stores its data there. Glossary entries on m365.fm: [Microsoft Fabric](https://www.m365.fm/entity/fabric/), [Fabric capacity](https://www.m365.fm/entity/fabric-capacity/), [Fabric workspace](https://www.m365.fm/entity/fabric-workspace/), [Fabric tenant settings](https://www.m365.fm/entity/fabric-tenant-settings/), [Direct Lake](https://www.m365.fm/entity/direct-lake/) and [Power BI](https://www.m365.fm/entity/power-bi/). The full course is on the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, Fabric, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown in the page metadata where available. Microsoft Learn pages were read from their published source files in the MicrosoftDocs GitHub repositories, except [6], which was opened with WebFetch.

1. What is Microsoft Fabric? (last updated March 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/microsoft-fabric-overview (S)
2. Microsoft Fabric terminology (last updated July 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/fabric-terminology (S)
3. Understand Microsoft Fabric licenses and capacity (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/licenses (S)
4. Enable Microsoft Fabric for your organization (last updated August 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/admin/fabric-switch (S)
5. Try Microsoft Fabric for free (Fabric trial; last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/fabric-trial (S)
6. Power BI Premium migration overview (last updated July 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/support/premium-migration-overview (S)
7. What is OneLake? (last updated March 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/onelake-overview (S)
8. What is a lakehouse in Microsoft Fabric? (last updated May 7, 2026; default semantic model change). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-overview (S)
9. OneLake compute and storage consumption (last updated September 21, 2026; mirroring storage). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/onelake-consumption (S)
10. OneLake catalog overview (last updated August 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/governance/onelake-catalog-overview (S)
11. Workspaces in Microsoft Fabric and Power BI (last updated November 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/workspaces (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): microsoft.com "Data 101: What is Fabric", Azure blog "Introducing Microsoft Fabric: Data analytics for the era of AI" (2023).

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 1 "What is Microsoft Fabric?" ("The unified analytics platform and what it means for Power BI"). Videos: aCXA7BGaGdo "What Is Microsoft Fabric? Unified Data Platform Explained" (14:18; English summary and German transcript read; "mirroring is free" qualified with [9]; "36 percent faster in six months" not verified, flagged; "Synapse" naming flagged as older), Nmy3F6hVX1A "Microsoft Fabric Ecosystem: OneLake, Lakehouse and Power BI" (38:01; English summary and transcript read in parts; "default semantic model" flagged as outdated with [8]), CgRE_kjV5c8 "Is PowerBI Dead? Why Microsoft Fabric is the Future of Analytics" (20:38; no English summary; German transcript read in parts; "trials with similar names" advice kept).
- Boundaries: OneLake (unit 2), shortcuts and mirroring (unit 3), lakehouse vs warehouse (unit 4), pricing and capacity sizing (unit 6), Premium vs Fabric (unit 7), semantic model (unit 10), Direct Lake (unit 11) and governance (unit 15) are only introduced and linked.
- Default state of the Fabric tenant switch: the unit 2 video VCfNFz0aGro says "off by default"; the current enable page [4] gives no default. Text says to check the tenant.
- Trial size: the licensing page [3] lists the trial at 64 CUs; the trial page [5] says F4 or F64. Both stated.
- Our recommendation, not from a source: the pilot worked example (illustrative), the common mistakes table, the license reality table (simplified from [3]).
- Volatile: workload list and preview labels (Fabric IQ), admin navigation (OneLake catalog > Govern), trial inclusions, P SKU retirement terms. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summaries (two of three videos), German transcripts of all three videos and 11 Microsoft Learn sources opened today. No pre-written source article existed for this course.
- Learn pages fetched from raw.githubusercontent.com/MicrosoftDocs/fabric-docs (metadata dates taken from `ms.date`); [6] via WebFetch, page footer date July 22, 2026 (metadata shows a later update on November 23, 2026).
- Internal links: course page (3x), units 2, 6, 7, 10, 11, 15 (slugs from `artikel-slugs.txt`; written in parallel); entities fabric, fabric-capacity, fabric-workspace, fabric-tenant-settings, direct-lake, power-bi, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,329.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked against current Microsoft Learn source files (fabric-docs main) and WebFetch for [6]: workload list and Fabric IQ preview [1], licensing table, F2 to F8192, trial row at 64 CUs [3], tenant switch path and override [4], trial F4 or F64, 1 TB, exclusions, 14-day retention [5], P SKU retirement terms (30-day grace, day 91, sovereign clouds) [6], default semantic model dates [8], mirroring storage wording [9]. All confirmed.
- Trial size: both statements kept (licensing page lists 64 CUs, trial page says F4 or F64). Added that trial availability and size are not guaranteed for new tenants [5].
- Mirroring "free" video claim: kept qualified with [9]; added pointer to unit 3 for the 1 TB per CU figure (cross-article consistency).
- Unverified video claim (36 percent performance gain) stays labelled as unverified.
- No prices in this article; nothing to check against the Azure Retail Prices API.
- Word count (`wc -w`, H1 to end of conclusion): 4,357.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer before the first H2; keyword in H1, intro and H2s; meta title 55, description 142 characters; course page linked 2x in the body plus the about box pattern; next unit link (unit 2) correct, no previous unit.
- Added FAQ "Is Microsoft Fabric the same as Azure Synapse Analytics?" (8 FAQs now), linking unit 4; shortened the Synapse note in the limits list so it does not repeat the FAQ.
- Overlap check with units 2 to 4: OneLake, shortcuts, mirroring and lakehouse topics are only introduced and linked. No other changes needed.
- Word count (`wc -w`, H1 to end of conclusion): 4,410.
