# SEO metadata

| Field | Value |
|---|---|
| Meta title | Dataflow Gen2 in Fabric: Staging, Destinations, Costs (53 characters) |
| Meta description | How Dataflow Gen2 works in Microsoft Fabric: staging, destinations, incremental refresh, CU costs, limits and the pitfalls that break refreshes later. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-dataflows-gen2/` |
| Main keyword | Dataflow Gen2 |
| Search intent | Practical and informational: "How do I build a Dataflow Gen2 in Fabric that stays fast, cheap and reliable, and what goes wrong?" Audience: Power BI and data analysts who know Power Query and now build in Microsoft Fabric |
| Secondary keywords | Fabric Dataflow Gen2, Dataflow Gen2 staging, Dataflow Gen2 data destination, Dataflow Gen2 incremental refresh, Dataflow Gen2 pricing, Dataflow Gen1 vs Gen2, Dataflow Gen2 CI/CD, fast copy, query folding, Power Query in Fabric |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,584 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Fabric Dataflow Gen2 guide staging destinations best practices". Page one is Microsoft Learn (performance best practices, data in staging items, staged data options, the transformation decision guide) and several Fabric Community forum threads ("Data Flow Gen2 Best Practices", "DF Staging Q").

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn performance best practices | official tuning advice: fast copy, folding, staging, gateways, Modern Evaluator | spread over nine "considerations", no cost math, no design checklist |
| Microsoft Learn staging pages | exact behavior of staging items and staged data options | assume you already know when staging helps |
| Fabric Community threads | real questions about staging and query design | partly outdated (Gen2 classic, old pricing), answers contradict each other |

**Gaps this article fills:** Nobody puts staging, destinations, incremental refresh, pricing and limits on one page with a decision order. This article explains how a Dataflow Gen2 actually runs, turns the official CU rates into a worked cost example, lists the documented limits that cause "time bomb" failures months later, and gives a build checklist. Pipelines (unit 8), semantic models (unit 10) and Direct Lake (unit 11) have their own units and are only linked here.

---

# Dataflow Gen2 in Microsoft Fabric: How It Runs, What It Costs and Where It Breaks

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Dataflow Gen2 is the low-code data preparation item in Microsoft Fabric. You build Power Query steps once, send each output query to a destination such as a lakehouse, warehouse or Azure SQL database, and refresh on a schedule [1][3]. What decides speed and cost is not the editor but the engine path: query folding, staging, fast copy and the number of output queries [2][7]. Since April 2026 every new Dataflow Gen2 is created with CI/CD and Git support, which also has the cheaper rate for long queries [1][2].

> **Key takeaways**
> - Dataflow Gen2 needs a Fabric capacity, a Fabric trial capacity or a Power BI Premium capacity [1]. Authors only need a Fabric (Free) license in such a workspace, while Gen1 needs Pro or PPU [11].
> - Each query can have its own destination. With automatic settings the table is dropped and recreated on every refresh, which can remove relationships and measures [3].
> - Staging uses Fabric SQL compute. It helps when steps do not fold, it costs extra and it is required for warehouse destinations [2][3].
> - Standard compute in a CI/CD dataflow costs 12 CU per second for the first 10 minutes of a query and 1.5 CU per second after that. Non-CI/CD dataflows pay 16 CU per second for the whole query, as of December 2026 [2].
> - The documented limits are the real risk: 50 staged or destination queries per dataflow, one-hour OAuth2 refreshes through a gateway, 8 hours per query evaluation and schedules that pause after repeated failures [5][6].

> **About this unit:** This is unit 9 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Data Factory pipelines](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-data-factory-pipelines/), the orchestration layer. This unit is about the transformation layer: Power Query in Fabric and its pitfalls.

## What Dataflow Gen2 is and where it fits

Microsoft describes dataflows as "a cloud-based tool that helps you prepare and transform data without writing code", with a low-code interface for "hundreds of data sources" and "300+ data transformations" [1]. Dataflow Gen2 is the Fabric version. It "works alongside the original Power BI Dataflow (now called Gen1)" and uses the same [Power Query](https://www.m365.fm/entity/power-query/) experience you know from Excel and Power BI Desktop [1].

The first video in this unit, "Stop Cleaning Excel Manually! Microsoft Fabric Dataflows Gen2", starts with the right problem: someone opens the same export every Monday, fixes dates stored as text, deletes empty rows and renames columns. A dataflow turns those manual decisions into applied steps that run again on the next file. When the source changes in a way the steps cannot handle, the refresh fails. As the video says, that is safer than a report that looks normal and shows wrong numbers.

In a Fabric solution, [Dataflow Gen2](https://www.m365.fm/entity/dataflow-gen2/) usually sits here:

| Layer | Typical Fabric item | Role of the dataflow |
|---|---|---|
| Orchestration | Pipeline | Calls the dataflow with a dataflow activity, handles order, retries and alerts [1] |
| Ingestion | Copy job, pipeline copy activity, fast copy, mirroring | Fast copy lets a dataflow ingest large volumes itself [8] |
| Transformation | Dataflow Gen2, notebook, SQL | Power Query steps that business analysts can read and own |
| Storage | Lakehouse, warehouse, SQL database | Destination of each output query [3] |
| Serving | Semantic model | Reads the tables the dataflow wrote |

Use a dataflow when the logic fits Power Query, the work repeats and the person closest to the data should own it. Use a notebook or SQL when the logic needs code or very large joins. The [lakehouse vs warehouse unit](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-lakehouse-vs-warehouse/) helps you pick the destination.

## Gen1, Gen2 and Gen2 with CI/CD

There are now three kinds of dataflows in many tenants, and they behave differently.

| Feature | Dataflow Gen1 (Power BI) | Dataflow Gen2 without CI/CD ("classic") | Dataflow Gen2 with CI/CD |
|---|---|---|---|
| Status, as of December 2026 | Legacy, no new feature investment [11] | Existing items keep working, cannot be created since April 2026 [1] | Default for all new items [1] |
| Output | Internal storage, read with the dataflow connector | Destination per query or staging | Destination per query or staging |
| DirectQuery via the dataflow connector | Yes | No | No [1] |
| Git integration and deployment pipelines | No | No | Yes [10] |
| Standard compute rate | Not covered here | 16 CU per second [2] | 12 CU per second for 10 minutes, then 1.5 [2] |
| Refreshes per 24 hours | Not covered here | 150 [6] | 300 [6] |
| Modern Evaluator | No | No | Yes, on by default in new items [9] |
| License to author | Pro or PPU | Fabric (Free) in a capacity workspace [11] | Fabric (Free) in a capacity workspace [11] |

Microsoft's guidance for Gen1 is clear: "Power BI Dataflow Gen1 is now in a legacy state and doesn't receive new feature investment." Premium customers with Fabric access should move to Gen2; "Pro and PPU customers can continue to use Gen1" for now [11].

To move, you have three options [1]:

1. **Export and import** your Gen1 queries as a PQT template file.
2. **Copy and paste** queries from the Gen1 editor into the Gen2 editor.
3. **Save As**, which saves "any existing dataflow as a new Dataflow Gen2 item with CI/CD and Git integration support in just one action". This is also the way to convert a classic Gen2.

Save As creates a new item. Consumers of the old dataflow keep pointing to it until you repoint them.

The first video's feature list (AutoSave, background publishing, Monitoring hub, Copilot) and its note on the April 2026 change match the overview page [1]. The video quotes an "independent test" with about 30 million taxi trips where Gen2 needed about six minutes and Gen1 almost 20. We could not find that test. Microsoft's own benchmark with about 110 million rows shows Gen1 and classic Gen2 at roughly the same time (about 60 and 57 minutes) and Gen2 with CI/CD and the Modern Evaluator at about 33 minutes [9]. Take any benchmark as direction, not as a promise for your data.

## How a refresh actually runs

Under the Power Query editor, a Dataflow Gen2 has several engines. Knowing them explains most performance and cost surprises.

When you publish, the dataflow creates a definition that runs during refresh. The engine "uses that definition to plan and manage how queries run across data sources, gateways, and compute engines" [2]. Four kinds of compute can be billed [2]:

| Engine | When it runs | Billing (as of December 2026) |
|---|---|---|
| Standard compute (Mashup engine) | Every query evaluation that runs in Power Query | CI/CD: 12 CU per second up to 10 minutes, then 1.5 CU per second; non-CI/CD: 16 CU per second |
| High scale dataflow compute | Staging is enabled; work runs on the staging lakehouse and warehouse SQL engine | 6 CU per second |
| Fast copy (data movement) | Fast copy is allowed and the source qualifies | 1.5 CU per second, summed over all cores |
| Spark compute for mapping data flow transforms | You use MDF transforms | 1.0 CU per Spark vCore-hour for the "Core" meter |

### Query folding first

Folding means Power Query translates your steps into work the source does itself, for example a SQL `WHERE` clause. The first video uses a good example: a SQL Server source where you filter orders of the last 30 days, remove unused columns and keep active customers. If those steps fold, Fabric sends the work back to SQL Server and only receives the result. Excel files, many APIs and loose files fold little or not at all.

Folding reduces data over the wire and shortens Mashup engine time, which is what you pay for [2]. Incremental refresh works best with a folding source [4].

Check the folding indicators in the applied steps list. Put folding steps (filters, column selection, simple type changes) first and non-folding steps (custom columns with complex M, merges with local data) last.

### Staging: when it helps and when it hurts

Staging means the dataflow writes intermediate results to an internal lakehouse and uses the Fabric SQL engine for the heavy work. Microsoft calls it "high-performance computing" and creates lakehouse and warehouse items for it in the workspace [1]. You may see items like DataflowsStagingLakehouse or DataflowsStagingWarehouse. They "aren't intended for direct interaction", and you should not modify, rename or delete them [1][5].

The rules from the destination documentation [3]:

- Staging is turned on per query with **Enable staging** in the query's context menu. A staged query turns blue.
- "Using staging locations can improve performance in some cases where folding the query to the SQL analytics endpoint is faster than in-memory processing."
- When you load to a lakehouse or other non-warehouse destination, staging is turned off by default "to improve performance". The data is written directly.
- For a Fabric warehouse destination, staging is required, and the warehouse must be in the same workspace as the dataflow.

The first video's advice is sound: treat disabling or enabling staging as a tested design decision, not as a performance switch you flip everywhere. Staging helps when a query has joins, group-bys or filters that do not fold and the volume is large. It hurts when a query fully folds or the data is small, because you pay for the extra hop and the 6 CU per second SQL compute on top of the Mashup engine [2].

Two settings on the **Scale** tab under **Options** refine staged data [12]:

- **Optimized copy to Lakehouse** shortens the path from the staging warehouse to a lakehouse destination for staged queries.
- **Enable V-Order compression** for the staging lakehouse.

### Fast copy and the Modern Evaluator

**Fast copy** gives the dataflow "the powerful backend of pipeline Copy Activity" for ingestion [8]. You turn it on under **Options > Scale > Allow use of fast copy connectors**. The dataflow then switches automatically when data passes a threshold: CSV or Parquet files of at least 100 MB in ADLS Gen2 or blob storage, or 5 million rows or more in a database source [8]. Supported connectors include ADLS Gen2, blob storage, Azure SQL Database, lakehouse, warehouse, on-premises SQL Server, Oracle, PostgreSQL, Snowflake and SQL database in Fabric [8]. Two limits matter: for file sources only simple steps (combine files, select, rename or remove columns, change types) are supported, and fast copy loads only into a lakehouse destination directly [8]. The workaround for both is the same: one query ingests, a second query references it and transforms.

The **Modern Evaluator** is a new query engine on .NET 8. It is "enabled by default in new Dataflow Gen2 (CI/CD) items" and can be switched off under **Options > Scale** if you hit problems [9]. Microsoft notes that the IBM Db2, Informix and MQ connectors still route to the old engine [9].

**Partitioned compute** runs parts of a query in parallel, for example many files in a folder. It is in preview, CI/CD only and limited to the ADLS Gen2, Folder and Azure Blob Storage connectors, as of December 2026 [13].

## Data destinations and update methods

Every tabular query can have its own destination. Functions and lists cannot [3]. You set it from the ribbon (**Add data destination**), from query settings or from the diagram view [3].

Supported destinations as of December 2026 [3]: Fabric lakehouse tables and files, Fabric warehouse, Fabric KQL database, Fabric SQL database, Azure SQL databases, Azure Data Explorer, Azure Data Lake Storage Gen2, SharePoint files, Snowflake, PostgreSQL, and in preview Google BigQuery and Amazon S3. The first video lists most of them correctly; BigQuery, S3 and PostgreSQL are newer than the video.

### Automatic settings and why they surprise people

When you load into a new table, automatic settings are on by default [3]:

- **Update method replace.** All data in the destination is replaced at every refresh.
- **Managed mapping.** Column changes in the query are mapped automatically when you republish.
- **Drop and recreate table.** "The table gets dropped and recreated on every dataflow refresh. Your dataflow refresh might cause the removal of relationships or measures that were added previously to your table."

The last point is the one that hurts later. A modeler adds relationships or measures on the lakehouse table, the next refresh drops the table, and the work is gone.

### Manual settings

Turn off **Use automatic settings** to control the load yourself [3]:

| Setting | Options | What it means |
|---|---|---|
| Update method | Replace or append | Append adds rows on every refresh. KQL databases and Azure Data Explorer do not support replace. |
| Schema on publish (replace only) | Dynamic schema | Table is dropped and recreated when the schema differs. Relationships and measures can be lost. |
| | Fixed schema | Only rows are replaced. Relationships and measures stay. Publish fails if the query schema no longer matches. |

For a warehouse destination, only fixed schema is supported [3]. For incremental refresh, fixed schema is required too [4].

Our recommendation: use automatic settings while you prototype. Switch to manual settings with fixed schema as soon as a semantic model or another team depends on the table.

### Other destination details that matter

- **Lakehouse names.** Spaces or special characters are not supported in column or table names, and duration and binary columns are not supported [5].
- **Case sensitivity.** Delta Lake does not support case-sensitive column names, so `MyColumn` and `mycolumn` cause a "duplicate columns" error [5].
- **SQL analytics endpoint sync.** After a refresh to a lakehouse table, the SQL analytics endpoint metadata syncs automatically, controlled by an advanced option that is on by default [3].
- **V-Order.** On by default for lakehouse destinations; Microsoft recommends it as "the recommended write format for Direct Lake consumption" [3]. More on that in the [Direct Lake unit](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/).
- **Vacuum.** Lakehouse destinations keep old Delta files. Schedule table maintenance, but keep vacuum off for tables that use incremental refresh [3].

Use destinations instead of the dataflow connector when other items consume the data. Microsoft's best practices say destinations "often serve more generic ways of connecting to data, such as the SQL analytics endpoint or use the Direct Lake capabilities" [7]. Also, reading a Dataflow Gen2 through the dataflow connector requires Admin, Member or Contributor rights; Viewer is not enough [5].

## Incremental refresh in Dataflow Gen2

The first video mentions incremental refresh only briefly, but it is where large dataflows save the most time.

### How it works

Incremental refresh splits data into buckets by a date or datetime column [4]. On each run:

1. The dataflow checks the maximum value of a change-detection column per bucket.
2. If the maximum changed, it reloads the whole bucket. If not, it skips it.
3. It replaces the bucket's data in the destination. Data outside the bucket range stays untouched.

### Requirements

- A Fabric capacity and a source with a Date, DateTime or DateTimeZone column. Folding is recommended, not strictly required [4].
- A supported destination: Fabric lakehouse, Fabric warehouse or Azure SQL Database. Other destinations need a second query that reads the staged data and does a full load [4].
- An explicitly defined destination; default destination configuration is not supported [4].
- Fixed schema and the replace update method [4].
- Set up the destination before the first incremental refresh, "or your destination will only contain the incrementally changed data since the last refresh" [4].

### Settings

Right-click the query and select **Incremental refresh** [4]. Then set:

| Setting | Meaning |
|---|---|
| DateTime column to filter by | The column that defines the buckets |
| Extract data from the past | How far back the initial load goes (days to years) |
| Bucket size | Size of each slice; smaller means more iterations |
| Only extract new data when the maximum value in this column changes | The change-detection column |
| Only extract data for concluded periods (optional) | Skip the current, incomplete period |
| Require incremental refresh query to fully fold (advanced) | Microsoft "strongly" recommends keeping this on |

### Limits that bite

From the documentation, as of December 2026 [4]:

- Maximum 50 buckets per query and 150 per dataflow.
- For lakehouse destinations, at most 10 buckets are evaluated at the same time.
- Other writers, such as Spark, on the same table can interfere. OPTIMIZE and REORG TABLE are not supported on tables that use incremental refresh.
- Switching an existing table with overlapping data from full to incremental refresh is not supported without rewriting the table.
- Using the same column for filtering and change detection triggers a warning, because rows that move between buckets can create duplicates.
- Gateways must run at least the May 2025 release (3000.270) for lakehouse destinations.

If incremental refresh makes a dataflow slower, the bucket overhead is larger than the savings [4]. Use bigger buckets or a shorter window.

## What a Dataflow Gen2 costs

Dataflows run on capacity units (CU). The capacity size and smoothing are covered in the [pricing and capacity unit](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/). Here we only do the dataflow math. Microsoft says the [Fabric Capacity Metrics app](https://www.m365.fm/entity/fabric-capacity/) "is the most accurate way to estimate the costs of Dataflow Gen2 refresh runs" [2].

### Worked example 1: the 10-minute tier

Microsoft's own example: a CI/CD dataflow with staging off and two queries [2].

- Query 1 runs 2,131 seconds: 600 × 12 + 1,531 × 1.5 = 9,497 CU seconds.
- Query 2 runs 913 seconds: 600 × 12 + 313 × 1.5 = 7,670 CU seconds.
- Total: 17,167 CU seconds. The Metrics app showed 17,180.

The same 2,131-second query in a classic dataflow costs 2,131 × 16 = 34,096 CU seconds, more than three times as much. For a 300-second query the gap is smaller: 3,600 versus 4,800.

### Worked example 2: one wide dataflow vs a reference design

A finance team builds a dataflow with eight output queries. Each one reads the same 300 MB CSV export from SharePoint and takes about 4 minutes in the Mashup engine (illustrative numbers).

- Eight queries × 240 seconds × 12 CU = 23,040 CU seconds per refresh.
- With 4 refreshes a day: 92,160 CU seconds.

The redesign uses one base query that reads and cleans the file, and eight referencing queries that filter and shape the result. The first video recommends this pattern. The base query is staged so the referencing queries read from the staging lakehouse instead of SharePoint. Measure it before and after in the Metrics app. On an F2 capacity with 2 CU, a day has 172,800 CU seconds [14], so the original design alone would use more than half of the daily budget of the smallest SKU.

The second video in this unit, "Why Your Data Flow Gen 2 is a Time Bomb (And How to Fix It)", is about this kind of slow creep. The point: cost follows the structure of the dataflow.

### Other cost factors

- **Virtual network data gateway.** It has its own meter at 4 CU while it is up, on top of the dataflow charge [2].
- **Trial capacities.** These rates apply to F2 and larger capacities, not to Fabric trial capacities [2].
- **Rates change.** Microsoft states that consumption rates "are subject to change at any time" [2]. Recheck the pricing page before you size a capacity.

## Limits and pitfalls that break dataflows later

Most dataflow problems appear after weeks, when the data grows, a token expires or the source changes. The documented limits, as of December 2026:

| Limit or behavior | Value | Source |
|---|---|---|
| Staged or destination queries per dataflow | 50 (functions and helper queries do not count) | [5][6] |
| Refreshes per 24-hour rolling window | 300 for CI/CD, 150 for non-CI/CD | [6] |
| Scheduled refresh slots | Up to 48 per day | [6] |
| Single query evaluation | 8 hours | [6] |
| Single dataflow refresh | 24 hours | [6] |
| Publish and validation | 10 minutes per query | [5] |
| OAuth2 through a gateway | Refreshes longer than one hour fail | [5] |
| Gateway versions | Last six releases supported | [5] |
| Staging items not accessed | Re-authenticate after 90 days | [5] |
| Guest users | Cannot connect to sources and destinations in the host tenant | [5] |

Three behaviors deserve extra attention:

1. **Schedules pause themselves.** If a scheduled refresh fails 100 percent of the time over 72 hours (minimum six refreshes) or over a week (minimum five), Fabric pauses the schedule and emails the owner [6]. If the owner left the company, nobody notices.
2. **All queries use the gateway.** "If at least one query of a Dataflow Gen2 is configured to use a gateway, then all queries of this dataflow will use that gateway for data movement" [6]. One on-premises source can slow down every cloud query in the same dataflow. Microsoft recommends splitting into an ingestion dataflow and a transformation dataflow [7].
3. **Cancel is not a rollback.** If a refresh is cancelled or fails, a query loading to a destination keeps the data "written up to the point of cancellation" [6]. Downstream reports can show half a load.

Who can refresh matters too: the user who triggers a refresh needs Member or higher on the workspace and access to all connections used by the dataflow [6].

## Build checklist for a production Dataflow Gen2

Use this list before a dataflow feeds a shared semantic model.

**Design**

- [ ] The dataflow is a CI/CD item. Classic items are converted with Save As [1].
- [ ] One base query per source, with referencing queries for each output.
- [ ] Folding steps first; the folding indicator is checked for every output query.
- [ ] Staging is enabled only where a test shows it helps, and always for warehouse destinations [3].
- [ ] Fast copy is allowed for large sources, with transforms moved to a second query [8].

**Destinations**

- [ ] Manual settings with fixed schema for every table a model depends on [3].
- [ ] Column names without spaces, special characters or case-only duplicates [5].
- [ ] Incremental refresh for large, growing fact tables, with separate filter and change-detection columns [4].

**Operations**

- [ ] The owner is a team account or a person with a deputy, not a single user who may leave.
- [ ] Refresh failures are monitored in the Monitoring hub and alerted through the calling pipeline [1].
- [ ] Gateways are updated monthly [5].
- [ ] Copilot steps are reviewed. As the first video warns, "remove inactive customers" hides a business rule someone must define.
- [ ] The dataflow is committed to Git and moved through deployment pipelines [10]. The [Git integration unit](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-git-integration-pbip/) covers the workflow.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Every query reads the source again | Long refreshes, many CU, more load on the source | One base query, referencing queries for outputs |
| Staging everywhere "for performance" | Extra 6 CU per second and an extra hop for queries that fold | Test per query; stage only non-folding, heavy queries |
| Automatic settings on a modeled table | Relationships or measures disappear after refresh | Manual settings with fixed schema |
| Mixing on-premises and cloud sources in one dataflow | All queries run through the gateway | Separate ingestion and transformation dataflows |
| Staying on classic Gen2 | 16 CU per second for long queries, no Git | Save As to a CI/CD item |
| Using the dataflow connector for every consumer | Viewer users cannot read it; slower | Write to a lakehouse or warehouse and read from there |

## FAQ

### What is Dataflow Gen2 in Microsoft Fabric?

Dataflow Gen2 is Fabric's low-code data preparation item built on Power Query. It connects to hundreds of sources, applies 300+ transformations and loads each query's result into a destination such as a lakehouse, warehouse or Azure SQL Database, on demand or on a schedule [1][3].

### What is the difference between Dataflow Gen1 and Gen2?

Gen1 stores results in its own storage and is read through the dataflow connector; it is now legacy [11]. Gen2 can write each query to a destination, works with pipelines and the Monitoring hub, uses Fabric SQL compute for staging and supports Git integration in its CI/CD version. Gen1 still supports DirectQuery via the dataflow connector; Gen2 does not [1].

### Should I turn off staging in Dataflow Gen2?

Only after testing. Staging helps when steps do not fold and data is large, because the Fabric SQL engine does the work. It costs 6 CU per second and adds a hop, so queries that fold fully or are small often run faster without it. For warehouse destinations, staging is required [2][3].

### How much does a Dataflow Gen2 refresh cost?

In a CI/CD dataflow, standard compute costs 12 CU per second per query for the first 10 minutes and 1.5 CU per second after that. Non-CI/CD dataflows pay 16 CU per second. Staging adds 6 CU per second and fast copy 1.5 CU per second, as of December 2026. Check real use in the Capacity Metrics app [2].

### Why did my Dataflow Gen2 refresh remove my relationships and measures?

Because the destination uses automatic settings or dynamic schema. Both can drop and recreate the table on refresh. Switch to manual settings with fixed schema; then only the rows are replaced and relationships and measures stay [3].

### Why is my Dataflow Gen2 refresh failing after one hour?

If the source uses OAuth2 credentials through an on-premises or virtual network gateway, refreshes longer than an hour fail because the gateway cannot refresh the access token. Errors such as "InvalidConnectionCredentials" or "AccessUnauthorized" point to this [5]. Shorten the refresh with folding, incremental refresh or a split design.

## Conclusion and next steps

Dataflow Gen2 makes data preparation look easy. The hard part is what the editor does not show: which engine runs each step, whether a query folds, whether staging pays off, how the destination treats the table and which limits apply as data grows. Design those choices on purpose and measure them in the Capacity Metrics app.

Your next steps:

1. Convert classic dataflows to CI/CD items and compare refresh history before and after.
2. Pick your largest dataflow, check folding for every output query and test staging on and off.
3. Switch every table that a model depends on to fixed schema.
4. Continue with the next unit, [semantic models](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model/), the business layer that sits on top of the tables your dataflows write.

The full course outline is on the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Microsoft Fabric, Power BI and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read through their source files in the MicrosoftDocs/fabric-docs GitHub repository; dates are the `ms.date` values there.

1. What is Dataflow Gen2? (last updated August 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/dataflows-gen2-overview (S)
2. Dataflow Gen2 pricing for Data Factory in Microsoft Fabric (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/pricing-dataflows-gen2 (S)
3. Dataflow Gen2 data destinations and managed settings (last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-data-destinations-and-managed-settings (S)
4. Incremental refresh in Dataflow Gen2 (last updated July 23, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-incremental-refresh (S)
5. Data Factory limitations overview (last updated July 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/data-factory-limitations (S)
6. Dataflow refresh (last updated October 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-refresh (S)
7. Best practices for getting the best performance with Dataflow Gen2 (last updated September 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-performance-best-practices (S)
8. Fast copy in Dataflow Gen2 (last updated August 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/dataflows-gen2-fast-copy (S)
9. Modern Evaluator for Dataflow Gen2 with CI/CD (last updated September 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-modern-evaluator (S)
10. Dataflow Gen2 with CI/CD and Git integration (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-cicd-and-git-integration (S)
11. Migrate from Dataflow Gen1 to Dataflow Gen2 (last updated October 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-migrate-from-dataflow-gen1 (S)
12. Staged data options for Dataflow Gen2 (last updated September 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-staged-data-options (S)
13. Use partitioned compute in Dataflow Gen2 (Preview) (last updated August 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-partitioned-compute (S)
14. Microsoft Fabric concepts and licenses (SKU and CU table; last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/licenses (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn "Data in staging items" and "Decision guide: data transformation", Fabric Community threads "Data Flow Gen2 Best Practices" and "DF Staging Q".

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 9 "Dataflows Gen2" ("Low-code transformation with Power Query and its pitfalls"). Videos: qxbp582rDz8 "Stop Cleaning Excel Manually! Microsoft Fabric Dataflows Gen2" (19:31; German transcript read; no English summary available) and nAhqJlna9oE "Why Your Data Flow Gen 2 is a Time Bomb (And How to Fix It)" (19:33; no transcript and no summary available, only the title was used).
- Video checks against sources: destinations list (correct, BigQuery, S3 and PostgreSQL are newer), April 2026 end of classic Gen2 (correct [1]), 12 CU per second for the first 10 minutes then 1.5 (correct for CI/CD items [2]; the video does not mention the 16 CU rate for classic items), warehouse in the same workspace (correct [3]), staging items should be left alone (correct [1][5]). The "independent test" with about 30 million taxi trips could not be traced; Microsoft's own benchmark [9] is quoted instead.
- Boundaries: pipelines (unit 8), capacity sizing and smoothing (unit 6), semantic models (unit 10), Direct Lake and V-Order details (unit 11), Git workflow (unit 16) are only linked.
- Our recommendation, not from a source: the fixed-schema rule for modeled tables, the build checklist, worked example 2 (illustrative numbers), the common mistakes table.
- Volatile: CU rates, preview status of BigQuery and S3 destinations and of partitioned compute, Gen1 legacy guidance for Pro and PPU customers. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of qxbp582rDz8, the title of nAhqJlna9oE and 14 Microsoft Learn sources opened today (read through the fabric-docs GitHub source files because learn.microsoft.com blocks curl). No big source article existed for this course.
- Cost math checked: Microsoft's example [2] recomputed (9,496.5 and 7,669.5 CU seconds); classic comparison and worked example 2 computed by us.
- Internal links: course page (2x), units 4, 6, 8 (previous), 10 (next), 11, 16 (slugs from `artikel-slugs.txt`; written in parallel); entities power-query, dataflow-gen2, fabric-capacity, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,550.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked all CU rates, limits and preview statuses against the current fabric-docs source files (pricing November 3, 2026; destinations November 4, 2026; refresh October 12, 2026; limitations July 30, 2026; fast copy, Modern Evaluator, partitioned compute, incremental refresh, migration, staged data options). Rates confirmed: CI/CD 12 CU per second for 10 minutes then 1.5; non-CI/CD 16; staging 6; fast copy 1.5; MDF Core 1.0 per vCore-hour; VNet gateway 4. Preview confirmed: BigQuery and S3 destinations, partitioned compute; PostgreSQL destination GA; Modern Evaluator default in new CI/CD items. April 2026 end of classic creation confirmed.
- Corrections: incremental refresh folding is recommended, not required [4]; vacuum must stay off for tables with incremental refresh [3]; rates do not apply to trial capacities [2].
- Word count (`wc -w`, H1 to end of conclusion): 4,581.
- No exam codes, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent: short answer and key takeaways answer "what is Dataflow Gen2 and what decides speed and cost" before the first H2. Keyword in H1, intro and four H2s; meta title 53 and description 150 characters; FAQ 6; course page 2x; previous (unit 8) and next (unit 10) links correct.
- Expert fixes: removed the leftover claim that folding is required for incremental refresh (contradicted the Round A correction; now "works best with a folding source"); worked example 2 now uses a 300 MB CSV instead of an unrealistic 2 GB Excel file.
- Overlap check: V-Order, capacity sizing and Git stay linked to units 11, 6 and 16; no repetition with units 10 to 12.
- Word count (`wc -w`, H1 to end of conclusion): 4,584.
- No exam codes, no em dashes, no YouTube links.
