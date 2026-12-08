# SEO metadata

| Field | Value |
|---|---|
| Meta title | Prepare a Semantic Model for Copilot: Prep Data for AI (54 characters) |
| Meta description | How to prepare a Power BI semantic model for Copilot and Fabric data agents: AI data schema, verified answers, AI instructions, descriptions and Fabric IQ. (155 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model-for-copilot/` |
| Main keyword | prepare semantic model for Copilot |
| Search intent | Practical how-to: "Copilot gives wrong or inconsistent answers on our Power BI and Fabric data. What do I change in the semantic model so it answers correctly?" Audience: Power BI model authors, Fabric analytics engineers and BI leads who roll out Copilot or data agents |
| Secondary keywords | Prep data for AI, Power BI AI data schema, Power BI verified answers, Power BI AI instructions, Approved for Copilot, Copilot hallucinations Power BI, Fabric IQ, Fabric ontology, Power BI Q&A retirement, semantic model descriptions |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,537 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Power BI prep data for AI semantic model Copilot" and "prepare semantic model for Copilot Power BI AI instructions verified answers guide". Page one is almost only Microsoft: the Learn articles for Prep data for AI and its three parts, the Prep data for AI FAQ, a Learn tutorial "Prepare your model for Copilot", two Learn training modules and the Power BI blog post that announced Prep data for AI in the service.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "Prep data for AI" plus the three feature pages | official steps, limits per feature | split across four pages, no order of work, no link to Fabric data agents or Fabric IQ |
| Learn "Prep data for AI FAQ" | best page on which feature affects which Copilot skill, indexing limits | FAQ format, no worked example |
| Learn training modules ("Prepare a semantic model for AI") | exercise with a sample model | course format, no decision help for real models, no Q&A retirement context |
| Power BI blog posts | announcement context | dated, feature news only |

**Gaps this article fills:** No single page connects model design, Prep data for AI, the Approved for Copilot setting, Fabric data agents and Fabric IQ ontology into one order of work. Few pages explain that the Fabric data agent ignores its own instructions when it writes DAX against a semantic model, or what the retirement of Power BI Q&A means for synonyms. This article gives a six-step workflow, a "which tool for which problem" table, a worked example and the limits as of December 2026.

---

# Prepare a Semantic Model for Copilot: Prep Data for AI, Descriptions and Fabric IQ

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** To prepare a semantic model for Copilot, first fix the model itself (star schema, explicit measures, clear names, descriptions). Then use **Prep data for AI** in Power BI Desktop or the Power BI service to set an **AI data schema**, create **verified answers** and write **AI instructions**, all stored on the semantic model [1][5]. Test, then mark the model **Approved for Copilot** [1]. Fabric data agents use the same metadata and Prep for AI settings when they generate DAX, so one good model serves both [6].

> **Key takeaways**
> - Copilot does not "understand" your business. It reads metadata: table, column and measure names, descriptions, relationships and the Prep for AI settings [5][6].
> - Prep data for AI has three parts: AI data schema (what Copilot may use), verified answers (trusted visuals for common questions) and AI instructions (business rules in plain language, up to 10,000 characters) [1][2][3][4].
> - All three are saved on the semantic model, not on a report, so every report and every Copilot experience on that model benefits [4][5].
> - The Fabric data agent's DAX generation tool ignores data agent instructions. Model-specific rules belong in Prep for AI [6].
> - Power BI Q&A is being retired. Microsoft points Q&A Setup users (synonyms, linguistic relationships) to Prep data for AI, as of December 2026 [9][3].
> - Fabric IQ adds an ontology layer above semantic models for cross-domain business concepts. Ontology is in preview as of December 2026 [7][8].

> **About this unit:** This is unit 19 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Copilot in Fabric and Power BI](https://www.m365.fm/learn/course/fabric-analytics-professional/copilot-in-microsoft-fabric/): what Copilot does in notebooks, Data Factory and reports. This unit is about the data underneath: how you make a semantic model ready so that Copilot and agents answer correctly. The next unit builds [Fabric data agents](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-data-agents/) on top of it.

## Why Copilot gives wrong answers on a model that looks fine

The two longer videos in this unit, "Why Copilot Hallucinates: Fix Your Fabric Data Model" and "Fabric Semantic Model for Copilot: Stop AI Hallucinations", make the same core point: Copilot is obedient, not confused. It does what the metadata tells it. If the metadata is vague, the answer is confidently wrong. Both videos are the same talk in two edits, so you can watch one of them.

Microsoft describes the mechanics plainly. When a Fabric data agent queries a semantic model, its DAX generation tool builds the query from "schema, metadata (synonyms, min and max values of numerical columns, report visual metadata, and more), context configured in Prep data for AI, and the conversation history" [6]. Copilot in Power BI works on the same kind of input [5]. Nothing in that list is your intention. Only what you wrote down counts.

Typical causes of wrong answers:

- **Several measures for one idea.** Total Sales, Sales Amount, Revenue and Net Sales all exist. A user asks for "sales last quarter" and gets Gross Sales while finance reports Net Sales. Microsoft uses exactly this example [6].
- **Technical names.** `TR_AMT`, `F_SLS` or `DIM_GEO_01` give the model no hint about meaning [6].
- **Several date columns.** Order Date, Ship Date and Due Date without guidance on which one is the default [6].
- **Implicit measures and wrong default summarization.** A numeric column such as unit price is summed because nobody set it to "Don't summarize" [6].
- **Flat or pivoted tables.** DAX is built for star schemas. Wide, denormalized tables make correct queries harder to generate [6].
- **Helper measures.** Measures built for report interactivity look like business metrics to an AI [6].

The videos also blame leaky medallion layers: duplicates or mixed currencies that pass Silver end up in Gold. That belongs to earlier units of this course. Here we start where the data lands in a semantic model.

## The preparation stack at a glance

Think of preparation as layers. Each layer fixes a different kind of error. Skipping a lower layer and patching it with instructions higher up is the most common mistake.

| Layer | What you do | Error it prevents | Where |
|---|---|---|---|
| 1. Model design | Star schema, explicit measures, correct summarization, remove unused objects | Wrong joins, wrong aggregations, slow answers | Power BI Desktop, Fabric |
| 2. Names and descriptions | Business names, descriptions on tables, columns, measures | Picking the wrong field | Model view |
| 3. AI data schema | Select the subset of tables, columns and measures AI may use | Ambiguity between similar fields | Prep data for AI > Simplify data schema [2] |
| 4. Verified answers | Link trigger phrases to a trusted visual | Wrong answer to a known, frequent question | Visual menu > Set up a verified answer [3] |
| 5. AI instructions | Business terms, defaults, rules in plain text | Misread business language | Prep data for AI > Add AI instructions [4] |
| 6. Approval and testing | Test, then mark Approved for Copilot | Unchecked models reaching users | Semantic model settings [1] |
| 7. Ontology (optional) | Business entities, relationships and rules across sources | Cross-domain questions no single model covers | Fabric IQ, preview [7][8] |

Microsoft's recommended order inside Prep data for AI matches: schema, verified answers, AI instructions, descriptions [5].

## Step 1: Fix the model before you touch AI settings

Microsoft's best practice guide for data agents on semantic models starts with performance, not AI: "Poor data agent performance often comes from a poorly designed semantic model, inefficient DAX measures, or a mix of the two" [6]. A bloated model "creates more noise for the DAX generation tool to parse, which can reduce response accuracy" [6].

Checklist for the model itself:

- [ ] Star schema with clear fact and dimension tables. Unpivot wide tables so that each row is one observation [6]. The star schema rules are covered in [unit 12 on star schema modeling](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-star-schema-modeling/).
- [ ] Explicit DAX measures for every number users will ask about. Do not rely on implicit measures [6].
- [ ] Correct default summarization on numeric columns (Sum, Average, None) [6].
- [ ] One measure per business concept. Consolidate duplicates or name the difference clearly [6].
- [ ] Remove unused columns and tables. Hide helper objects and keep them out of the AI schema.
- [ ] One marked date table, and a clear default date column for each fact.

Microsoft suggests running the Best Practice Analyzer and the memory analyzer from a Fabric notebook to find wrong data types, unneeded and high-cardinality columns and inefficient DAX [6] (see [Semantic Link Labs](https://www.m365.fm/entity/semantic-link-labs/)). The same rules apply to [Direct Lake](https://www.m365.fm/entity/direct-lake/) models.

## Step 2: Names and descriptions

Names are the strongest signal. Microsoft's guidance is blunt: use "'Total Revenue' instead of 'TR_AMT' or 'Sales Region' instead of 'DIM_GEO_01'" [6]. If you cannot rename objects because reports depend on them, use descriptions and AI instructions to carry the meaning [6].

Descriptions are the fourth preparation feature in the Prep data for AI FAQ. Today Copilot uses them "only in Data Analysis Expressions (DAX) queries and search capabilities", and Microsoft says they will "play a larger role in future capabilities" [5]. For Fabric data agents, Microsoft recommends adding descriptions to tables, columns and measures so the LLM understands the purpose of each object in the AI data schema [6].

What a useful description contains:

| Object | Weak description | Useful description |
|---|---|---|
| Measure Net Sales | "Net sales" | "Sales in USD after discounts and returns, excluding canceled orders. Default measure for 'sales' and 'revenue'." |
| Column Order Date | "Date of order" | "Date the customer placed the order. Default date for all sales analysis." |
| Table Partners | "Partner table" | "One row per reseller partner. Not end customers." |

## Step 3: Set the AI data schema

The AI data schema is a focused subset of your model that Copilot should use. Steps [2]:

1. In Power BI Desktop, select **Prep data for AI** on the **Home** ribbon. In the Power BI service, open the semantic model and select **Prep data for AI** on the ribbon.
2. Go to the **Simplify data schema** tab.
3. Select the fields Copilot should use. Prioritize clean columns with limited ambiguity.
4. Select **Apply**.

Rules to know before you rely on it, all from Microsoft's page [2]:

- Fields hidden in the model are excluded automatically the first time you set up the schema. Afterwards, the selection is independent of visibility.
- The schema only affects Copilot capabilities that read the model schema. Report summaries and answers from the report page do not use it.
- Creating a report page, searching for data and writing DAX queries with Copilot use the whole model and ignore the AI data schema.
- You can select hierarchies, but not single hierarchy levels.
- Relationships still work: if one field of a related pair is in the schema, Copilot can still use the relationship.
- Consumers cannot see the schema, and end users cannot switch it off.

For Fabric data agents, Microsoft adds two tips: select the same tables in the data agent that you defined in the AI data schema, and include dependent objects. If Total Revenue references two other measures, include those too [6]. The `get_measure_dependencies` function in Semantic Link Labs lists them [6].

One more limit from the FAQ: if a model schema is too large, Copilot reduces it on its own. You see this as an "AgentSchemaReduced" warning in Copilot diagnostics [5]. A focused AI data schema keeps that decision with you.

## Step 4: Create verified answers

A verified answer links trigger phrases to a visual you trust. When a user asks a matching or similar question, Copilot returns that visual [5]. Steps [3]:

1. Select a visual. In Desktop, open the three-dot menu on the visual header and select **Set up a verified answer**. In the service, do the same in edit mode.
2. Add trigger phrases, your own or Copilot-generated suggestions.
3. Add filters for flexible slicing with the **filter** icon.
4. Select **Available to users** and apply the filters you want.
5. Select **Apply** to save to the model.

Limits as of December 2026 [3]:

| Item | Limit or rule |
|---|---|
| Trigger phrases | up to 15 per verified answer; Microsoft recommends five to seven |
| User-adjustable filters | up to three; limit of 10 filter permutations |
| Filters that can be offered | only filters with no applied value (for example Region set to All) |
| Not supported | relative date filters such as YTD, slicers, report measures, custom visuals, text boxes, AI visuals, decomposition tree and others |
| Hidden fields | verified answers do not work if fields are hidden |
| RLS and OLS | not fully supported; protected answers are usually not matched or returned |

Microsoft says that during preview you should not rely on verified answers as a security feature [3]. Keep row-level security in the model, as covered in [unit 14 on row-level security](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-row-level-security/).

For Fabric data agents, verified answers work differently. The agent does not return the Power BI visual. It uses the trigger questions and the visual's properties (columns, measures, filters) to steer DAX generation [6]. Because they are stored on the model, they help every agent that uses the model [6]. Example queries are not supported for semantic model sources in data agents. Verified answers are the substitute [6].

Write triggers as complete questions, not fragments. "What is the sales performance by territory?" matches better than "territory sales" [6].

## Step 5: Write AI instructions

AI instructions are plain-language rules on the model. They clarify business logic, map user terms to fields and tell Copilot how to analyze certain data [5]. Open them via **Prep data for AI** > **Add AI instructions** [6].

Facts as of December 2026 [4]:

- Limit of 10,000 characters.
- Saved on the semantic model, not on a report.
- Apply in every Copilot experience that uses the model after you publish or save in the service. They do not affect general conversations with Copilot.
- Consumers cannot see them and cannot switch them off.
- The LLM interprets them. "There's no guarantee that the LLM will exactly follow instructions."
- They cannot switch off Copilot features, set personas or change visuals and themes.

A structure that works, adapted from Microsoft's example [4]:

```
Metrics
- "Sales" or "revenue" without a qualifier means [Net Sales].
- [Net Sales] is in USD after discounts and returns, excluding canceled orders.
- For margin %, use [Gross Margin %], never an average of row-level margins.

Dates
- Use 'Date'[Date] (order date) for sales unless the user asks for another date.
- The fiscal year starts July 1 and is named for the year it ends.

Ambiguity
- If "performance" could mean sales, growth or margin, ask which measure.

Terminology
- "Top sellers" are the three partners with the highest [Net Sales].
- 'Orders'[customid] does not identify customers. Use 'Revenue'[accountid].
```

The FAQ adds a boundary: you cannot define one term in two ways for different groups in one model [5].

**Important for data agents:** "The DAX generation tool ignores any instructions you add at the data agent level for DAX query generation" [6]. Microsoft's guidance is to keep all semantic model instructions in Prep for AI and to use data agent instructions only for cross-source routing, formatting and tone [6]. The videos in this unit present data source instructions and agent instructions as the main levers. For semantic model sources, that is out of date: the lever is Prep for AI on the model.

## Step 6: Test, approve and watch the timing

### Test in Desktop

To test instructions in Power BI Desktop, open the Copilot pane, use the skill picker and choose **Answers questions about the data**, ask questions that hit your rules, and close and reopen the pane after every change [4]. For the AI data schema, ask a question about a field that is not in the schema. Copilot should not answer it [2].

For Fabric data agents, check the generated DAX in each response. If it is wrong, decide whether the model, the schema, a verified answer or an instruction needs to change [6].

### Mark the model Approved for Copilot

When the model is ready, open its settings in the Power BI service, expand **Approved for Copilot**, select the box and select **Apply** [1]. The setting used to be called "prepped for AI" [1]. When a model is approved, the standalone Copilot experience "doesn't apply any friction treatment to answers from that model" [1]. You cannot mark a report, dashboard or app as approved, only the model [1].

### Plan for delays

| What | Typical delay |
|---|---|
| Prep data for AI edits | a few minutes; reopen the Copilot pane in Desktop [1] |
| Approved for Copilot | usually within an hour, up to 24 hours for models with many reports [1] |
| After deployment | refresh the model in the service; DirectQuery and Direct Lake sync only once a day [1] |
| Value index (Import) | after publish or refresh, if Copilot or Q&A was used in the last 14 days [5] |
| Value index (DirectQuery, Direct Lake) | after publish, or when older than 24 hours and used in the last 14 days [5] |

The value index lets Copilot match words like "Contoso" to column values. It covers text columns only, up to five million values or 1,000 model entities, and skips columns hidden in the AI schema [5].

## Which tool for which problem

The FAQ maps each preparation feature to the Copilot skills it affects [5]. Condensed:

| Copilot skill | AI data schema | Verified answers | AI instructions | Descriptions |
|---|---|---|---|---|
| Summarize a report | No | No | Yes | No |
| Question about visuals on the report | No | Yes | Yes | No |
| Question about the semantic model | Yes | Yes | Yes | No |
| Create a report page | No | No | Yes | No |
| Search | No | Yes | No | Yes |
| DAX query | No | No | Yes | Yes |

And by problem:

| Problem you see | First tool to use |
|---|---|
| Copilot picks the wrong one of several similar measures | AI data schema, then a description |
| A frequent management question gets a different answer each time | Verified answer |
| Users say "closers" but the field is "Sellers" | AI instructions (alternative name) [5] |
| "High performer" or "busy season" is not understood | AI instructions with the definition [5] |
| A data agent ignores your agent-level rule on a semantic model | Move the rule into Prep for AI [6] |

## What happens to synonyms and Q&A

Many models carry years of Q&A work: synonyms, linguistic relationships and "teach Q&A" entries. The videos recommend synonyms as "elastic vocabulary". That advice is ageing. Microsoft announced in December 2025 that Q&A experiences and Q&A Setup will be fully retired from Power BI Desktop and the service, with December 2026 as the retirement date [9]. The blog names synonyms, linguistic relationships, row labels, hide from Q&A, teach Q&A, review questions and suggest questions as Q&A Setup tooling and points users to Prep data for AI as the replacement [9]. The verified answers page now says "Q&A experiences are going away in February 2027" [3], so check the current date in your tenant's message center.

Two practical consequences, as of December 2026:

- Move business vocabulary from synonyms into AI instructions ("When a user says closers, they mean [Sellers]") and into descriptions. The blog does not describe an automatic migration of synonyms [9].
- Keep the Q&A setting on the model for now. The Prep data for AI page says you must enable Q&A on the semantic model [1], and the value index used by advanced DAX generation currently depends on it, with a replacement setting announced [6].

## Fabric IQ and ontology: when one semantic model is not enough

The third video, "Microsoft Fabric IQ: The Missing Layer for AI Business Context", introduces the layer above the model. Microsoft describes Fabric IQ as part of Microsoft IQ, next to Work IQ, Foundry IQ and Web IQ, providing "context on the state of your business" [7]. It has three layers: unified data with OneLake, business intelligence with Power BI semantic models, and operational intelligence with ontologies [7].

An ontology (preview) is "a shared, machine-understandable representation of your business" with entity types, properties, relationships, rules and metrics, bound to live data [7]. What matters for this unit:

- You can generate an ontology from an existing semantic model. Tables, relationships, calculated columns and DAX measures carry over. Measures become **metrics**, and the semantic model stays the owner of the DAX expression [8].
- **Rules** capture business logic in natural language once, so you do not copy the same instructions into every agent and prompt [8].
- The ontology does not store or query data itself. Agents use it as context and run queries against the bound sources [8].
- The old ontology experience retires on January 31, 2027 [8].

When to stay with a semantic model and when to add an ontology:

| Situation | Recommendation |
|---|---|
| One business domain, one well-built model | Prep data for AI is enough |
| Questions that cross domains (order, shipment, sensor, breach) | Consider an ontology [7] |
| The same business rules repeated in many agents | Consider ontology rules [8] |
| Model still has duplicate measures and unclear names | Fix the model first; an ontology generated from it inherits the confusion |

In the Power BI service, report viewers can also turn on Fabric IQ in the Copilot pane for multistep answers. While it is on, Copilot does not return verified answers [3][12]. Fabric IQ reuses the semantic model, so steps 1 to 5 still apply. Ontology as a data agent source is covered in the next unit.

## Worked example: a sales model before and after

**Starting point.** A sales semantic model with 14 tables. The finance director asks Copilot "What were sales last quarter in the West?" and gets three different numbers over a week. A look at the model shows four sales measures (Gross Sales, Net Sales, Sales Amount, Revenue), a Territory column in both Products and Geography, three date columns on the fact table and twelve helper measures for bookmarks.

**Step 1, model.** Sales Amount and Revenue duplicate Gross Sales and are removed. Unit Price is set to "Don't summarize". Order Date becomes the active relationship to the date table.

**Step 2, names and descriptions.** Territory in Products is renamed Product Line. Net Sales gets the description "Default measure for sales and revenue. USD after discounts and returns."

**Step 3, schema.** The AI data schema includes the fact table, Date, Customer, Geography and Product, plus Net Sales, Gross Sales, Gross Margin % and Units. Helper measures and staging tables are out.

**Step 4, verified answers.** The quarterly regional sales visual becomes a verified answer with six triggers, such as "What were net sales by region last quarter?" and "How are sales distributed across regions?". Region is an adjustable filter.

**Step 5, instructions.** About 1,200 characters: the sales default, fiscal year, "top performer means 110% of quota or more", and "ask which measure when the user says performance".

**Step 6, test and approve.** Ten test questions run in Desktop, the generated DAX is checked in a data agent draft, and the model is marked Approved for Copilot. The director's question now gets the same answer each time, matching the finance report.

The example is illustrative. It shows the order of work, not a guaranteed outcome. Microsoft says plainly that AI behavior is nondeterministic and no setting can ensure a specific output [1].

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Writing long instructions to hide model problems | Instructions are not guaranteed to be followed; complex instructions add latency [4][6] | Fix the model first |
| Putting semantic model rules into data agent instructions | The DAX tool ignores them [6] | Use Prep for AI AI instructions |
| Instructions that contradict verified answers | Unpredictable behavior [6] | Review both together |
| Treating verified answers as security | RLS and OLS not fully supported [3] | Enforce security in the model |
| Approving a model before testing | Removes the friction warning in standalone Copilot [1] | Test, then approve |
| Building an ontology on a messy model | Confusion is copied into metrics [8] | Clean the model, then generate |

## Limits, licensing and status (as of December 2026)

- **Capacity and cost:** Testing needs Copilot, which runs only on a paid F2 or higher or a P SKU capacity [10]. Every test prompt is billed in tokens [11]. Requirements and rates are in unit 18; sizing is in [unit 6 on Fabric pricing and capacity](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/).
- **Status:** The Prep data for AI page carries a preview label [1]. The verified answers page refers to preview for its RLS and OLS behavior [3]. Ontology and the IQ workload are in preview [7][8].
- **Permissions:** Creating verified answers needs authoring permission on the model and a Copilot-enabled workspace [1]. Fabric data agents need only Read on the model to query it, but Prep for AI changes need Build or Write [6].
- **Connection types in Desktop:** Import, DirectQuery and composite (local). In the service, all model types can use Prep data for AI [1].

## FAQ

### Where do I find Prep data for AI in Power BI?

In Power BI Desktop, it is the **Prep data for AI** button on the Home ribbon. In the Power BI service, open the semantic model and select the same button on the ribbon [1]. Authoring works in both places, and consumption works everywhere Copilot exists [1].

### Are AI instructions set on the report or the semantic model?

On the semantic model. Instructions, schemas, verified answers and descriptions cannot be set per report today [4][5]. Every report built on the model shares them.

### How long can Power BI AI instructions be?

Up to 10,000 characters [4]. Keep them short and specific. Microsoft warns that complex or conflicting instructions are less effective and can add latency [6].

### Does a Fabric data agent use Prep for AI settings?

Yes. Its DAX generation tool uses the model metadata and Prep for AI configuration, and it ignores instructions written at the data agent level for DAX generation [6]. Verified answers guide the generated DAX instead of returning the visual [6].

### What replaces Power BI Q&A synonyms?

Microsoft points Q&A Setup users to Prep data for AI [9]. In practice, move synonyms into AI instructions and descriptions. Microsoft announced the Q&A retirement for December 2026 [9]; one Learn page now says February 2027 [3].

### What does Approved for Copilot do?

It marks a semantic model as ready. The standalone Copilot experience then shows answers from that model without its friction treatment [1]. It can take up to 24 hours to apply for models with many reports [1].

### Do I need Fabric IQ to use Copilot well?

No. A well-prepared semantic model is enough for one domain. Fabric IQ ontology (preview) helps when questions cross several domains or when you want shared business rules for many agents [7][8].

## Conclusion and next steps

Copilot and Fabric data agents are only as precise as the semantic model under them. The work is not glamorous: consolidate measures, rename fields, write descriptions, set a focused AI data schema, add verified answers for the questions management asks every week, and capture business rules in AI instructions. Then test, check the DAX, and only then mark the model Approved for Copilot. Do the steps in this order, because each layer relies on the one below it.

Next steps:

1. Pick the one model your users ask most about and run the checklist in step 1.
2. Set the AI data schema and five verified answers for the top questions.
3. Move old Q&A synonyms into AI instructions before Q&A retires.
4. Continue with the last unit of the course, [Fabric data agents](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-data-agents/), where this model becomes a data source for natural-language questions in Fabric, Microsoft 365 Copilot and Copilot Studio.
5. Review the modeling basics in [unit 10 on the Fabric semantic model](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model/) if step 1 showed gaps, or return to the [course overview](https://www.m365.fm/learn/course/fabric-analytics-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, Power BI and Microsoft Fabric.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Fabric pages were read from their Microsoft Learn source files (MicrosoftDocs/fabric-docs on GitHub); Power BI pages were read with WebFetch. "Last updated" dates as shown where available.

1. Prep data for AI (Preview) in Power BI (last updated May 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai (S)
2. Set an AI data schema (last updated May 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai-data-schema (S)
3. Verified answers in Prep data for AI (last updated September 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai-verified-answers (S)
4. AI instructions in Prep data for AI (last updated September 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai-instructions (S)
5. Prep data for AI FAQ (last updated July 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai-faq (S)
6. Semantic model best practices for data agent. Microsoft Learn (Fabric). https://learn.microsoft.com/en-us/fabric/data-science/semantic-model-best-practices (S)
7. What is Fabric IQ? (ms.date July 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/iq/overview (S)
8. What is ontology (preview)? (ms.date October 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/iq/ontology/overview (S)
9. Deprecating Power BI Q&A (announced December 2025). Microsoft Power BI Blog. https://powerbi.microsoft.com/blog/deprecating-power-bi-qa (S)
10. Overview of Copilot in Fabric (ms.date June 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-fabric-overview (S)
11. Copilot consumption in Fabric (ms.date May 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-fabric-consumption (S)
12. Ask Copilot questions about your data (last updated September 29, 2026), section "Enhanced data question answering with Fabric IQ". Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-ask-data-question (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Learn tutorial "Prepare your model for Copilot", Learn training modules "Prepare a semantic model for AI" and "Get your data ready for AI usage in Power BI", Power BI blog "Prep your data for AI now in the Power BI service".

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 19 "Prepare data for AI". Videos: TDGdMlmhgOM "Why Copilot Hallucinates: Fix Your Fabric Data Model" (23:39) and YPOug_TJlSs "Fabric Semantic Model for Copilot: Stop AI Hallucinations" (23:39), two edits of the same talk (English summaries and part of the German transcript of YPOug_TJlSs read); bANAvO5Jhq0 "Microsoft Fabric IQ: The Missing Layer for AI Business Context" (14:28; no summary or transcript available, referenced by title only).
- Flagged video statements: synonyms recommended as the main vocabulary tool (Q&A Setup tooling is being retired [9]); data source and agent instructions presented as the main lever (for semantic model sources the data agent's DAX tool ignores agent instructions [6]); "Fabric Toolbox 2025" wording kept out.
- Q&A retirement date conflict: blog [9] and [6] say December 2026; verified answers page [3] says February 2027. Both stated in text. Recheck in January 2027.
- [1] says Q&A must be enabled on the model; kept as is with the note that a replacement setting is announced [6].
- The verified answers page [3] notes that Copilot does not return verified answers when Fabric IQ is enabled; resolved in Round A: this is the Fabric IQ toggle in the report Copilot pane [12], now stated in the Fabric IQ section.
- Boundaries: Copilot features per workload are in unit 18; data agent setup, sharing and consumption in unit 20; star schema in unit 12; RLS in unit 14. Not repeated here.
- Our recommendation, not from a source: the layer table, the problem-to-tool table, the ontology decision table, the worked example (illustrative), the common mistakes table.
- Volatile: preview labels, Q&A retirement date, indexing limits, CU rates, ontology status.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English video summaries, part of the German transcript of YPOug_TJlSs and 11 sources opened today (10 Microsoft Learn, 1 Power BI blog). No pre-written source article existed for this course.
- Internal links: course page (3x), units 18 (previous), 20 (next), 6, 10, 12, 14 (slugs from `artikel-slugs.txt`, written in parallel); entities semantic-link-labs, direct-lake, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,559.
- No exam codes, no certification names, no em dashes, no YouTube links.
- Fabric pages read from the raw GitHub source files because learn.microsoft.com blocks curl; Power BI pages via WebFetch (stored copies dated November 14 to December 6, 2026).

### Round A: fact check 2026-12-08

- Re-read [3], [6], [7], [8], [9], [10], [11] and opened [12]. Confirmed: verified answer limits (15 triggers, five to seven recommended, three filters, 10 permutations), preview note on RLS and OLS, DAX tool ignores agent instructions, value index depends on the Q&A setting with a replacement announced, Fabric IQ as part of Microsoft IQ with three layers, ontology and IQ workload in preview, metrics from DAX measures, old ontology experience retiring January 31, 2027, Copilot F2 or P SKU and default-on, token rates.
- Q&A retirement: blog [9] says December 2026; message center MC1218421 (January 2026) says fully retired by the end of December 2026; [6] says December 2026; the verified answers page [3] says February 2027. Text keeps both dates and the advice to check the message center. No change.
- Added: Fabric IQ toggle in the report Copilot pane turns off verified answers [3][12]; resolves the open note from Round 1.
- Parser check passed. Word count (H1 to end of conclusion): 4,590.

### Round B: critic/SEO/expert 2026-12-08

- Removed repetition of unit 18: the capacity and token-rate bullets in the limits section are now one short bullet that points to unit 18 and unit 6 (sources [10] and [11] still cited).
- SEO: meta title count corrected to 54, description to 155 characters. Short answer answers the how-to intent before the first H2. Prev (unit 18) and next (unit 20) links correct; course page linked twice.
- Expert: no factual corrections needed.
- Parser check passed. Word count (H1 to end of conclusion): 4,537.
