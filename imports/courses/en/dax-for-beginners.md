# SEO metadata

| Field | Value |
|---|---|
| Meta title | DAX for Beginners: Your First Power BI Measures (47 characters) |
| Meta description | DAX for beginners: write, name and test your first Power BI measures, learn ten core functions, filter context, CALCULATE and variables, step by step. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/dax-for-beginners/` |
| Main keyword | DAX for beginners |
| Search intent | Learning, hands-on: "I have a Power BI model. How do I write my first DAX measures, which functions do I learn first, and how do I check the result?" Audience: report authors in Power BI Desktop with no DAX experience |
| Secondary keywords | DAX basics, Power BI DAX tutorial, first DAX measure, DAX syntax, DAX functions for beginners, CALCULATE for beginners, DAX variables, DAX query view, measure table Power BI, filter context basics |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,459 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "DAX for beginners Power BI". Page one is Microsoft Learn ("Learn DAX basics in Power BI Desktop"), DataCamp's "Power BI DAX tutorial for beginners", MSSQLTips "Getting started with DAX in Power BI", a Microsoft Tech Community educator blog post, The Data School posts and course offers such as SQLBI "Introducing DAX".

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn "Learn DAX basics" | official syntax breakdown, the three concepts syntax, functions and context | short, built on an old sample file, no testing workflow, no organization of measures |
| DataCamp tutorial | many function examples | long function catalog, little on how to check results |
| MSSQLTips, Tech Community, Data School | readable first steps | often written before DAX query view; mix columns and measures freely |
| Course offers (SQLBI and others) | deep and accurate | paid, more than a beginner needs on day one |

**Gaps this article fills:** Beginners need a short path, not a catalog: where to type, how to name, which ten functions to learn first, the minimum of filter context, and how to test a measure before it goes into a report. This article adds the DAX query view test loop, a measure-table setup and a worked starter set of nine measures. The Excel-to-DAX mindset, time intelligence and the column-versus-measure decision have their own articles and are only linked.

---

# DAX for Beginners: Write Your First Power BI Measures Step by Step

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** DAX (Data Analysis Expressions) is the formula language of Power BI, Analysis Services and Power Pivot in Excel [2]. As a beginner, start with measures: select **New measure**, type a name, an equals sign and a function such as `SUM(Sales[SalesAmount])`, and place the measure in a visual [1][3]. Learn about ten functions, the idea of filter context and CALCULATE first. Then test every measure in a table visual or in DAX query view before you build a report on it [4].

> **Key takeaways**
> - Microsoft names three concepts to learn first: syntax, functions and context [1].
> - Write explicit measures instead of dragging numeric columns into visuals. You control the name, the format and the logic [3].
> - Reference columns with their table name, such as `Sales[SalesAmount]`, and put table names with spaces in single quotes [1][2].
> - Filter context is the set of filters around each number in a visual. Every cell is computed under its own filters [2].
> - CALCULATE changes the filter context. It is the first "advanced" function every beginner needs [5].
> - Use VAR and RETURN for readability, DIVIDE for ratios and COUNTROWS for counting rows [6][7][8].
> - DAX query view in Power BI Desktop lets you run and test measures without building a visual [4].

> **About this unit:** This is unit 8 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit explained [Power BI relationships](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-relationships/), the filter paths every measure relies on. This unit gets you writing DAX. The next unit settles [calculated columns vs measures](https://www.m365.fm/learn/course/power-bi-reporting-professional/calculated-columns-vs-measures/).

## What DAX is and where you write it

Microsoft defines DAX as "a formula expression language used in Analysis Services, Power BI, and Power Pivot in Excel" [2]. In Power BI, it turns the tables you loaded into answers the tables do not hold directly: a growth rate, a margin, a share of total, a count of distinct customers.

DAX formulas live in four places [2]:

| Where | What it produces | When a beginner needs it |
|---|---|---|
| Measure | A value computed for each cell of a visual, at query time | From day one |
| Calculated column | A new column, computed row by row and stored | Occasionally, for labels and groups |
| Calculated table | A new table from a formula | Later, for helper tables |
| Row-level security rule | A filter that limits which rows a user sees | In [unit 15](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-row-level-security/) |

This unit is about measures. Whether a calculation belongs in a measure or a column is a decision with real consequences for size and correctness, and it gets its own [unit 9](https://www.m365.fm/learn/course/power-bi-reporting-professional/calculated-columns-vs-measures/).

You write DAX in three places in Power BI Desktop:

- **The formula bar** that opens when you select **New measure**. It suggests functions and columns while you type [1].
- **DAX query view**, the icon on the left side of Desktop, where you run queries and test measures [4].
- **Model view**, where you set properties such as the home table and display folder of a measure [3].

The three videos in this unit approach DAX from different sides. "Data Analysis Expressions DAX Simply Explained" and "Why DAX is Easier Than You Think" introduce the language and, in the second video, its context idea. "DAX vs Excel Formulas: Power BI DAX Basics Explained" compares it with spreadsheet formulas. That comparison has a full article in the sister course: [DAX vs Excel formulas](https://www.m365.fm/learn/course/fabric-analytics-professional/dax-vs-excel-formulas/). Read it if you come from Excel. This article stays with the hands-on first steps.

## Anatomy of a measure

Microsoft's quickstart breaks down this measure [1]:

```dax
Total Sales = SUM(Sales[SalesAmount])
```

| Part | Meaning |
|---|---|
| `Total Sales` | The measure name |
| `=` | Starts the formula |
| `SUM` | The function; it adds the numbers in a column |
| `( )` | Encloses the function's arguments |
| `Sales` | The table |
| `[SalesAmount]` | The column |

Four syntax rules carry you a long way:

1. **Tables in quotes when needed, columns in brackets.** "Tables are in single quotes. Columns are in brackets" [2]. Quotes are required when a table name "contains spaces, reserved keywords, or disallowed characters" [1]: `SUM('Reseller Sales'[Amount])`.
2. **Fully qualified column names.** `Sales[SalesAmount]` includes the table. Microsoft calls it "a good practice to include the table name in your measure formulas, even when in the same table" [1].
3. **Measures without a table name.** Refer to another measure as `[Total Sales]`. This is a common convention, not a rule from the quickstart. It lets anyone see at a glance whether a reference is a column (with table) or a measure (without).
4. **Close every parenthesis.** AutoComplete "does not add the closing parenthesis of functions", and a formula with a syntax error cannot be saved [2]. Formulas can nest up to 64 functions [1].

DAX also has a short list of operators: arithmetic (`+ - * /`), comparison (`= <> > < >= <=`), text concatenation (`&`) and logical operators [2]. One detail surprises people: `= 1 & 2` returns the text "12" [2].

And DAX knows no cells. "Formulas work only with tables and columns, not with individual cells, range references, or arrays" [2]. A formula like `= Sales[SalesAmount]` as a measure fails, because a measure must say how to combine the column, for example with SUM. The video "Why DAX is Easier Than You Think" calls this the error that confuses almost everyone who comes from a spreadsheet.

## Create your first measure in Power BI Desktop

Here is the shortest path from an empty model to a working measure:

1. Open your report in Power BI Desktop and go to **Report view** or **Table view**.
2. In the **Data** pane, right-click the **Sales** table and select **New measure** [1]. Or use **Modeling > New measure** [3].
3. In the formula bar, replace `Measure =` with `Total Sales = SUM(Sales[SalesAmount])` and press Enter.
4. The measure appears in the Data pane "with a calculator icon" [3].
5. With the measure selected, set its format (currency, decimal places) on the **Measure tools** ribbon.
6. Add a **Table** visual with a Product column and your new measure.

Each measure has a "*home table* that defines where they're found in the data list" [3]. The home table is only a storage place. A measure in the Sales table can summarize any table, and you can move it later.

### Why explicit measures beat dragged columns

If you drag a numeric column such as `SalesAmount` into a visual, Power BI sums it for you. Microsoft's example shows that "even without specifying a calculation, one is provided automatically" [3]. That is called an implicit measure. It works for a quick look, but it has limits:

- You cannot reuse it in other formulas.
- Its name is the column name, such as "Sum of SalesAmount".
- Each visual may summarize differently (sum here, average there).
- Report readers cannot tell which logic stands behind a number.

An explicit measure has one name, one format and one definition for every visual. That matters more the more people use the report. It is also what Copilot and other report authors see when they build on your model later in the course ([unit 19](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-model-for-copilot/)).

Our recommendation: create an explicit measure for every number that appears in a report, even a simple sum. Then hide the raw numeric columns of the fact table, so nobody drags them in by accident.

## Organize measures from day one

Ten measures are easy to find. Eighty are not. Two features from Microsoft's measures page keep a model tidy [3]:

**A measure table.** "You can create a special table that contains only measures. That table always appears at the top of the Data pane" [3]. The steps:

1. Select **Enter data** and create a table with one column, for example named `_Measures`. Load it.
2. Move your measures into it by changing their home table.
3. "Hide the column of that table, but not the table itself" [3].

**Display folders.** In Model view, select a measure and enter a name under **Properties > Display folder**. "You can create subfolders by using a backslash character", such as `Finance\Currencies`, and place a field in several folders with a semicolon [3].

A naming convention costs nothing and saves hours. Ours (not from a source):

| Rule | Example |
|---|---|
| Plain business words, spaces allowed | `Total Sales`, not `ts_sum` |
| Unit or type at the end | `Gross Margin %`, `Order Count` |
| Same prefix for variants | `Sales PY`, `Sales YTD`, `Sales Growth %` |
| No table name in a measure name | `Total Sales`, not `Sales Total Sales` |
| Helper measures in their own folder | `Helpers\Sales Base` |

## The first ten functions to learn

DAX has functions for aggregation, dates and times, filters, logic, math, text, relationships, statistics, tables and time intelligence [2]. The video "Why DAX is Easier Than You Think" puts the total at "over 250", and Microsoft's function reference says the same: "over 250 functions" [11]. The number grows with new releases. The point stands either way: you need few of them at first.

| Function | What it does | Beginner example |
|---|---|---|
| SUM | Adds a numeric column | `Total Sales = SUM(Sales[SalesAmount])` |
| AVERAGE | Average of a numeric column | `Avg Unit Price = AVERAGE(Sales[UnitPrice])` |
| MIN / MAX | Smallest or largest value | `Last Order Date = MAX(Sales[OrderDate])` |
| COUNTROWS | Counts the rows of a table | `Order Lines = COUNTROWS(Sales)` |
| DISTINCTCOUNT | Counts distinct values in a column | `Customers = DISTINCTCOUNT(Sales[CustomerKey])` |
| DIVIDE | Safe division | `Avg Line Value = DIVIDE([Total Sales], [Order Lines])` |
| IF | Returns one of two results | `Big Month = IF([Total Sales] > 100000, "Yes", "No")` |
| SELECTEDVALUE | The single value in the current filter, or a fallback | `Selected Color = SELECTEDVALUE(Product[Color], "All colors")` |
| CALCULATE | Evaluates an expression with changed filters | `Blue Sales = CALCULATE([Total Sales], 'Product'[Color] = "Blue")` |
| REMOVEFILTERS | Removes filters inside CALCULATE | See the share example below |

Three best practices from Microsoft are worth learning with the functions:

- **Count rows with COUNTROWS.** "When it's your intention to count table rows, it's recommended you always use the COUNTROWS function" [8]. It is more efficient, it ignores BLANKs in columns, and "the intention of formula is clearer" [8].
- **Divide with DIVIDE when the denominator can be zero or blank.** DIVIDE returns BLANK, or an alternate result you pass, instead of an error [7]. "In the case that the denominator is a constant value, we recommend that you use the divide operator" [7]. So use `[Total Sales] / 1000` for thousands, and DIVIDE for ratios of two measures.
- **Use SELECTEDVALUE for "what did the user pick?".** It returns the value "when the context for columnName has been filtered down to one distinct value only", otherwise the alternate result [9]. It is ideal for dynamic titles.

About BLANK: DAX uses a blank value where databases use NULL. "You can create a blank by using the BLANK function, and test for blanks by using the logical function, ISBLANK" [2].

## Filter context in five minutes

Context is the third of Microsoft's three beginner concepts, next to syntax and functions [1]. For your first measures you need only filter context.

Filter context "is the set of values allowed in each column, or in the values retrieved from a related table" [2]. In plain words: each number in a visual is computed under its own set of filters. Those filters come from:

- the row and column headers of the visual (for example, Color = Blue),
- slicers on the page,
- visual, page and report filters,
- cross-filtering from a click in another visual,
- row-level security.

So `Total Sales` is one formula but shows a different number in every row of a table by color. Nothing iterates over the rows of the visual. Each cell is a separate question with its own filters. The "Why DAX is Easier Than You Think" video names the common misunderstanding: many people assume the formula runs once per visible row, like an Excel formula copied down. It does not.

Filters on a dimension travel along relationships to the fact table. That is what [unit 7](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-relationships/) was about. When several filters reach one table, "it's always an AND operation" [10]. If a measure shows the same value in every row, suspect the relationship before the DAX.

Row context, "the current row" [1], appears in calculated columns and in iterator functions such as SUMX. It matters, but you can write useful measures for weeks without it. The [DAX vs Excel formulas](https://www.m365.fm/learn/course/fabric-analytics-professional/dax-vs-excel-formulas/) article explains row context and iterators when you are ready.

### The total row is not a sum of rows

A table visual's total is computed like any other cell: under its own filter context, which is simply "no color filter". For SUM, the total equals the sum of rows. For a distinct count it does not. A customer who bought blue and red products counts once in the total but once in each color row. That is correct behavior, and it is the first thing to explain when a business user says the total "doesn't add up".

## CALCULATE: your first filter change

CALCULATE "evaluates an expression in a modified filter context" [5]. The syntax is `CALCULATE(<expression>, <filter1>, <filter2>, …)` [5]. Two patterns cover most beginner needs.

**Pattern 1: add or replace a filter.**

```dax
Internet Sales =
CALCULATE ( [Total Sales], 'Sales Order'[Channel] = "Internet" )
```

In a table by channel, every row now shows the internet sales, because the filter on Channel is replaced [5]. In a table by region, each region shows its internet sales, because the region filter is kept.

**Pattern 2: remove a filter for a share of total.**

```dax
Color Share % =
DIVIDE (
    [Total Sales],
    CALCULATE ( [Total Sales], REMOVEFILTERS ( 'Product'[Color] ) )
)
```

The numerator respects the color filter. The denominator removes it, so each color is divided by the total of all colors. Microsoft's CALCULATE page shows the same pattern for sales channels [5].

A Boolean filter like `'Product'[Color] = "Blue"` has rules. It can reference columns from a single table, it "can't reference measures", it can't use a nested CALCULATE, and it can't use functions that scan or return a table unless they are passed to an aggregation [5]. So `CALCULATE([Total Sales], [Margin %] > 0.3)` fails. You will learn the FILTER function for those cases later.

CALCULATE also accepts filter modifiers: REMOVEFILTERS, ALL, ALLEXCEPT, KEEPFILTERS, USERELATIONSHIP and CROSSFILTER [5]. You met the last two in the relationships unit. For now, learn REMOVEFILTERS and know the others exist.

## Variables make measures readable

VAR stores the result of an expression under a name, and RETURN gives the final result. "VAR is technically not a function, it's a keyword to store the result of an expression as a named variable" [2]. Microsoft lists better performance, readability, debugging and lower complexity as benefits [6].

Here is Microsoft's growth measure without a variable [6]:

```dax
Sales YoY Growth % =
DIVIDE(
    ([Sales] - CALCULATE([Sales], PARALLELPERIOD('Date'[Date], -12, MONTH))),
    CALCULATE([Sales], PARALLELPERIOD('Date'[Date], -12, MONTH))
)
```

And with one [6]:

```dax
Sales YoY Growth % =
VAR SalesPriorYear =
    CALCULATE([Sales], PARALLELPERIOD('Date'[Date], -12, MONTH))
RETURN
    DIVIDE(([Sales] - SalesPriorYear), SalesPriorYear)
```

The prior-year value is written and computed once. The debugging trick is even more useful for beginners: temporarily return the variable instead of the result, and comment out the original line with `--` [6]:

```dax
RETURN
    --DIVIDE(([Sales] - SalesPriorYear), SalesPriorYear)
    SalesPriorYear
```

If the variable is already wrong, you know where to look. Time functions such as PARALLELPERIOD need a proper date table; that topic is covered in the [DAX vs Excel formulas](https://www.m365.fm/learn/course/fabric-analytics-professional/dax-vs-excel-formulas/) article and is not repeated here.

## Test measures with DAX query view

A card visual shows one number. It cannot show whether that number is right. DAX query view can. It is "used to view and work with Data Analysis Expressions (DAX) queries on semantic models", and queries "don't create items in the model or visuals in the report" [4].

The basics [4]:

- Open it with the **DAX Query View** icon on the left side of Power BI Desktop.
- Every query needs **EVALUATE**, which "specifies what data the query returns". An optional **DEFINE** block lets you define measures that exist only in the query.
- Right-click a table or measure in the Data pane for **Quick queries**: "Show top 100 rows", "Show column statistics", "Evaluate", "Define and evaluate" and "Define all measures in this table".
- If you change a query-scoped measure, a CodeLens link offers **Update model: Add new measure** or **Update model: Overwrite measure**. The **Update model with changes** button writes them back to the model.

A test query that defines the share measure from Pattern 2 before it goes into the model:

```dax
DEFINE
    MEASURE Sales[Color Share %] =
        DIVIDE (
            [Total Sales],
            CALCULATE ( [Total Sales], REMOVEFILTERS ( 'Product'[Color] ) )
        )
EVALUATE
SUMMARIZECOLUMNS (
    'Product'[Color],
    "Total Sales", [Total Sales],
    "Share", [Color Share %]
)
```

You see one row per color with both values. Add up the shares in your head: they should total 100 percent. If they do, select **Update model** and the measure goes into the model. If not, change it and run again. This loop of define, run, check, update is the habit that separates authors who trust their numbers from authors who hope.

Limits as of December 2026: a query returns at most 15 MB of data and 1,000,000 values; in the web, at most 99,999 rows [4]. DAX query view also works in the Power BI service for published semantic models, but it requires the workspace setting "User can edit data models in the Power BI service (preview)" and write permission, and "DAX queries are discarded on close" [4]. The page also links to Copilot for writing and explaining DAX queries [4]; Copilot has its own [unit 18](https://www.m365.fm/learn/course/power-bi-reporting-professional/copilot-in-power-bi/). Read every Copilot measure with the same test loop.

## Worked example: a starter measure set for a sales report

You have a small star schema: Sales (fact), Product, Customer, Date and Sales Order (with a Channel column). A manager wants one page with sales, orders, customers, average order value, a blue product focus, channel shares and a dynamic title. Build it in this order.

**Step 1: base measures** in a `_Measures` table, folder `Base`:

```dax
Total Sales = SUM ( Sales[SalesAmount] )

Order Lines = COUNTROWS ( Sales )

Orders = DISTINCTCOUNT ( Sales[SalesOrderNumber] )

Customers = DISTINCTCOUNT ( Sales[CustomerKey] )
```

**Step 2: ratios** in folder `KPIs`, built on the base measures:

```dax
Avg Order Value = DIVIDE ( [Total Sales], [Orders] )

Sales per Customer = DIVIDE ( [Total Sales], [Customers] )
```

**Step 3: filter changes** in folder `Analysis`:

```dax
Blue Sales =
CALCULATE ( [Total Sales], 'Product'[Color] = "Blue" )

Channel Share % =
VAR ChannelSales = [Total Sales]
VAR AllChannels =
    CALCULATE ( [Total Sales], REMOVEFILTERS ( 'Sales Order'[Channel] ) )
RETURN
    DIVIDE ( ChannelSales, AllChannels )
```

**Step 4: a dynamic title** in folder `Labels`:

```dax
Page Title =
"Sales for " & SELECTEDVALUE ( 'Product'[Category], "all categories" )
```

Use it in a card or as the title of a visual through conditional formatting (the **fx** button next to the title).

**Step 5: test.** In DAX query view, run a query with Channel, `[Total Sales]` and `[Channel Share %]`. The shares should sum to 100 percent. Then add Product Category and check that `[Avg Order Value]` times `[Orders]` gives `[Total Sales]` per category. Finally, check the grand total row of a table by color: `[Customers]` in the total is usually smaller than the sum of the rows, because many customers buy more than one color.

**Step 6: format and hide.** Format currency measures with two decimals and the percentage measure as a percentage. Hide `SalesAmount`, `SalesOrderNumber` and `CustomerKey` in the Sales table, so report authors use the measures.

Notice what you did not do. You did not change a single table. You added nine small measures, and each one reuses the ones below it. That layering is why one change to `Total Sales` fixes every measure built on it.

## Common beginner mistakes

| Mistake | Symptom | Fix |
|---|---|---|
| Dragging raw columns into visuals | "Sum of SalesAmount" everywhere, inconsistent logic | Explicit measures, hide the raw columns [3] |
| Referencing a bare column in a measure | Error: the measure cannot use a single value | Wrap it in SUM, MAX or another aggregation [2] |
| Using a calculated column for a ratio | Average of percentages instead of ratio of totals | Write a measure; see [unit 9](https://www.m365.fm/learn/course/power-bi-reporting-professional/calculated-columns-vs-measures/) |
| `/` between two measures | Errors or infinity when the denominator is 0 | DIVIDE [7] |
| COUNT on a column to count rows | Wrong count when the column has blanks | COUNTROWS [8] |
| A measure inside a Boolean CALCULATE filter | Error message | Use FILTER, or compute a variable first [5] |
| Same value in every row | Looks like a DAX bug | Check relationships first ([unit 7](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-relationships/)) |
| Testing only in a card | Totals and slicer combinations never checked | Table visual or DAX query view [4] |
| No naming or folders | Eighty measures in random order | Measure table and display folders [3] |

## What the unit videos get right, and what to check

- **"Data Analysis Expressions DAX Simply Explained"** is the general introduction to the language; use it as a first overview before the hands-on steps here.
- **"Why DAX is Easier Than You Think"** says DAX has "over 250" functions, which matches Microsoft's function reference [11]. Its four places for DAX (measures, calculated columns, calculated tables, security rules) match Microsoft [2]. Its warning that a measure cannot reference a bare column and its profit-margin trap (average of row percentages) are both correct and worth remembering.
- **"DAX vs Excel Formulas"** pictures the model as a building and DAX as its wiring, a fair image of what measures do. It also describes a measure as living "in the memory of your report". That is a simplification. A measure stores no result; it is computed when a visual queries the semantic model. For the Excel angle, read the linked sister-course article instead of this section.

None of the three videos covers DAX query view or measure organization, which is why this article spends time on both.

## Limits and licensing (as of December 2026)

- DAX itself costs nothing extra. Power BI Desktop is free, and every technique in this article works there. Publishing and sharing reports depends on your licenses, covered in [unit 14 on Power BI licensing](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/).
- DAX query view results are capped at 15 MB or 1,000,000 values per query, and at 99,999 rows in the web [4].
- Editing DAX in the Power BI service depends on a workspace setting still labeled preview on Microsoft's page [4].
- Formulas can nest up to 64 functions [1]. If you get close, you need variables, not more nesting.
- Calculations on text "may be constrained to 64kb" [2].

## FAQ

### What is DAX in Power BI?

DAX (Data Analysis Expressions) is the formula language used in Power BI, Analysis Services and Power Pivot in Excel. In Power BI you use it for measures, calculated columns, calculated tables and row-level security rules [2].

### How do I start learning DAX as a beginner?

Write explicit measures on a small star schema: SUM, COUNTROWS, DISTINCTCOUNT and DIVIDE first, then CALCULATE with one filter, then variables. Test each measure in a table visual or DAX query view [1][4].

### What are the most important DAX functions for beginners?

SUM, AVERAGE, MIN and MAX, COUNTROWS, DISTINCTCOUNT, DIVIDE, IF, SELECTEDVALUE, CALCULATE and REMOVEFILTERS. They cover most measures in a first report [5][7][8][9].

### What is filter context in DAX?

The set of filters that applies to one number in a visual: row and column headers, slicers, report filters, cross-filtering and security. Microsoft defines it as "the set of values allowed in each column" [2]. Each cell is computed under its own filter context.

### Why do I get an error when my measure references a column?

A measure is evaluated over many rows at once, so a bare column reference has no single value. Use an aggregation such as `SUM(Sales[SalesAmount])` [2].

### Where do I test DAX queries in Power BI Desktop?

In DAX query view, the icon on the left side of Power BI Desktop. Write an EVALUATE query, optionally define measures in a DEFINE block, and write tested measures back with Update model with changes [4].

### Is DAX hard to learn?

The syntax is small. Context is the hard part, and it takes practice. Most other things are looking up which function does what, as one of the unit's videos puts it.

## Conclusion and next steps

DAX for beginners comes down to a short list: write explicit measures, name and organize them, learn ten functions, understand that every number has its own filter context, change that context with CALCULATE, and test before you trust. Variables keep measures readable, DIVIDE and COUNTROWS keep them safe, and DAX query view shows the rows behind each number.

Do this in your next session:

1. Create a `_Measures` table and the four base measures from the worked example.
2. Hide the raw numeric columns of your fact table.
3. Add one CALCULATE measure with a filter and one share measure with REMOVEFILTERS.
4. Test both in DAX query view and write them back with Update model.
5. Rewrite your longest measure with VAR and RETURN.

Next, continue with [unit 9, calculated columns vs measures](https://www.m365.fm/learn/course/power-bi-reporting-professional/calculated-columns-vs-measures/), where row context enters the picture. After that, [unit 10 on quick measures](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-quick-measures/) shows DAX that Power BI writes for you, and [unit 11 on calculation groups](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-calculation-groups/) removes repetitive measure variants. Glossary entries on m365.fm: [DAX](https://www.m365.fm/entity/dax/), [filter context](https://www.m365.fm/entity/filter-context/), [CALCULATE](https://www.m365.fm/entity/dax-calculate-function/), [calculated column](https://www.m365.fm/entity/calculated-column/) and [semantic model](https://www.m365.fm/entity/semantic-model/). The full course is on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Power BI, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Learn DAX basics in Power BI Desktop (last updated April 11, 2025). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/desktop-quickstart-learn-dax-basics (S)
2. DAX overview (last updated October 20, 2023). Microsoft Learn. https://learn.microsoft.com/dax/dax-overview (S)
3. Create measures for data analysis in Power BI Desktop (last updated October 22, 2025). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/desktop-measures (S)
4. DAX query view (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/dax-query-view (S)
5. CALCULATE function (DAX) (last updated August 4, 2026). Microsoft Learn. https://learn.microsoft.com/dax/calculate-function-dax (S)
6. Use variables to improve your DAX formulas (last updated October 31, 2022). Microsoft Learn. https://learn.microsoft.com/dax/best-practices/dax-variables (S)
7. DAX: DIVIDE function vs. divide operator (last updated September 20, 2022). Microsoft Learn. https://learn.microsoft.com/dax/best-practices/dax-divide-function-operator (S)
8. DAX: Use COUNTROWS instead of COUNT (last updated December 13, 2023). Microsoft Learn. https://learn.microsoft.com/dax/best-practices/dax-countrows (S)
9. SELECTEDVALUE function (DAX) (last updated December 13, 2024). Microsoft Learn. https://learn.microsoft.com/dax/selectedvalue-function (S)
10. Model relationships in Power BI Desktop (last updated September 5, 2025). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/desktop-relationships-understand (S)
11. DAX function reference (last updated March 17, 2025). Microsoft Learn. https://learn.microsoft.com/dax/dax-function-reference (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): DataCamp "Power BI DAX tutorial for beginners", MSSQLTips "Getting started with DAX in Power BI", Microsoft Tech Community "Introduction to Data Analysis Expression (DAX) for beginners", The Data School "Introduction to DAX Calculations in Power BI", SQLBI "Introducing DAX" video course.

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 8 "DAX for beginners" ("Measures, filter context and the first functions to learn"). Videos: yk2dQrmCB0Q "Data Analysis Expressions DAX Simply Explained" (15:31; no transcript or summary in the repo, only the title, so it is described in general terms only), 0wHbztfRVxc "Why DAX is Easier Than You Think: Power BI Guide" (14:04; German transcript read), Uy3RiO9CTWY "DAX vs Excel Formulas: Power BI DAX Basics Explained" (15:30; English summary and German transcript read in parts). No specific claim is attributed to yk2dQrmCB0Q; Round A should watch it and add one or two concrete points. The building analogy and the "memory of your report" phrase come from the Uy3RiO9CTWY transcript.
- Boundaries: the Excel mindset, iterators, row context, time intelligence, UDFs and visual calculations are in the Fabric article dax-vs-excel-formulas (linked three times, not repeated). Column versus measure decision is unit 9; quick measures unit 10; calculation groups unit 11; Copilot unit 18.
- "Over 250 functions" (video 0wHbztfRVxc): confirmed in Round A by the DAX function reference [11].
- Convention "measures without table name" is labeled as a convention, not sourced. Naming table, measure order and worked example are our recommendation (illustrative model).
- The Copilot for DAX query view page (dax-query-view-copilot) failed to load; only the link in [4] is used.
- Volatile: DAX query view limits, web editing preview status. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcripts of 0wHbztfRVxc and Uy3RiO9CTWY, the English summary of Uy3RiO9CTWY and 10 sources opened today (all Microsoft Learn, via WebFetch). The overlapping Fabric article dax-vs-excel-formulas was read first; facts (DAX query view limits, CALCULATE examples) are consistent with it.
- Internal links: course page (3x), units 7 (previous), 9 (next), 10, 11, 14, 15, 18, 19 (slugs from `artikel-slugs.txt`, written in parallel); Fabric unit dax-vs-excel-formulas (existing file); entities dax, filter-context, dax-calculate-function, calculated-column, semantic-model, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,478.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked [1], [3], [4], [5] with WebFetch: three concepts, 64 nested functions, quoting rules, measure table and display folder steps, CALCULATE definition, Boolean filter rules, filter modifiers and examples, DAX query view limits, quick queries, CodeLens and service requirements confirmed.
- Writer note "over 250 DAX functions": confirmed. Microsoft's DAX function reference says "each of the over 250 functions" (new source [11]). Updated the function section, the video check and the editorial note.
- Corrected: the 15 MB and 1,000,000 values limits are general DAX query view limits on [4], not Desktop-only; wording adjusted in two places.
- The web editing setting is still named "(preview)" on [4], although Microsoft announced semantic model editing in the service as generally available; the article only says the setting is "labeled preview on Microsoft's page", which is accurate and consistent with dax-vs-excel-formulas.
- Open: video yk2dQrmCB0Q still not watched (no transcript); no claim attributed to it.
- Word count (`wc -w`, H1 to end of conclusion): 4,466.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer; meta 47/150 characters; 7 FAQ; course page 3x; prev/next links correct.
- Overlap fix: the CALCULATE section used Microsoft's "Blue Revenue" and "Revenue % Total Channel" examples verbatim, identical to dax-vs-excel-formulas and duplicating Blue Sales and Channel Share % in this article's worked example. Replaced with "Internet Sales" and "Color Share %" built on [Total Sales]; the DAX query view test now defines and writes back Color Share %. This also removes the mixed column names (Sales Amount vs SalesAmount) that would break copied code.
- Softened two claims: the distinct count total is "usually" smaller; removed "the main idea of all three videos" (one video is still unwatched).
- Competitive analysis said "eight measures"; the worked example has nine. Fixed.
- Word count (`wc -w`, H1 to end of conclusion): 4,459.
- No exam codes, no certification names, no em dashes, no YouTube links.
