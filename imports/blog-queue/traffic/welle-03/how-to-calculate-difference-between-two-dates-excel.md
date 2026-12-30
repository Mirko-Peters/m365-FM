---
title: "Calculate the Difference Between Two Dates in Excel"
summary: "Days between two dates in Excel: =B2-A2. Use DATEDIF for months and years and NETWORKDAYS for working days, with examples and error fixes."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "For days between two dates, subtract the earlier date from the later one: =B2-A2."
  - "DATEDIF returns complete years, months or days. The start date must come first."
  - "NETWORKDAYS counts working days from Monday to Friday and can skip a holiday list."
  - "Avoid the DATEDIF unit md. Microsoft warns that it can return a negative number, zero or a wrong result."
  - "If the result looks like a date, change the cell format to General."
faq:
  - q: "How do I calculate the number of days between two dates in Excel?"
    a: "Put the start date in A2 and the end date in B2, then enter =B2-A2. Format the result cell as General or Number. From 10 March 2026 to 25 August 2026 the result is 168 days."
  - q: "How do I calculate months or years between two dates?"
    a: "Use DATEDIF with the start date first. =DATEDIF(A2,B2,\"m\") returns complete months and =DATEDIF(A2,B2,\"y\") returns complete years. Partial months or years are not counted."
  - q: "How do I count only working days?"
    a: "Use =NETWORKDAYS(A2,B2). It counts Monday to Friday and includes both the start and end date. Add a range of holiday dates as a third argument to leave them out."
---
Subtract the start date from the end date to get the number of days between two dates in Excel. With the start date in A2 and the end date in B2, enter **=B2-A2**. Format the result cell as **General** if it shows a date. For complete months or years use **=DATEDIF(A2,B2,"m")** or **"y"**. For working days use **=NETWORKDAYS(A2,B2)**.

## Days and weeks

Excel stores dates as serial numbers, so you can subtract them.

1. Type the start date in A2 and the end date in B2.
2. In C2, enter `=B2-A2`.
3. If C2 shows a date, set its number format to **General**.

For 10 March 2026 to 25 August 2026, the result is 168. For weeks, divide by 7: `=(B2-A2)/7` returns 24.

If you swap the two dates, the result is negative: `=A2-B2` returns -168. For the number of days in either order, use `=ABS(B2-A2)`.

The count does not include the start day. If both days should count, add 1: `=B2-A2+1` returns 169.

## Months and years with DATEDIF

The syntax is `=DATEDIF(start_date,end_date,unit)`.

| Unit | Returns |
| --- | --- |
| "y" | Complete years |
| "m" | Complete months |
| "d" | Days |
| "ym" | Months left over after full years |
| "yd" | Days, ignoring the years |

With the dates above, `=DATEDIF(A2,B2,"m")` returns 5 and `=DATEDIF(A2,B2,"y")` returns 0.

Microsoft keeps DATEDIF for older Lotus workbooks and warns that it can calculate incorrectly in some cases. Check important results by hand. It also advises against the unit "md" (days left over after full months), because the result can be negative, zero or inaccurate.

## Years, months and days together

For an age or a contract length, combine the parts. With A2 = 10 March 2024 and B2 = 25 August 2026:

- Years: `=DATEDIF(A2,B2,"y")` returns 2.
- Remaining months: `=DATEDIF(A2,B2,"ym")` returns 5.
- Remaining days: `=B2-EDATE(A2,DATEDIF(A2,B2,"m"))` returns 15.

The last formula moves the start date forward by the complete months and subtracts that from the end date. It avoids "md". If it shows a date instead of a number, set the cell format to **General**. Dates near the end of a month can be counted differently by different methods, so test them.

To show one text:

`=DATEDIF(A2,B2,"y")&" years, "&DATEDIF(A2,B2,"ym")&" months, "&(B2-EDATE(A2,DATEDIF(A2,B2,"m")))&" days"`

## Working days with NETWORKDAYS

`=NETWORKDAYS(A2,B2)` counts Monday to Friday and includes both end dates. For 10 March 2026 to 25 August 2026 it returns 121.

To exclude holidays, list them in a range and add it: `=NETWORKDAYS(A2,B2,E2:E10)`. If the only holiday in the list is 1 May 2026, a Friday, the result is 120.

If your weekend is not Saturday and Sunday, use **NETWORKDAYS.INTL**. Its third argument sets the weekend days, and holidays move to the fourth.

## Days until or since today

Use TODAY in place of one date:

- Days left until the date in B2: `=B2-TODAY()`
- Days since the date in A2: `=TODAY()-A2`

The result changes each day. To color dates that are close or overdue, use a [conditional formatting rule](https://www.m365.fm/community/u/mirko-p/blog/conditional-formatting-excel-rules/).

## Times as well as dates

Subtracting two date and time values gives days with a fraction. To show the total as hours, format the result with the custom format `[h]:mm`. From 10 March 2026 08:00 to 11 March 2026 09:00, the result shows as 25:00. The square brackets keep hours above 24 in the total.

## Which formula to use

| Question | Formula |
| --- | --- |
| How many days passed? | =B2-A2 |
| How many full months or years? | =DATEDIF(A2,B2,"m") or "y" |
| How many working days? | =NETWORKDAYS(A2,B2) |
| How many days are left from today? | =B2-TODAY() |

To apply a formula to a whole list, enter it in the first row and drag the fill handle down.

## If it doesn't work

- **#NUM! from DATEDIF.** The start date is later than the end date. Swap them.
- **#VALUE!.** One cell holds text that looks like a date. NETWORKDAYS expects real dates. Re-enter it or build it with `=DATE(2026,3,10)`.
- **The result is a strange date.** Change the cell format to General.
- **##### in the cell.** The column is too narrow, or a cell with a date or time format holds a negative result. Widen the column, check the order of the dates, or set the format to General.
- **The number doesn't update.** Check [why formulas don't calculate](https://www.m365.fm/community/u/mirko-p/blog/excel-formulas-not-calculating-fix/).

## Common mistakes

- Typing dates in a format your system doesn't read as a date. In general experience, they stay text.
- Forgetting that NETWORKDAYS counts the start day and subtraction does not.

## Sources

- [Calculate the difference between two dates (Microsoft Support)](https://support.microsoft.com/en-us/excel/get-started/calculate-the-difference-between-two-dates)
- [DATEDIF function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/datedif-function)
- [NETWORKDAYS function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/networkdays-function)
- [EDATE function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/edate-function)
- [How to correct a ##### error (Microsoft Support)](https://support.microsoft.com/en-us/excel/how-to-correct-a-error)
