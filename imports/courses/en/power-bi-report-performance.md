# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power BI Performance Analyzer: Find and Fix Slow Reports (56 characters) |
| Meta description | Use Power BI Performance Analyzer to find slow visuals, read DAX query vs visual display times, and fix the model, measures and report page. (139 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-report-performance/` |
| Main keyword | Power BI Performance Analyzer |
| Search intent | How-to and troubleshooting: "My Power BI report is slow. How do I find which visual or query is the problem, and what do I change?" Audience: report authors in Power BI Desktop and the Power BI service |
| Secondary keywords | slow Power BI report, Power BI report performance, Performance Analyzer DAX query visual display other, Optimize ribbon pause visuals, query reduction Power BI, optimize DAX measures, too many visuals Power BI, DAX query view Power BI |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,319 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Power BI report performance analyzer optimize slow report" and "Power BI Desktop Optimize ribbon pause visuals optimization presets query reduction". Page one is almost entirely Microsoft Learn: the Performance Analyzer article, the report performance troubleshooting flowchart, the Optimize ribbon article, and several training units ("Use Performance analyzer to diagnose issues", "Tune report performance", "Review performance of measures, relationships, and visuals"). Below them are community forum threads and book excerpts.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "Use Performance Analyzer to examine report performance" | exact button names, category definitions, Copy query, Run in DAX query view | no method for testing, no guidance on what to do with the numbers |
| learn.microsoft.com "Troubleshoot report performance" (flowchart) | capacity vs report decision path | dated December 2024, mentions Premium per capacity, no report-level fixes |
| learn.microsoft.com training units | good interpretation rules and DAX tips | spread over many units, written for model developers |
| Forum threads | real cases | single fixes without a method |

**Gaps this article fills:** One repeatable method for report authors: how to take a clean measurement, how to read the four duration categories, which fix belongs to which category, and how to confirm the fix. It adds a worked example with before and after numbers, the Optimize ribbon features (pause visuals, presets, apply-all slicers), the service side (when the problem is capacity, not the report) and the limits of the tool. Storage mode choice and Direct Lake fallback have their own unit (13) and are only linked.

---

# Power BI Performance Analyzer: Find and Fix Slow Report Visuals

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Power BI Performance Analyzer records how long each visual on a report page takes to load and splits the time into DAX query, visual display, Direct query and Other [1]. Open it in Power BI Desktop from the **Optimize** ribbon, select **Start recording**, then **Refresh visuals** [1]. Fix the largest category first: a long DAX query points to the model or the measure, a long visual display to a visual that draws too much data, and a long Other to a page with too many visuals waiting in line [1][3].

> **Key takeaways**
> - Performance Analyzer measures per visual and per interaction. It tells you which visual is slow and why, not only that the page is slow [1].
> - Durations include time spent waiting in a queue, because most visual work runs on one UI thread. A high Other value often means "too many visuals", not "slow visual" [1][3].
> - **Copy query** gives you the visual's DAX query. **Run in DAX query view** lets you test and rewrite it in Desktop [1].
> - Measure with a cold cache. Cached results make the second run look fast and hide the real query time [3].
> - Microsoft's training suggests no more than eight visuals per report page as a general guideline; each visual sends its own queries [5].
> - If the report is fast in Desktop but slow for users, the cause may be capacity, gateway or network. Use the Fabric Capacity Metrics app and Microsoft's troubleshooting flowchart [6][8].

> **About this unit:** This is unit 12 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed how [calculation groups](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-calculation-groups/) cut the number of measures. This unit shows how to measure and fix the speed of the report those measures feed. The next unit compares [Import, DirectQuery and Direct Lake](https://www.m365.fm/learn/course/power-bi-reporting-professional/direct-lake-vs-import-directquery/).

## Why reports get slow

A slow Power BI report is rarely one big problem. It is usually several small decisions that add up: a page with 25 visuals, a table visual with 200,000 rows, a measure that iterates over the whole fact table, a relationship on a GUID column, a custom visual that redraws slowly. The video in this unit, "Why Your Power BI Report is Slow (And How to Fix It)", starts from that frustration. The useful answer is not a list of tips but a method: measure, find the largest cost, fix one thing, measure again.

Microsoft's optimization guide puts it simply: "The more data that a visual needs to display, the slower that visual is to load" [7]. It also states that it is "highly recommended you limit the number of visuals on a particular report page to only what is necessary" [7]. Performance Analyzer is the tool that tells you which of these rules your report breaks.

Speed matters beyond human readers too. Microsoft's training notes that Copilot and data agents query the semantic model with generated DAX, and "A measure that takes five seconds for a human user takes the same five seconds for Copilot" [4]. A slow model is a slow AI experience, which matters for [unit 18 on Copilot in Power BI](https://www.m365.fm/learn/course/power-bi-reporting-professional/copilot-in-power-bi/).

## Open Performance Analyzer and record a page

### In Power BI Desktop

1. Open the report and go to the page you want to test.
2. On the **Optimize** ribbon, select **Performance analyzer**. The pane opens on the right [1]. The same button is also on the **View** ribbon [2].
3. Select **Start recording** [1].
4. Select **Refresh visuals** in the pane. Power BI reloads every visual on the current page and records the timing [1].
5. Interact like a reader: change a slicer, cross-filter a chart, open a drillthrough. Each interaction becomes its own section in the pane [1][3].
6. Select **Stop**. The results stay in the pane [1].
7. Select **Export** to save the log as a .json file if you want to compare runs or share them [1].
8. Select **Clear** before the next run. Cleared data is not saved [1].

To time a single visual, use **Analyze this visual** in the visual's top-right corner while recording. It refreshes that visual alone [1].

### In the Power BI service

Open the report, select **Edit**, then **View > Performance Analyzer** [1]. This is useful when you have no Desktop file or the model is large. One difference: **Run in DAX query view** is not available in the service. Instead, open the data model from the report and run the copied query in DAX query view in web modeling [1].

See also the glossary entry [Performance analyzer](https://www.m365.fm/entity/power-bi-performance-analyzer/).

## Take a clean measurement

Performance numbers are only useful if they are comparable. Four habits make them so.

**Clear the visual cache before each test.** Microsoft's training says: "Clear the visual cache before measuring to get accurate results. In Power BI Desktop, you find this option in the Performance analyzer pane. Cached data can mask actual query performance" [3]. The main Performance Analyzer page does not describe this option [1]. Keep in mind that **Refresh visuals** re-sends the queries, but the engine behind Desktop can still answer from its own cache. If your build has no clear-cache option, or you need reliable cold numbers for one query, close and reopen the file before each test, or use **Clear Cache** in the free DAX Studio before running the copied query. Without a cold start, the second run is always faster and you think you fixed something.

**Start from a quiet state.** A practical habit (ours, not Microsoft's): open a blank page, start recording, then switch to the page under test. You then capture the page load as a reader sees it, without noise from the previous page.

**Record the same interactions every time.** Write down a short script: page load, select "2026" in the year slicer, click one bar, open one drillthrough. Run it before and after each change.

**Measure on realistic data.** A Desktop file with a sample of the data will hide problems that only appear at full volume. If the production model is much larger, repeat the test in the service.

## Read the results: the four duration categories

Each visual line in the pane expands into categories. Microsoft defines them like this [1]:

| Category | Microsoft's definition | What a high value usually means | First fixes |
|---|---|---|---|
| DAX query | "the time between the visual sending the query and the semantic model or Analysis services model returning the results" | the measure or the model is slow | rewrite the measure, reduce cardinality, fix relationships |
| Direct query | "the time for the external query to return results" (DirectQuery tables only) | the source database or query folding is slow | source indexes, aggregations, storage mode (unit 13) |
| Visual display | "the time required for the visual to draw on the screen, including the time required to retrieve any web images or geocoding" | too many data points, heavy custom visual, images, maps | Top N filters, fewer points, built-in visual |
| Other | "the time required by the visual for preparing queries, waiting for other visuals to complete, or performing other background processing" | the visual waited for others | fewer visuals per page |

A fifth line, **Evaluated parameters (preview)**, shows "the time spent evaluating the field parameters within a visual" [1].

Microsoft's training gives the rule for reading them: "focus on the largest contributor first. If the DAX query time dominates, the problem is in the model or the measure. If visual display time is high, the visual itself is rendering too much data. If Direct query time is large, the external data source or query folding might be the issue" [3]. It also calls DAX query "the most common bottleneck" [3].

There are no official millisecond targets. The training uses relative judgment: "If one visual takes 5,000 ms and all others take under 200 ms, that one visual is the focus area" [3]. That is the right mindset. Sort by duration, look at the top three, ignore the rest until they are fixed.

### The queue trap

The most misread number is **Other**. Microsoft explains: "Most canvas and visual operations execute sequentially on a single User Interface thread... The reported durations include time spent queued while other operations complete" [1]. On a page with 20 visuals, the last visuals may show seconds of Other time while their own query took 50 ms. They are not slow; they are waiting. Removing or merging visuals fixes this. Optimizing the last visual's DAX does not.

## From finding to fix: DAX query is high

When a visual's DAX query time dominates, select **Copy query** in the pane to get the exact DAX query the visual sends [1]. Then:

1. Select **Run in DAX query view** (Desktop) to open the query in DAX query view, run it, and edit it [1]. Microsoft's page even suggests a Copilot prompt for simplifying the generated query: "Remove the VARs and TOPN and simplify this DAX query" [1].
2. Find the measure that costs the time. Comment out measures in the query one by one, or test each measure alone.
3. For a deeper look, Microsoft's training suggests pasting the query into DAX Studio and enabling **Server Timings** "to see exactly where time is spent" [5]. DAX Studio is a free community tool, not part of Power BI.

Typical measure fixes, all from Microsoft guidance:

- **Use variables for repeated expressions.** "Variables store the result of an expression once and reuse it, which can cut query time roughly in half for formulas with repeated subexpressions" [4]. A YOY% measure that computes prior year twice is the classic case.
- **Filter columns, not tables.** Prefer `CALCULATE ( [Sales], KEEPFILTERS ( 'Product'[Color] = "Red" ) )` over `CALCULATE ( [Sales], FILTER ( 'Product', 'Product'[Color] = "Red" ) )`. Boolean filter arguments are what the in-memory column store is optimized for [9]. Use `FILTER` only when the condition needs a measure or several columns [9].
- **Avoid iterators when a plain aggregation does the job.** `SUM ( Sales[LineTotal] )` instead of `SUMX ( Sales, ... )` when the column already exists. "Iterator functions aren't inherently bad", but their cost "scales with table size" [4].
- **Split very complex measures** into smaller component measures [4].

Typical model fixes, also from Microsoft guidance:

- **Reduce cardinality.** "Relationships on columns with millions of unique values (like GUIDs) are slower to traverse than relationships on columns with lower cardinality. If possible, use integer surrogate keys instead" [5]. Remove high-cardinality columns that no report needs [5]. The [VertiPaq](https://www.m365.fm/entity/vertipaq/) engine compresses low-cardinality columns much better. To find the biggest columns, DAX Studio's **View Metrics** (VertiPaq Analyzer) lists size and cardinality per table and column.
- **Limit bidirectional relationships.** They "increase the complexity of query evaluation. Use bidirectional filtering only when necessary, such as for many-to-many relationships" [5]. See [unit 7 on relationships](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-relationships/).
- **Turn off auto date/time.** "Each date column that generates a hidden auto date/time table increases the model size and also extends the data refresh time" [10]. Microsoft recommends disabling the global option if you do not use it [10]. Use one proper date table instead, as in the [star schema unit](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-star-schema/).
- **Move static calculations upstream.** Calculated columns built in Power Query or in the source "compress more efficiently than DAX calculated columns" [4]. This also shortens refresh [4]. The trade-off is covered in [unit 9 on calculated columns vs measures](https://www.m365.fm/learn/course/power-bi-reporting-professional/calculated-columns-vs-measures/).

For a model-wide check, Microsoft's training points to Best Practice Analyzer, which checks a semantic model "against a set of more than 60 rules that cover performance, DAX expressions, error prevention, and maintenance", and a Memory Analyzer notebook that shows storage statistics per table, column and relationship [5].

## From finding to fix: visual display or Other is high

These are the report author's own levers. No model change is needed.

**Fewer visuals per page.** "Each visual sends queries independently. A page with 30 visuals queries the model 30 times on load" [5]. Microsoft's training suggests "no more than eight visuals per report page" as a general guideline [5]. Ways to get there:

- Merge several cards into one multi-row card or a small table.
- Move detail into drillthrough pages and report page tooltips, which Microsoft recommends for exactly this reason [7].
- Replace decorative shapes and text boxes that only repeat titles. They also take a slot on the UI thread.
- Use bookmarks or a visual switch only if the hidden visuals do not load at the same time; test it with Performance Analyzer.
- Turn off interactions that nobody uses. **Format > Edit interactions** lets you set a visual to "None" for another visual, so a click no longer re-queries it.

**Less data per visual.** Microsoft suggests a Top N filter on large visuals and to "set the max item to larger than what users would need, for example, 10,000" [7]. A table visual that shows every invoice line is a report, not a dashboard; a paginated report may serve that need better.

**Careful with custom visuals.** "Poorly optimized Power BI visuals can negatively affect the performance of the entire report" [7]. If a custom visual shows a high visual display time, compare it with the closest built-in visual on the same data.

**Maps and images.** Visual display includes "the time required to retrieve any web images or geocoding" [1]. Geocoding on city names is slower than latitude and longitude in the model.

## The Optimize ribbon: author faster, query less

The **Optimize** ribbon in Power BI Desktop groups the tools that reduce queries while you build and while readers interact [2].

| Feature | What it does | When to use it |
|---|---|---|
| **Pause visuals** | "When paused, the *entire report is paused*." Visuals show "Visual has pending changes" and "No queries are sent to the data source until refreshed or the report is unpaused" [2] | building pages on large or DirectQuery models |
| **Refresh visuals** | refreshes all visuals and keeps the report paused [2] | checking results while paused |
| **Optimization presets: Query reduction** | "Turns off cross-highlighting and cross-filtering and adds an Apply button to the filter pane. This setting is best for DirectQuery connections" [2] | DirectQuery reports with slow sources |
| **Optimization presets: Interactivity** | allows cross-highlighting, cross-filtering and real-time slicer changes; "the default setting for Power BI Desktop" [2] | Import models |
| **Optimization presets: Customize** | opens the query reduction options so you pick features one by one [2] | mixed needs |
| **Apply all slicers / Clear all slicers buttons** | apply or clear all slicers in one click, "reducing the number of unnecessary visual queries the slicers send" [2] | pages with many slicers |
| **Performance analyzer** | opens the pane described above [2] | measuring |

Pause visuals has rules you should know [2]: tooltips are disabled, the filter pane is not affected, automatic page refresh is paused, the report stays paused when you reopen it, and the status bar shows "Visuals queries are paused". If cached data matches the visual configuration, Desktop may use it instead of sending a query.

Microsoft says the Optimize ribbon is "most useful" for DirectQuery reports, because most visual changes send queries to the source [2].

## When the problem is not the report

Sometimes Performance Analyzer shows fast visuals in Desktop, yet users complain. Microsoft's troubleshooting flowchart walks through this case [6]:

- **On a capacity:** use the Fabric Capacity Metrics app. If the capacity often runs out of resources, manage or scale it. If not, investigate capacity activity during typical report use [6]. Microsoft also notes it is retiring the Power BI Premium per-capacity SKUs and recommends Fabric capacity (F SKUs) [6][7].
- **On shared capacity (Pro workspaces):** capacity health cannot be monitored, so look for time-of-day or time-of-month patterns [6].
- **Slow in some regions only:** the data source is probably remote; look at architecture and the on-premises data gateway [6]. Microsoft advises keeping "data sources, gateways, and your Power BI capacity as close as possible. Preferably, they reside within the same region" [7]. The gateway itself is covered in [unit 4](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-gateway/).
- **Slow only on certain devices or browsers:** raise a support ticket [6].
- **Slow everywhere, no pattern:** go back to Performance Analyzer and optimize the report, model or DAX [6].

Microsoft's monitoring page adds two more tools: **Query Diagnostics** in Power Query for slow refresh and query steps, and **SQL Server Profiler** to trace queries against Power BI Desktop's local engine [8]. It also notes a limit: "The Performance Analyzer cannot be used to monitor Premium Per User (PPU) activities or capacity" [8].

Dashboards help as well. Dashboard tiles are cached (except live report tiles and streaming tiles), so pinning frequently used visuals to a dashboard can serve as a "first line of defense" [7]. With dynamic row-level security the cache is per user, which costs capacity [7].

## Worked example: a sales overview page from 9 seconds to under 2

The numbers below are illustrative, from a typical Import model of about 40 million sales rows. They show the method, not a benchmark.

**Starting point.** The "Sales overview" page has 22 visuals: 8 cards, 4 slicers, 3 bar charts, 2 line charts, a map, a table of invoice lines, 2 text boxes and a custom gauge. Readers say the page takes "forever".

**Measurement 1.** Blank page, clear cache, start recording, switch to the page, wait, stop. The slowest lines:

| Visual | DAX query | Visual display | Other | Total |
|---|---|---|---|---|
| Invoice lines table | 4,500 ms | 1,200 ms | 300 ms | 6,000 ms |
| Map (city names) | 400 ms | 2,100 ms | 1,500 ms | 4,000 ms |
| Card "Margin YOY%" | 1,800 ms | 20 ms | 2,900 ms | 4,720 ms |
| Last card in the row | 40 ms | 15 ms | 8,600 ms | 8,655 ms |

The last card is the slowest by total, but its own query took 40 ms. It waited behind 21 other visuals. Fixing it means fewer visuals, not better DAX.

**Fixes, one at a time, with a new measurement after each:**

1. **Invoice lines table.** Copy query, run it in DAX query view. The table shows every line with a margin measure that uses `FILTER ( Sales, ... )`. Replace the table filter with a Boolean column filter [9]. Move the table to a drillthrough page and add a Top N filter of 1,000 for the overview [7]. DAX query time on the overview drops to zero because the visual is gone.
2. **Margin YOY%.** The measure computes prior-year margin twice. Rewrite it with a variable and `DIVIDE` [4]. DAX query time falls from 1,800 ms to about 700 ms. If you use a time intelligence calculation group from [unit 11](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-calculation-groups/), the fix goes into the YOY% item once and helps every measure.
3. **Map.** Add latitude and longitude to the city dimension so the map no longer has to geocode city names, which Microsoft counts as visual display time [1]. Visual display drops sharply.
4. **Cards and decoration.** Replace eight cards with one multi-row card, remove two text boxes, drop the custom gauge. The page now has 10 visuals.
5. **Slicers.** Add an **Apply all slicers** button so four slicer changes send one round of queries, not four [2].
6. **Model.** Turn off auto date/time [10] and remove a GUID column nobody uses [5]. The file shrinks and refresh is faster.

**Measurement 2.** Same script, cleared cache. The slowest visual now takes about 900 ms, and the page is ready in under 2 seconds. The Other column is small everywhere, because there is no long queue.

**What to record.** Keep both exported .json files with the date and a one-line note per fix. When someone adds visuals next quarter, you have a baseline.

## Common mistakes

| Mistake | Why it misleads | Better |
|---|---|---|
| Testing with a warm cache | second runs look fast | clear the cache or reopen the file before every test [3] |
| Optimizing the visual with the highest total | its time may be queue time | look at the DAX query and visual display columns first [1] |
| Fixing five things at once | you do not know what helped | one change, one measurement |
| Only testing page load | slicer and cross-filter clicks are what readers do all day | record interactions too [1] |
| Blaming the report for capacity problems | Desktop is fast, service is slow | check the Capacity Metrics app and the flowchart [6] |
| Adding visuals "because there is space" | each visual queries the model on its own [5] | aim for about eight per page, use drillthrough and tooltips [5][7] |
| Leaving auto date/time on in every file | hidden date tables grow the model [10] | disable the global option, use one date table [10] |
| Measuring on a 10,000-row sample | hides cardinality and iterator costs | test on production-size data |

## Limits and licensing (as of December 2026)

- Performance Analyzer is part of the free Power BI Desktop and of report editing in the Power BI service [1]. No extra license is needed to use it on your own reports.
- It measures one session from the author's point of view. It does not show load across many users and "cannot be used to monitor Premium Per User (PPU) activities or capacity" [8]. For capacities, use the Fabric Capacity Metrics app [6][8].
- Durations include queue time on the UI thread [1].
- **Run in DAX query view** is available in Desktop only; in the service, open the data model and use DAX query view in web modeling [1].
- Microsoft's troubleshooting and optimization pages were last updated in December 2024 and still mention Premium per-capacity SKUs, which Microsoft is retiring in favor of Fabric F SKUs [6][7]. Capacity choice and pricing are in [unit 14 on licensing](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/).
- Storage mode has a large effect on speed. For Direct Lake models, Performance Analyzer can also show whether a query fell back to DirectQuery; the Fabric course article on [Power BI Direct Lake](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/) explains how. The storage mode choice itself is the topic of [unit 13](https://www.m365.fm/learn/course/power-bi-reporting-professional/direct-lake-vs-import-directquery/).

## FAQ

### How do I open Performance Analyzer in Power BI?

In Power BI Desktop, select **Optimize > Performance analyzer** (also on the View ribbon). In the Power BI service, open the report, select **Edit**, then **View > Performance Analyzer** [1][2].

### What does "Other" mean in Performance Analyzer?

Other is time for preparing queries, background work and waiting for other visuals to finish [1]. Because visuals run one after another on one UI thread, a high Other value usually means the page has too many visuals [1][3].

### Why is my Power BI report slow in the service but fast in Desktop?

The difference is often capacity load, the gateway or the distance between data source, gateway and capacity. Use Microsoft's troubleshooting flowchart and the Fabric Capacity Metrics app [6][7].

### How many visuals should a Power BI report page have?

Microsoft's training suggests no more than eight visuals per page as a general guideline, because each visual sends its own queries [5]. Use drillthrough pages and tooltips for detail [7].

### How do I see the DAX query behind a visual?

Start recording in Performance Analyzer, refresh the visual, expand its line and select **Copy query**. In Desktop, **Run in DAX query view** opens the query directly [1].

### Does Performance Analyzer work with DirectQuery?

Yes. Visuals on DirectQuery tables show a separate **Direct query** line with the time the source took to answer [1][2]. For DirectQuery reports, the **Query reduction** preset in the Optimize ribbon cuts the number of queries [2].

### What is the fastest fix for a slow Power BI report?

There is no single fix. In practice the quickest wins are fewer visuals per page, Top N filters on large tables, and rewriting the slowest measure with variables and column filters [4][7][9].

## Conclusion and next steps

A slow report is a measurement problem before it is a tuning problem. Performance Analyzer gives you the per-visual numbers: DAX query for the model and measures, Direct query for the source, visual display for the drawing, and Other for the queue. Clear the cache, record the same script every time, fix the largest category first, and measure again. Most report pages get fast with three moves: fewer visuals, less data per visual, and better measures. When Desktop is fast and the service is slow, look at capacity, gateway and network instead.

Start this week:

1. Pick the slowest page of your most used report and record a baseline with a cleared cache.
2. Export the result and list the three slowest visuals with their dominant category.
3. Copy the query of the slowest DAX visual and test it in DAX query view.
4. Cut the page to about eight visuals with drillthrough and tooltips.
5. Turn off auto date/time where you do not use it and record the page again.

Next, continue with [unit 13 on Import, DirectQuery and Direct Lake](https://www.m365.fm/learn/course/power-bi-reporting-professional/direct-lake-vs-import-directquery/), because storage mode sets the ceiling for every optimization in this unit. If your measures were the problem, revisit [unit 11 on calculation groups](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-calculation-groups/) and [unit 8 on DAX for beginners](https://www.m365.fm/learn/course/power-bi-reporting-professional/dax-for-beginners/). All units are listed on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, Fabric, Power BI, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session with WebFetch; "last updated" is the date shown on the page, or the page metadata date for training units.

1. Use Performance Analyzer to examine report performance (last updated December 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/performance-analyzer (S)
2. Optimize ribbon in Power BI Desktop (last updated November 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-optimize-ribbon (S)
3. Use Performance analyzer to diagnose issues (training unit, content date April 6, 2026, updated May 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/training/modules/optimize-semantic-model-performance/2-performance-analyzer (S)
4. Optimize DAX calculations (training unit, same module and dates). Microsoft Learn. https://learn.microsoft.com/en-us/training/modules/optimize-semantic-model-performance/3-optimize-dax (S)
5. Troubleshoot common performance issues (training unit, same module and dates). Microsoft Learn. https://learn.microsoft.com/en-us/training/modules/optimize-semantic-model-performance/6-troubleshoot (S)
6. Troubleshoot report performance in Power BI (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/report-performance-troubleshoot (S)
7. Optimization guide for Power BI (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization (S)
8. Monitor report performance in Power BI (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/monitor-report-performance (S)
9. Avoid using FILTER as a filter argument (DAX guidance; last updated September 20, 2022). Microsoft Learn. https://learn.microsoft.com/en-us/dax/best-practices/dax-avoid-avoid-filter-as-filter-argument (S)
10. Auto date/time guidance in Power BI Desktop (last updated December 12, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/auto-date-time (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training units "Review report performance using Performance Analyzer", "Tune report performance", "Review performance of measures, relationships, and visuals"; Power BI blog "Deep dive into Optimize ribbon"; Packt "Microsoft Power BI Performance Best Practices" excerpt; Fabric community threads on slow reports and pausing visuals.

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 12 "Report performance" ("Find slow visuals and queries with Performance Analyzer."). Video: MXVYUmhxEY8 "Why Your Power BI Report is Slow (And How to Fix It)" (15:05). No English summary in `data/video_seo/en.json.gz` and no transcript in `transcripts/`, so the video content could not be checked for outdated statements; the article only uses its title and premise.
- Boundaries: storage modes and Direct Lake fallback (unit 13 and Fabric article power-bi-direct-lake, linked once), gateway (unit 4), licensing and capacity pricing (unit 14), relationships (unit 7), calculated columns (unit 9), calculation groups (unit 11) are only linked.
- Performance Analyzer page [1] says "Optimize ribbon" in the text but "View ribbon" in a screenshot caption; the Optimize ribbon page [2] confirms the button is on both ribbons.
- "Clear cache" option: stated in the training unit [3]; the main Performance Analyzer page [1] does not mention it. Wording kept close to [3].
- Our recommendation, not from a source: the blank-page start habit, the interaction script, the worked example (illustrative numbers), the common mistakes table, the "fastest fix" FAQ answer (built from sourced tips).
- Volatile: the eight-visuals guideline (training only), Premium per-capacity retirement wording, preview label of "Evaluated parameters". Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from 10 Microsoft Learn sources opened today. No pre-written source article existed for this course (addendum of 2026-12-08). Video context: title only, see above.
- Competitive analysis based on two web searches on 2026-12-08.
- Internal links: course page (3x), units 11 (previous, 3x), 13 (next, 3x), 4, 7, 8, 9, 6, 14, 18 (slugs from `artikel-slugs.txt`, written in parallel); Fabric Analytics Professional unit power-bi-direct-lake (live in imports); entities power-bi-performance-analyzer, vertipaq, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,191.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Checked against [1] (Evaluated parameters preview label, service steps, Run in DAX query view Desktop only, Copilot prompt), [3] (clear visual cache quotes), [5] (eight-visuals tip, 30 visuals, DAX Studio Server Timings, BPA 60+ rules, Memory Analyzer): all confirmed. P SKU retirement wording consistent with Fabric course article power-bi-premium-vs-fabric.
- Correction: added that the main Performance Analyzer page [1] does not describe a clear-cache option and a fallback (reopen the file before each test), because only the training unit [3] mentions it.
- Open: confirm the clear visual cache option in a current Desktop build.
- Word count (`wc -w`, H1 to end of conclusion): 4,220. No exam codes, no certification names, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Expert: cold-cache advice made precise: Refresh visuals re-sends queries but the engine may answer from its cache; fallback is reopening the file or DAX Studio Clear Cache. Key takeaway and mistakes row aligned.
- Expert additions: Edit interactions set to "None" to stop unneeded cross-filter queries; DAX Studio View Metrics (VertiPaq Analyzer) to find large columns (community tools, unsourced, labeled as such).
- Checked: short answer covers intent before first H2; meta title 56, description 139 characters; FAQ 7; no overlap with unit 13 beyond links.
- Open: clear visual cache option in a current Desktop build (from Round A).
- Word count (`wc -w`, H1 to end of conclusion): 4,319. No exam codes, no certification names, no em dashes, no YouTube links.
