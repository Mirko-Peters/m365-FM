---
title: "How to Transpose Data in Excel (Rows to Columns)"
summary: "Transpose data in Excel: copy it and choose Transpose under Paste Options, or use the TRANSPOSE function for a linked copy that updates with the source."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel, power-query]
keypoints:
  - "Copy the range, right-click the target cell and choose Transpose under Paste Options."
  - "Cut does not work for transposing, so use Copy."
  - "The TRANSPOSE function creates a linked result that updates with the source."
  - "Excel tables do not offer paste transpose; convert to a range or use TRANSPOSE."
faq:
  - q: "Does transposing change my original data?"
    a: "No. Both methods leave the source as it is. Paste Transpose creates an independent copy, and TRANSPOSE creates a linked result. Just do not paste over cells that hold data, because they are overwritten."
  - q: "How do I transpose data so it updates automatically?"
    a: "Use the TRANSPOSE function, for example =TRANSPOSE(A1:B4). In Microsoft 365 press Enter. Older versions need Ctrl+Shift+Enter."
  - q: "Why is Transpose greyed out or missing?"
    a: "The data may be in an Excel table, or you used Cut instead of Copy. Convert the table to a range or copy the data again."
---
Copy the data with **Ctrl+C**, right-click an empty cell and choose **Transpose** under **Paste Options**. This transposes the data: rows become columns, and columns become rows. For a copy that updates with the source, use the **TRANSPOSE** function instead.

| Method | Updates when the source changes | Best for |
|---|---|---|
| Paste Transpose | No | A one-time change |
| TRANSPOSE function | Yes | A live second view |
| PivotTable | On refresh | Changing summaries often |

## Transpose with Paste Options

1. Select the range, including row and column labels.
2. Press **Ctrl+C**. Do not use **Ctrl+X**, because cut data cannot be transposed.
3. Pick a new place with enough empty space. The paste overwrites existing data and formatting there.
4. Right-click the top-left cell of that place.
5. Under **Paste Options**, select **Transpose**.

Check the copy first. You can then delete the original data. The pasted copy stays.

Example: A1:B4 holds four rows with a month and a value:

| Month | Sales |
|---|---|
| Jan | 10 |
| Feb | 20 |
| Mar | 30 |

After transposing, the result is two rows: Month, Jan, Feb, Mar and Sales, 10, 20, 30. A range of 4 rows by 2 columns becomes 2 rows by 4 columns.

## Check formulas after transposing

Excel adjusts formulas to fit the new layout. A formula that relies on a relative reference may then point somewhere else. Check the results after pasting. Before you transpose, fix references that must stay, for example `$B$1`.

## Use the TRANSPOSE function

1. Click the top-left cell of an empty area.
2. Type `=TRANSPOSE(A1:B4)`.
3. Press **Enter** in Excel for Microsoft 365.

The result spills into 2 rows and 4 columns. When you change a value in the source, the result changes too.

In older versions of Excel, first select the whole target area, 2 rows by 4 columns here. Type the formula and press **Ctrl+Shift+Enter**. Excel adds curly brackets around the formula.

In general experience, empty source cells show as 0 in the result. To keep them blank, use `=TRANSPOSE(IF(A1:B4="","",A1:B4))`.

## Read one value from the rotated data

You can use TRANSPOSE inside another formula. With the example above, `=INDEX(TRANSPOSE(A1:B4),2,3)` returns 20. Row 2 of the rotated block is the Sales row, and its third cell holds the value for Feb.

## Which method to choose

Pick **Paste Transpose** when you receive data once and want to work with it in the new shape. You can edit every cell afterwards, and you can delete the source.

Pick **TRANSPOSE** when the source keeps changing, for example a monthly input sheet that feeds a report. Keep the source sheet, because the result depends on it. In general experience, you must set number formats on the result cells yourself, because a formula returns values and not formatting. For example, set a date format if dates show as numbers.

## Data in an Excel table

Paste Transpose is not available for an Excel table. You have two choices:

1. Convert the table to a range: select a cell in it, open **Table Design** and select **Convert to Range** in the **Tools** group. Then copy and transpose.
2. Keep the table and use TRANSPOSE outside it.

## PivotTable for frequent changes

If you often switch the view, build a [pivot table](https://www.m365.fm/community/u/mirko-p/blog/how-to-create-a-pivot-table-in-excel/). Drag fields between the **Rows** and **Columns** areas to rotate the summary without touching the source.

## Repeated imports

If new exports arrive in the same wrong layout each week, use the Transpose command in [Power Query](https://www.m365.fm/community/u/mirko-p/blog/power-query-in-excel-how-to-use/) to repeat the step. Test it on a copy first.

## If it doesn't work

- No Transpose option: you used Cut, or the data is in a table.
- **#SPILL!** appears: clear the cells that block the result area, or remove merged cells.
- The layout is wrong: undo with **Ctrl+Z** and select the exact range, without empty rows.

## Common mistakes

- Editing one cell inside a TRANSPOSE result. Change the source instead.
- Pasting onto the source range or other data you still need. Choose an empty area.

After transposing, you may want to [sort the data](https://www.m365.fm/community/u/mirko-p/blog/how-to-sort-data-in-excel/) again, because the order now runs across columns.

## Sources

- [Transpose data from rows to columns or vice versa (Microsoft Support)](https://support.microsoft.com/en-us/excel/transpose-rotate-data-from-rows-to-columns-or-vice-versa)
- [TRANSPOSE function (Microsoft Support)](https://support.microsoft.com/en-us/excel/transpose-function)
- [Convert an Excel table to a range of data (Microsoft Support)](https://support.microsoft.com/en-us/excel/convert-an-excel-table-to-a-range-of-data)
