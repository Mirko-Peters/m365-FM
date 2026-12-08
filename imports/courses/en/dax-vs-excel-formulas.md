# SEO metadata

| Field | Value |
|---|---|
| Meta title | DAX vs Excel Formulas: How DAX Thinks in Power BI (49 characters) |
| Meta description | DAX is not Excel with new names. Learn measures vs calculated columns, filter context, CALCULATE, iterators and date tables with worked examples. (145 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/dax-vs-excel-formulas/` |
| Main keyword | DAX vs Excel formulas |
| Search intent | Informational and practical: "I know Excel formulas. Why does DAX in Power BI or a Fabric semantic model give me numbers I don't expect, and how do I switch my thinking?" Audience: Excel power users and analysts who start building semantic models in Power BI or Microsoft Fabric |
| Secondary keywords | DAX basics, DAX filter context, calculated column vs measure, CALCULATE function, SUMX iterator, DAX time intelligence, date table, DAX for Excel users, visual calculations, DAX query view |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,576 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "DAX vs Excel formulas". Page one is dominated by Microsoft support pages for Power Pivot ("Data Analysis Expressions (DAX) in Power Pivot", "Calculations in Power Pivot"), the old TechNet DAX overview, the Microsoft Learn DAX overview and tutorial sites such as W3Schools.

| Page | Strengths | Gaps |
|---|---|---|
| support.microsoft.com "DAX in Power Pivot" | official list of differences: no cell references, datetime type, table functions, relationships | written for Excel Power Pivot, no Power BI or Fabric context, no worked examples of filter context |
| learn.microsoft.com "DAX overview" | definitions of calculated columns, measures, row and filter context, variables, UDFs | reference style, does not explain why Excel habits lead to wrong numbers |
| Tutorial sites (W3Schools and similar) | short syntax examples | no mental model, no mistakes list, nothing on date tables or newer features |

**Gaps this article fills:** No page on page one takes an Excel user's habits one by one and shows what replaces each of them in DAX. This article maps Excel habits to DAX concepts in a table, explains filter context with a cell-reference analogy, gives two worked examples (prior-year growth and a share-of-total that Excel users usually build wrong), shows where Excel-style thinking still works (visual calculations), and covers the 2026 tools: DAX query view, DAX user-defined functions and calendar-based time intelligence. Star schema design and the semantic model itself have their own units in this course and are only linked here.

---

# DAX vs Excel Formulas: How DAX Thinks Differently in Power BI and Fabric

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** DAX looks like Excel because many functions share names and syntax, but it works on a different model. Excel formulas point at cells and ranges. DAX formulas always work on whole columns and tables in a semantic model, and a measure's result depends on the filters that are active where it is shown [1][2]. If you learn measures, filter context, CALCULATE and a proper date table, most Excel-to-DAX confusion disappears [1][4][5].

> **Key takeaways**
> - DAX never takes a cell reference or a range. It works on columns and tables and needs relationships between them [2].
> - A calculated column is computed per row and stored in the model. A measure is computed at query time and changes with the report's filters [1][3].
> - The "cell reference" of DAX is the filter context: slicers, rows and columns of a visual and page filters decide which rows a measure sees [1].
> - CALCULATE evaluates an expression in a modified filter context. It is the function behind most comparisons, shares and time calculations [4].
> - Classic time intelligence needs a dedicated, marked date table. The newer calendar-based time intelligence is still in preview as of December 2026 [5][6].
> - DAX user-defined functions are generally available since the June 2026 release, and visual calculations bring Excel-style "previous row" logic to visuals [7][8].

> **About this unit:** This is unit 13 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [star schema modeling in Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-star-schema-modeling/). This unit is about the way DAX thinks. The next unit uses DAX for [row-level security in Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-row-level-security/).

## Where DAX runs and why Excel users trip over it

Microsoft defines DAX as "a formula expression language used in Analysis Services, Power BI, and Power Pivot in Excel" [1]. In Microsoft Fabric, the same language runs in semantic models, including Direct Lake models [11]. You write DAX in four places: measures, calculated columns, calculated tables and row-level security rules [1].

The video for this unit, "DAX vs Excel Formulas: Power BI DAX Basics Explained", opens with the claim that most people treat DAX as Excel formulas under another name and then wonder why the numbers are wrong. Microsoft's Power Pivot documentation explains the trap: "many DAX functions have the same name and the same general behavior as Excel functions" [2][3]. SUM, IF and DATE look familiar, but they operate on something different.

In Excel, every formula lives in a cell and points at other cells. In a semantic model there is no grid. There are tables connected by relationships, usually in a star schema (see [unit 12](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-star-schema-modeling/)). A visual sends a query to the model, and the model computes each number for the exact combination of filters in that spot. One measure returns hundreds of different values on one report page.

## Five habits to unlearn: Excel vs DAX side by side

Microsoft lists the main differences between DAX and Excel functions in its Power Pivot documentation [2] and its DAX overview [1]. The table below turns them into habits you probably have and what replaces them.

| Excel habit | What DAX does instead | Source |
|---|---|---|
| Point at a cell or range (`=B2*C2`, `=SUM(D2:D500)`) | "DAX functions never take a cell reference or a range as reference." A DAX function always references a complete column or a table, and you add filters to narrow it down. | [1][2] |
| Write a different formula in one row as an exception | Not possible in a calculated column: "you cannot create a different formula for different rows in a table". Exceptions go into the logic (IF, SWITCH) or into the data. | [2] |
| Use VLOOKUP or XLOOKUP to bring a value from another sheet | Create a relationship. "The DAX functions require that a relationship is established between the tables." RELATED and lookup functions exist, but relationships do the main work. | [2] |
| Dates are serial numbers you can add and subtract | DAX date and time functions return a datetime data type, not a serial number. | [2] |
| A formula returns one value into one cell | "DAX includes many functions that return a table, rather than a value." The table is not shown, it feeds other functions such as CALCULATE or SUMX. | [1] |

A sixth habit is less obvious. In Excel, the position of a formula tells you what it calculates. In DAX, a measure has no position. It calculates whatever the visual asks for. That is filter context, the heart of this unit.

## Calculated column or measure: the first decision

Microsoft's DAX overview gives the two definitions. A calculated column is a column you add to an existing table with a DAX formula. "Values are calculated for each row as soon as the formula is entered. Values are then stored in the in-memory data model." Measures, in contrast, "are dynamic calculation formulas where the results change depending on context" [1]. The Power Pivot page puts it in one sentence: "The value of a measure always changes in response to selections on rows, columns, and filters" [3].

The video uses a filing cabinet as the picture for a calculated column: a sheet of paper with a customer's full name that stays the same until the next refresh. A measure is calculated every time someone filters, clicks a slicer or opens a visual. That picture is correct, and it gives you a simple test for every new calculation:

| Question | If yes | Example |
|---|---|---|
| Must the result change when someone filters the report? | Measure | Total sales, margin %, number of active customers |
| Is the result a property of one row that you want to slice, group or filter by? | Calculated column (or better, a column created upstream) | Customer full name, age band, product size group |
| Do you need the value as a relationship key or a slicer field? | Column | Concatenated key, fiscal period label |
| Is it a ratio, average or count across many rows? | Measure, always | Average order value, growth % |

Columns feel like Excel because you see the values row by row, and a column with a SUM on top often gives the right grand total. The video warns that overusing calculated columns makes the model bigger and reports slower. Microsoft's definition explains why: the values are stored in the in-memory model [1]. In Fabric, the better place for many row-level values is the lakehouse or warehouse table itself, created in a notebook, a Dataflow Gen2 or SQL. Direct Lake models load data from the Delta tables in OneLake [11], so columns created upstream serve every model. The [Direct Lake unit](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/) covers the details.

A rule of thumb that works for most teams: measures for numbers people look at, columns for attributes people filter by, and attributes created as far upstream as possible.

## Filter context: the slicer is your cell reference

Microsoft defines filter context as "the set of values allowed in each column, or in the values retrieved from a related table". Filters can come from the model, from the report and PivotTables, or from filter expressions inside the formula [1]. In practice, these are the sources of filter context for one number in a Power BI report:

1. Report, page and visual filters in the filter pane.
2. Slicers on the page.
3. The row and column headers of the matrix cell or the axis category of a chart.
4. Cross-filtering from a click on another visual.
5. Row-level security rules for the signed-in user (unit 14).
6. Filters that CALCULATE adds, removes or replaces inside the measure itself [4].

Here is the analogy that helps most Excel users. In Excel, the arguments of SUMIFS decide which rows are added: `=SUMIFS(Sales[Amount], Sales[Region], "North", Sales[Year], 2026)`. In DAX, you write only `SUM ( Sales[Amount] )`. The region and the year arrive from outside, from the visual. The measure is like a SUMIFS whose criteria are filled in automatically for every cell of every visual.

The video uses a spotlight for the same idea: the measure photographs only what the filter context lights up. When a number "changes" in a matrix, nothing is broken. The spotlight moved.

### Why totals surprise Excel users

In Excel, the total row of a table is usually the sum of the cells above. In a DAX visual, the total row is a separate evaluation of the measure in a wider filter context: all regions instead of one. For SUM the result is the same. For ratios, distinct counts and averages it is not, and that is correct. When a total looks wrong, first ask what filter context the total row has.

## Row context and iterators: when you really need row-by-row math

Microsoft describes row context as "the current row". In a calculated column, the formula can see all values in the current row and the related rows from other tables [1]. Measures have no current row. They work on whatever set of rows the filter context leaves.

That creates the classic beginner question from the video: the Sales table has Quantity and Unit Price, but no Amount. `SUM ( Sales[Quantity] ) * SUM ( Sales[Unit Price] )` multiplies two totals, which is wrong. You need to multiply per row, then add up. That is what iterators do: functions that end in X, such as SUMX, AVERAGEX, COUNTX, MINX and MAXX. They take a table, evaluate an expression for each row and aggregate the results:

```dax
Sales Amount =
SUMX ( Sales, Sales[Quantity] * Sales[Unit Price] )
```

The first argument is the table to walk through. The second argument is evaluated in a row context for each row. The DAX overview describes this ability as functions "that let you use the current row value or a related value as a kind of parameter, to perform calculations that vary by context" [1].

Two practical notes from the video are worth keeping:

- Iterators walk through every row you pass. On large fact tables, a complex expression inside SUMX costs time on every query. If a plain SUM gives the right answer, use SUM.
- Sometimes it is faster to store the row result as a column and SUM it. In Fabric, create that column in the source table when you can, and test both ways.

### Context transition in one paragraph

There is one more rule that confuses Excel users. When you call CALCULATE inside a row context, for example inside a calculated column or an iterator, CALCULATE "transitions row context to filter context". The current row becomes a filter. When you reference a model measure in a row context, this context transition happens automatically [4]. That is why `SUMX ( Customer, [Sales Amount] )` works per customer: the measure is evaluated with a filter on the current customer. You don't need to master this on day one. You need to know it exists when a calculated column that calls a measure returns surprising values.

## CALCULATE: changing the question, not the data

Microsoft's definition: CALCULATE "evaluates an expression in a modified filter context" [4]. The syntax is `CALCULATE ( <expression>, <filter1>, <filter2>, ... )`. It is the only standard way to say "compute this measure, but with different filters than the visual gave you".

The filter arguments can be of three kinds [4]:

| Filter type | What it does | Example |
|---|---|---|
| Boolean filter expression | Keeps rows where a condition on columns of one table is true. It can't reference measures. | `'Product'[Color] = "Blue"` |
| Table filter expression | Applies a table, often from FILTER, for conditions a Boolean filter can't express | `FILTER ( Customer, Customer[Segment] = "Retail" )` |
| Filter modifier function | Removes, keeps or changes filters and relationships | `REMOVEFILTERS ( 'Sales Order'[Channel] )`, `KEEPFILTERS`, `USERELATIONSHIP`, `CROSSFILTER` |

Microsoft's own examples show the two most common patterns [4]:

```dax
Blue Revenue =
CALCULATE ( SUM ( Sales[Sales Amount] ), 'Product'[Color] = "Blue" )

Revenue % Total Channel =
DIVIDE (
    SUM ( Sales[Sales Amount] ),
    CALCULATE (
        SUM ( Sales[Sales Amount] ),
        REMOVEFILTERS ( 'Sales Order'[Channel] )
    )
)
```

The first adds a filter. The second removes one: the denominator ignores the channel filter, so each channel is divided by the total of all channels. Excel users usually solve the second problem with an absolute reference to a grand total cell, such as `=D5/$D$12`. In DAX, the "absolute reference" is a CALCULATE that removes the filter you want to ignore.

A Boolean filter on a column replaces any existing filter on that same column. If a user selected "Red" in a slicer and your measure says `'Product'[Color] = "Blue"`, the measure shows blue. If you want to intersect with the slicer instead, wrap the condition in KEEPFILTERS [4]. The video's warning about "filters that cancel each other out" is this effect: two conditions on the same column in one CALCULATE, or a CALCULATE filter that overrides what the user picked.

## Time intelligence needs a real date table

Year to date, same period last year and month over month appear in almost every business report, and DAX has functions for them: TOTALYTD, SAMEPERIODLASTYEAR, DATEADD, DATESBETWEEN and more. They rely on a proper date table. Microsoft's guidance lists the requirements [5]:

- A column of data type date (or date/time).
- Unique values, no BLANKs and no missing dates.
- The date column must span full years (a fiscal year is fine).
- For classic time intelligence, the table must be marked as a date table.

The video says that if you don't mark the date table, the functions "deliver errors or blank values", and it recommends a date table from 2020 to 2030 as an example. As of December 2026 this needs one correction. Microsoft now has two approaches [6]:

| Approach | Status (December 2026) | Date table requirement |
|---|---|---|
| Classic time intelligence | Generally available | Needs a dedicated date table that is marked as a date table [5][6] |
| Calendar-based time intelligence | Preview; enable "Enhanced DAX Time Intelligence" in Power BI Desktop | A complete calendar table is still recommended but no longer required; marking is needed only in specific scenarios. Supports week-based and non-Gregorian calendars [6] |

Microsoft's date table guidance already calls the calendar-based approach "recommended" [5], while the time intelligence page still labels it as preview [6]. For production models in December 2026, a marked date table with classic functions is the safe default. Try calendar-based time intelligence for retail (4-4-5) or week-based calendars in a test model first.

Auto date/time, the Power BI Desktop option that creates hidden date tables for every date column, increases model size and "isn't recommended for more complex scenarios and larger models" [6]. Microsoft recommends keeping it only for simple models that use calendar periods [5]. In a Fabric star schema, turn it off and use one shared date dimension, either created with CALENDAR or CALENDARAUTO [5] or, better, as a table in the lakehouse or warehouse so that every model uses the same calendar.

## Worked example 1: sales, prior year and growth

This is the closing example from the video, written as you would build it in a Fabric semantic model. Assume a Sales fact table with a Sales Amount column, related to a marked Date table on Date[Date].

**Step 1: the base measure.** Keep it simple and name it clearly.

```dax
Total Sales =
SUM ( Sales[Sales Amount] )
```

**Step 2: prior year.** Reuse the base measure and shift the dates.

```dax
Sales PY =
CALCULATE ( [Total Sales], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )
```

**Step 3: growth.** Use DIVIDE, because the prior year can be zero or blank for new products or regions. Microsoft's rule: if no alternate result is passed and the denominator is zero or BLANK, DIVIDE returns BLANK. Use DIVIDE whenever the denominator could be zero or BLANK, and the `/` operator only when the denominator is a constant [9].

```dax
Sales Growth % =
VAR CurrentSales = [Total Sales]
VAR PriorSales = [Sales PY]
RETURN
    DIVIDE ( CurrentSales - PriorSales, PriorSales )
```

The VAR keyword stores an intermediate result under a name [1], much like Excel's LET function. Variables make measures easier to read and avoid computing the same expression twice. The video lists "not using variables" as a typical beginner mistake.

**Step 4: test in several contexts.** Put all three measures in a matrix by year and month, then in a card, then with a region slicer. Check three things:

| Check | Expected result |
|---|---|
| First year in the data | Sales PY blank, Sales Growth % blank (not infinity, not 0 %) |
| A month with sales in both years | Growth matches a manual calculation for that month |
| Total row of the matrix | Growth for the whole year, not the sum of monthly percentages |

Infinity in the first-year row means someone used the `/` operator: dividing by a BLANK denominator returns infinity, not an error. A total that equals the sum of monthly percentages points to a calculated column in disguise.

## Worked example 2: rebuilding an Excel "share of total" sheet

A finance analyst has an Excel sheet with sales by product category and a column `=C5/$C$20` for the share of the grand total. They move the data to a Fabric lakehouse and build a semantic model. Their first attempt is a calculated column in the Sales table:

```dax
Share (wrong) =
DIVIDE ( Sales[Sales Amount], SUM ( Sales[Sales Amount] ) )
```

When a user selects a region, the shares stop adding up. The column was computed once, per row, against the grand total of all data, and it ignores the slicer, exactly as the video warns.

The DAX version is a measure that removes only the filter you want to ignore:

```dax
Category Share % =
DIVIDE (
    [Total Sales],
    CALCULATE ( [Total Sales], REMOVEFILTERS ( 'Product'[Category] ) )
)
```

Each category is now divided by the total of all categories within the current region, year and other filters. The `$C$20` of Excel became "all categories, everything else unchanged". Writing down which filters a measure should ignore, before you write the DAX, saves most of the debugging time.

## Where Excel thinking still works: visual calculations

Some Excel calculations are naturally about the layout: a running sum down the rows, the difference to the previous row, the share of the parent in a hierarchy. In DAX measures these need CALCULATE patterns. Power BI visual calculations offer a shortcut. A visual calculation is a DAX calculation that runs on the visual instead of in the semantic model and works on the data the visual already shows [7]. Microsoft's examples read almost like Excel [7]:

```dax
Running sum = RUNNINGSUM ( [Sales Amount] )
ProfitVSPrevious = [Profit] - PREVIOUS ( [Profit] )
MovingAverageSales = MOVINGAVERAGE ( [Sales Amount], 2 )
```

Visual calculations operate on aggregated data, so they often perform better than equivalent measures. They have clear limits: they are stored on one visual, can't be copied or reused across visuals, don't work with every visual type and aren't included in data exports [7]. Use them for presentation logic on one visual. Keep business definitions, such as "net revenue" or "active customer", as measures in the model, where every report and Copilot can reuse them.

## Tools for writing and testing DAX in Fabric (December 2026)

**DAX query view.** In Power BI Desktop, the Power BI service and the Fabric portal you can write and run DAX queries against a semantic model. A query needs an `EVALUATE` statement and can have a `DEFINE` block [10]. You can define a measure in the query, test it on a table of results and then save it to the model with **Update model with changes** [10]. In the service or Fabric portal, select **Write DAX queries** from the semantic model's context menu. Web editing needs write permission on the model and the workspace setting for editing data models in the service, which is still marked preview [10]. For Excel users, DAX query view is the closest thing to a scratch sheet: you see the rows a measure works on.

**DAX user-defined functions (UDFs).** Since the June 2026 release, UDFs are generally available in Power BI Desktop and the Power BI service [8]. A UDF defines reusable logic with parameters once and is called from measures, calculated columns, visual calculations and other UDFs [8]. Microsoft's example:

```dax
DEFINE
    FUNCTION AddTax = ( amount : NUMERIC ) => amount * 1.1
EVALUATE
{ AddTax ( 10 ) }
```

You define UDFs in DAX query view, TMDL view or Model view in Power BI Desktop, and can edit them with web modeling in the service [8]. Use them for rules that appear in many measures, such as a tax rate.

**Copilot.** DAX query view links to a Copilot experience for writing and explaining DAX queries [10]. You still need this unit's concepts to check its filter context. Copilot has its own [unit 18](https://www.m365.fm/learn/course/fabric-analytics-professional/copilot-in-microsoft-fabric/).

## Common mistakes and how to spot them

| Mistake | Symptom | Fix |
|---|---|---|
| Calculated columns for numbers that should react to filters | Values don't change with slicers; ratios add up wrong | Turn them into measures [1][3] |
| Multiplying two SUMs instead of iterating | Totals far too high | SUMX over the fact table, or a stored amount column |
| Fighting a bad model with clever DAX | Plausible but wrong numbers, many-to-many surprises | Fix relationships and the star schema first (unit 12) [2] |
| Time intelligence on the fact table's date column | Blanks or wrong prior-year values | Dedicated, complete date table, marked for classic functions [5] |
| Two filters on one column in CALCULATE | Result is blank or ignores the slicer | Use KEEPFILTERS or restructure the filter [4] |
| `/` instead of DIVIDE with a variable denominator | Errors or infinity in visuals | DIVIDE [9] |
| No variables | Long, repeated, slow expressions | VAR and RETURN [1] |
| Testing only in a card | Measure fails in a matrix total or with a slicer | Test in a table, matrix and with slicer combinations |

The video's best advice: if the model is right, the DAX becomes almost obvious.

## Limits and licensing (as of December 2026)

- DAX itself is part of Power BI Desktop, the Power BI service, Fabric semantic models, Analysis Services and Power Pivot in Excel [1]. What you can publish and share depends on your Power BI and Fabric licensing, which [unit 7](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-premium-vs-fabric/) covers.
- Calendar-based time intelligence is in preview and needs a preview feature switch in Power BI Desktop. Microsoft notes that preview performance "isn't representative of the end product" [6].
- DAX query view results are limited to 15 MB or 1,000,000 values per query [10].
- Row-level security is not available in Power Pivot in Excel [1]. If your Excel workbook needs per-user data, it belongs in a semantic model.

## A one-week practice plan

The video ends with a plan of one measure per day for a week. Here is a version for any small star schema with Date, Product and Sales tables.

| Day | Task | Concept |
|---|---|---|
| 1 | Total Sales and Order Count as measures; compare to a calculated column | Measure vs column |
| 2 | Sales Amount with SUMX from quantity and price | Row context, iterators |
| 3 | Blue Revenue and Category Share % | CALCULATE, REMOVEFILTERS |
| 4 | Mark the date table; YTD and prior year | Time intelligence |
| 5 | Growth % with VAR and DIVIDE; test in a matrix | Variables, totals |
| 6 | Rewrite one measure in DAX query view and inspect the rows | DAX query view |
| 7 | Move a repeated rule into a UDF | UDFs |

## FAQ

### Is DAX the same as Excel formulas?

No. Many functions share names and syntax, but DAX never uses cell references or ranges. It works on complete columns and tables in a semantic model and depends on relationships between tables [1][2].

### What is the difference between a calculated column and a measure in Power BI?

A calculated column is computed for each row when the formula is entered or the data refreshes, and the values are stored in the model. A measure is computed when a visual asks for it and changes with the filters on the report [1][3].

### What is filter context in DAX?

Filter context is the set of values allowed in each column at the moment a measure is evaluated. It comes from slicers, visual headers, report filters, security rules and filters added inside the formula [1].

### Why does my DAX total not match the sum of the rows?

Because the total row is a separate evaluation of the measure in a wider filter context. For sums it matches, for ratios, averages and distinct counts it usually doesn't, and that is mathematically correct.

### When should I use CALCULATE?

Whenever the measure needs different filters than the visual provides: a fixed category, all channels for a share, the prior year or an inactive relationship. CALCULATE evaluates an expression in a modified filter context [4].

### Can I use DAX in Excel?

Yes, in the Excel Data Model with Power Pivot, where you create measures and calculated columns [1][3]. Power Pivot doesn't support row-level security [1]. Shared models with security belong in Power BI or Fabric.

### Do I need to mark a date table in Power BI?

For classic time intelligence functions, yes. With the calendar-based time intelligence preview, a dedicated table is still recommended but marking is only needed in specific scenarios [5][6].

## Conclusion: think in filters, not cells

The switch from Excel to DAX is about letting go of cell positions. Measures don't know where they are. The visual tells them through filter context, and CALCULATE changes that context on purpose. Keep attributes upstream, build a proper date table, use DIVIDE and variables, and test every measure in more than one visual.

Next steps:

1. Build the three measures from worked example 1 in your own model and test them with the checklist.
2. Rebuild one Excel "share of total" sheet as a DAX measure and write down which filters it should ignore.
3. Continue with [unit 14: row-level security in Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-row-level-security/), where DAX filters decide who sees which rows.
4. Review [the semantic model unit](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model/) if relationships still feel unclear, and later [prepare your semantic model for Copilot](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model-for-copilot/).

Go back to the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/) for all units and the final test. For short definitions, see the m365.fm entries on [DAX](https://www.m365.fm/entity/dax/), [filter context](https://www.m365.fm/entity/filter-context/), [calculated columns](https://www.m365.fm/entity/calculated-column/), [CALCULATE](https://www.m365.fm/entity/dax-calculate-function/), [context transition](https://www.m365.fm/entity/dax-context-transition/), [DAX time intelligence](https://www.m365.fm/entity/dax-time-intelligence/), [DAX user-defined functions](https://www.m365.fm/entity/dax-user-defined-functions/) and [Power Pivot](https://www.m365.fm/entity/power-pivot/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

1. DAX overview (last updated October 20, 2023; includes the "Excel functions" differences, row and filter context, VAR and UDF sections). Microsoft Learn. https://learn.microsoft.com/dax/dax-overview (S)
2. Data Analysis Expressions (DAX) in Power Pivot. Microsoft Support. https://support.microsoft.com/en-us/excel/data-analysis-expressions-dax-in-power-pivot (S)
3. Calculations in Power Pivot. Microsoft Support. https://support.microsoft.com/en-us/excel/calculations-in-power-pivot (S)
4. CALCULATE function (DAX) (last updated August 4, 2026). Microsoft Learn. https://learn.microsoft.com/dax/calculate-function-dax (S)
5. Date table guidance for Power BI Desktop (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/power-bi/guidance/model-date-tables (S)
6. Time intelligence in Power BI Desktop, including calendar-based time intelligence (preview) (last updated September 16, 2025). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/desktop-time-intelligence (S)
7. Using visual calculations (last updated October 14, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/desktop-visual-calculations-overview (S)
8. DAX user-defined functions in Power BI (last updated July 9, 2026; GA with the June 2026 release). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-user-defined-functions-overview (S)
9. DAX: DIVIDE function vs. divide operator (last updated September 20, 2022). Microsoft Learn. https://learn.microsoft.com/dax/best-practices/dax-divide-function-operator (S)
10. DAX query view (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/dax-query-view (S)
11. Direct Lake overview (last updated September 2, 2026). Microsoft Learn (fabric-docs source file). https://learn.microsoft.com/fabric/fundamentals/direct-lake-overview (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): TechNet "Data Analysis Expressions (DAX) Overview" (archived), W3Schools "Power BI DAX".

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 13 "DAX basics" ("How DAX thinks compared to Excel formulas"). Video: Uy3RiO9CTWY "DAX vs Excel Formulas: Power BI DAX Basics Explained" (English summary and chapters read; German transcript read in full).
- Video statements checked: DAX in Power BI, Power Pivot and Analysis Services (confirmed [1]); calculated columns static, measures dynamic (confirmed [1][3]); CALCULATE with SAMEPERIODLASTYEAR, SUMX, TOTALYTD, DIVIDE returning blank (confirmed [4][9]); "unmarked date table gives errors or blanks" is only true for classic time intelligence and is flagged in the text, with the calendar-based preview added [5][6]. The video's "about 80 % of advanced DAX is based on CALCULATE" is not repeated (no source).
- Boundaries: star schema (unit 12), semantic model basics (unit 10), Direct Lake (unit 11), RLS (unit 14), Copilot (units 18 and 19) are only linked. The Power BI Reporting Professional course has separate DAX units; this article keeps the "Excel user switching to DAX" angle.
- Our recommendations, not from a source: the habit table wording, the SUMIFS and `$C$20` analogies, the decision table for columns vs measures, both worked examples, the test checklist, the practice plan.
- Volatile: calendar-based time intelligence preview status (the guidance page [5] already calls it "recommended" while [6] says preview), web editing setting for DAX query view (preview), visual calculations status (no preview label on [7]).

## Review log

### Round 1: draft 2026-12-08

- Draft written from the video summary and German transcript and 11 sources opened today (9 Microsoft Learn, 2 Microsoft Support). No pre-written source article existed for this course.
- Internal links: course page (3x), units 12 (previous), 14 (next), 10, 11, 7, 18, 19 (slugs from `artikel-slugs.txt`, written in parallel); entities dax, filter-context, calculated-column, dax-calculate-function, dax-context-transition, dax-time-intelligence, dax-user-defined-functions, power-pivot, mirko-peters (`data/entities.json`).
- raw.githubusercontent.com access to powerbi-docs and query-docs returned 404 in this session, so Power BI and DAX pages were opened with WebFetch (some answers came from stored copies dated late November or early December 2026).
- Word count (`wc -w`, H1 to end of conclusion): 4,568 after trimming a first draft of 4,969.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Calendar-based time intelligence: still labeled preview ("Enhanced DAX Time Intelligence" switch) on the Learn page [6] (last updated September 16, 2025); no GA announcement found in a web search today. Preview wording kept, conflict with [5] stays noted.
- Visual calculations: the Learn page [7] (October 14, 2026) has no preview label and no preview switch; limits quoted in the article (no copy or reuse across visuals, excluded from exports, unsupported visual types, aggregated data) confirmed. No status claim added.
- DAX UDFs: GA "starting with the June 2026 release" confirmed [8]; added Model view and service web modeling as places to define or edit UDFs.
- DAX query view: preview workspace setting, write permission, 15 MB and 1,000,000 values limits, Update model with changes confirmed [10].

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer and key takeaways before the first H2; prev (unit 12) and next (unit 14) links, course page (2x) checked against `artikel-slugs.txt`. Meta title 49, description 145 characters.
- Expert fix: the growth check said `/` produces an error in the first-year row; DAX returns infinity when dividing by BLANK. Check table and explanation corrected.
- Added FAQ "Can I use DAX in Excel?" (Power Pivot, no RLS) [1][3]; VAR compared to Excel's LET.
- Trimmed a repeated DAX query view bullet in the limits list and two filler sentences. No overlap with units 12 and 14 beyond links.
- Word count: 4,576.
