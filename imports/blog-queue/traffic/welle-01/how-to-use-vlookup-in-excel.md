---
title: "How to Use VLOOKUP in Excel (With Examples)"
summary: "How to use VLOOKUP in Excel: the formula, what each argument means, exact and approximate match, and how to fix #N/A, #REF! and wrong results."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "The pattern is =VLOOKUP(lookup_value, table_array, col_index_num, FALSE). FALSE asks for an exact match."
  - "VLOOKUP searches only the first column of the table and returns a value from a column to the right, counted from 1."
  - "If you leave out the last argument, VLOOKUP uses approximate match, which needs a sorted first column."
  - "Lock the table with dollar signs, such as $A$2:$C$5, before you copy the formula down."
  - "#N/A usually means no match was found. #REF! means the column number is larger than the table."
faq:
  - q: "Should I use TRUE or FALSE in VLOOKUP?"
    a: "Use FALSE for IDs, names and codes, where only an exact match is right. Use TRUE for number bands such as discounts or grades, and sort the first column from smallest to largest."
  - q: "Why does VLOOKUP return #N/A?"
    a: "With FALSE, the value was not found in the first column. Check for extra spaces and for numbers stored as text. With TRUE, the lookup value is smaller than the smallest value in the first column."
  - q: "Can VLOOKUP look to the left?"
    a: "No. It searches the first column of the range and returns a value to the right. Move the column, or use XLOOKUP or INDEX with MATCH."
---
To use VLOOKUP in Excel, type **=VLOOKUP(E2,$A$2:$C$5,3,FALSE)** in a cell. It searches for the value in E2 in the first column of A2:C5 and returns the value from the third column of the same row. **FALSE** means only an exact match counts. Replace the cells with your own and press **Enter**.

This works in Excel for Microsoft 365, Excel for the web, and Excel 2016 to 2024, on Windows and Mac.

## The four arguments

The syntax is `VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])`.

| Argument | Meaning |
|---|---|
| lookup_value | What you search for, such as a product ID |
| table_array | The range to search. The search column must be its first column |
| col_index_num | Which column of the range to return, counted from 1 |
| range_lookup | FALSE (or 0) for exact match, TRUE (or 1) for approximate match |

## A worked example

Put this product list in A1:C5.

| | A | B | C |
|---|---|---|---|
| 1 | ID | Product | Price |
| 2 | P-101 | Keyboard | 29 |
| 3 | P-102 | Mouse | 15 |
| 4 | P-103 | Monitor | 189 |
| 5 | P-104 | Webcam | 49 |

1. Type `P-103` in E2.
2. In F2, enter `=VLOOKUP(E2,$A$2:$C$5,2,FALSE)`. The result is **Monitor**.
3. In G2, enter `=VLOOKUP(E2,$A$2:$C$5,3,FALSE)`. The result is **189**.

The dollar signs keep the range fixed when you copy the formula down to search for the IDs in E3, E4 and so on. Without them, the range moves with each row and some matches disappear.

## Show your own text instead of #N/A

Wrap the formula in IFERROR:

`=IFERROR(VLOOKUP(E2,$A$2:$C$5,3,FALSE),"Not found")`

With P-999 in E2, the cell shows **Not found**. IFERROR hides every error, not only #N/A, so test the plain formula first.

## Approximate match for price bands and grades

Approximate match is useful when you look up a number in ranges. Put this discount table in I1:J4.

| | I | J |
|---|---|---|
| 1 | Order from | Discount |
| 2 | 0 | 0% |
| 3 | 100 | 5% |
| 4 | 500 | 10% |

With an order value of 250 in L2, `=VLOOKUP(L2,$I$2:$J$4,2,TRUE)` returns **5%**. Excel takes the largest value that does not exceed 250, which is 100. The first column must be sorted from smallest to largest, or the result can be wrong without any error.

## Search for part of a text

With FALSE and a text value, you can use wildcards. An asterisk (`*`) stands for any number of characters and a question mark (`?`) for one character. With the product list above, `=VLOOKUP("Web*",B2:C5,2,FALSE)` returns **49**. The range starts at column B here, because the search column must come first. To search for a real asterisk or question mark, put a tilde (`~`) in front of it.

## Look up data on another sheet

Add the sheet name before the range: `=VLOOKUP(A2,Products!$A$2:$C$5,3,FALSE)`. If the name contains a space, use single quotes, as in `'Price list'!$A$2:$C$5`. A named range or a table name also works as the table argument.

## Fix VLOOKUP errors

| What you see | Likely cause | Fix |
|---|---|---|
| #N/A | No exact match | Check spelling, extra spaces and numbers stored as text. TRIM and CLEAN can remove many unwanted characters |
| #N/A with TRUE | Value is below the smallest entry | Add a lower row, or check the value |
| Wrong value | Last argument is TRUE or missing and data is unsorted | Use FALSE |
| #REF! | Column number is larger than the range | Lower the number or widen the range |
| #VALUE! | Column number is below 1 | Use 1 or higher |
| #NAME? | Text without quotes, or a typo in the function name | Write "P-103" in quotes |
| #SPILL! | A whole column such as A:A used as the lookup value | Point to one cell, such as A2 |

## When XLOOKUP or INDEX MATCH is better

VLOOKUP cannot return a value from the left of the search column. Inserting a column inside the range can also shift which column your number points to. Microsoft suggests XLOOKUP as the newer option: it works in any direction and matches exactly by default. See [XLOOKUP syntax and examples](https://www.m365.fm/community/u/mirko-p/blog/xlookup-excel-syntax-examples/). If your version lacks it, [INDEX with MATCH](https://www.m365.fm/community/u/mirko-p/blog/index-match-excel-examples/) also looks in any direction.

## VLOOKUP returns only one match

VLOOKUP returns one row, the first match in an exact search. For every matching row, use the FILTER function where your version has it. If IDs should be unique, [find the duplicates](https://www.m365.fm/community/u/mirko-p/blog/find-duplicates-in-excel/) first.

## Sources

- [VLOOKUP function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/vlookup-function)
- [IFERROR function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/iferror-function)
- [FILTER function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/filter-function), for returning every matching row
