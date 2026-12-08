---
title: "Copilot in Fabric for Data Modeling: What It Really Does"
summary: "Copilot in Fabric for data modeling adds cleanup steps in Dataflow Gen2, writes and explains DAX queries, drafts measure descriptions and preps models for AI."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot-in-fabric, dataflow-gen2, copilot-in-power-bi, semantic-model, dax, fabric-capacity]
video: fGsHFWHEDOU
video_title: "Copilot in Microsoft Fabric to Build Data Models   How AI Helps You Clean, Transform and Optimize Yo"
video_date: 2026-10-30
keypoints:
  - "Copilot in Dataflow Gen2 adds Power Query transformation steps from natural language prompts, summarizes a query and can undo the last applied step."
  - "Copilot can't transform several queries in one prompt and may be inaccurate when asked about data outside the sampled preview."
  - "In semantic models, Copilot writes and explains DAX queries and suggests measure descriptions, both generally available."
  - "Prep data for AI adds AI data schemas, verified answers and AI instructions to a semantic model to ground Copilot answers."
  - "Copilot in Fabric needs a paid capacity of F2 or higher, or P1 or higher. Trial SKUs are not supported."
  - "Microsoft states that your data isn't used to train models, and that Copilot output can be inaccurate and must be reviewed."
faq:
  - q: "Does Copilot in Fabric learn from my corrections over time?"
    a: "Microsoft's privacy page for Copilot in Fabric doesn't describe Copilot remembering your corrections across models. It says interactions are specific to each user and your data isn't used to train models. Put business rules into the model itself, for example as measure descriptions or AI instructions, instead of relying on Copilot to remember them."
  - q: "Can Copilot fix the same issue in every query of a dataflow at once?"
    a: "No. Microsoft lists this as a limitation: Copilot can't perform transformations or explanations across multiple queries in a single input. Select each query and prompt it separately, or apply the step manually in the Power Query editor."
  - q: "Does Copilot send my table data to Azure OpenAI?"
    a: "Copilot sends your prompt, grounding data and its output to the AI service. Microsoft describes grounding data as a combination of schema, specific data points and other information relevant to the task. The Fabric overview says table content isn't sent unless you direct it."
  - q: "Can I use Copilot in Fabric on a trial capacity?"
    a: "No. Microsoft states Copilot in Fabric isn't supported on trial SKUs. You need a paid Fabric capacity of F2 or higher, or a Power BI Premium capacity of P1 or higher in a supported region, and Copilot must be enabled in the tenant settings."
  - q: "Does Copilot update a measure description when I change the formula?"
    a: "Not on its own. Microsoft's guidance is to select Create with Copilot again after you update the measure, so Copilot can rewrite the description. Review the new text before you select Keep it."
---

Copilot in Fabric for data modeling is a set of AI assistants spread across the workloads you use to build a model. It adds cleanup steps in Dataflow Gen2, writes and explains DAX queries, suggests measure descriptions and grounds answers through Prep data for AI. It speeds up the routine parts, but every output is a draft that a person still has to check.

What it does not do matters just as much. Microsoft Learn doesn't describe one AI that watches your whole pipeline, flags every problem when you connect a source or learns your business rules over time. It describes separate Copilot experiences per workload, each with documented limits. This guide maps them to the stages of a data model.

## What does Copilot in Fabric do at each data modeling stage?

Copilot in Fabric is not one assistant. Microsoft's overview says there are different Copilots in each Fabric workload, so what you get depends on the editor you have open.

| Modeling stage | Where you work | What Copilot does (documented) | Release status |
|---|---|---|---|
| Ingest | Pipeline editor | Generates pipeline activities from a prompt, summarizes pipelines, explains errors | GA |
| Clean and transform | Dataflow Gen2 | Adds transformation steps, generates new queries, explains a query, undoes the last step | GA |
| Code-based prep | Notebooks | Generates, refactors and validates code; Fix with Copilot for failed cells | Preview |
| Calculations | DAX query view | Writes and explains DAX queries | GA |
| Documentation | Model view | Suggests measure descriptions | GA |
| Grounding for Copilot answers | Prep data for AI | AI data schemas, verified answers, AI instructions | Preview |
| Visuals | Power BI reports | Suggests a page or visual, summarizes data, explains a page | GA |

My rule of thumb: use Copilot where a wrong answer is visible right away, such as a new applied step or a query result. Be stricter where a wrong answer hides, such as a measure description nobody rereads.

## How does Copilot clean and transform data in Dataflow Gen2?

Copilot in Dataflow Gen2 turns a plain-language request into Power Query steps. On the **Home** tab of the dataflow, select **Copilot**, pick a query and type what you want, for example "Only keep European customers" or "Count the total number of employees by City".

Each request appears in the Copilot pane with a response card and an **Undo** button. The new step shows up in **Applied steps**, so you can check the formula bar and the data preview. You can also ask Copilot to **Explain my current query**, which helps when you inherit a dataflow with twenty unnamed steps. For the broader cleanup workflow without AI, see [Dataflow Gen2](https://www.m365.fm/entity/dataflow-gen2/).

The documented limits matter more than the demos:

- One query per prompt. "Capitalize all the column headers for each query" does not work.
- No memory of earlier inputs and no undo after you commit a change. The Undo button disappears once you edit the query manually.
- No layout changes, such as creating query groups.
- Possible inaccurate results when you ask about data that isn't in the sampled preview.
- Unsupported requests can fail without any message.

My recommendation: treat Copilot as a fast way to write the M step you already had in mind. Rename the step it creates so the next person can read the query.

## Can Copilot find data quality problems before you build the model?

Partly, and only when you ask. Copilot can explain a query, generate steps to fix types or filter rows, and in pipelines explain an error with troubleshooting guidance. Microsoft Learn doesn't describe Copilot automatically scanning every new source and flagging schema issues on connect.

Two details limit how far you can trust it here. Copilot evaluates the sampled data in your session, not the full table. And Microsoft's privacy page says Copilot responses can include inaccurate or low-quality content. Run data quality checks against the full table with explicit rules, and use Copilot to write those rules faster.

## How does Copilot help with DAX and semantic models?

Copilot in Power BI writes and explains DAX queries in DAX query view and suggests measure descriptions in Model view. Both are generally available according to Microsoft's release status page. Both need a workspace on a Fabric capacity. In Power BI Desktop you also turn on **DAX query view with Copilot** under **Options** > **Preview features**.

For measure descriptions, select a measure in the **Data** pane of Model view, then **Create with Copilot** under the Description box, review the text and select **Keep it**. The measure must be valid with no errors. Copilot ignores comments and text in double quotes inside the DAX formula, and it does not refresh the description when you change the measure later. Select the button again to regenerate it.

For DAX itself, the details are in my guide to [Copilot in Power BI for DAX queries and report building](https://www.m365.fm/community/u/mirko-p/blog/copilot-in-power-bi-dax-queries-and-report-building/). Copilot works from the model metadata (tables, columns, measures), not the table data, and it may not know recently added DAX functions. Validate every generated query against a figure you already trust before it becomes a measure.

## Does Copilot learn your business rules from feedback?

Not in a way Microsoft documents. The privacy page states that your data isn't used to train models, isn't available to other customers and that interactions with Copilot are specific to each user. It does not describe Copilot remembering a correction you made in one model and applying it in the next.

The documented way to teach Copilot your rules is **Prep data for AI** on the semantic model, currently in preview. It offers three features:

- **AI data schemas** define a focused subset of the model's schema for Copilot to prioritize.
- **Verified answers** link trigger phrases to a visual that returns an approved answer.
- **AI instructions** give Copilot written instructions about the model.

Microsoft notes these features can't ensure a specific output every time because AI behavior is nondeterministic, and changes can take time to show in Copilot results. My advice: if a rule matters, such as excluding partner discounts from profit, put it in the measure, describe it and add an AI instruction. Don't rely on a chat history.

## What do you need to use Copilot in Fabric?

Copilot in Fabric requires a paid capacity of F2 or higher, or P1 or higher, in a supported region. Trial SKUs are not supported. Copilot is on by default for paid Fabric capacities, but admins control it through tenant settings and can turn it off for the organization or limit it to specific users and workspaces. If your capacity is outside the US or EU data boundary, Copilot is off by default until an admin allows cross-geography processing.

Copilot also consumes your Fabric capacity. Microsoft warns that heavy use can lead to throttling of other Fabric operations, so watch usage during a pilot. For the governance view on AI and modeling roles, read [Will AI replace Power BI developers?](https://www.m365.fm/community/u/mirko-p/blog/will-ai-replace-power-bi-developers-dax-and-reports/).

## Where should a human stay in charge?

Keep people on decisions Copilot cannot verify: business definitions, relationships and cardinality, row-level security and anything an auditor will question. Microsoft's own wording is that Copilot aims to augment, not replace, the people who create and manage reports. Let Copilot draft the step, the query or the description, and let the model owner sign it off.

## Sources

- https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-fabric-overview
- https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-ai-feature-state
- https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-privacy-security
- https://learn.microsoft.com/en-us/fabric/data-factory/copilot-fabric-data-factory
- https://learn.microsoft.com/en-us/fabric/data-factory/copilot-fabric-data-factory-get-started
- https://learn.microsoft.com/en-us/dax/dax-copilot
- https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measure-copilot-descriptions
- https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai
- https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai-data-schema
