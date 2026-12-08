# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot in Microsoft Fabric: Setup, Costs and Limits (52 characters) |
| Meta description | What Copilot in Microsoft Fabric does in notebooks, Data Factory, warehouses and Power BI, how to enable it, what it costs and where it fails. (142 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/copilot-in-microsoft-fabric/` |
| Main keyword | Copilot in Microsoft Fabric |
| Search intent | Practical and evaluative: "What can Copilot in Fabric and Power BI really do, what do I need to turn it on, how much capacity does it eat, and where can I not trust it?" Audience: Fabric admins, analytics engineers, Power BI developers and BI leads |
| Secondary keywords | Copilot in Fabric requirements, enable Copilot in Fabric tenant settings, Copilot in Power BI, Copilot for Data Factory, Copilot in Fabric notebooks, Copilot Fabric capacity consumption, Fabric Copilot capacity, Copilot in Fabric limitations |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,181 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Copilot in Microsoft Fabric guide Power BI notebooks Data Factory limitations". Page one is Microsoft Learn: "What is Copilot in Fabric?", the Copilot FAQ, "Enable Copilot", the Data Factory and notebook Copilot pages, "Overview of Copilot for Power BI" and a Microsoft training module. Several results still point to old `/get-started/` URLs.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "What is Copilot in Fabric?" (June 2026) | workload list, regions, data processing | long, no judgment where it helps and where not |
| Learn "Enable and configure Copilot" (August 2026) | exact tenant settings and steps | no rollout plan, no cost view |
| Learn consumption page | token rates and an F64 example | no small-capacity view, no link to rollout |
| Learn workload pages (Data Factory, notebooks, warehouse, Power BI) | features and limits per workload | spread over many pages, preview status hard to see |

**Gaps this article fills:** Microsoft documents Copilot per workload. Nobody puts it on one page with a clear verdict per workload ("use it for", "do not trust it for"), the release status as of December 2026, the four tenant settings, the capacity math for small SKUs and a pilot plan. This article does, and it corrects claims in the unit's videos that do not match the current documentation (for example that your feedback "trains" Copilot). Preparing the semantic model for AI is unit 19 and Fabric data agents are unit 20; both are only linked here.

---

# Copilot in Microsoft Fabric: What It Does, What It Costs, Where It Fails

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Copilot in Microsoft Fabric is a set of generative AI assistants built into each Fabric workload: notebooks, Data Factory (Dataflow Gen2 and pipelines), Data Warehouse, SQL database, Real-Time Intelligence and Power BI [1]. It turns plain-language requests into Power Query M, PySpark, T-SQL, KQL, DAX, report pages and summaries, grounded in your schemas and items. You need a paid Fabric capacity (F2 or higher) or Power BI Premium (P1 or higher); trial capacities are not supported [1][9]. Every prompt consumes capacity units, and every answer needs review by someone who knows the data [4][5].

> **Key takeaways**
> - There is not one Copilot in Fabric. There are several, one per workload, with different features and a different release status. Some are generally available, others still in preview, as of December 2026 [3].
> - Copilot is on by default for tenants with paid capacity. Admins control it with four tenant settings and security groups, at workload level, not per feature [2].
> - Pro or Premium Per User licenses alone are not enough. Copilot needs organizational capacity, or a Fabric Copilot capacity that collects the usage of selected users [9][10].
> - Cost is metered per 1,000 tokens: 100 CU seconds for input, 400 for output, 10 for cached input, as of December 2026 [4]. A typical request costs about 400 CU seconds.
> - Copilot only sees what the current user may see, and your data is not used to train models [5].
> - It is fast at first drafts and weak at business logic: wrong joins, wrong time intelligence and confident wrong totals are the typical failures.

> **About this unit:** This is unit 18 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Fabric Activator and real-time alerts](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-activator-real-time/). The next unit shows how to [prepare your semantic model for Copilot](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model-for-copilot/).

## Which Copilot is this?

Microsoft uses the name Copilot for many products. The first video in this unit, "Copilot for Microsoft Fabric: What It Is and How to Use It", sorts them with a simple picture: Microsoft 365 Copilot writes documents and summarizes mail, GitHub Copilot helps software developers in their editor, and [Copilot in Fabric](https://www.m365.fm/entity/copilot-in-fabric/) is the data specialist. That picture is still right.

Microsoft defines Copilot in Fabric as "a generative AI assistive technology that aims to enhance the data analytics experience in the Fabric platform" [1]. It is not a separate app. It appears as a pane or a button inside the item you already work in. And Microsoft is explicit about its role: Copilot "can't, and doesn't, aim to replace the people who today create and manage reports or other Fabric items" [1].

Two things make it different from a general chatbot:

- **Grounding.** Copilot works with your context: the lakehouse attached to a notebook, the schema of a warehouse, the semantic model behind a report [1][7][8].
- **Permissions.** "Copilot can only access data that the current user has permission to access", and its outputs are visible only to that user unless they share them [5].

## Where Copilot appears: the workload map

The table below summarizes Microsoft's release status page and workload pages, as of December 2026 [3][6][7][8][9]. Release status changes often, so check the status page before you promise a feature to users.

| Workload | Where you find it | What it does | Status |
|---|---|---|---|
| Data Engineering and Data Science | Notebook chat pane and in-cell Copilot | Generate, refactor, explain and fix PySpark and Python code; analyze and visualize data | Preview |
| Data Factory | Dataflow Gen2 | Generate and reshape queries in Power Query M, explain steps | GA (new conversational experience in preview) |
| Data Factory | Pipelines | Generate a pipeline, summarize it, explain errors, build expressions | GA |
| Data Warehouse | SQL query editor | Natural language to T-SQL, code completion, Fix and Explain | Preview |
| SQL database | Query editor, SSMS, VS Code | Natural language to T-SQL, completions, quick actions | GA |
| Real-Time Intelligence | KQL queryset, Real-Time Dashboards | Natural language to KQL, generate dashboards | GA |
| Power BI | Semantic models | Synonyms, measure descriptions, write and explain DAX queries, answer data questions | GA |
| Power BI | Reports | Suggest report pages and visuals, narrative visual, summarize pages | GA |

Data agents also live in the Data Science workload. The status page still marks that row as preview [3], while the data agent documentation calls data agents generally available [12]. They are a different tool, built for questions across data sources, and have their own unit: [Fabric data agents](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-data-agents/).

## Copilot in notebooks

In notebooks, Copilot "understands your notebook context, including attached lakehouses, workspace tables and files, and loaded dataframes" [7]. You do not need to describe your setup. When you open a notebook, it knows the workspace, the attached lakehouse, schemas, tables and files, the code, and the runtime state [7]. That is why prompts like "What are the columns of the table customers?" or "Create a dataframe from sales.csv" work [7].

You use it in two ways [7]:

- **Chat pane** for multi-step work across cells. Changes are shown as an approval diff before they are applied.
- **In-cell Copilot** for one cell, with slash commands: `/explain`, `/fix`, `/comments` and `/optimize`.

When a cell or Spark job fails, **Fix with Copilot** (preview) gives an error summary, a root-cause analysis and a proposed fix [1]. Copilot can also surface performance hints, such as join strategies and data shuffles to avoid [1][7].

The safety switch matters: "By default, Copilot asks for your approval before running cells or editing code. Keep this setting enabled" [7]. Microsoft also warns that output can be "inaccurate, incomplete, or based on outdated library syntax" [7].

**Use it for:** boilerplate loading and cleaning code, explaining a colleague's notebook, first drafts of transformations, error triage.
**Do not trust it for:** business rules hidden in column names, deduplication logic, anything that writes to production tables without review.

## Copilot in Data Factory

### Dataflow Gen2

In [Dataflow Gen2](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-dataflows-gen2/), Copilot generates Power Query M from natural language and explains what it generated [6]. The first video gives the classic example: "combine these two tables and remove null values" becomes a merge, a filter and a type change.

A new conversational experience for Dataflow Gen2 is in preview, as of December 2026 [6]. It works next to the Power Query editor and can find data through your existing connections, create and reshape queries, explain applied steps, investigate errors, query folding and refresh history, set data destinations, and save and run the dataflow with your approval [6]. You can switch back to the legacy experience with a toggle in the Copilot pane [6].

### Pipelines

For [pipelines](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-data-factory-pipelines/), Copilot can generate pipeline activities from a description, summarize a complex pipeline, explain error messages with troubleshooting steps, and generate or explain pipeline expressions [6].

**Use it for:** quick query drafts, documenting a pipeline you inherited, decoding error messages.
**Do not trust it for:** query folding decisions on large sources without checking, and credentials or gateway choices.

## Copilot in the warehouse and SQL database

Copilot in Fabric Data Warehouse offers natural language to SQL, code completion and the quick actions **Fix** and **Explain** [8]. Its most important limit is in one sentence: it "uses table and view names, column names, primary key, and foreign key metadata to generate T-SQL code" and "doesn't use data in tables" [8]. That has two consequences:

- Good names are the prompt. Microsoft says natural language to SQL "depends on expressive table and column names" [8]. A table called `T_FCT_01` with columns `C1` to `C40` gives Copilot nothing.
- It cannot judge results. It "might produce inaccurate results when the intent is to evaluate data", because it has access only to the schema [8].

Microsoft's own tips: create relationships in the warehouse model view "to increase the accuracy of `JOIN` statements", put a `--` comment at the top of a query to guide code completion, and keep prompts simple and specific [8]. Natural language to SQL supports English only, Copilot cannot edit parts of existing queries, and it cannot undo changes [8]. The warehouse experience is in preview; Copilot for SQL database is generally available [3].

## Copilot in Real-Time Intelligence

In KQL querysets and in Real-Time Dashboard tiles, you ask a question and Copilot writes the Kusto Query Language (KQL) query [1]. You can refine the query in the tile editor itself [1]. Copilot can also generate a whole Real-Time Dashboard [3]. For teams new to KQL, this is one of the most useful Copilot experiences, because KQL syntax is less familiar than SQL and the questions are often simple ("errors per minute in the last hour, by service").

## Copilot in Power BI

Power BI has the most Copilot surfaces, and they split by role [9]:

| Role | What Copilot does |
|---|---|
| Report consumer | Copilot pane on the right of a report: summarize the report, answer questions about its content, add summaries to subscriptions |
| Report author | Create report pages, suggest visuals, narrative summary visual, write DAX queries, add measure descriptions |
| Model author | Copilot in web modeling (preview): find unclear structures and inconsistent naming, recommend best practices, refine DAX measures and manage tables, columns and relationships |

Requirements for Power BI, as of December 2026 [9]:

- A workspace on paid Fabric capacity (F2 or higher) or Power BI Premium (P1 or higher). "Trial capacities and free SKUs aren't supported."
- "A Power BI Pro or Premium Per User (PPU) license alone isn't sufficient. Copilot requires organizational capacity."
- In Power BI Desktop, write access to a workspace on such a capacity, selected as the active workspace [2][9].
- In the service, read access for summaries and edit or build access for creating visuals and narrative visuals [9].

Two current changes: the standalone, full-screen Copilot in Power BI and the app-scoped Copilot in workspace apps "are retiring", while "Copilot within reports isn't affected" [9]. Microsoft's November 2026 what's new page says standalone Copilot support "is planned to end by the end of January 2027", and app-scoped Copilot is removed the same month [11]. The page for the successor names the exact date: both are fully retired on January 15, 2027 [13]. The successor, Microsoft Copilot in Power BI and Microsoft Fabric (preview), has its own tenant setting. On December 8, 2026 that setting switches to on by default and the standalone Copilot setting switches to off [13]. And if you buy or scale up capacity, "it can take up to 24 hours for Copilot to recognize the change" [9].

### Why Power BI Copilot gives confident wrong answers

The fourth video in this unit, "Power BI Copilot: What It Can Do and Where It Fails", shows a case where Copilot pulled a total from the wrong page and presented it with confidence. Microsoft says the same in plain words: "Without preparation, Copilot can misinterpret the data and return generic or inaccurate results" [9]. Questions that have nothing to do with the semantic model are answered "from the large language model's general knowledge" [9], which is a source of answers that sound right and are not about your data.

The video says answers vary between sessions. Note one detail from the current documentation: an identical prompt on an unchanged model "within a rolling 24-hour window" returns a cached response, and clearing the chat does not change that [9]. So the same question can now give the same, possibly wrong, answer again. Do not use "ask again" as a check.

The fix is to prepare the model: clear names, descriptions, synonyms and the Prepare data for AI features. That is the whole topic of the next unit, [semantic model preparation for Copilot](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model-for-copilot/).

## Copilot versus an experienced developer

The third video, "Copilot vs Developer in Power BI: Modeling, DAX, Dashboards", gives Copilot and an experienced developer the same multi-table sales dataset. Copilot is much faster and handles simple measures well. It fails on business logic: it picks wrong joins such as many-to-many relationships, misapplies time intelligence, and builds dashboards that show numbers without a story. The developer is slower but validates the model.

That result fits what the documentation says about grounding. Copilot sees names and structure, not intent. If `Sales` and `Returns` both have a `Date` column and no relationship tells it which date is the order date, it guesses. Use this split in your team:

| Task | Copilot first draft? | Human must check |
|---|---|---|
| Simple measures (sum, count, average) | Yes | Format and filter context |
| Time intelligence (YTD, prior year, rolling) | Draft only | Date table, marked as date table, correct relationship |
| Relationships and cardinality | No | Always designed by a person (see [star schema modeling](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-star-schema-modeling/)) |
| Report page layout | Yes | Story, order, accessibility |
| Measure descriptions | Yes | Business meaning |
| Explaining unfamiliar DAX | Yes | Edge cases |

If your team still learns DAX, Copilot's explanations help, but they do not replace understanding filter context. The unit on [DAX versus Excel formulas](https://www.m365.fm/learn/course/fabric-analytics-professional/dax-vs-excel-formulas/) covers that.

### Two claims in the videos to correct

The second video, "Copilot in Microsoft Fabric: Clean, Transform and Model Data", makes two claims that do not match the current documentation:

1. **"Your feedback trains Copilot and it remembers next time."** Microsoft states that "your data isn't used to train models and isn't available to other customers", and that interactions are specific to each user [5]. Copilot does not learn your business rules from thumbs up or down. Lasting improvement comes from better models, descriptions and instructions, not from feedback.
2. **"Copilot scans your data on ingestion and suggests partitioning."** No Fabric documentation describes Copilot scanning sources at connection time. The closest real features are notebook performance hints (join strategies, shuffles, data quality issues) and the Dataflow Gen2 conversational experience that investigates errors and query folding [1][6][7].

The first video says Copilot needs at least F2 and admin activation. F2 is correct. Note that Copilot is now on by default for paid capacities, and P1 or higher also works [1][2].

## Enable and control Copilot: the admin path

Copilot "is enabled by default for tenants with paid Fabric capacities (F2 or higher)" [1]. Admins should still check and scope it. Microsoft's steps [2]:

1. **Tenant settings.** In the Fabric admin portal, under **Tenant settings**, review four settings:
   - Users can use Copilot and other features powered by Azure OpenAI.
   - Data sent to Azure OpenAI can be processed outside your capacity's geographic region, compliance boundary, or national cloud instance.
   - Users can use Copilot, AI Agents, and other AI experiences powered by OpenAI as a Microsoft subprocessor.
   - Data sent to OpenAI as a Microsoft subprocessor can be processed outside your capacity's geographic region, compliance boundary, or national cloud instance.
2. **Scope to security groups.** Apply each setting to specific groups rather than the whole organization. Microsoft warns that enabling Copilot tenant-wide "without proper planning can lead to higher capacity utilization" [2].
3. **Delegated capacity settings.** If the settings are delegated, each capacity admin enables them for their capacity under **OneLake catalog > Govern > Capacities** [2].
4. **Workspaces.** Assign the workspace to a Copilot-enabled capacity and give users workspace access [2].
5. **Power BI Desktop.** Users select a Copilot-enabled workspace as the active workspace. Usage counts against that workspace's capacity [2].

One constraint surprises many admins: "You can't enable only specific Copilot experiences, like using Copilot in the DAX query view of Power BI semantic models. You can only control whether Copilot is enabled at the workload level" [2]. Plan your pilot with groups and workspaces, not by feature. Also review the separate preview setting **Users can access Microsoft Copilot available in Power BI and Fabric**, which is on by default since December 8, 2026 [13]. All Fabric settings are explained on the entity page for [Fabric tenant settings](https://www.m365.fm/entity/fabric-tenant-settings/).

### Regions and data processing

The Azure OpenAI service behind Copilot in Fabric runs in US datacenters and in the EU Data Boundary [1]. If your capacity is in another geography, such as the UK, Canada, India or Australia, Copilot is disabled by default until an admin allows cross-geo processing [1]. The data sent can include prompts, meta prompts, schema and conversation history; table content is sent only when you direct it [1]. Copilot is not supported in sovereign clouds [1].

Microsoft also states that Copilot in Fabric no longer stores prompt data for abuse monitoring; the former 30-day retention was removed [5].

### Fabric Copilot capacity

By default, Copilot usage is billed to the capacity that holds the content. A **Fabric Copilot capacity** collects the Copilot usage of assigned users on one capacity instead [10]. It covers Power BI Desktop, Power BI in Pro and PPU workspaces, and Fabric workloads on capacities smaller than F64 [10]. Rules: at least F2 or P1, home region only, one Copilot capacity per user, and it takes precedence over the workspace capacity [10]. This is the way to give Pro users Copilot without moving their content to a capacity.

## What Copilot in Fabric costs

Copilot has no extra license in Fabric. It consumes capacity units by tokens, as of December 2026 [4]:

| Operation | Per 1,000 tokens |
|---|---|
| Input prompt | 100 CU seconds |
| Cached input prompt | 10 CU seconds |
| Output completion | 400 CU seconds |

Microsoft's example: a request with 2,000 input tokens and 500 output tokens costs (2,000 × 100 + 500 × 400) / 1,000 = 400 CU seconds [4]. Copilot runs as a background job, so Fabric smooths its use over 24 hours [4]. On an F64, Microsoft calculates "over 13,824 Copilot requests per day before they exhaust the capacity" [4].

Our calculation for small capacities, using the same example request: an F2 has 2 CU, which is 172,800 CU seconds per day. That is about 432 such requests per day if nothing else ran on the capacity. With refreshes and queries on the same F2, a team of 15 heavy Copilot users can take a visible share of the capacity. That is why Microsoft recommends piloting first and measuring with the Capacity Metrics app, where usage shows as **Copilot in Fabric** [4]. Capacity sizing and throttling are covered in [Microsoft Fabric pricing and capacity](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/).

Downstream work is billed separately: the DAX queries, refreshes or subscriptions that a Copilot answer triggers use their normal Fabric meters [9].

## Worked example: a 6-week pilot for a 40-person BI team

A retail company has an F16 capacity, 40 report authors and data engineers, and 600 report consumers. Copilot is on by default. The BI lead wants control before it spreads.

**Week 1: scope.** The Fabric admin restricts the Copilot tenant settings to a security group "Copilot Pilot" with 10 members: 4 Power BI authors, 3 data engineers, 2 analysts, 1 admin [2]. The capacity is in the EU, so no cross-geo setting is needed [1].

**Week 2: baseline.** The admin notes the daily capacity use in the Capacity Metrics app before the pilot starts [4].

**Weeks 3 to 5: defined tasks.** Each person uses Copilot for real work in three areas and logs results in a shared list:

| Area | Task | Check |
|---|---|---|
| Power BI | New measures and report pages on the sales model | Developer review of DAX and relationships |
| Notebooks | Cleaning code for supplier files | Code review, approval setting kept on [7] |
| Warehouse | Ad hoc T-SQL questions | Compare row counts with known reports |

**Week 6: decide.** The log shows that measure descriptions, code explanations and first drafts saved time. Time intelligence measures needed rework in most cases, which matches the video comparison. The **Copilot in Fabric** operation used a measurable share of the F16 [4]. The decision: extend to all 40 authors, keep consumers out for now, and first improve the sales model with descriptions and synonyms (unit 19) before turning on the report Copilot pane for 600 users.

The example is illustrative. The point is the order: scope, baseline, real tasks, review, then scale.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Leaving Copilot on for everyone by default | Unplanned capacity use [2] | Scope to groups, pilot first |
| Assuming Pro or PPU licenses include Copilot | They do not; capacity is required [9] | Use capacity workspaces or a Fabric Copilot capacity [10] |
| Testing Copilot on a trial capacity | Not supported [1][9] | Use a small paid F SKU |
| Accepting Copilot DAX without checking relationships | Wrong joins and time intelligence | Model first, then generate |
| Asking the same question again to "verify" | Cached answers within 24 hours [9] | Check against a known number |
| Prompts in German or French | Works best in English; multilingual use not officially supported [5][9] | Prompt in English, using the model's exact names |
| Cryptic table and column names | Copilot relies on metadata [8] | Rename before you blame Copilot |

## Limits to know (as of December 2026)

- Several experiences are still in preview: notebooks, warehouse, the new Dataflow Gen2 experience and web modeling [3][6][9].
- Prompts up to 10,000 characters in all Copilot surfaces in Power BI [9].
- Copilot in the warehouse sees only metadata and supports only English for natural language to SQL [8].
- Standalone and app-scoped Copilot in Power BI retire on January 15, 2027 [11][13].
- Not available in sovereign clouds; regions outside the US and EU Data Boundary need cross-geo processing [1].
- Consumption rates can change; Microsoft announces changes in release notes or the Fabric blog [4].

## FAQ

### What do I need to use Copilot in Microsoft Fabric?

A workspace on paid Fabric capacity (F2 or higher) or Power BI Premium (P1 or higher), the Copilot tenant settings enabled for you, and access to the workspace. Trial capacities do not work [1][2][9].

### Is Copilot in Fabric included in Power BI Pro?

No. "A Power BI Pro or Premium Per User (PPU) license alone isn't sufficient" [9]. Pro and PPU users can use Copilot if an admin assigns them to a Fabric Copilot capacity [10].

### How much capacity does Copilot in Fabric use?

It depends on tokens: 100 CU seconds per 1,000 input tokens, 400 per 1,000 output tokens and 10 per 1,000 cached input tokens, as of December 2026. A typical request with 2,000 input and 500 output tokens costs 400 CU seconds [4].

### Does Copilot in Fabric use my data to train AI models?

No. Microsoft states that your data is not used to train models and is not available to other customers, and Copilot only accesses data the current user is allowed to see [5].

### Can I turn on only some Copilot features in Fabric?

Not per feature. You control Copilot at workload level with tenant settings, security groups, delegated capacity settings and workspace assignment [2].

### Why does Copilot in Power BI give wrong answers?

Usually because the semantic model is not prepared: unclear names, missing descriptions or ambiguous relationships. Questions outside the model are answered from general knowledge [9]. Prepare the model and prompt with the exact names used in the report.

### Is Copilot in Fabric generally available?

Partly. Power BI, Data Factory, SQL database and Real-Time Intelligence experiences are generally available; notebooks and the Data Warehouse experience are in preview, as of December 2026 [3].

## Conclusion and next steps

Copilot in Microsoft Fabric is a set of workload assistants, not one product. It is good at drafts, explanations and syntax: Power Query steps, PySpark boilerplate, T-SQL and KQL from plain language, measure descriptions and report pages. It is weak where business meaning lives: joins, time logic and totals that depend on context. It costs capacity with every prompt, and it is only as good as your names, relationships and descriptions.

Next steps:

1. Check the four Copilot tenant settings and scope them to a pilot group.
2. Note your capacity baseline, then run a short pilot with real tasks and a review step.
3. Pick one semantic model your users ask questions about, and prepare it as shown in the next unit, [semantic model preparation for Copilot](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model-for-copilot/).
4. Decide whether a Fabric Copilot capacity fits your Pro users.

Go back to the previous unit on [Fabric Activator](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-activator-real-time/) for automated actions, or continue to [Fabric data agents](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-data-agents/). The full course overview is on the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, Microsoft Fabric and Power BI.

# Sources

1. What is Copilot in Fabric? (last updated June 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-fabric-overview (S)
2. Enable and configure Copilot in Microsoft Fabric (last updated August 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-enable-fabric (S)
3. Release status of AI and Copilot experiences in Fabric (last updated June 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-ai-feature-state (S)
4. Consumption rates and billing for Copilot in Fabric (last updated May 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-fabric-consumption (S)
5. Privacy, security, and responsible AI use of Copilot in Fabric (last updated June 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-privacy-security (S)
6. What is Copilot in Fabric in the Data Factory workload? (last updated October 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-factory/copilot-fabric-data-factory (S)
7. Overview of Copilot for Data Engineering and Data Science (preview) (last updated April 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-engineering/copilot-notebooks-overview (S)
8. What is Copilot in the Data Warehouse workload (preview)? (last updated September 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-warehouse/copilot (S)
9. Overview of Copilot for Power BI (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-introduction (S)
10. Fabric Copilot capacity (last updated October 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/fabric-copilot-capacity (S)
11. See what's new in the November 2026 Power BI update (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/fundamentals/whats-new (S)
12. Fabric data agent concepts (ms.date May 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent (S)
13. Microsoft Copilot in Power BI and Microsoft Fabric (preview) (last updated November 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/iq/connectors/copilot-power-bi-fabric (S)

Competitor pages seen in search results for the competitive analysis (not cited separately): Microsoft Learn Copilot in Fabric FAQ, the Learn training module "Enable Copilot in Microsoft Fabric", older `/fabric/get-started/` Copilot URLs.

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 18 "Copilot in Fabric and Power BI". Videos: I83-TMb1Dbw "Copilot for Microsoft Fabric: What It Is and How to Use It" (summary and German transcript in parts), fGsHFWHEDOU "Copilot in Microsoft Fabric: Clean, Transform and Model Data" (summary, transcript on the feedback loop), ktDZ_8iLMcE "Copilot vs Developer in Power BI: Modeling, DAX, Dashboards" (summary), N_dkwN_s9PQ "Power BI Copilot: What It Can Do and Where It Fails" (summary).
- Corrected in text: fGsHFWHEDOU claims feedback trains Copilot and that Copilot scans data on ingestion and suggests partitioning; not supported by [5] and not described in [1][6][7]. I83-TMb1Dbw's F2 minimum is correct; added P1 and default-on. N_dkwN_s9PQ's "answers vary between sessions" qualified by the 24-hour response cache in [9].
- Sources [1] to [8] and [10] read today as Microsoft Learn source files from raw.githubusercontent.com/MicrosoftDocs/fabric-docs (ms.date used as "last updated"); [9] read today with WebFetch (page shows last updated November 17, 2026). The powerbi-docs raw path returned 404.
- Our calculation, not from a source: the F2 request estimate (432 requests per day). The 6-week pilot is illustrative.
- Boundaries: model preparation for AI (descriptions, synonyms, Prepare data for AI, Fabric IQ) is unit 19; data agents unit 20; capacity sizing unit 6. Only linked.
- Volatile: release status per workload, retirement of standalone Copilot in Power BI (January 15, 2027 per [13]), consumption rates, tenant setting names. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summaries of four videos, parts of two German transcripts and 10 Microsoft Learn sources read today. No pre-written source article existed for this course.
- Internal links: course page (3x), units 17 (previous), 19 (next), 20, 6, 8, 9, 12, 13 (slugs from `artikel-slugs.txt`; written in parallel); entities copilot-in-fabric, fabric-tenant-settings, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,052.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Re-read [1] to [8] and [10] (fabric-docs source files) and [9] (WebFetch, last updated November 17, 2026). Confirmed: F2 or P1 minimum, no trial or free SKUs, default-on for paid capacities, the four tenant settings and delegated path, workload-level control only, token rates (100 / 10 / 400 CU seconds per 1,000 tokens) and the F64 example, release status per workload, Fabric Copilot capacity rules (F2 or P1, home region, one per user, precedence), no training on customer data, 30-day abuse retention removed, 24-hour cache, 10,000-character prompts.
- Fixed: data agents were called preview. The status page [3] still lists the Data Science row as preview, but the concept page [12] says generally available; text now states both, and data agents were removed from the preview list in the limits section.
- Added: retirement date for standalone and app-scoped Copilot in Power BI (January 2027; the notice says both "early" and "mid-January") and Microsoft 365 Copilot in Power BI default-on from December 8, 2026, from message center MC1546429 [11]. aka.ms/PBINov26 (linked from [9]) could not be fetched; the message center text was read through a public mirror. Replace with a Microsoft page when available.
- Parser check passed. Word count (H1 to end of conclusion): 4,099.

### Round B: critic/SEO/expert 2026-12-08

- Source [11] (third-party message center mirror) replaced with Microsoft Learn "What's new in the November 2026 Power BI update" (standalone Copilot support ends by the end of January 2027; app-scoped Copilot removed January 2027). Added [13] "Microsoft Copilot in Power BI and Microsoft Fabric (preview)": its tenant setting turns on by default and the standalone setting turns off on December 8, 2026. Product name corrected from "Microsoft 365 Copilot in Power BI".
- Expert: admin section now names this separate tenant setting. Pilot timeline fixed (baseline week 2, tasks weeks 3 to 5).
- SEO: keyword added to the cost H2. Prev/next links correct; course page linked twice. No overlap with units 19 and 20 beyond links.
- Parser check passed. Word count (H1 to end of conclusion): 4,162.
- Addendum 2026-12-08 (Power BI course Round A): [13] confirms standalone and App Copilot are fully retired on January 15, 2027 (re-enabling the old setting does not extend it). Date added in the Copilot in Power BI section and in the limits list. Word count: 4,181.
