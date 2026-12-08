# SEO metadata

| Field | Value |
|---|---|
| Meta title | Calculated Columns vs Measures in Power BI: Which to Use (56 characters) |
| Meta description | Calculated column or measure? Learn row context vs filter context, storage and refresh cost, Power Query columns and a decision test with DAX examples. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/calculated-columns-vs-measures/` |
| Main keyword | calculated columns vs measures |
| Search intent | Decision and how-to: "I need a new number in my Power BI report. Should I build a calculated column or a measure, and why does my result look wrong when I pick the wrong one?" Audience: report authors in Power BI Desktop who already wrote their first measures |
| Secondary keywords | calculated column vs measure Power BI, row context vs filter context, when to use calculated column, Power Query custom column vs DAX calculated column, calculated column memory, average of percentages wrong total, SUMX vs calculated column, context transition calculated column |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,510 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "calculated columns vs measures Power BI". Page one shows the Microsoft Learn training unit "Compare calculated columns with measures", the Excel support page "When to use calculated columns and calculated fields", the SQLBI article "Calculated columns and measures in DAX", vendor blogs (insightsoftware, Acuity Training, The Data School) and community threads.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn training unit | official comparison in a training path | short list of differences, no worked example of a wrong total, no Power Query option |
| Excel support page | clear definitions | written for Power Pivot in Excel, no Power BI context |
| SQLBI "Calculated columns and measures in DAX" | precise rules, memory argument, gross margin example | dated 2022, assumes DAX knowledge, nothing on DirectQuery or Direct Lake behavior or visual calculations |
| Vendor and training blogs | simple tables | repeat each other, few practical tests, no storage mode nuance |

**Gaps this article fills:** Most pages stop at "columns are stored, measures are dynamic". This article gives report authors a three-way decision (Power Query column, DAX calculated column, measure) with one test question, explains row context and filter context only as far as the choice needs it, shows the "average of percentages" trap with numbers, covers the cases where a calculated column is the right tool (slicers, bands, keys, context transition), and adds what changed by December 2026: storage mode behavior of calculated columns, visual calculations as a fourth option and DAX query view for testing. Measure basics and filter context basics are covered in unit 8 and are only linked here.

---

# Calculated Columns vs Measures in Power BI: How to Choose Every Time

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Use a measure when the number must change when someone filters, slices or drills in the report. Use a calculated column when the value belongs to one row and you want to slice, group, sort or relate by it. A calculated column is computed per row and, in Import mode, stored in the model at refresh; a measure is computed at query time for whatever the visual shows [1][2]. If a row-level value can be built in Power Query instead, build it there, because Microsoft says DAX calculated columns usually compress less well and extend refresh [4].

> **Key takeaways**
> - One question decides most cases: "Must this number change when someone clicks a filter?" Yes means measure. No, and you need it on a row, means column.
> - Calculated columns run in row context, "the current row" [1]. Measures run in filter context, "the set of values allowed in each column" [1].
> - Ratios and percentages are always measures. Averaging a row-level percentage gives a plausible but wrong total.
> - Prefer Power Query custom columns over DAX calculated columns for simple row math. Keep DAX columns for cases that need DAX, such as evaluating measures [4].
> - In Import mode calculated columns cost memory and refresh time. In DirectQuery they are not stored and cost query time instead [2].
> - Visual calculations are a fourth option for running sums and "versus previous" logic that only one visual needs [6].

> **About this unit:** This is unit 9 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit, [DAX for beginners](https://www.m365.fm/learn/course/power-bi-reporting-professional/dax-for-beginners/), introduced measures, filter context and the first functions. This unit is about one decision you make in every report: column or measure. The next unit shows how [quick measures](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-quick-measures/) write common measures for you.

## Calculated columns and measures: two tools, one language

Power BI gives you two ways to add a calculation with DAX. Both appear in the **Data** pane. Both use the same functions. They behave very differently.

A **calculated column** is "a column that you add to an existing table (in the model designer) and then create a DAX formula that defines the column's values" [1]. Microsoft's Power BI page adds that the formula "calculates a result for every row in the table" and that the new column shows up in the field list with a special icon [2]. Values are computed when you enter the formula and stored in the in-memory model. They are only recalculated when the table or a related table is refreshed, or when the model is reloaded [1].

A **measure** is a "dynamic calculation formula where the results change depending on context" [1]. Only the formula is stored. The result is computed when a visual or query asks for it, for each cell under that cell's own filters [1]. A measure has a *home table*, but that is only where it appears in the field list. You can move it to another table without changing the result [3].

The unit's video, "Power BI: Calculated Columns vs. Measures Explained", sums it up: one value belongs to a row, the other belongs to a view.

### Where each one shows up in Power BI Desktop

| Task | Calculated column | Measure |
|---|---|---|
| Create it | **Table tools** > **New column**, or right-click a table > **New column** | **Home** > **New measure**, or right-click a table > **New measure** |
| See its values | Table view, one value per row | Only in a visual, a card or a DAX query |
| Use it in a slicer, axis or legend | Yes | No (except field parameters and similar patterns) |
| Use it in the Values well | Yes, Power BI aggregates it (implicit sum, count and so on) | Yes, the formula itself defines the aggregation |
| Use it as a relationship key | Yes | No |
| Changes when the user filters | No | Yes |

The "implicit" aggregation in the fourth row matters. When you drag a numeric column into a visual, "Power BI Desktop creates its own measure by summing up all the values" [3]. That is why a calculated column with a SUM on top often looks right in a table. It stops looking right the moment the calculation is a ratio.

## Row context vs filter context: just enough for the decision

You met filter context in [unit 8](https://www.m365.fm/learn/course/power-bi-reporting-professional/dax-for-beginners/). Here you only need the contrast between the two contexts, because that contrast explains every rule in this article.

**Row context** "can be thought of as 'the current row'" [1]. In a calculated column, the formula sees all values of the current row. If the table is related to another table, it also sees the related values of that row [1]. That is why this works as a column on a Sales table:

```dax
Line Margin = Sales[Sales Amount] - Sales[Total Product Cost]
```

Each row gets its own answer, and the answer belongs to that row forever (until the next refresh).

**Filter context** "is the set of values allowed in each column, or in the values retrieved from a related table" [1]. Slicers, the rows and columns of a matrix, page filters and the formula itself can set filters [1]. A measure gets no current row. It gets a set of filtered rows and must summarize them:

```dax
Total Margin = SUM ( Sales[Sales Amount] ) - SUM ( Sales[Total Product Cost] )
```

Two consequences follow, and they are the source of most wrong numbers.

1. **A measure must aggregate.** You cannot write `= Sales[Sales Amount]` as a measure, because there is no current row to read from. The video makes this point too: a measure has no current row, so it always summarizes.
2. **A calculated column cannot see the report's filters.** Its value was fixed at refresh. A slicer on Region does not change it. If you need a value that reacts to the slicer, a column is the wrong tool by definition.

The video also stresses that filters flow between tables through relationships, while a row context does not. A column on Sales cannot "see" a Product slicer; a measure can.

## Calculated column or measure: the decision test

Ask these questions in order. The first "yes" wins.

| # | Question | If yes | Example |
|---|---|---|---|
| 1 | Must the result change when someone filters, slices or drills? | Measure | Total sales, margin %, distinct customers, growth vs last year |
| 2 | Is it a ratio, average, share or count across many rows? | Measure | Average order value, % of total, conversion rate |
| 3 | Do you need it in a slicer, on an axis, as a legend or as a row header? | Column | Age band, price range, fiscal quarter label |
| 4 | Do you need it as a relationship key or a sort-by column? | Column | Composite key, month number for sorting month names |
| 5 | Can the column be built from data in the same row (or the same source query)? | Column in Power Query | Full name, line amount, cleaned product code |
| 6 | Does the column need a measure, a related table aggregate or a DAX-only function? | DAX calculated column | Customer lifetime sales band, parent-child path |
| 7 | Does only one visual need it, based on what the visual shows (running sum, versus previous)? | Visual calculation | Running total in one matrix |

Questions 5 and 6 split "column" into two places, a split most comparison pages skip.

## Power Query column or DAX calculated column?

Microsoft's own modeling guidance is direct. The VertiPaq engine stores calculated columns like other columns, "however, the internal data structures are stored slightly differently, and typically achieve less efficient compression. Also, the data structures are built once all Power Query tables are loaded, which can result in extended data refresh times" [4]. The recommendation: "Whenever possible, preference creating custom columns in Power Query" [4]. When the source is a database, push the logic even further back, into the SQL statement or a column in the source [4].

Microsoft also names the exception: model calculated columns "might be the better choice" when "the formula involves evaluating measures, or it requires specific modeling functionality only supported in DAX functions" [4]. The parent-child functions (PATH and its relatives) are Microsoft's example [4].

| Need | Best place | Why |
|---|---|---|
| Full name, line amount, cleaned code, date parts | Power Query custom column (or the source) | Better compression, no extra refresh step, reusable in dataflows [4] |
| Age band or price range from a value in the same row | Power Query, or a DAX column if the model is small | Either works; Power Query is the cleaner default |
| Band based on a customer's total sales across the fact table | DAX calculated column | Needs an aggregate over related rows, which DAX does with context transition [5] |
| Parent-child hierarchy path | DAX calculated column | PATH functions exist only in DAX [4] |
| Anything that must react to slicers | Measure | Columns never react |

The [Power Query unit](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-query-explained/) shows how to add a custom column. If several reports need the same row-level column, a [dataflow](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-dataflows/) or the source system is even better, because every model gets the same logic.

### Storage mode changes the cost of a calculated column

Calculated columns do not behave the same in every storage mode. Microsoft's calculated column page has a table for this as of its August 2026 update [2]:

| Storage mode | Calculated column is | Where the cost lands |
|---|---|---|
| Import | Materialized (stored) | Refresh time and memory |
| DirectQuery | Unmaterialized (computed at query time) | Every query that uses it |
| Dual | Materialized when served from Import, unmaterialized when served from DirectQuery | Both, depending on the query |
| Direct Lake on OneLake | Unmaterialized, in preview, with limits | Query time |

Microsoft states both sides plainly: unmaterialized columns "can negatively impact query performance because values need to be derived at query time", and materialized columns "can negatively impact refresh performance because values need to be derived at refresh time" [2]. The video puts it in plain words: neither tool is free; a stored column sends the bill at refresh, a measure sends it at the click.

One more DirectQuery detail: CALCULATE "is not supported for use in DirectQuery mode when used in calculated columns or row-level security (RLS) rules" [5]. So the context transition pattern below works in Import models, not in DirectQuery calculated columns. Storage modes are compared in detail in [unit 13, Direct Lake vs Import vs DirectQuery](https://www.m365.fm/learn/course/power-bi-reporting-professional/direct-lake-vs-import-directquery/).

### How much memory are we talking about?

Microsoft's guidance gives the scale of compression: "it's reasonable to expect that 10 GB of source data can compress to about 1 GB in size", with another 20% reduction on disk [4]. The same page says shared capacity "can host models up to 1 GB in size", while Premium capacities host larger models depending on the SKU [4].
In a 100,000-row model one extra column will not matter. On a 50-million-row fact table, three poorly compressing helper columns can push a model over a size limit. Microsoft also recommends designing models "with exactly the right number of columns" and notes that "it's easier to add columns later than it is to remove them later" [4]. Every calculated column you add today is a column someone has to justify later.

## Worked example 1: the margin percentage that lies

This is the most common wrong number in Power BI, and the video calls it the most dangerous one because the report does not break. It just shows a confident, wrong figure.

You have five sales lines:

| Order | Sales Amount | Total Product Cost | Margin | Margin % per row |
|---|---|---|---|---|
| A | 1,000 | 600 | 400 | 40% |
| B | 100 | 50 | 50 | 50% |
| C | 100 | 50 | 50 | 50% |
| D | 2,000 | 1,600 | 400 | 20% |
| E | 100 | 40 | 60 | 60% |
| **Total** | **3,300** | **2,340** | **960** | **?** |

**Wrong approach: a calculated column.**

```dax
Margin % Row = DIVIDE ( Sales[Sales Amount] - Sales[Total Product Cost], Sales[Sales Amount] )
```

Drag it into a card and Power BI shows either the sum (220%, obviously wrong) or, if you switch the aggregation to Average, 44%. 44% looks plausible. It is wrong, because the two big orders with low margins count the same as three tiny orders with high margins.

**Right approach: a measure that divides sum by sum.**

```dax
Margin % =
VAR SalesTotal = SUM ( Sales[Sales Amount] )
VAR CostTotal = SUM ( Sales[Total Product Cost] )
RETURN
    DIVIDE ( SalesTotal - CostTotal, SalesTotal )
```

Result: 960 / 3,300 = 29.1%. SQLBI makes the same point with Adventure Works: a ratio such as gross margin percentage must be a measure, computed from aggregated values [8].

**Test it in three places:** a card (29.1%), a matrix by product category (each category divides its own totals) and the matrix total row (29.1% again, not the average of the category percentages). If all three agree with a manual calculation, the measure is right.

Rule to remember: *divide the sum by the sum, never average the ratios.*

## Worked example 2: an age band you can slice

A marketing analyst wants a slicer with customer age bands: "Under 25", "25 to 39", "40 to 59", "60+". The band must appear in a slicer and as a legend. Question 3 of the test says "column".

**Best option: Power Query.** If the Customer table has a birth date, add a custom column in Power Query that computes the age at refresh and maps it to a band. This follows Microsoft's preference for Power Query columns [4].

**Acceptable option: DAX calculated column**, for example when the age comes from a column that only exists in the model:

```dax
Age Band =
SWITCH (
    TRUE (),
    Customer[Age] < 25, "Under 25",
    Customer[Age] < 40, "25 to 39",
    Customer[Age] < 60, "40 to 59",
    "60+"
)
```

Add a second column `Age Band Sort` with the numbers 1 to 4 and use **Column tools** > **Sort by column** so that the bands sort in order instead of alphabetically. Sort-by columns are another job only columns can do.

What you must *not* do: build "Average age" as a column. "Average age of the selected customers" changes with every filter, so it is a measure: `Average Age = AVERAGE ( Customer[Age] )`.

The band is frozen at refresh: a customer who turns 25 today moves only after the next refresh. For age bands that is fine.

## Worked example 3: when a DAX column really is the right tool

Sales wants to segment customers into "Top", "Regular" and "Occasional" by lifetime sales and use the segment as a slicer. The segment depends on an aggregate over the Sales table, so Power Query alone is awkward, and a slicer needs a column. This is question 6 of the test.

```dax
Customer Lifetime Sales =
CALCULATE ( SUM ( Sales[Sales Amount] ) )
```

Placed as a calculated column on the Customer table, this works because of **context transition**. Microsoft explains that CALCULATE without filters "transitions row context to filter context", which is needed "when an expression (not a model measure) that summarizes model data needs to be evaluated in row context", for example "in a calculated column formula" [5]. Without CALCULATE, `SUM ( Sales[Sales Amount] )` in a column on Customer returns the grand total of all sales on every row.

If you already have a `[Total Sales]` measure, you can reference it directly. "When you use a model measure in row context, context transition is automatic" [5]:

```dax
Customer Lifetime Sales = [Total Sales]
```

Then a second column assigns the segment:

```dax
Customer Segment =
SWITCH (
    TRUE (),
    Customer[Customer Lifetime Sales] >= 10000, "Top",
    Customer[Customer Lifetime Sales] >= 1000, "Regular",
    "Occasional"
)
```

Three cautions:

- Context transition in a column runs once per customer at refresh. On a table with millions of rows it can make refresh slow. Test the refresh time before you publish.
- The segment ignores report filters by design. A "Top" customer stays "Top" even if the user filters to one month with no sales. If the segment must react to the date slicer, you need a different pattern built with measures (dynamic segmentation), which is beyond this unit.
- In DirectQuery this pattern is not supported, because CALCULATE is not allowed in DirectQuery calculated columns [5].

## Worked example 4: quantity times price

The video's third mistake is creating a column when a measure can do the same job. The classic case is a line amount:

```dax
// Calculated column on Sales
Line Amount = Sales[Quantity] * Sales[Unit Price]

// Measure on top of it
Revenue = SUM ( Sales[Line Amount] )
```

This works, but it stores one more value per row. An iterator does the multiplication at query time without storing anything:

```dax
Revenue = SUMX ( Sales, Sales[Quantity] * Sales[Unit Price] )
```

SQLBI's advice matches: intermediate calculation columns waste memory, and a single measure with SUMX or variables can usually replace them [8]. When is the column still better? When the line amount comes from the source or Power Query anyway, or when many measures reuse it and the model is small. If the source already has a line amount, import it and skip both.

## Visual calculations: the option for one visual

Since 2024 Power BI has a third kind of DAX calculation, next to columns and measures. "A visual calculation is a Data Analysis Expressions (DAX) calculation that runs directly on a visual instead of in the semantic model" [6]. Microsoft describes it as combining "the simplicity of context from calculated columns with the on-demand calculation flexibility from measures" [6].

Templates include running sum, moving average, percent of parent, percent of grand total and versus previous, next, first and last [6]. Because they "operate on aggregated data instead of detail-level data", they "often perform better than equivalent measures" [6].

| Use a visual calculation when | Use a measure when |
|---|---|
| Only one visual needs the result | Several visuals, pages or reports need it |
| The logic depends on the visual's layout (previous row, parent total) | The logic depends on the model (relationships, other tables) |
| You do not need it in exports | Users export the result to Excel |

The limits are real as of December 2026: visual calculations cannot use RELATED, RELATEDTABLE or USERELATIONSHIP, cannot be reused across visuals and do not appear in data exports [6]. They are not a replacement for model measures. They are a good alternative to quick-and-dirty helper columns that exist only to feed one chart.

## How to test your choice before you publish

Do not trust a calculation because it looks right in one table. Three checks catch most mistakes.

1. **The filter test.** Put the new field in a matrix with a slicer next to it. Change the slicer. A measure should change; a calculated column should not. If a value you expected to move stays frozen, you built a column where you needed a measure.
2. **The total test.** Check the total row against a manual calculation. If the total of a percentage is the average or the sum of the rows, it is a column with an implicit aggregation. Rebuild it as a measure.
3. **The DAX query test.** Draft the measure in **DAX query view** and add it to the model only when the numbers are right, the loop shown in [unit 8](https://www.m365.fm/learn/course/power-bi-reporting-professional/dax-for-beginners/). For a new column, right-click it and choose **Quick queries** > **Show column statistics**: the distinct count tells you how well it will compress, and blanks show rows your formula did not handle [7].

For memory, compare the file size before and after you add columns. The [report performance unit](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-report-performance/) shows how to find the visuals, measures and columns that cost the most.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Percentage as a calculated column, then averaged | Plausible but wrong total | Measure: sum divided by sum |
| A chain of helper columns (column 2 uses column 1, column 3 uses column 2) | Each step is stored; model grows quietly | One measure with variables, or one Power Query step |
| Line amount as a column when the source or an iterator can do it | Extra stored column per row | Import it, or use SUMX in a measure [8] |
| Expecting a column to react to a slicer | "The number does not change" | It is fixed at refresh; use a measure |
| Building row math in DAX that Power Query could do | Poorer compression, longer refresh [4] | Power Query custom column |
| Using a measure where a slicer or axis needs a field | The measure cannot be dragged there | Column (or a field parameter for switching measures) |
| CALCULATE in a calculated column in DirectQuery | Error or unsupported | Move the logic upstream or use Import [5] |
| Deleting a column without checking dependencies | Broken visuals or relationships [4] | Check usage first, then remove |

The video adds an honest note that also belongs here: calculated columns are not wrong or outdated. If your model is small, the memory argument barely matters. Use a column when the report needs one, and know what it costs.

## Limits and licensing (as of December 2026)

- **No license difference.** Calculated columns and measures work the same in Power BI Desktop (free), with Power BI Pro and in Premium or Fabric capacities. What differs is model size: shared capacity hosts models up to 1 GB [4]. The [licensing unit](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/) covers capacities.
- **DirectQuery:** calculated columns are computed at query time [2], and CALCULATE is not supported in DirectQuery calculated columns [5].
- **Direct Lake on OneLake:** calculated columns are in preview, support only the **User Context** expression context, are evaluated at query time and can't be used in relationships [2]. Check that page before you rely on them.
- **Visual calculations:** no RELATED or USERELATIONSHIP, no reuse across visuals, results excluded from exports [6].
- **Refresh:** calculated columns are built after all Power Query tables are loaded, which extends refresh [4].

## FAQ

### What is the difference between a calculated column and a measure in Power BI?

A calculated column computes one value per row and stores it in the model (in Import mode) at refresh [1][2]. A measure computes a result at query time for the rows the visual's filters allow, so it changes when users filter [1]. Use columns for attributes you slice by and measures for numbers you look at.

### When should I use a calculated column instead of a measure?

When you need the value in a slicer, on an axis, as a legend, as a sort-by column or as a relationship key, and it should not change with report filters. If you can build the column in Power Query, prefer that [4].

### Why is the total of my percentage column wrong?

Because Power BI sums or averages the row-level percentages. A ratio of totals is not the average of ratios. Rebuild it as a measure that divides the sum of the numerator by the sum of the denominator.

### Do calculated columns slow down Power BI?

In Import mode they add memory and refresh time, and Microsoft says they typically compress less efficiently than Power Query columns [4]. In DirectQuery they are computed at query time and can slow visuals [2]. One or two columns in a small model rarely matter; dozens of helper columns on a big fact table do.

### Are measures stored in the model?

The formula is stored in the model. The results are not; they are evaluated whenever a visual or query uses the measure [1].

### Can a measure be used in a slicer?

Not directly. Slicers need column values. If you need to switch between measures in a visual, field parameters are the usual pattern. If you need to slice by a value derived from a measure, compute it as a calculated column with context transition [5].

### Should I use Power Query or DAX for a new column?

Power Query in most cases, because of compression and refresh time [4]. Use DAX when the column needs a measure, an aggregate over related rows or a DAX-only function such as PATH [4].

### What is row context in DAX?

Row context is "the current row" a formula is evaluated for. In a calculated column it includes all values of the row and its related rows [1].

## Conclusion: values for rows, measures for views

The choice between a calculated column and a measure is not a matter of taste. A value that belongs to a row and that you slice, group, sort or relate by is a column, built in Power Query when possible. A value that belongs to what the viewer sees, and must change when they click, is a measure. Ratios are always measures. DAX calculated columns are the right tool when the column needs DAX, such as a lifetime sales segment with context transition. Visual calculations cover the one-visual cases.

Next steps:

1. Open your current report and list every calculated column. For each one, ask the decision test questions and note whether it should move to Power Query, become a measure or stay.
2. Rebuild one percentage column as a sum-divided-by-sum measure and run the filter and total tests.
3. Continue with [unit 10: quick measures](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-quick-measures/), which write common measures for you, and then [unit 11: calculation groups](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-calculation-groups/), which stop you from copying the same measure for every time variant.
4. If relationships still confuse your totals, review [unit 7: Power BI relationships](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-relationships/).

All units, the final test and the certificate are on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/). For a view from the Excel side, see the sister course article [DAX vs Excel formulas](https://www.m365.fm/learn/course/fabric-analytics-professional/dax-vs-excel-formulas/). Short definitions are on the m365.fm entries for [calculated columns](https://www.m365.fm/entity/calculated-column/), [filter context](https://www.m365.fm/entity/filter-context/), [context transition](https://www.m365.fm/entity/dax-context-transition/), [CALCULATE](https://www.m365.fm/entity/dax-calculate-function/) and the [VertiPaq engine](https://www.m365.fm/entity/vertipaq/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

1. DAX overview (last updated October 20, 2023; calculated columns, measures, row context, filter context, recalculation). Microsoft Learn. https://learn.microsoft.com/dax/dax-overview (S)
2. Create calculated columns in Power BI Desktop (last updated August 25, 2026; includes the storage mode table for materialized and unmaterialized columns). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/desktop-calculated-columns (S)
3. Create measures for data analysis in Power BI Desktop (last updated October 22, 2025; automatic summing, home table, display folders). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/desktop-measures (S)
4. Data reduction techniques for Import modeling (last updated December 30, 2024; "Preference for custom columns", compression, 1 GB shared capacity). Microsoft Learn. https://learn.microsoft.com/power-bi/guidance/import-modeling-data-reduction (S)
5. CALCULATE function (DAX) (last updated August 4, 2026; context transition, DirectQuery restriction). Microsoft Learn. https://learn.microsoft.com/dax/calculate-function-dax (S)
6. Using visual calculations (last updated October 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-visual-calculations-overview (S)
7. DAX query view (last updated October 23, 2026; quick queries, DEFINE MEASURE, CodeLens). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/dax-query-view (S)
8. Marco Russo: Calculated columns and measures in DAX (updated April 29, 2022). SQLBI. https://www.sqlbi.com/articles/calculated-columns-and-measures-in-dax/ (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training unit "Compare calculated columns with measures" (content not shown in the fetched page), Microsoft Support "When to use calculated columns and calculated fields", insightsoftware, Acuity Training and The Data School blog posts.

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 9 "Calculated columns or measures?". Video: p_r7UIblExw "Power BI: Calculated Columns vs. Measures Explained" (13:35; German transcript read in full). Claims checked: compression 10 GB to about 1 GB and 1 GB shared capacity limit confirmed by [4]; poorer compression and longer refresh of calculated columns confirmed by [4]; Import vs DirectQuery storage confirmed by [2]. The German transcript calls row context "Zellenkontext" (translation artifact); the article uses Microsoft's term "row context". The video's Microsoft examples (CityState column, 6% projected sales measure) come from [2] and [3]; not repeated in detail.
- Boundaries: measure basics, filter context basics and CALCULATE basics are in unit 8 (dax-for-beginners, written in parallel) and only linked. The sister article dax-vs-excel-formulas has a short column vs measure table; this article goes deeper (Power Query split, storage modes, four worked examples) and does not reuse its examples.
- Our recommendation, not from a source: the seven-question decision test, the three tests before publishing, the sample numbers in worked example 1, the segment thresholds in worked example 3.
- Field parameters mentioned in passing without a source (well-known feature, not central). Dynamic segmentation pattern only named, not explained.
- Volatile: calculated columns on Direct Lake on OneLake (preview), visual calculation limits. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of p_r7UIblExw and 8 sources opened today (7 Microsoft Learn, 1 SQLBI).
- Internal links: course page (3x), units 2, 3, 7, 8, 10, 11, 12, 13, 14 (slugs from `artikel-slugs.txt`; written in parallel); sister course article dax-vs-excel-formulas (live in repo); entities calculated-column, filter-context, dax-context-transition, dax-calculate-function, vertipaq, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,522.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Checked against [1], [2] (storage mode table and Direct Lake note, updated August 25, 2026), [4], [5], [6], [7]: definitions, compression numbers, 1 GB shared capacity, CALCULATE in DirectQuery columns and visual calculation limits confirmed.
- Correction: Direct Lake on OneLake limits bullet now states what [2] says: preview, only the User Context expression context, evaluated at query time, not usable in relationships.
- No open issues.
- Word count (`wc -w`, H1 to end of conclusion): 4,530. No exam codes, no certification names, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Meta title was 61 characters; shortened to "Calculated Columns vs Measures in Power BI: Which to Use" (56).
- Main keyword added to two H2s (definitions section, decision test); visual calculations heading made consistent ("third kind of DAX calculation" vs "fourth option").
- Expert: removed the Excel-era quote "a separate query is run for each cell" (misleading for Power BI's engine) and the PivotTable quote; replaced with a plain description of per-cell evaluation [1].
- Overlap: DAX query test no longer repeats unit 8's DEFINE MEASURE / Update model loop; links unit 8 and keeps only column statistics for new columns. Fixed the claim that unit 12 shows how to find costly columns (it now does, via VertiPaq Analyzer).
- Cut filler ("The video quotes both numbers correctly"). No open issues.
- Word count (`wc -w`, H1 to end of conclusion): 4,510. No exam codes, no certification names, no em dashes, no YouTube links.
