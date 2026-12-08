# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power BI Dataflows: Reuse Clean Data Across Reports (51 characters) |
| Meta description | How Power BI dataflows work for report authors: when to use one, licenses, connecting from Desktop, refresh limits and the move from Gen1 to Gen2. (146 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-dataflows/` |
| Main keyword | Power BI dataflows |
| Search intent | Practical and informational: "What is a Power BI dataflow, when should I use one instead of Power Query in my report, how do I connect my reports to it, and what happens now that Gen1 is legacy?" Audience: report authors who build in Power BI Desktop and publish to the Power BI service |
| Secondary keywords | Power BI dataflow Gen1, dataflows connector Power BI Desktop, dataflow vs semantic model, linked tables, computed tables, enhanced compute engine, dataflow incremental refresh, dataflow Pro vs Premium, upgrade Dataflow Gen1 to Gen2, Power Platform Dataflows connector |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,546 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Power BI dataflows introduction self-service data prep" and "Power BI dataflows vs semantic model when to use dataflow". Page one is Microsoft Learn (the dataflows introduction, "Creating a dataflow", the self-service data preparation usage scenario, "Develop solutions with dataflows") and Fabric Community threads such as "Why the need for Dataflows and Datamarts when Semantic Models..." and "Create a Dataflow vs Connecting to a published Semantic Model".

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn dataflow pages (all now marked "legacy") | official feature lists, Premium features, limits | spread over many pages, no decision help for report authors, little on what the legacy status means in practice |
| Microsoft Learn usage scenario "Self-service data preparation" | clear picture of dataflow creators vs model creators | written in 2024, no Gen2 upgrade path |
| Fabric Community threads | real questions about dataflow vs shared semantic model | answers contradict each other, partly outdated |

**Gaps this article fills:** Nobody answers the report author's three questions on one page: should this logic live in a dataflow, my report or a shared semantic model; how do I connect and refresh it safely; and what do I do now that Gen1 is legacy and an Upgrade Wizard exists. This article gives a decision table, a license matrix as of December 2026, the connector change that breaks reports after an upgrade, a worked example and the documented limits. The engine, staging, destinations and CU costs of Dataflow Gen2 are covered in the Fabric course and only linked here.

---

# Power BI Dataflows: Clean Data Once and Reuse It in Every Report

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** A Power BI dataflow is a set of Power Query tables that you build once in the Power BI service and reuse as a data source in many semantic models and reports [1][6]. It moves data preparation out of each report file, so fewer people need access to the source and the source gets queried less often [6]. Power BI Dataflow Gen1 is in a legacy state as of December 2026: it still works for Pro and Premium Per User (PPU) users, but Microsoft recommends Dataflow Gen2 for Premium customers with Fabric access [1][9].

> **Key takeaways**
> - Use a dataflow to share prepared **tables**. Use a shared semantic model to share **measures, relationships and security**. Many teams mix up the two.
> - Pro and PPU users can create dataflows in a normal workspace, not in My workspace [2][4]. Linked tables, computed tables, incremental refresh and DirectQuery to a dataflow need Premium (capacity or PPU) [3][6].
> - Report authors connect with the **Dataflows** connector in Power BI Desktop. Use the same account in Desktop and the service, or refresh fails with "Key not found" [4][5].
> - Shared-capacity dataflows time out after 2 hours per table and 3 hours per dataflow. Premium allows 24 hours [4].
> - An upgrade to Dataflow Gen2 keeps the ID and name, but the legacy `PowerBI.Dataflows` connector in your reports cannot read the upgraded item. Plan the connector change before you upgrade [10].

> **About this unit:** This is unit 3 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit explained [Power Query and applied steps](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-query-explained/). This unit takes those steps out of a single report and makes them reusable. The next unit covers the [Power BI gateway](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-gateway/), which many dataflows need to reach on-premises data.

## What a Power BI dataflow is and why report authors use one

In the previous unit you built [Power Query](https://www.m365.fm/entity/power-query/) steps inside a Power BI Desktop file. Those steps belong to that one file. If five reports need the same customer table, five people rebuild the same steps, five semantic models query the same source, and sooner or later the five versions disagree.

A dataflow solves this. You build the tables in Power Query Online in a workspace in the [Power BI service](https://www.m365.fm/entity/power-bi-service/). The dataflow refreshes on its own schedule and stores the result. Semantic models then read the stored tables instead of the source. Microsoft lists the main uses [1]:

- "Create reusable transformation logic that many semantic models and reports can share inside Power BI."
- "Create a single source of truth, curated from raw data using industry-standard definitions."
- "Strengthen security around underlying data sources by exposing data to report creators in dataflows."

The usage scenario page adds two effects that matter to source owners. "The number of refreshes executed on source systems is reduced because semantic model refreshes connect to dataflows, and not to the source systems." And "fewer semantic model creators need direct access to source systems" [6].

The video in this unit, "Power BI Dataflows: Clean Data Once and Reuse It Everywhere", makes the same point from the author's chair: clean the data once, then stop copying queries between files. Two things in the video's era have changed since. First, Gen1 is now officially legacy (see below). Second, the connector you use in Desktop has a modern successor. Keep both in mind when you follow the demo.

### What a dataflow is not

A dataflow stores tables. It does not store relationships, measures, hierarchies or row-level security. Those live in the [semantic model](https://www.m365.fm/entity/semantic-model/). Microsoft is explicit that "a report can't connect directly to a dataflow". The semantic model uses the dataflow as a data source [6]. So a report author always has two layers: the dataflow (prepared tables) and the semantic model (the business logic on top).

## Dataflow, Power Query in the report, or a shared semantic model?

This is the decision most report authors get wrong. The three options solve different problems. The table is our recommendation, based on Microsoft's description of what each layer holds [1][6].

| Situation | Best place for the logic | Why |
|---|---|---|
| One report, one author, source used nowhere else | Power Query in the Desktop file | Simplest. No extra item to own. |
| Several models need the same cleaned tables (customers, products, calendar, a cleaned Excel export) | Dataflow | Tables are shared, each model adds its own measures |
| Several reports need the same measures, relationships and security | Shared semantic model | Reports connect live to one model. A dataflow would still leave each author to rebuild the measures. |
| Analysts should not get credentials for the ERP database | Dataflow | Only the dataflow owner connects to the source [1][6] |
| Source is slow or rate-limited and many models refresh from it | Dataflow | Source is read once per dataflow refresh [6] |
| Logic needs code, very large joins or a lakehouse destination | Dataflow Gen2 or a notebook in Fabric | Covered in the Fabric course |

A good rule of thumb: if your colleagues would copy your **queries**, use a dataflow. If they would copy your **whole .pbix**, share the semantic model instead. The [semantic models unit](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-models/) shows how.

Many mature teams use both. A dataflow prepares the shared dimension tables, one certified semantic model reads them, and dozens of thin reports connect to that model.

## Gen1, Gen2 and what "legacy" means for you

Every Power BI dataflow page on Microsoft Learn now carries "(legacy)" in its title. The note reads: "Power BI Dataflow Gen1 is now in a legacy state and won't receive new feature investment. For Premium customers with Fabric access, Dataflow Gen2 is the recommended path... Pro/PPU customers can continue to use Gen1 as Gen2 guidance for these scenarios is evolving" [1][4].

The Power BI blog post announcing the change says Gen1 "has reached the end of active innovation", that "specific retirement dates for Gen1 are being finalized", and that Microsoft "will provide at least 12 months' notice before Dataflow Gen1 is retired" for Premium capacity. It also says Gen1 items "will remain available and will be clearly marked as Legacy" [11]. As of December 2026 we found no retirement date on Microsoft Learn.

What this means in practice, as of December 2026:

| Your situation | What to do |
|---|---|
| Pro or PPU workspace, existing Gen1 dataflows | Keep using them. Plan a move, but there is no forced date yet [9][11]. |
| Workspace on a Fabric or Premium capacity | Build new dataflows as Gen2. Upgrade existing Gen1 items with the Upgrade Wizard or Save As [9][10]. |
| Pro workspace, you want a new dataflow | Check what your tenant offers in **New item**. Some users report in the Fabric Community that the Gen1 option no longer appears for them [12]. Microsoft's own pages still say Pro and PPU users can create dataflows [2]. |

The license difference is real. "You require a Pro or Premium Per User (PPU) license to publish or manage Power BI dataflows (Dataflow Gen1). In contrast, you only require a Microsoft Fabric (Free) license to author a Dataflow Gen2 in a Premium capacity workspace" [9]. Gen2 needs the capacity; Gen1 needs the per-user license.

How Gen2 runs, what staging and destinations do and what a refresh costs in capacity units is explained in the Fabric course unit on [Dataflow Gen2](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-dataflows-gen2/). This article stays with the report author's view.

## Licenses: what Pro, PPU and Premium give you

Most confusion about dataflows comes from features that silently need Premium. "Some features are only available with a Power BI Premium subscription (which is either a Premium capacity or PPU license)" [3]. The matrix below collects the facts from the Gen1 pages, as of December 2026.

| Capability (Gen1) | Pro workspace (shared capacity) | PPU workspace | Premium or Fabric capacity |
|---|---|---|---|
| Create and refresh dataflows | Yes [2] | Yes [2] | Yes [2] |
| Linked tables (reference another dataflow) | No, only with load disabled [4] | Yes [3] | Yes [3] |
| Computed tables (in-storage calculations) | No [4] | Yes [3] | Yes [3] |
| Enhanced compute engine | No | Yes [3] | Yes [3] |
| Incremental refresh of a dataflow | No [4] | Yes [3][4] | Yes [3][4] |
| DirectQuery from a semantic model to the dataflow | No | Yes, compute engine on [3][5] | Yes, compute engine on [3][5] |
| Refresh timeout | 2 hours per table, 3 hours per dataflow [4] | 24 hours per dataflow [4] | 24 hours per dataflow [4] |
| Refresh more than 10 dataflows across workspaces | No [4] | Yes [4] | Yes [4] |

Two PPU traps are documented. "When a dataflow is refreshed in a Premium Per User (PPU) context, the data isn't visible to non-PPU users." And "data is cleared when moving data out of a PPU environment" [4]. If your report consumers have only Pro, do not put the dataflow they depend on in a PPU workspace. Microsoft's solutions page states it plainly: PPU "requires other members of the workspace to also possess a PPU license" [7].

Incremental refresh is a second trap. For semantic models it works with Pro. For dataflows it is Premium only: "Although incremental refresh for semantic models is a Power BI Pro feature, incremental refresh for dataflows is a Premium feature" [6]. It also "works with dataflows only when the enhanced compute engine is enabled" [4]. See the m365.fm glossary for [incremental refresh](https://www.m365.fm/entity/incremental-refresh/), [Power BI Pro](https://www.m365.fm/entity/power-bi-pro/) and [Premium Per User](https://www.m365.fm/entity/power-bi-premium-per-user/). Prices and SKUs are in the [licensing unit](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/).

## Build a dataflow in the Power BI service

Dataflows "aren't available in My Workspace" [4]. Create or pick a shared workspace first. Microsoft recommends a workspace dedicated to dataflows, because it gives "clarity on who's responsible for managing which types of content" and lets you set permissions per content type [6].

### Step by step

1. Open the workspace in the Power BI service and select **New item**, then the dataflow item your tenant offers.
2. Choose how to start. Microsoft lists four ways: a new source, linked tables, a CDM folder, or import of an exported model [2].
3. For a new source, "select the **Get data...** link on the screen, or select a source by using **New source** in the ribbon" [2].
4. Build the steps in Power Query Online. It is the same editor you know from Desktop, with the limits listed in the Power Query Online limits article [4].
5. Save the dataflow. Set the gateway connection if a source is on-premises (see the next unit).
6. In the dataflow settings, set the refresh schedule. Dataflow refresh "is managed directly from the workspace in which your dataflow was created, just like your semantic models" [1].
7. Refresh once and check the refresh history before anyone connects to it.

### Design rules that save you later

Microsoft's best-practice page for complex dataflows gives rules that also help small teams [8]:

- **Do not do everything in one dataflow.** Split by subject or by source.
- **Separate staging from transformation.** One dataflow only extracts (get data, navigation, data types). A second one transforms.
- **Separate on-premises sources from cloud sources.** It simplifies troubleshooting and avoids internal limits.
- **Separate by refresh frequency.** Hourly sales and weekly product mapping do not belong in one dataflow.
- **Use custom functions** instead of copying the same steps into several queries.
- **Put queries in folders and add descriptions** to queries and steps. The text shows as a tooltip.

Add two rules of our own for report authors. Name output tables the way a business user would search for them ("Customer", not "qry_cust_final_v3"). And set data types explicitly in the last step, because the dataflow passes its types straight into every semantic model.

### Linked and computed tables (Premium)

A **linked table** reuses a table from another dataflow. A **computed table** performs a calculation on stored data in the same dataflow. Microsoft explains: "When a query (query A, for example) is used in the calculation of another query (query B) in dataflows, query B becomes a calculated table" [4]. In the editor you create one by right-clicking a table, choosing **Reference** and enabling load [2].

The limits are strict [4]:

- Linked tables "can go down to a depth of 32 references", and cyclic dependencies are not allowed.
- "A linked table can't be joined with a regular table that gets its data from an on-premises data source."
- "Calculated tables can't refer to on-premises sources."
- "Computed entities is only supported within a single workspace" [3].

So with a gateway source, ingest in one table that does nothing else, and build computed tables on top of it. Microsoft says the same: "computed entities should build upon entities that are only used for ingestion, and not ingest data within their own mash-up steps" [4].

### The enhanced compute engine

On Premium, the enhanced compute engine speeds up joins, distinct, filters and group by over computed tables, and it serves DirectQuery queries [3]. The default setting is **Optimized**: the engine "is automatically turned on when a table in the dataflow is referenced by another table or when the dataflow is connected to another dataflow in the same workspace" [3]. Expect "an approximate 10% to 20% initial increase in time for data ingestion" when it runs [4]. It pays off on the computed tables, not on simple loads.

## Connect your report to a dataflow in Power BI Desktop

This is where the report author's work starts.

1. In Power BI Desktop, select **Get data** and choose **Dataflows** [5].
2. If this is the first connection, select **Sign in** with your work account and then **Connect** [5].
3. In **Navigator**, open the workspace and the dataflow, select the tables, and choose **Load** or **Transform Data** [5].
4. Build relationships and measures as usual. The dataflow tables behave like any imported table.
5. Publish to a workspace and set the semantic model's refresh schedule.

You need read access to the dataflow's data [5]. For Gen2 items the bar is higher: consuming Gen2 data "requires Admin, Member, or Contributor permissions. Viewer isn't sufficient" [5][10]. If your report authors are Viewers in the data-prep workspace today, an upgrade to Gen2 will lock them out.

### Import or DirectQuery?

The connector supports Import and, for semantic models, DirectQuery [5]. DirectQuery to a Gen1 dataflow needs a Premium workspace and the enhanced compute engine set to **On** [3][5]. Two documented limits: slicer searches are case-sensitive in DirectQuery mode [4], and "when a dataflow has 340 columns or more", the DirectQuery option is disabled in Desktop [3]. For Gen2, Microsoft's pages disagree: the migration page lists DirectQuery via dataflows as not supported and recommends writing Gen2 output to a destination and connecting to those tables [9][10], while the connector page says Fabric supports it [5]. Plan for Import or a destination. The trade-offs between Import, DirectQuery and Direct Lake are in [unit 13](https://www.m365.fm/learn/course/power-bi-reporting-professional/direct-lake-vs-import-directquery/).

### Legacy and modern connector

There are two connector functions behind the scenes. In the M code, the legacy one appears as `PowerBI.Dataflows` and the modern one as `PowerPlatform.Dataflows` [10]. Microsoft's solutions page already advised authors to "replace `PowerBI.Dataflows` with `PowerPlatform.Dataflows` in the Source section" [7]. Open **Advanced editor** in your existing reports and check which one they use. It decides whether the report survives a Gen2 upgrade (see below).

### Refresh order and credentials

A semantic model reads the dataflow's last stored result. If the dataflow refreshes at 06:00 and the model at 05:30, the report shows yesterday's data all day. Schedule the dataflow first and leave a buffer that covers its normal duration. If durations vary too much for a fixed buffer, Microsoft's solutions page points to Power Automate templates to automate refreshes and orchestration outside Power BI [7].

Two documented errors hit report authors often [4]:

- **"Key not found" on model refresh.** The credentials used in Desktop for the dataflow source must be the same as the ones used after publishing.
- **New or renamed column does not appear.** "If the dataflow structure is changed, such as a new or renamed column, the semantic model doesn't show the change." The model refresh may even fail "until refreshed in Power BI Desktop and re-published."

The usage scenario page adds the rule for schema changes: other logic changes might not need updates in dependent models, but "removing or renaming columns, or changing column data types, will require updating dependent data models" [6]. Treat a dataflow's output columns as a contract with every report that uses it.

## Worked example: one sales dataflow instead of six copies

A sales operations team has six Power BI reports. Each one imports the same three tables: customers and products from an on-premises SQL Server, and a price list from an Excel file in SharePoint. All six semantic models refresh four times a day. The numbers are illustrative.

**Before:**

- 6 models × 3 source tables × 4 refreshes = 72 source reads per day, 48 of them against the SQL Server through the gateway.
- Six authors hold SQL credentials or ask the gateway admin for access.
- The "active customer" rule exists in six versions. Two reports show different customer counts.

**Redesign:**

1. Create a workspace "Sales Data Prep". Only two data owners are Contributors.
2. Dataflow 1, "Sales - SQL staging": customers and products, extract only. It runs through the standard gateway.
3. Dataflow 2, "Sales - SharePoint staging": the price list. Cloud only, so it needs no gateway and fails independently [8].
4. Shared business rules, such as "active customer", go into the staging queries as clean columns, because this team is on Pro and cannot use computed tables [4].
5. Schedule both dataflows at 05:00, 09:00, 13:00 and 17:00. Schedule the semantic models 45 minutes later.
6. Authors switch their reports to the **Dataflows** connector, check that the M code uses `PowerPlatform.Dataflows`, and republish.
7. Endorse the dataflows as Promoted or Certified so authors find the right ones. Microsoft recommends to "use endorsement to certify and promote dataflows" [7].

**After:**

- 2 dataflows × 3 tables × 4 refreshes = 12 source reads per day, 8 of them through the gateway.
- Authors no longer need SQL credentials.
- One definition of "active customer".

The second step for this team is a shared semantic model, so the six reports also share measures. That is the subject of [unit 5](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-models/).

## Upgrading from Gen1 to Gen2 without breaking reports

If your workspace runs on a Fabric capacity, Microsoft now offers the **Dataflows Upgrade Wizard**. It "performs an in-place upgrade of your Power BI Dataflow Gen1 items to Dataflow Gen2 (CI/CD)" and "preserves each dataflow's ID, name, schedule, and connections" [10]. "For most dataflows, downstream semantic models and reports keep working without any changes" [10]. The word "most" matters to report authors.

### Prerequisites

The wizard requires a workspace on a Fabric capacity, Admin, Member or Contributor access, and ownership of the dataflow [10]. If you are not the owner, the status is **Upgrade unavailable**. You can use **Take over**, then refresh the Gen1 item successfully before you upgrade [10].

### What breaks for report authors

| Issue | What happens | What to do |
|---|---|---|
| Legacy connector | "The legacy Power BI Dataflows connector can't connect to a Dataflow Gen2 (CI/CD) item". Imported data keeps showing until the next refresh, "so it can look unaffected right after the upgrade" [10] | Change `PowerBI.Dataflows` to `PowerPlatform.Dataflows` and add the `Workspaces` navigation step; sign in again, because credentials do not carry over [10] |
| DirectQuery consumers | DirectQuery isn't supported with Gen2 [10] | Switch the model to Import, or write the Gen2 output to a lakehouse or warehouse and connect to those tables [9][10] |
| Viewer role | Viewers can see the item but cannot consume its tables [10] | Give authors Contributor or higher |
| Files outside Fabric | The wizard "can't assess Power BI Desktop files or Excel workbooks that are stored outside Fabric" [10] | Inventory local .pbix and .xlsx files that read the dataflow |
| Historic data | The Gen1 cache "isn't available after the upgrade" [10] | Reload from source or back up first |
| Incremental refresh | Gen1 settings are not carried over [10] | Reconfigure with a supported destination |

The connector change looks like this in Advanced editor [10]:

```powerquery-m
let
    Source = PowerPlatform.Dataflows([]),
    #"Navigation 1" = Source{[Id = "Workspaces"]}[Data],
    #"Navigation 2" = #"Navigation 1"{[workspaceId = "<workspace ID>"]}[Data],
    #"Navigation 3" = #"Navigation 2"{[dataflowId = "<dataflow ID>"]}[Data],
    #"Navigation 4" = #"Navigation 3"{[entity = "Customers"]}[Data]
in
    #"Navigation 4"
```

The workspace ID, dataflow ID and table name stay the same, because the upgrade preserves all three [10].

### Other upgrade limits

- The upgrade "is in-place and isn't reversible". To keep the original, use **Save As** instead [10].
- The upgraded item holds no data until you refresh it. A downstream dataflow returns errors until then [10].
- A failed upgrade restores Gen1, but you cannot retry for 24 hours [10].
- Gen2 (CI/CD) supports up to 50 enabled queries per dataflow. Larger dataflows must be split first [10].
- Gen2 uses capacity units with a different billing model. Microsoft asks you to "validate refresh duration and CU consumption" [10].

**Our recommended order:** list consumers in Lineage view, fix the connector in every report while still on Gen1 (the modern connector also reads Gen1), raise author roles to Contributor, then run the wizard and refresh at once.

## Common mistakes

| Mistake | Consequence | Better |
|---|---|---|
| Using a dataflow to share measures | Each author rebuilds the DAX, numbers drift | Share a semantic model for measures |
| Model refresh scheduled before the dataflow refresh | Reports show stale data all day | Dataflow first, then a buffer, then the model |
| Dataflow in a PPU workspace, consumers on Pro | Consumers can't see the data [4] | Pro or capacity workspace for shared dataflows |
| Renaming output columns without warning | Model refreshes fail until republished [4][6] | Treat output columns as a contract, announce changes |
| Mixing on-premises and cloud sources in one dataflow | Hard to troubleshoot, linked and computed limits [4][8] | One dataflow per source type |
| Two 2-hour tables in one shared dataflow | Hits the 3-hour dataflow limit [4] | Split the dataflow |
| Ignoring the legacy connector | Reports fail after a Gen2 upgrade [10] | Move to `PowerPlatform.Dataflows` now |
| Personal gateway for a dataflow | Not supported [6] | Standard mode gateway |

## Limits and licensing (as of December 2026)

- **Status:** Gen1 is legacy, no new features, no published retirement date; at least 12 months' notice promised for Premium capacity [1][11].
- **Authoring license:** Gen1 needs Pro or PPU; Gen2 needs a capacity workspace and a Fabric (Free) license [9].
- **Workspace:** not in My workspace [4].
- **Timeouts:** shared capacity 2 hours per table and 3 hours per dataflow; Premium 24 hours per dataflow [4].
- **Premium-only features:** linked and computed tables, enhanced compute engine, incremental refresh, DirectQuery [3][4][6].
- **Cross-workspace:** more than 10 dataflows refreshed across workspaces need Premium [4].
- **Linked table depth:** 32 [4].
- **Ownership:** only the owner can edit a dataflow, and after a transfer of ownership the connections become invalid until the new owner authenticates [4].
- **Gateway:** standard mode only, no personal mode [6]. The VNet data gateway does not support Power BI dataflows [13].
- **Connector requests:** 1,000 requests per minute; 429 errors above that [5].
- **Not supported data types in dataflow tables:** Duration, Binary, Function, Table, List, Record and others [4].

## FAQ

### What is a dataflow in Power BI?

A dataflow is a set of Power Query tables that you build in the Power BI service and reuse as a data source in many semantic models [1]. It holds prepared data, not measures or relationships [6].

### What is the difference between a Power BI dataflow and a semantic model?

A dataflow prepares and stores tables. A semantic model adds relationships, measures and security, and reports connect to it. "A report can't connect directly to a dataflow" [6]. Use a dataflow to share tables and a semantic model to share business logic.

### Do I need Premium for Power BI dataflows?

No, Pro and PPU users can create dataflows [2]. Linked tables, computed tables, incremental refresh and DirectQuery to a dataflow need Premium capacity or PPU [3][4][6].

### Is Power BI Dataflow Gen1 being retired?

As of December 2026 it is legacy, with no new features and no published retirement date. Microsoft promises at least 12 months' notice for Premium capacity customers [11]. Pro and PPU customers can keep using Gen1 for now [1].

### How do I connect Power BI Desktop to a dataflow?

Select **Get data**, choose **Dataflows**, sign in, pick the workspace, dataflow and tables in Navigator, then **Load** [5]. Check in Advanced editor that the query uses `PowerPlatform.Dataflows` [10].

### Why doesn't my new dataflow column show up in my report?

Semantic models do not pick up dataflow schema changes on their own. Refresh the query in Power BI Desktop and republish [4].

### Why does my dataflow refresh fail after three hours?

On shared capacity the limit is 2 hours per table and 3 hours per dataflow. Split the dataflow, filter history, or move it to Premium, where the limit is 24 hours [4].

### Will my reports break when we upgrade to Dataflow Gen2?

They break if they use the legacy `PowerBI.Dataflows` connector, use DirectQuery, or if authors are only Viewers. Fix the connector and roles before the upgrade [10].

## Conclusion and next steps

A Power BI dataflow is the report author's way to stop copying Power Query steps. It shares clean tables, reduces load on the source and keeps credentials with one owner. It does not share measures; that is the semantic model's job. As of December 2026, Gen1 still works for Pro and PPU, but it is legacy, and the path for capacity workspaces is Gen2. The safest preparation is cheap: modern connector in every report, Contributor roles for authors, and clean output columns.

Your next steps:

1. List the queries you copy between reports today. Those are your first dataflow tables.
2. Open **Advanced editor** in your existing reports and replace `PowerBI.Dataflows` with the modern connector.
3. Check the refresh order: dataflow first, semantic model after.
4. Continue with [unit 4 on the Power BI gateway](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-gateway/), because most dataflows with on-premises sources fail there first.

Glossary entries on m365.fm: [Power Platform dataflows](https://www.m365.fm/entity/power-platform-dataflows/), [Dataflow Gen2](https://www.m365.fm/entity/dataflow-gen2/), [query folding](https://www.m365.fm/entity/query-folding/). The full outline is on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Power BI, Microsoft Fabric and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page; Fabric pages read through their source files in the MicrosoftDocs/fabric-docs GitHub repository (`ms.date`).

1. Introduction to dataflows and self-service data prep (legacy) (last updated April 28, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/service-dataflows-overview (S)
2. Creating a dataflow (legacy) (last updated October 13, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-create (S)
3. Premium features of dataflows (legacy) (last updated July 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-premium-features (S)
4. Dataflows considerations and limitations (legacy) (last updated April 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-features-limitations (S)
5. Dataflows connector (Power Query) (last updated October 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-query/connectors/dataflows (S)
6. Power BI usage scenarios: Self-service data preparation (legacy) (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-usage-scenario-self-service-data-preparation (S)
7. Develop solutions with dataflows (legacy) (last updated February 26, 2025). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/dataflows/dataflows-develop-solutions (S)
8. Best practices for designing and developing complex dataflows (last updated January 26, 2024). Microsoft Learn. https://learn.microsoft.com/power-query/dataflows/best-practices-developing-complex-dataflows (S)
9. Migrate from Dataflow Gen1 to Dataflow Gen2 (last updated October 25, 2026). Microsoft Learn. https://learn.microsoft.com/fabric/data-factory/dataflow-gen2-migrate-from-dataflow-gen1 (S)
10. Upgrade Dataflow Gen1 to Dataflow Gen2 (CI/CD) using the Upgrade Wizard (last updated November 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/migrate-to-dataflow-gen2-using-upgrade-wizard (S)
11. Dataflows: Thank you for eight years of Gen1, and why Gen2 is the future (no date shown on the page). Microsoft Power BI blog. https://powerbi.microsoft.com/en-us/blog/dataflows-thank-you-for-eight-years-of-gen1-and-why-gen2-is-the-future/ (S)
12. "Missing Dataflow Gen1" (user report, not official guidance). Microsoft Fabric Community. https://community.fabric.microsoft.com/t5/Service/Missing-Dataflow-Gen1/m-p/4890221 (S)
13. What is a virtual network (VNet) data gateway? (last updated November 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/data-integration/vnet/overview (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Fabric Community threads "Why the need for Dataflows and Datamarts when Semantic Models..." and "Create a Dataflow vs Connecting to a published Semantic Model", Microsoft Learn training module "Create and manage scalable Power BI dataflows".

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 3 "Dataflows" ("Clean data once and reuse it in many reports."). Video: BVViDArUhxA "Power BI Dataflows: Clean Data Once and Reuse It Everywhere" (14:44). No English summary and no German transcript were available; only the title and duration were used. Statements in the video could not be checked line by line; the article flags in general terms that Gen1 is now legacy and the connector has a modern successor.
- Boundaries: Dataflow Gen2 engine, staging, destinations and CU pricing are in the Fabric Analytics Professional article `fabric-dataflows-gen2` (linked once, facts kept consistent: Fabric (Free) license for Gen2 authors, 50-query limit). Gateway setup is unit 4, semantic models unit 5, storage modes unit 13, licensing unit 14.
- Gen1 creation in Pro workspaces: Microsoft Learn [2] still says Pro and PPU users can create dataflows; a Fabric Community user report [12] says the Gen1 option is gone in their tenant. Presented as a user report, not as fact. Recheck when Microsoft publishes a Gen1 retirement date.
- The Premium features page [3] says the enhanced compute engine "works only for A3 or larger Power BI capacities"; not repeated in the article because it refers to legacy A SKUs.
- Our recommendation, not from a source: the decision table, the "queries vs whole .pbix" rule of thumb, naming and data type rules, the worked example (illustrative numbers), the upgrade order, the common mistakes table.
- Volatile: Gen1 legacy status and retirement date, Upgrade Wizard limits, Gen2 permissions for consumers. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the unit title and video title and 13 sources opened today (Microsoft Learn via WebFetch; Fabric pages via raw.githubusercontent.com fabric-docs source files; one Power BI blog post; one Fabric Community thread marked as user report). No big source article existed for this course.
- Read first: `fabric-dataflows-gen2.md` (overlap), `power-platform-on-premises-data-gateway.md` (gateway facts).
- Internal links: course page (3x), units 2 (previous), 4 (next), 5, 13, 14 (slugs from `artikel-slugs.txt`; written in parallel), Fabric Analytics Professional `fabric-dataflows-gen2` (live); entities power-query, power-bi-service, semantic-model, incremental-refresh, power-bi-pro, power-bi-premium-per-user, power-platform-dataflows, dataflow-gen2, query-folding, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,487.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Gen1 legacy note [1], blog statements [11] (retirement dates "being finalized", at least 12 months' notice for Premium capacity, marked Legacy in the New Artifact menu) and migration licensing [9]: confirmed. No retirement date published on any page opened today.
- Can Pro users still create Gen1? No Microsoft page says creation was removed; [1][9] say Pro/PPU customers "can continue to use Gen1" and [9] calls Gen1 "a supported option" for them. The Fabric Community answer [12] says new Gen1 is gone "by design" but also claims Gen2 works in Pro workspaces without capacity, which contradicts [9]. Kept it as a user report.
- Upgrade Wizard facts [10] (preserves ID, name, schedule, connections; legacy connector fails; Viewer cannot consume; 50 queries; 24-hour retry; not reversible; DirectQuery; incremental refresh): confirmed. Preview or GA is not stated on the page.
- Corrected: DirectQuery to Gen2. [9] and [10] say not supported, but the connector page [5] (October 9, 2026) says "Fabric supports DirectQuery for Dataflow Gen2". Replaced the absolute statement with the conflict and a plan-for-Import recommendation. Consistent with the Fabric course article fabric-dataflows-gen2 (Fabric Free for Gen2 authors, 50 queries, Gen1 legacy).
- Word count (`wc -w`, H1 to end of conclusion): 4,507.

### Round B: critic/SEO/expert 2026-12-08

- Search intent ("Power BI dataflows": what, when, connect, Gen1 legacy) answered before the first H2. Meta title 51, description 146 characters. FAQ 8. Course page 2x; prev (power-query-explained) and next (power-bi-gateway) correct; Fabric article fabric-dataflows-gen2 linked once for Gen2 internals, no repetition of staging, destinations or CU costs.
- Expert fixes: upgrade table recommended "Direct Lake" for DirectQuery consumers, but Direct Lake cannot read a dataflow; now Import or a Gen2 destination (lakehouse or warehouse) [9][10]. Added the Power Automate option for refresh orchestration when a fixed buffer is too fragile [7].
- Open: Gen2 DirectQuery conflict between [5] and [9][10] stays flagged (Round A).
- Word count (`wc -w`, H1 to end of conclusion): 4,546.
