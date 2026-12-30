---
title: "How to Use the FILTER Function in Excel (Examples)"
summary: "Use the FILTER function in Excel: syntax, one or several conditions, AND and OR logic, sorting results and fixing #CALC! and #SPILL! errors."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "The syntax is =FILTER(array, include, [if_empty])."
  - "Multiply conditions for AND and add them for OR."
  - "Add the third argument so an empty result does not show #CALC!."
  - "Results spill into neighboring cells, which must be empty."
  - "FILTER needs Microsoft 365, Excel for the web, Excel 2021 or Excel 2024."
faq:
  - q: "Can I use AND() or OR() inside FILTER?"
    a: "No, not for a row-by-row test. AND and OR return a single TRUE or FALSE for the whole range. Multiply the conditions for AND and add them for OR, with each condition in parentheses."
  - q: "Why does FILTER return #CALC!?"
    a: "No row met the conditions and you left out the third argument. Add a value such as \"None\" as if_empty."
  - q: "Does FILTER work in Excel 2019?"
    a: "Microsoft lists it for Microsoft 365, Excel for the web, Excel 2021 and Excel 2024, not for Excel 2019."
---
The FILTER function returns the rows that match your condition and updates when the data changes. Use **=FILTER(array, include, [if_empty])**. For example, `=FILTER(A2:C6,B2:B6="North","None")` lists all rows where the region is North. It is available in Microsoft 365, Excel for the web, Excel 2021 and Excel 2024.

## The three arguments

| Argument | Meaning |
|---|---|
| array | The range you want back |
| include | A test with TRUE or FALSE for each row, the same height as the array |
| if_empty | Optional value when nothing matches |

The sample data used below:

| Name (A) | Region (B) | Sales (C) |
|---|---|---|
| Ana | North | 120 |
| Ben | South | 90 |
| Cara | North | 80 |
| Dev | South | 150 |
| Eli | North | 200 |

The data sits in A2:C6, with headers in row 1.

## Filter by one condition

1. Click an empty cell with room below and to the right, for example E2.
2. Enter `=FILTER(A2:C6,B2:B6="North","None")`.
3. Press **Enter**.

The result spills into three rows: Ana 120, Cara 80 and Eli 200. You type the formula in one cell only. You can also point the test at a cell, such as `B2:B6=G1`, and type the region there.

## AND conditions

Multiply the tests:

`=FILTER(A2:C6,(B2:B6="North")*(C2:C6>100),"None")`

It returns Ana and Eli. Cara is North but has only 80. Keep the parentheses around each test. Do not use the AND() function here: it returns one TRUE or FALSE for the whole range, not one per row.

## OR conditions

Add the tests:

`=FILTER(A2:C6,(B2:B6="South")+(C2:C6>150),"None")`

It returns Ben, Dev and Eli. Ben and Dev are South. Eli has 200, which is more than 150.

## Sort the result

Wrap FILTER in SORT:

`=SORT(FILTER(A2:C6,B2:B6="North","None"),3,-1)`

The number 3 is the sales column and -1 means descending. The order is Eli 200, Ana 120, Cara 80.

## Count or total the matches

`=ROWS(FILTER(A2:C6,B2:B6="North"))` returns 3. `=SUM(FILTER(C2:C6,B2:B6="North",0))` returns 400. For simple counts and totals, COUNTIF and SUMIF also work.

## Return only some columns

Set the array to the column you need. `=FILTER(A2:A6,C2:C6>100,"None")` returns Ana, Dev and Eli.

## Filter by part of a text

FILTER has no wildcard argument. You can combine it with SEARCH and ISNUMBER:

`=FILTER(A2:C6,ISNUMBER(SEARCH("a",A2:A6)),"None")`

SEARCH looks for the letter in each name and ignores upper and lower case. ISNUMBER turns each hit into TRUE. With the sample data, the result is Ana and Cara, because only these names contain an "a".

To make the search text easy to change, type the text in G1 and use `SEARCH(G1,A2:A6)` in the formula. If G1 is empty, the formula returns all rows.

## Keep ranges growing

Format your data as an Excel table and use table names in the formula, such as `=FILTER(Sales[Name],Sales[Region]="North","None")`. In general experience, new rows are then included. Keep the FILTER formula outside the table, because spilled formulas are not supported inside tables.

## FILTER or the Filter button?

The **Data** > **Filter** button hides rows in place. The function creates a separate live list and does not change the source. See [how to filter data](https://www.m365.fm/community/u/mirko-p/blog/how-to-filter-data-in-excel/) for the button. To look up one value instead of a list, [XLOOKUP](https://www.m365.fm/community/u/mirko-p/blog/xlookup-excel-syntax-examples/) is the simpler choice.

## Fix common errors

- **#CALC!:** nothing matched and there is no third argument. Add `"None"` or `""`.
- **#SPILL!:** something blocks the result area. Select the error cell, use **Select Obstructing Cells** in the warning menu, then clear or move those cells. Merged cells also block the result.
- **#VALUE!:** in general experience, the sizes do not match. Check that the include range has the same number of rows as the array.
- **Other errors:** if the include test contains an error value, FILTER returns an error.
- **#REF!:** a formula that points to another workbook needs that workbook open.

## If it doesn't work

- Excel shows #NAME?: your version has no FILTER function. Use the Filter button or a [pivot table](https://www.m365.fm/community/u/mirko-p/blog/how-to-create-a-pivot-table-in-excel/).
- The result is empty: check for extra spaces in the data, such as `North ` with a space at the end.
- Excel rejects the formula: your system may need semicolons instead of commas.

## Common mistakes

- Typing data below the formula, which blocks the spill later.
- Forgetting quotes around text, such as "North".

## Sources

- [FILTER function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/filter-function)
- [Logical functions, AND and OR (Microsoft Support)](https://support.microsoft.com/en-us/excel/logical-functions-reference)
- [How to correct a #SPILL! error (Microsoft Support)](https://support.microsoft.com/en-us/excel/how-to-correct-a-spill-error)
