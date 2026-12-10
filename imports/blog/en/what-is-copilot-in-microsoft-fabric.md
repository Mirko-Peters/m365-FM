---
title: "What Is Copilot in Microsoft Fabric? Workloads, Needs, Limits"
summary: "Copilot in Microsoft Fabric is a generative AI assistant inside Fabric workloads that turns plain language into SQL, PySpark, KQL, pipelines and reports."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [copilot-in-fabric, fabric, fabric-capacity, copilot-in-power-bi, fabric-notebooks, fabric-warehouse]
video: "I83-TMb1Dbw"
video_title: "What is Copilot for Microsoft Fabric? The Ultimate Guide"
video_date: 2026-10-21
keypoints:
  - "Copilot in Microsoft Fabric is a generative AI assistant built into Fabric workloads, not the same product as Microsoft 365 Copilot or GitHub Copilot."
  - "Each workload has its own Copilot: notebooks, Data Factory, Data Warehouse, SQL database, Power BI and Real-Time Intelligence."
  - "Copilot needs a paid Fabric capacity of F2 or higher, or a P SKU, in a supported region. Trial SKUs are not supported."
  - "Copilot only reaches data the signed-in user already has permission to access, and Microsoft states your data isn't used to train models."
  - "Copilot usage consumes Fabric capacity, and overconsumption can throttle other Fabric operations."
  - "Copilot in the Data Warehouse sees schema and key metadata, not the data itself, so naming and relationships drive answer quality."
faq:
  - q: "Is Copilot in Fabric the same as Microsoft 365 Copilot?"
    a: "No. Microsoft 365 Copilot works in apps like Word, Outlook and Teams. Copilot in Fabric works inside Fabric workloads on your schemas, code and reports, and it requires a paid Fabric capacity of F2 or higher, or a P SKU."
  - q: "Can I try Copilot in Fabric on a Fabric trial capacity?"
    a: "No. Microsoft states that Copilot isn't supported on trial SKUs because the Azure OpenAI Service isn't available on them. You need a paid F2 or higher capacity, or a P SKU, in a supported region."
  - q: "Does Copilot in Fabric run the SQL it writes?"
    a: "In the Data Warehouse, Copilot generates, completes, explains or fixes T-SQL in the editor. Microsoft's documentation describes generating code, not running it for you, so you review the query and decide whether to execute it."
  - q: "Why don't I see the Copilot button in Fabric?"
    a: "The usual causes are a workspace on a trial capacity or without Fabric capacity, Copilot switched off in the tenant or capacity settings, or a capacity outside the US and EU where the cross-geo processing setting is not enabled. Ask your Fabric admin to check these three points first."
  - q: "Does Copilot in Fabric work in languages other than English?"
    a: "Microsoft says Copilot in Fabric works best in English and other languages might not perform as well. Natural language to SQL in the Data Warehouse supports English only, so write prompts in English for the most reliable results."
---

Copilot in Microsoft Fabric is a generative AI assistant built into the Fabric workloads. You describe a task in plain language and it writes T-SQL, PySpark, KQL or Power Query steps, builds pipeline activities, drafts Power BI report pages and explains existing code. It works on your schemas and permissions, and everything it produces is a draft you review.

It is not Microsoft 365 Copilot and not GitHub Copilot. It needs a paid Fabric capacity of F2 or higher, or a P SKU, and it only sees data you already have permission to access. The sections below cover each workload's Copilot, the requirements, the data it processes and its documented limits.

## How is Copilot in Fabric different from Microsoft 365 Copilot?

Copilot in Fabric is a data and analytics assistant that lives inside Fabric items, not a chat app for documents or a code assistant for software projects. Microsoft describes it as generative AI that uses large language models to help you interact with your data and Fabric items, designed to augment the people who build reports and other items, not replace them.

| Copilot | Where it works | What it helps with |
|---|---|---|
| Microsoft 365 Copilot | Word, Excel, Outlook, Teams, Copilot Chat | Documents, email, meetings |
| GitHub Copilot | VS Code, other IDEs, GitHub | Application code |
| Copilot in Fabric | Fabric notebooks, Data Factory, Warehouse, SQL database, Power BI, Real-Time Intelligence | Queries, transformations, pipelines, reports on Fabric data |

If you want Microsoft 365 Copilot to answer questions from Fabric data, that is a separate setup: see [Connect Microsoft 365 Copilot to Power BI Data with a Fabric Data Agent](https://www.m365.fm/community/u/mirko-p/blog/connect-microsoft-365-copilot-to-fabric-data-agent/). For a refresher on the platform itself, see [What Is Microsoft Fabric?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/).

## Where does Copilot appear in Fabric?

Copilot in Fabric is a set of workload-specific assistants. Microsoft's overview lists a different Copilot per workload, so what you can ask depends on the editor you have open.

- **Data Engineering and Data Science notebooks:** code completion, multi-step help to generate, refactor, summarize and validate code, performance insights, and **Fix with Copilot** (preview) for failed cells or Spark jobs, which shows a diff for approval before changes apply.
- **Data Factory:** in Dataflow Gen2, Copilot gets data, adds transformation steps, summarizes a query and its applied steps, and can undo the last step. In pipelines, it generates activities, summarizes a pipeline, builds expressions and explains error messages.
- **Data Warehouse (preview):** natural language to SQL in a chat pane, T-SQL code completion, and the quick actions **Explain** and **Fix** on selected queries.
- **SQL database:** natural language to SQL, code completion, quick actions and answers about Copilot's capabilities, plus inline T-SQL help and chat in SSMS and the MSSQL extension for VS Code.
- **Power BI:** report page creation, page summaries and synonym generation for Q&A. Copilot for Power BI apps (preview) answers questions scoped to an app. Details are in [Copilot in Power BI for DAX queries and report building](https://www.m365.fm/community/u/mirko-p/blog/copilot-in-power-bi-dax-queries-and-report-building/).
- **Real-Time Intelligence:** translates natural language into KQL in the KQL queryset and when editing Real-Time Dashboard tiles.

The release status differs by workload. Microsoft's release status list shows Copilot in notebooks and in the Data Warehouse as preview, while the Data Factory, SQL database, Power BI and Real-Time Intelligence experiences listed there are marked generally available. Some features still carry a preview label, such as Fix with Copilot, Copilot for writing KQL queries and Copilot for Power BI apps, so check the status of the specific experience before you build a process around it.

## What do you need to use Copilot in Fabric?

Copilot in Fabric requires a paid Fabric capacity of F2 or higher, or a P SKU, in a supported region, plus Copilot enabled by your admin. Trial SKUs are not supported because the Azure OpenAI Service isn't available on them.

Microsoft says Copilot is enabled by default for tenants with paid capacities of F2 or higher. Admins control it with the tenant setting "Users can use Copilot and other features powered by Azure OpenAI", which can also be managed at capacity level. Region matters too. The Azure OpenAI Service behind Copilot runs in US datacenters and in the EU Data Boundary. If your capacity sits elsewhere, for example in the UK, Canada or Australia, Copilot stays off until a Fabric admin enables the tenant setting that allows data sent to Azure OpenAI to be processed outside your capacity's geographic region. Sovereign clouds are not supported yet.

Power BI Desktop users get Copilot when they have access to a workspace on Fabric capacity or are assigned to a Fabric Copilot capacity.

There is no separate Copilot subscription, but Copilot isn't free capacity either. Usage consumes your Fabric capacity, and Microsoft warns that overconsumption can cause throttling that disrupts other Fabric operations. Read [how to prevent Fabric capacity throttling](https://www.m365.fm/community/u/mirko-p/blog/prevent-fabric-capacity-throttling-and-smoothing-overages/) before you open Copilot to a large group.

## What data does Copilot in Fabric see?

Copilot in Fabric only accesses data the current user has permission to access, and its outputs stay visible to that user unless they share them. It doesn't bypass workspace roles or item permissions.

The data Copilot processes includes your prompt, grounding data such as the dataset schema, specific data points and the chat history of the current session, and the response. Microsoft states that your data isn't used to train models and isn't available to other customers. In the Data Warehouse, Copilot sees table, view and column names plus primary and foreign key metadata, not the rows themselves.

## What are the limits of Copilot in Fabric?

Copilot in Fabric produces drafts that can be wrong. Microsoft states that responses can include inaccurate or low-quality content and should be reviewed before you use them in your work.

Documented limits worth knowing:

- In Dataflow Gen2, Copilot can't transform or explain several queries in one prompt, doesn't understand earlier inputs and gives no error for unsupported requests; it simply doesn't complete them.
- In the Warehouse, Copilot can't change existing SQL queries, doesn't understand earlier inputs, and answers that need the actual data values may be inaccurate.
- Copilot works best in English. Natural language to SQL in the Warehouse supports English only.

Quality depends on your model. Microsoft notes that natural language to SQL works best with descriptive table and column names, and that defined relationships improve join accuracy. Cryptic names like `tbl_x1` produce cryptic queries.

My rule of thumb: treat every Copilot output like code from a new colleague. Read it, run it against a small sample, compare the numbers with a result you trust, and only then promote it. If a report shows a wrong figure, nobody will accept "Copilot wrote the measure" as an answer.

## Who benefits most from Copilot in Fabric, and how should you roll it out?

Copilot in Fabric helps most people who understand their data but don't write SQL, PySpark or DAX every day. An analyst can ask for a query, read what comes back and learn the syntax along the way. Experienced engineers save time on boilerplate, error explanations and summaries of someone else's notebook or pipeline.

My recommendation: before you roll Copilot out, clean up names, define relationships and add descriptions in your most-used warehouse and semantic models. Then start with a pilot group on one capacity, watch capacity usage for a few weeks, and widen access once the numbers look stable. For admins, the [Copilot in Fabric entity page](https://www.m365.fm/entity/copilot-in-fabric/) collects related material.

## Sources

- [Overview of Copilot in Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-fabric-overview)
- [Privacy, security, and responsible use of Copilot in Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-privacy-security)
- [Copilot in Fabric in the Data Factory workload (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/copilot-fabric-data-factory)
- [Copilot for Data Warehouse (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-warehouse/copilot)
- [Release status of AI and Copilot experiences in Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-ai-feature-state)
- [Copilot tenant settings (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/admin/service-admin-portal-copilot)
