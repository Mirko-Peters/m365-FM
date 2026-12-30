---
title: "How to Use SUMIF and SUMIFS in Excel"
summary: "How to use SUMIF and SUMIFS in Excel to add values by one or several conditions. Argument order, wildcards, date ranges and fixes."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "SUMIF adds with one condition: =SUMIF(range,criteria,sum_range)."
  - "SUMIFS adds with several conditions, and sum_range comes first."
  - "Every criteria range in SUMIFS must have the same size as the sum range."
  - "Text and operators go in quotes. To compare with a cell, write \">=\"&F1."
faq:
  - q: "What is the difference between SUMIF and SUMIFS?"
    a: "SUMIF takes one condition and puts the sum range last. SUMIFS takes up to 127 condition pairs, all of which must be true, and puts the sum range first."
  - q: "How do I sum values between two dates?"
    a: "Use SUMIFS with two conditions on the date column: \">=\"&DATE(2026,1,1) and \"<=\"&DATE(2026,1,31). Both limits are included."
  - q: "Why does SUMIF return 0?"
    a: "Text criteria may lack quotes, the text may contain extra spaces, or the numbers in the sum range may be stored as text."
---
SUMIF adds the values that meet one condition. The pattern is **=SUMIF(range,criteria,sum_range)**, such as **=SUMIF(B2:B6,"North",D2:D6)**. For several conditions, use **SUMIFS** in Excel, where the sum range comes first: **=SUMIFS(D2:D6,B2:B6,"North",C2:C6,"Hardware")**. SUMIFS adds a row only when all conditions are true.

Both functions are in Excel for Microsoft 365, Excel for the web and Excel 2016 to 2024.

## Data used in the examples

| | A | B | C | D |
|---|---|---|---|---|
| 1 | Date | Region | Category | Amount |
| 2 | 2026-01-05 | North | Hardware | 500 |
| 3 | 2026-01-18 | South | Software | 300 |
| 4 | 2026-02-02 | North | Software | 200 |
| 5 | 2026-02-20 | East | Hardware | 700 |
| 6 | 2026-03-03 | North | Hardware | 100 |

## SUMIF: one condition

The syntax is `SUMIF(range, criteria, [sum_range])`.

| Goal | Formula | Result |
|---|---|---|
| Sales in the North | `=SUMIF(B2:B6,"North",D2:D6)` | 800 |
| Amounts above 250 | `=SUMIF(D2:D6,">250")` | 1500 |
| Categories ending in "ware" | `=SUMIF(C2:C6,"*ware",D2:D6)` | 1800 |
| Regions starting with N | `=SUMIF(B2:B6,"N*",D2:D6)` | 800 |

In the second formula there is no sum range, so Excel adds the cells it tests.

## SUMIFS: several conditions

The syntax is `SUMIFS(sum_range, criteria_range1, criteria1, [criteria_range2, criteria2], ...)`.

| Goal | Formula | Result |
|---|---|---|
| North hardware | `=SUMIFS(D2:D6,B2:B6,"North",C2:C6,"Hardware")` | 600 |
| North, amount of 200 or more | `=SUMIFS(D2:D6,B2:B6,"North",D2:D6,">=200")` | 700 |
| February 2026 | `=SUMIFS(D2:D6,A2:A6,">="&DATE(2026,2,1),A2:A6,"<="&DATE(2026,2,28))` | 900 |

The date formula needs real dates in column A, not text that looks like a date. If the cells also contain times, use `"<"&DATE(2026,3,1)` as the upper limit, so the last day is counted in full.

## Put the condition in a cell

If F1 holds a region name, write `=SUMIF(B2:B6,F1,D2:D6)`. For a limit such as "at least the value in G1", join the operator and the cell: `=SUMIF(D2:D6,">="&G1)`. With 500 in G1, the result is **1200**.

Before you copy such formulas down, fix the data ranges with dollar signs, for example `$B$2:$B$6`.

## OR conditions

SUMIFS means AND. To add North and East together, add two formulas:

`=SUMIF(B2:B6,"North",D2:D6)+SUMIF(B2:B6,"East",D2:D6)`

The result is **1500**.

## SUMIF and SUMIFS compared

| | SUMIF | SUMIFS |
|---|---|---|
| Conditions | 1 | Up to 127 pairs |
| Sum range | Last, optional | First, required |
| Range sizes | Should match | Must match |

Moving a formula from one function to the other is a common source of errors, because the sum range changes position.

## Exclude values

To add everything except one group, use the "not equal" operator: `=SUMIF(B2:B6,"<>North",D2:D6)` returns **1000**, the South and East amounts. In SUMIFS, you can exclude two groups with two conditions on the same column: `=SUMIFS(D2:D6,B2:B6,"<>North",B2:B6,"<>East")` returns **300**.

## Build a summary by region

Type North, South and East in F2:F4. In G2, enter `=SUMIF($B$2:$B$6,F2,$D$2:$D$6)` and copy it down. The results are **800**, **300** and **700**. Together they give 1800, the same as `=SUM(D2:D6)`. If the parts don't add up to the total, a region is missing from your list or spelled differently in the data.

## Fix wrong totals and errors

- **0 or too low.** Put text in quotes. Look for extra spaces. Check that the amounts are numbers, not text.
- **#VALUE! in SUMIFS.** A criteria range has a different size from the sum range.
- **#VALUE! with another file.** The formula refers to a closed workbook. Open that workbook.
- **Odd totals with SUMIF.** If the sum range has another size than the tested range, Excel does not stop. It starts at the first cell of the sum range and uses the shape of the tested range. Keep both the same, such as B2:B6 and D2:D6.
- **Matching a real asterisk or question mark.** Put a tilde (`~`) before it.
- **Very long text.** SUMIF gives wrong results when it matches strings longer than 255 characters.

## Common mistakes

- Writing `">G1"` with the cell inside the quotes. Use `">"&G1`.
- Including the cell that holds the formula in its own range, which creates a circular reference.

## Related tasks

To count matching rows instead of adding them, use [COUNTIF and COUNTIFS](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-countif-and-countifs-excel/). For totals across many regions and categories at once, try a [pivot table](https://www.m365.fm/community/u/mirko-p/blog/how-to-create-a-pivot-table-in-excel/). A [drop-down list](https://www.m365.fm/community/u/mirko-p/blog/how-to-create-drop-down-list-excel/) in the criteria cell helps you avoid typing errors.

## Sources

- [SUMIF function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/sumif-function)
- [SUMIFS function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/sumifs-function)
- [Correct a #VALUE! error in SUMIF and SUMIFS (Microsoft Support)](https://support.microsoft.com/en-us/excel/how-to-correct-a-value-error-in-the-sumif-sumifs-function)
