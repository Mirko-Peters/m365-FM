# SEO metadata

| Field | Value |
|---|---|
| Meta title | Fabric Data Agents: Setup, Sharing and Copilot Studio (53 characters) |
| Meta description | Build a Microsoft Fabric data agent: sources, instructions, example queries, sharing, permissions and use in Microsoft 365 Copilot, Copilot Studio and MCP. (155 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-data-agents/` |
| Main keyword | Fabric data agent |
| Search intent | Practical how-to: "How do I build a Fabric data agent that answers questions about our data correctly, and how do people use it in Teams, Microsoft 365 Copilot or Copilot Studio?" Audience: Fabric analytics engineers, Power BI developers, data platform owners and Copilot Studio makers |
| Secondary keywords | Microsoft Fabric data agent, create Fabric data agent, data agent instructions, data agent example queries, Fabric data agent Copilot Studio, Fabric data agent Microsoft 365 Copilot, Fabric data agent MCP server, Fabric data agent permissions, Fabric data agent limitations, Fabric data agent vs Copilot |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,173 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Fabric data agent tutorial Copilot Studio" and related terms. Page one is dominated by Microsoft Learn (data agent concepts, create, end-to-end tutorial, Copilot Studio integration, a Copilot Studio side article, two training modules), plus a Microsoft Copilot Studio lab on GitHub, Tech Community threads about the new Copilot Studio agent experience and a training vendor blog.

| Page | Strengths | Gaps |
|---|---|---|
| Learn data agent concept and create pages | official flow, limits, supported sources | spread over more than 15 pages, no decision help on where to put which instruction |
| Learn Copilot Studio integration page | step-by-step with screenshots | does not compare it with Microsoft 365 Copilot, MCP or Foundry |
| Copilot Studio lab (GitHub) | hands-on exercise | lab scope, no governance or permission planning |
| Tech Community threads | real problems from the new Copilot Studio experience | fragmented, no context |
| Vendor blogs | quick intro | often outdated (Foundry tool, F64 requirement, 25-row limit treated as fixed) |

**Gaps this article fills:** One page that takes a data agent from first setup to production: prerequisites and tenant settings, source choice, which instruction goes where (agent, data source, Prep for AI), example queries, runtime choice, evaluation, publishing, permissions, and a comparison of the five consumption paths as of December 2026, including the retiring Foundry integration.

---

# Fabric Data Agents: Build, Share and Use Them in Microsoft 365 Copilot and Copilot Studio

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** A Fabric data agent is a Fabric item that answers plain-language questions about data in OneLake. It translates questions into read-only SQL, DAX or KQL against up to five sources (lakehouses, warehouses, semantic models, KQL databases, ontologies, Microsoft Graph) and runs them with the asking user's permissions [1][2]. You build it in a workspace on a paid F2 or higher capacity, add instructions and example queries, publish it, and share it [2][5]. Users can then ask it in Fabric, in Microsoft 365 Copilot, through Copilot Studio agents or from any MCP client [6][7][8].

> **Key takeaways**
> - Data agents are generally available. Copilot Studio integration, evaluation SDK and several configuration features are still in preview, as of December 2026 [1][6][11].
> - Every query runs under the user's identity. RLS, CLS and Purview policies apply. Sharing an agent does not grant data access [1][5].
> - Three places for context: agent instructions (routing, tone), data source instructions and example queries (SQL and KQL sources), and Prep for AI on the semantic model (DAX) [3][12].
> - The DAX tool ignores agent-level instructions. Semantic model rules belong in Prep for AI [12].
> - Answers are capped at 25 rows and 25 columns on the standard runtime; the preview runtime returns up to 1,000 rows [1][10].
> - The Foundry "Microsoft Fabric" tool stopped being supported on November 6, 2026. Foundry agents must use the Fabric IQ tool [9].

> **About this unit:** This is unit 20 of 20, the final unit of **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed how to [prepare a semantic model for Copilot](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model-for-copilot/). This unit turns prepared data into an agent people can talk to. After it, take the final test on the course page.

## What a Fabric data agent is, and what it is not

Microsoft describes the data agent as a generally available feature "that enables you to build your own conversational Q&A systems by using generative AI" [1]. It is a separate Fabric item. You create it with **+ New item** in a workspace, give it data sources and context, and publish it [2].

The first video in this unit, "Microsoft Fabric Data Agents: Turn Your Warehouse Into Living Data", calls an unused warehouse a "CSV graveyard" and positions data agents as the layer that makes it useful. The image fits, with one technical correction: data agents do not read files. They read tables. CSV or JSON files in a lakehouse must be loaded into tables first [1].

### Data agent vs Copilot in Fabric

| Aspect | Copilot in Fabric and Power BI | Fabric data agent |
|---|---|---|
| Configuration | Preconfigured | Your own instructions, sources and examples [1] |
| Scope | Helps inside a workload (notebook code, warehouse queries, reports) | Standalone item that queries data across OneLake and semantic models [1] |
| Where it runs | Inside the Fabric or Power BI experience | Fabric, Microsoft 365 Copilot, Copilot Studio, MCP clients [6][7][8] |
| Typical user | Developer or report author | Business user asking questions |

Copilot experiences per workload were covered in [unit 18](https://www.m365.fm/learn/course/fabric-analytics-professional/copilot-in-microsoft-fabric/). This unit only covers data agents.

### What it cannot do

From Microsoft's limitations list, as of December 2026 [1][2]:

- Only read queries. No inserts, updates, deletes, notebook runs or Eventhouse anomaly jobs.
- No direct reading of unstructured files (PDF, DOCX, TXT). The only route is an Azure AI Search index added as a preview source [1][14].
- English only for questions, instructions and example queries.
- You cannot change the underlying LLM.
- Sources must be in the same capacity region as the agent's workspace capacity.
- No root-cause analysis. "Why is factory productivity lower in Q2?" is out of scope; "What were total sales in California in 2023?" is in scope [2].

## How a question becomes an answer

The flow, as Microsoft documents it [1][2]:

1. **Parse and validate.** The agent, built on Azure OpenAI Assistant APIs, checks the question against security protocols, responsible AI policies and the user's permissions.
2. **Read schemas with user credentials.** It only sees structures the user may see.
3. **Pick the source.** It weighs the question against all sources, their descriptions and your agent instructions.
4. **Generate the query.** NL2SQL for lakehouses and warehouses, NL2DAX for semantic models, NL2KQL for KQL databases, Microsoft Graph queries for Graph [1].
5. **Validate and run.** The query is checked, then executed against the source.
6. **Answer.** The result is formatted as text and tables. Users can expand the steps and see the generated query [2].

Step 6 is your most important testing tool. Always read the generated SQL, DAX or KQL, not only the answer.

## Prerequisites and tenant settings (as of December 2026)

Requirements [2][4]:

- A paid **F2 or higher** Fabric capacity, or Power BI Premium per capacity **P1 or higher** with Fabric enabled. Older blog posts that say F64 are out of date.
- At least one source with data: warehouse, lakehouse, semantic model, KQL database, mirrored database or ontology. You need read access.
- Tenant settings in **OneLake catalog** > **Govern** > **Configurations** > **Tenant settings** [4]:
  - **Users can use Copilot and other features powered by Azure OpenAI** (tenant or capacity level).
  - **Capacities can be designated as Fabric Copilot capacities**.
  - **Data sent to Azure OpenAI can be processed outside your capacity's geographic region...** and **...can be stored outside...**: required when your capacity is outside the EU data boundary and the US.
- Tenant settings can take up to one hour to take effect [4].

No Azure OpenAI key or token is needed for the in-product chat. Fabric uses a Microsoft-managed Azure OpenAI Assistant [2]. Conversation history is stored for up to 28 days unless the user clears the chat [4].

Capacity cost, as of December 2026: data agent tokens are billed as the **AI Query** operation at 100 CU seconds per 1,000 input tokens, 10 for cached input and 400 for output, as a background job [13]. Instructions, example queries and chat history count as input tokens. The generated SQL, DAX or KQL is billed separately to the engine that runs it [13]. A Fabric Copilot capacity can collect data agent usage from capacities smaller than F64 [17]. Watch your capacity after rollout. Sizing is covered in [unit 6 on Fabric pricing and capacity](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/).

## Build your first data agent: step by step

1. **Create it.** In the workspace, select **+ New item**, search for **Fabric data agent**, enter a name [2].
2. **Add a source.** The OneLake catalog opens. Select a source and **Add**. Add further sources later with **+ Data source** in the Explorer [2].
3. **Select tables.** In the Explorer, tick only the tables (and for semantic models, the fields) the agent needs [2][3].
4. **Write agent instructions.** Select **Data agent instructions**. Up to 15,000 characters [2].
5. **Configure each source.** Add a data source description, data source instructions and example queries where supported [3].
6. **Test.** Ask your top questions, expand the steps, read the query.
7. **Publish.** Add a clear description of what the agent does. Publishing creates a read-only version [5].
8. **Share.** Share the agent and make sure users have access to the underlying data [5].

Microsoft's naming tip applies from step 3: `SalesData` beats `TableA`, `IsCustomerActive` beats `C1` [2].

## Choose and scope data sources

An agent supports up to five sources in any combination [1]. Each source type gets a different query tool and different configuration options.

| Source | Query language | Example queries | Notes |
|---|---|---|---|
| Lakehouse, warehouse, SQL database, mirrored database | SQL | Yes | Tables only, not files [1][10] |
| Power BI semantic model | DAX | No, use verified answers in Prep for AI [14] | Read permission on the model is enough to query [5] |
| KQL database (Eventhouse) | KQL | Yes | Live and historical events; can use KQL user-defined functions [1] |
| Ontology (preview) | Source-native SQL, KQL or DAX | Yes, on mounted underlying sources | Context source, not a query endpoint [15] |
| Graph model (preview) | GQL | Yes | Runs on the Fabric graph item and uses graph consumption [14] |
| Microsoft Graph | Microsoft Graph queries | Not documented | Organizational data; outbound access protection can block it [1] |
| Azure AI Search index (preview) | Search over documents | No | The only route to unstructured content such as PDFs [14] |

Rules for scoping:

- **Fewer, focused sources.** One agent per business domain works better than one agent for everything. "A focused schema reduces ambiguity" and improves routing [3].
- **Pick semantic models for metrics.** If finance numbers are defined as DAX measures, route financial questions to the model, not to raw lakehouse tables. Microsoft's own instruction example does exactly that [1].
- **Lakehouse for exploration.** Raw or detailed data questions can go to the lakehouse [1].
- **KQL for streams.** Telemetry and event data from Eventhouse stays in place; no data movement [1]. If you built alerts in [unit 17 on Activator and real-time](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-activator-real-time/), the same Eventhouse can feed an agent.
- **Ontology for cross-domain questions.** The third video, "Microsoft Fabric Digital Twin How To Clean Up Messy Data, Build an Ontology", shows why business entities help. In the data agent, the ontology provides meaning (entities, relationships, synonyms, bindings), and the bound source runs the query [15]. Microsoft recommends the preview runtime for ontology context [15].

## Which instruction goes where

This is where most data agents fail. There are five context levers, and each has a job [3].

| Lever | Scope | Use it for |
|---|---|---|
| Data agent instructions | Whole agent | Objective, source priority, glossary of common terms, response format, tone [3] |
| Data source description | One source | What the source contains and which questions it answers; used for routing [3] |
| Data source instructions | One SQL or KQL source | Key tables, joins, required filters, "when asked about X use table Y" [3] |
| Example queries | One SQL or KQL source | Question and query pairs for complex logic; the top three relevant ones are passed to the query tool [3] |
| Prep for AI on the semantic model | DAX sources | AI data schema, verified answers, AI instructions [12] |

Microsoft's recommended agent instruction template has five headings: Objective, Data sources, Key terminology, Response guidelines and Handling common topics [3]. A short version:

```
## Objective
Answer questions about retail sales and stock for store managers.

## Data sources
- Financial KPIs (net sales, margin): use 'SalesModel'.
- Stock levels and movements: use 'InventoryLakehouse'.

## Key terminology
- "GMV" means Gross Merchandise Value.
- "Store" means a physical store, never the web shop.

## Response guidelines
- Start with a one-sentence answer, then a table.
- State the date range used.
```

The critical exception: the DAX generation tool "relies solely on the semantic model's metadata and Prep for AI configurations" and ignores data agent instructions for DAX generation [12]. Microsoft's advice is to keep semantic model rules out of agent instructions and put them into Prep for AI [12]. How to do that is covered in [unit 19](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model-for-copilot/).

Further limits: up to 100 example queries per data source [1]. Example queries should show the pattern, not just any query: one representative question with a valid query that demonstrates the expected logic [16]. Two preview features, schema object descriptions and topics (up to one million characters of topic-based instructions for SQL sources), only work on the preview runtime [3][10].

## Standard runtime or preview runtime

Every data agent runs on a runtime that holds the orchestration and the query tools [10].

| | Standard runtime | Preview runtime |
|---|---|---|
| Status | Generally available, default for new agents | Latest improvements before GA |
| Change frequency | Infrequent | Frequent, behavior can change |
| Use for | Production agents | Testing, feedback, features that need it |
| Extras as of December 2026 | none | Advanced NL2SQL (asks clarifying questions, better example following), advanced DAX generation, ontology as context, schema object descriptions, topics, up to 1,000 result rows instead of 25 [10] |

LLM model upgrades apply to both runtimes the same way. The runtime does not choose the model [10]. A practical pattern: keep the production agent on standard, and run a copy on preview with the same evaluation set to see whether the new tools help.

## Test and evaluate

Manual testing in the chat is a start. For anything going to many users, build a ground truth set. Microsoft's evaluation SDK (preview) runs in a Fabric notebook [11]:

1. Install it with `%pip install -U fabric-data-agent-sdk` [11].
2. Create a table of questions and expected answers in a pandas DataFrame, or load a CSV with the columns `question` and `expected_answer` [11].
3. Run the evaluation against the agent and review accuracy and failed questions [11].

Practical tips from our own use:

- Take questions from real users, not from the developer. Include vague ones ("How did we do last month?").
- Include questions the agent should refuse or clarify.
- Re-run the set after every change to instructions, examples or runtime.
- Compare the draft and the published version on the same questions. Fabric lets you switch between them [5].

Remember the 25-row cap on standard: "show all orders this year" returns at most 25 rows, and follow-up questions build on that truncated context [1]. Data agents are for insights, not exports.

## Publish, share and permissions

Publishing creates a read-only published version. You keep editing a draft without affecting users [5]. The publish description matters more than it looks: Microsoft 365 Copilot uses it as `description_for_model` to decide how to treat the agent's output [7], and MCP clients see it as the tool description [8].

Sharing permission levels [5]:

| Permission | What the user can do |
|---|---|
| None selected (default) | Query the published version only |
| View details | Query, view configuration of draft and published versions |
| Edit and view details | Full edit of draft and published versions |

If you share before publishing, default users cannot query at all [5].

Minimum data permissions to query through an agent [5]:

| Source | Minimum permission |
|---|---|
| Semantic model | Read (no workspace role, no Build) |
| Lakehouse | Read on the item, plus table access if enforced |
| Warehouse | Read with SELECT on relevant tables |
| KQL database | Reader role |
| Ontology | Read on the ontology and on the bound sources |

Build or Write on a semantic model is only needed to change the model or use Prep for AI [5]. Without the minimum permission, queries fail or return empty results [5]. Plan permissions with groups, as discussed in [unit 14 on row-level security](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-row-level-security/).

## Where people use the agent

| Path | Status (December 2026) | Requirements | Notes |
|---|---|---|---|
| Fabric data agent chat | GA [1] | Fabric access | Shows steps and generated query |
| Microsoft 365 Copilot (Agent Store) | Documented without a preview label [7] | Copilot license or Office 365 commercial subscription; same tenant; Copilot extensibility enabled [7] | Chat directly or with `@` mention; code interpreter can chart results [7] |
| Copilot Studio (connected agent) | Preview [6] | Microsoft 365 Copilot license and user license for makers; same tenant [6] | Validated for Teams only; not supported in Microsoft 365 Copilot as a channel [6] |
| MCP server | Documented [8] | Published agent; client must obtain a Fabric token [8] | One MCP tool per agent; no dynamic client registration [8] |
| Microsoft Foundry "Microsoft Fabric" tool | Retired | none | Not supported from November 6, 2026; migrate to the Fabric IQ (OneLake Catalog) tool [9] |

Every path outside Fabric carries the same warning: responses "may be sent outside of Fabric's compliance boundary or geographic region" and are handled under the terms of that service [4][6][7][8]. Have this signed off by your compliance team before you open a path.

The first video describes deploying the agent "via Azure AI Foundry". That route is out of date since November 6, 2026 [9].

### Microsoft 365 Copilot

During publishing, you can make the agent available in the Agent Store in Microsoft 365 Copilot [7]. Users find it in the store or type `@` in Copilot chat [7]. RLS and CLS are fully respected [7]. Microsoft 365 Copilot has its own orchestrator that rephrases answers. If you want output as-is, say so in the publish description, but some change is "inevitable" [7]. For background on [Microsoft 365 Copilot](https://www.m365.fm/entity/copilot/) licensing, see the entity page.

### Copilot Studio

The second video, "Copilot Studio for Microsoft Fabric: Ask Data in Plain Language", walks through this path. The current steps [6]:

1. In [Copilot Studio](https://www.m365.fm/entity/copilot-studio/), select the environment, then **Create** > **+ New agent**, or open an existing agent.
2. Under **Agents**, select **+ Add**, then **Microsoft Fabric**.
3. Create or reuse the connection (the Microsoft Fabric data agent connector only works inside this integration, not in Power Automate or Power Apps).
4. Pick the published data agent, adjust its description, select **Add agent**.
5. Choose **User authentication** or **Agent author authentication**. With user authentication, every user needs access to the agent and its sources.
6. Turn on generative orchestration in **Settings** > **Orchestration**.
7. Test, publish and add the **Teams and Microsoft 365 Copilot** channel.

The video's points on user credentials and Teams match the docs. Two things to add: the connected setup is preview, and it is validated only for Teams, not for Microsoft 365 Copilot [6]. The "tracer view" named in the video did not appear in the Microsoft pages we checked. Use the Copilot Studio test pane and the steps view in Fabric instead. Agent author authentication means all users query with the author's rights, so RLS no longer separates them. Use it only for data everyone may see.

### MCP server

After publishing, open **Settings** > **Model Context Protocol** to copy the server URL or download `mcp.json` for Visual Studio Code [8]. The URL format is `https://api.fabric.microsoft.com/v1/mcp/workspaces/{WorkspaceId}/dataagents/{DataAgentId}/agent` [8]. See the [MCP](https://www.m365.fm/entity/mcp/) entity page for the protocol basics.

## Security and governance

Microsoft documents four layers of intent, from highest to lowest: organizational (tenant policies), role-based (workspace governance and permissions), developer (your instructions) and user (prompts). Higher layers always win, so an instruction cannot bypass read-only behavior or reach out-of-scope sources [1].

Controls that apply [1][2]:

- Least privilege through the user's credentials.
- [Microsoft Purview](https://www.m365.fm/entity/purview/) DLP and access restriction policies can block queries or produce incomplete answers.
- Purview Audit, eDiscovery and retention can cover agent interactions; DSPM and insider risk features for agents are in preview.
- Workspace outbound access protection controls which external endpoints, including Microsoft Graph, the agent may reach.
- Cross-tenant data from OneLake external data sharing can be queried through the shortcut, under your identity.

For lifecycle, data agents support Git integration and deployment pipelines, so instructions and example queries can move from development to production like other items [1]. The same pattern was covered in [unit 16 on Git integration](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-git-integration-pbip/) and governance in [unit 15](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-governance-domains-lineage/).

## Worked example: a store operations agent

**Goal.** Store managers ask about sales and stock in Teams without opening reports.

**Sources.** `SalesModel` (semantic model with Net Sales, Margin, prepared with Prep for AI) and `InventoryLakehouse` (stock tables). Two sources, one domain.

**Configuration.**
- Agent instructions with the five-heading template: financial questions to `SalesModel`, stock to `InventoryLakehouse`, answers as one sentence plus a table.
- Lakehouse data source instructions: "`StockSnapshot` has one row per store, product and day. For current stock, filter on the latest `SnapshotDate`."
- Five example queries for the lakehouse, such as "Which products are below reorder level in store 112?" with the correct SQL.
- No DAX rules in agent instructions. Sales definitions live in Prep for AI on the model.

**Testing.** 40 questions collected from three store managers, run through the evaluation SDK on the standard and the preview runtime. Failures were mostly stock questions that ignored the snapshot date; one extra example query fixed most of them.

**Rollout.** Published with a precise description, shared with the store manager group (default permission), Read on the model and lakehouse granted through the same group, RLS by store on the model. Published to the Agent Store in Microsoft 365 Copilot after compliance approved the boundary warning.

This example is illustrative and shows the order of work, not a guaranteed result.

## Common mistakes

| Mistake | Effect | Fix |
|---|---|---|
| One agent with five unrelated sources | Wrong routing | One agent per domain, focused schemas [3] |
| DAX rules in agent instructions | Ignored [12] | Move them to Prep for AI |
| Sharing without data access | Empty answers or errors [5] | Grant minimum source permissions |
| Sharing before publishing | Default users cannot query [5] | Publish first |
| Vague publish description | Copilot or MCP clients call the agent wrongly [7][8] | Describe scope, sources and limits |
| Expecting full exports | 25-row cap on standard [1] | Link to a report for detail |
| Sources in another capacity region | Queries fail [1] | Keep agent and data in one region |
| Agent author authentication for sensitive data | Everyone sees the author's data | Use user authentication |
| Still using the Foundry Fabric tool | Not supported since November 6, 2026 [9] | Migrate to Fabric IQ tool |

## FAQ

### What is a Fabric data agent?

A Fabric item that answers plain-language questions about data in OneLake. It generates read-only SQL, DAX or KQL against up to five selected sources and runs them with the user's permissions [1].

### What capacity does a Fabric data agent need?

A paid F2 or higher Fabric capacity, or Power BI Premium P1 or higher with Fabric enabled, as of December 2026 [2]. The Copilot and Azure OpenAI tenant settings must be on [4].

### Can I add example queries for a semantic model in a data agent?

No. Example queries are not supported for semantic model sources. Use verified answers and AI instructions in Prep for AI on the model instead [1][14].

### Why does my data agent return only 25 rows?

The standard runtime caps answers at 25 rows and 25 columns. The preview runtime returns up to 1,000 rows [1][10]. Data agents are built for insights, not for exporting data.

### How do I use a Fabric data agent in Microsoft 365 Copilot?

Publish the agent and make it available in the Agent Store. Users open it there or mention it with `@` in Copilot chat. Agent and Copilot must be in the same tenant, and users need access to the underlying data [7].

### Does a Fabric data agent respect row-level security?

Yes. It uses the user's identity, and RLS and CLS apply, including in Microsoft 365 Copilot [5][7]. In Copilot Studio, choose user authentication to keep this behavior [6].

### Can a data agent change data or run notebooks?

No. It only generates read queries and does not trigger notebooks, anomaly detection or other write workflows [1].

### Is the Fabric data agent available in languages other than English?

Not as of December 2026. Microsoft recommends questions, instructions and example queries in English [1].

## Conclusion and next steps

A Fabric data agent is a thin layer over your data. It is only as good as the sources you pick, the context you give each one and the permissions underneath. Start with one domain and two sources, put routing in agent instructions, query logic in data source instructions and examples, and DAX rules in Prep for AI on the model. Test with real questions, read the generated queries, publish with a precise description and share with groups that already have data access. Open Microsoft 365 Copilot, Copilot Studio or MCP only after compliance has accepted the boundary note.

Next steps:

1. Build a draft agent on the semantic model you prepared in [unit 19](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model-for-copilot/).
2. Collect 30 to 50 real questions and run them through the evaluation SDK.
3. Check your tenant settings and capacity region before the pilot.
4. If you used the Foundry Fabric tool, migrate to the Fabric IQ tool now.
5. This is the last unit. Go back to the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/) and take the final test for your certificate.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, Power BI and Microsoft Fabric.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Fabric pages were read from their Microsoft Learn source files (MicrosoftDocs/fabric-docs on GitHub, ms.date shown). The Learn URLs are given.

1. Fabric data agent concepts (ms.date May 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent (S)
2. Create a Fabric data agent (ms.date May 20, 2026), including the shared prerequisites. Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/how-to-create-data-agent (S)
3. Configure your data agent (ms.date August 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/data-agent-configurations (S)
4. Configure Fabric data agent tenant settings (ms.date April 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/data-agent-tenant-settings (S)
5. Fabric data agent sharing and permission management (ms.date May 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/data-agent-sharing (S)
6. Consume a Fabric data agent in Microsoft Copilot Studio (preview) (ms.date November 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/data-agent-microsoft-copilot-studio (S)
7. Consume Fabric data agent in Microsoft Copilot (ms.date October 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/data-agent-microsoft-365-copilot (S)
8. Data agent as Model Context Protocol server (ms.date September 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/data-agent-mcp-server (S)
9. Consume Fabric data agent from Microsoft Foundry Services (preview), retirement notice (ms.date October 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/data-agent-foundry (S)
10. Fabric data agent runtime (ms.date October 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/data-agent-runtime (S)
11. Evaluate your data agent (preview) (ms.date September 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/evaluate-data-agent (S)
12. Semantic model best practices for data agent. Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/semantic-model-best-practices (S)
13. Data agent in Fabric consumption (ms.date March 20, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/data-agent-consumption (S)
14. Add and configure data sources in a Fabric data agent (ms.date August 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/data-agent-add-datasources (S)
15. Use Ontology as context in Fabric data agent (preview) (ms.date October 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/data-agent-ontology-sources (S)
16. Best practices for improving data agent query generation (ms.date August 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/data-agent-configuration-best-practices (S)
17. Fabric Copilot capacity (ms.date October 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/fabric-copilot-capacity (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Learn "Fabric data agent end-to-end tutorial", Copilot Studio docs "Add a Fabric data agent", Microsoft Learn training modules on data agents, Microsoft Copilot Studio lab "Connecting Fabric Data Agents with Microsoft Copilot Studio", Tech Community threads on the new Copilot Studio agent experience, a training vendor blog.

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 20 "Fabric data agents" (last unit). Videos: 2HBIVVU0rjo "Microsoft Fabric Data Agents: Turn Your Warehouse Into Living Data" (22:40; English summary and German transcript available, summary used), y_earoEiJH4 "Copilot Studio for Microsoft Fabric: Ask Data in Plain Language" (20:50; summary used), qAYHZX11688 "Microsoft Fabric Digital Twin How To Clean Up Messy Data, Build an Ontology" (19:15; no summary or transcript, referenced by title only).
- Flagged video statements: deployment "via Azure AI Foundry" (Foundry Fabric tool unsupported since November 6, 2026 [9]); "tracer view" not found in the Microsoft pages opened; Copilot Studio path is preview and validated for Teams only [6]; "CSV graveyard" image corrected: agents read tables, not files [1].
- Microsoft 365 Copilot page [7] has no preview label; Copilot Studio page [6] does. Stated as documented.
- Capacity cost: Round A found the data agent consumption page [13] (operation "AI Query", same token rates as Copilot); it replaces the Copilot consumption page as source 13.
- Boundaries: Prep for AI details are in unit 19; Copilot per workload in unit 18. Not repeated.
- Our recommendation, not from a source: one agent per domain, standard plus preview comparison pattern, testing tips, warning about agent author authentication, worked example (illustrative), common mistakes table.
- Volatile: preview status of Copilot Studio, runtime features, row caps, source list, Foundry migration, tenant setting names.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English video summaries and 16 sources opened today (all Microsoft Learn, read from the fabric-docs source files because learn.microsoft.com blocks curl). No pre-written source article existed for this course.
- Internal links: course page (3x), units 19 (previous; unit 20 is the last unit, so the course page and final test replace the "next" link), 6, 14, 15, 16, 17, 18 (slugs from `artikel-slugs.txt`, written in parallel); entities copilot, copilot-studio, mcp, purview, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,110.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Re-read [1] to [11] and [14] to [16] (fabric-docs source files). Confirmed: GA status in [1], F2 or P1 with Fabric enabled, tenant settings and one-hour delay, 28-day history, five sources, 15,000-character agent instructions, 100 example queries per source, 25 rows and 25 columns (1,000 rows on the preview runtime), English only, same-region rule, Read on the model is enough, Copilot Studio integration in preview with Microsoft 365 Copilot license, Teams-only validation and connector restriction, Microsoft 365 Copilot path without preview label, Foundry tool unsupported from November 6, 2026.
- Pricing: replaced source 13 (Copilot consumption) with the data agent consumption page; text now names the AI Query operation, separate billing of generated queries and the Fabric Copilot capacity option below F64 [17].
- "Tracer view": still not found in [6] or the other pages opened; kept as flagged. Note: the Copilot release status page still marks the Data Science row (including data agents) as preview, while [1] says GA; unit 18 states both.
- Parser check passed (the `## Objective` lines sit inside a code block). Word count (H1 to end of conclusion): 4,152.

### Round B: critic/SEO/expert 2026-12-08

- Expert: the source table omitted Microsoft Graph, which the short answer and [1] list as a source; row added (configuration options not documented in [14]).
- Overlap with unit 19 limited to the DAX-instruction rule and the example-query FAQ, both with a link to unit 19; kept because they answer data agent searches.
- SEO: meta title 53, description 155 characters, keyword in H1, intro and H2s, 8 FAQs. Prev link (unit 19) correct; last unit, so the course page and final test replace the next link. Course page linked twice.
- Parser check passed. Word count (H1 to end of conclusion): 4,173.
