---
title: "Power BI Year-over-Year Growth in DAX: Step-by-Step Measures"
summary: "Power BI year-over-year growth in DAX: mark a date table, build a prior-year measure with CALCULATE and SAMEPERIODLASTYEAR, then divide safely with DIVIDE."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [power-bi, dax, dax-time-intelligence, dax-calculate-function, power-bi-desktop]
video: yk2dQrmCB0Q
video_title: "Data Analysis Expressions DAX   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Year-over-year growth in Power BI takes three measures: a base total, a prior-year total and a growth percentage."
  - "Classic DAX time intelligence needs a marked date table whose date column has unique values, no blanks and no missing dates."
  - "CALCULATE with SAMEPERIODLASTYEAR returns the same measure for the dates shifted one year back from the current context."
  - "SAMEPERIODLASTYEAR returns the same dates as DATEADD(dates, -1, year). DATEADD also shifts by quarter, month or day."
  - "DIVIDE returns BLANK when the denominator is zero or BLANK, so growth for a period without prior-year sales stays empty instead of failing."
  - "Calendar-based time intelligence is a preview in Power BI Desktop that supports custom calendars, sparse dates and week-based calculations."
faq:
  - q: "Can I create year-over-year growth without writing DAX?"
    a: "Yes. Power BI Desktop has a Year-over-year change quick measure. Right-click any item in the Fields pane, choose New quick measure and pick the calculation. Power BI writes the DAX for you, which you can read and edit in the formula bar. Time intelligence quick measures aren't available in DirectQuery mode."
  - q: "Why does my prior-year measure return blank for every month?"
    a: "The most common causes are a date table that isn't marked, a missing relationship between the date table and the fact table, or a visual that uses the date column from the fact table instead of the date table. Put the date table's columns on the axis and check the relationship in Model view."
  - q: "How do I compare this year to date with last year to date?"
    a: "Wrap a year-to-date measure in CALCULATE with SAMEPERIODLASTYEAR. For example, Sales PYTD = CALCULATE([Sales YTD], SAMEPERIODLASTYEAR('Date'[Date])). Then divide the difference by Sales PYTD with DIVIDE, the same way you build the full-year growth measure."
  - q: "Do these functions work in DirectQuery?"
    a: "In measures, yes. Microsoft Learn states that SAMEPERIODLASTYEAR, DATEADD and TOTALYTD aren't supported in DirectQuery mode when used in calculated columns or row-level security rules. Keep time intelligence in measures."
  - q: "Should I switch to calendar-based time intelligence?"
    a: "Microsoft recommends it for flexibility and performance, but it is still a preview and can't be used with live connected or composite models. If your fiscal year follows a standard Gregorian or shifted Gregorian calendar, classic functions with a marked date table are enough for year-over-year growth today."
---

Power BI year-over-year growth in DAX needs three measures: a base total, the same total for the prior year, and a growth percentage. Build the prior-year measure with `CALCULATE` and `SAMEPERIODLASTYEAR` on a marked date table, then compute growth with `DIVIDE`. The result works in every visual, by product, region or month.

Year-over-year (YoY) growth is the change between a period and the same period one year earlier, divided by the earlier value: (current − prior year) / prior year. Sales of 120 this March against 100 last March is 20% YoY growth.

The formulas themselves are short. What breaks year-over-year numbers in practice is the model under them: a missing or unmarked date table, a date column taken from the fact table, or a total row that compares something different from what you expect. This guide covers the measures and the checks that keep them correct.

## What do you need before calculating year-over-year growth in Power BI?

You need a dedicated date table, marked as a date table and related to your fact table. Classic [DAX time intelligence](https://www.m365.fm/entity/dax-time-intelligence/) functions such as `SAMEPERIODLASTYEAR` rely on it.

Microsoft Learn lists the rules for the date column. It must be of data type Date or Date/Time, contain unique values, contain no blanks and have no missing dates between the first and last date. The Learn training module adds that it should span full years. Classic time intelligence throws an error if dates are missing.

To mark the table in Power BI Desktop, right-click it in the **Fields** pane and choose **Mark as date table > Mark as date table**, or use **Mark as date table** on the **Table tools** ribbon. Then pick the date column. Marking it removes the automatic date tables that auto date/time created, so visuals built on those hidden tables stop working properly.

My rule of thumb: never run time intelligence on the date column of your sales table. Fact tables almost always have gaps (weekends, holidays, days without orders), and that is exactly what classic functions don't tolerate.

## How do you calculate year-over-year growth in DAX?

Start with a base measure, add a prior-year version with CALCULATE, then divide the difference by the prior year. Copy these measures and replace the table and column names with your own.

```
Total Sales = SUM ( Sales[SalesAmount] )

Sales PY =
CALCULATE ( [Total Sales], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )

Sales YoY % =
VAR SalesPY = [Sales PY]
RETURN
    DIVIDE ( [Total Sales] - SalesPY, SalesPY )

Sales YoY Change =
[Total Sales] - [Sales PY]
```

[CALCULATE](https://www.m365.fm/entity/dax-calculate-function/) evaluates `Total Sales` in a modified filter context. `SAMEPERIODLASTYEAR` supplies that context: it returns the dates of the current context shifted one year back. If a cell shows March 2026, the prior-year measure sums March 2025.

The variable is not decoration. Microsoft's training module uses the same pattern and points out that storing the prior-year value once makes the formula easier to read and test, because you can return the variable on its own while debugging.

`Sales YoY Change` is optional. It shows the absolute difference, which is often easier to read next to the percentage in a table. Format `Sales YoY %` as a percentage in **Measure tools**. If measures versus calculated columns are still unclear, read [calculated column vs measure in Power BI](https://www.m365.fm/community/u/mirko-p/blog/calculated-column-vs-measure-power-bi/) first: growth must always be a measure.

## Why use DIVIDE instead of the / operator?

`DIVIDE` returns BLANK when the denominator is zero or BLANK. The first year in your data has no prior-year sales, and new products have none either, so a plain `/` isn't guaranteed to succeed there.

Microsoft recommends `DIVIDE` whenever the denominator is an expression that could return zero or BLANK, and the `/` operator only for constant denominators. A BLANK result is the better design for measures, because visuals hide rows where every value is BLANK by default. You can pass a third argument, such as `0`, if your report must show a value, but it has to be a constant.

## Which time intelligence function should you use for growth?

Use `SAMEPERIODLASTYEAR` for a straight year-over-year comparison, `DATEADD` when you need another shift, and `TOTALYTD` for running totals.

| Goal | Function | Example inside CALCULATE |
|---|---|---|
| Same period last year | SAMEPERIODLASTYEAR | `SAMEPERIODLASTYEAR ( 'Date'[Date] )` |
| Shift by year, quarter, month or day | DATEADD | `DATEADD ( 'Date'[Date], -1, MONTH )` |
| Year-to-date running total | TOTALYTD (standalone) | `TOTALYTD ( [Total Sales], 'Date'[Date] )` |
| Prior year to date | SAMEPERIODLASTYEAR around a YTD measure | `CALCULATE ( [Sales YTD], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )` |
| Custom or week-based calendars | Calendar-based time intelligence (preview) | `TOTALYTD ( [Total Sales], 'Fiscal Calendar' )` |

`SAMEPERIODLASTYEAR` returns the same dates as `DATEADD(dates, -1, year)`. `DATEADD` accepts year, quarter, month and day; week works only with a calendar reference. With the date column syntax, `DATEADD` returns an error if the dates in the current context aren't contiguous.

For fiscal years, `TOTALYTD` takes an optional year-end date such as `"6/30"`. The default is December 31.

## How do you check that year-over-year numbers are right?

Test each measure in a matrix with months on rows, a card and at least one slicer combination, and compare a few cells with numbers you know.

Three checks catch most errors:

1. **Axis from the date table.** Put `'Date'[Year]` and `'Date'[Month]` on the axis, never the order date from the fact table.
2. **Relationship in place.** In Model view, the date table should filter the fact table through a relationship on the date key.
3. **Totals read on purpose.** The total row of a matrix is evaluated in its own filter context. For a year that is still running, the total compares the full prior year with a partial current year, which can make growth look worse than it is.

My recommendation: for a year still in progress, show year-to-date growth next to monthly growth, so nobody reads the partial-year total as a decline.

## When does calendar-based time intelligence make sense?

When your organization uses a 4-4-5 retail calendar, 13 periods or week-based reporting. Classic functions assume a Gregorian or shifted Gregorian calendar and don't offer week-based calculations.

Calendar-based time intelligence is a preview in Power BI Desktop. Turn it on under **File > Options and settings > Options > Preview features > Enhanced DAX Time Intelligence** and restart. You then define a calendar on your date table and pass the calendar name instead of a date column. Microsoft recommends this approach for performance and flexibility, but it can't be used with live connected or composite models, and calendars can't be authored in the Power BI service yet.

For a wider introduction to measures and context, see [what is DAX in Power BI](https://www.m365.fm/community/u/mirko-p/blog/what-is-dax-power-bi-beginners-guide/) and [DAX vs Excel formulas](https://www.m365.fm/community/u/mirko-p/blog/dax-vs-excel-formulas-key-differences/).

## Sources

- [SAMEPERIODLASTYEAR function (DAX)](https://learn.microsoft.com/en-us/dax/sameperiodlastyear-function-dax)
- [DATEADD function (DAX)](https://learn.microsoft.com/en-us/dax/dateadd-function-dax)
- [TOTALYTD function (DAX)](https://learn.microsoft.com/en-us/dax/totalytd-function-dax)
- [DIVIDE function vs. divide operator (/) in DAX](https://learn.microsoft.com/en-us/dax/best-practices/dax-divide-function-operator)
- [Set and use date tables in Power BI Desktop](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-date-tables)
- [Implement time-based calculations in Power BI](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-time-intelligence)
- [Use DAX time intelligence functions (training module)](https://learn.microsoft.com/en-us/training/modules/dax-power-bi-time-intelligence/2-functions)
- [Use quick measures for common calculations](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-quick-measures)
