---
title: "What Is DAX in Power BI? Beginner's Guide to Measures and Context"
summary: "DAX is the formula language of Power BI. Beginner's guide to measures vs calculated columns, row and filter context, CALCULATE and mistakes behind wrong totals."
status: approved
publish: true
author: mirko-p
date: 2026-12-04
render: v2
topics: [dax, power-bi, dax-calculate-function, power-bi-desktop, power-bi-relationships, dax-time-intelligence]
video: 0wHbztfRVxc
video_title: "Why DAX is Easier Than You Think: Power BI Guide"
video_date: 2026-12-02
keypoints:
  - "DAX (Data Analysis Expressions) is the formula language of Power BI, Analysis Services and Power Pivot in Excel."
  - "Ratios belong in measures. Summing or averaging row-level percentages gives wrong totals."
  - "A DAX function references a whole column or table, never a cell or a cell range like in Excel."
  - "Measures react to report filters. Calculated columns compute a value for every row and suit slicers, axes and groups."
  - "Row context is the current row. Filter context is the set of filters that applies to each cell of a visual."
  - "CALCULATE evaluates an expression in a modified filter context and is the function to learn first."
faq:
  - q: "What is DAX in Power BI in simple terms?"
    a: "DAX stands for Data Analysis Expressions. It's the formula language you use in Power BI Desktop to create new information from data that is already in your model, such as totals, ratios, prior-year comparisons and labels. The same language is used in Power Pivot in Excel and in Analysis Services."
  - q: "Why does my DAX total look wrong?"
    a: "Usually because of context or a ratio stored as a calculated column. Summing or averaging row-level percentages gives wrong totals, while a measure divides the totals for whatever the cell covers. Ask which rows the formula sees in that cell."
  - q: "How do I find slow DAX measures?"
    a: "Open Optimize > Performance Analyzer in Power BI Desktop. It splits each visual's time into DAX query, visual display, other and, for DirectQuery tables, Direct query, and you can copy each query. Measure first, then rewrite."
  - q: "Can I use a measure inside a CALCULATE filter?"
    a: "Not in a Boolean filter such as 'Product'[Color] = \"Blue\". Such Boolean filters can reference columns from one table only and can't reference measures."
  - q: "Do I need a date table for DAX time intelligence?"
    a: "Yes. Microsoft Learn states that your model needs at least one date table to work with DAX time intelligence functions. The date column must hold unique dates with no blanks and no gaps, and it must span full years. The newer calendar-based time intelligence (currently in preview) relaxes the no-gaps rule, but beginners should start with a classic date table."
---

DAX (Data Analysis Expressions) is the formula language of Power BI. You use it to create new information from data already in your model, such as totals, ratios, prior-year comparisons and labels, written as measures, calculated columns or calculated tables. This guide covers the concepts that matter first, five functions to learn, and the mistakes behind totals nobody trusts.

## What is DAX in Power BI, and how is it different from Excel?

DAX references whole columns and tables instead of cells, and it relies on relationships instead of lookups. [DAX](https://www.m365.fm/entity/dax/) is used in Analysis Services, [Power BI](https://www.m365.fm/entity/power-bi/) and Power Pivot in Excel, so you learn it once and reuse it in all three. Its functions fall into 14 categories, from aggregation and filter functions to time intelligence and text.

The biggest change for Excel users is the reference model. A DAX function always references a complete column or a table, never a cell or a range. There is no A1. You write `Total Sales = SUM(Sales[SalesAmount])` once, and the same formula returns the right number for every region, month and product in a report.

The second change is relationships. Where Excel needs a lookup, a model already relates sales and products. In a calculated column, `RELATED` fetches the related value.

## Where do you write DAX formulas?

In four places: measures, calculated columns, calculated tables and row-level security rules.

| Object | What it does | Typical use |
|---|---|---|
| Measure | Calculates a result that changes with the report's context | Totals, ratios, year-over-year growth |
| Calculated column | Calculates a value for every row of a table | Labels, bands, categories for slicers and axes |
| Calculated table | Builds a table from a formula over other tables | Date table, role-playing copies |
| Row-level security rule | Returns TRUE or FALSE per row for a role | Users see only their region's rows |

## Measures vs calculated columns

Measures go in a visual's **Values** area. Calculated columns become new fields on rows, axes, legends and groups.

A calculated column is computed for every row, so a million rows means a million results, computed at refresh in Import mode. A measure is calculated only for the cells the report shows.

The classic trap is a ratio. As a calculated column, profit margin is correct per row. Show it for a region and Power BI sums or averages those percentages, which is the wrong math. A measure divides the totals for whatever the cell covers:

```dax
Margin % = DIVIDE(SUM(Sales[Profit]), SUM(Sales[SalesAmount]))
```

My rule of thumb: if you need to slice by it, make it a column. If you need to show it as a number, make it a measure. If both would work, take the measure.

## What are row context and filter context in DAX?

Context decides which rows a formula sees. Change the context and the same formula returns a different answer.

- **Row context** is the current row. It exists in a calculated column and inside iterators such as `SUMX`, which evaluate an expression for each row of a table. If nothing loops over rows, there is no row context.
- **Filter context** is the set of filters that applies when a value is calculated. Slicers, fields on rows and columns, page filters and cross-filtering from other visuals all add to it.

Both can apply at once. In `SUMX(Sales, Sales[Quantity] * Sales[Price])` on a visual filtered to 2025, row context multiplies each row while filter context limits the rows to 2025.

In a table visual with brands down the side, the Total Sales formula never changes. Each cell just carries its own brand filter.

## What does CALCULATE do in DAX?

[CALCULATE](https://www.m365.fm/entity/dax-calculate-function/) evaluates an expression in a modified filter context. For each filter argument, it adds a filter if the column isn't filtered yet, or overwrites the existing filter on that column.

```dax
Blue Revenue = CALCULATE(SUM(Sales[SalesAmount]), 'Product'[Color] = "Blue")

Channel Share = DIVIDE(
    SUM(Sales[SalesAmount]),
    CALCULATE(SUM(Sales[SalesAmount]), REMOVEFILTERS('Sales Order'[Channel]))
)
```

One limit and one behavior. The limit: a Boolean filter like `'Product'[Color] = "Blue"` can reference columns from one table only and can't reference measures. The behavior: in a calculated column or inside an iterator, CALCULATE turns row context into filter context. This is context transition. A Customer column `Customer Sales = CALCULATE(SUM(Sales[SalesAmount]))` returns each customer's own sales, not the grand total.

## Which DAX functions should beginners learn first?

SUM, SUMX, DIVIDE, CALCULATE and SAMEPERIODLASTYEAR.

| Function | What it does | Watch out for |
|---|---|---|
| SUM | Adds up one column in the current filter context | Takes a column, not an expression |
| SUMX | Evaluates an expression per row, then sums | Iterates every row of the table you pass |
| DIVIDE | Divides safely | Returns BLANK, or your alternate result, on a zero or BLANK denominator |
| CALCULATE | Changes the filter context | Boolean filters can't reference measures |
| SAMEPERIODLASTYEAR | Shifts the current dates one year back | Classic time intelligence: needs a date table |

Stack small measures instead of writing one giant formula:

```dax
Sales LY = CALCULATE([Total Sales], SAMEPERIODLASTYEAR('Date'[Date]))
Sales YoY % = DIVIDE([Total Sales] - [Sales LY], [Sales LY])
```

Classic time intelligence needs a date table marked as such, with unique dates, no blanks, no gaps, and full years. Calendar-based time intelligence (currently in preview) is the newer option and doesn't require complete dates. For a beginner that means: build a classic date table now, and switch once the feature is generally available.

## Common DAX mistakes beginners make

- **Mixing up row and filter context.** Totals that don't add up are usually a context question. Ask which rows the formula sees in that cell.
- **Calculated columns for everything.** They feel familiar but are computed for every row. Move numeric logic to measures.
- **Bidirectional relationships by default.** They can hurt query performance and confuse users. If one measure needs it, use `CROSSFILTER(Customer[CustomerCode], Sales[CustomerCode], BOTH)` inside that measure's CALCULATE.
- **Using `/` on denominators that can be zero.** Use `DIVIDE` there and `/` for constants.
- **Rewriting before measuring.** Open **Optimize > Performance Analyzer** in Power BI Desktop. It splits each visual's time into DAX query, visual display, other and, for DirectQuery tables, Direct query. You can copy each query.

Microsoft Learn calls including the table name in measure formulas good practice. My recommendation: always prefix columns, never measures, so you can tell them apart at a glance. For teams: keep shared measures in one central semantic model owned by one person or group, so "Total Sales" means the same in every report.

## Try it in 30 minutes

Load a sales table and a date table in Power BI Desktop. Create Total Sales, Sales LY and Sales YoY % from above, show them by year and month, and add a region slicer. Predict each number before you click.

## Where to go next

[Visual calculations](https://www.m365.fm/community/u/mirko-p/blog/dax-visual-calculations-replace-complex-matrix-measures/) handle running totals directly on a visual. [Copilot in Power BI](https://www.m365.fm/community/u/mirko-p/blog/copilot-in-power-bi-dax-queries-and-report-building/) can draft DAX you still need to check. Then read [What is a semantic model in Fabric?](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-semantic-model-in-fabric-and-the-basics/).

## Sources

- [DAX overview](https://learn.microsoft.com/dax/dax-overview)
- [Learn DAX basics in Power BI Desktop](https://learn.microsoft.com/power-bi/transform-model/desktop-quickstart-learn-dax-basics)
- [Create measures in Power BI Desktop](https://learn.microsoft.com/power-bi/transform-model/desktop-measures)
- [Create calculated columns in Power BI Desktop](https://learn.microsoft.com/power-bi/transform-model/desktop-calculated-columns)
- [Tutorial: Create calculated columns](https://learn.microsoft.com/power-bi/transform-model/desktop-tutorial-create-calculated-columns)
- [Calculated columns in tabular models](https://learn.microsoft.com/analysis-services/tabular-models/ssas-calculated-columns)
- [CALCULATE function](https://learn.microsoft.com/dax/calculate-function-dax)
- [SUMX function](https://learn.microsoft.com/dax/sumx-function-dax)
- [DIVIDE function vs divide operator](https://learn.microsoft.com/dax/best-practices/dax-divide-function-operator)
- [SAMEPERIODLASTYEAR function](https://learn.microsoft.com/dax/sameperiodlastyear-function-dax)
- [Date table guidance](https://learn.microsoft.com/power-bi/guidance/model-date-tables)
- [Time intelligence in Power BI Desktop](https://learn.microsoft.com/power-bi/transform-model/desktop-time-intelligence)
- [Bi-directional relationship guidance](https://learn.microsoft.com/power-bi/guidance/relationships-bidirectional-filtering)
- [Performance Analyzer](https://learn.microsoft.com/power-bi/create-reports/desktop-performance-analyzer)
