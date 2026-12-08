# SEO metadata

| Field | Value |
|---|---|
| Meta title | Import vs DirectQuery in Power BI (and Direct Lake) (51 characters) |
| Meta description | Import vs DirectQuery in Power BI Desktop: what each storage mode changes for report authors, when Direct Lake fits, Dual mode and a clear decision path. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/direct-lake-vs-import-directquery/` |
| Main keyword | Import vs DirectQuery Power BI |
| Search intent | Decision and how-to: "I build reports in Power BI Desktop. Should my tables use Import or DirectQuery, and when is Direct Lake or a live connection the better choice?" Audience: report authors and self-service analysts who own a semantic model in Power BI Desktop |
| Secondary keywords | Power BI storage mode, Power BI Dual storage mode, Power BI composite model, DirectQuery limitations, DirectQuery 1 million rows, Power BI live connection vs DirectQuery, Direct Lake for report authors, automatic page refresh DirectQuery, hybrid table incremental refresh |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,581 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Import vs DirectQuery vs Direct Lake which storage mode Power BI". Page one shows Microsoft Learn (table storage mode, DirectQuery in Power BI, the Direct Lake overview and a training module "Choose the best storage mode"), SQLBI's 2024 post and PDF on Direct Lake vs Import, a university learning path (Texas A&M), W3Schools, an ESPC learning hub post, a Tabular Editor blog series and a Medium test of all three modes on one dataset.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn storage mode and DirectQuery pages | exact limits (1 million rows, 4-minute timeout), Dual mode rules | spread over five pages, no single "what changes for me as an author" view |
| SQLBI blog and PDF (2024) | expert trade-offs between Import and Direct Lake | written for model builders on Fabric, little on DirectQuery or live connections |
| W3Schools, ESPC, Medium tests | simple definitions, hands-on screenshots | no licensing, no Dual mode, often treat Direct Lake as one thing |

**Gaps this article fills:** Most results compare engines. A report author needs to know what each choice does to daily work: which Power Query steps still work, which DAX breaks, how fresh the visuals are, how often you can refresh, and what license the readers need. This article answers that in one table, adds Dual mode, composite models and live connections (which many comparisons skip), gives the Power BI Desktop paths and ends with two worked examples. Direct Lake internals (framing, fallback rules, guardrails per SKU) are covered in the Fabric course and only linked here.

---

# Import vs DirectQuery in Power BI: What Each Storage Mode Means for Report Authors, and Where Direct Lake Fits

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Use Import by default. It copies the data into the model, gives the fastest visuals and lets you use all of Power Query and DAX, and Microsoft's own DirectQuery guidance says "Use import by default" [3]. Choose DirectQuery only when the data is too large to import, must be near real time, or must stay at the source for security or regulatory reasons; you then accept a 1 million row limit for intermediate results, a 4-minute query timeout and a restricted Power Query and DAX feature set [3]. Direct Lake is a third option that only exists when your data already sits as Delta tables in OneLake and the workspace runs on a Fabric capacity [5].

> **Key takeaways**
> - Storage mode is a property of each table. A model with mixed modes is a composite model [1][4].
> - Import and Direct Lake answer queries from the in-memory VertiPaq engine. DirectQuery sends every visual's query to the source [5].
> - In Power BI Desktop you set the mode when you add a table. A DirectQuery table can become Import or Dual later, but not back [1].
> - DirectQuery limits you as an author: foldable Power Query steps only, no calculated tables, no automatic date hierarchy, no Quick insights [2][3].
> - Dual mode lets small dimension tables answer from the cache or from the source, whichever the query needs [1].
> - A report connected to a published semantic model uses a live connection. **Make changes to this model** turns it into a composite model with DirectQuery to that model [4].
> - Direct Lake requires a Fabric capacity. Import and DirectQuery work with any Power BI license, as of December 2026 [5].

> **About this unit:** This is unit 13 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed how to find slow visuals with [report performance tools](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-report-performance/). This unit is about the choice that often decides that speed before you build a single visual: how each table stores and reads its data. The next unit covers [licensing with Pro, Premium and Fabric](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/), which decides which of these modes you can use at all.

## Four ways a report gets its data

When a reader clicks a slicer, each visual sends a DAX query to the [semantic model](https://www.m365.fm/entity/semantic-model/). Where the answer comes from depends on the storage mode of the tables involved [1].

- **Import.** Power BI copies the data into the model during refresh. The [VertiPaq engine](https://www.m365.fm/entity/vertipaq/) compresses it, often about ten times, so "10 GB of source data can compress to about 1 GB in size" [2]. Visuals read that copy. The data is as fresh as the last refresh.
- **DirectQuery.** The model stores no data. Each visual query is translated into the source's language, for example SQL, and sent to the source [1][5]. See the glossary entry [DirectQuery](https://www.m365.fm/entity/directquery/).
- **Direct Lake.** The model stores no copy either, but it does not send SQL. It loads columns from Delta tables in OneLake into memory when a query needs them, and VertiPaq answers from there [5]. See [Direct Lake](https://www.m365.fm/entity/direct-lake/).
- **Live connection.** The report has no model of its own. It connects to a semantic model that someone already published to the service, and that model's storage modes apply.

The first three are storage modes of tables in a model you own. The fourth lets a report use somebody else's model. Unit 5 explains shared models in [Power BI semantic models](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-models/).

The video for this unit, "Power BI Direct Lake: The End of Import vs DirectQuery?", frames Direct Lake as a possible replacement for the other two. Microsoft's documentation does not see it that way: Import and DirectQuery "are still relevant in Fabric", and Import "often works well for a self-service analyst who needs the freedom and agility to act quickly, and without dependency on IT" [5]. For most report authors, the daily decision is still Import or DirectQuery.

## Import vs DirectQuery: what changes in your daily work

The table below lists what you notice while you build and maintain a report in Power BI Desktop. Values as of December 2026.

| Topic | Import | DirectQuery | Direct Lake |
|---|---|---|---|
| Visual speed | fast, from memory [5] | depends on the source; aim for under 5 seconds per visual [3] | fast once columns are in memory [5] |
| Data freshness | last refresh | live at query time [1] | last framing, usually automatic [5] |
| Scheduled refresh in a Pro workspace | up to 8 per day [8] | not needed for data | not available (needs Fabric capacity) [5] |
| Power Query | all transformations | only steps that fold into one native query [3] | none in the model; data prep happens in the lake [5] |
| Calculated columns | yes, can refer to other tables [1] | row-level expressions on the same table only [1][3] | Direct Lake on OneLake: preview, user context only; Direct Lake on SQL: no [5] |
| Calculated tables | yes | no [2] | limited, see [5] |
| Automatic date hierarchy | yes | no, build a date table [3] | Direct Lake on SQL: no [5] |
| Intermediate result limit | none in this sense | 1 million rows per query step [3] | guardrails per SKU [5] |
| Query timeout | n/a | 4 minutes in the service [3] | n/a |
| Model size limit | 1 GB in a Pro workspace [8] | no import size limit [2] | per Fabric SKU [5][9] |
| Automatic page refresh | not supported [6] | yes, minimum 30 minutes in shared capacity [6] | yes, capacity minimum set by the admin (default 5 minutes) [6] |
| License to use | any Power BI license [5] | any Power BI license [5] | Fabric capacity only [5] |

Three rows cause most surprises.

**Power Query.** In DirectQuery, "transformations must condense into a single native query" [3]. Non-foldable steps, many custom functions and multi-step logic can fail and force you to simplify or switch to Import [3]. If you rely on merges with Excel files, pivots or custom M functions, DirectQuery is usually the wrong mode. [Query folding](https://www.m365.fm/entity/query-folding/) is the concept to check first; unit 2 on [Power Query](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-query-explained/) shows how to see whether a step folds.

**DAX.** DAX formulas in DirectQuery are "limited to use only functions that can be transposed to native queries understood by the data source" [2]. Measures still work, but every visual query becomes SQL. A measure that iterates over a large table can produce an intermediate result above 1 million rows, and the query fails [3]. Premium capacities can raise that limit, Pro workspaces cannot [3].

**Speed.** Microsoft's target: "Aim for common visual refresh times under 5 seconds; more than 30 seconds degrades usability" [3]. In DirectQuery that depends on the source, its indexes and how many visuals sit on a page. A page with 20 visuals sends at least 20 queries per slicer click.

## When DirectQuery is the right choice

Microsoft lists five situations where DirectQuery is "most beneficial" [3]:

1. Data changes too often for Import, even with incremental refresh and the maximum refresh frequency.
2. Data volume or governance makes a full copy impractical.
3. The source enforces fine-grained security that must stay authoritative through passthrough.
4. Data sovereignty or regulatory rules forbid persisted copies.
5. The source is multidimensional or measure-centric, such as SAP BW.

If none apply, start with Import. Microsoft also says to evaluate the middle paths (incremental refresh, Dual mode, composite models, aggregations) "before adopting a fully DirectQuery model" [3].

### What DirectQuery needs from the source

DirectQuery moves the work to the source. Before you commit, check four things with the database owner.

- **Interactive speed.** Every query must return within the 4-minute timeout, and ideally within seconds [3].
- **Concurrent queries.** A Pro workspace allows 10 active connections per data source by default. You can change the per-file concurrency in **File > Options and settings > Options > DirectQuery**, but higher values also increase load on the source [3].
- **Security passthrough.** Without single sign-on, DirectQuery uses the stored credentials for all viewers. With SSO, where the source supports it, the source can apply its own row rules per user [3].
- **Gateway.** On-premises sources need a gateway for DirectQuery, just as for Import refresh. Unit 4 covers the [on-premises data gateway](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-gateway/).

### Freshness in DirectQuery is not automatic

A DirectQuery page does not update on its own. It queries the source when it loads and when a reader interacts. To refresh an open page without clicks, turn on automatic page refresh: select the page, open the **Format** pane in the **Visualizations** pane, and switch on **Page refresh** [6]. The card only appears when the model has a DirectQuery source [6]. In a Pro (shared) workspace the shortest interval is 30 minutes. On a Premium or Fabric capacity, and in PPU workspaces, which follow the same rules, the capacity admin sets the minimum, which defaults to five minutes, and change detection for DirectQuery is only available there [6]. Dashboard tiles based on DirectQuery refresh hourly by default and as often as every 15 minutes [3].

## Setting the storage mode in Power BI Desktop

You choose the mode when you connect. For sources that support both, the connector dialog offers **Data Connectivity mode** with **Import** and **DirectQuery**. For most tables, "you can set the storage mode only when you add the table" [1].

To check or change it later:

1. Open **Model view**.
2. Select the table.
3. In the **Properties** pane, expand **Advanced** and open the **Storage mode** list [1].

The change works in one direction. "You can change a DirectQuery table to an Import or Dual table. After you set this property, you can't set the mode back to DirectQuery" [1]. Web modeling and live editing are the exceptions, because version history lets you roll back [1]. In a local PBIX, save a copy before you switch, or keep the file in a Power BI Project with Git, which unit 16 explains in [PBIP and Git](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-pbip-git/).

### Dual mode for dimension tables

Dual is the mode many report authors never touch, but it solves a common problem. A Dual table acts as either an Import or a DirectQuery table, depending on the query [1]. Queries that only need the Dual table are answered from the cache. Queries that combine it with a DirectQuery fact table go to the source as one query [1].

The typical setup: the large fact table in DirectQuery, the small dimensions (Date, Customer, Product) in Dual. Slicers that list customers then load from memory, while totals still come from the live source. When you switch a table to Import and Power BI warns about limited relationships, it can propose which related dimensions to set to Dual. The logic "calculates the minimum set of dimension tables that must be set to Dual mode" and only walks to the one side of one-to-many relationships [1].

Keep two warnings in mind. Dual tables have the same functional limits as DirectQuery tables, including limited M transformations and DAX in calculated columns [1]. And values from the cache can be out of date compared with the source: "It's your responsibility to know your data flows" [1].

## Composite models: mixing modes on purpose

A model where tables use different storage modes is a composite model [4]. For report authors, three patterns matter.

| Pattern | What it looks like | Why |
|---|---|---|
| Live facts, cached dimensions | fact table DirectQuery, dimensions Dual | fresh numbers with fast slicers [1] |
| Aggregations | an Import summary table over a DirectQuery detail table | most visuals hit the small Import table; drill to detail goes to the source [5] |
| Hybrid table | incremental refresh with a real-time DirectQuery partition | history imported, today's rows live [7] |

Composite models have costs. A single visual can query several sources, and relationships across source groups are always limited relationships [4]. "A query sent to one data source can include data values that are retrieved from another source" [4], which matters if the sources have different owners or sensitivity levels.

**Hybrid tables are often the best compromise.** Incremental refresh is supported in Pro, Premium Per User, Premium and Embedded models [7]. You filter the table with the reserved `RangeStart` and `RangeEnd` date/time parameters in Power Query, define a policy, and the service creates the partitions on first refresh [7]. The option "Get the latest data in real time with DirectQuery" is only supported for Premium, Premium Per User and Embedded models [7]. It also forbids non-folding transformations in that table [7]. Read more under [incremental refresh](https://www.m365.fm/entity/incremental-refresh/).

## Live connection vs DirectQuery to a semantic model

If your organization publishes shared semantic models, you will often connect to one from Power BI Desktop with **OneLake catalog** (or **Get data > Power BI semantic models**). That is a live connection: you build visuals and report-level measures, but you cannot add tables or change the model.

When you need one more table, for example a budget sheet, select **Make changes to this model**. This "converts the live connection to a DirectQuery connection" and "creates a new local semantic model with the tables in DirectQuery storage mode" [4]. You can then add Import tables next to the remote ones.

Check four points before you do it [4]:

- **Chain length.** A chain of models on models can be at most three long. Longer chains fail.
- **Licenses.** If any model in the chain is in a Pro workspace, readers need Pro. If any model is in a Premium Per User workspace, readers need PPU. Only if all models in the chain sit on Premium or Fabric F64 or larger capacities can free users read the report.
- **Tenant setting.** Admins can switch off DirectQuery connections to Power BI semantic models. The setting is on by default.
- **Security.** If you add one table from model A to your composite model, readers of your report could query any table in model A that is not protected by row-level security. Unit 15 on [row-level security](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-row-level-security/) shows how to protect them.

Relationships between the remote model and your local tables are created as many-to-many and are limited, and a query can fail if the cardinality of a joined column exceeds 1 million [4].

## Direct Lake from the report author's chair

Direct Lake matters to you when your data team lands data in a Fabric lakehouse or warehouse. The mechanics, the two Direct Lake options, fallback to DirectQuery and the guardrails per Fabric SKU are explained in detail in the Fabric course unit [Direct Lake vs Import vs DirectQuery](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/). Here is what changes for someone who builds reports.

**You build the model in the workspace, not in a file.** In Power BI Desktop you select **OneLake catalog**, pick a lakehouse or warehouse and tables, and the model is created in the Fabric workspace. You are live editing: changes save automatically, there is no undo, and version history creates a version at the start of each session [10].

**The Report view is gone while you live edit.** To build visuals, open **File > Blank report**, connect to the model from the **OneLake catalog**, build the report and publish it [10]. In practice this means two windows: one for the model, one for the report.

**There is no Power Query in the model.** **Edit tables** and **Transform data** are only available in web modeling [10], and Direct Lake tables expect the data to be prepared upstream with Spark, T-SQL, pipelines or dataflows [5]. If you cannot change the lakehouse, Microsoft suggests adding Import tables, which support Power Query [5].

**Some DAX conveniences disappear.** Calculated columns on Direct Lake on SQL are not supported; on Direct Lake on OneLake they are in preview and limited to user context [5]. Auto date/time is not supported on Direct Lake on SQL; mark your own date table instead [5].

**No PBIX with data.** You can download Import and DirectQuery models as PBIX. A model with Direct Lake tables can only be saved as metadata in a Power BI Project (PBIP) [10].

**Refresh is not a data copy.** A Direct Lake refresh "copies only metadata", which "can take a few seconds" [5]. Freshness now depends on when the data team finishes loading.

**License.** Direct Lake needs a Fabric capacity subscription [5]. Readers on capacities below F64 still need Pro or PPU [11]. Unit 14 covers that in detail.

### Does Direct Lake fall back to DirectQuery?

Only one of the two Direct Lake options does. Direct Lake on SQL falls back to DirectQuery when it cannot load data directly from a Delta table, for example for SQL views or SQL-based access rules [5]. Direct Lake on OneLake "doesn't fall back to DirectQuery mode" [5]. If a report on Direct Lake suddenly feels like DirectQuery, run the [Performance analyzer](https://www.m365.fm/entity/power-bi-performance-analyzer/) from unit 12 and look for **Direct query** lines, then ask the model owner to check the fallback reason with the tools described in the Fabric unit.

## Decision path for report authors

Work through these questions in order. The first clear "yes" usually decides.

1. **Is there already a certified shared semantic model for this data?** Use a live connection. Add a composite model only if you truly need extra tables [4].
2. **Does the data fit comfortably in memory and is a refresh every few hours good enough?** Import. In a Pro workspace that means a model under 1 GB and up to 8 refreshes per day [8].
3. **Is the data already in OneLake as Delta tables, on a Fabric capacity, and too large or too frequently updated for Import?** Ask the data team for a Direct Lake model and build your reports on it [5].
4. **Must the numbers be current to the minute, from a source outside Fabric?** Consider a hybrid table first, then DirectQuery for the fact table with Dual dimensions [1][7].
5. **Must the data stay at the source for security or legal reasons?** DirectQuery, with SSO where the source supports it [3].
6. **Is the model too big for Import in your workspace type?** Check whether a larger license or capacity is cheaper than living with DirectQuery limits. PPU raises the model size limit to 100 GB [12]; a Fabric F64 allows 25 GB of memory per model [9].

The last point is easy to forget: a license change often solves a size problem with less effort than rewriting Power Query and DAX for DirectQuery.

## Worked example 1: a sales report that is "never fresh enough"

*Illustrative example.* An analyst builds a sales report in Power BI Desktop on an Azure SQL database. The model has a `Sales` fact table with 40 million rows and five dimensions. The file is 700 MB. Sales managers complain that the morning numbers are stale. The workspace is a Pro workspace.

**First idea: switch everything to DirectQuery.** The analyst tests a copy. Three problems appear. A Power Query step that merges a product mapping from Excel cannot fold and fails [3]. A measure that ranks customers over the whole table hits the 1 million row intermediate limit [3]. A page with 18 visuals takes 12 seconds per slicer click, well above Microsoft's 5-second target [3].

**Second idea: use the refresh budget.** Pro allows up to 8 scheduled refreshes per day [8]. Six refreshes every two hours from 8:00 to 18:00 cover the working day, but each takes 9 minutes.

**Third idea: shorten the refresh.** Incremental refresh is supported in Pro [7]. The analyst adds `RangeStart` and `RangeEnd` parameters, filters the order date column, and sets a policy that keeps three years and refreshes the last three days. The refresh now takes under 2 minutes, because the service only reloads recent partitions [7].

**Result.** The report stays in Import, keeps all Power Query and DAX features, and is at most two hours old during the day. A real-time DirectQuery partition would close the last gap, but it requires PPU, Premium or Embedded [7]. The team decides two hours is enough and avoids the license change.

## Worked example 2: a report on a Fabric lakehouse

*Illustrative example.* A data engineering team loads 600 million rows of shipment events into a Fabric lakehouse every 15 minutes. The workspace runs on an F64 capacity. A report author used to import a daily extract into a 2 GB model.

**Choice.** The data is in OneLake, too large for comfortable Import refreshes, and changes often. The data engineers create a Direct Lake on OneLake model from the OneLake catalog [10]. On F64 a table may hold up to 1,500 million rows in Direct Lake [5].

**What the report author changes.** Two calculated columns move into the lakehouse, because the author does not want to depend on a preview feature [5]. The author's old Power Query steps that cleaned country codes become a step in the engineers' notebook. A small target table from Excel is added as an Import table in web modeling, which Direct Lake on OneLake allows [5][10].

**Building the report.** The author connects a blank report to the model from the OneLake catalog [10] and sets automatic page refresh to five minutes, the default capacity minimum [6].

**Licensing.** Because the capacity is F64, the 900 readers with free licenses and the Viewer role can open the report. The author still needs Pro to publish [11].

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Choosing DirectQuery "to be safe" for fresh data | slow visuals, failed Power Query steps, 1 million row errors [3] | start with Import, add incremental refresh, measure, then decide |
| Switching a table from DirectQuery to Import to test | you cannot switch it back [1] | test on a copy of the file or in a PBIP with Git |
| Leaving dimensions in DirectQuery next to a DirectQuery fact table | every slicer queries the source | set dimensions to Dual [1] |
| Forgetting the date table in DirectQuery | no automatic date hierarchy [3] | add a marked date table |
| Using "Make changes to this model" without checking licenses | readers on free licenses cannot open the report if any model in the chain is in a Pro workspace [4] | check where every model in the chain lives |
| Expecting Direct Lake on a Pro workspace | not available, Direct Lake needs a Fabric capacity [5] | ask for a capacity workspace or stay with Import |

## Limits and licensing (as of December 2026)

- **Import:** works with any Power BI license [5]. Pro workspaces: 1 GB model size limit and up to 8 scheduled refreshes per day [8]. PPU: 100 GB model size and 48 refreshes per day [12]. Capacities: memory per model depends on the SKU, for example 10 GB on F32 and 25 GB on F64 [9].
- **DirectQuery:** works with any Power BI license [5]. 1 million rows per intermediate result, 4-minute timeout per query in the service, 10 active connections per source in Pro [3].
- **Automatic page refresh:** DirectQuery and Direct Lake only; minimum 30 minutes in shared capacity; change detection only for DirectQuery on capacity or PPU [6].
- **Incremental refresh:** Pro, PPU, Premium and Embedded; real-time DirectQuery partition only for PPU, Premium and Embedded [7].
- **Direct Lake:** Fabric capacity only; on capacities below F64 every reader needs Pro or PPU [5][11].

## FAQ

### Is Import or DirectQuery faster in Power BI?

Import is almost always faster for report visuals, because queries run in memory in VertiPaq [5]. DirectQuery speed depends entirely on the source. Microsoft's target for DirectQuery visuals is under 5 seconds, and over 30 seconds "degrades usability" [3].

### Can I change DirectQuery to Import in Power BI Desktop?

Yes. In **Model view**, select the table, open **Properties > Advanced > Storage mode** and choose Import or Dual. The change is one-way in a local file: you cannot set the table back to DirectQuery [1]. Web modeling and live editing allow a rollback through version history [1].

### What is Dual storage mode in Power BI?

Dual is a mode for tables that can answer from the import cache or from the source, depending on the query [1]. It is meant for dimension tables in models with DirectQuery fact tables. Dual tables have the same functional limits as DirectQuery tables [1].

### Why does my DirectQuery visual fail with a "maximum allowed size" error?

Usually because of the 1 million row intermediate result limit. Any query step that returns more than 1,000,000 rows fails in DirectQuery [3]. Rewrite the measure so the source can aggregate earlier, add an aggregation table, or switch the table to Import. Premium capacities can raise the limit [3].

### What is the difference between a live connection and DirectQuery in Power BI?

A live connection uses an existing published semantic model as it is; you cannot add tables. DirectQuery is a storage mode for tables in your own model. If you select **Make changes to this model** on a live connection, Power BI creates a local model that uses DirectQuery to the published model, and you can add tables [4].

### Do I need Fabric for Direct Lake?

Yes. Direct Lake needs a Fabric capacity subscription; Import and DirectQuery work with any Power BI license [5], although publishing and sharing still need Pro or PPU (see unit 14). On capacities below F64, readers also need Pro or PPU, as of December 2026 [11].

## Conclusion and next steps

Import vs DirectQuery is not a question of old and new. Import is the default for report authors: fast, flexible and available with any license. DirectQuery is a specialist tool for live, huge or locked-down data, and it trades Power Query and DAX freedom for freshness. Dual mode, aggregations and hybrid tables give you middle paths. Direct Lake adds a third mode for data that already lives in OneLake on a Fabric capacity, and it changes your workflow more than your visuals.

Your next steps:

1. Open your largest report, go to **Model view** and write down the storage mode of every table.
2. For each DirectQuery table, check which of Microsoft's five reasons applies. If none does, test an Import copy.
3. For each Import table that is refreshed too slowly, try incremental refresh before you consider DirectQuery.
4. Set dimensions next to DirectQuery fact tables to Dual.
5. If your data team runs a Fabric lakehouse, ask whether a Direct Lake model already exists before you import extracts.

Continue with unit 14 on [licensing with Pro, Premium and Fabric](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/), which decides model size limits, refresh counts and who can read your reports. To revisit model design, go back to [the star schema unit](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-star-schema/), because a clean star schema helps every storage mode. The full course is on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Power BI, Fabric and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Fabric Learn pages marked "source file" were read from their published source in the MicrosoftDocs/fabric-docs GitHub repository (same content as the Learn page); "last updated" is the page date.

1. Table storage mode in Power BI semantic models (last updated October 20, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode (S)
2. Semantic model modes in the Power BI service (last updated February 28, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand (S)
3. DirectQuery in Power BI (last updated April 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about (S)
4. Use composite models in Power BI (last updated December 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models (S)
5. Direct Lake overview (last updated September 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview (S, source file)
6. Automatic page refresh in Power BI (last updated January 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-automatic-page-refresh (S)
7. Incremental refresh and real-time data for semantic models (last updated September 24, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview (S)
8. Power BI service per-user and capacity-based licenses (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/service-features-license-type (S)
9. What is Power BI Premium? (capacities and SKUs table; last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-premium-what-is (S, source file)
10. Learn about editing semantic models in Direct Lake in Power BI Desktop (last updated August 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-power-bi-desktop (S, source file)
11. Understand Microsoft Fabric licenses and capacity (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/licenses (S, source file)
12. Power BI Premium Per User FAQ (last updated July 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-per-user-faq (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training module "Choose the best storage mode", SQLBI "What is the right choice between Direct Lake and Import mode in Power BI?" (2024) and PDF, Texas A&M learning path "Query modes", W3Schools "Power BI Import vs DirectQuery", ESPC learning hub "Power BI Storage Modes: Import vs. DirectQuery vs. Direct Lake", Tabular Editor "Data model types, examples, and tips for Power BI", Towards AI test of all three modes.

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 13 "Import, DirectQuery or Direct Lake?" ("Storage modes and their trade-offs."). Video: 9FGS6o6R3c4 "Power BI Direct Lake: The End of Import vs DirectQuery?" (same video as Fabric Analytics Professional unit 11). No English summary in `data/video_seo/en.json.gz` and no German transcript in `transcripts/de/`, so the video's statements could not be checked. The article answers the video's title question with Microsoft's own wording [5].
- Overlap: Fabric unit `power-bi-direct-lake` owns Direct Lake internals (framing, transcoding, Direct Lake behavior, TABLETRAITS, guardrail table, Delta table maintenance). This article links it once in the Direct Lake section and only repeats the license rule, the two-option fallback sentence and the F64 1,500 million row figure, identical to that unit.
- Angle: report author in Power BI Desktop. Unique here: Import vs DirectQuery daily-work table, Power Query and DAX limits in DirectQuery, Dual mode, composite model patterns, live connection vs "Make changes to this model", automatic page refresh, incremental refresh and hybrid tables, Direct Lake workflow for authors (live editing, no Report view, no PBIX).
- Our recommendation, not from a source: decision path order, both worked examples (illustrative), mistakes table.
- UI path "Data Connectivity mode" in connector dialogs is from the Power BI Desktop UI, not quoted from a source.
- Volatile: limits (1 million rows, 4 minutes, 8/48 refreshes, 1 GB/100 GB), Direct Lake calculated columns preview, automatic page refresh minimums. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from 12 sources opened today (all Microsoft Learn; four Fabric pages read from MicrosoftDocs/fabric-docs source files, the others with WebFetch, some served as stored copies from late November or early December 2026).
- Facts kept identical to Fabric unit `power-bi-direct-lake` (Direct Lake license, fallback only on Direct Lake on SQL, F64 1,500 million rows) and `power-bi-premium-vs-fabric` (10 GB F32, 25 GB F64, F64 viewer rule).
- Internal links: course page (3x), previous unit 12 and next unit 14, units 2, 4, 5, 6, 15 and 16 of this course, Fabric unit power-bi-direct-lake; entities semantic-model, vertipaq, directquery, direct-lake, query-folding, incremental-refresh, power-bi-performance-analyzer, mirko-peters (all in `data/entities.json`).
- No exam codes, no certification names, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,563.
- Open: video content not checked (no transcript or summary available).

### Round A: fact check 2026-12-08

- Rechecked with WebFetch and fabric-docs source files on 2026-12-08: DirectQuery page [3] (1 million row intermediate limit, Premium can raise it; "4-minute timeout per query" in the service; 10 connections default; under 5 seconds target; tiles hourly, minimum 15 minutes; five "most beneficial" cases), storage mode [1], semantic model modes [2] (calculated tables not supported in DirectQuery, 10 GB to 1 GB), composite models [4], Direct Lake overview [5] (license, calculated columns preview, fallback only on SQL, F64 1,500 million rows), Desktop live editing [10]. All confirmed.
- Corrected: automatic page refresh [6] says PPU workspaces behave like dedicated capacity, and change detection is supported only for DirectQuery, mixed and composite models (not Direct Lake). Freshness paragraph and limits bullet adjusted.
- Consistent with Fabric unit power-bi-direct-lake and unit 14 (refresh counts, prices, F64 rule).
- Word count (`wc -w`, H1 to end of conclusion): 4,576.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Expert fix: comparison table said automatic page refresh for Direct Lake has a 30-minute shared capacity minimum; Direct Lake never runs on shared capacity, so the cell now says capacity minimum set by the admin (default 5 minutes) [6].
- Expert fix: FAQ "Do I need Fabric for Direct Lake?" no longer implies a free license is enough for Import or DirectQuery reports others read; it now says publishing and sharing still need Pro or PPU (unit 14).
- Trimmed one filler sentence before the daily-work table.
- Overlap and SEO: main keyword "Import vs DirectQuery Power BI" is distinct from Fabric unit power-bi-direct-lake ("Direct Lake vs Import vs DirectQuery"); Direct Lake internals stay linked, not repeated. Fabric unit secondary keywords overlap only on generic Direct Lake terms; no change needed here.
- Near the cap (4,600); further additions need matching cuts.
- Checked: short answer answers the main keyword before the first H2; meta title and description lengths; keyword in H1, intro and H2s; FAQ phrased as real searches; course page linked 2 times; previous and next unit links correct per artikel-slugs.txt; no em dashes, exam codes, certification names or YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,581.
