---
title: "How to Remove Blank Rows in Excel Safely"
summary: "Remove blank rows in Excel without deleting real data: use a helper column and filter, Go To Special, the FILTER function or Power Query."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel, power-query]
keypoints:
  - "The safest way is a helper column with =COUNTA(A2:C2), then filter for 0 and delete those rows."
  - "Go To Special, Blanks is quick but selects every empty cell, including gaps in rows that hold data."
  - "Save a copy of the workbook before you delete many rows."
  - "FILTER and Power Query create a clean result without deleting anything from the source."
faq:
  - q: "How do I remove blank rows and keep the original list?"
    a: "Use FILTER in an empty area, or Remove Blank Rows in Power Query. Both create a clean copy and leave the source as it is. FILTER needs Microsoft 365, Excel for the web, Excel 2021 or Excel 2024."
  - q: "Is Go To Special safe for deleting blank rows?"
    a: "Only if you select a column that is filled in every row with data. Otherwise, you may delete rows that still contain data."
  - q: "Why is a row not detected as blank?"
    a: "It may contain spaces, or a formula that returns empty text. Both look empty, but COUNTA counts them."
---
To remove blank rows in Excel safely, add a helper column with **=COUNTA(A2:C2)**, copy it down, filter that column for **0**, select the visible rows and choose **Home** > **Delete** > **Delete Sheet Rows**. A result of 0 means every cell from A to C in that row is empty. Save a copy of the file first.

Adjust A2:C2 so it covers all your data columns.

## Method 1: helper column and filter

**Warning:** Deleting a sheet row removes it across all columns. If there is other data next to your list, move it first.

Example:

| | A | B | C |
|---|---|---|---|
| 1 | Name | City | Sales |
| 2 | Ana | Porto | 120 |
| 3 | | | |
| 4 | Ben | | 80 |
| 5 | | | |
| 6 | Cara | Oslo | 95 |

1. In D1, type `Filled`.
2. In D2, enter `=COUNTA(A2:C2)` and copy it down to D6. The results are 3, 0, 2, 0, 3.
3. Select A1:D6 yourself, then choose **Data** > **Filter**. Selecting the range first matters, because Excel may otherwise stop at the first blank row.
4. Open the filter arrow in D1 and keep only **0**.
5. Select the visible data rows (3 and 5), then choose **Home** > **Delete** > **Delete Sheet Rows**.
6. Choose **Data** > **Clear** to show all rows again, and delete column D.

Three rows of data remain. Ben's row stays, although the city is missing.

## Method 2: Go To Special

This is faster, but riskier. Microsoft documents it for desktop Excel (Microsoft 365, 2021 and 2024).

**Warning:** Do not select the whole table for this. Excel would select the empty city cell in Ben's row too, and deleting sheet rows would remove that record. Press **Ctrl+Z** immediately if the wrong rows disappear.

1. Select one column that is filled in every real row, such as A2:A6.
2. Press **Ctrl+G**, or choose **Home** > **Find & Select** > **Go To**.
3. Select **Special**, choose **Blanks** and confirm.
4. Choose **Home** > **Delete** > **Delete Sheet Rows**.

## Method 3: FILTER, keeping the original

In Microsoft 365, Excel for the web, Excel 2021 or 2024, put this formula in an empty area:

`=FILTER(A2:C6,(A2:A6<>"")+(B2:B6<>"")+(C2:C6<>""),"")`

It returns only the rows with at least one value: Ana, Ben and Cara. The plus signs mean OR. Nothing is deleted, and the result updates when the source changes. An empty cell inside a kept row, such as Ben's city, appears as 0 in the output.

## Method 4: Power Query

Use this for files you import again and again.

1. Load your data into Power Query. If a query already exists, select a cell in its output and choose **Query** > **Edit**.
2. In the editor, choose **Home** > **Remove Rows** > **Remove Blank Rows**.
3. Load the result back to Excel.

Power Query removes a row only when the whole record is blank. Next month, refresh the query instead of cleaning by hand. See [how to use Power Query](https://www.m365.fm/community/u/mirko-p/blog/power-query-in-excel-how-to-use/) for the first steps.

| Method | Changes the source | Risk |
|---|---|---|
| Helper column | Yes | Low |
| Go To Special | Yes | Higher |
| FILTER | No | None to the source |
| Power Query | No | None to the source |

## If blank rows remain

- **A row looks empty but COUNTA is not 0.** It holds a space or a formula that returns "". Select a cell and check the formula bar. Clear it if it is not needed.
- **"No cells were found".** The selected cells are not truly empty. Use the helper column and check for spaces.
- **Delete is unavailable.** The sheet may be protected. See [how to unlock a sheet](https://www.m365.fm/community/u/mirko-p/blog/how-to-unlock-or-unprotect-excel-sheet/).
- **Rows are still missing from view.** They may be hidden, not empty. See [how to unhide all rows](https://www.m365.fm/community/u/mirko-p/blog/how-to-unhide-all-rows-in-excel/).

## Common mistakes

- Filtering one column for blanks and treating those rows as empty.
- Sorting only to push blank rows down, when the original order matters.
- Deleting in a shared workbook without telling others.

## Sources

- [Find and select cells that meet specific conditions (Microsoft Support)](https://support.microsoft.com/en-us/excel/find-and-select-cells-that-meet-specific-conditions-in-excel)
- [COUNTA function (Microsoft Support)](https://support.microsoft.com/en-us/office/counta-function-7dc98875-d5c1-46f1-9a82-53f3219e2509)
- [Insert or delete rows and columns (Microsoft Support)](https://support.microsoft.com/en-us/excel/get-started/insert-or-delete-rows-and-columns-in-excel)
- [FILTER function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/filter-function)
- [Filter data in Power Query (Microsoft Support)](https://support.microsoft.com/en-us/excel/filter-data-power-query)
