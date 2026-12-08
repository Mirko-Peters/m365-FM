# SEO metadata

| Field | Value |
|---|---|
| Meta title | Fabric Data Factory Pipelines: Build, Run, Compare to ADF (57 characters) |
| Meta description | How Fabric Data Factory pipelines orchestrate ingestion, which activities and triggers exist, what they cost in CUs and how they differ from ADF. (145 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-data-factory-pipelines/` |
| Main keyword | Fabric Data Factory pipelines |
| Search intent | Informational and practical: "How do pipelines in Fabric Data Factory work, how do I build and schedule one, and what is different from the Azure Data Factory I know?" Audience: data engineers, BI developers and analytics engineers who move data into a lakehouse or warehouse |
| Secondary keywords | Fabric pipeline activities, Fabric Data Factory vs Azure Data Factory, ADF to Fabric upgrade, Fabric pipeline schedule, Fabric pipeline parameters, variable library pipeline, Fabric pipeline pricing CU, copy activity vs copy job, Invoke SSIS package Fabric |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,261 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Fabric Data Factory pipelines vs Azure Data Factory". Page one is almost entirely Microsoft Learn: the comparison page "Differences between Azure Data Factory and Fabric Data Factory", activity parity, upgrade paths, upgrade planning and best practices, the Data Factory FAQ, plus a Microsoft Tech Community post on migrating ADF and Synapse pipelines and a Towards AI comparison article.

| Page | Strengths | Gaps |
|---|---|---|
| Learn comparison page (November 6, 2026) | full feature and activity tables, gateway comparison | reference tables only, no worked pipeline, no cost example |
| Learn upgrade planning and best practices | upgrade paths and scenarios | assumes you already know Fabric pipelines |
| Tech Community migration post | field experience from a migration | migration only, no build guide |
| Towards AI comparison | readable side-by-side | third-party, not dated against current previews |

**Gaps this article fills:** The Learn pages are split across a dozen articles. Nobody shows, in one place, how a Fabric pipeline is built and scheduled, which activities matter first, how the CU meters work with a real calculation, what the hard limits are, and which ADF habits to drop. This article does that and keeps the ADF comparison practical. Dataflows Gen2, shortcuts and mirroring, and Git each have their own unit in this course and are only linked here.

---

# Fabric Data Factory Pipelines: How to Orchestrate Ingestion and What Changed from ADF

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Pipelines in Fabric Data Factory are the orchestration layer of Microsoft Fabric. A pipeline chains activities (copy data, run a notebook or dataflow, refresh a semantic model, send a Teams message) with conditions, loops and parameters, and runs them on demand, on a schedule or on an event [1][3][6]. Microsoft calls Fabric Data Factory "the next generation of Azure Data Factory": the expression language is nearly the same, but datasets, integration runtimes and the publish step are gone, and billing runs on your Fabric capacity instead of per activity [2][4].

> **Key takeaways**
> - A pipeline is the conductor. It decides what runs, in which order and under which conditions. Copy jobs, Dataflow Gen2 and notebooks do the work [1][3].
> - Coming from ADF: linked services become connections, datasets disappear, self-hosted integration runtimes become on-premises data gateways, and Save replaces Publish [2].
> - Pipelines are non-Power BI Fabric items. They need a workspace on an F capacity, a P capacity with Fabric enabled, or a trial capacity [11].
> - Cost: each non-copy activity run consumes 0.0056 CU hours and copy activities consume 1.5 CU hours per hour of run time for each unit of intelligent throughput optimization (ITO) they use, all from your shared capacity, as of December 2026 [4].
> - Hard limits matter early: 120 activities per pipeline, 50 parameters, 20 schedules, ForEach parallelism up to 50, 24-hour activity timeout [5].
> - SSIS is no longer a blocker in principle: the Invoke SSIS Package activity is in preview, as of December 2026 [8].

> **About this unit:** This is unit 8 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers orchestration with pipelines. The previous unit explained [Power BI Premium vs Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-premium-vs-fabric/); the next one goes deep into [Dataflows Gen2](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-dataflows-gen2/).

## What Data Factory in Fabric is, and where pipelines fit

Data Factory is the data integration workload in Microsoft Fabric. Microsoft describes three jobs for it: move data, transform data and orchestrate both [1]. It connects to more than 170 data sources, including on-premises systems through gateways [1].

The workload has several tools that are easy to mix up. Here is how they divide the work, based on Microsoft's overview and data movement decision guide [1][9]:

| Tool | Main job | Typical use |
|---|---|---|
| **Pipeline** | Orchestration: order, conditions, loops, retries, notifications | The nightly load that ties everything together |
| **Copy activity** (inside a pipeline) | Move data with full control over mapping, parallelism and error handling | Bulk loads, metadata-driven copies |
| **Copy job** | Simplified data movement with bulk, incremental and CDC copy | Keep tables in sync without building a pipeline |
| **Mirroring** | Near real-time replica of an operational database in OneLake | Analytics on live database data |
| **Dataflow Gen2** | Low-code transformation with Power Query (and Spark-based MDF transforms) | Clean and shape data |
| **Notebook, Spark job, stored procedure, SQL script, dbt job** | Code-based transformation | Large or complex logic |

The video in this unit, "Microsoft Fabric Data Factory Explained: ADF Differences", uses a good picture: if Fabric is an office building, Data Factory is the mailroom and conveyor system. Pipelines are the routing slip that says which package goes where and when. The video presents four building blocks (pipelines, Dataflow Gen2, copy jobs and mirroring). This unit focuses on the first one. Shortcuts and mirroring have their own unit, [Shortcuts and mirroring](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-shortcuts-mirroring/), and Dataflow Gen2 is the next unit.

### Pipelines and ETL or ELT

Microsoft's overview notes that Fabric Data Factory supports both patterns [1]. In **ETL**, you transform data on the way in, for example with Dataflow Gen2. In **ELT**, you land raw data first and transform it where it is stored, for example with a notebook or SQL. A pipeline can run either pattern, or both in one run. In practice, most Fabric teams land raw data in a lakehouse first and transform later, because OneLake makes the raw layer cheap to keep.

## Fabric Data Factory vs Azure Data Factory

Microsoft's comparison page, last updated November 6, 2026, opens with: "Fabric Data Factory is the next generation of Azure Data Factory" [2]. The orchestration model is the same. The surroundings changed. The table below keeps only the differences that change daily work [2].

| Azure Data Factory | Fabric Data Factory | What it means for you |
|---|---|---|
| Linked service | Connection | Set up once, reuse across pipelines, dataflows and copy jobs |
| Dataset | Not needed | Data properties are defined inline in each activity |
| Publish | Save and Run | No separate publish step |
| Azure integration runtime | Not needed | Fabric manages the compute |
| Self-hosted integration runtime | On-premises data gateway | Same gateway as Power BI and Dataflow Gen2 |
| Managed virtual network | Virtual network data gateway | You deploy it in your own VNet and control the network |
| Debug mode | Interactive mode | Always interactive, no separate debug session |
| ARM template export | Save as, Git integration, deployment pipelines | Promote single items, not the whole factory |
| Triggers (schedule, tumbling window, storage events) | Schedules, interval schedules, event triggers through Activator | Tumbling window only partly covered (see limits) |
| Execute pipeline | Invoke pipeline | Can also call pipelines on other platforms |
| Mapping data flow | Dataflow Gen2 with MDF transforms | Spark-based transforms carry over |
| Change Data Capture artifact | Copy job | Incremental movement moves to copy jobs |
| Per-activity Azure billing | Fabric capacity units | Pipelines draw from the same capacity as reports |

Microsoft says about 90% of ADF activities are already available in Fabric [2]. Fabric also adds activities that ADF never had: **Office 365 Outlook**, **Teams**, **Semantic model refresh** and **Dataflow Gen2** [2]. The Teams activity posts to a channel or group chat with dynamic content from the pipeline [13]. That replaces the Logic Apps or webhook workarounds many ADF teams built for notifications, as the video points out.

### What is still missing or different

As of December 2026, the comparison page lists these gaps [2][5]:

- **Azure-SSIS integration runtime**: marked "to be determined" on the comparison page. However, a separate page documents the **Invoke SSIS Package** activity, in preview, which runs `.dtsx` packages stored in OneLake and is metered at 1.35 CU hours per vCore [4][8]. The video says SSIS support is not available. That statement is outdated, but a preview is not a production commitment.
- **Synapse notebook and Spark job definition activities** from ADF have no direct equivalent; you use Fabric notebooks and Spark job definitions instead [2][3].
- **Tumbling window triggers** are only partly implemented through interval-based schedules (preview), and backfill is not supported yet [5][6].
- **Managed virtual networks and private endpoints** in the ADF sense are "to be determined"; the virtual network data gateway is the current route [2].

Microsoft also states that new Fabric Data Factory features are not backported to Azure Data Factory or Synapse pipelines. The two products keep separate roadmaps [2]. ADF is not retired. You choose.

### When to stay on ADF for now

The video gives a rule of thumb: if your ADF bill is under about $1,500 per month and you don't use Fabric, stay on ADF. That figure is the video's opinion, not Microsoft guidance. Our version of the same idea:

- Stay on ADF for now if you have no Fabric capacity, your pipelines rely on SSIS or managed VNets in production, or your workloads are small and stable.
- Move to Fabric pipelines if your data already lands in OneLake, you already pay for Fabric capacity, or you want Teams and semantic model refresh steps without extra services.
- Use the middle path if you are unsure: mount the existing ADF in a Fabric workspace (see the upgrade section below).

## How a Fabric pipeline is built

### Prerequisites

- A workspace on an F capacity, a P capacity with Fabric enabled, or a Fabric trial capacity. Pipelines are non-Power BI Fabric items, and Premium Per User does not run them [11].
- A Fabric license. A free license is enough to create and share non-Power BI items on a Fabric capacity [11].
- Connections to your sources and destinations. For on-premises sources, an on-premises data gateway [2].

### Create the pipeline

1. Open your workspace and select **New item**, then **Pipeline**. Give it a name.
2. Start from a blank canvas, a template, or the **Copy data assistant** for a guided copy.
3. Drag activities from the **Activities** ribbon onto the canvas.
4. Connect activities with the outcome handles: on success, on failure, on completion or on skip [3].
5. Set properties for each activity on the tabs below the canvas (General, Settings, Source, Destination, depending on the activity).
6. Select **Save**, then **Run**. Watch progress in the **Output** tab. A green check mark appears on each activity that finishes [6].

### The activities to learn first

The activity overview lists three groups: data movement, data transformation and control flow [3]. Start with these:

| Activity | Group | What it does |
|---|---|---|
| Copy data | Movement | Copies from any supported source to any supported destination |
| Copy job | Movement | Runs a copy job as a pipeline step |
| Dataflow | Transformation | Runs a Dataflow Gen2 |
| Notebook | Transformation | Runs a Fabric notebook on Spark |
| Stored procedure / Script | Transformation | Runs SQL in a warehouse or database |
| Lookup | Control flow | Reads a value or a table, for example a config list |
| Get metadata | Control flow | Reads file or table properties such as size or last modified |
| ForEach | Control flow | Loops over a list |
| If condition / Switch | Control flow | Branches on a condition |
| Invoke pipeline | Control flow | Calls a child pipeline |
| Semantic model refresh | Control flow | Refreshes a Power BI semantic model when the data is ready |
| Teams / Office 365 Outlook | Control flow | Sends a notification |
| Fail | Control flow | Ends the run with a custom error |

Newer control activities include an **Approval** activity that pauses a run for an approve or reject decision, a **Lakehouse maintenance** activity, and activities to refresh a SQL analytics endpoint or a materialized lake view [3]. Check the preview status of each before you build on it.

### General settings on every activity

Each activity has a **General** tab with a timeout, retry count and retry interval [3][8]. Use retries for transient errors such as network timeouts, not for logic errors [3]. You can also **deactivate** an activity. It then does not run, is excluded from validation, and is marked as Succeeded, Failed or Skipped so the branches downstream behave as you choose [3]. This is handy for placeholders during development, or to skip a broken source temporarily. Watch out: an inactive activity has no output, so references to its output fail downstream [3].

## Make pipelines reusable: parameters, expressions and variable libraries

Hard-coded pipelines multiply. The video gives the classic case: ten sources with the same logic should be one pipeline with parameters, not ten copies.

**Parameters** pass values into a run. A parameter keeps its value for the whole run [10]. To add one, select the empty canvas, open the **Parameters** tab and select **+ New**, with a name, type and default value [10]. You then use it anywhere that supports dynamic content, for example `@pipeline().parameters.tableName` in a Copy activity's source [10]. String interpolation works with `@{...}`, for example `"Load @{pipeline().parameters.tableName}"` [10]. The expression language is nearly identical to ADF, so existing knowledge carries over [2].

**Variable libraries** hold workspace-level variables with alternative value sets, for example one set for development and one for production [12]. Pipelines can reference them, and schedules can pass values from a variable library to pipeline parameters [6][12]. If you used global parameters in ADF, Microsoft's upgrade plan says to move them to variable libraries [7].

### The metadata-driven pattern

The most common reusable design looks like this:

1. **Lookup** reads a control table or file that lists sources, target tables and load types.
2. **ForEach** loops over the list. Set it to parallel, with a batch count that respects source system limits.
3. Inside the loop, a **Copy data** activity uses parameters for the source query and target table.
4. After the loop, a **Notebook** or **Stored procedure** builds the cleaned layer.
5. **Semantic model refresh** runs only if all steps succeeded.
6. **Teams** posts success; a failure path posts the error and ends with **Fail**.

Keep the limits in mind: a Lookup returns at most 5,000 items, ForEach handles up to 100,000 items with parallelism of 20 by default and 50 at most, and one pipeline can hold 120 activities including those inside containers [5].

## Run, schedule and trigger pipelines

Microsoft lists three ways to start a run [6]:

- **On demand:** select **Run**. Unsaved changes must be saved first.
- **Scheduled:** select **Schedule**, then **Add schedule**. You set the frequency, start and end date and time zone. An end date is required; Microsoft suggests a date far in the future for long-term schedules. You can add up to 20 schedules per pipeline, and schedules can pass parameter values [6].
- **Event-based:** select **Trigger** to start the pipeline when files arrive or are deleted in OneLake or Azure Blob Storage, or on job and workspace events. Triggers use eventstreams and Activator alerts behind the scenes [6]. The unit on [Activator and real-time alerts](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-activator-real-time/) explains that engine.

**Interval-based schedules** (preview) create fixed, non-overlapping windows and expose window start and end times as trigger parameters. They cannot be edited or toggled, only deleted and recreated, and time slice monitoring and backfill are not available yet [6].

**Failure notifications:** under **Schedule**, add users or groups to **Failure notifications** to get an email when a scheduled run fails. Notifications are not sent for on-demand runs [6].

**Monitoring:** use the **Output** tab for the current run and the **Monitor** hub for history across workspaces [2][6]. For copy activities, the run details show how long each stage took [2].

Microsoft states the same service level for Fabric pipelines as for ADF: requests processed successfully at least 99.9% of the time, and activity runs starting within four minutes of their scheduled time at least 99.9% of the time [1].

## What pipelines cost

Pipelines have no separate license. They consume capacity units (CUs) from the Fabric capacity of their workspace, as of December 2026 [4]:

| Meter | Consumption rate |
|---|---|
| Data orchestration | 0.0056 CU hours for each non-copy activity run |
| Data movement (Copy activity) | 1.5 CU hours per ITO unit for each hour of copy run time |
| SQL Server Integration Services (Invoke SSIS Package) | 1.35 CU hours per vCore of SSIS uptime |

Copies are the expensive part. In Microsoft's own example, one 13.5-minute copy of 1 TB of Parquet into a lakehouse table used 291,960 CU seconds, or 81.1 CU hours, about $14.60 at $0.18 per CU hour [4]. By our math, that equals about 240 ITO units at 1.5 CU each.

When a pipeline triggers another item, such as a notebook or a Dataflow Gen2, that item's consumption counts on top [4]. Microsoft says the Capacity Metrics app is "the most accurate way to estimate the costs of pipeline executions" [4]. The video says pipelines cost "barely anything extra" if you already have a capacity. That is true for orchestration, but copy activities, notebooks and dataflows can use a lot of CUs, and they compete with reports on the same capacity. The [capacity and cost unit](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/) explains smoothing and throttling.

## Worked example: a nightly sales load

A retail team loads 20 tables from an on-premises SQL Server into a lakehouse every night, then builds a gold table and refreshes the sales semantic model.

**Design:**

1. A control table in the warehouse lists the 20 source tables, their target names and a load type (full or incremental).
2. **Lookup** reads the control table.
3. **ForEach** (parallel, batch count 5 to protect the source server) runs a **Copy data** activity per table through the on-premises data gateway into the bronze lakehouse.
4. A **Notebook** builds silver and gold tables.
5. **Semantic model refresh** updates the sales model.
6. **Teams** posts "Sales data ready" to the BI channel. A failure branch posts the error and ends with **Fail**.
7. A schedule runs at 02:00 local time with failure notifications to the data team.

**Orchestration cost:** Lookup (1) + ForEach (1) + Notebook (1) + Semantic model refresh (1) + Teams (1) = 5 non-copy activity runs. At 0.0056 CU hours each, that is 0.028 CU hours per night [4]. The 20 copy activities are metered as data movement instead. Their CU use depends on duration and throughput, so read it from the Capacity Metrics app after the first runs [4]. For scale: an F64 provides 64 CUs, so one hour of the capacity is 64 CU hours [9]. The orchestration overhead is tiny. The copies and the notebook are what you size for.

**Why a pipeline and not a copy job?** A copy job could keep the 20 tables in sync on its own, with incremental or CDC copy built in [9][10]. The team still needs a pipeline because the notebook, the model refresh and the Teams message must run in order and only after all copies succeed. A common pattern is to run the copy job as one step inside the pipeline, using the **Copy job** activity [3]. The next unit shows where Dataflow Gen2 fits as an alternative to the notebook step.

This example is illustrative. Your source system, gateway sizing and table volumes decide the real numbers.

## Upgrading from Azure Data Factory

Microsoft's upgrade planning guide offers three paths [7]:

1. **Azure Data Factory item in Fabric.** Mount your existing data factory in a Fabric workspace. You get a live view of its pipelines inside Fabric for discovery, ownership and side-by-side testing. Microsoft calls this "a good first step before using conversion tools or replatforming" [7].
2. **Built-in upgrade experience.** Assess pipelines directly in ADF. Each pipeline and activity is marked **Ready**, **Needs review**, **Coming soon** or **Not compatible**. Supported pipelines, including eligible Mapping Data Flows (upgraded to MDF transforms in Dataflow Gen2), move to a Fabric workspace incrementally [7].
3. **Manual upgrade.** Rebuild pipelines in Fabric when parity is low or logic is custom. Recreate linked services as connections, define dataset properties inline, replace self-hosted integration runtimes with on-premises data gateways, move global parameters to variable libraries, and rebuild schedules and triggers [7].

A practical order that follows Microsoft's steps [7]:

- Inventory pipelines, linked services, datasets and integration runtimes. Delete what nobody uses.
- Run the assessment and check connector and activity parity.
- Start with high-value, low-risk pipelines. Leave SSIS-heavy and managed-VNet pipelines for later.
- Test against expected outputs and run times before switching production schedules.
- Turn off the ADF trigger only after the Fabric schedule has run cleanly.

The video mentions that one pipeline can orchestrate notebooks, dbt jobs and even ADF pipelines during a gradual move. That matches Microsoft's guidance on the Invoke pipeline activity and the ADF item [2][7].

## Common mistakes

| Mistake | Why it hurts | Better approach |
|---|---|---|
| One pipeline per source table | Hundreds of near-identical items, hard to change | One parameterized pipeline with Lookup and ForEach [10] |
| Hard-coding workspace or lakehouse names | Breaks when you promote from dev to prod | Use parameters and variable libraries [12] |
| Teams activity with a personal connection | Deployment to another workspace leaves the activity inactive until a new connection exists [13] | Plan a service account or shared connection for production |
| Retrying logic errors | Burns CUs and delays the failure alert | Use retries only for transient errors [3] |
| Max parallelism against an on-premises source | Overloads the source and the gateway | Set a modest ForEach batch count |
| Relying on on-demand runs for alerts | Failure notifications only fire for scheduled runs [6] | Add a failure branch with Teams or Outlook |
| Expecting ADF tumbling window backfill | Not supported in Fabric yet [5] | Keep backfill jobs in ADF or write a parameterized rerun pipeline |
| Running heavy loads during report hours | Pipelines and reports share one capacity | Schedule loads outside peak report use |
| Ignoring the 24-hour activity timeout | Long copies fail at the limit [5] | Split large loads into partitions |

## Limits and licensing as of December 2026

- **Capacity:** pipelines need a workspace on F, Fabric-enabled P or trial capacity; PPU does not run them [11].
- **License:** a free Fabric license can create and share pipelines on a Fabric capacity [11].
- **Resource limits per workspace:** 1,000 pipelines, 10,000 concurrent pipeline runs, 100 concurrent external activities, 100 concurrent Lookup, Get metadata and Delete activities [5].
- **Limits per pipeline:** 120 activities, 50 parameters, 20 schedules, 100 queued runs, 8,192 characters per expression, 24-hour maximum activity timeout [5].
- **ForEach:** up to 100,000 items, parallelism 20 by default and 50 maximum. Lookup returns up to 5,000 items [5].
- **Throughput:** intelligent throughput optimization up to 256 per copy activity run, 400 concurrent per workspace shared with copy jobs [5].
- **Triggers:** tumbling window only partly implemented, no backfill yet [5].
- **Previews:** interval-based schedules, Invoke SSIS Package activity, SCD Type 2 in CDC copy jobs [6][8][10].
- **Pricing:** 0.0056 CU hours per non-copy activity run, 1.5 CU hours per ITO-hour for data movement; Microsoft can change consumption rates with notice [4].

## FAQ

### What is a pipeline in Microsoft Fabric?

A pipeline is a Data Factory item that orchestrates activities such as copying data, running notebooks or dataflows, refreshing semantic models and sending notifications. It supports loops, conditions and parameters and runs on demand, on a schedule or on events [1][3][6].

### Is Fabric Data Factory the same as Azure Data Factory?

No. Microsoft calls it the next generation of ADF. The orchestration model and expression language are nearly the same, but Fabric drops datasets, integration runtimes and the publish step, and bills through Fabric capacity [2]. The two products have separate roadmaps [2].

### How much does a Fabric pipeline cost?

Each non-copy activity run consumes 0.0056 CU hours; copy activities consume 1.5 CU hours per hour of run time for each ITO unit used. Items triggered by the pipeline, such as notebooks, add their own consumption [4]. Measure real costs in the Capacity Metrics app [4].

### Can I run SSIS packages in Fabric?

Yes, in preview. The Invoke SSIS Package activity runs packages stored in OneLake and is metered at 1.35 CU hours per vCore, as of December 2026 [4][8].

### Should I use a copy job or a copy activity?

Use a copy job for simple, recurring data movement with built-in incremental or CDC copy. Use a copy activity inside a pipeline when you need full control over mapping, parallelism and error handling, or when the copy is one step in a larger flow [1][9].

### How do I schedule a Fabric pipeline?

Open the pipeline, select **Schedule**, then **Add schedule**. Set the frequency, start and end date and time zone. You can add up to 20 schedules and pass parameter values to each [6].

### How do I move pipelines from Azure Data Factory to Fabric?

Mount the factory as an Azure Data Factory item, use the built-in upgrade experience to assess and move supported pipelines, and rebuild the rest manually [7].

## Conclusion and next steps

Pipelines are the backbone of data movement in Fabric. They do what ADF pipelines did, with fewer moving parts: no datasets, no integration runtimes, no publish step, and native steps for Teams, Outlook and semantic model refresh. The trade-offs are a few missing ADF features, such as full tumbling window support, and the fact that every run draws from the same capacity as your reports.

Your next steps:

1. Build one parameterized pipeline with Lookup, ForEach and Copy data on a trial or development capacity.
2. Add a Teams step and a failure branch, then schedule it with failure notifications.
3. Read its CU use in the Capacity Metrics app after a week.
4. If you run ADF today, mount one factory in Fabric and run the assessment.

Continue with the next unit, [Dataflows Gen2](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-dataflows-gen2/), for the low-code transformation step. To promote pipelines from development to production with version control, see the unit on [Git and PBIP](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-git-integration-pbip/), and for where the data lands, see [lakehouse or warehouse](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-lakehouse-vs-warehouse/). Background entries on m365.fm: [Data Factory in Microsoft Fabric](https://www.m365.fm/entity/fabric-data-factory/), [Fabric Data Pipelines](https://www.m365.fm/entity/fabric-data-pipelines/), [Azure Data Factory](https://www.m365.fm/entity/azure-data-factory/), [Copy job](https://www.m365.fm/entity/fabric-copy-job/), [Fabric notebooks](https://www.m365.fm/entity/fabric-notebooks/) and [deployment pipelines](https://www.m365.fm/entity/fabric-deployment-pipelines/). The full course is on the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Power BI, Fabric and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Pages were read from their published source files in the MicrosoftDocs/fabric-docs GitHub repository (same content as the Learn page); "last updated" is the page's ms.date.

1. What is Data Factory in Microsoft Fabric? (last updated August 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/data-factory-overview (S)
2. Differences between Azure Data Factory and Fabric Data Factory (last updated November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/compare-fabric-data-factory-and-azure-data-factory (S)
3. Activity overview (last updated August 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/activity-overview (S)
4. Pipelines pricing for Data Factory in Microsoft Fabric (last updated June 19, 2026) and the pricing scenario "Pipelines load 1 TB of Parquet data to a Lakehouse table" (last updated November 15, 2023; prices hypothetical). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/pricing-pipelines and https://learn.microsoft.com/en-us/fabric/data-factory/pricing-scenario-load-1-tb-parquet-to-lakehouse-table (S)
5. Data Factory limitations overview (last updated July 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/data-factory-limitations (S)
6. Run, schedule, or use events to trigger a pipeline (last updated September 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/pipeline-runs (S)
7. Upgrade planning for Azure Data Factory to Fabric Data Factory (last updated November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/upgrade-planning-azure-data-factory (S)
8. Use the Invoke SSIS Package activity to run an SSIS package (Preview) (last updated February 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/invoke-ssis-package-activity (S)
9. Comparing Copy Job, Mirroring, Copy Activity, and Eventstreams in Microsoft Fabric (last updated April 13, 2026); capacity unit figures from Plan your capacity size (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/decision-guide-data-movement and https://learn.microsoft.com/en-us/fabric/enterprise/plan-capacity (S)
10. Parameters for Data Factory in Microsoft Fabric (last updated June 17, 2026) and What is Copy job in Data Factory (last updated September 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/parameters and https://learn.microsoft.com/en-us/fabric/data-factory/what-is-copy-job (S)
11. Understand Microsoft Fabric licenses and capacity (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/licenses (S)
12. Variable library integration with pipelines (last updated June 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/variable-library-integration-with-data-pipelines (S)
13. Send Teams messages with the Teams activity (last updated August 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/teams-activity (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn activity parity, upgrade paths and Data Factory FAQ pages, Microsoft Tech Community "Migrating Azure Data Factory and Synapse pipelines to Fabric", Towards AI "Azure Data Factory vs Fabric Data Factory".

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 8 "Data Factory pipelines". Video: t2wd2fHeU04 "Microsoft Fabric Data Factory Explained: ADF Differences" (13:25; English summary with chapters and German transcript read in full; the transcript starts with a 40-second event promo).
- Video claims checked: capacity-based pricing instead of per-activity (confirmed [2][4]); connections instead of linked services and datasets (confirmed [2]); Teams and Outlook activities (confirmed [2][13]); deployment pipelines (confirmed [2]); copy job CDC and SCD Type 2 (confirmed, SCD Type 2 in preview [10]); pipelines can call ADF pipelines and dbt jobs (confirmed [1][2][7]).
- Video claims flagged in text: "SSIS not available" (outdated, Invoke SSIS Package activity in preview [8]); "$1,500 per month" rule (video opinion, not Microsoft); "barely anything extra" cost (only true for orchestration [4]); "replacement for ADF" (Microsoft says next generation, ADF not retired, separate roadmaps [2]).
- Inconsistency in Microsoft docs: the comparison page [2] still lists SSIS as "N/A" / "to be determined" while [8] documents a preview activity. Text says both.
- Boundaries: Dataflow Gen2 depth is unit 9; shortcuts and mirroring are unit 3; Git and deployment pipelines are unit 16; Activator is unit 17; capacity smoothing is unit 6.
- Our recommendation, not from a source: when to stay on ADF, metadata-driven pattern order, worked example design and batch counts, mistakes table.
- Volatile: preview features (interval schedules, SSIS activity, SCD Type 2, approval activity), consumption rates, activity parity. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary and German transcript of t2wd2fHeU04 and 13 sources opened today (all Microsoft Learn, read from MicrosoftDocs/fabric-docs source files; one web search for the competitive analysis). No pre-written source article existed for this course.
- Internal links: course page (3x), units 3, 4, 6, 7 (previous), 9 (next), 16, 17 from `artikel-slugs.txt`; entities fabric-data-factory, fabric-data-pipelines, azure-data-factory, fabric-copy-job, fabric-notebooks, fabric-deployment-pipelines, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,196.
- No exam codes, no certification names, no em dashes, no YouTube links.
- Open: data movement meter wording on [4] ("1.5 CU hours" per intelligent throughput optimization usage) is ambiguous; article tells readers to measure copy cost in the Metrics app instead of computing it.

### Round A: fact check 2026-12-08

- Data movement rate: "1.5 CU hours" was misleading as a flat rate. Microsoft's pricing page bills 1.5 CU hours for each unit of intelligent throughput optimization (ITO) per hour of copy run time. Fixed in key takeaways, cost table, limits and FAQ; added Microsoft's 1 TB Parquet scenario (291,960 CU seconds, 81.1 CU hours, about $14.60 at $0.18; our ITO back-calculation marked as ours) to source [4].
- SSIS: Invoke SSIS Package activity still preview [8]; the comparison page still says "to be determined" [2]. The 1.35 CU hours per vCore figure comes from [4], not [8]; citations corrected.
- Confirmed: 0.0056 CU hours per non-copy activity run [4]; limits 1,000 pipelines, 120 activities, 50 parameters, ForEach 100,000 items and parallelism 20/50, Lookup 5,000, 24-hour timeout, ITO 256 per run and 400 per workspace [5]; SLA 99.9% and four minutes [1]; about 90% activity parity and separate roadmaps [2].
- Word count (`wc -w`, H1 to end of conclusion): 4,261.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer before the first H2; meta title 57, description 145 characters; 7 FAQ; course page 2x; prev (unit 7) and next (unit 9) links correct.
- No overlap with units 5 to 7 beyond a link to unit 6 for smoothing and throttling; $0.18 per CU hour matches unit 6.
- Citation order fixed in the worked example ([9][10]).
- Word count (`wc -w`, H1 to end of conclusion): 4261.
