# SEO metadata

| Field | Value |
|---|---|
| Meta title | CRM and ERP Data for AI: A Leader's Data Strategy (49 characters) |
| Meta description | How Customer Insights, Fabric mirroring and Fabric data agents bring CRM and ERP data together for Copilot, with costs and limits as of December 2026. (150 characters) |
| Slug | https://www.m365.fm/learn/course/ai-transformation-leader/ai-crm-erp-data-strategy/ |
| Main keyword | CRM and ERP data for AI |
| Search intent | Strategic and practical: "Our customer and finance data sit in separate systems. What do we need so that Copilot and agents can use CRM and ERP data together, and what does it cost?" Audience: business and IT leaders, CIOs, heads of sales operations, finance and data |
| Secondary keywords | unify CRM and ERP data, Fabric data agent, Fabric data agent Microsoft 365 Copilot, Dynamics 365 Customer Insights segments, dynamic vs static segments, Fabric mirroring SAP, Link to Microsoft Fabric Dataverse, Dynamics 365 ERP MCP server |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4494 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "AI for CRM and ERP data unify Copilot Fabric data agent Customer Insights strategy" and "CRM and ERP data for AI". The results are Microsoft product pages and release plans, a CX Today article on the "CRM data gap", an InfoWorld piece on how Microsoft connects enterprise data, and user group session pages.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn Dynamics 365 Copilot overview and release plans | official feature lists | split by product; no end-to-end view across CRM, ERP and Fabric; no cost or limit summary |
| cxtoday.com "The CRM data gap that could hold back enterprise AI" | names the data quality problem | no Microsoft architecture, no decision steps |
| infoworld.com "How Microsoft connects your data across the enterprise" | broad overview of the Microsoft data stack | not written for a decision; no limits such as row caps, language or channel support |
| Community session pages (Fabric, MCP, IQ) | practical demos | event pages, little lasting content |

**Gaps this article fills:** a leader's map of the four Microsoft layers (customer profile, shared data in OneLake, data agents for questions, MCP for actions), a decision table per business question, the hard limits of Fabric data agents as of December 2026 (five sources, 25 rows and columns, English only, read-only, compliance boundary), the cost lines of mirroring, Link to Fabric and the ERP MCP server, and two worked examples. Use case selection stays in unit 5, information architecture in unit 7, data quality in unit 8.

---

# CRM and ERP Data for AI: Customer Insights, Fabric Data Agents and the Data Strategy Behind Them

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** To use CRM and ERP data for AI, first bring the data together in one governed place, then give AI a controlled way to read it, and only then let agents act on it. In the Microsoft stack that means Customer Insights - Data for a unified customer profile, Microsoft Fabric and OneLake for shared CRM, ERP and database data, Fabric data agents for plain-language questions, and the Dynamics 365 ERP MCP server when agents need to change ERP records [1][4][7][10]. Each layer has real limits and costs as of December 2026, and none of them fixes bad source data.

> **Key takeaways**
> - Silos are a governance problem before they are an AI problem. Decide which system is the source of truth for each business object.
> - Customer Insights - Data unifies customer records from many sources and builds measures and segments. Dynamic segments refresh on a schedule, static ones only manually [1][2].
> - Fabric brings CRM and ERP data into OneLake: Dataverse and Dynamics 365 through Link to Fabric, SAP and many databases through mirroring [4][5][6].
> - Fabric data agents answer questions in plain language, but they are read-only, use up to five data sources, return at most 25 rows and 25 columns and do not support non-English languages yet [7].
> - Answers from a data agent used in Microsoft 365 Copilot or Copilot Studio may leave Fabric's compliance boundary [8][9].
> - Write access is a separate decision. The ERP MCP server lets agents create, read, update and delete records within the user's security role [10].

> **About this unit:** This is unit 6 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit shows how customer insights and data agents bring business systems together for AI. The previous unit covers [how to prioritize AI use cases with personas](https://www.m365.fm/learn/course/ai-transformation-leader/ai-personas-use-cases/). The next unit is about the [information architecture for AI](https://www.m365.fm/learn/course/ai-transformation-leader/ai-knowledge-management-strategy/) in Microsoft 365.

## Why CRM and ERP silos block AI value

Most companies already own the data they need. The CRM knows who sales talked to yesterday. The ERP holds orders, invoices and stock going back years. Databases hold supply chain and service data. The problem is that each system holds its own version of the truth.

The second video of this unit describes a familiar week. On Monday a sales leader sets quarterly targets from the CRM pipeline. On Thursday finance is still waiting for the ERP reconciliation batch, so revenue looks different depending on which system you check. Marketing joins with campaign data exported last week. The company now has three views of the same quarter, and people move numbers between them by exporting spreadsheets and copying figures into slides.

For AI, this has three consequences:

1. **Copilot only sees what it can reach.** A Copilot in the CRM answers from CRM records. It does not know about the overdue invoice in the ERP.
2. **AI inherits contradictions.** If two systems disagree, the AI gives whichever answer its source holds, with the same confident tone.
3. **Every new agent builds its own integration.** Without a shared data layer, each use case connects to each system again. That is slow, costly and hard to govern.

The leadership task is therefore not "buy an AI for CRM and ERP". It is to decide where combined data lives, who owns it, and through which controlled doors AI may read or change it.

## The four layers of a Microsoft data strategy for AI

The Microsoft stack offers four layers that build on each other. You do not need all four for every use case, but you need to know which one a project depends on.

| Layer | Microsoft tool | Job | Reads or writes |
|---|---|---|---|
| 1. Customer profile | Dynamics 365 Customer Insights - Data | unify customer records, build measures and segments, activate them | reads sources, exports segments |
| 2. Shared data | Microsoft Fabric, OneLake, Link to Fabric, mirroring | bring CRM, ERP and database data into one analytics store | replicates data |
| 3. Questions | Fabric data agent, in Fabric, Microsoft 365 Copilot or Copilot Studio | answer business questions in plain language | read-only |
| 4. Actions | Dynamics 365 ERP MCP server, agent tools | let agents create or update records | read and write |

The sections below take one layer at a time.

## Layer 1: a unified customer profile with Customer Insights - Data

Customer Insights - Data connects data from transactional, behavioral and observational sources to create what Microsoft calls a 360-degree customer view [1]. Sources include delta tables in Fabric OneLake or Azure Data Lake, Azure Data Lake Storage, Microsoft Dataverse, Azure Synapse Analytics (in preview) and Power Query connectors [1].

The core step is data unification. Microsoft describes it as identifying the source fields, removing duplicates, matching conditions and unifying fields, and says that unified profiles are "the foundation to get insights and take action on the data" [1]. In plain words: the same customer appears as a contact in the CRM, a debtor in the ERP and an email address in the web shop. Unification decides that these are one person or one company.

On top of the unified profile you build:

- **Measures**, which look at relevant values from unified profiles, for example total spend per customer or total sales of the company [3]. You can build them from scratch, from templates or from Customer Insights - Journeys interaction data [3].
- **Segments**, subsets of the customer base so that actions reach the right customers [1].
- **Predictions**, with out-of-box models for churn likelihood or expected revenue [1].

Microsoft's own example combines the first two: a measure for total spend per customer and one for total returns per customer identifies customers with high spend and high returns, and a segment built on those measures drives the next best action [3].

### Why behavior beats demographics

The first video of this unit makes the business case for this layer. Two customers can share city, job title and age and still behave in opposite ways: one never opens a campaign, the other attends every event and just renewed. Demographic filters put both in the same list. Behavioral and transaction data separate them. In the video's SaaS example, nearly all purchases came from people who downloaded a trial, watched an onboarding video or visited the pricing page more than twice, and none of that showed in the demographics.

The video also says that Forrester and McKinsey studies show conversion increases of up to 30% from behavioral segmentation. It does not name the studies, so treat the figure as unverified. The direction is plausible; the number is not something to put in a business case.

### Static versus dynamic segments

The first video compares static and dynamic segments. Microsoft's documentation states the difference clearly: static segments must be refreshed manually, dynamic segments refresh automatically according to their schedule, and you can switch a segment between the two [2]. Inactive segments are skipped during scheduled refresh [2].

| Segment type | Use it for | Watch out for |
|---|---|---|
| Dynamic | ongoing signals such as churn risk or cross-sell readiness | refresh load; Microsoft suggests weekly or monthly schedules on slow days instead of daily where possible [2] |
| Static | one-off campaigns, a fixed list for a test, audit snapshots | gets stale silently unless someone refreshes it |

Two housekeeping facts matter for leaders who fund this. First, the system deactivates unused segments and measures automatically: segments not used in exports, measures, other segments or Customer Insights - Journeys and not changed for more than 45 days, and measures not used in exports, other measures or segments and created more than 45 days ago [2][3]. Second, as you approach the service limits for active segments, refreshes get slower and can fail with out-of-memory errors [2]. Measures also create tables that add to environment storage [3]. A segment library needs an owner, just like a SharePoint site.

### Activation: where segments create value

A segment only creates value when it reaches a channel. Customer Insights - Data exports segments to other apps through export destinations [2], and segments appear in Customer Insights - Journeys through Dataverse [2]. The first video calls the marketing app "Dynamics 365 Marketing"; in current documentation the journey and campaign side is Customer Insights - Journeys [2]. The video's advice for activation still holds: test a segment with a small pilot campaign, check that the sync worked and verify field mapping before you automate anything on top of it.

## Layer 2: shared data in Fabric and OneLake

Customer Insights is built for customer data. Many AI questions cross into finance, supply chain and operations. For those, the shared layer is Microsoft Fabric with OneLake as its storage. There are two main ways to bring business system data in without building classic ETL pipelines.

### Link to Microsoft Fabric for Dataverse and Dynamics 365

For data in Dataverse, Microsoft offers Link to Microsoft Fabric. Microsoft says you can link data from all Dynamics 365 apps, including the finance and operations apps, with no need to export data, build ETL pipelines or use partner integration tools [4]. When you select Link to Microsoft Fabric, the system adds all nonsystem Dataverse tables that have Track changes enabled, and you can add more later [4].

Three facts belong in the business case, as of December 2026:

- The data stays in Dataverse and appears in OneLake through shortcuts, but the system keeps an optimized replica in Delta Parquet format in Dataverse storage, so enabling the feature increases Dataverse database storage consumption [4].
- The replica stays in the same region as the Dataverse environment [4].
- A Dataverse environment links to a single Fabric workspace [4].

### Mirroring for SAP, databases and other sources

Mirroring replicates data from other systems into OneLake. Microsoft describes three types: database mirroring replicates entire databases and tables, metadata mirroring syncs catalog information and uses shortcuts so data stays at the source, and open mirroring lets any developer write change data into a mirrored database through public APIs [5]. Sources on Microsoft's list include Azure SQL Database, SQL Server, Azure Cosmos DB, Azure Database for PostgreSQL, Oracle, SAP, Snowflake, Google BigQuery and Azure Databricks, with some, such as Azure Database for MySQL and SharePoint lists, marked as preview [5].

For SAP, mirroring works through SAP Datasphere. It supports all SAP sources that Datasphere offers, including SAP S/4HANA, SAP ECC, SAP BW/4HANA, SAP BW and Datasphere itself [6]. Datasphere replication flows extract an initial snapshot and changes into an Azure Data Lake Storage container, and the mirroring engine merges them continuously into OneLake [6].

The second video lists "prebuilt Fabric connectors" for SAP, Dynamics 365, Salesforce and SQL as if they all work the same way. They do not. Dynamics 365 comes in through Link to Fabric, SAP through mirroring via Datasphere, SQL databases through database mirroring. Salesforce is not on Microsoft's mirroring source list as of December 2026 [5], so plan a copy-based route through Fabric Data Factory or a partner and check the current connector list.

### What the shared layer costs

Mirroring changes the cost picture, but it is not free of cost:

- For database and open mirroring, the Fabric compute that replicates data is free and does not consume capacity, and you get one terabyte of free mirroring storage per capacity unit, for example 64 TB with an F64 capacity [5].
- You pay for OneLake storage above that limit or while the capacity is paused, and querying with SQL, Power BI or Spark is charged at regular rates [5].
- A running Fabric capacity is required; a paused or deleted capacity stops replication [5].
- For SAP, SAP Datasphere Premium Outbound Integration pricing applies on the SAP side [6].

## Layer 3: Fabric data agents for questions in plain language

Once the data sits in OneLake, the second video's promise becomes possible: one chat that answers questions across CRM, ERP and database data. The tool for this is the Fabric data agent.

Microsoft describes the Fabric data agent as a generally available feature for building conversational question-and-answer systems over data in OneLake [7]. It checks the question against security, responsible AI policies and user permissions, picks the most relevant source, and translates the question into a query: SQL for lakehouses and warehouses, DAX for Power BI semantic models, KQL for KQL databases [7]. It then runs the query and formats the result as a readable answer [7]. It uses the user's credentials to access the data source [7].

### Limits leaders must know (December 2026)

These limits come straight from Microsoft's concept page [7] and should shape which questions you promise users:

| Limit | What it means in practice |
|---|---|
| Read-only | the agent only generates read queries, never create, update or delete |
| Up to five data sources per agent | one agent cannot span your whole data estate; design several focused agents |
| Results capped at 25 rows and 25 columns | good for "top 10 customers at risk", not for full lists or exports |
| No unstructured data | PDFs, Word and text files are out; use Microsoft 365 Copilot for documents |
| No non-English languages yet | a German or French sales team asking in its own language is not supported |
| Model cannot be changed | you tune with instructions and up to 100 example queries per data source, not by swapping models |
| Same region needed | queries fail when data and agent workspaces sit on capacities in different regions |

The Purview security, risk and compliance controls for data agents are in preview [7].

### Three ways to use a data agent

**In Fabric itself.** Analysts and data teams test and tune the agent in Fabric before anyone else sees it.

**In Microsoft 365 Copilot.** After validation, the agent can be published to the Agent Store in Microsoft Copilot. Users chat with it directly or mention it with @ from Copilot chat, and can use the code interpreter to chart the results [8]. Requirements as of December 2026: a paid F2 or higher Fabric capacity, or Power BI Premium per capacity P1 or higher with Fabric enabled; cross-geo processing and storing for AI enabled in the tenant settings; and the same tenant and account for Fabric and Copilot [8]. Users see only data they have access to, with row-level and column-level security respected [8].

**In a Copilot Studio agent.** A custom agent can call the Fabric data agent as a connected agent [9]. This is in preview, and Microsoft states that a custom agent with a connected Fabric data agent is not currently supported in Microsoft 365 Copilot and is only validated for Microsoft Teams [9]. You can choose user authentication or agent author authentication [9]. For governance, user authentication is the safer default, because the agent then sees only what each user may see.

### The compliance point that belongs in your risk register

Both Microsoft pages carry the same warning: when a Fabric data agent is consumed in Microsoft Copilot or Copilot Studio, its responses may be sent outside Fabric's compliance boundary or geographic region and are handled under the terms of the consuming product [8][9]. Microsoft also notes that Copilot's own orchestrator reasons over the data agent's results, so "some level of change is inevitable" in the final answer [8]. For regulated data or strict data residency, this is a decision for your governor persona, not just a setting.

### What the second video promises and what is real

The second video shows a "first data chatbot in two steps": connect the sources, then enable Copilot and the data agents. In practice the steps are more: a paid capacity, tenant settings for cross-geo AI processing, data in a supported source, a published agent with a clear description, and permissions for every user on both the agent and the underlying data [8][9]. The video also presents real-time insights and forecasting as part of the chatbot. A data agent reads and summarizes what is in the data; it does not build forecast models. Forecasts need a model, built in Fabric or your planning tools, whose results the agent can then read.

## Layer 4: actions in ERP through the MCP server

Reading data is one decision. Letting AI change data is another. For Dynamics 365 finance and operations apps, Microsoft offers the Dynamics 365 ERP MCP server, which lets agents perform data operations and use the business logic of the apps without custom code, connectors or APIs [10]. Its tools cover create, read, update and delete operations on data entities, form operations that work like a user in the app, and custom actions that developers expose [10]. Clients named by Microsoft include Copilot Studio, Microsoft Foundry and non-Microsoft clients [10].

Key facts as of December 2026:

- The security role of the authenticated user decides what the agent sees, and calls to objects the role cannot access are rejected [10].
- The server is enabled by default from the supported versions, and Microsoft set October 1, 2026 as the retirement date of the earlier static MCP server [10].
- In Copilot Studio there is no extra charge for MCP server execution; orchestration is billed as an agent action. Other clients pay one Copilot Credit per 10 tool calls plus their own model costs, with an exemption for Finance Premium and Supply Chain Management Premium licenses [10].
- The server supports only en-us metadata [10].

For leaders, the rule is simple: grant write access only after a read-only version has proven its answers, and put human approval on any action with money or customer impact. Unit 14 on [runaway agents and human checkpoints](https://www.m365.fm/learn/course/ai-transformation-leader/human-in-the-loop-ai-agents/) goes into the controls.

## Where the Sales agent fits

Not every CRM question needs Fabric. The Sales agent in Microsoft 365 Copilot uses data from the CRM, Microsoft Graph, Microsoft 365 apps and relevant web sources, works with Dynamics 365 Sales and Salesforce Sales Cloud, and needs a CRM administrator to configure which CRM tables users can reach [11]. For a seller's daily questions about their own accounts, that is often enough. Fabric and data agents become necessary when the question crosses into ERP, supply chain or other systems the Sales agent does not read.

## Decision table: which layer answers which question?

| Business question | Layer | Microsoft tool |
|---|---|---|
| "Which customers show churn signals this month?" | customer profile | Customer Insights - Data, dynamic segment plus churn prediction [1][2] |
| "What changed on my top accounts this week?" | CRM in Copilot | Sales agent [11] |
| "Which key accounts with open opportunities have overdue invoices?" | shared data plus questions | Link to Fabric for CRM and ERP, Fabric data agent [4][7] |
| "Which SAP materials ran below safety stock last quarter, by plant?" | shared data plus questions | SAP mirroring, Fabric data agent [6][7] |
| "Create a credit hold for this customer" | actions | ERP MCP server with human approval [10] |
| "Summarize the contract terms for this customer" | documents | Microsoft 365 Copilot, not a data agent (no unstructured data [7]) |

## Worked example 1: cross-sell to customers who buy but do not engage (illustrative)

A software reseller wants more cross-sell revenue. Its CRM is Dynamics 365 Sales, its web analytics sit in a data lake, and invoices are in the ERP.

1. **Profile:** Customer Insights - Data ingests CRM contacts, ERP invoices and web events, and unification merges duplicates into one profile per customer [1].
2. **Measures:** "total spend in the last 12 months" and "product pages visited in the last 30 days" [3].
3. **Segment:** a dynamic segment of customers with spend above a threshold, two or more visits to a second product's pages, and no open opportunity for it, refreshed weekly [2].
4. **Pilot:** export the segment to a small test campaign first, check sync and field mapping, then compare conversion with a control group, as the first video recommends.
5. **Housekeeping:** an owner reviews the segment monthly so it is not auto-deactivated or left stale [2].

The leader's decision here is mostly about ownership: who owns unification rules, who owns the segment library, and who decides when a segment drives an automated action.

## Worked example 2: one question across CRM and ERP (illustrative)

A wholesale company's account managers keep asking finance the same question before calls: "Does this customer have overdue invoices, and how big are their open opportunities?"

1. **Shared data:** Link to Fabric brings Dynamics 365 Sales and finance tables into OneLake; the extra Dataverse storage is added to the budget [4].
2. **Data agent:** the data team builds one Fabric data agent on a lakehouse with the CRM and finance tables, adds instructions and example queries, and tests it in Fabric [7].
3. **Channel:** the agent is published to Microsoft 365 Copilot for the account management team only [8]. Row-level security restricts each manager to their accounts.
4. **Limits accepted:** answers are capped at 25 rows, questions must be in English, and the governor signs off on the compliance boundary note [7][8].
5. **Measure:** finance logs how many of these questions still reach them by mail, before and after.

Notice what is not in this example: write access. Credit holds stay a finance decision until the read-only version has earned trust.

## Common mistakes

- **Connecting AI before deciding the source of truth.** If CRM and ERP disagree on a customer's address, the AI will repeat both. Decide ownership per data object first. Unit 8 on [data quality and governance](https://www.m365.fm/learn/course/ai-transformation-leader/ai-data-governance/) covers this.
- **One giant data agent.** Five sources and 25 rows per answer push you toward focused agents per domain [7].
- **Ignoring language.** Data agents do not yet support non-English languages, and the ERP MCP server uses en-us metadata [7][10]. International teams need a plan.
- **Forgetting storage and capacity.** Link to Fabric increases Dataverse storage, mirroring needs a running capacity, and queries consume capacity [4][5].
- **Treating segments as set and forget.** Unused segments are deactivated, and too many active ones slow refreshes [2].
- **Skipping the compliance boundary.** Data agent answers used in Copilot may leave Fabric's boundary [8][9].
- **Giving write access too early.** Start read-only and add human approval for actions [10].

## Limits and licensing as of December 2026

- **Fabric data agent:** generally available; paid F2 or higher capacity, or P1 or higher with Fabric enabled; functional limits as in the table above; Purview controls in preview [7][8].
- **Data agent in Microsoft 365 Copilot:** a Microsoft Copilot license or Office 365 commercial subscription plus user licenses for each user, as Microsoft lists them; cross-geo AI tenant settings needed [8].
- **Data agent in Copilot Studio:** preview; validated for Teams only; not supported in Microsoft 365 Copilot through a custom agent [9].
- **Mirroring:** free replication compute and one free terabyte of mirroring storage per capacity unit; queries charged normally; SAP Datasphere pricing applies for SAP [5][6].
- **Link to Fabric:** increases Dataverse database storage; one Fabric workspace per environment [4].
- **ERP MCP server:** no extra execution charge in Copilot Studio; 0.1 Copilot Credits per tool call in other clients unless Premium-licensed; en-us only [10].
- **Sales agent:** requires a Microsoft 365 Copilot license; Dynamics 365 Sales or Salesforce Sales Cloud [11].
- **Customer Insights - Data:** service limits on active segments and measures; the pages link to the limits but give no numbers [2][3].

## FAQ

### How do I connect CRM and ERP data for AI in Microsoft 365?

Bring the data into a shared layer first, usually Microsoft Fabric with OneLake. Dynamics 365 data comes in through Link to Microsoft Fabric, SAP and many databases through mirroring [4][5][6]. Then publish a Fabric data agent to Microsoft 365 Copilot so users can ask questions in plain language [8].

### What is a Fabric data agent?

A Fabric feature that turns plain-language questions into SQL, DAX or KQL queries against your Fabric data and returns a readable answer. It is read-only, uses the user's credentials, and supports up to five data sources [7].

### Can Microsoft 365 Copilot read my ERP data?

Not by itself. It needs a path to the data, for example a Fabric data agent published to the Agent Store, a prebuilt agent such as the Sales agent for CRM data, or an agent that uses the ERP MCP server [8][10][11].

### What is the difference between static and dynamic segments in Customer Insights?

Static segments refresh only when someone refreshes them manually. Dynamic segments refresh automatically on their schedule [2].

### Does Fabric mirroring cost extra?

Replication compute is free and you get one terabyte of mirroring storage per capacity unit. You pay for storage above that, for queries, and you need a running capacity [5]. SAP mirroring also incurs SAP Datasphere costs [6].

### Is it safe to let AI agents write to the ERP?

It can be controlled. The ERP MCP server respects the user's security role and rejects calls outside it [10]. Start read-only, add human approval for actions with money or customer impact, and widen access only after the answers have proven reliable.

## Conclusion and next steps

CRM and ERP data become useful for AI when they stop living in separate versions of the truth. In the Microsoft stack, Customer Insights - Data gives you one customer profile with measures and segments [1][2][3], Fabric and OneLake give you a shared store for CRM, ERP and database data [4][5][6], Fabric data agents let people ask questions across it within clear limits [7][8][9], and the ERP MCP server lets agents act within the user's permissions [10]. Each layer adds cost and governance work, and none of them repairs bad source data.

Next steps:

1. List your top five cross-system questions from the persona work in unit 5 and map each to a layer with the decision table.
2. Name a source of truth and an owner for customer, product and invoice data.
3. Pilot one read-only Fabric data agent for one team, with the compliance boundary signed off.
4. Continue with unit 7, [information architecture for AI](https://www.m365.fm/learn/course/ai-transformation-leader/ai-knowledge-management-strategy/), which does the same groundwork for documents in Microsoft 365.

All units are on the **[AI Transformation Leader course page](https://www.m365.fm/learn/course/ai-transformation-leader/)**. For background on the products, see the m365.fm entries on [Fabric data agents](https://www.m365.fm/entity/fabric-data-agents/), [Fabric Mirroring](https://www.m365.fm/entity/fabric-mirroring/), [OneLake](https://www.m365.fm/entity/onelake/) and [Dynamics 365 Customer Insights - Data](https://www.m365.fm/entity/dynamics-365-customer-insights-data/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Get started with Dynamics 365 Customer Insights - Data (last updated May 29, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/customer-insights/get-started (S)
2. Manage segments, Dynamics 365 Customer Insights (last updated March 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/customer-insights/segments (S)
3. Measures, Dynamics 365 Customer Insights - Data (last updated June 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/customer-insights/data/measures (S)
4. Link your Dataverse environment to Microsoft Fabric (last updated July 20, 2026). Microsoft Learn (Power Apps). https://learn.microsoft.com/power-apps/maker/data-platform/azure-synapse-link-view-in-fabric (S)
5. What is Mirroring in Fabric? (last updated August 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/mirroring/overview (S)
6. Mirroring for SAP in Microsoft Fabric (last updated June 27, 2026). Microsoft Learn. https://learn.microsoft.com/fabric/mirroring/sap (S)
7. Fabric data agent concepts (last updated May 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent (S)
8. Use a Fabric data agent in Microsoft Copilot (last updated October 26, 2026). Microsoft Learn. https://learn.microsoft.com/fabric/data-science/data-agent-microsoft-365-copilot (S)
9. Consume a Fabric data agent in Microsoft Copilot Studio (preview) (last updated May 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/data-agent-microsoft-copilot-studio (S)
10. Dynamics 365 ERP MCP server (last updated August 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-mcp (S)
11. Sales agent in Microsoft 365 Copilot FAQ (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-sales-copilot/sales-m365-copilot-faq (S)

# Editorial notes

- Facts to recheck before publishing: data agent limits (25 rows and columns, English only, five sources) [7]; Copilot Studio connected agent preview and Teams-only validation [9], which conflicts with a channel step on the same page; ERP MCP server costs [10].
- The Link to Fabric page is inconsistent ("data stays in Dataverse" via shortcuts vs. a replica in Dataverse storage); the article states both.
- Salesforce route into Fabric (Data Factory connector or partner) was not verified on a Microsoft page; the article only says Salesforce is not on the mirroring list and tells readers to check the connector list.
- Customer Insights - Data and Fabric capacity prices not stated; no current price page opened.
- Video flags: video 1 cites unnamed Forrester and McKinsey studies (up to 30% conversion lift), flagged as unverified, and names "Dynamics 365 Marketing" (now Customer Insights - Journeys); video 2 presents setup as two steps and implies forecasting from the chatbot, both corrected in the text. Both videos open with a conference ad.

## Review log

### Round 1: draft 2026-12-04

- Written without a pre-written source article, from Microsoft Learn research, the English video summaries and the German transcripts of both videos.
- Opened today: [1] to [11].
- Internal links: course page (3x), unit 5 (previous), unit 7 (next, 2x), units 8 and 14; entities fabric-data-agents, fabric-mirroring, onelake, dynamics-365-customer-insights-data, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4502.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-opened and checked: [2] and [3] (static/dynamic refresh, 45-day auto-deactivation, out-of-memory, Journeys via Dataverse, measures storage), [5] (three mirroring types, source list: Salesforce not listed, MySQL and SharePoint list preview; 1 TB per CU, paid storage when paused), [7] (GA, read-only, five sources, 25 rows/columns, English only, 100 example queries, same region, Purview controls preview), [8] (F2 or P1, cross-geo settings, license wording, compliance boundary, "some level of change is inevitable"), [9] (preview; not supported in Microsoft 365 Copilot via custom agent; validated only for Teams; user or author authentication), [10] (tool types, security role, static server retirement October 1, 2026, 0.1 Copilot Credits per tool call, Premium exemption, en-us only).
- No corrections needed. Writer issue "Copilot Studio data agent channels": [9] offers a "Teams and Microsoft 365 Copilot" channel step but states support only in Teams; the article's wording matches.
- Note: [7] now also lists Microsoft Graph queries as a supported query type; not added (word budget, not needed for the argument).
- Open: Salesforce route into Fabric not cited to a Microsoft page (WebFetch budget ran out before the Fabric Salesforce objects connector page could be opened); text stays hedged. Fabric data agent capacity (F2/P1) is consistent with [8]; unit 1 should use the same wording.
- Word count (`wc -w`, H1 to end of conclusion): 4502.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer before the first H2 answers "CRM and ERP data for AI" with the four layers; keyword in H1, intro, H2. Meta title 49, description 150 characters. Prev (unit 5) and next (unit 7) links correct; course page 2x in the article.
- Cut repetition: the Fabric data agent limits appeared in takeaways, table, mistakes, limits list and FAQ; the limits bullet now points to the table.
- Open (expert): Microsoft 365 Copilot connectors as a further path for ERP records into Copilot are not mentioned; could not be sourced (WebFetch budget exhausted). Salesforce route stays hedged.
- Word count (`wc -w`, H1 to end of conclusion): 4494.
