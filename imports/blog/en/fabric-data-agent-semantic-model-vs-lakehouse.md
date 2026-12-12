---
title: "Fabric Data Agent: Semantic Model vs Lakehouse as Data Source"
summary: "Fabric data agent semantic model vs lakehouse: pick the semantic model for governed DAX measures, a lakehouse or warehouse for detail data tuned with SQL rules."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [fabric-data-agents, semantic-model, fabric-lakehouse, fabric-warehouse, power-bi-verified-answers, semantic-layer]
video: YPOug_TJlSs
video_title: "Fabric semantic model Copilot   fix the data model that makes your AI lie"
video_date: 2026-10-21
keypoints:
  - "A Fabric data agent writes DAX for Power BI semantic models and T-SQL for lakehouses and warehouses, and it only runs read queries."
  - "For semantic models, the DAX generation tool ignores data agent instructions and uses the model metadata and its Prep data for AI configuration."
  - "Data source instructions and data source descriptions aren't supported for semantic model sources, and neither are sample question and query pairs."
  - "Lakehouse and warehouse sources support schema selection, data source instructions, descriptions and example queries."
  - "One data agent can combine up to five data sources, and answers are capped at 25 rows and 25 columns."
  - "The agent queries every source with the requesting user's identity. For semantic models, Read permission is enough, and RLS and CLS still apply."
  - "My rule of thumb: if a metric already has an approved DAX measure, point the agent at the semantic model, not at the tables under it."
faq:
  - q: "Can one Fabric data agent use a semantic model and a lakehouse at the same time?"
    a: "Yes. Microsoft Learn says a data agent supports up to five data sources in any combination. The agent picks a source per question, so describe in the agent instructions which source owns which kind of question and which one has priority when both could answer."
  - q: "Do users need Build permission on the semantic model?"
    a: "No. Microsoft Learn states that Read permission on the semantic model is enough to add it to a data agent and to ask questions through the agent. Build permission and workspace roles aren't required for these agent interactions, and row-level and column-level security still apply. Build or Write is still needed to change the model or to use Prep data for AI."
  - q: "Why are my example queries missing for the semantic model source?"
    a: "Because they aren't supported there. Microsoft Learn says Power BI semantic models don't support adding sample question and query pairs at this time. Use verified answers in Prep data for AI instead, which Microsoft limits to 250 per model and 15 trigger prompts each."
  - q: "Can the data agent read CSV or JSON files in my lakehouse?"
    a: "Not directly. Microsoft Learn says the agent answers from the lakehouse tables you select and doesn't read standalone files such as CSV or JSON unless they're ingested or exposed as tables. Load them into Delta tables first."
  - q: "Does the semantic model need Q&A turned on?"
    a: "For instance value indexing, yes. Microsoft Learn says this indexing currently requires the model's Q&A setting, which is on by default for Import and Direct Lake models. Learn also notes that Q&A retires in December 2026 and that a replacement setting will support indexing after the retirement, so check the setting again after the change."
---

For a Fabric data agent, a semantic model is the better source when your business logic already lives in approved DAX measures and relationships. A lakehouse or warehouse is the better source when users ask detailed questions over raw or wide tables and you want to steer the agent with SQL join rules and example queries. One agent can also use both.

The choice matters because each source type gets different tuning levers. A semantic model is configured in the model itself. A lakehouse or warehouse is configured in the data agent. If you pick the wrong source, you tune with levers that the agent ignores.

| If your situation is... | Pick |
|---|---|
| KPIs already exist as approved DAX measures | Semantic model |
| You need RLS/CLS from the model and users only have Read access | Semantic model |
| No curated model exists yet, or users need row-level detail | Lakehouse or warehouse |
| You want to tune with join rules, descriptions and example queries | Lakehouse or warehouse |
| Governed KPIs plus detail questions | Both in one agent, routed by agent instructions |

## How does a Fabric data agent query a semantic model vs a lakehouse?

It writes a different query language for each. Microsoft Learn says the agent uses natural language to DAX (NL2DAX) for Power BI semantic models and natural language to SQL (NL2SQL) for lakehouses and warehouses. Both run as read-only queries.

With a **lakehouse**, the agent sees Delta tables through the SQL analytics endpoint. It decides on its own how to join them, how to aggregate and which column "revenue" means, unless you tell it. With a **semantic model**, those decisions already exist as relationships, measures and descriptions. The agent's job shrinks to picking the right measure and filters.

A bare table only gives the agent nouns like date, amount and type. A semantic model adds the meaning behind them, so the agent stops guessing joins.

## Fabric data agent semantic model vs lakehouse: which levers work where?

The levers don't overlap much. This table follows Microsoft Learn's pages on data sources, configurations and semantic models.

| Lever | Lakehouse / warehouse | Power BI semantic model |
|---|---|---|
| Query language | T-SQL | DAX |
| Schema selection | Yes (tables, views, functions) | Select the same tables as in the AI data schema in Prep data for AI |
| Data source instructions (join rules, terms) | Yes | Not supported |
| Data source description (for routing) | Yes | Not supported |
| Example queries | Yes, the top three matches are passed to the tool | Not supported |
| Data agent instructions for query writing | Used | Ignored by the DAX generation tool |
| AI instructions, verified answers | Not applicable | Yes, saved on the model |
| Business logic location | Your instructions and examples | DAX measures and relationships |

Microsoft Learn states that the DAX generation tool "relies solely on the semantic model's metadata and Prep for AI configurations" and ignores instructions added at the data agent level. Agent instructions still help the agent route a question to the right source.

## When should you use a semantic model as the data source?

Use a semantic model when the numbers users ask for are already defined and governed. Typical signs:

- Your KPIs exist as explicit DAX measures that finance or controlling signed off.
- The same model already feeds the reports people trust, so the agent's answer matches the dashboard.
- You need row-level security. Learn confirms that RLS and CLS apply when the agent queries the model.
- Users only have Read access. For questions through the agent, Read permission on the model is enough. Build permission and workspace roles aren't required.

To make the model work for the agent, Learn recommends a star schema, explicit DAX measures, the correct default summarization on numeric columns, and clear names and descriptions on tables, columns and measures. In Prep data for AI, AI instructions are limited to 10,000 characters, and a model can hold up to 250 verified answers with up to 15 trigger prompts each. If you're new to models, start with [what a semantic model in Fabric is](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-semantic-model-in-fabric-and-the-basics/).

My recommendation: if a measure like "Net Revenue" exists in the model, don't rebuild its logic in SQL instructions for a lakehouse. You'd create a second definition that will drift.

## When is a lakehouse or warehouse the better source?

A lakehouse or warehouse fits when no curated model exists yet, or when questions need row-level detail that a model doesn't expose. Examples are order lines, log events or operational tables that change faster than your modeling cycle.

Here you configure the agent directly. Learn's best practices say:

- **Select only the tables, columns, views and functions** the agent needs. Irrelevant objects add ambiguity.
- **Write join rules as commands**, for example "Join `OrderItems` to `Orders` on `OrderID`."
- **Name the authoritative table** when two tables hold similar data.
- **Add example queries** that show one reusable pattern each. The agent looks up the most relevant ones per question and passes the top three to the query tool.

Two limits to know: the agent doesn't read standalone CSV or JSON files in a lakehouse unless they're exposed as tables, and it can't run queries when the source's capacity is in a different region than the agent's capacity.

## Can you combine both sources in one data agent?

Yes. A data agent supports up to five data sources in any combination. Learn says the agent decides per question, using metadata such as the data source description, the schema and the example queries, plus the data agent instructions. Semantic model sources have no data source description, so for them the agent instructions carry the routing.

My rule of thumb for a mixed agent:

1. Put governed KPIs on the semantic model.
2. Put detail and exploration questions on the lakehouse or warehouse.
3. Say in the agent instructions which source wins for which topic, for example "Use the Sales semantic model for revenue and margin. Use the Orders lakehouse only for order-line detail."
4. Never expose the gold tables and the model built on them for the same metric. The agent may pick either one.

## What doesn't change with either source?

Some rules apply to both. Answers are capped at 25 rows and 25 columns. The agent uses the requesting user's identity, and sharing an agent doesn't grant access to its sources. The agent needs a paid F2 or higher Fabric capacity, or a Power BI Premium P1 or higher capacity with Fabric enabled.

And neither source fixes bad data. A semantic model on duplicate keys returns a clean DAX query over wrong numbers. Test a set of real business questions with known answers after every model or instruction change, and read the generated query, not just the result.

For setup steps, see [Fabric data agents: what they are and how to set one up](https://www.m365.fm/community/u/mirko-p/blog/fabric-data-agents-what-they-are-and-how-to-set-one-up/) and the [Fabric data agents entity page](https://www.m365.fm/entity/fabric-data-agents/).

## Sources

- [Fabric data agent concept (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent)
- [Data sources for Fabric data agents (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-add-datasources)
- [Fabric data agent with Power BI semantic models (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-semantic-model)
- [Data agent configurations (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-configurations)
- [Create a Fabric data agent (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/how-to-create-data-agent)
- [Share a Fabric data agent and permissions (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-sharing)
- [Data agent configuration best practices (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-configuration-best-practices)
- [AI instructions in Prep data for AI (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai-instructions)
- [Verified answers in Prep data for AI (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai-verified-answers)
