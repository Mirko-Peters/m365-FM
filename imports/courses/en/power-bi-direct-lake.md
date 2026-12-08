# SEO metadata

| Field | Value |
|---|---|
| Meta title | Direct Lake vs Import vs DirectQuery: Fallback Rules (52 characters) |
| Meta description | How Power BI Direct Lake works, how it compares to Import and DirectQuery, when it falls back to DirectQuery and how to keep models fast. (137 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/` |
| Main keyword | Direct Lake vs Import vs DirectQuery |
| Search intent | Decision and how-to: "Should my Fabric semantic model use Direct Lake, Import or DirectQuery, and what makes Direct Lake fall back or fail?" Audience: Power BI and Fabric developers, BI leads and data engineers who build or inherit semantic models on Fabric capacity |
| Secondary keywords | Power BI Direct Lake, Direct Lake fallback, DirectLakeBehavior, Direct Lake on OneLake, Direct Lake on SQL, Direct Lake framing, Direct Lake guardrails, Direct Lake transcoding, Direct Lake licensing, Direct Lake composite model |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,521 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Power BI Direct Lake vs Import vs DirectQuery fallback". Page one shows Microsoft Learn (Direct Lake overview, DirectQuery in Power BI Desktop), SQLBI ("What is the right choice between Direct Lake and Import mode in Power BI?" from 2024 and a decision PDF), a 2026 consultancy post (Coeo, June 2026), a university learning path (Texas A&M), Fabric community threads and several personal blogs and Medium posts that test the three modes on one dataset.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn Direct Lake overview (September 2, 2026) | complete comparison table, guardrails per SKU, limitations | long reference page, no order of decisions, fallback details split across three other pages |
| SQLBI blog and PDF (2024) | expert view on Import vs Direct Lake trade-offs | written before Direct Lake on OneLake existed, so the fallback discussion is partly outdated |
| Consultancy and personal blogs (2025 to 2026) | hands-on tests, screenshots | often mix up the two Direct Lake flavors, rarely mention DirectLakeBehavior or TABLETRAITS, no licensing view |

**Gaps this article fills:** Most pages still describe "Direct Lake" as one thing that silently falls back to DirectQuery. Today there are two Direct Lake options with opposite fallback rules. This article puts Direct Lake on OneLake, Direct Lake on SQL, Import and DirectQuery in one decision table, lists the exact fallback conditions, shows how to detect and fix fallback, gives the guardrails per Fabric SKU as of December 2026 and ends with a worked sizing example. Semantic model basics, star schema design and row-level security have their own units in this course and are only linked here.

---

# Direct Lake vs Import vs DirectQuery: How Power BI Direct Lake Works and When It Falls Back

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Direct Lake is a storage mode for Power BI semantic model tables in Microsoft Fabric. Like Import, it answers queries with the in-memory VertiPaq engine. Like DirectQuery, it does not copy the data during refresh: it reads Delta tables in OneLake and loads only the columns a query needs [1]. A Direct Lake refresh copies only metadata and usually takes seconds [1][2]. Choose Direct Lake for large, IT-managed lakehouse or warehouse data on Fabric capacity, Import for small or self-service models on any license, and DirectQuery when data must be real time from a source outside Fabric [1]. Only Direct Lake on SQL can fall back to DirectQuery; Direct Lake on OneLake never falls back, it fails instead [2].

> **Key takeaways**
> - Storage mode is a property of each table, not of the whole model. Mixing modes makes a composite model [1].
> - Direct Lake and Import both use VertiPaq and "normally outperform DirectQuery" for report visuals [1].
> - There are two Direct Lake options. Direct Lake on OneLake reads OneLake directly, can combine tables from several Fabric items and never falls back. Direct Lake on SQL uses one SQL analytics endpoint and can fall back to DirectQuery [1][2].
> - Fallback on Direct Lake on SQL happens for SQL views, SQL-level RLS, OLS or dynamic data masking, unframed tables and guardrail breaches. One table over a guardrail stops Direct Lake for the whole model [2].
> - The model property **Direct Lake behavior** (Automatic, DirectLakeOnly, DirectQueryOnly) controls fallback for Direct Lake on SQL. `EVALUATE TABLETRAITS()` tells you which table falls back and why [2].
> - Direct Lake needs a Fabric capacity (F SKU). On capacities below F64, report viewers still need a Pro or PPU license, as of December 2026 [1][8].

> **About this unit:** This is unit 11 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit explained [what a Fabric semantic model is](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model/). This unit is about one decision inside that model: how each table stores and reads its data. The next unit covers [star schema modeling](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-star-schema-modeling/), which matters even more in Direct Lake because you cannot fix a bad table shape in the model.

## The three storage modes in plain words

Every report visual sends a DAX query to the [semantic model](https://www.m365.fm/entity/semantic-model/). The storage mode of each table decides where the answer comes from [1].

- **Import** copies the data into the model during refresh. Queries run against that copy in the VertiPaq engine. The data is only as fresh as the last refresh.
- **DirectQuery** keeps no copy. The model translates each DAX query into the source's query language, for example SQL, and sends it to the source. Sources are often not optimized for report query load, so visuals can be slower [1].
- **Direct Lake** keeps no copy either, but it does not send SQL to a source. It reads the Parquet files behind [Delta tables](https://www.m365.fm/entity/delta-table/) in [OneLake](https://www.m365.fm/entity/onelake/) and loads whole columns into memory when a query first needs them. From there the [VertiPaq engine](https://www.m365.fm/entity/vertipaq/) answers queries as it would for Import [1][2].

One model can mix storage modes per table, which makes it a composite model [1]. A common pattern is a very large fact table in Direct Lake with a few small dimension tables in Import from sources that are not in OneLake [3].

The video for this unit asks whether Direct Lake is "the end of Import vs DirectQuery". Microsoft's documentation answers no: Import and DirectQuery "are still relevant in Fabric", and Import often suits "a self-service analyst who needs the freedom and agility to act quickly" [1]. Direct Lake adds a third option.

## Direct Lake vs Import vs DirectQuery: the comparison table

The following table condenses Microsoft's comparison into the questions you actually ask in a design review. All values as of December 2026 [1].

| Question | Direct Lake on OneLake | Direct Lake on SQL | Import | DirectQuery |
|---|---|---|---|---|
| License | Fabric capacity (F SKU) only | Fabric capacity (F SKU) only | any Fabric or Power BI license | any Fabric or Power BI license |
| Data source | one or more Fabric items with Delta tables, also through shortcuts | one Fabric item with a SQL analytics endpoint | any connector | any connector that supports DirectQuery |
| Query engine | VertiPaq | VertiPaq, DirectQuery on fallback | VertiPaq | the source |
| What refresh does | framing: metadata only, seconds | framing: metadata only, seconds | full or incremental data copy | nothing to copy |
| SQL views as tables | no (use Import or a materialized lake view) | yes, but always falls back | yes | yes |
| Combine with Import tables | yes | no (only through a composite model on top) | yes | yes |
| Calculated columns | preview, user context only | no | yes | yes |
| Gateway | not supported, cloud connections only | not supported, cloud connections only | yes | yes |

Three lines in this table drive most decisions.

1. **License.** If your workspace is not on a Fabric capacity, Direct Lake is not an option at all. Capacity sizing and prices are covered in [unit 6 on Fabric pricing and capacity](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/).
2. **Data source.** Direct Lake only reads Delta tables in OneLake. Getting data there is the job of [shortcuts and mirroring](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-shortcuts-mirroring/), pipelines and dataflows.
3. **Modeling freedom.** Import lets you shape data in Power Query. Direct Lake expects data preparation upstream, in Spark, T-SQL, pipelines or dataflows. If the model author cannot change the lakehouse, Microsoft suggests adding Import tables instead [1].

## How Direct Lake works: transcoding, framing and automatic updates

Direct Lake behaves differently from Import in three ways. You need all three to understand performance and freshness.

### Transcoding: columns load on demand

When a DAX query arrives, the model works out which columns it needs: the columns in the query plus the columns used by relationships and measures. Any of those columns that are not yet in memory are loaded in full from OneLake. Microsoft calls this on-demand loading *transcoding* [2]. Columns then stay resident until something removes them: a refresh after the Delta table changed, no query using the column for a while, or memory pressure on the capacity [2].

So the first person who opens a report after a reload waits longer than everyone after them. Microsoft describes four memory states for a Direct Lake model: cold, semiwarm, warm and hot, with "increasingly better performance from cold to hot" [5]. Once the needed column data is loaded, query performance is "on par with import mode" [5].

### Framing: refresh means "point at the new files"

A refresh of a Direct Lake model does not copy data. It runs *framing*: the model reads the Delta log of each table and updates its references to the latest Parquet files. Microsoft describes framing as "a low-cost operation" that "in most cases" takes only a few seconds [2].

Framing also defines what users see: queries return data as of the most recent framing, not the newest rows in the lake. If a long ETL job writes to several tables, you can frame after it finishes, so users never see half-loaded data [2].

Framing is incremental where possible. The model drops only the column segments that belong to changed or removed data and usually keeps the column dictionaries [2]. How you load the Delta tables decides how much survives: appends keep most data warm, while an overwrite erases the Delta log and forces a full cold reload [5].

### Automatic updates: the "Keep your Direct Lake data up to date" setting

The model setting **Keep your Direct Lake data up to date** is on by default. You find it in the Fabric portal in the semantic model settings, section **Refresh**. When it is on, the model frames automatically whenever Delta tables change, only for the changed tables [2].

Microsoft recommends leaving it on, especially for small and medium models with low-latency needs. Turn it off when consumers must not see data before an ETL process completes. Then trigger refresh yourself: manually, on a schedule or through the Power BI REST API, for example as the last step of a pipeline [2]. If automatic updates hit a non-recoverable error, Power BI suspends them until the next successful on-demand refresh [2].

## Direct Lake on OneLake vs Direct Lake on SQL

Direct Lake comes in two options. Many tutorials still describe only the second one, so check which one you have before you trust advice about fallback.

| | Direct Lake on OneLake | Direct Lake on SQL |
|---|---|---|
| Reads metadata and checks permissions through | OneLake APIs and OneLake security | the SQL analytics endpoint |
| Sources per model | one or more Fabric items | exactly one Fabric item |
| Fallback to DirectQuery | never; runs only in DirectLakeOnly mode | yes, controlled by Direct Lake behavior |
| SQL views | not supported as Direct Lake tables | supported, always fall back |
| SQL-level RLS, OLS, dynamic data masking | not applied | applied, causes fallback |
| Created from Power BI Desktop or the OneLake catalog in the service | yes | no |
| Created from the SQL analytics endpoint page | yes | yes |
| Power Query connector in the expression | Azure Data Lake Storage (`AzureStorage.DataLake`) | SQL Server (`Sql.Database`) or `OneLake.SqlAnalytics()` |

Sources: [1][2][3][4].

Microsoft's guidance is clear: Direct Lake on OneLake is "the recommended Direct Lake option" for new semantic models [2]. Use Direct Lake on SQL when you depend on security rules defined in the SQL analytics endpoint, when the model is based on SQL views, or when you explicitly want unsupported queries to fall back instead of failing [3].

**How to tell which one you have.** Open the model in Power BI Desktop (live edit) or web modeling, go to **TMDL view** and drag the **Expressions** node into the editor. An `AzureStorage.DataLake(...)` expression means Direct Lake on OneLake. A `Sql.Database(...)` or `OneLake.SqlAnalytics()` expression means Direct Lake on SQL [3][4].

**Switching from SQL to OneLake** is possible in TMDL view by replacing the `Sql.Database` expression with an `AzureStorage.DataLake` expression that points to the OneLake item. Create a restore version first. Microsoft does not recommend the switch if the model uses SQL analytics endpoint views [4].

## The fallback rules: when Direct Lake becomes DirectQuery

Fallback only exists for Direct Lake on SQL. A query stays in Direct Lake mode only when all of these conditions are true [2]:

- No table in the model has SQL row-level security defined at the SQL analytics endpoint.
- No table has SQL dynamic data masking defined at the endpoint.
- No table has SQL object-level security defined at the endpoint.
- No table is based on an unmaterialized SQL view.
- No single table exceeds the guardrails for Parquet files, row groups or rows of your SKU.
- The model was refreshed (framed) after the Delta tables were created or changed.

One sentence catches many teams: "A single table that exceeds any guardrail limit prevents Direct Lake mode for the entire model" [2]. Memory pressure that prevents loading the needed columns is another typical reason [6].

### Direct Lake behavior: Automatic, DirectLakeOnly, DirectQueryOnly

For Direct Lake on SQL, the model property **Direct Lake behavior** decides what happens when the conditions are not met [2]:

| Value | What happens | Use it for |
|---|---|---|
| Automatic (default) | the query silently falls back to DirectQuery; reports keep working, maybe slower | production, when availability matters more than speed |
| DirectLakeOnly | the query fails with an error | development, to find and fix every fallback cause |
| DirectQueryOnly | every query uses DirectQuery | development, to measure the worst case |

Set it in **Model view > Properties** pane of the semantic model, or through the Tabular Object Model (`Model.DirectLakeBehavior`) or TMSL [2]. Direct Lake on OneLake has no such choice. It always behaves like DirectLakeOnly [2].

### What Direct Lake on OneLake does instead

If a Direct Lake on OneLake table breaks a guardrail, the result is not slow but broken: "refresh fails and the model cannot be queried until the Delta tables are optimized to fall within guardrail limits" [1]. SQL-level RLS is not applied at all, because Direct Lake on OneLake does not go through the SQL analytics endpoint. It uses OneLake security instead [1][7]. If you rely on SQL RLS in a warehouse, test before you switch.

### Fixing the common causes

Microsoft maps each fallback reason to a fix [2]:

| Cause | Fix |
|---|---|
| Table not framed | refresh the model; after adding tables through TOM or TMSL, always refresh before querying |
| Table based on a SQL view | materialize the view as a Delta table, or accept DirectQuery for that table |
| Table does not exist | check that the Delta table exists; look for schema drift or deleted tables |
| OLS, RLS or dynamic data masking at the SQL endpoint | move the security into the semantic model, or accept fallback |
| Delta table over the guardrails | run `OPTIMIZE` and `VACUUM`; if still too big, move to a larger SKU |
| Capacity under memory pressure | reduce concurrent workloads, optimize other models or scale up |
| Transient error | retry; if it persists, check capacity health and refresh |

## How to check whether a query fell back

Use one of three checks, from quickest to most detailed.

1. **DAX query.** Run `EVALUATE TABLETRAITS()` in DAX query view. The `[DirectLakeFallbackInfo]` column shows the fallback reason per table. `None` means the table runs in Direct Lake mode [2].
2. **Performance analyzer in Power BI Desktop.** Create a report with a live connection to the model (**OneLake catalog > Power BI semantic models > Connect**), add a visual, open **View > Performance analyzer**, select **Start recording** and **Refresh visuals**. If a visual shows a **Direct query** line, that query fell back [6]. See also the glossary entry [Performance analyzer](https://www.m365.fm/entity/power-bi-performance-analyzer/).
3. **SQL Server Profiler.** Connect to the workspace's XMLA endpoint as server type Analysis Services, choose the model, and trace the events `DirectQuery_Begin` and `DirectQuery_End` plus the `VertiPaq_SE_Query` events. DirectQuery events suggest fallback. VertiPaq storage engine events mean Direct Lake mode [6]. Microsoft notes that a few DirectQuery events, such as engine edition checks and some OLS checks, are normal and do not mean fallback [6].

## Capacity guardrails per Fabric SKU (as of December 2026)

Direct Lake has hard limits per table and per model. They depend on the Fabric SKU of the capacity that hosts the model [1].

| Fabric SKU | Parquet files per table | Row groups per table | Rows per table (millions) | Max model size on disk/OneLake (GB) | Max memory (GB) |
|---|--:|--:|--:|--:|--:|
| F2, F4, F8 | 1,000 | 1,000 | 300 | 10 | 3 |
| F16 | 1,000 | 1,000 | 300 | 20 | 5 |
| F32 | 1,000 | 1,000 | 300 | 40 | 10 |
| F64 | 5,000 | 5,000 | 1,500 | unlimited | 25 |
| F128 | 5,000 | 5,000 | 3,000 | unlimited | 50 |
| F256 | 5,000 | 5,000 | 6,000 | unlimited | 100 |
| F512 | 10,000 | 10,000 | 12,000 | unlimited | 200 |
| F1024 to F8192 | 10,000 | 10,000 | 24,000 | unlimited | 400 |

Reading notes [1]:

- Model size is checked for the whole model; the other limits per query.
- Max memory is not a guardrail. Larger data still works but gets slower because columns are paged in and out.
- Microsoft lists P SKUs next to the matching F SKUs (P1 next to F64), but P SKUs are being retired [1].

## Keeping Delta tables healthy for Direct Lake

Direct Lake performance "depends on well-tuned Delta tables" [1]. The checklist [5][9]:

- **V-Order.** Direct Lake loads V-Ordered data faster [5]. For Spark-written lakehouse tables, enable V-Order or the `readHeavyForPBI` resource profile; for warehouses, keep the default V-Order setting [9].
- **Row groups.** The ideal row group size for Direct Lake is between 1 million and 16 million rows. Larger row groups are fine if the data compresses well. Microsoft advises: "Generally, don't change the default row group size" [5].
- **Few files.** Many small Parquet files and row groups slow down transcoding and push you toward the guardrails. Near-real-time loading needs frequent maintenance [5].
- **Load pattern.** Prefer appends. Overwrites force a full reload. Deletes on large tables are cheaper when the Delta table is partitioned, for example by date [5].
- **Maintenance.** For tables with many small files, run a one-time `OPTIMIZE`, then enable auto compaction. For streaming writes, enable auto compaction and optimize write [9].
- **Column cardinality.** High-cardinality columns slow down queries. Reduce cardinality where you can [5].

The design of the tables matters as much as their physical layout. Direct Lake on SQL does not support calculated columns, and on OneLake they are preview only, so every column you want to filter or group by should exist in the Delta table already. That is why [the star schema unit](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-star-schema-modeling/) follows this one.

## How to create a Direct Lake model

There are three common paths [3][4]:

| Path | Steps | Result |
|---|---|---|
| Power BI Desktop | **OneLake catalog** > select a lakehouse or warehouse > **Connect** > name the model, pick a workspace, select tables > **OK** | Direct Lake on OneLake |
| Power BI service | **Create** > **OneLake catalog** > select the item and tables | Direct Lake on OneLake |
| SQL analytics endpoint | open the endpoint of a lakehouse or warehouse > **New semantic model** > choose the option | either option; the default follows the endpoint's access mode |

In Power BI Desktop the model is created in the workspace, not on your PC. You are *live editing*: changes save straight to the workspace, there is no undo, and version history creates a version at the start of each session [4]. The **Report** view is gone while live editing (unless you live edit through a PBIP), so build reports in a separate file with a live connection. The **Refresh** button runs a schema refresh plus reframing. A column renamed at the source disappears from the model on the next schema refresh unless you update its `SourceLineageTag` in TMDL view [4].

After creation, export to a Power BI Project (**File > Export > Power BI Project (PBIP)**) if you want local source control; [unit 16](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-git-integration-pbip/) covers that workflow [4]. With [deployment pipelines](https://www.m365.fm/entity/fabric-deployment-pipelines/), Direct Lake on OneLake has no data source rules: use text M parameters for workspace and item IDs instead [3].

## Permissions in short

By default Direct Lake uses single sign-on, so each user needs read access to the data, not only to the report. If users may query the model but not the lakehouse, bind the model to a cloud connection with a fixed identity and leave SSO disabled. Whoever refreshes, framing also checks that the model owner can read the source tables [7]. Row-level security is covered in [unit 14](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-row-level-security/).

## Decision guide: which storage mode for which table

Use these questions in order. The first "yes" usually decides.

1. **Is the workspace on a Fabric F capacity?** No: Import or DirectQuery. Direct Lake is not available [1].
2. **Is the data already in OneLake as Delta tables, or can it be landed there?** No: Import (or DirectQuery if freshness requires it) [1].
3. **Is the table large, refreshed often or too big to copy?** Yes: Direct Lake. This is the case Microsoft names as ideal [1].
4. **Do you rely on SQL RLS, OLS or views in the SQL analytics endpoint?** Yes: Direct Lake on SQL, or move the logic into Delta tables and model security and use Direct Lake on OneLake [3].
5. **Does a small dimension come from a source outside Fabric, or need Power Query shaping you cannot do upstream?** Yes: add it as an Import table in a Direct Lake on OneLake composite model [3].
6. **Must numbers be live to the second from an operational system that stays outside Fabric?** Yes: DirectQuery for that table.

## Worked example: a 900-million-row sales model

*Illustrative example.* A retailer lands point-of-sale data in a Fabric lakehouse every hour. The gold layer has a fact table `fact_sales` with 900 million rows and six dimensions. Finance wants a budget table from an Excel file on SharePoint. 1,200 employees read the reports. The capacity is F64.

**Step 1: choose the option.** The data is in OneLake and large, so Direct Lake fits. No SQL views or SQL RLS are involved, and the budget table needs Import. The team chooses Direct Lake on OneLake, because only that option can mix Direct Lake and Import tables in one model [1][3].

**Step 2: check guardrails.** On F64 a table may have 1,500 million rows and 5,000 Parquet files or row groups [1]. A quick check in a notebook shows `fact_sales` at 900 million rows but 6,200 small files from hourly appends. On Direct Lake on OneLake that would make refresh fail [1]. The data engineer runs `OPTIMIZE` once and enables auto compaction [9]. The file count drops below the limit.

**Step 3: build the model.** In Power BI Desktop the developer creates the model from the OneLake catalog with the seven tables. The budget table is added as an Import table in web modeling [4].

**Step 4: control freshness.** Hourly loads touch several tables. The team turns off **Keep your Direct Lake data up to date** and adds a semantic model refresh as the last activity of the pipeline, so users never see a half-loaded hour [2].

**Step 5: verify.** `EVALUATE TABLETRAITS()` shows `None` for all Direct Lake tables [2]. After the first cold queries, visuals respond like an Import model [5].

**Step 6: licensing.** Because the capacity is F64, the 1,200 viewers with a Fabric free license and a viewer role can open the reports. On F32 they would each need Pro or PPU, and the fact table would also break the 300-million-row guardrail [1][8].

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Treating all Direct Lake models as "falls back to DirectQuery" | teams expect slow reports, but get refresh failures on Direct Lake on OneLake | check the expression in TMDL view and learn which option you run |
| Leaving Automatic behavior on during development | fallback hides design problems until production load | use DirectLakeOnly in development, Automatic only where needed |
| Building tables on SQL views | permanent DirectQuery for those tables | materialize the view as a Delta table |
| Ignoring small files | one table breaks a guardrail and slows or breaks the whole model | schedule `OPTIMIZE`, enable auto compaction |
| Forgetting the model owner | framing fails after the owner loses access | use a service account or keep ownership current |

## Limits and licensing (as of December 2026)

- **License:** Direct Lake requires a Fabric capacity subscription. Import and DirectQuery work with any Fabric or Power BI license [1].
- **Viewers:** On F64 and larger, users with a Fabric free license and a viewer role can view Power BI content. On F SKUs below F64, each viewer needs Pro or PPU [8].
- **One-side uniqueness:** Queries fail if a one-side column of a relationship contains duplicates [1].

## FAQ

### Is Direct Lake faster than Import?

Not faster, but comparable once the data is in memory. Microsoft says query performance in the warm state is "on par with import mode" [5]. The first queries after a cold start are slower, because columns load on demand [2][5]. Direct Lake wins on refresh time and data latency, not on raw query speed.

### Why does my Direct Lake model fall back to DirectQuery?

Only Direct Lake on SQL falls back. Typical causes are SQL views, SQL-level RLS, OLS or dynamic data masking, tables that were not framed after a change, tables over the SKU guardrails and memory pressure [2][6]. Run `EVALUATE TABLETRAITS()` to see the reason per table [2].

### How do I turn off Direct Lake fallback?

Set the model property **Direct Lake behavior** to **DirectLakeOnly** in Model view, or set `Model.DirectLakeBehavior` through TOM. Queries that cannot run in Direct Lake then fail with an error instead of falling back [2]. Or switch to Direct Lake on OneLake, which never falls back [2].

### Does Direct Lake need Power BI Premium or a Fabric capacity?

It needs a Fabric capacity subscription (F SKU) [1]. Microsoft's guardrail table still lists Premium P SKUs, but P SKUs are being retired and new deployments should use F SKUs [1]. Viewers on capacities below F64 also need Pro or PPU licenses, as of December 2026 [8].

### Can I use calculated columns in Direct Lake?

On Direct Lake on SQL, no. On Direct Lake on OneLake, calculated columns are in preview and limited to user context, and calculated tables that reference Direct Lake tables are preview too, as of December 2026 [1]. The better practice is still to create the column in the lakehouse or warehouse.

## Conclusion and next steps

Direct Lake does not end the Import vs DirectQuery choice. It adds a third mode that reads Delta tables in OneLake with the speed of VertiPaq and the freshness of a lake. It fits large, IT-managed data on Fabric capacity. Import stays right for small and self-service models. DirectQuery stays right for live data outside Fabric. The two Direct Lake options have opposite fallback rules: Direct Lake on SQL falls back quietly, Direct Lake on OneLake fails loudly. Both depend on healthy Delta tables and a clean table design.

Start this week:

1. Open each Direct Lake model in TMDL view and note whether it is on OneLake or on SQL.
2. Run `EVALUATE TABLETRAITS()` on every model and fix any fallback reason.
3. Compare your largest tables against the guardrail row for your SKU.
4. Schedule `OPTIMIZE` or enable auto compaction for tables with many small files.
5. Decide per model whether automatic updates fit your ETL timing.

Next, continue with [unit 12 on star schema modeling](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-star-schema-modeling/), because Direct Lake reads your tables as they are. If you skipped them, revisit [unit 2 on OneLake](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-onelake/) and [unit 4 on lakehouse vs warehouse](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-lakehouse-vs-warehouse/). Glossary entries on m365.fm: [Direct Lake](https://www.m365.fm/entity/direct-lake/), [Fabric capacity](https://www.m365.fm/entity/fabric-capacity/) and [Fabric lakehouse](https://www.m365.fm/entity/fabric-lakehouse/). All units are on the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, Fabric, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read from their published source files in the MicrosoftDocs/fabric-docs GitHub repository (raw.githubusercontent.com), because learn.microsoft.com blocks scripted access; "last updated" dates are the `ms.date` values in those files.

1. Direct Lake overview (last updated September 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview (S)
2. How Direct Lake works (last updated September 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-how-it-works (S)
3. Develop Direct Lake semantic models (last updated September 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-develop (S)
4. Direct Lake in Power BI Desktop (last updated August 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-power-bi-desktop (S)
5. Understand Direct Lake query performance (last updated June 3, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-understand-storage (S)
6. Analyze query processing for Direct Lake semantic models (last updated April 24, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-analyze-query-processing (S)
7. Integrate Direct Lake security (last updated September 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-security-integration (S)
8. Microsoft Fabric concepts and licenses (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/licenses (S)
9. Cross-workload table maintenance and optimization (last updated August 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/table-maintenance-optimization (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): SQLBI "What is the right choice between Direct Lake and Import mode in Power BI?" and decision PDF, Coeo "Import mode vs Direct Lake in Power BI" (June 2026), Texas A&M Power BI and Fabric learning path (query modes), Fabric community threads, personal blogs and Medium tests.

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 11 "Direct Lake" ("Direct Lake versus Import and DirectQuery, and its fallback rules."). Video: 9FGS6o6R3c4 "Power BI Direct Lake: The End of Import vs DirectQuery?" (13:58). No English summary in `data/video_seo/en.json.gz` and no German transcript in `transcripts/de/`, so the video content could not be checked. The article only answers the question in the video title and warns in general that older material often describes only Direct Lake on SQL. If the video says that Direct Lake always falls back to DirectQuery or never supports calculated columns, that is outdated for Direct Lake on OneLake (see [1][2]).
- Boundaries: semantic model basics (unit 10), star schema (unit 12), DAX (unit 13), RLS (unit 14), capacity pricing (unit 6), PBIP and Git (unit 16) are only linked.
- Volatile: preview status of calculated columns and calculated tables on Direct Lake on OneLake; guardrail values per SKU; P SKU retirement wording; licensing threshold F64. Recheck quarterly.
- Our recommendation, not from a source: the order of the decision guide questions, the common mistakes table, the worked example (illustrative numbers).

## Review log

### Round 1: draft 2026-12-08

- Draft written from 10 Microsoft Learn sources opened today (read as GitHub source files of the Learn pages; `ms.date` used as last updated date). No pre-written source article existed for this course (addendum of 2026-12-08). Video context: title only, see above.
- Competitive analysis based on one web search on 2026-12-08.
- Internal links: course page (3x), units 10 (previous), 12 (next, 3x), 2, 3, 4, 6, 14, 16 (slugs from `artikel-slugs.txt`, written in parallel); entities semantic-model, delta-table, onelake, vertipaq, power-bi-performance-analyzer, fabric-deployment-pipelines, direct-lake, fabric-capacity, fabric-lakehouse, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,552. First draft had about 5,500 words; the security section was cut to a short permissions note (RLS is unit 14), the creation paths became a table, two FAQs were removed.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked against fabric-docs source files: Direct Lake overview (September 2, 2026), How Direct Lake works, Develop, Power BI Desktop, security integration, query performance, table maintenance. Confirmed: Direct Lake on OneLake never falls back (DirectLakeOnly) and is the recommended option for new models; fallback conditions, DirectLakeBehavior values, TABLETRAITS, guardrail table per SKU, creation paths, calculated columns on OneLake preview and user context only, calculated tables preview, none on SQL. The April 2025 dimension table page is still outdated on calculated columns, as stated.
- Correction: Report view is removed while live editing unless you live edit through a PBIP [4].
- Word count (`wc -w`, H1 to end of conclusion): 4,559.
- No exam codes, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent: the short answer before the first H2 gives the mode choice and the fallback rule. Keyword in H1, intro and an H2; meta title 52 characters, description count corrected to 137; FAQ 5; course page 2x (Round 1 note said 3x); previous (unit 10) and next (unit 12) links correct.
- Overlap: removed the "Older material" bullet on the outdated calculated-column statement, which the star schema unit covers; source 10 removed with it (it was the last number, numbering stays consistent).
- Expert check: guardrail note "other limits per query" confirmed against the overview source file.
- Word count (`wc -w`, H1 to end of conclusion): 4,521.
- No exam codes, no em dashes, no YouTube links.
