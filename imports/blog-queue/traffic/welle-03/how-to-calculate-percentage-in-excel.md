---
title: "How to Calculate Percentage in Excel (With Formulas)"
summary: "Calculate a percentage in Excel with =part/total and Percent Style. Formulas for percentage change, increase, decrease, tax and the original price."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "Percentage of a total: enter =part/total, then apply Percent Style. Do not multiply by 100."
  - "Percentage change: =(new-old)/old. A negative result is a decrease."
  - "Increase by a percentage with =value*(1+rate), decrease with =value*(1-rate)."
  - "Find the original price before a discount with =sale price/(1-discount)."
  - "Formatting an existing 10 as a percentage shows 1000%, because Excel multiplies the value by 100."
faq:
  - q: "What is the formula for percentage in Excel?"
    a: "Divide the part by the total, for example =B2/C2, and format the cell with Percent Style. If 42 of 50 answers are correct, =42/50 gives 0.84, which shows as 84%."
  - q: "How do I calculate percentage change in Excel?"
    a: "Use =(new value - old value) / old value and format the cell as a percentage. For a rise from 80 to 92, =(92-80)/80 gives 15%. A negative result means the value fell."
  - q: "Why does Excel show 1000% instead of 10%?"
    a: "The cell already held the number 10 when you applied the percentage format. Excel shows the value times 100. Enter 0.1 or =10/100 first, or format the empty cell and then type 10."
---
Divide the part by the total to calculate a percentage in Excel, for example **=B2/C2**. Then select **Percent Style** on the **Home** tab. You don't need to multiply by 100, because the percent format does that for you. For 42 correct answers out of 50, **=42/50** shows 84%.

## Percentage of a total

1. Put the part in B2 and the total in C2.
2. In D2, enter `=B2/C2`.
3. Select D2 and select **Percent Style** on the **Home** tab, or press **Ctrl+Shift+%**.
4. Use **Increase Decimal** if you need more digits.

The shortcut applies a format without decimal places, so 6.75% would show as 7% until you add decimals.

If all rows share one total, such as a sum in B10, lock that reference: `=B2/$B$10`. The dollar signs stop the total from moving when you copy the formula down. Our guide to [absolute references and the dollar sign](https://www.m365.fm/community/u/mirko-p/blog/excel-absolute-reference-dollar-sign-explained/) explains this in detail.

## Percentage change between two numbers

Subtract the old value from the new value and divide by the old value:

`=(new-old)/old`

With the old value in A2 and the new value in B2, enter `=(B2-A2)/A2`.

| Old | New | Formula result |
| --- | --- | --- |
| 80 | 92 | 15% |
| 80 | 68 | -15% |
| 2342 | 2500 | 6.75% |

A minus sign means a decrease. The brackets matter. Without them, Excel divides first and then subtracts.

## Increase or decrease a number by a percentage

To add or remove a percentage, multiply by one plus or one minus the rate.

- Increase 80 by 20%: `=80*(1+20%)` returns 96.
- Decrease 80 by 20%: `=80*(1-20%)` returns 64.

If the rate is in B2 and the value in A2, use `=A2*(1+B2)` or `=A2*(1-B2)`. A change of the rate in B2 then updates every result.

## Find the amount, or the original value

**Amount from a percentage.** For 8.9% sales tax on an 800-dollar computer, `=800*0.089` returns 71.20.

**Original price before a discount.** If an item costs 30 dollars after 25% off, divide by the share you still pay: `=30/(1-25%)` returns 40. A common error is to add 25% to 30, which gives 37.50 and is wrong.

**Which formula do I need?**

| You want | Formula |
| --- | --- |
| Part as a share of a total | =part/total |
| Change from old to new | =(new-old)/old |
| Value plus a percentage | =value*(1+rate) |
| Value minus a percentage | =value*(1-rate) |
| Original value before a discount | =price/(1-rate) |

## Percent format traps

Excel stores 10% as 0.1. The format only changes what you see.

- If a cell already contains 10 and you apply the percentage format, it shows 1000%. Calculate the decimal first, for example `=10/100`, then format.
- If you format an empty cell first and then type 10, Excel shows 10%.

For more decimal places on Windows, open the dialog with the small launcher next to **Number** on the **Home** tab, choose **Percentage** and set **Decimal places**. On a Mac, open the number format list and choose **More Number Formats**.

## If it doesn't work

- **The result is #DIV/0!.** The total or old value is zero or empty. Test it first: `=IF(C2,B2/C2,"")`. This leaves the cell blank when C2 is zero or empty.
- **The result shows 0.84, not 84%.** The formula is right. Apply **Percent Style**.
- **The result is 8400%.** You multiplied by 100 and also formatted as percent. Remove the `*100`.
- **The formula shows as text.** In general experience, the cell was formatted as Text. Set it to **General** and enter the formula again.

To highlight results below a target, for example red for a negative change, add a [conditional formatting rule](https://www.m365.fm/community/u/mirko-p/blog/conditional-formatting-excel-rules/).

## Common mistakes

- Dividing the change by the new value. Percentage change uses the old value.
- Mixing up percent and percentage points. A rise from 10% to 12% is 2 percentage points, but a change of 20%.
- Using the change formula when the old value is negative. The sign of the result is then misleading. From -50 to 50 it returns -200%, although the value rose.
- Averaging percentages that come from totals of very different size. Add up the parts and the totals first, then divide.

## Sources

- [Calculate percentages (Microsoft Support)](https://support.microsoft.com/en-us/excel/calculate-percentages)
- [Format numbers as percentages in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/format-numbers-as-percentages-in-excel)
- [Keyboard shortcuts in Excel (Microsoft Support)](https://support.microsoft.com/en-us/accessibility/excel/keyboard-shortcuts-in-excel)
- [How to correct a #DIV/0! error (Microsoft Support)](https://support.microsoft.com/en-us/excel/how-to-correct-a-div-0-error)
