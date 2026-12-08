# SEO metadata

| Field | Value |
|---|---|
| Meta title | Optimize a Power BI Semantic Model for Copilot (46 characters) |
| Meta description | A report author's checklist for Power BI Desktop: names, 200-character descriptions, measures, dates and tests that make Copilot answer correctly. (146 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-model-for-copilot/` |
| Main keyword | optimize semantic model for Copilot in Power BI |
| Search intent | Practical how-to for report authors: "I build reports in Power BI Desktop. What exactly do I change in my model, field by field, so that Copilot picks the right numbers, and how do I prove it works before I publish?" |
| Secondary keywords | Power BI semantic model for Copilot, Copilot measure descriptions, Power BI Copilot descriptions 200 characters, Copilot wrong answers Power BI, test Copilot in Power BI Desktop, Copilot diagnostics Power BI, Q&A synonyms to AI instructions, calculation groups Copilot |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,594 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "optimize Power BI semantic model for Copilot descriptions synonyms" and "Power BI semantic model for Copilot". Page one is dominated by Microsoft Learn ("Optimize your semantic model for Copilot in Power BI", "Use Copilot with semantic models in Power BI", the Fabric training module "Prepare a semantic model for AI"), followed by Fabric community blog posts and a DZone article on Copilot accuracy.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "Optimize your semantic model for Copilot" (last updated September 29, 2026) | concrete naming, measure and date rules, the 200-character description rule, a troubleshooting table | written as a reference list; no order of work in Desktop, no test plan, no hand-off to the person who owns Prep data for AI |
| Learn "Use Copilot with semantic models" | what Copilot does in Desktop, DAX query view, risks | concept page, no checklist |
| Fabric training module "Prepare a semantic model for AI" | exercise with a sample model | engineering angle (gold layer), little on report authors' daily work |
| Community blog posts, DZone | practical tips | partly outdated (synonyms as main lever), no sources for limits |

**Gaps this article fills:** The Microsoft pages say what a good model looks like, but not how a report author gets there in Power BI Desktop, in which order, and how to test it with a written question list. This article gives a field-by-field Model view pass, the description rules that actually reach Copilot, a 20-question test plan with diagnostics, and a clear split between the author's work and the Prep data for AI layer that the sister article in the Fabric course covers in depth.

---

# Optimize a Semantic Model for Copilot in Power BI: The Report Author's Checklist

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** To optimize a semantic model for Copilot in Power BI, work through Model view in Power BI Desktop before you touch any AI setting: rename technical tables and columns, build reviewed measures for every number people ask about, set data types and formats, separate date columns by meaning and write descriptions whose first 200 characters carry the business meaning, because that is all Copilot reads [1]. Then test with a written list of business questions in the Copilot pane, check the diagnostics, and only after that add Prep data for AI settings on top [1][4].

> **Key takeaways**
> - Microsoft says it directly: "additional instructions can't correct inaccurate relationships or inappropriate aggregations" [1]. Model fixes come first.
> - Copilot uses only the first 200 characters of a description for measures, tables, columns and calculation group columns [1]. Lead with meaning, unit and exclusions.
> - Calculation items are not in the model metadata. Explain them in the description of the calculation group column [1].
> - In Power BI Desktop, Copilot can write measure descriptions for you with **Create with Copilot**, but they do not update when the measure changes [3].
> - Hidden fields, hidden pages and private tables are excluded from grounding when users ask data questions [2]. Hiding is a real lever.
> - Q&A synonyms are part of the Q&A Setup tooling Microsoft is retiring. Move business vocabulary into AI instructions, as of December 2026 [7][6].

> **About this unit:** This is unit 19 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Copilot in Power BI](https://www.m365.fm/learn/course/power-bi-reporting-professional/copilot-in-power-bi/): what Copilot does for report users and authors. This unit is about the model under the reports, seen from the author's desk in Power BI Desktop. The last unit of the course turns [Business Central telemetry into Power BI reports](https://www.m365.fm/learn/course/power-bi-reporting-professional/business-central-telemetry-power-bi/).

## Who does what: the author's layer and the AI layer

Preparing a model for Copilot has two layers. The first layer is the model itself: tables, relationships, measures, names, data types, formats and descriptions. That is the daily work of the report author who owns the `.pbix` or PBIP project. The second layer is **Prep data for AI**: the AI data schema, verified answers and AI instructions that sit on top of the model [4].

The sister article in our Fabric course, [Prepare a Semantic Model for Copilot](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model-for-copilot/), walks through the second layer in full: the three Prep data for AI features, their limits, the Approved for Copilot setting, Fabric data agents and Fabric IQ. This unit does not repeat that. It stays with the first layer, because that is where most wrong answers start, and it is the layer a report author can fix without anyone else's permission.

Microsoft warns that without preparation, "Copilot mainly produces low-quality and inaccurate outputs that might be incorrect or even misleading" [2]. A typical split of the work:

| Task | Who usually owns it | Where |
|---|---|---|
| Names, data types, formats, hierarchies | Report author or model author | Power BI Desktop, Model view |
| Measures and KPI definitions | Model author with the business owner | Desktop, DAX query view, Model view |
| Descriptions | Model author (Copilot can draft) | Model view, Properties pane |
| Hiding helper objects | Model author | Model view |
| Test question list and results | Report author with the business owner | Copilot pane in Desktop |
| AI data schema, verified answers, AI instructions | Model owner or BI lead | Prep data for AI [4] |
| Approved for Copilot | Model owner in the service | Semantic model settings [4] |

## What the videos in this unit get right, and what has changed

"Fabric Semantic Model for Copilot: Stop AI Hallucinations" makes the central point well: Copilot pattern-matches on your metadata, so a flawed schema produces confident fiction. Two parts have aged: it presents synonyms as a main vocabulary tool, and Microsoft is retiring the Q&A Setup tooling that holds synonyms [7]; and it centers on data agent instructions, which the Fabric sister article corrects for semantic model sources.

"Copilot in Microsoft Fabric: Clean, Transform and Model Data" shows Copilot suggesting DAX measures and visuals and closes with a feedback loop that "trains Copilot". Treat that framing with care. Microsoft's documentation describes Copilot output as nondeterministic and says the model "isn't guaranteed to produce a correct answer, or the same answer with the same prompt, model, and data" [2]. What reliably changes answers in your tenant is the metadata you edit: names, measures, descriptions and the Prep data for AI settings [1][4].

"Copilot for Microsoft Fabric: What It Is and How to Use It" gets the capacity requirement right: paid F2 or higher. For Desktop authors: Desktop has to consume Copilot from a workspace on a paid Fabric capacity (F2 or higher) or a Power BI Premium capacity (P1 or higher), while the model you work on can still live in a Pro or Premium Per User workspace [2]. Trial SKUs are not supported [1].

## Step 1: Write the questions before you fix anything

Microsoft recommends choosing a focused scenario and listing the common questions, and for each one defining "the expected measure, grouping, date basis, filters, and validated result" [1]. Include vague questions like "How are sales performing?" and decide whether Copilot should use a default measure or ask back [1]. Start with totals, comparisons, rankings and trends [1].

A practical format is a small table you keep next to the PBIP project:

| # | Question as a user would type it | Expected measure | Grouping | Date basis | Expected result (validated) |
|---|---|---|---|---|---|
| 1 | What were net sales last quarter? | [Net Sales] | none | Order Date, fiscal quarter | 4.82 M USD |
| 2 | Which five products sold best this year? | [Net Sales] | Product | Order Date, fiscal YTD | list from finance report |
| 3 | How many orders did we ship in October? | [Order Count] | none | Ship Date | 12,410 |
| 4 | How are sales performing? | ask back or [Net Sales] vs PY | none | Order Date | defined default |
| 5 | What is our gross margin by region? | [Gross Margin %] | Region | Order Date | from finance report |

Twenty questions are a good size. They become your regression test after every model change.

If you cannot name the expected measure for a question, the model has no single answer for it, and Copilot cannot invent one reliably.

## Step 2: The Model view pass, field by field

Open Model view in Power BI Desktop and work through the model in this order. Each item comes from Microsoft's optimization guidance [1] unless noted otherwise.

### Tables: what does one row mean?

- Name fact tables so that the grain is obvious. Microsoft's example is a `FactSales` table with one row per order line [1]. In a report-facing model, a plain business name like `Sales` with a description "One row per order line" works better than a prefix.
- Give dimension tables the descriptive attributes users ask about: product name, category, brand, customer name, city, segment [1].
- Build hierarchies users expect, such as Year > Quarter > Month > Day and Country/Region > State > City [1].

If your model is still one wide table, fix that first with [unit 6 on the star schema](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-star-schema/).

### Relationships: active, inactive, cardinality

Microsoft asks for relationships that are clearly defined and logical, with clear cardinality and a clear active or inactive state [1]. Its example is a many-to-one relationship from `Sales` to `Date` that is active, with role-playing relationships marked inactive where appropriate [1]. For Copilot, the active path is the default path. If Order Date is active and Ship Date is inactive, "sales last month" means order month unless a measure says otherwise.

The relationship rules themselves are in [unit 7 on relationships](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-relationships/).

### Columns: names, types, values

- **Names:** "Make column names unambiguous and self-explanatory." Rename `ProdID` to `Product ID` and `CustNo` to `Customer Number` [1].
- **Data types:** keep them consistent across tables. Amounts as Decimal Number, dates as Date, keys as Whole Number [1].
- **Values:** standardize casing, for example `Open`, `Closed`, `Pending` and not a mix of `open` and `CLOSED` [1]. This is Power Query work, covered in [unit 2 on Power Query](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-query-explained/).
- **Keys:** each row in a customer dimension needs a unique, nonblank customer key [1].

Our advice: do renames in one batch, with a version in Git before and after (see [unit 16 on PBIP and Git](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-pbip-git/)), and check which other reports use the model first.

### Dates: one meaning per column

"Distinguish dates with different business meanings," Microsoft writes, with Order Date and Shipment Date as the example [1]. Document whether a period is fiscal or calendar and when the fiscal year starts, and add explicit fiscal period columns instead of relying only on labels like `Q1` [1]. A column named `Quarter` with values `Q1` to `Q4` is ambiguous for a company whose fiscal year starts in July. A column `Fiscal Quarter` with values like `FY27 Q2` is not.

### Measures: one reviewed measure per business question

This is the biggest lever for report authors. Copilot can create ad hoc calculations, but Microsoft says frequently used or business-critical calculations should be reviewed measures in the model [1]. The rules in detail [1]:

| Rule | Example from Microsoft's guidance |
|---|---|
| Readable names | `Average Customer Rating`, not `AvgRating` |
| Predefined business logic | `[Net Sales]` with approved handling of returns, discounts and canceled orders |
| Ratios from approved measures | `[Gross Margin %]` = approved gross margin divided by approved net sales, not an average of row-level percentages |
| Separate counts | `[Order Count]` separate from `[Order Line Count]` |
| Balances at a point in time | an ending inventory measure, not a sum of daily snapshots |
| Display formats | currency for money, percentage for ratios, whole numbers for counts |
| Predefined KPIs | ROI, CAC, LTV as measures with DIVIDE |

Two consequences. Measures built only for report tricks (bookmark toggles, dynamic titles, formatting helpers) look like business metrics to an AI, so hide them in a display folder. And if three measures mean almost the same thing, pick the default and delete or clearly rename the others. The difference between measures and calculated columns is the topic of [unit 9](https://www.m365.fm/learn/course/power-bi-reporting-professional/calculated-columns-vs-measures/).

### Hide what users should not ask about

Hidden fields, hidden pages and private tables are excluded from grounding when users ask data questions [2]. That makes hiding a real control. Hide surrogate keys, sort-order columns, technical flags, staging tables and helper measures.

There is one exception to remember. In DAX query view, hidden objects are included unless you use a live connection to a shared model [2]. So hiding protects your end users' Copilot answers, not the author's DAX query experience.

Hiding is not security. If a user must not see a row or a column, use row-level or object-level security ([unit 15](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-row-level-security/)); Microsoft lists security roles as part of a Copilot-ready model too [1].

## Step 3: Descriptions that actually reach Copilot

Three facts decide how to write descriptions.

**Only the first 200 characters count.** "Copilot uses only the first 200 characters" of a description, for measures, tables, columns and calculation group columns [1]. Anything after that is for humans. Start with the business meaning, then the unit, then the key exclusions [1].

**Descriptions do not drive every Copilot skill today.** The Prep data for AI FAQ says Copilot uses descriptions in DAX queries and search, and that they will play a larger role later [6]. They do not yet change report summaries or answers about visuals [6]. Write them anyway: Microsoft says that "all semantic models benefit from adding descriptions to tables, columns, and measures" [2], and the same descriptions help every human who opens the model.

**Calculation items are invisible.** "The model metadata doesn't include calculation items" [1]. If your model has a time intelligence calculation group with items like MTD, YTD and PY, Copilot does not see them unless you explain them in the description of the calculation group column [1]. Microsoft's example: "Use with measures and date table for Current: current value, MTD: month to date, QTD: quarter to date, YTD: year to date, PY: prior year, PY MTD, PY QTD, YOY: year over year change, YOY%: YOY as a %." [1]. Calculation groups themselves are covered in [unit 11](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-calculation-groups/).

### A description template that fits in 200 characters

| Part | Example for [Net Sales] | Characters |
|---|---|---|
| Meaning | Sales after discounts and returns, excluding canceled orders. | 61 |
| Unit | In USD. | 7 |
| Default use | Default measure for "sales" and "revenue". | 42 |
| Date basis | Uses Order Date. | 16 |

Together that is about 130 characters. Anything that does not fit in 200 characters belongs in AI instructions on the model (see the Fabric sister article) or in your data dictionary.

Good and weak examples:

| Object | Weak | Useful (under 200 characters) |
|---|---|---|
| Measure [Order Count] | "Count of orders" | "Number of distinct orders (not order lines). Excludes canceled orders. Use [Order Line Count] for lines." |
| Column Sales[Ship Date] | "Ship date" | "Date the order left the warehouse. Not the default date. Use Order Date for sales questions." |
| Table Partners | "Partners" | "One row per reseller partner. Not end customers. Join to Sales via Partner ID." |

### Let Copilot draft measure descriptions

In Power BI Desktop, or when you edit the data model in the web, Copilot can draft descriptions for measures [3]:

1. In Model view, select a measure in the **Data** pane.
2. In the **Properties** pane, select **Create with Copilot** under the **Description** box.
3. Review the suggestion and select **Keep it**.
4. Edit the text in the **Description** box as needed.

Know the limits before you rely on it [3]:

- The measure must be valid, with no errors.
- Copilot ignores text in double quotes and comments in the DAX formula.
- The description does not update when you change the measure. Select the button again after each change.
- You need a workspace with a Fabric capacity for Copilot in Desktop.

A Copilot draft describes what the DAX does, not the business rule or the exclusions finance agreed on. Cut it to your template and put the meaning first. Microsoft also suggests writing descriptions in English first and translating them later with Semantic Link Labs if needed [2].

## Step 4: Synonyms, Q&A and what to do with old linguistic work

Many older models carry Q&A work: synonyms on fields, linguistic relationships, phrasings taught to Q&A. Microsoft's page on Copilot with semantic models still says Copilot uses the linguistic schema and field synonyms as grounding, and that "there's no way to validate which synonyms are available for a given field" [2].

The direction, however, is clear. Microsoft announced in December 2025 that Q&A experiences and Q&A Setup are fully retired from Power BI Desktop and the service in December 2026, and it lists synonyms and linguistic relationships among the retired Q&A Setup tools [7]. The replacement for Q&A Setup is Prep data for AI [7]. The FAQ shows the new pattern: an alternative name goes into AI instructions, with the example "Set *sellers* to also be known as *closers*" [6]. Microsoft pages give end of December 2026 or February 2027 (the [previous unit](https://www.m365.fm/learn/course/power-bi-reporting-professional/copilot-in-power-bi/) lists both). If the earlier date holds, the setup tools are gone within weeks, so export your synonyms now.

What to do as a report author:

1. Export the list of synonyms you rely on. Open each important field's synonyms in the Q&A setup or the linguistic schema while it is still available, and copy the business terms into your data dictionary.
2. Keep only terms that map one to one to a field or measure. The FAQ says instructions are for terms that map to one item, and that terms with conditions (like "busy season" means June to September) also go into AI instructions [6].
3. Hand the list to whoever owns Prep data for AI on the model, or add it yourself if you own it.
4. Leave Q&A enabled on the model for now. The Prep data for AI page still lists Q&A as a requirement on the semantic model [4], and the Q&A blog mentions a new file format that will remove that dependency [7].

## Step 5: Test in Power BI Desktop with your question list

### Setup

- Open the Copilot pane. Desktop enables three skills by default: answering questions about the data, analyzing report visuals and creating new report pages [4]. Use the skill picker and select **Answers questions about the data** to test the model [5].
- After every model or Prep data for AI change, close and reopen the Copilot pane. Answers in the pane are static and do not refresh with the model [2][4].
- Start a new, unrelated question with a fresh pane, because earlier chat context influences answers [2].

### Run and record

For each question in your list, record three things: the answer, the measure and filters Copilot used, and whether the result matches the validated value. Use **How Copilot arrived at this** in the answer to see what Copilot did, and use the **...** menu of the Copilot pane to download the diagnostics when something looks wrong [4]. In the diagnostics, an "AgentSchemaReduced" warning means the schema was too large and Copilot cut it down on its own [6]. That is a signal to hide more fields or to set an AI data schema.

### Map failures to fixes

Microsoft's troubleshooting table on the optimization page maps symptoms to checks [1]. A report author's version:

| What you see | Most likely cause | Fix in Desktop |
|---|---|---|
| Wrong metric picked | similar measure names, missing description | rename, describe, hide the duplicate |
| Right metric, wrong total | relationship or filter context, wrong date basis | active relationship, date column names, measure logic |
| Profit amount instead of profit % | ratio not a measure or badly named | create `[Profit %]` and describe it |
| Wrong date or country column used | two columns with similar names | rename by meaning, hide the technical one |
| "No result" | refresh state, category values, period, permissions | check data first; Microsoft warns: "Don't interpret no result as zero" [1] |
| Slow or failed answer | model performance | see [unit 12 on report performance](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-report-performance/) |
| Change not visible | pane not reopened, wrong model, not refreshed | close and reopen; check deployment and refresh [1] |

Microsoft lists the profit and the wrong-column cases as known failures [2].

### Test DAX that Copilot writes

In DAX query view, Copilot can generate, refactor and explain DAX queries, and Microsoft says it validates queries with a DAX parser in postprocessing [2]. A valid query is not a correct query. Microsoft's advice: "When generating measures, always ask for a query" [2], then check it against your validated value before you turn it into a model measure. Copilot struggles with variables, calculation groups and newer DAX functions [2]. The DAX basics for checking its work are in [unit 8, DAX for beginners](https://www.m365.fm/learn/course/power-bi-reporting-professional/dax-for-beginners/).

## Step 6: Publish, hand over, keep it clean

When the question list passes, publish.

**Prep data for AI and approval.** The AI data schema, verified answers, AI instructions and the Approved for Copilot setting are model-level features. You can author Prep data for AI in Desktop (Import, DirectQuery and local composite models) or in the service (all model types) [4]. The step-by-step and limits are in the [Fabric sister article](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model-for-copilot/). As an author, your job is to give the model owner a clean model and the test list.

**Settings on the published model.** Copilot access on a semantic model is enabled by default for users with read permission, and Copilot access settings are not inherited across semantic models [2]. If you split a model into two, check the setting on both.

**Report metadata.** Microsoft warns that report metadata can contain data points such as column values, which might include sensitive information [2]. Before you publish a report on a Copilot-enabled workspace, check visual titles, text boxes and hidden pages for values that should not surface in answers or summaries.

**Keep it clean over time.** Every new measure gets a description on the day it is created, and every rename triggers a run of the question list. In a PBIP project, descriptions and names show up as reviewable text diffs.

## Worked example: a finance report model in one afternoon

**Starting point.** A finance model with eight tables. A controller asks Copilot "What was gross margin in Q2?" and gets an average of row-level margin percentages for calendar Q2, while the finance report shows fiscal Q2. The author writes 15 questions with the controller, each with a validated value from the monthly finance pack.

**Model view pass.**

- `Margin_Pct` (an average over a column) is deleted. A new `[Gross Margin %]` divides `[Gross Margin]` by `[Net Sales]`, formatted as a percentage.
- The date table gets `Fiscal Year`, `Fiscal Quarter` (values like `FY27 Q2`) and `Fiscal Month`. The old `Quarter` column is renamed `Calendar Quarter`.
- `InvDt` becomes `Invoice Date` and `PstDt` becomes `Posting Date`. Posting Date is the active relationship; Invoice Date is inactive.
- Eleven helper measures for bookmarks move into a hidden display folder.

**Descriptions.** The author uses **Create with Copilot** for 23 measures, then rewrites each to the template. `[Gross Margin %]` ends up as: "Gross margin divided by net sales, in percent. Default for 'margin' questions. Uses Posting Date and fiscal periods (fiscal year starts July 1)." That is under 200 characters.

**Calculation group.** The time intelligence group's column description lists the items: Current, MTD, QTD, YTD, PY, YOY, YOY%.

**Test.** 13 of 15 questions match. "Margin by cost center" fails because Cost Center exists in two tables; the author hides the technical one. "How did we do in Q2?" is vague by design; it goes to the model owner as an AI instruction to ask back. After that, all 15 return the expected measure. The example is illustrative: Microsoft says no preparation can guarantee a specific output every time [4].

## Common mistakes report authors make

| Mistake | Why it hurts | Better |
|---|---|---|
| Starting with AI instructions | instructions can't fix relationships or aggregations [1] | Model view pass first |
| Long descriptions with the meaning at the end | only the first 200 characters count [1] | meaning, unit, exclusions first |
| Trusting Copilot-drafted descriptions as final | they describe the DAX, not the business rule, and do not update [3] | rewrite to template, regenerate after changes |
| Leaving helper measures visible | they look like business metrics | hide them in a display folder |
| Testing without expected values | no way to tell right from plausible | write the question list first [1] |
| Relying on synonyms for vocabulary | Q&A Setup tooling is being retired [7] | move terms to AI instructions [6] |
| Treating hidden fields as security | hiding only removes grounding [2] | use RLS or OLS |

## Limits, licensing and status (as of December 2026)

- **Capacity:** Copilot in Desktop needs a workspace on a paid Fabric capacity (F2 or higher) or Premium capacity (P1 or higher). Trial SKUs are not supported [1][2]. Licensing options are compared in [unit 14 on Power BI licensing](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/).
- **Tenant:** Copilot must be enabled in the tenant; it is on by default, but an admin can turn it off. You can control Copilot only per workload (for example Power BI), not for single experiences such as Copilot in DAX query view [2]. Outside the US and EU data boundary, Copilot is off by default unless the cross-geo processing setting is on [1].
- **Prep data for AI:** preview label on Microsoft's page; Desktop supports Import, DirectQuery and local composite models [4].
- **Q&A:** Q&A Setup (synonyms, linguistic relationships) is being retired, end of December 2026 or February 2027 depending on the Microsoft page [7].
- **Nondeterminism:** the same prompt on the same model can give different answers [2].

## FAQ

### How do I make Copilot pick the right measure in Power BI?

Keep one reviewed measure per business question, give it a readable name and a description whose first 200 characters say what it means and when it is the default, and hide duplicates and helper measures [1][2]. If similar measures must stay, add an AI data schema or AI instructions on top.

### How long can a Power BI description be for Copilot?

You can write more, but Copilot uses only the first 200 characters of descriptions on measures, tables, columns and calculation group columns [1].

### Does Copilot read hidden columns in Power BI?

Not when users ask data questions: hidden fields, hidden pages and private tables are excluded from grounding there [2]. In DAX query view, hidden objects are included unless you use a live connection to a shared model [2].

### Can Copilot write descriptions for my measures?

Yes. In Model view, select a measure and choose **Create with Copilot** under the Description box [3]. Review the text, because it describes the DAX, and regenerate it after every change to the measure [3].

### Does Copilot still use Q&A synonyms?

For now, yes: field synonyms are part of its grounding [2]. But they belong to the Q&A Setup tooling Microsoft is retiring [7]. Put important alternative names into AI instructions instead [6].

### Why does Copilot ignore my calculation group?

The model metadata doesn't include calculation items [1]. Describe the items in the description of the calculation group column, as in Microsoft's example [1].

## Conclusion and next steps

Copilot in Power BI is only as precise as the model under the report. For a report author, the most effective work happens in Model view, not in AI settings: names that a business user would type, one reviewed measure per question, clear date meaning, hidden helpers and short descriptions that put the meaning in the first 200 characters. Write the question list first, test against it in Desktop, and hand a clean model to whoever owns the Prep data for AI layer.

Next steps:

1. Write 15 to 20 business questions with expected measures and validated values for your most used model.
2. Do the Model view pass in this article's order, then rerun the questions.
3. Collect your Q&A synonyms before the Q&A retirement and move them into AI instructions.
4. Read the [Fabric sister article](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model-for-copilot/) for the Prep data for AI layer and Approved for Copilot.
5. Continue with the last unit of the course, [Business Central telemetry in Power BI](https://www.m365.fm/learn/course/power-bi-reporting-professional/business-central-telemetry-power-bi/), or go back to the [course overview](https://www.m365.fm/learn/course/power-bi-reporting-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, Power BI and Microsoft Fabric.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Power BI pages were read with WebFetch (stored copies dated November 15 to December 6, 2026). "Last updated" dates as shown in the page footer.

1. Optimize your semantic model for Copilot in Power BI (last updated September 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-evaluate-data (S)
2. Use Copilot with semantic models in Power BI (last updated September 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-semantic-models (S)
3. Use Copilot to create measure descriptions (last updated May 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measure-copilot-descriptions (S)
4. Prepare your data for AI to improve Copilot results (preview) (last updated May 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai (S)
5. AI instructions in Prep data for AI (last updated September 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai-instructions (S)
6. Prep data for AI FAQ (last updated November 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai-faq (S)
7. Deprecating Power BI Q&A (announced December 2025). Microsoft Power BI Blog. https://powerbi.microsoft.com/blog/deprecating-power-bi-qa (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Learn training module "Prepare a semantic model for AI" (fabric-prepare-semantic-layer), Power BI blog "Microsoft Fabric Copilot to write DAX queries in Power BI update", Fabric community blog "Optimizing Semantic Models for Copilot: Best Practices and Why", DZone "Improve Copilot accuracy and performance in Power BI".

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 19 "Prepare models for Copilot". Videos: YPOug_TJlSs "Fabric Semantic Model for Copilot: Stop AI Hallucinations", fGsHFWHEDOU "Copilot in Microsoft Fabric: Clean, Transform and Model Data", I83-TMb1Dbw "Copilot for Microsoft Fabric: What It Is and How to Use It" (English summaries and chapters read; German transcripts exist).
- Overlap: Fabric Analytics Professional unit 19 `fabric-semantic-model-for-copilot` covers Prep data for AI (schema, verified answers, AI instructions), Approved for Copilot, timing, value index, data agents, Fabric IQ and the Q&A date conflict. This article links to it three times and keeps those topics to one-line references. Facts kept identical: Q&A announced December 2025, Prep data for AI preview, F2 or P capacity, 10,000-character AI instruction limit not repeated, Approved for Copilot in the service.
- Flagged video statements: synonyms as main lever (Q&A Setup retiring [7]); "feedback loop trains Copilot" (not described in Microsoft's documentation; answers are nondeterministic [2]); data agent instructions (covered and corrected in the Fabric sister article).
- Small wording difference: [4] (May 2026) names the Desktop visual menu item "Set verified answer"; the newer verified answers page (September 2026), cited by the Fabric article, says "Set up a verified answer" for Desktop and service. The Fabric article follows the newer page and needs no fix. Not used in this article.
- Our recommendation, not from a source: the who-does-what table, the question list format, the 200-character template, the failure-to-fix table (based on [1][2]), the worked example (illustrative), the common mistakes table, the synonym export steps.
- Volatile: Q&A retirement date, preview labels, capacity requirements, description handling by Copilot skills.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English video summaries and 7 sources opened today (6 Microsoft Learn, 1 Power BI blog). No pre-written source article existed for this course.
- Read the overlapping Fabric article `fabric-semantic-model-for-copilot` first; took the report-author angle (Model view pass, descriptions, testing in Desktop) and linked instead of repeating Prep data for AI.
- Internal links: course page (3x), unit 18 (previous), unit 20 (next), units 2, 6, 7, 8, 9, 11, 12, 14, 15, 16 (slugs from `artikel-slugs.txt`), Fabric sister article (3x), entity mirko-peters.
- Word count (`wc -w`, H1 to end of conclusion): 4,562. Trimmed from 5,030 in the draft.
- Parser check passed.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Re-opened [1] to [7]. Confirmed: 200-character rule for measures, tables, columns and calculation group columns, calculation items not in metadata, question list, trial not supported, cross-geo default [1]; hidden fields and pages, DAX query view exception, synonyms, nondeterminism, access default, report metadata warning, known failures [2]; Create with Copilot steps and limits [3]; three default Desktop skills, HCAAT, diagnostics, Q&A requirement, preview label [4]; skill picker [5]; descriptions only in DAX queries and search, AgentSchemaReduced, closers example [6]; Q&A blog tools list and new file format note [7].
- Verified answer menu name: [4] (May 2026) says "Set verified answer" in Desktop; the newer verified answers page (September 2026) says "Set up a verified answer" for Desktop and service. The Fabric article follows the newer page; no fix needed there.
- Corrected the tenant line: Copilot is on by default; admins can turn it off (was "an admin must enable").
- Note: the FAQ [6] gives "busy season" as June to September in one place and June to August in another; the article uses only the FAQ's June to September example.
- Word count: 4,573. Parser check passed.

### Round B: critic/SEO/expert 2026-12-08

- Q&A dates now stated in the text (end of December 2026 or February 2027) and linked to unit 18 instead of the Fabric article; added the advice to export synonyms now.
- Added FAQ "Does Copilot still use Q&A synonyms?" (6 FAQs).
- Trimmed the video and hiding paragraphs.
- Editor fix 2026-12-08: the Fabric enable page says "You can only control whether Copilot is enabled at the workload level"; tenant line now says per workload, not per experience, consistent with copilot-in-microsoft-fabric.
- Prev (18) and next (20) links correct; course page twice.
- Word count (`wc -w`, H1 to end of conclusion): 4,594. Parser check passed. No em dashes, exam codes, certification names or YouTube links.
