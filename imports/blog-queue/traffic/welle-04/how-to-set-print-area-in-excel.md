---
title: "How to Set the Print Area in Excel (and Clear It)"
summary: "Set a print area in Excel: select the cells, then Page Layout, Print Area, Set Print Area. Add ranges, clear the area or ignore it for one print."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "Select the cells, then choose Page Layout, Print Area, Set Print Area."
  - "Hold Ctrl to select several areas. Each one prints on its own page."
  - "Add to Print Area extends an area with adjacent cells."
  - "Clear Print Area removes all print areas on the sheet."
  - "The print area is saved when you save the workbook."
faq:
  - q: "How do I set a print area in Excel?"
    a: "Select the cells you want on paper. Go to Page Layout, select Print Area in the Page Setup group and choose Set Print Area. Save the workbook to keep it."
  - q: "How do I remove the print area in Excel?"
    a: "Click anywhere on the worksheet, then choose Page Layout, Print Area, Clear Print Area. This removes every print area on that sheet."
  - q: "How can I print everything once without deleting the print area?"
    a: "Open File, Print and select Ignore print area under Settings. The saved print area stays in the workbook for later."
---
To set the print area in Excel, select the cells you want to print, then go to **Page Layout** > **Print Area** > **Set Print Area**. Excel then prints only that range from this sheet. To remove it, choose **Page Layout** > **Print Area** > **Clear Print Area**.

## Set a print area

1. Select the cells, for example A1:F40.
2. Open the **Page Layout** tab.
3. In the **Page Setup** group, select **Print Area** > **Set Print Area**.
4. Save the workbook. The print area is stored with the file.

This is useful when a sheet holds notes, helper columns or a second table that should not be on paper.

## Several areas and additions

**Several ranges.** Hold **Ctrl** while you select each range, then set the print area. Each range prints on its own page.

**Extend an area.** Select cells next to the existing area, then choose **Print Area** > **Add to Print Area**. If the new cells are not adjacent, Excel creates a separate area, which prints as its own page.

| Goal | What to do |
| --- | --- |
| Print one block | Select it, then Set Print Area |
| Print two separate blocks | Hold Ctrl, select both, then Set Print Area |
| Add rows below | Select them, then Add to Print Area |
| Remove all areas | Clear Print Area |

In general experience, hidden rows and columns are not printed. To leave columns out inside an area, hide them before you print. Check that no rows are hidden by accident, using [unhide all rows](https://www.m365.fm/community/u/mirko-p/blog/how-to-unhide-all-rows-in-excel/).

## Check the result

Select **View** > **Page Break Preview** in the **Workbook Views** group to see the print areas and where pages end. Then press **Ctrl+P** for the preview. Return with **Normal** view on the same tab.

If the area spreads over two pages but should be one, see [how to print Excel on one page](https://www.m365.fm/community/u/mirko-p/blog/how-to-print-excel-on-one-page/).

## Clear the print area or ignore it once

To remove it, click anywhere on the sheet and select **Page Layout** > **Print Area** > **Clear Print Area**. This removes all print areas on that sheet, not only one of them.

To keep it but print the whole sheet this time, open **File** > **Print** and select **Ignore print area** under **Settings**.

You can also print a selection without a print area: select the cells, open **File** > **Print** and change the option under **Settings**.

## Repeat heading rows

When the area covers many pages, repeat the column headings:

1. Select **Page Layout** > **Print Titles**.
2. On the **Sheet** tab, under **Print titles**, enter the rows in **Rows to repeat at top**, for example `$1:$1`.

## Print area or one-time selection?

Use a print area when you print the same block again and again, such as a weekly report. It stays with the workbook after you save. Use a selection when you need a part of the sheet only once, so there is nothing to clear afterwards.

Before you share a file with a narrow print area, clear the area or tell your colleagues about it. Otherwise they may think that data is missing on paper.

## Excel for Mac

1. Select the cells.
2. On the **File** menu, point to **Print Area** and select **Set Print Area**.
3. To remove it, use **File** > **Print Area** > **Clear Print Area**.

## If it doesn't work

- **New rows don't print.** A print area is a fixed range. Use **Add to Print Area**, or clear it and set it again.
- **Only part of the sheet prints.** Check whether an old print area is still set, and clear it.
- **Pages break in strange places.** Open **Page Break Preview**. To remove manual breaks, use **Page Layout** > **Breaks** > **Reset All Page Breaks**.
- **Blank pages print.** In general experience, stray formatting or content far from the data is the cause. A print area around the real data avoids it.

## Sources

- [Set or clear a print area on a worksheet (Microsoft Support)](https://support.microsoft.com/en-us/excel/set-or-clear-a-print-area-on-a-worksheet)
- [Print a worksheet or workbook (Microsoft Support)](https://support.microsoft.com/en-us/excel/get-started/print-a-worksheet-or-workbook)
- [Print part of a sheet in Excel for Mac (Microsoft Support)](https://support.microsoft.com/en-us/excel/print-part-of-a-sheet-in-excel-for-mac)
- [Print rows with column headers on top of every page (Microsoft Support)](https://support.microsoft.com/en-us/excel/print-rows-with-column-headers-on-top-of-every-page)
- [Insert, move, or delete page breaks in a worksheet (Microsoft Support)](https://support.microsoft.com/en-us/excel/insert-move-or-delete-page-breaks-in-a-worksheet)
