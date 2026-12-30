---
title: "How to Use COUNTIF and COUNTIFS in Excel"
summary: "How to use COUNTIF and COUNTIFS in Excel to count cells by text, number, date or several conditions, with wildcards, examples and fixes."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "COUNTIF counts with one condition: =COUNTIF(range,criteria)."
  - "COUNTIFS counts rows that meet all conditions: =COUNTIFS(range1,criteria1,range2,criteria2)."
  - "Operators go in quotes, such as \">100\". To compare with a cell, write \">\"&F1."
  - "All ranges in COUNTIFS must have the same number of rows and columns."
  - "Neither function is case sensitive, and * and ? work as wildcards in text."
faq:
  - q: "What is the difference between COUNTIF and COUNTIFS?"
    a: "COUNTIF accepts one range and one condition. COUNTIFS accepts up to 127 range and condition pairs and counts only the positions where all of them match."
  - q: "How do I count cells that contain certain text?"
    a: "Surround the text with asterisks: =COUNTIF(A2:A7,\"*berry*\") counts every cell that contains berry anywhere."
  - q: "How do I count with OR logic?"
    a: "Add two counts: =COUNTIF(B2:B7,\"North\")+COUNTIF(B2:B7,\"South\"). Make sure the two conditions can't both match the same cell."
---
To count cells that meet one condition in Excel, use **=COUNTIF(range,criteria)**, for example **=COUNTIF(B2:B7,"North")**. For two or more conditions, use **=COUNTIFS(range1,criteria1,range2,criteria2)**, for example **=COUNTIFS(B2:B7,"North",C2:C7,">100")**. COUNTIFS counts a row only when every condition is true.

You can use both functions in Excel for Microsoft 365, Excel for the web and Excel 2016 to 2024.

## The sample data

| | A | B | C |
|---|---|---|---|
| 1 | Product | Region | Units |
| 2 | Apples | North | 120 |
| 3 | Pears | South | 80 |
| 4 | Apples | South | 150 |
| 5 | Blueberry | North | 60 |
| 6 | Strawberry | East | 200 |
| 7 | Apples | North | 90 |

## COUNTIF examples

| Goal | Formula | Result |
|---|---|---|
| Rows with Apples | `=COUNTIF(A2:A7,"Apples")` | 3 |
| Units above 100 | `=COUNTIF(C2:C7,">100")` | 3 |
| Units of 90 or less | `=COUNTIF(C2:C7,"<=90")` | 3 |
| Regions that are not North | `=COUNTIF(B2:B7,"<>North")` | 3 |
| Names containing "berry" | `=COUNTIF(A2:A7,"*berry*")` | 2 |
| Five-letter names | `=COUNTIF(A2:A7,"?????")` | 1 |

An asterisk stands for any sequence of characters and a question mark for exactly one. To count a real `*` or `?`, put a tilde (`~`) before it.

## Use a cell as the condition

If the limit is in F1, don't write it inside the quotes. Join the operator and the cell with `&`:

`=COUNTIF(C2:C7,">"&F1)`

With 100 in F1, the result is **3**. Change F1 and the count updates. For an exact value, a plain reference is enough: `=COUNTIF(B2:B7,E1)`.

## COUNTIFS examples

| Goal | Formula | Result |
|---|---|---|
| Apples in the North | `=COUNTIFS(A2:A7,"Apples",B2:B7,"North")` | 2 |
| North with more than 100 units | `=COUNTIFS(B2:B7,"North",C2:C7,">100")` | 1 |
| Units from 80 to 150 | `=COUNTIFS(C2:C7,">=80",C2:C7,"<=150")` | 4 |

The last formula uses the same range twice to set a lower and an upper limit. The same pattern works for dates: `=COUNTIFS(D2:D7,">="&DATE(2026,1,1),D2:D7,"<="&DATE(2026,1,31))` counts January 2026 dates in column D. If the cells also contain times, use `"<"&DATE(2026,2,1)` as the upper limit, so the last day is counted in full.

Each extra range must have the same size as the first one. The ranges do not need to be next to each other.

## OR conditions

COUNTIFS always means AND. For "North or East", add two counts:

`=COUNTIF(B2:B7,"North")+COUNTIF(B2:B7,"East")`

The result is **4**. If the two conditions can match the same row, that row is counted twice.

## Count blank and filled cells

To count empty cells in a range, use `=COUNTIF(C2:C7,"")`. This also counts formulas that return empty text. To count cells that are not empty, use `=COUNTIF(C2:C7,"<>")`. In the sample data every cell in C2:C7 has a number, so the results are **0** and **6**. A cell with only a space looks empty but is counted as filled.

## Build a small summary table

Type the product names once in E2:E4, such as Apples, Pears and Blueberry. In F2, enter `=COUNTIF($A$2:$A$7,E2)` and copy it down. The results are **3**, **1** and **1**. The dollar signs keep the range fixed, while E2 changes to E3 and E4. You can also use this table to check your data. If a count is lower than expected, the name may be spelled differently in some rows.

## If the result is wrong

- **The result is 0.** Put text criteria and operators in quotes. Check for leading or trailing spaces and hidden characters. TRIM and CLEAN can remove them.
- **Curly quotes.** Formulas copied from a web page may contain curly quotation marks. Retype them in Excel.
- **#VALUE! with another file.** A COUNTIF formula that refers to a closed workbook can fail. Open that workbook.
- **Long text.** COUNTIF gives wrong results for strings longer than 255 characters. Split the string and join the parts with `&`.
- **#VALUE! from COUNTIFS.** The ranges have different sizes, such as A2:A7 and B2:B8.
- **Empty criteria cell.** COUNTIFS treats a reference to an empty cell as 0.
- **Upper and lower case.** "apples" and "APPLES" count the same. These functions can't separate them.

## Common mistakes

- Writing `>F1` inside the quotes. Excel then compares with the text "F1", not with the value of the cell.
- Using COUNTIF to add values. It only counts. To add, use [SUMIF or SUMIFS](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-sumif-and-sumifs-excel/).

## Related tasks

To mark repeated entries, see [how to find duplicates in Excel](https://www.m365.fm/community/u/mirko-p/blog/find-duplicates-in-excel/). To summarize many groups at once, a [pivot table](https://www.m365.fm/community/u/mirko-p/blog/how-to-create-a-pivot-table-in-excel/) is often faster than one formula per group.

## Sources

- [COUNTIF function (Microsoft Support)](https://support.microsoft.com/en-us/excel/get-started/use-the-countif-function-in-microsoft-excel)
- [COUNTIFS function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/countifs-function)
