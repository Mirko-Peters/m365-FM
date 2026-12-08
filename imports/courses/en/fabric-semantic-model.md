# SEO metadata

| Field | Value |
|---|---|
| Meta title | What Is a Semantic Model? Power BI and Fabric Guide (51 characters) |
| Meta description | What a semantic model is in Power BI and Fabric, how to create one, who may edit and reuse it, plus refresh, size and licensing limits. (135 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model/` |
| Main keyword | what is a semantic model |
| Search intent | Informational with a practical follow-up: "What is a semantic model in Power BI and Fabric, and how do I build and run one that many reports can trust?" Audience: report creators, analysts and data engineers moving from single reports to shared models in Fabric |
| Secondary keywords | Power BI semantic model, Fabric semantic model, semantic model vs dataset, create semantic model from lakehouse, shared semantic model, Build permission, edit semantic model in the service, semantic model storage modes, default semantic model retired, certified semantic model |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,322 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "what is a semantic model in Power BI Fabric". Page one is Microsoft Learn ("Power BI semantic models in Microsoft Fabric", the retired "Default Power BI semantic models" page, a training module on modeling data), the Power BI blog post on the rename from datasets, SQLBI articles on semantic models in plain language and as "the brain for analytics, reporting, and AI", and a DataCamp course chapter.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn "Power BI semantic models in Microsoft Fabric" | official definition, Direct Lake context, retirement note for default models | no permissions, no reuse, no operations |
| Microsoft Learn "Default Power BI semantic models" | still ranks | describes a feature retired in 2025 |
| SQLBI articles | strong conceptual explanation | not a how-to, no licensing or admin paths |
| Power BI blog on the rename | explains dataset to semantic model | announcement only |

**Gaps this article fills:** The top results explain either the concept or one feature. None connects "what a semantic model is" with "how to create it in Fabric today, who may edit, build on and certify it, and what refresh, size and license limits apply". This article does that, flags the retired default semantic models, and gives a worked example of one shared model replacing many report-bound copies. Direct Lake (unit 11), star schema design (unit 12), DAX (unit 13) and row-level security (unit 14) have their own units and are only introduced here.

---

# What Is a Semantic Model? The Business Layer in Power BI and Microsoft Fabric

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** A semantic model is the business layer between your data and your reports. Microsoft describes it as "a logical description of an analytical domain, with metrics, business friendly terminology, and representation", typically a star schema of facts and dimensions [1]. It holds tables, relationships, measures and security rules, and every Power BI report, Excel pivot or Copilot question that connects to it gets the same numbers. "Semantic model" is the new name for what Power BI used to call a dataset [1].

> **Key takeaways**
> - A semantic model is "a source of data that's ready for reporting and visualization" [3]. Reports only draw; the model defines what "revenue" means.
> - In Fabric you create semantic models yourself. Default semantic models are no longer created since September 5, 2025 and were decoupled from their items by November 30, 2025 [1].
> - A model stores data in Import, DirectQuery, Direct Lake or a mix (composite). Only Import copies data on refresh; a Direct Lake refresh only updates metadata [8][11].
> - Editing needs write permission; building reports needs Build permission. Contributors and above have Build on all models in their workspace [5][7].
> - Endorse the model that should be reused: promoted by owners, certified by reviewers your admin names [6].
> - Size and refresh depend on the license: 8 scheduled refreshes a day on shared capacity, 48 on Premium, PPU or Fabric capacity; 1 GB default model size limit without large model format, as of December 2026 [8][9].

> **About this unit:** This is unit 10 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Dataflows Gen2](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-dataflows-gen2/), which prepare the tables. This unit is about the layer that turns those tables into shared business logic.

## What a semantic model is

The video in this unit, "What is a Semantic Model? Power BI & Fabric Explained", asks the question most people ask when they first meet the term. Microsoft gives two answers that fit together.

From the Power BI side: "Power BI semantic models represent a source of data that's ready for reporting and visualization" [3]. Microsoft adds that a semantic model "in the Power BI service refers to a model from a development perspective" and that in documentation "the terms mean much the same thing" [3].

From the Fabric side: a semantic model is "a logical description of an analytical domain, with metrics, business friendly terminology, and representation, to enable deeper analysis", typically "a star schema with facts that represent a domain, and dimensions that allow you to analyze, or slice and dice the domain" [1].

In plain terms: the lakehouse or warehouse holds tables. The [semantic model](https://www.m365.fm/entity/semantic-model/) adds the meaning. It says how tables relate, which columns users see and under which names, how "net revenue" or "active customer" is calculated and who may see which rows. Reports, dashboards and AI features then ask the model, not the tables.

### Dataset, semantic model, model: one thing

Microsoft renamed the Power BI dataset content type to "Power BI semantic model or just semantic model", and the rename "applies to Microsoft Fabric as well" [1]. Older blogs, scripts and admin reports still say dataset. The REST API and some PowerShell cmdlets also keep "dataset" in their names. When you read old guidance, translate dataset to semantic model and it usually still applies.

### What is inside a semantic model

| Part | What it does | Where it is covered |
|---|---|---|
| Tables and columns | The data, with business names, data types and formatting | This unit |
| Relationships | How facts connect to dimensions, and in which filter direction | [Unit 12, star schema](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-star-schema-modeling/) |
| Measures | Calculations in DAX, such as revenue or margin | Unit 13, DAX |
| Calculated columns and tables | Stored DAX results; support depends on storage mode [11] | Unit 13 |
| Hierarchies, display folders, descriptions | Navigation and meaning for report authors and Copilot | [Unit 19, semantic model for Copilot](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model-for-copilot/) |
| Row-level security roles | Who sees which rows | [Unit 14, row-level security](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-row-level-security/) |
| Storage mode per table | Import, DirectQuery, Direct Lake or Dual | [Unit 11, Direct Lake](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/) |
| Data source connections and refresh settings | Where data comes from and how it stays current | This unit |

The service lets you edit most of these in the browser. Microsoft lists "Power Query editing, managing relationships, creating DAX measures, and defining row-level security roles" as actions in web modeling [7].

## Why the business layer matters

Without a shared model, every report brings its own copy of the data and its own version of the logic. Three sales reports end up with three revenue numbers, because one subtracts returns, one excludes intercompany sales and one does both. Nobody can say which one is right, and every fix has to be made three times.

A shared semantic model changes that:

1. **One definition per metric.** Revenue is a measure in one model. Every report that uses it gets the same number.
2. **Thin reports.** Reports connect live to the model and contain only visuals. They are small, fast to build and easy to replace.
3. **One security layer.** Row-level security is defined once in the model and applies to every report, Excel pivot and query that uses it.
4. **One place for capacity cost.** Import refreshes, memory and query load happen once, not per report.
5. **Ready for AI.** Copilot and data agents read the model's names, descriptions and relationships. A clean model gives better answers. That is the topic of [unit 19](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model-for-copilot/).

The price is ownership. A shared model needs an owner, a change process and endorsement, or it becomes one more copy nobody trusts.

## Where semantic models come from

Microsoft lists these ways to create a semantic model in the Power BI service [3]:

- Upload a Power BI Desktop file that contains a model.
- Upload an Excel workbook with tables or a data model, or a CSV file.
- Connect to an existing model hosted outside Power BI, in SQL Server Analysis Services or Azure Analysis Services.
- Create a push semantic model with the REST API.
- Create a streaming or hybrid streaming semantic model.

In Fabric, one more path is the most important one: create the model directly on a lakehouse, warehouse or SQL analytics endpoint [2].

### Default semantic models are gone

Early Fabric created a "default" semantic model automatically for every lakehouse, warehouse and mirrored database. Many tutorials and videos still show it. As of December 2026 [1][2]:

- Since September 5, 2025, default semantic models "are no longer created automatically when a warehouse, lakehouse, or mirrored item is created."
- By November 30, 2025, all existing default semantic models were "disconnected from their item and become independent semantic models". You can keep them if reports use them, or delete them if not.
- If your item has no semantic model, you create one.

If you inherit a workspace with semantic models named like the lakehouse, they are most likely former default models. Check their dependent reports before you delete them; Microsoft notes you can use REST APIs to list semantic models, check for dependencies and delete unused ones [1].

## Storage modes in one table

How a model stores data decides refresh, freshness and size. Microsoft describes the classic modes in Power BI like this [4]:

- **Import** "delivers fast performance thanks to in-memory querying". The data is copied into the model.
- **DirectQuery** models "don't import data. Instead, they consist only of metadata defining the model structure." Each query goes to the source.
- **Composite** "can mix Import and DirectQuery modes, or integrate multiple DirectQuery data sources", with a storage mode per table.

Fabric adds **Direct Lake**, which reads Delta tables in OneLake directly into memory. Microsoft says "Direct Lake and Import queries are processed by the VertiPaq query engine, whereas DirectQuery federates queries to the underlying data source" [11]. Direct Lake is the storage mode for new semantic models created on a warehouse or SQL analytics endpoint in the Fabric portal [1].

| Mode | Data lives in | Needs data refresh | Typical use |
|---|---|---|---|
| Import | Model memory (copy) | Yes, scheduled or on demand [8] | Self-service, small to medium data, any source |
| DirectQuery | Source system | No; every visual queries the source [8] | Very large or real-time data, source must handle load |
| Direct Lake | OneLake Delta tables, loaded into memory on demand | No full data copy; a refresh only updates metadata ("framing") [11] | Large Fabric lakehouses and warehouses |
| Composite | Mix per table | For the Import tables | Import dimensions plus DirectQuery or Direct Lake facts |

When to pick which mode, the two Direct Lake options, framing and fallback are the topic of the [Direct Lake unit](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/). This unit stays with what applies to every model.

## Create a semantic model in Fabric

### On a lakehouse or warehouse (Direct Lake)

Microsoft's steps, as of December 2026 [2]:

1. Open the lakehouse and select **New Power BI semantic model** on the ribbon. For a warehouse or SQL analytics endpoint, open the item and select **New semantic model**.
2. Enter a name, select the workspace and pick the tables to include. Select **Confirm**.
3. Edit the model in the browser: add relationships and measures, rename tables and columns and set how values display. If the model view does not open, check your browser's pop-up blocker.
4. Later, open it again with **Open data model** (or **Open semantic model**) from the context menu or the details page.

Create reports from there with **New report**, or connect from Power BI Desktop with a live connection [2].

### In Power BI Desktop (Import or DirectQuery)

You can also build Import or DirectQuery models on Fabric data. In Power BI Desktop, connect to the SQL analytics endpoint or the warehouse, choose the storage mode and publish to a workspace [1][2]. This is the right path when you need Power Query transformations inside the model or a source that is not in OneLake.

### Naming and placement

Our recommendation, not a Microsoft rule:

- Put shared models in their own workspace, separate from the report workspaces. That keeps permissions on the data layer apart from report audiences.
- Name models after the business domain ("Sales", "Finance GL"), not after the source ("lh_sales_gold") or the first report that used them.
- Write a description for every table, column and measure that a business user sees. It helps people, and it helps Copilot.

## Edit a semantic model in the browser

Web modeling has matured. You no longer need Power BI Desktop for most model changes. The rules, as of December 2026 [7]:

| Topic | What Microsoft documents |
|---|---|
| Who can edit | Users need write permission on the semantic model. To create reports on it they also need Build permission. |
| Adding import tables | Only the semantic model owner can open **Get data** and add Import tables. |
| How to open | Workspace list or OneLake catalog: **More options (...) > Open semantic model**; or from the model's details page; or from a report in edit mode. |
| Viewing vs editing | Models open in Viewing mode "without the risk of accidental edits". Switch to Editing mode for permanent changes. |
| Saving | "Your changes are automatically saved. Changes are permanent with no option to undo." |
| Recovery | "Semantic model version history is supported for semantic models edited in the web" so you can recover from mistakes. |
| Collaboration | Several users "can work and collaborate simultaneously on the same semantic model." |

The limitations matter as much as the features. Web editing does not support [7]:

- Models with automatic aggregations or with a live connection.
- Models not yet upgraded to the enhanced metadata format (open the PBIX in Desktop and republish).
- Power Query transformations for Direct Lake tables. "These capabilities aren't supported for Direct Lake tables."
- The Power Query editor for models with incremental refresh.
- Official support for editing in test and production stages of deployment pipelines. Edit in development and deploy.

Two practical rules follow. First, because there is no undo, treat Editing mode on a shared production model like a change on a live system. Make changes in a development copy and deploy them. The Git integration unit later in this course shows how. Second, if an edit goes wrong, version history is your first recovery path [7].

## Permissions: who can edit, build on and own a model

Semantic model access has more layers than most people expect. Mixing them up is the most common reason someone "cannot build a report on the model".

### Workspace roles and item permissions

- **Contributor, Member, Admin.** "Users that have at least a Contributor role in a workspace have Build permission on the semantic models in that workspace" [5].
- **Write.** Needed to open and edit the model in the service [7].
- **Build.** Needed to create new content on the model. It covers reports, dashboards, paginated reports, "Analyze in Excel", exporting underlying data and access through the XMLA endpoint [5].
- **Read.** Lets users view reports. "Users with only Read permission can still export summarized data" [5].

### Four ways to grant Build

Microsoft documents these paths [5]:

1. **Workspace role** of Contributor or higher.
2. **Manage permissions** page of the model, where owners assign Build to users or security groups.
3. **App publishing**: an Admin or Member can let app users get Build on the underlying models.
4. **Sharing with reshare**: a user with Reshare and Build who shares a report can pass Build on to recipients.

Users without Build get a dialog to request it from the owner by email; owners can replace that with custom instructions in plain text [5]. Revoking Build later has a visible effect: users "can still see the report, but can no longer edit the report or export underlying data" [5].

### Ownership

For models that use gateway or cloud connections, "your ability to make changes to the semantic model is dependent on ownership" [3]. Non-owners see the connection settings read-only and must ask the owner or take over the model [3]. When the owner leaves, scheduled refreshes and connections are often the first thing to break. Assign a team-owned account or a named deputy for every shared model.

### Reuse across workspaces

Thin reports can live in a different workspace than the model. Two details from Microsoft [5]:

- "If a report outside the semantic model workspace uses your semantic model, you can't delete the semantic model." The delete fails with an error.
- Free users with Build can create a report from a shared model only when the model sits on "Fabric F64 or higher or Power BI Premium capacity", and they must save it to My workspace. Their queries "consume capacity units (CUs) on the capacity that hosts the shared semantic model."

## Endorsement and discovery

When there is one model for sales, people still need to find it and know it is the right one. That is what endorsement is for [6]:

| Level | Who sets it | Meaning |
|---|---|---|
| Promoted | "Any content owner or member with write permissions on the workspace" | The owner thinks it is good enough to share |
| Certified | "Only authorized reviewers (defined by the Power BI administrator)" | The organization vouches for it |
| Master data | Only users a Fabric administrator specifies [12] | The item is the authoritative source for core data, such as customer lists |

In Fabric, every item except Power BI dashboards can be promoted or certified, and items that contain data, including semantic models, can be labeled master data. Certification and master data must be enabled by a Fabric administrator [12]. If semantic model discoverability is enabled, "endorsed semantic models can be made discoverable", so users without access can find them and request access [6].

How to use it: certify only models with an owner, documentation, a refresh schedule that is monitored and a change process. Promote team models that are useful but not governed. Never certify a model just to make it appear at the top of a list. The governance unit of this course covers domains and lineage around this.

## Refresh, size and capacity

### Refresh

"The most significant point is that only Import mode semantic models require a source data refresh" [8]. DirectQuery and live connections to Analysis Services query the source on each interaction [8]. Direct Lake picks up new data through framing, which runs automatically when Delta tables change unless you turn automatic updates off. A Direct Lake refresh only updates metadata and "can take a few seconds to complete" [11].

For Import models, as of December 2026 [8]:

| Setting | Shared capacity (Pro) | Premium, PPU or Fabric capacity |
|---|---|---|
| Scheduled refreshes per day | 8 | 48 |
| Maximum refresh duration | 2 hours | 5 hours (XMLA refresh can bypass this) |

Two automatic behaviors catch teams by surprise [8]:

- After two months with no visits to any report or dashboard built on the model, Power BI considers it inactive and pauses the schedule.
- Repeated refresh failures disable the schedule. Power BI emails the owner in both cases. If the owner mailbox is unattended, nobody reacts.

### Size

Import models compress well. Microsoft says "it's reasonable to expect that 10 GB of source data can compress to about 1 GB in size", but "the entire model must be loaded to memory before Power BI can query the model" [4].

- "The default size limit is 1 GB" without the large semantic model storage format [9].
- With large semantic model storage format, "the size limit is equal to the Fabric capacity size or the maximum size set by the capacity administrator" [9].
- Uploads from Power BI Desktop stay limited to 10 GB [9].
- On-demand load "is enabled by default for large semantic models" and pages relevant data into memory when needed [9].

### Licensing

As of December 2026 [10]:

- To share Power BI content, creators need Pro or PPU. Every organization using Power BI in Fabric needs at least one Pro or PPU user.
- On F SKUs smaller than F64, every viewer of Power BI content needs Pro, PPU or an individual trial. On F64 or larger, viewers with a Free license and the Viewer role can view.
- PPU offers 48 refreshes per day, models larger than 1 GB and the XMLA endpoint, without a Fabric capacity.

Capacity sizing and the F64 threshold are explained in the [pricing and capacity unit](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/).

## Worked example: from twelve report models to one shared model

**Situation.** A retail company has 12 Power BI reports about sales. Each report was built in Desktop with its own Import model on the same SQL database. Refreshes run 8 times a day per report on an F64 capacity. Revenue differs between the regional report and the board report by 2 percent. The data team has now built gold tables for sales in a Fabric lakehouse with Dataflows Gen2.

**Week 1: one model.**

- The data team creates a new semantic model "Sales" on the lakehouse with **New Power BI semantic model**, picking the fact table and five dimensions [2].
- In web modeling they add relationships, hide technical columns, rename columns to business names and add the measures Revenue, Returns, Net Revenue and Margin. Every measure gets a description [7].
- The model goes into a workspace "Sales Data", separate from the report workspaces.

**Week 2: permissions and endorsement.**

- Report authors get Build through a security group on **Manage permissions**, not Contributor on the data workspace [5].
- The model is promoted by the owner. After a review by the BI lead, an authorized reviewer certifies it [6].

**Weeks 3 to 6: move the reports.**

- Each of the 12 reports is rebuilt or rebound as a thin report with a live connection to "Sales". Report-level measures that duplicate model measures are removed.
- The revenue gap turns out to be intercompany sales. The business decides once; the measure Net Revenue implements the decision.

**Result.** One model, one definition of net revenue, one security layer for row-level security later, and no Import refreshes of the same data 12 times. Report authors keep their freedom in visuals. The data team keeps control of numbers. The old Import models are deleted after their reports have moved, which works only once no report outside the workspace still uses them [5].

## Checklist for a shared semantic model

- [ ] Domain name, owner and deputy are documented.
- [ ] The model sits in a data workspace, separate from report workspaces.
- [ ] Storage mode chosen on purpose (see [unit 11](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/)).
- [ ] Star schema with clear relationships (see [unit 12](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-star-schema-modeling/)).
- [ ] Every visible table, column and measure has a business name and a description.
- [ ] Technical keys and helper columns are hidden.
- [ ] Build granted to groups, not individuals [5].
- [ ] Import refresh monitored; owner mailbox read by someone [8].
- [ ] Changes made in development and deployed, not edited live; version history known as fallback [7].
- [ ] Endorsement status matches the governance actually in place [6].

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| One Import model per report | Different numbers, many refreshes, high capacity use | One shared model, thin reports |
| Relying on default semantic models | They no longer exist for new items; old ones are now independent and often unowned [1] | Create and own the model explicitly |
| Giving Contributor to get Build | Users can also change items in the workspace | Grant Build on the model through a group [5] |
| Editing a production model live | Changes save instantly with no undo [7] | Develop, then deploy; use version history if needed |
| Owner leaves the company | Connections read-only for others, refresh failures go unnoticed [3][8] | Team owner, deputy, monitored mailbox |
| Certifying everything | Certification loses meaning | Certify only governed models [6] |
| Moving all logic into reports | Measures drift apart again | Measures live in the model |

## FAQ

### What is a semantic model in Power BI?

It is the layer that makes data ready for reports: tables, relationships, measures, formatting and security. Microsoft says Power BI semantic models "represent a source of data that's ready for reporting and visualization" [3]. Reports, Excel and Copilot connect to it and get the same results.

### Is a semantic model the same as a dataset?

Yes. Microsoft renamed the Power BI dataset content type to semantic model, in Power BI and Fabric [1]. Some APIs and older documentation still use the word dataset.

### How do I create a semantic model from a lakehouse in Fabric?

Open the lakehouse, select **New Power BI semantic model**, name it, choose the workspace and tables and select **Confirm**. Then add relationships and measures in the web editor [2]. For a warehouse or SQL analytics endpoint, select **New semantic model** in the item.

### What happened to default semantic models in Fabric?

Microsoft stopped creating them on September 5, 2025 and decoupled all existing ones from their items by November 30, 2025. They became independent semantic models that you can keep or delete [1].

### What permission do I need to build a report on a semantic model?

Build permission. You get it through the Contributor role or higher in the model's workspace, from the model owner on the Manage permissions page, through an app or through sharing with Build [5]. To edit the model itself you need write permission [7].

### How often can a semantic model refresh?

Import models can be scheduled up to 8 times a day on shared capacity and up to 48 times a day on Premium, PPU or Fabric capacity, as of December 2026 [8]. DirectQuery models need no data refresh. Direct Lake models only reframe, which takes seconds and runs automatically by default [8][11].

### How big can a Power BI semantic model be?

Without large semantic model storage format the default limit is 1 GB. With it, the limit is the capacity size or the maximum set by the capacity administrator [9]. Import data often compresses about tenfold [4].

## Conclusion and next steps

A semantic model is where your organization agrees on what its numbers mean. In Fabric you create it on purpose, since default models are gone, and you decide who edits it, who builds on it and which version carries the certified badge. Get those decisions right and reports become cheap and interchangeable. Get them wrong and you end up with twelve models and three versions of revenue.

Your next steps:

1. List the semantic models in your workspaces and find former default models without owners.
2. Pick one domain with duplicated report models and build one shared model for it.
3. Grant Build through groups and set promotion or certification to match real governance.
4. Continue with the next unit, [Direct Lake](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/), to choose the right storage mode for models on OneLake.

All units are listed on the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Microsoft Fabric, Power BI and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Fabric pages were read through their source files in the MicrosoftDocs/fabric-docs GitHub repository (dates from `ms.date`); Power BI pages were opened with WebFetch (dates as shown on the page).

1. Power BI semantic models in Microsoft Fabric (last updated December 5, 2025; includes the default semantic model retirement note). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-warehouse/semantic-models (S)
2. Create a Power BI semantic model (last updated December 5, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-warehouse/create-semantic-model (S)
3. Semantic models in the Power BI service (last updated October 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-understand (S)
4. Semantic model modes in the Power BI service (last updated February 28, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand (S)
5. Build permission for shared semantic models (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions (S)
6. Endorse your content (last updated November 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-endorse-content (S)
7. Edit semantic models in the Power BI service (last updated August 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/service-edit-data-models (S)
8. Data refresh in Power BI (last updated September 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data (S)
9. Large semantic models in Power BI Premium (last updated July 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-large-models (S)
10. Microsoft Fabric concepts and licenses (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/licenses (S)
11. Direct Lake overview (last updated September 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview (S)
12. Endorsement overview (last updated July 11, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn "Default Power BI semantic models in Microsoft Fabric" and the training module "Prepare data for analysis and reporting", Power BI blog "Datasets renamed to semantic models", SQLBI "Discussing semantic models in Fabric using plain language" and "Semantic models: The brain for analytics, reporting, and AI with data", DataCamp "Semantic Models".

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 10 "Semantic models" ("The business layer between your data and every report"). Video: svUV-W5thzM "What is a Semantic Model? Power BI & Fabric Explained" (14:35). No German transcript and no English summary available; only the title was used. Statements in the video could not be checked. If it shows automatically created default semantic models, that is outdated [1].
- Boundaries: Direct Lake flavors, framing and fallback (unit 11), star schema design (unit 12), DAX (unit 13), row-level security (unit 14), Git and PBIP (unit 16), model preparation for Copilot (unit 19) are only linked.
- Our recommendation, not from a source: separate data and report workspaces, naming by business domain, the certification rule, the worked example (illustrative), the checklist and the common mistakes table.
- Endorsement page [6] lists only promoted and certified for Power BI; the Fabric-wide master data badge comes from the Fabric endorsement overview [12] (added in Round A).
- Volatile: refresh limits, size limits, F64 viewing threshold, web modeling limitations. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the video title and 11 Microsoft Learn sources opened today (Fabric pages through the fabric-docs GitHub source files, Power BI pages with WebFetch because the powerbi-docs raw files returned 404). No big source article existed for this course.
- Internal links: course page (2x), units 6, 9 (previous), 11 (next), 12, 14, 19 (slugs from `artikel-slugs.txt`; written in parallel); entities semantic-model, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,269.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Default semantic model retirement rechecked in the fabric-docs include file: no automatic creation since September 5, 2025; all existing ones decoupled by November 30, 2025. Correct.
- Power BI pages rechecked with WebFetch (refresh limits 8/48 and 2/5 hours, inactivity after two months, 1 GB default size and 10 GB upload, Build permission paths, web modeling limits, ownership, storage mode quotes). All correct.
- Corrections: "a fifth path" changed (the list already had five items); added the Fabric Master data endorsement badge and the Fabric-wide endorsement scope with new source [12] Endorsement overview.
- Word count (`wc -w`, H1 to end of conclusion): 4,322.
- No exam codes, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent: definition of a semantic model in the short answer before the first H2. Keyword in H1, intro and H2s; meta title 51 and description 135 characters; FAQ 7; course page 2x; previous (unit 9) and next (unit 11) links correct.
- Expert fixes: "only Import needs a data refresh" was misleading for Direct Lake; takeaway, refresh section and FAQ now say Direct Lake reframes (metadata only, automatic by default).
- Overlap: removed the "still relevant in Fabric" quote and mode-choice text that the Direct Lake unit repeats; storage modes stay a short table with a link to unit 11.
- Word count (`wc -w`, H1 to end of conclusion): 4,322.
- No exam codes, no em dashes, no YouTube links.
