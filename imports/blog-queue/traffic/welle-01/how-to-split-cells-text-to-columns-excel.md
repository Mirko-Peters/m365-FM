---
title: "How to Split Cells in Excel (Text to Columns)"
summary: "How to split cells in Excel with Data, Text to Columns, the TEXTSPLIT function or Flash Fill, without overwriting the data next to them."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "Select the column, then choose Data, Text to Columns, Delimited, pick the separator and select Finish."
  - "Insert empty columns or set a different Destination first, so the split parts don't replace existing data."
  - "TEXTSPLIT splits with a formula and updates when the source changes. It needs Microsoft 365, Excel for the web or Excel 2024."
  - "Flash Fill (Ctrl+E) copies a pattern you type, without a formula."
faq:
  - q: "How do I split one cell into two columns in Excel?"
    a: "Select the cell, choose Data, Text to Columns, pick Delimited, select the separator such as Space or Comma, then select Finish. Make sure the column to the right is empty."
  - q: "Can I split a single cell into two cells inside one column?"
    a: "A cell can't be divided itself. You can split its text into neighboring columns, or into rows with TEXTSPLIT. A merged cell can be unmerged."
  - q: "Why is TEXTSPLIT not available?"
    a: "Microsoft lists it for Microsoft 365, Excel for the web and Excel 2024. In older versions, use Text to Columns or Flash Fill."
---
To split cells in Excel, select the column with the text, go to **Data** > **Text to Columns**, choose **Delimited**, select **Next**, select the separator (such as **Comma** or **Space**), select **Next**, pick a **Destination** cell and select **Finish**. Leave enough empty columns for the parts, so existing data is not overwritten.

This splits the text of a cell into several columns. It doesn't cut one cell into two smaller cells.

## Which method to use

| Method | Updates when data changes | Availability |
|---|---|---|
| Text to Columns | No | Microsoft 365, Excel for the web, Excel 2016 to 2024 |
| TEXTSPLIT | Yes | Microsoft 365, Excel for the web, Excel 2024 |
| Flash Fill | No | Microsoft 365, Excel 2016 to 2024 |

## Text to Columns, step by step

Suppose A2 contains `Meyer,Anna,Berlin`.

1. Make sure the cells for the result are empty, here C2 to E2. Text to Columns can replace what is there.
2. Select A2, or all the cells you want to split in column A.
3. Select **Data** > **Text to Columns**.
4. In the wizard, choose **Delimited**, then **Next**.
5. Select **Comma**. The **Data preview** shows three parts.
6. Select **Next**.
7. In **Destination**, choose the first cell for the result, such as C2, to keep the original.
8. Select **Finish**.

C2 now holds **Meyer**, D2 **Anna** and E2 **Berlin**.

If your text is like `Meyer, Anna`, select both **Comma** and **Space** and check the preview. From general Excel experience: if an empty column appears between the parts, select **Treat consecutive delimiters as one**. Names with two words, such as "Van Dyke", are split at the space too.

From general Excel experience: codes such as 00123 can lose their leading zeros. On the last wizard screen, set such a column to **Text** before you finish.

## Split with TEXTSPLIT

TEXTSPLIT writes the parts into neighboring cells and keeps them linked to the source. With `Meyer,Anna,Berlin` in A2:

`=TEXTSPLIT(A2,",")`

The result fills three columns: **Meyer**, **Anna**, **Berlin**.

- **Comma followed by a space:** use `=TEXTSPLIT(A2,", ")`.
- **Two possible separators:** `=TEXTSPLIT(A2,{",",";"})`.
- **Split into rows:** leave the column separator empty, `=TEXTSPLIT(A2,,",")`.
- **Skip empty parts:** for `a,,b`, `=TEXTSPLIT(A2,",",,TRUE)` returns only **a** and **b**.

The full form is `TEXTSPLIT(text, col_delimiter, [row_delimiter], [ignore_empty], [match_mode], [pad_with])`.

## Split with Flash Fill

1. In B2, type the first part by hand, such as `Meyer`.
2. Press **Enter** to go to B3.
3. Press **Ctrl+E**, or choose **Data** > **Flash Fill**.
4. Check the results, then repeat in the next column for the second part.

Flash Fill detects a pattern from your example. Check the results for names that don't follow the pattern.

## Prepare the data first

These checks help you get a clean result:

- **Keep a copy.** Duplicate the column or the sheet first.
- **Count the parts.** Look for the row with the most separators. That row decides how many empty columns you need.
- **Remove extra spaces.** `=TRIM(A2)` removes spaces at the start and end and reduces repeated spaces between words. Paste the result as values before you split.
- **Check the separator.** A list may mix commas and semicolons. In the wizard you can select more than one.
- **Add headings.** Name the new columns after the split, so sorting and filtering work as expected.

## If it doesn't work

- **Existing data would be replaced.** Cancel, insert empty columns, or choose another destination. If something was overwritten, press **Ctrl+Z** immediately.
- **Nothing splits.** The separator you selected is not the one in the text. Check the preview.
- **#SPILL! with TEXTSPLIT.** Cells in the output area are not empty. Clear them.
- **#N/A in some cells.** Rows have different numbers of parts when you split in two directions. Set the sixth argument, as in `=TEXTSPLIT(A2,",",";",,,"")`, or wrap the formula in IFNA.
- **#NAME?** Your Excel version has no TEXTSPLIT.
- **Flash Fill shows nothing.** It may be turned off. In Excel's options, under **Advanced** and **Editing Options**, check **Automatically Flash Fill**.

## Related tasks

To go the other way, see [how to combine two columns](https://www.m365.fm/community/u/mirko-p/blog/how-to-combine-two-columns-in-excel/). If your problem is a merged cell, read [how to merge and unmerge cells](https://www.m365.fm/community/u/mirko-p/blog/how-to-merge-cells-in-excel/). For imports that repeat every week, [Power Query](https://www.m365.fm/community/u/mirko-p/blog/power-query-in-excel-how-to-use/) can save the split as a refreshable step.

## Sources

- [Split text with the Convert Text to Columns Wizard (Microsoft Support)](https://support.microsoft.com/en-us/excel/get-started/split-text-into-different-columns-with-the-convert-text-to-columns-wizard)
- [TEXTSPLIT function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/textsplit-function)
- [Split a column of data based on what you type (Microsoft Support)](https://support.microsoft.com/en-us/excel/split-a-column-of-data-based-on-what-you-type)
