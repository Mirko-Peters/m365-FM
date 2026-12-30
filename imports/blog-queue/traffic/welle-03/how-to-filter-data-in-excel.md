---
title: "How to Filter Data in Excel (and Clear Filters)"
summary: "Filter data in Excel with Data, Filter and the column arrows. Text and number filters, search, clearing, reapplying and the FILTER function."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "Select a cell in your data, choose Data, Filter, then use the arrow in a column heading."
  - "Clear the (Select All) box and select only the values you want to see."
  - "Number Filters and Text Filters offer conditions such as greater than or contains."
  - "Filtering hides rows but does not delete them. Data, Clear shows everything again."
  - "Filters do not update by themselves after edits. Use Reapply."
faq:
  - q: "How do I add a filter in Excel?"
    a: "Click any cell in your data and go to Data, then Filter. An arrow appears in each column heading. Click the arrow, choose the values or a condition and select OK. Excel tables have these arrows already."
  - q: "How do I remove a filter in Excel?"
    a: "To clear one column, click its filter button and choose Clear Filter From. To clear all filters on the sheet, go to Data and select Clear. To remove the arrows, select Filter on the Data tab again."
  - q: "Why doesn't my filter include new rows?"
    a: "Filters don't update by themselves when data changes. Choose Home, Sort & Filter, Reapply. If new rows sit outside the filtered range, turn the filter off and on again, or format the data as a table."
---
Click any cell in your list and select **Data** > **Filter** to filter data in Excel. Then click the arrow in a column heading. Select the values you want or choose a condition and select **OK**. The other rows are only hidden. **Data** > **Clear** brings them back.

## Set up the filter

Give every column one heading and remove blank rows inside the list.

1. Select a cell in the range.
2. Select **Data** > **Filter**.
3. Select the arrow in the heading of the column you want.

If your data is an Excel table, the arrows are already there.

## Filter by values or search

1. Open the column's arrow.
2. Clear the **(Select All)** box.
3. Select the values to show, then select **OK**.

The arrow changes to a filter icon, so you can see which column is filtered.

In a long list, type in the **Search** box instead. It accepts wildcards: `*` stands for any run of characters and `?` for a single one. For example, `A*` finds entries that start with A.

## Filter by condition

The list shows **Text Filters** or **Number Filters**, depending on the column.

1. Open the arrow and point to **Number Filters** or **Text Filters**.
2. Choose a condition such as **Greater Than**, **Between** or **Contains**.
3. Enter the value.
4. To add a second condition, choose **And** if both must be true, or **Or** if one is enough.
5. Select **OK**.

Example with this list:

| Name | Region | Sales |
| --- | --- | --- |
| Ada | North | 420 |
| Ben | South | 310 |
| Cleo | North | 280 |
| Dan | South | 510 |

A number filter **Greater Than** 300 on Sales shows Ada, Ben and Dan. If you also filter Region to North, only Ada remains. Filters on several columns work together.

## Clear, reapply or remove filters

- **One column:** select its filter button, then **Clear Filter From** and the column name.
- **All columns:** on the **Data** tab, select **Clear**.
- **Remove the arrows:** select **Filter** on the **Data** tab.
- **Refresh after edits:** on the **Home** tab, in the **Editing** group, select **Sort & Filter** > **Reapply**.

## Check which columns are filtered

A filtered sheet can look complete at first. Before you copy totals or send the file, look at the column headings. A heading with the filter icon instead of the plain arrow has an active filter. Select the icon to change or clear it. If you are not sure, select **Data** > **Clear** to show all rows, then apply only the filter you need.

## Get a filtered copy with a formula

In Microsoft 365, Excel for the web and Excel 2021 or later, the FILTER function returns matching rows in a new place and leaves the source unchanged. With the list in A2:C5:

`=FILTER(A2:C5,B2:B5="North","None")`

This returns the rows for Ada and Cleo. The last argument is shown when nothing matches. Our guide to the [FILTER function](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-filter-function-excel/) has more examples.

## Filter and related tasks

To put the visible rows in order, sort the filtered list from the same column arrow. To show a sum per region without filtering each time, build a [pivot table](https://www.m365.fm/community/u/mirko-p/blog/how-to-create-a-pivot-table-in-excel/).

Ordinary SUM still adds hidden rows. Use SUBTOTAL to add only the rows that the filter shows. Two function numbers give a sum:

| Formula | Rows hidden by a filter | Rows hidden by hand |
| --- | --- | --- |
| `=SUBTOTAL(9,C2:C5)` | Left out | Counted |
| `=SUBTOTAL(109,C2:C5)` | Left out | Left out |

With Region filtered to North, both formulas return 700, while SUM returns 1520. If you clear the filter and hide only Ben's row by hand, 9 returns 1520 and 109 returns 1210. Put the formula above the list or well below it, so that the filter does not hide it.

## If it doesn't work

- **Some rows are missing from the filter list.** In general experience, a blank row cuts the range. Turn the filter off, select the whole list and turn it on again.
- **You see Text Filters for a number column.** In general experience, some numbers are stored as text. Convert them.
- **Filtered results look out of date.** Use **Reapply**.
- **The Filter button is unavailable.** Check whether the sheet is protected or several sheets are grouped.
- **Rows stay hidden after clearing.** They were hidden by hand. See [how to unhide all rows](https://www.m365.fm/community/u/mirko-p/blog/how-to-unhide-all-rows-in-excel/).

## Common mistakes

- Deleting rows while a filter is on, without checking which rows are selected. Save a copy first, because the hidden rows still hold data.
- Forgetting an active filter and sharing totals that include hidden rows.

## Sources

- [Filter data in a range or table in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/get-started/filter-data-in-a-range-or-table-in-excel)
- [Quick start: Filter data by using an AutoFilter (Microsoft Support)](https://support.microsoft.com/en-us/excel/quick-start-filter-data-by-using-an-autofilter)
- [Clear or remove a filter (Microsoft Support)](https://support.microsoft.com/en-us/excel/clear-or-remove-a-filter)
- [SUBTOTAL function (Microsoft Support)](https://support.microsoft.com/excel/functions/subtotal-function)
- [Reapply a filter and sort, or clear a filter (Microsoft Support)](https://support.microsoft.com/en-us/excel/reapply-a-filter-and-sort-or-clear-a-filter)
