---
title: "How to Compare Two Excel Sheets for Differences"
summary: "Compare two Excel sheets side by side with View, View Side by Side, or find differences with formulas, highlighting and Spreadsheet Compare."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel, conditional-formatting]
keypoints:
  - "To look at two sheets together, use View, View Side by Side and Synchronous Scrolling."
  - "For two sheets in one workbook, select New Window first."
  - "A formula such as =IF(Sheet1!A1=Sheet2!A1,\"\",\"Different\") lists changed cells."
  - "A conditional formatting rule can color cells that differ from another sheet."
  - "Spreadsheet Compare is only in Windows editions such as Microsoft 365 Apps for enterprise."
faq:
  - q: "How do I compare two Excel sheets side by side?"
    a: "For sheets in the same workbook, choose View, New Window, then View Side by Side, and pick a different sheet in each window. For two workbooks, open both and select View Side by Side."
  - q: "How do I highlight differences between two Excel sheets?"
    a: "Select the data on the first sheet and add a conditional formatting rule that uses a formula such as =A1<>Sheet2!A1. Choose a fill color. Cells that differ from the same address on Sheet2 are colored."
  - q: "What if the rows are in a different order?"
    a: "Match by a unique key such as an ID instead of by cell position. Use MATCH to find missing keys and XLOOKUP or INDEX and MATCH to fetch the value from the other sheet."
---
There are two main ways to compare two Excel sheets. To check them by eye, open the **View** tab and select **View Side by Side** (select **New Window** first if both sheets are in one workbook). To find every difference, use a formula such as **=IF(Sheet1!A1=Sheet2!A1,"","Different")** on a third sheet, or a conditional formatting rule.

## Choose a method

| Method | Best for | Needs |
| --- | --- | --- |
| View Side by Side | A quick visual check | Excel for Windows, or Excel for Mac 16.97 or later |
| Formula or highlighting | Exact cell differences | Same layout on both sheets |
| Key lookup | Rows in a different order | A unique ID column |
| Spreadsheet Compare | Two workbook files | Certain Windows editions |

## View the sheets side by side

**Same workbook**

1. On the **View** tab, in the **Window** group, select **New Window**.
2. Select **View Side by Side**.
3. In each window, click the sheet you want.
4. Select **Synchronous Scrolling** to scroll both together.

**Two workbooks**

1. Open both files.
2. Select **View** > **View Side by Side**. If more files are open, pick the one to compare.

**Arrange All** changes the layout, and **Reset Window Position** restores the window sizes.

## List differences with a formula

Use this when both sheets have the same columns and row order.

1. Add a new sheet.
2. In A1, enter `=IF(Sheet1!A1=Sheet2!A1,"","Different")`. If a sheet name contains spaces, put it in single quotes, for example `'Sales 2026'!A1`.
3. Fill the formula right and down over the size of the larger sheet.

If B2 is 100 on Sheet1 and 120 on Sheet2, cell B2 shows "Different". For numbers, `=Sheet2!B2-Sheet1!B2` returns the change, here 20.

In general experience, this comparison ignores upper and lower case, and it treats an empty cell and a 0 as equal. EXACT is stricter in both cases:

`=IF(EXACT(Sheet1!A1,Sheet2!A1),"","Different")`

## Highlight differences with conditional formatting

1. On the first sheet, select the data starting at A1. Cells outside this selection are not checked.
2. Go to **Home** > **Conditional Formatting** > **Manage Rules** > **New Rule**.
3. Choose **Use a formula to determine which cells to format**.
4. Enter `=A1<>Sheet2!A1`. Type it without dollar signs. If you click a cell instead, Excel inserts a fixed reference such as `$A$1`, and every cell is compared with that one cell.
5. Select **Format**, pick a fill color and select **OK**. Confirm the remaining dialog boxes with **OK** too.

The formula can refer to another sheet in the same workbook, but not to another workbook. Copy the second sheet into the same file first. More rule types are in [conditional formatting in Excel](https://www.m365.fm/community/u/mirko-p/blog/conditional-formatting-excel-rules/).

## When rows are in a different order

Cell-by-cell comparison fails if a row was inserted or the list was sorted. Match on a key, such as an order number in column A:

`=IF(ISNA(MATCH(A2,Sheet2!$A$2:$A$100,0)),"Missing","")`

This marks keys on the first sheet that don't exist on the second. Change 100 to the last row of your second list, or keys below it are reported as missing. Run it the other way around to find new entries. To compare a value for the same key, fetch it with [XLOOKUP](https://www.m365.fm/community/u/mirko-p/blog/xlookup-excel-syntax-examples/) or [INDEX and MATCH](https://www.m365.fm/community/u/mirko-p/blog/index-match-excel-examples/). To check for repeated entries, see [find duplicates](https://www.m365.fm/community/u/mirko-p/blog/find-duplicates-in-excel/).

## Spreadsheet Compare

Microsoft offers this tool only in Excel for Windows with Microsoft 365 Apps for enterprise and equivalent editions.

1. If there is no **Inquire** tab, go to **File** > **Options** > **Add-Ins**. In **Manage**, choose **COM Add-ins**, select **Go**, check **Inquire** and select **OK**.
2. Select **Inquire** > **Compare Files**.
3. Choose the two files and select **OK**.

The result shows both workbooks in two panes with color-coded differences and a legend. **Export Results** saves a report to an Excel file. For protected files, you may be asked for the password.

## If it doesn't work

- **Almost everything is marked.** Check whether a row or column was inserted. If rows moved, use the key method.
- **Values look equal but are marked.** In general experience, one is text, or holds a trailing space or hidden decimals. Use TRIM or ROUND.
- **No Inquire entry.** Your edition may not include it, or an administrator disabled it.
- **Scrolling is not linked.** **Synchronous Scrolling** works only while **View Side by Side** is on.

## Common mistakes

- Comparing only the visible part of a large sheet.
- Editing the originals. Work on copies.
- Comparing formulas by their results only. Two cells can show the same value with different formulas.

## Sources

- [Compare two or more worksheets at the same time (Microsoft Support)](https://support.microsoft.com/en-us/excel/compare-two-or-more-worksheets-at-the-same-time)
- [View multiple worksheets side by side in Excel for Mac (Microsoft Tech Community)](https://techcommunity.microsoft.com/blog/microsoft365insiderblog/view-multiple-worksheets-side-by-side-in-excel-for-mac/4407675)
- [Use conditional formatting to highlight information in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/use-conditional-formatting-to-highlight-information-in-excel)
- [Compare two versions of a workbook by using Spreadsheet Compare (Microsoft Support)](https://support.microsoft.com/en-us/excel/compare-two-versions-of-a-workbook-by-using-spreadsheet-compare)
- [Turn on the Inquire add-in (Microsoft Support)](https://support.microsoft.com/en-us/excel/turn-on-the-inquire-add-in)
