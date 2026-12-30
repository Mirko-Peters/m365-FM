---
title: "How to Hide and Unhide Columns in Excel"
summary: "Hide columns in Excel with a right-click or Ctrl+0, and unhide them again, including column A, very narrow columns and grouped columns."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "Right-click the selected column letters and choose Hide, or press Ctrl+0."
  - "To unhide, select the columns on both sides, right-click and choose Unhide."
  - "Column A needs a different step: type A1 in the Name Box, then use Format, Hide & Unhide, Unhide Columns."
  - "A column width of 0 also hides a column. Setting a new width brings it back."
  - "Hiding is not security. Anyone who can change the sheet layout can unhide."
faq:
  - q: "How do I unhide all columns in Excel?"
    a: "Select the whole sheet with the corner button, then choose Home, Format, Hide & Unhide, Unhide Columns."
  - q: "How do I unhide column A?"
    a: "Type A1 in the Name Box next to the formula bar and press Enter. Then choose Home, Format, Hide & Unhide, Unhide Columns."
  - q: "Why can't I unhide a column?"
    a: "The sheet may be protected, the column may be part of a collapsed group or very narrow, or frozen panes may keep it out of view."
---
To hide a column in Excel, right-click its letter and choose **Hide**. To unhide it, select the columns on **both sides** of the gap, right-click and choose **Unhide**. A double line between two column letters shows where a column is hidden.

These steps apply to Excel for Microsoft 365, Excel for the web and Excel 2016 to 2024.

## Hide columns

1. Click the column letter. Drag across letters to select several.
2. For columns that aren't next to each other, hold **Ctrl** while you click each one.
3. Right-click the selection and choose **Hide**.

You can also press **Ctrl+0** to hide the selected columns. On the ribbon, use **Home** > **Format** > **Hide & Unhide** > **Hide Columns**.

Formulas that use hidden columns keep working.

## Unhide columns

To show column C, select columns B to D, then right-click and choose **Unhide**. You can also double-click the double line between B and D.

To unhide every column at once:

1. Click the triangle where the row numbers and column letters meet.
2. Choose **Home** > **Format** > **Hide & Unhide** > **Unhide Columns**.

## Unhide column A

There is no column to the left of A, so you can't select both sides.

1. Type `A1` in the **Name Box** next to the formula bar and press **Enter**. You can also use **Home** > **Find & Select** > **Go To** and enter A1.
2. Choose **Home** > **Format** > **Hide & Unhide** > **Unhide Columns**.

## Column width instead of Hide

A width of 0 also hides a column. Excel column widths go from 0 to 255, and the default is 8.43. A very small width can look like a hidden column too.

- **Set a width:** select the columns on both sides, choose **Home** > **Format** > **Column Width** and type a number such as 10. This applies the width to all selected columns.
- **Fit to content:** for columns that are only too narrow, select them and choose **Home** > **Format** > **AutoFit Column Width**.

## Group columns you open often

If you hide and show the same columns every day, grouping is more convenient. From general Excel experience, select the columns and choose **Data** > **Group**. A plus or minus button above the column letters then collapses or expands them.

| Way | Visible sign | Best for |
|---|---|---|
| Hide | Double line | Columns you rarely need |
| Group | Plus and minus buttons | Columns you open often |
| Width 0 or very small | Double or thick line | Usually an accident |

## Find hidden columns

Look at the column letters. If they jump, for example from B straight to E, columns C and D are hidden or very narrow. To check a large sheet, select all cells and use **Unhide Columns** once, or scroll along the letters and look for double lines.

Decide before you unhide everything. In a shared report, someone may have hidden helper columns on purpose so that the layout fits on one page. If you only need one column, select its two neighbors and unhide just that one. If you change the layout for a short check, close without saving or hide the columns again.

## If columns won't unhide

- **Only one side is selected.** Select a column before and after the hidden ones.
- **Unhide is grayed out.** The sheet may be protected. See [how to unprotect a sheet](https://www.m365.fm/community/u/mirko-p/blog/how-to-unlock-or-unprotect-excel-sheet/).
- **There is a plus button above the columns.** The columns are grouped. Click the plus.
- **Frozen panes.** Columns to the left may be scrolled out of view behind a frozen area. Choose **View** > **Freeze Panes** > **Unfreeze Panes**, then scroll left. More in [how to freeze rows and columns](https://www.m365.fm/community/u/mirko-p/blog/how-to-freeze-a-row-in-excel/).
- **The shortcut does nothing.** Microsoft's shortcut list gives Ctrl+0 for hiding. Unhide shortcuts are not listed there and may not work on every keyboard setup. Use the menu.

## Hidden is not protected

Hidden columns stay in the file. Formulas can use them, and other people can unhide them. Don't send a workbook with confidential columns that are only hidden. Delete that data from a copy before you share it. Keep the original, because deleting can break formulas that depend on it.

## Common mistakes

- Using Delete when you meant Hide. If this happens, press **Ctrl+Z** immediately.
- Looking for a filter when a column is missing. Filters hide rows, not columns.
- Forgetting that hidden columns are normally left out when you print. This is general Excel experience, so check the print preview.

For rows, see [how to unhide all rows in Excel](https://www.m365.fm/community/u/mirko-p/blog/how-to-unhide-all-rows-in-excel/).

## Sources

- [Hide or show rows or columns (Microsoft Support)](https://support.microsoft.com/en-us/excel/get-started/hide-or-show-rows-or-columns)
- [Unhide the first column or row (Microsoft Support)](https://support.microsoft.com/en-us/excel/unhide-the-first-column-or-row-in-a-worksheet)
- [Change the column width and row height (Microsoft Support)](https://support.microsoft.com/en-us/excel/change-the-column-width-and-row-height)
- [Freeze panes to lock rows and columns (Microsoft Support)](https://support.microsoft.com/en-us/excel/get-started/freeze-panes-to-lock-rows-and-columns)
- [Keyboard shortcuts in Excel (Microsoft Support)](https://support.microsoft.com/en-us/accessibility/excel/keyboard-shortcuts-in-excel)
