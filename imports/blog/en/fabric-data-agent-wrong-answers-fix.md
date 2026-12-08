---
title: "Fabric Data Agent Wrong Answers: Causes and Fixes"
summary: "Fabric data agent wrong answers come from ambiguous schemas, missing instructions and unchecked data. Fix them per source type, then test the generated query."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [fabric-data-agents, semantic-model, copilot-in-fabric, fabric-lakehouse, fabric-warehouse]
video: TDGdMlmhgOM
video_title: "Why Microsoft Copilot Lies: Fix Your Fabric Data Model"
video_date: 2026-10-26
keypoints:
  - "A Fabric data agent turns questions into read-only SQL, DAX or KQL queries, so a wrong answer usually means a wrong query, not a broken model."
  - "For Power BI semantic models, the DAX generation tool ignores data agent instructions and works from the model schema, its metadata, Prep data for AI and the conversation history."
  - "Semantic models don't support data source instructions, descriptions or example queries, so the usual tuning levers for lakehouses and warehouses don't apply there."
  - "Example queries are validated against the source schema, and queries that fail validation aren't sent to the agent."
  - "Every answer shows its run steps and the generated query, which is the fastest way to see whether a join or measure went wrong."
  - "My rule of thumb: fix the data and the model first, write instructions second, and never tune prompts to hide bad joins."
faq:
  - q: "Why does my Fabric data agent ignore the instructions I wrote for a semantic model?"
    a: "Microsoft documents that the DAX generation tool ignores instructions added at the data agent level. For semantic models, put business rules into Prep data for AI as AI instructions, verified answers and an AI data schema, and keep the model metadata clean. Use agent instructions for routing questions to the right source and for response guidelines."
  - q: "How many example queries can I add to a Fabric data agent?"
    a: "The Microsoft Learn pages linked here don't name a fixed limit per data source. Example queries work for lakehouses, warehouses and KQL databases, not for semantic models or ontologies. For each question the agent retrieves only the few most relevant examples, so quality matters more than quantity."
  - q: "Why does the agent only show part of the result?"
    a: "Responses are capped at 25 rows and 25 columns. That is a product limit, not an accuracy problem. Ask for an aggregated answer or a top list instead of a raw table, and say so in the agent instructions."
  - q: "Can I test example queries automatically?"
    a: "Yes, for SQL. The Fabric data agent SDK has an evaluate_few_shots function that runs each question and query pair and reports a success rate with success and failure cases. Microsoft says the utility currently supports only SQL-based example queries, not KQL."
  - q: "Does fixing the instructions fix bad data?"
    a: "No. Instructions steer how the agent builds a query, but the query still reads whatever is in the tables. If duplicate keys or mixed currencies sit in your gold layer, the agent will aggregate them correctly and still give you a wrong business answer."
---

Fabric data agent wrong answers almost always come from the data, not the language model. The agent translates a question into a read-only SQL, DAX or KQL query against your sources. If table names are vague, joins are undefined or the data mixes incompatible values, the query is valid but answers the wrong question, and the reply sounds just as confident.

The fix in short: read the generated query, clean the data and the model, then use the tuning lever your source type supports. That is the core point of the video: the agent mirrors your model. This guide shows where the error usually sits and which fix Microsoft actually supports for each source type, because the levers for a lakehouse and a semantic model are not the same.

## Why does a Fabric data agent give wrong answers?

A Fabric data agent gives wrong answers when it has to guess: which table holds a metric, how two tables join, or what a term like "bookings" means in your company.

Microsoft documents that the agent generates SQL through NL2SQL for lakehouses and warehouses, DAX through NL2DAX for Power BI semantic models and KQL through NL2KQL for KQL databases. It routes a question to a source using the data agent instructions and the data source descriptions. Every gap in that metadata becomes room for interpretation. Typical causes:

- **Ambiguous names.** Learn contrasts names like `CustomerOrders` and `order_submission_date` with `Table1`, `date1` and `value`. The second set gives the agent nothing to work with.
- **Too many tables.** Learn advises selecting only the tables, columns, views and functions the agent needs, because irrelevant objects add ambiguity.
- **Undefined joins and terms.** Two columns called "revenue" from different systems look identical to the agent.
- **Dirty data.** Duplicate IDs or mixed currencies produce a correct query over wrong data.
- **Expecting raw tables.** Answers are capped at 25 rows and 25 columns, so long lists look incomplete.

## How do you find out why the answer is wrong?

Open the run steps and read the generated query before you change anything. The agent shows the intermediate steps and the code it used to query the data source. Learn's best practices say the same: test representative questions, inspect the generated query and find the context that was missing or misunderstood.

Check three things in the query: the tables it used, the join keys and the aggregation. If the join is wrong, the fix is a join rule or a model relationship. If the measure is wrong, the fix is a definition. If the query is right and the number is still wrong, the problem is in the data itself.

## How do you fix Fabric data agent wrong answers per data source?

Use the lever that the source type supports. This is where most tuning effort gets wasted.

| Fix | Lakehouse / warehouse | KQL database | Power BI semantic model |
|---|---|---|---|
| Data source instructions | Yes | Yes (KQL queries) | Not supported |
| Example queries | Yes | Yes | Not supported |
| Data agent instructions for query generation | Yes | Yes | Ignored by the DAX tool |
| Prep data for AI (AI data schema, AI instructions, verified answers) | Not applicable | Not applicable | Yes |
| Descriptions, business-friendly names, synonyms in the model | Clear table and column names | Clear names | Yes, used for DAX generation |

Data source descriptions mainly help the agent route a question to the right source. Learn's semantic model page notes that, unlike other data sources, semantic models support neither data source instructions nor descriptions.

### Lakehouse and warehouse sources

Write data source instructions as direct commands. Learn's own example: "Join `EmployeeStatusFact` to `EmployeeDim` on `EmployeeID`" works better than "Avoid joining employee tables incorrectly." Define terms the same way, for example which column "total sales" maps to.

Then add example queries: a representative question paired with a valid query that shows the pattern. Keep each example to one reusable pattern and avoid contradictory examples. Every example is validated against the schema, and queries that fail validation are not sent to the agent. For SQL, the SDK function `evaluate_few_shots` reports a success rate across all pairs.

### Power BI semantic models

Here the agent instructions don't help with the query. Microsoft states that the DAX generation tool ignores instructions added at the data agent level and that data source instructions and descriptions aren't supported for semantic models. The tool works from the schema, metadata such as synonyms and report visual metadata, the Prep data for AI configuration and the conversation history. Read [what a semantic model in Fabric is](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-semantic-model-in-fabric-and-the-basics/) if you need the basics first.

What helps:

- **AI data schema:** select the same tables in Prep data for AI as in the data agent, including objects that measures depend on.
- **Verified answers:** Learn recommends five to seven trigger questions and up to three filters. They don't work if they reference hidden columns.
- **AI instructions:** useful, but Learn says there is no guarantee the model follows them exactly. Conflicts with verified answers cause unpredictable behavior.
- **Model hygiene:** star schema, explicit DAX measures instead of implicit ones, no helper measures in the AI data schema, and descriptions on tables, columns and measures. If several date fields exist, name the default one in verified answers or AI instructions.

## Can a clean medallion architecture prevent wrong answers?

Only if each layer is checked. Bronze, silver and gold layers don't clean data on their own; they only give you places to do it.

My recommendation: test between layers, not just at the end. Between bronze and silver, check that keys are unique, types match and nulls are handled. Between silver and gold, check that joins return the expected cardinality and that totals match the source. A merge on truncated IDs, as in the video's booking example, creates phantom matches that no instruction can repair.

## How do you keep the agent accurate after go-live?

Treat instructions, example queries and the model like code. Fabric keeps a draft and a published version of each agent, and Git integration can version instructions, example queries and data source selections, with deployment pipelines for promoting agents from development to production.

My rule of thumb:

1. Keep a list of ten to twenty real business questions with known correct answers.
2. Rerun them after every change to the model, instructions or examples.
3. Compare the generated query, not just the number.
4. Allow only certified, central models as agent sources, so departments don't create rival definitions of revenue.

For setup basics, see [Fabric data agents: what they are and how to set one up](https://www.m365.fm/community/u/mirko-p/blog/fabric-data-agents-what-they-are-and-how-to-set-one-up/). If you plan to surface the agent in Microsoft 365 Copilot, read [connect Microsoft 365 Copilot to a Fabric data agent](https://www.m365.fm/community/u/mirko-p/blog/connect-microsoft-365-copilot-to-fabric-data-agent/) and the [Fabric data agents entity page](https://www.m365.fm/entity/fabric-data-agents/).

## Sources

- [Fabric data agent concept (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent)
- [Create a Fabric data agent (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/how-to-create-data-agent)
- [Data agent configurations (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-configurations)
- [Data agent configuration best practices (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-configuration-best-practices)
- [Example queries for data agents (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-example-queries)
- [Fabric data agent with Power BI semantic models (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-semantic-model)
