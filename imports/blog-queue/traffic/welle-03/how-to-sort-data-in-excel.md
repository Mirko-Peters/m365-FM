---
title: "How to Sort Data in Excel by One or More Columns"
summary: "Sort data in Excel with Data, Sort A to Z, or add several sort levels. Sort by color, custom lists, left to right and the SORT function."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "Click one cell in the column, then use Data, Sort A to Z or Sort Z to A."
  - "Use Data, Sort and Add Level to sort by several columns, up to 64."
  - "Sort by cell color, font color or icon, or by your own custom list."
  - "Numbers stored as text and leading spaces cause wrong sort order."
  - "Unhide rows and columns before sorting, because hidden ones do not move."
faq:
  - q: "How do I sort data in Excel without mixing up rows?"
    a: "Click a single cell inside the list, not the whole column, and use Data, Sort. Excel then works with the connected range. If it asks whether to expand the selection, expand it so each row stays together."
  - q: "How do I sort by two columns in Excel?"
    a: "Select a cell in the data and choose Data, Sort. Pick the first column under Sort by, then select Add Level and choose the second column. The first level has priority."
  - q: "Why are my numbers sorted in the wrong order?"
    a: "Some of them are probably stored as text. Convert them to numbers, then sort again. Leading spaces in imported data can cause the same problem."
---
To sort data in Excel, click one cell in the column you want to sort by, then select **Data** > **Sort A to Z** or **Sort Z to A**. For numbers and dates the buttons read **Sort Smallest to Largest** or **Sort Oldest to Newest**. To sort by several columns, select **Data** > **Sort** and use **Add Level**.

## Sort by one column

Save the file first. Click one cell only and do not select a single column by itself, because a partial sort can mix up your records.

1. Click any cell in the column.
2. On the **Data** tab, in the **Sort & Filter** group, choose the ascending or descending button.

Each row moves as a whole, so names stay with their values. If you did select only part of the list, Excel shows a warning. Choose **Expand the selection**. **Continue with the current selection** sorts only the selected cells, and the names no longer match their values. If that happens, press **Ctrl+Z** right away. Do not save and close the file first.

## Sort by several columns

1. Select a cell in the range.
2. Select **Data** > **Sort**.
3. Under **Sort by**, choose the first column, then set **Sort On** and **Order**.
4. Select **Add Level** and choose the next column.
5. Select **OK**.

You can use up to 64 columns. The arrows in the dialog change which level comes first. **Copy Level** and **Delete Level** edit the list.

Example: sort Region A to Z, then Sales largest to smallest.

| Name | Region | Sales |
| --- | --- | --- |
| Ada | North | 420 |
| Cleo | North | 280 |
| Dan | South | 510 |
| Ben | South | 310 |

## Sort by color, icon or your own order

**Color or icon.** In the **Sort** dialog, set **Sort On** to **Cell Color**, **Font Color** or **Cell Icon**. Under **Order**, pick the color and whether it goes on top or at the bottom. Excel has no default order for colors, so define each one.

**Custom list.** Some words need their own order, such as Low, Medium, High. Type them in cells in that order and select them. In Excel for Windows, go to **File** > **Options** > **Advanced** > **General** > **Edit Custom Lists** and import the range. In the **Sort** dialog, set **Order** to **Custom List**.

## Sort left to right

This sorts columns by the values in a row. Excel tables don't support it, so convert the table to a range first.

1. Open **Data** > **Sort** and select **Options**.
2. Under **Orientation**, choose **Sort left to right**.
3. Pick the row to sort by.

## Keep a sorted copy with SORT

The SORT function works in Microsoft 365, Excel for the web and Excel 2021 or later. With the data in A2:C5:

`=SORT(A2:C5,3,-1)`

The number 3 means the third column, Sales, and -1 means descending. The result lists Dan 510, Ada 420, Ben 310 and Cleo 280. The source stays as it is, and the copy updates when values change. The free space below and beside the formula must be empty for the results to appear.

To show only some rows as well, combine this with filtering or the [FILTER function](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-filter-function-excel/).

## Which sort method to use

| Goal | Method |
| --- | --- |
| Quick order by one column | Sort A to Z or Z to A |
| Order by region, then by sales | Data, Sort with Add Level |
| Put red cells first | Sort On, Cell Color |
| Keep the original order untouched | SORT function |

If you may need the original order again, add a column with running numbers before you sort. You can then sort by that column to go back.

## If it doesn't work

- **Numbers sort as 1, 10, 2.** They are stored as text. Change the format with **Ctrl+1** and re-enter or convert the values.
- **Some entries land at the top.** Look for leading spaces. The TRIM function removes them.
- **Some rows didn't move.** Unhide rows and columns before sorting. See [how to unhide all rows](https://www.m365.fm/community/u/mirko-p/blog/how-to-unhide-all-rows-in-excel/).
- **Results changed after sorting.** Formulas recalculate. Apply the sort again if needed.
- **Sort fails on merged cells.** In general experience, unmerge the cells first. See [merging cells](https://www.m365.fm/community/u/mirko-p/blog/how-to-merge-cells-in-excel/).

## Common mistakes

- Sorting one column alone, which separates its values from the rest of the row.
- Letting the heading row be sorted into the data. In the **Sort** dialog, turn on **My data has headers**.
- Having blank rows in the list. In general experience, this means only the first block is sorted.

## Sources

- [Sort data in a range or table in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/sort-data-in-a-range-or-table-in-excel)
- [SORT function (Microsoft Support)](https://support.microsoft.com/en-us/office/sort-function-22f63bd0-ccc8-492f-953d-c20e8e44b86c)
