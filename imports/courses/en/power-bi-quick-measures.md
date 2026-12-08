# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power BI Quick Measures: Create, Check and Fix the DAX (55 characters) |
| Meta description | How Power BI quick measures work, every calculation in the list, how to read and fix the DAX they write, and what replaced quick measure suggestions. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-quick-measures/` |
| Main keyword | Power BI quick measures |
| Search intent | How-to with a check step: "How do I let Power BI write common DAX for me, which calculations can it do, and how do I know the result is right?" Audience: report authors in Power BI Desktop who know basic measures but don't want to write every time intelligence or percentage formula by hand |
| Secondary keywords | quick measures Power BI, new quick measure, quick measure suggestions, quick measures time intelligence, quick measure running total, Copilot write DAX measure, DAX query view Copilot, quick measures not working |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,580 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Power BI quick measures" and "Power BI quick measures suggestions". Page one shows the Microsoft Learn pages "Use quick measures for common calculations" and "Quick measure suggestions with Copilot", the original Power BI blog post from the quick measures preview, a Pragmatic Works post on quick measure suggestions and Fabric community blog posts.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "Use quick measures for common calculations" (September 2025) | official list of calculations, how to open them, limits | no advice on checking or cleaning up the generated DAX, screenshots only for formulas |
| learn.microsoft.com "Quick measure suggestions with Copilot" | explains that natural-language measures now live in DAX query view | very short; still ranks for a feature that no longer exists in its old form |
| Pragmatic Works and similar blogs | step-by-step screenshots | describe the retired "Suggestions with Copilot" tab as current |
| Community posts | real user problems (missing tab, locale errors) | scattered, no structure |

**Gaps this article fills:** Many pages that rank for this topic still describe quick measure suggestions, which Microsoft removed from preview in October 2024. This article explains what quick measures do today, lists every calculation with its typical use, shows a review routine for the generated DAX (names, date table, blanks, totals, DirectQuery, locale), and shows how to get natural-language help from Copilot in DAX query view as of December 2026. The column vs measure decision is unit 9, and the time-variant problem that quick measures create (many copies of the same pattern) is solved in unit 11; both are only linked here.

---

# Power BI Quick Measures: Let Power BI Write the DAX, Then Check It

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Power BI quick measures are ready-made calculation templates in Power BI Desktop. You pick a calculation such as year-to-date total, running total or percentage difference, drop fields into its slots, and Power BI writes the DAX measure for you and shows it in the formula bar [1]. They are a fast way to build common measures and to learn DAX, but you still need to check names, the date table, blanks and totals before you publish. The natural-language "quick measure suggestions" preview was retired in October 2024; Copilot in DAX query view now does that job [2][3].

> **Key takeaways**
> - Open quick measures with **New quick measure** from the Data pane or from a field in a visual's Values well [1].
> - 27 calculations in six groups: aggregate per category, filters, time intelligence, totals, mathematical operations and text [1].
> - The result is a normal DAX measure. You can read it in the formula bar, rename it, edit it or delete it [1].
> - Time intelligence quick measures don't work in DirectQuery and need a proper date column or a marked date table [1].
> - Quick measures generate DAX with comma separators. In a Desktop language that uses commas as decimal separators, they "don't work properly" [1].
> - For natural language, use Copilot in DAX query view. It needs a workspace on paid Fabric capacity (F2 or higher) or Premium (P1 or higher) as of December 2026 [4][5].

> **About this unit:** This is unit 10 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit explained [calculated columns vs measures](https://www.m365.fm/learn/course/power-bi-reporting-professional/calculated-columns-vs-measures/). This unit shows how to let Power BI write common measures and how to check them. The next unit, [calculation groups](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-calculation-groups/), stops you from copying the same pattern for every measure.

## What quick measures are, and what they are not

Microsoft's definition is short: "A quick measure runs a set of Data Analysis Expressions (DAX) commands behind the scenes, then presents the results for you to use in your report. You don't have to write the DAX, it's done for you based on input you provide" [1].

Three points follow from that definition and matter in daily work:

1. **The result is an ordinary measure.** Once created, a quick measure lives in the Data pane like any measure you typed yourself. It "is available to any visual in the report, not just the visual you created it for" [1]. There is no hidden link back to the template. If you change the formula, it simply becomes your formula.
2. **You can see the DAX.** "A great advantage of quick measures is that they show you the DAX formula that implements the measure" [1]. Microsoft's measures page calls them "a good way to learn DAX syntax" for that reason [6].
3. **Templates, not intelligence.** A quick measure fills fields into a fixed pattern. Drop the wrong date column into the slot and you get a valid formula that answers the wrong question.

This unit's video is titled "Stop Writing DAX: Use Quick Measure Suggestions in Power BI". Be careful with the title. **Quick measure suggestions**, the preview where you typed a request in plain language and Copilot proposed a measure, is gone in that form. Microsoft's October 2024 feature summary says the feature "is no longer available in public preview" and is replaced by Microsoft Fabric Copilot in DAX query view; the tenant setting was removed at the same time [2]. Microsoft's Learn page now says natural-language help for measures "is available in DAX query view using Microsoft Fabric Copilot" [3]. If the video or an older blog shows a **Suggestions with Copilot** tab in the quick measures pane, your current Desktop will not show it. This article covers the template-based quick measures, which are still there, and the Copilot route that replaced the suggestions.

## How to create a quick measure in Power BI Desktop

There are two entry points [1]:

- **From the Data pane:** right-click a table (or select **More options**, the three dots) and choose **New quick measure**. Pick the table where you want the measure to live; that becomes its home table.
- **From a visual:** select the visual, open the drop-down arrow next to a field in the **Values** well and choose **New quick measure**. The field you clicked is often prefilled as the base value.

Then:

1. In the **Quick measures** pane, open **Select a calculation** and choose the template [1].
2. Drag fields from the Data pane into the slots. Most templates have a **Base value** (the number to calculate, usually an existing measure or a numeric column) and one more slot, such as **Category**, **Date** or **Filter** [1]. Microsoft's walk-through, for example, uses **Average per category** with Average Unit Price as base value and Category as category [1].
3. Select **Add** (or **OK** in older builds). The new measure appears in the Data pane, selected, and its formula appears in the formula bar [1][2].
4. Rename it right away (right-click > **Rename**). Generated names such as "TotalSales YoY%" are rarely what your users should see.

You can delete a quick measure like any other measure with **Delete from model** [1].

**Who can use it:** quick measures need a model you are allowed to change. They are not available on a pure live connection to a published semantic model, with one documented exception: SQL Server Analysis Services tabular live connections show the quick measures that the connected version supports [1]. In a thin report connected to a Power BI semantic model, you add report-level measures by hand or edit the model itself.

## The full list of quick measure calculations

Microsoft groups the templates into six categories [1]. The "Typical use" and "Watch out" columns are our notes.

| Category | Calculation | Typical use | Watch out |
|---|---|---|---|
| Aggregate per category | Average per category | Average of monthly sales per region | It averages per category, then sums or averages; check the total row |
| Aggregate per category | Variance per category | Spread of order values per customer | Rarely needed in business reports |
| Aggregate per category | Max per category / Min per category | Best month per product | Total row shows the max of the category values |
| Aggregate per category | Weighted average per category | Average price weighted by quantity | Choose the weight carefully |
| Filters | Filtered value | Sales for "Bikes" only | Hard-codes a filter value into the measure |
| Filters | Difference from filtered value | Each region vs the "Germany" baseline | Same hard-coded value |
| Filters | Percentage difference from filtered value | Each product vs a reference product | Baseline must exist in every context |
| Filters | Sales from new customers | New customer revenue | Needs a clean customer key and dates |
| Time intelligence | Year-to-date total, Quarter-to-date total, Month-to-date total | YTD sales | Date table, fiscal year end, DirectQuery limit |
| Time intelligence | Year-over-year change, Quarter-over-quarter change, Month-over-month change | Growth vs last year | Blank or misleading values for the first period |
| Time intelligence | Rolling average | 3-month moving average | Edges of the date range |
| Totals | Running total | Cumulative revenue across months | Field order and sort |
| Totals | Total for category (filters applied) | Category total for a share calculation | Removes the filter on the slot column only; slicer selections on that column still count |
| Totals | Total for category (filters not applied) | Total over all items of the slot column | Also ignores slicers on that column; other slicers still apply |
| Mathematical operations | Addition, Subtraction, Multiplication, Division | Margin = revenue minus cost | Prefer DIVIDE for division (check the generated code) |
| Mathematical operations | Percentage difference | Actual vs budget % | Sign and base direction |
| Mathematical operations | Correlation coefficient | Ad spend vs sales | Correlation, not cause |
| Text | Star rating | Show a score as stars | Text measure, not a number |
| Text | Concatenated list of values | "Germany, France, Spain" in a card | Long lists; set a limit |

Two of these deserve a second look because they cause the most confusion.

**Total for category (filters applied vs not applied).** Both variants remove the filter on the column you put in the slot, and only on that column. In the generated DAX you typically see ALLSELECTED for "filters applied" and ALL for "filters not applied"; read the formula to confirm. The difference shows up when a slicer or filter selects some values of that same column: "filters applied" totals the selected values, "filters not applied" totals all values. Slicers on other columns, such as Year or Region, filter both variants. Neither variant gives you a "share of the company total" that ignores every slicer.

**Filtered value.** The template bakes a literal value such as "Bikes" into the formula. That is fine for a fixed KPI. It is the wrong tool when users should choose the product; a slicer and a plain measure do that better.

## Reading the DAX a quick measure writes

Select the new measure in the Data pane and read the formula bar [1]. You do not have to understand every function on day one, but you should be able to answer four questions:

1. **Which base value does it use?** A column (implicit SUM) or an existing measure? Prefer an existing measure, so that a fix in `[Total Sales]` flows into every derived measure.
2. **Which date column does it use?** A column from your marked date table, or the hidden auto date/time hierarchy of a fact table column?
3. **What happens with blanks and zero?** Does it divide with DIVIDE or with the `/` operator?
4. **What does the total row show?** Is that the business answer?

To illustrate, a year-to-date quick measure produces a formula of this shape (simplified; the exact text depends on your Desktop version and fields):

```dax
Total Sales YTD =
TOTALYTD ( [Total Sales], 'Date'[Date] )
```

When you use a date column that relies on Power BI's automatic date hierarchy instead of a marked date table, the generated formula typically references the hierarchy level (for example `'Sales'[Order Date].[Date]`) and may add an ISFILTERED check that returns an error message when the visual is grouped by a different date field. That guard is a signal: the measure is tied to one date column and breaks if the report later uses another date field. [Unit 8, DAX for beginners](https://www.m365.fm/learn/course/power-bi-reporting-professional/dax-for-beginners/) covers the basic functions you will see in these formulas.

A good habit: in **DAX query view**, right-click the new measure and choose **Quick queries** > **Define with references and evaluate**. You get the formula and every measure it depends on in one readable query that you can run by year or category [5]. The general test loop in DAX query view is in unit 8.

## Before you trust it: a seven-point check

The check is the part most tutorials skip. Run these seven steps on every quick measure before you publish.

| # | Check | How | Fix if it fails |
|---|---|---|---|
| 1 | Name | Does the name say what it is, in your users' words? | Rename; add a description |
| 2 | Home table and folder | Is it where people will look? | Move it to a measure table, set a display folder [6] |
| 3 | Base value | Does it reference your base measure, not a raw column? | Edit the formula to use `[Total Sales]` |
| 4 | Date logic | Does it use the marked date table? Fiscal year correct? | Mark the date table [7], recreate or edit |
| 5 | First and last periods | Does YoY show blank in the first year? Does the rolling average make sense at the edges? | Add a guard with IF or DIVIDE |
| 6 | Totals | Does the total row answer the business question? | Rewrite the total logic or hide the total |
| 7 | Format | Percentage, decimals, thousands separator | Set the format in **Measure tools** |

Measure organization is part of quality. Measures have a home table and can be placed in display folders with the **Display folder** property, including subfolders with a backslash (for example `Finance\Currencies`) [6]. Twelve quick measures with generated names in the Sales table confuse colleagues and Copilot alike. Preparing names and descriptions for AI is covered in [unit 19](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-model-for-copilot/).

## Worked example 1: YTD and year-over-year for a sales report

A sales manager wants three numbers in a matrix by month: sales, sales year to date and growth vs last year.

**Preparation.** The model has a Date table related to Sales[Order Date]. Mark it: select the table, then **Table tools** > **Mark as date table**, and choose the Date column [7]. Power BI checks that the column has unique values, no nulls and contiguous dates [7]. Marking the table also removes the built-in automatic date tables for that column, and visuals or DAX built on those automatic tables "no longer work properly" [7]. Do this before you create time intelligence quick measures, not after.

**Step 1: base measure.** Write `Total Sales = SUM ( Sales[Sales Amount] )` by hand. It takes five seconds and gives every quick measure a clean base.

**Step 2: YTD.** Right-click the Sales table (or your measure table) > **New quick measure** > **Year-to-date total**. Base value: `Total Sales`. Date: `'Date'[Date]`. Add.

**Step 3: YoY.** New quick measure > **Year-over-year change**. Base value: `Total Sales`. Date: `'Date'[Date]`. Add. Rename it "Sales growth vs PY %".

**Step 4: check.** Build a matrix with Year and Month on rows and the three measures as values. Then go through the table:

| Check | What you expect |
|---|---|
| January of each year | YTD equals January sales |
| December | YTD equals the year's total |
| First year in the data | Growth is blank, not 0% and not an error |
| Year total row | Growth for the full year vs the full prior year |
| Slicer on Region | All three measures change together |

**Step 5: decide.** If your fiscal year ends in June, a calendar YTD is wrong. Edit the formula and add the year-end date argument of TOTALYTD, or write the measure by hand. If you need YTD, QTD, MTD and YoY for sales, cost, margin and quantity, stop here. That is 16 nearly identical measures. [Calculation groups](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-calculation-groups/) solve exactly this, and unit 11 shows how.

**DirectQuery note.** If the Sales table is in DirectQuery, the time intelligence templates are not available: "You can't create time intelligence quick measures when working in DirectQuery mode" [1]. Microsoft's reason is performance; the DAX would be translated to T-SQL for the source [1]. Write those measures by hand and test them against the source's load, or reconsider the storage mode (see [unit 13](https://www.m365.fm/learn/course/power-bi-reporting-professional/direct-lake-vs-import-directquery/)).

## Worked example 2: share of category with Total for category

A product manager wants each product's share of its category, and the share must respect the Year slicer.

1. New quick measure > **Total for category (filters applied)**. Base value: `Total Sales`. Category: `Product[Product Name]`, the column of the rows you divide, because that is the filter the measure removes. Add. Rename it "Category Sales". On each product row it now returns the total of all products in that row's category.
2. Create the share as your own measure so that you control blanks:

```dax
Share of Category % =
DIVIDE ( [Total Sales], [Category Sales] )
```

3. Put Category and Product on the rows of a matrix with `Total Sales`, `Category Sales` and `Share of Category %`.
4. Check: within each category the shares add up to 100%. Change the Year slicer; they still do, because the Year filter is never removed. The classic slip is putting `Product[Category]` in the slot. The measure then removes the category filter but keeps the product filter, so every product shows 100%. A second check: select three products in a product slicer. With "filters applied" those three share 100%; with "filters not applied" they are divided by all products in the category.

You could use the **Division** quick measure for step 2. Check its code first: with the `/` operator instead of DIVIDE, a category with no sales returns an error or infinity instead of a blank.

Pattern worth adopting: use quick measures for the tedious parts (the category total with the right filter removal) and write the simple wrappers yourself.

## Worked example 3: natural language with Copilot in DAX query view

Since quick measure suggestions were retired, the natural-language route is **Copilot in DAX query view** [2][3]. It writes DAX *queries*, which can contain query-scoped measures that you then add to the model.

**Requirements as of December 2026.** Copilot in Power BI needs "Paid Fabric capacity (F2 or higher) or Power BI Premium (P1 or higher). Trial capacities and free SKUs aren't supported" [4]. "A Power BI Pro or Premium Per User (PPU) license alone isn't sufficient" [4]. In Power BI Desktop you also need write access to a workspace on such a capacity [4]. The DAX Copilot page (last updated December 2024) names a Fabric capacity workspace and still lists a Desktop preview switch called **DAX query view with Copilot** under **Options** > **Preview features** [8]. If you do not see the Copilot button, check that switch and your workspace. The licensing side is covered in [unit 14](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/), and Copilot for report authors in [unit 18](https://www.m365.fm/learn/course/power-bi-reporting-professional/copilot-in-power-bi/).

**Steps:**

1. Open **DAX query view** (the fourth view on the left in Desktop), create a query tab and select **Copilot** or press Ctrl+I [8].
2. Type a request such as: "Define a measure for average order value as total sales divided by the number of distinct orders, and show it by year."
3. Copilot proposes a query. Select **Run** to see the result before you keep it, then **Keep query** or discard it [8].
4. If the query contains a `DEFINE MEASURE` block, a CodeLens link appears above it: **Update model: Add new measure** [5]. Select it only after you have checked the numbers. **Update model with changes** in the command bar adds several measures at once [5].
5. Apply the seven-point check from above.

**Know Copilot's limits.** Microsoft lists several [8]:

- It works from the model's metadata (tables, columns, measures), plus min and max values in Import mode, not from the rest of your data.
- Very large models get a reduced view (for example above 500 tables or 5,000 total measures), and only the first 200 characters of descriptions are read.
- "DAX functions added recently may not be known to the Copilot, and explanations may be incorrect."

Treat Copilot's output exactly like a quick measure: read it, run it, test it, then add it.

### Quick measures, Copilot or visual calculations?

| Situation | Best tool | Why |
|---|---|---|
| Standard YTD, running total or category total on an Import model | Quick measure | Free, no capacity needed, predictable pattern [1] |
| A calculation that no template covers, and you can describe it in words | Copilot in DAX query view | Natural language, runs as a query first [8] |
| A running sum or "versus previous" that only one visual needs | Visual calculation | Runs on the visual, has templates such as running sum and versus previous [9] |
| The same pattern for many base measures | Calculation group | One definition instead of many copies (unit 11) |

Visual calculations are stored on the visual, not in the model, and cannot be reused across visuals [9]; [unit 9](https://www.m365.fm/learn/course/power-bi-reporting-professional/calculated-columns-vs-measures/) compares them with measures.

## Troubleshooting quick measures

| Symptom | Likely cause | What to do |
|---|---|---|
| **New quick measure** is missing or greyed out | Live connection to a published semantic model, or no right to change the model [1] | Open the model itself, or write report-level measures by hand |
| Time intelligence templates are missing | Table in DirectQuery mode [1] | Write the measure by hand, or use Import or Dual for the date logic |
| Quick measure gives syntax errors or wrong values after creation | Desktop language uses a comma as decimal separator; quick measures use commas as argument separators [1] | Switch the Desktop model or application language, or write the DAX yourself |
| YTD ignores your fiscal year | Template defaults to the calendar year | Edit the formula (year-end argument) or write it by hand |
| Error text in the visual saying the measure can only be grouped by a specific date field | Measure built on an automatic date hierarchy, visual uses another date field | Mark a date table [7] and recreate the measure on it |
| "Suggestions with Copilot" tab missing | Feature retired in October 2024 [2] | Use Copilot in DAX query view [3][8] |
| Copilot button missing in DAX query view | No paid capacity workspace, Copilot disabled by admin or preview switch off [4][8] | Check workspace capacity and tenant settings with your admin |
| Every row shows 100%, or shares do not add up | Wrong column in the Category slot, or the wrong variant (filters applied vs not applied) | Put the column of the rows you divide in the slot; check the variant |

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Keeping generated names | Users see "TotalSales YoY%" and similar labels | Rename and describe every measure |
| Using raw columns as base value | Each quick measure repeats SUM over the column; logic drifts | Create a base measure first and use it everywhere |
| Creating time intelligence before marking the date table | Formulas tied to automatic date hierarchies; break when you mark the table later [7] | Mark the date table first |
| Creating 20 time variants with quick measures | Model fills with copies that all need the same fix later | Calculation groups (unit 11) |
| Trusting the result because it is generated | Wrong date column or wrong filter variant goes unnoticed | Seven-point check, totals test |
| Following the "quick measure suggestions" steps from an old video or blog | Tab does not exist anymore [2] | Use Copilot in DAX query view |
| Using quick measures to avoid learning DAX at all | You cannot fix them when the business rule changes | Read every generated formula; rewrite one per week by hand |

## Limits and licensing (as of December 2026)

- **License:** template quick measures are part of Power BI Desktop. They need no Pro license or capacity to create; publishing and sharing follow the normal Power BI licensing covered in [unit 14](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/).
- **Model access:** only where you can modify the model; SQL Server Analysis Services tabular live connections are a partial exception [1].
- **DirectQuery:** no time intelligence quick measures [1].
- **Locale:** comma argument separators only; languages with comma decimal separators cause problems [1].
- **Date tables:** imported date tables must be marked as date tables for time intelligence on custom date tables [1][7].
- **Copilot route:** paid Fabric capacity F2 or higher or Premium P1 or higher, not trial; Pro or PPU alone is not enough [4]. Model size limits apply to the metadata Copilot can read [8].
- **Documentation status:** Microsoft's quick measures page (September 2025) still calls the pane a "window", and an admin page for the removed suggestions tenant setting is still online [1][2].

## FAQ

### What are quick measures in Power BI?

Ready-made calculation templates in Power BI Desktop. You choose a calculation, drop fields into its slots, and Power BI creates a DAX measure that you can see and edit in the formula bar [1].

### Where is the quick measure button in Power BI Desktop?

Right-click a table or select More options in the Data pane and choose **New quick measure**, or use the drop-down arrow next to a field in a visual's Values well [1].

### Why can't I create time intelligence quick measures?

Most likely your table uses DirectQuery, where Microsoft does not allow them [1]. Also check that you have a proper date column or a marked date table [1][7].

### What happened to quick measure suggestions with Copilot?

Microsoft removed the preview in October 2024 and replaced it with Copilot in DAX query view, which writes DAX queries and query-scoped measures from natural language [2][3].

### Are quick measures and DAX measures the same?

Yes. A quick measure is a normal DAX measure that Power BI wrote for you. After creation there is no difference in how it behaves or performs [1].

### Do I need Copilot or Fabric capacity for quick measures?

No. Template quick measures work in Power BI Desktop without Copilot. Only the natural-language route through Copilot needs paid Fabric capacity (F2 or higher) or Premium (P1 or higher) [4].

### Why does my quick measure not work in German or French Power BI Desktop?

Quick measures use commas as argument separators. If your Desktop language uses commas as decimal separators, Microsoft says quick measures "don't work properly" [1].

### Can I edit a quick measure?

Yes. Select it, change the formula in the formula bar and press Enter. From then on it is simply your measure [1].

## Conclusion: templates for speed, your eyes for correctness

Quick measures save time on the measures that are tedious to write and easy to get wrong: year to date, year over year, running totals and category totals. They also teach DAX, because every formula is visible. They do not know your fiscal year, your date table or what your users mean by "share". Mark the date table first, build on a base measure, and run the seven-point check before you publish. For anything the templates don't cover, Copilot in DAX query view is the current natural-language route, with the same rule: run it, test it, then add it to the model.

Next steps:

1. Mark your date table, create a base measure and build YTD and YoY with quick measures, then run the check table from worked example 1.
2. Open each generated formula in DAX query view with **Define and evaluate** and rewrite one of them by hand.
3. Continue with [unit 11: calculation groups](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-calculation-groups/) before you create a third copy of the same time variant.
4. Watch model size and query speed with [unit 12: report performance](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-report-performance/).

All units, the final test and the certificate are on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/). Short definitions are on the m365.fm entries for [DAX](https://www.m365.fm/entity/dax/), [date tables](https://www.m365.fm/entity/date-table/), [DAX time intelligence](https://www.m365.fm/entity/dax-time-intelligence/), [Power BI Desktop](https://www.m365.fm/entity/power-bi-desktop/) and [Copilot in Power BI](https://www.m365.fm/entity/copilot-in-power-bi/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

1. Use quick measures for common calculations (last updated September 15, 2025; entry points, calculation list, DirectQuery, live connection, locale and date table limits). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/desktop-quick-measures (S)
2. Power BI October 2024 Feature Summary (section on quick measure suggestions with Copilot being replaced by Microsoft Fabric Copilot; tenant setting removed). Microsoft Power BI Blog. https://powerbi.microsoft.com/blog/power-bi-october-2024-feature-summary (S)
3. Quick measure suggestions with Copilot (page footer March 21, 2025; now points to DAX query view and visual calculations). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/quick-measure-suggestions (S)
4. Overview of Copilot for Power BI (last updated November 17, 2026; requirements at a glance). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-introduction (S)
5. DAX query view (last updated October 23, 2026; quick queries, DEFINE MEASURE, CodeLens). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/dax-query-view (S)
6. Create measures for data analysis in Power BI Desktop (last updated October 22, 2025; quick measures note, home table, display folders). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/desktop-measures (S)
7. Set and use date tables in Power BI Desktop (last updated October 23, 2025). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/desktop-date-tables (S)
8. Write DAX queries with Copilot (page footer December 10, 2024; requirements, steps, limitations). Microsoft Learn. https://learn.microsoft.com/en-us/dax/dax-copilot (S)
9. Using visual calculations (last updated October 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-visual-calculations-overview (S)
10. Power BI Blog: Quick Measures Update (December 5, 2024; independent confirmation of the retirement of quick measure suggestions). SumProduct. https://www.sumproduct.com/blog/article/power-bi-tips/quick-measures-update (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Power BI blog "Quick measures preview" (2017), Pragmatic Works "Using Quick Measures Suggestions to Create DAX Measures", Fabric community blog "Quick measure feature in Power BI", Fabric admin page "Quick measure suggestions settings".

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 10 "Quick measures". Video: cw0vpdqrmk4 "Stop Writing DAX: Use Quick Measure Suggestions in Power BI" (14:31). No English summary in `data/video_seo/en.json.gz` and no transcript in `transcripts/`; the video content could not be reviewed. Its title refers to quick measure suggestions, which Microsoft retired from preview in October 2024 [2][10]; flagged in the article as outdated. Recommend a quick human check of the video.
- Generated DAX: Microsoft's page shows formulas only in screenshots. The YTD formula in the article is a simplified illustration and labeled as such; the ISFILTERED error guard on auto date/time columns is described from experience with the feature ("typically"), not from a source. Recheck in a current Desktop build.
- "Pane" vs "window": [1] (September 2025) says window; [2] describes the move to a pane. Article uses "pane" and notes the doc wording.
- Copilot requirements taken from [4] (November 2026), consistent with the Fabric course article copilot-in-microsoft-fabric (F2/P1, Pro/PPU alone not sufficient). [8] still mentions a Desktop preview switch; status may be outdated.
- Our recommendation, not from a source: the "Typical use" and "Watch out" columns, the seven-point check, the tool choice table, the worked example numbers and steps.
- Boundaries: measure basics (unit 8), column vs measure (unit 9), calculation groups (unit 11), Copilot for report authors (unit 18) only linked.
- Volatile: Copilot requirements and preview switches, quick measures UI wording. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from 10 sources opened today (8 Microsoft Learn/Microsoft blog, 1 SumProduct, plus search results); video content not available as text.
- Internal links: course page (3x), units 8, 9, 11, 12, 13, 14, 18, 19 (slugs from `artikel-slugs.txt`; written in parallel); entities dax, date-table, dax-time-intelligence, power-bi-desktop, copilot-in-power-bi, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,570.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Checked against [1] (27 calculations in six groups, DirectQuery, SSAS live connection, locale and date table limits), [2] (suggestions retired October 2024, tenant setting removed, Add button in pane), [4] (F2 or P1, no trial, Pro/PPU alone not sufficient, Copilot page updated November 17, 2026) and [8] (Ctrl+I, Run, Keep query, metadata limits): all confirmed.
- Correction: [8] still lists the Desktop preview switch **DAX query view with Copilot** as a requirement; wording changed from "older wording" to "still lists" with the page date.
- Open: whether current Desktop builds still show that preview switch (docs not updated since December 2024).
- Word count (`wc -w`, H1 to end of conclusion): 4,573. No exam codes, no certification names, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Expert correction: worked example 2 put `Product[Category]` in the Total for category slot, which returns each product's own sales (every share 100%). Now uses the product column, with the slip explained as a check step.
- Expert correction: "filters not applied" was described as ignoring all report filters (company total). Both variants only remove filters on the slot column (typically ALLSELECTED vs ALL); other slicers still apply. Calculation table, explanation paragraph and troubleshooting row rewritten. Generated DAX is from experience, not from [1] (formulas only in screenshots); recheck in a current Desktop build.
- Overlap: DAX query view habit shortened to Define with references and evaluate, general test loop left to unit 8.
- Cuts: course-page promise sentence, Copilot limits list (5 to 3 bullets), tool table row on learning DAX, duplicate visual calculations paragraph, documentation status bullet.
- Open: Desktop preview switch for Copilot in DAX query view (from Round A).
- Word count (`wc -w`, H1 to end of conclusion): 4,580. No exam codes, no certification names, no em dashes, no YouTube links.
