---
title: "How to Combine Two Columns in Excel (Without Losing Data)"
summary: "Combine two columns in Excel with =A2&\" \"&B2, CONCAT, TEXTJOIN or Flash Fill. Keep both values, add separators and paste the results as values."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "Type =A2&\" \"&B2 in an empty column and copy it down to join two columns with a space."
  - "Don't use Merge Cells to join data. Use a formula or Flash Fill in a new column."
  - "TEXTJOIN can skip empty cells, so you don't get double separators."
  - "Before you delete the source columns, copy the results and paste them as values."
faq:
  - q: "How do I combine first and last name in Excel?"
    a: "With the first name in A2 and the last name in B2, enter =A2&\" \"&B2 in C2 and copy it down. For Last, First use =B2&\", \"&A2."
  - q: "What is the difference between CONCAT and TEXTJOIN?"
    a: "CONCAT joins the items you list, and you add separators yourself. TEXTJOIN applies one separator between all items and can ignore empty cells."
  - q: "Why does my combined date show as a number?"
    a: "Joining a date with text uses the underlying number. Wrap the date in TEXT, for example TEXT(B2,\"yyyy-mm-dd\")."
---
Combine two columns in Excel with a formula: click an empty cell in a new column, type **=A2&" "&B2** and press **Enter**. Then copy the formula down. The **&** joins the values, and **" "** puts a space between them. Your two original columns stay as they are.

## Why not Merge Cells

**Merge & Center** changes the layout. It is not a way to join data: when both cells contain values, only the upper-left one is kept and the other is deleted. Use it for headings only, and see [how to merge cells](https://www.m365.fm/community/u/mirko-p/blog/how-to-merge-cells-in-excel/) for that. To join content, use one of the methods below.

## Example names

| | A | B |
|---|---|---|
| 1 | First name | Last name |
| 2 | Nancy | Davolio |
| 3 | Andrew | Fuller |

## Method 1: the & operator

1. In C2, type `=A2&" "&B2`.
2. Press **Enter**. C2 shows **Nancy Davolio**.
3. Select C2 and drag the small square at its corner down, or double-click it.

For other layouts:

- `=B2&", "&A2` returns **Davolio, Nancy**.
- `=A2&"."&B2` returns **Nancy.Davolio**.
- `=A2&B2` returns **NancyDavolio**, with no separator.

This works in every current version of Excel.

## Method 2: CONCAT

`=CONCAT(A2," ",B2)` returns **Nancy Davolio**. CONCAT is in Microsoft 365, Excel for the web and Excel 2019 or later. In older files you may see CONCATENATE, which Microsoft keeps working but recommends replacing with CONCAT.

## Method 3: TEXTJOIN for empty cells or many columns

The syntax is `TEXTJOIN(delimiter, ignore_empty, text1, [text2], ...)`.

`=TEXTJOIN(" ",TRUE,A2:B2)`

The result is **Nancy Davolio**. If one of the cells is empty, TRUE skips it, so no extra space appears. This is useful for addresses, where some lines are missing. TEXTJOIN is in Microsoft 365, Excel for the web and Excel 2019 or later.

## Method 4: Flash Fill without formulas

1. In C2, type `Nancy Davolio` and press **Enter**.
2. Start typing the next name in C3. Excel shows a preview for the rest of the column.
3. Press **Enter** to accept it. You can also press **Ctrl+E** or choose **Data** > **Flash Fill**.

The results are fixed text. They do not change when you edit column A or B.

| Method | Updates automatically | Best for |
|---|---|---|
| & | Yes | Two or three cells |
| CONCAT | Yes | Longer lists of items |
| TEXTJOIN | Yes | Gaps and repeated separators |
| Flash Fill | No | A one-time cleanup |

## Combine a column with fixed text

You can add words or symbols that are not in any cell. Put them in quotes:

- `="Dear "&A2` returns **Dear Nancy**.
- `=A2&" "&B2&" (new)"` returns **Nancy Davolio (new)**.
- `=LEFT(A2,1)&". "&B2` returns **N. Davolio**.

Build the formula in small steps. Join two parts, check the result, then add the next part.

## Keep the result and remove the old columns

Formulas depend on columns A and B. If you delete them now, the results turn into #REF! errors. Convert first:

1. Select the combined cells.
2. Go to **Home** and select **Copy**.
3. Keep the same cells selected, open the **Paste** menu and choose **Paste Values**.
4. Now delete columns A and B if you no longer need them.

## Dates and numbers

A date joined with text shows as a serial number. Format it inside the formula:

`=A2&" "&TEXT(B2,"yyyy-mm-dd")`

With `Invoice` in A2 and 15 March 2026 in B2, the result is **Invoice 2026-03-15**. From general Excel experience, TEXT format codes can differ with your regional settings. Currency and percent values need TEXT too, for example `TEXT(B2,"0%")` for a percentage or `TEXT(B2,"0.00")` for two decimal places.

## Fix common problems

- **The cell shows the formula.** It is formatted as Text. Change it to General, then press **F2** and **Enter**.
- **#NAME?** Your version lacks CONCAT or TEXTJOIN. Use &.
- **Double spaces.** The source cells contain spaces. Use `=TRIM(A2)&" "&TRIM(B2)`.
- **#VALUE! from TEXTJOIN.** The result is longer than 32,767 characters, the limit of a cell.
- **Flash Fill does nothing.** Type a second example, or check that **Automatically Flash Fill** is turned on in Excel's advanced options.

## Related task

To reverse the task, see [how to split cells with Text to Columns](https://www.m365.fm/community/u/mirko-p/blog/how-to-split-cells-text-to-columns-excel/).

## Sources

- [Combine first and last names (Microsoft Support)](https://support.microsoft.com/en-us/excel/combine-first-and-last-names)
- [CONCAT function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/concat-function)
- [TEXTJOIN function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/textjoin-function)
- [TEXT function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/text-function)
- [Using Flash Fill in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/using-flash-fill-in-excel)
