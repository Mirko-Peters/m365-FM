---
title: "How to Print Excel on One Page (Fit to Page)"
summary: "Print an Excel sheet on one page with Page Layout, Page Setup, Fit to 1 by 1. Fit all columns only, switch to landscape and fix tiny text."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "Open Page Layout, the Page Setup launcher, Page tab, Fit to, set 1 by 1 and select OK."
  - "To fit only the columns, set Width to 1 page and Height to Automatic."
  - "Landscape, narrower margins and a print area keep the text readable."
  - "Excel ignores manual page breaks while Fit to is selected."
  - "Check the print preview with Ctrl+P before you print."
faq:
  - q: "How do I fit an Excel sheet on one page?"
    a: "Go to Page Layout and open Page Setup with the small launcher in the group corner. On the Page tab, select Fit to and set both boxes to 1. Select OK, then press Ctrl+P to check the preview."
  - q: "How do I fit all columns on one page but keep several pages of rows?"
    a: "On the Page Layout tab, in the Scale to Fit group, set Width to 1 page and Height to Automatic. All columns appear on each page and the rows continue on further pages."
  - q: "Why is the text so small when I fit to one page?"
    a: "Excel shrinks everything until it fits. Use landscape orientation, narrower margins or a smaller print area, or allow more than one page in height."
---
You can print an Excel sheet on one page with the **Fit to** setting. Go to **Page Layout**, open the **Page Setup** launcher, select the **Page** tab, choose **Fit to** and set **1** page wide by **1** tall. Select **OK**, then press **Ctrl+P** to check the preview and print.

## Fit the whole sheet on one page

1. Open the **Page Layout** tab.
2. Select the dialog box launcher in the bottom-right corner of the **Page Setup** group.
3. On the **Page** tab, under **Scaling**, select **Fit to**.
4. Enter 1 in both boxes.
5. Select **OK** and press **Ctrl+P**.

Excel shrinks the content until it fits. You find the same size controls on the ribbon: in the **Scale to Fit** group, set **Width** and **Height** to **1 page**. Then look at the **Scale** box. If the percentage is very low, the print will be hard to read. Change the orientation or paper size first.

To undo the scaling later, open **File** > **Print** and choose **No Scaling** under **Settings**.

## Fit all columns, not all rows

Long lists become unreadable on a single page. Fit only the width:

1. On **Page Layout**, in **Scale to Fit**, set **Width** to **1 page**.
2. Set **Height** to **Automatic**.

The columns stay together and the rows run onto more pages. Then repeat the headings on each page:

1. Select **Page Layout** > **Print Titles**.
2. On the **Sheet** tab, in **Rows to repeat at top**, enter `$1:$1` for the first row.

**Print Titles** is dimmed while you edit a cell, while a chart is selected or when no printer is installed.

To keep the heading row visible on screen while you check the data, [freeze the top row](https://www.m365.fm/community/u/mirko-p/blog/how-to-freeze-a-row-in-excel/). In general experience, freezing affects only the screen. For the printout, use **Print Titles**.

## Make the page easier to read

| Setting | Where | Effect |
| --- | --- | --- |
| Landscape | Page Layout > Orientation | More room for wide tables |
| Margins | Page Setup, Margins tab | More space for content |
| Paper size | Page Layout > Size | For example Letter or Legal |
| Print area | Page Layout > Print Area | Leaves out extra cells |

The **Margins** tab also has **Center on page** options. Use them when a small table should sit in the middle. To leave out notes or helper columns, [set a print area](https://www.m365.fm/community/u/mirko-p/blog/how-to-set-print-area-in-excel/) or hide the columns.

## Use a percentage instead

In **Page Setup**, choose **Adjust to** and enter a percentage. Values below 100 shrink the sheet and values above 100 enlarge it. This helps when **Fit to** makes the text smaller than you want and you can accept a second page.

## Check the preview before you print

Press **Ctrl+P** and count the pages shown. Check that the last column is there and that the text is large enough to read. If the result is not right, go back, change one setting and look again. Page breaks can change between printers, so check the preview again if you switch to another printer.

## Excel for Mac

1. Open **Page Layout** > **Page Setup**.
2. On the **Page** tab, check **Fit To**.
3. Set **Page wide by** to 1 and **Tall** to 1 for a single page.
4. For only one page wide, set **Tall** to 0.
5. Choose **File** > **Print**.

## If it doesn't work

- **Still two pages.** Check that both **Fit to** boxes are 1. If they are, set a print area around your table. In general experience, stray data or formatting far below or to the right of the table can also cause extra pages.
- **Manual page breaks don't work.** Excel ignores them with **Fit to**. Switch to **Adjust to**. To remove all manual breaks, use **Page Layout** > **Breaks** > **Reset All Page Breaks**.
- **The text is too small.** Use landscape, reduce margins or print two pages.
- **The preview shows only part.** A print area is set. Under **Settings** in **File** > **Print**, select **Ignore print area**, or clear the area.

## Sources

- [Fit to one page in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/fit-to-one-page-in-excel)
- [Scale a worksheet (Microsoft Support)](https://support.microsoft.com/en-us/excel/scale-a-worksheet)
- [Page Setup (Microsoft Support)](https://support.microsoft.com/en-us/excel/page-setup)
- [Print rows with column headers on top of every page (Microsoft Support)](https://support.microsoft.com/en-us/excel/print-rows-with-column-headers-on-top-of-every-page)
- [Scale the sheet size for printing in Excel for Mac (Microsoft Support)](https://support.microsoft.com/en-us/excel/scale-the-sheet-size-for-printing-in-excel-for-mac)
