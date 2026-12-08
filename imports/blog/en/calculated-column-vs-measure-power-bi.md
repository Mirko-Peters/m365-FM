---
title: "Calculated Column vs Measure in Power BI: When to Use Which"
summary: "Calculated column vs measure in Power BI: use a measure when a number must react to filters, a column when a value must sit on a row for slicing or keys."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [dax, power-bi, power-bi-desktop, power-query, semantic-model, vertipaq]
video: p_r7UIblExw
video_title: "Power BI: Calculated Columns vs. Measures Explained"
video_date: 2026-11-27
keypoints:
  - "A calculated column computes a value for every row of a table and, in Import mode, stores the result in the model at refresh."
  - "A measure computes its result from the filter context of each report cell, so the number changes as users filter and slice."
  - "Ratios such as margin % belong in a measure that divides a sum by a sum. Averaging row-level percentages gives wrong totals."
  - "Microsoft says DAX calculated columns typically compress less efficiently than Power Query columns and are built after all Power Query tables load."
  - "In DirectQuery, data isn't stored in the model and calculated columns are limited to row-level expressions that fold to the source, so their cost moves from refresh to report queries."
  - "Rule of thumb: if the number must change when someone clicks a filter, write a measure. If it must sit on a row to slice or join, use a column."
faq:
  - q: "Can a measure reference a calculated column?"
    a: "Yes. A measure can aggregate a calculated column like any other column, for example SUM over a stored Line Total column. Whether that column should exist is the real question: if it only feeds one sum, an iterator such as SUMX can do the row-by-row math inside the measure without storing anything."
  - q: "Why doesn't my calculated column change when I use a slicer?"
    a: "Because its values were computed when the data was refreshed and stored in the model. Microsoft's DAX overview says calculated column values are only recalculated when the table or a related table is processed or the model is reloaded. If the value should respond to slicers, it has to be a measure."
  - q: "Should I create new columns in Power Query or with DAX?"
    a: "Prefer Power Query for plain row-by-row columns. Microsoft's data reduction guidance says DAX calculated columns typically compress less efficiently and extend refresh time. A DAX calculated column is the better choice when the formula evaluates measures or needs modeling functionality only available in DAX."
  - q: "Do measures use memory in the model?"
    a: "A measure stores its formula, not a result per row. Its value is evaluated when a visual queries it, for the filters that apply to that cell. That's why measures don't grow your model the way calculated columns do, but a slow measure costs time every time a report renders."
  - q: "Are calculated columns bad practice?"
    a: "No. They are the right tool for labels, bands, sort helpers and keys that must exist on each row. The problem is using them for summaries or stacking several helper columns to reach one number. On small models the memory difference is barely noticeable, so use them where they fit and know the cost."
---

The calculated column vs measure choice in Power BI comes down to one question: must the number change when someone clicks a filter? If yes, write a measure. A measure is computed on demand for the filters on each report cell. If the value must sit on a row so you can slice, group, sort or join by it, use a calculated column. A calculated column is computed for every row and, in Import mode, stored in the model.

Both use [DAX](https://www.m365.fm/entity/dax/), and both can return the same number in a simple table. They behave very differently once a report is filtered or the model grows. This guide covers the decision, the wrong-total trap, the memory and refresh cost, and when Power Query beats both.

## What is the difference between a calculated column and a measure?

A calculated column is a column you add to an existing table with a DAX formula that is evaluated for every row. A measure is a formula whose result depends on context and is only computed when a visual asks for it.

Microsoft's DAX overview puts it plainly: calculated column values "are calculated for each row" and "then stored in the in-memory data model." Measures are "dynamic calculation formulas where the results change depending on context," and each cell of a report gets its own subset of data over which the measure is calculated.

| | Calculated column | Measure |
|---|---|---|
| Evaluated | Per row, at refresh (Import mode) | Per report cell, when a visual queries it |
| Context | Row context: the current row | Filter context: slicers, filters, visual fields |
| Stored in the model | Yes, one value per row (Import) | Only the formula |
| Reacts to slicers | No | Yes |
| Typical use | Labels, bands, sort helpers, keys | Totals, ratios, growth, running totals |
| Cost shows up | Model size and refresh time | Query time when the report renders |
| Created via | Right-click a table > New column | Modeling > New measure |

## When should you use a calculated column?

Use a calculated column when a value belongs to one row and you want to treat it like data: put it in a slicer, on an axis, in a legend, or use it as a relationship key.

Microsoft's own example is a shipping manager who combines City and State into one field:

```dax
CityState = [City] & "," & [State]
```

Each row keeps its own city-state pair, and the new field appears in the Data pane like any other column. Other good fits are age bands for customers, price bands for products, a quarter label such as `[Calendar Year] & " Q" & [Calendar Quarter]`, or a value pulled from a related table with `RELATED`.

My rule of thumb: a calculated column answers "what is this row?", never "how much is this selection?".

## When should you use a measure instead?

Use a measure whenever the result is a summary that has to follow the viewer's selection: total sales, margin % for the selected quarter, growth versus last year, a running total up to a date.

Microsoft's example is a sales manager projecting next year from last year's sales plus 6 percent, created with **Modeling > New measure**:

```dax
Projected Sales = SUM('Reseller Sales'[Last Years Sales]) * 1.06
```

The same measure answers for every region, product or month the manager slices by. A measure has a home table, which only decides where it shows up in the Data pane. You can move it to another table without changing the result.

## Why does averaging a calculated percentage give the wrong total?

Because a percentage per row doesn't add up to a percentage for the group. The correct total is the total margin divided by total sales, which only a measure can compute for the whole slice.

A margin % column looks right row by row. Show it at company level and Power BI sums or averages the row percentages, giving every small order the same weight as a large one. The number looks reasonable, so nobody questions it. The fix is to divide the sum by the sum:

```dax
Margin % = DIVIDE(SUM(Sales[Margin]), SUM(Sales[SalesAmount]))
```

`DIVIDE` returns BLANK instead of an error when the denominator is zero. For a wider introduction to context, see [What is DAX in Power BI](https://www.m365.fm/community/u/mirko-p/blog/what-is-dax-power-bi-beginners-guide/).

## How do calculated columns affect model size and refresh time?

In Import mode, every calculated column adds stored values to the model and extra work to every refresh. Microsoft's guidance says calculated columns "typically achieve less efficient compression" than columns built in Power Query and that they are built "once all Power Query tables are loaded, which can result in extended data refresh times."

Scale matters here. Microsoft notes that the [VertiPaq](https://www.m365.fm/entity/vertipaq/) engine can reach about 10x compression, so 10 GB of source data can shrink to about 1 GB in memory. Each poorly compressed column eats into that.

The storage mode changes where the bill lands:

| Storage mode | Calculated column behavior | Cost appears in |
|---|---|---|
| Import | Computed at refresh and stored in the model | Refresh time and memory |
| DirectQuery | Data isn't stored in the model; limited to row-level expressions that fold to the source | Report query performance |

Dual tables have the same functional constraints as DirectQuery tables, including restricted DAX functions in calculated columns. In DirectQuery, Microsoft also advises against joining on calculated columns and suggests materializing such columns in the source instead.

Neither tool is free. A stored column bills you at refresh, a measure bills you at click.

## Should you build the column in Power Query or DAX?

For plain row-by-row logic, build it in [Power Query](https://www.m365.fm/entity/power-query/). Microsoft recommends preferring custom columns in Power Query, or pushing the calculation into the source database when there is one.

Keep DAX calculated columns for jobs that need DAX: formulas that evaluate measures, or modeling functions only DAX offers, such as `RELATED` across model relationships. If you're new to the editor, [Power Query in Excel](https://www.m365.fm/community/u/mirko-p/blog/power-query-in-excel-how-to-use/) covers the same interface Power BI uses.

## What are common calculated column and measure mistakes?

Four patterns cause most slow models and wrong numbers:

1. **Percentages as columns, then averaged.** Divide the total by the total in a measure.
2. **Ladders of helper columns.** Column B uses column A, column C uses B, and all three stay in memory. One measure with variables does the same without storing anything.
3. **Line totals stored only to be summed.** An iterator calculates row by row inside the measure:

```dax
Revenue = SUMX(Sales, Sales[Quantity] * Sales[Price])
```

4. **Expecting a column to react to a slicer.** Its values were fixed at refresh. That's how the tool works, not a bug.

My recommendation: default to a measure, and add a calculated column only when you can name the slicer, axis, sort or relationship that needs it. On a small model, a column that makes the report work today is fine. Just know what it costs before the model grows.

## Sources

- https://learn.microsoft.com/en-us/dax/dax-overview
- https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculated-columns
- https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures
- https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction
- https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about
- https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode
- https://learn.microsoft.com/en-us/dax/sumx-function-dax
- https://learn.microsoft.com/en-us/dax/divide-function-dax
