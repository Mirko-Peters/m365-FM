---
title: "DAX vs Excel Formulas: Key Differences for Power BI Users"
summary: "DAX vs Excel formulas: DAX works on whole columns and tables inside a filter context, not on cells. Here is how to translate common Excel habits into DAX."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [dax, excel, power-bi, power-pivot, dax-calculate-function]
video: Uy3RiO9CTWY
video_title: "Stop Using DAX Like Excel: Power BI Tutorial for Beginners"
video_date: 2026-10-20
keypoints:
  - "A DAX function always references a complete column or a table. Formulas don't work with individual cells, range references or arrays."
  - "DAX is the formula language of Power BI, Analysis Services and Power Pivot in Excel, so Excel users already have it in their toolbox."
  - "Excel's VLOOKUP or XLOOKUP habit becomes a relationship plus RELATED, which follows an existing many-to-one relationship."
  - "Excel's SUMIFS habit becomes a measure with CALCULATE, which evaluates an expression in a modified filter context."
  - "Excel's helper column for row math becomes an iterator such as SUMX, which evaluates an expression for each row of a table."
  - "DIVIDE returns BLANK or an alternate result on division by zero, which replaces the IFERROR wrapper many Excel users write."
faq:
  - q: "Can I copy an Excel formula into Power BI and use it as DAX?"
    a: "Only very simple ones. Many DAX math and text functions look very similar to their Excel counterparts, but DAX never accepts a cell or range reference such as A1 or B2:B100. You have to rewrite the formula against table and column names, for example SUM(Sales[Sales Amount])."
  - q: "Do I need to learn DAX if I already know Power Pivot in Excel?"
    a: "You already know most of it. Power Pivot uses the same DAX language as Power BI and Analysis Services, so measures and calculated columns work the same way. What changes in Power BI is mostly the report layer, where slicers and visuals set the filter context."
  - q: "Why does my DAX measure show the same number in every row of a table visual?"
    a: "The usual cause is a missing or inactive relationship between the table on the rows and the table the measure aggregates. Without a relationship, the filter from the row never reaches the data, so every row gets the grand total. Check the model view before you change the formula."
  - q: "Are Excel date functions and DAX date functions the same?"
    a: "They look similar, but DAX date functions are based on a datetime data type that starts March 1, 1900. For comparisons such as prior year or year to date, use DAX time intelligence functions with a proper date table instead of shifting dates by hand like in a worksheet."
---

DAX vs Excel formulas comes down to one difference: an Excel formula calculates a cell from other cells, while a DAX formula calculates over whole columns and tables and lets the report's filters decide which rows count. Many functions look alike, but the thinking behind them does not. Excel users who write DAX like worksheet formulas get wrong totals.

[DAX](https://www.m365.fm/entity/dax/) (Data Analysis Expressions) is the formula language used in Analysis Services, [Power BI](https://www.m365.fm/entity/power-bi/) and [Power Pivot](https://www.m365.fm/entity/power-pivot/) in Excel. If you are new to it, start with my [beginner's guide to DAX](https://www.m365.fm/community/u/mirko-p/blog/what-is-dax-power-bi-beginners-guide/). This article is for the Excel user who already writes formulas and wants to know which habits to drop.

## What is the difference between DAX and Excel formulas?

DAX formulas work only with tables and columns, never with individual cells, range references or arrays. Microsoft lists several differences, among them: a DAX function always references a complete column or table, row-by-row calculations use the current row or a related value instead of relative references, and many DAX functions return tables rather than single values.

The practical consequence is that one DAX measure replaces a whole grid of Excel formulas. `Total Sales = SUM(Sales[Sales Amount])` is written once. Put it in a matrix by region and month, and the engine evaluates it once per cell, each time with a different set of filters. In Excel you would copy the formula across and down, or write a SUMIFS per cell.

Tables differ too. A worksheet can hold "ragged" data with different shapes in different areas. A table in a tabular model can't: every row has the same columns, and Excel tables and model tables are not interchangeable.

## How do Excel habits translate into DAX?

Most Excel habits have a direct DAX counterpart, but it usually lives in the model or in a measure, not in a cell.

| Excel habit | DAX equivalent | Why it differs |
|---|---|---|
| `=A2*B2` in a cell | Calculated column or `SUMX` in a measure | No cell addresses; you reference `Table[Column]` |
| `SUM(B2:B500)` | `SUM(Sales[Sales Amount])` | Takes a whole column, filters come from the report |
| `SUMIFS` with criteria | `CALCULATE` with filter arguments | Filters change the filter context instead of scanning ranges |
| `VLOOKUP` / `XLOOKUP` | Relationship plus `RELATED` | The lookup is defined once in the model |
| Helper column for row math | `SUMX` iterator | Row math happens inside the measure |
| `IFERROR(A2/B2, 0)` | `DIVIDE` | Returns BLANK or an alternate result on division by zero |
| Repeated sub-formulas | `VAR` ... `RETURN` | Store an intermediate result once and reuse it |
| Shifting date cells by hand | Time intelligence functions | Classic time intelligence needs a marked date table |

My rule of thumb: if your first instinct is "I'll add a column for that", stop and ask whether the number must react to slicers. If yes, it belongs in a measure.

## Why does the same DAX measure show different numbers?

A measure has no cell. It is evaluated in a filter context, which Microsoft defines as the set of values allowed in each column. Filters come from slicers, visual rows and columns, report and page filters, and from filter expressions in the formula itself.

This is the part that confuses Excel users most. The same measure shows one value in a card and a smaller one in a matrix row. Nothing is broken. Here the card has no filters, while the matrix row filters to one region. In Excel, a different number means a different formula. In DAX, it means a different context.

Row context is the second kind. It is "the current row" and exists in calculated columns and inside iterators such as `SUMX`. A calculated column is computed for every row when you enter the formula and is stored in the model. It is only recalculated when the table or a related table is refreshed, or when the model is unloaded and reloaded, for example when you close and reopen a Power BI Desktop file.

## How do I replace SUMIFS with CALCULATE?

`CALCULATE` evaluates an expression in a modified filter context. Where SUMIFS lists criteria ranges, CALCULATE lists filters that are added to the current context or overwrite existing filters on the same column.

This measure follows the Microsoft Learn example and sums only blue products:

```dax
Blue Revenue =
CALCULATE ( SUM ( Sales[Sales Amount] ), 'Product'[Color] = "Blue" )
```

To compare a value to the total, remove a filter instead of adding one. `REMOVEFILTERS` is a filter modifier, and `DIVIDE` handles a zero denominator:

```dax
Revenue % Total Channel =
DIVIDE (
    SUM ( Sales[Sales Amount] ),
    CALCULATE (
        SUM ( Sales[Sales Amount] ),
        REMOVEFILTERS ( 'Sales Order'[Channel] )
    )
)
```

A Boolean filter inside CALCULATE can reference columns from a single table only and can't reference measures. That rule trips up many Excel users who are used to mixing any criteria in SUMIFS.

## When should I use SUMX instead of a helper column?

Use `SUMX` when the math needs several columns of the same row and the result must react to filters. `SUMX` returns the sum of an expression evaluated for each row in a table, so quantity times price is calculated per row and then added up:

```dax
Revenue =
SUMX ( Sales, Sales[Quantity] * Sales[Unit Price] )
```

Multiplying `SUM(Sales[Quantity])` by `SUM(Sales[Unit Price])` gives a different, wrong number, because it multiplies two totals. That is the classic mistake when Excel logic is moved into a measure.

My recommendation: if a simple `SUM` over an existing column gives the right answer, use `SUM`. Iterators walk the rows, so reach for them when you need row-level math, not by default.

## How do lookups work without VLOOKUP?

In DAX, lookups come from relationships. `RELATED` returns a value from another table and follows an existing many-to-one relationship. If no relationship exists, you must create one first. RELATED needs a row context, so it works in a calculated column or nested inside an iterator such as `SUMX`.

For Excel lookups themselves, see [INDEX MATCH examples](https://www.m365.fm/community/u/mirko-p/blog/index-match-excel-examples/). In a model, the better habit is to build a clean star schema once and let relationships carry filters.

## How do prior-year comparisons differ in DAX?

In Excel you shift a reference to last year's cells. In DAX you shift the context. `SAMEPERIODLASTYEAR` returns a table of dates shifted one year back from the dates in the current context, and you typically pass it as a filter to CALCULATE:

```dax
Prior Year Sales =
CALCULATE ( [Total Sales], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )
```

With classic time intelligence functions like this one, you have to mark your date table. Power BI Desktop validates that its date column has unique values, no nulls and contiguous dates (and, for a Date/Time column, the same timestamp in every value). You mark it by right-clicking the table in the Fields pane and choosing **Mark as date table > Mark as date table**, or with **Mark as date table** on the **Table tools** ribbon. If you use the newer calendar-based time intelligence, marking is usually not needed.

## When should I use Excel formulas and when DAX?

Use Excel formulas when you calculate cells in a worksheet and the result does not have to react to report filters. Use DAX when the data sits in a model (Power BI, Analysis Services or Power Pivot in Excel) and the numbers must follow slicers, visual rows and page filters.

The short version of DAX vs Excel formulas:

- Excel formulas reference cells and ranges; DAX references tables and columns.
- In Excel you copy a formula across a grid; in DAX one measure is evaluated once for each cell of a visual.
- In Excel a lookup is a formula; in DAX it is a relationship in the model.
- In Excel a different number means a different formula; in DAX it means a different filter context.

## Sources

- [DAX overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dax/dax-overview)
- [CALCULATE function (DAX)](https://learn.microsoft.com/en-us/dax/calculate-function-dax)
- [SUMX function (DAX)](https://learn.microsoft.com/en-us/dax/sumx-function-dax)
- [RELATED function (DAX)](https://learn.microsoft.com/en-us/dax/related-function-dax)
- [DIVIDE function (DAX)](https://learn.microsoft.com/en-us/dax/divide-function-dax)
- [SAMEPERIODLASTYEAR function (DAX)](https://learn.microsoft.com/en-us/dax/sameperiodlastyear-function-dax)
- [Set and use date tables in Power BI Desktop](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-date-tables)
