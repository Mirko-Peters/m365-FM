---
title: "Excel Circular Reference: How to Find and Fix It"
summary: "Find a circular reference in Excel with Formulas, Error Checking, Circular References, fix the loop, or allow iterative calculation when you need it."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "A circular reference is a formula that depends on its own cell, directly or through other cells."
  - "Find it with Formulas, Error Checking, Circular References on Excel for Windows and Mac."
  - "Trace Precedents and Trace Dependents show how a loop runs through several cells."
  - "Allow loops only on purpose with iterative calculation, which stops after 100 iterations by default."
faq:
  - q: "What is a circular reference in Excel?"
    a: "A formula that needs its own result. It refers to its own cell directly, such as =A1+1 typed in A1, or through other cells."
  - q: "Why is Circular References greyed out in Excel?"
    a: "First select a worksheet cell, because the command can be disabled when no cell is selected. If the status bar shows Circular References without an address, the loop is on another sheet, so switch sheets and try again."
  - q: "Should I turn on iterative calculation?"
    a: "Only if your model needs a loop on purpose. For most worksheets, keep it off so that Excel warns you about mistakes."
---
Excel lists circular references under **Formulas** > **Error Checking** > **Circular References**. Click the listed cell, then change its formula so it no longer points back to itself. Repeat until **Circular References** disappears from the status bar. This works in Excel for Windows and Mac.

## What a circular reference is

A formula is circular when it needs its own result. Two examples:

- **Direct:** cell A4 contains `=SUM(A1:A4)`. The total includes itself.
- **Indirect:** B1 contains `=C1*2` and C1 contains `=B1+5`. Each needs the other.

The correct formula for the first example is `=SUM(A1:A3)`. With 2, 3 and 4 in A1 to A3, it returns 9.

Excel shows a warning the first time it finds a loop in a session. Later loops may not trigger it again, so do not rely on this warning. After you close it, the cell may show 0 or the last value it had.

## Find the loop

1. Open the **Formulas** tab.
2. Select the arrow next to **Error Checking**.
3. Point to **Circular References** and select a cell in the list.
4. Read the formula in the formula bar.

The status bar at the bottom also helps. It shows **Circular References** with one cell address. If the loop is on another sheet, it shows the text without an address. Switch sheets and check each one.

## Follow a longer loop

When several cells form the loop, the first cell in the list is only one link.

1. Select the cell.
2. On the **Formulas** tab, select **Trace Precedents** to see which cells feed it.
3. Select **Trace Dependents** to see which cells use it.
4. Follow the arrows until they come back to the start.

Press **Ctrl+G** (**Control+G** on Mac) to jump to a referenced cell. Remove the arrows afterwards with **Remove Arrows** on the same tab.

## Fix the common causes

| Cause | Example | Fix |
|---|---|---|
| Total includes its own cell | `=SUM(B2:B10)` in B10 | Change to `=SUM(B2:B9)` |
| Full column used in the same column | `=SUM(C:C)` in column C | Use a fixed range |
| Two cells depend on each other | Price needs total, total needs price | Enter one of them as a value |
| Fee calculated on the total that includes the fee | Fee = 10% of price plus fee | Rewrite the formula without the loop |

For the last case: the price is 90 and the fee is 10% of the final total. The loop says `Total = Price + 0.1 * Total`. Solving it gives `Total = Price / 0.9`. So `=90/0.9` returns 100, and the fee of 10 is 10% of 100. No loop is needed.

## Allow a loop on purpose

Some financial models need iteration, which means that Excel repeats the calculation. Changing this option affects all open workbooks. It also makes a loop that you created by mistake easy to miss, so keep it off for normal worksheets.

To allow iteration:

1. **Windows:** **File** > **Options** > **Formulas**. Select **Enable iterative calculation**.
2. **Mac:** **Excel** > **Preferences** > **Calculation**. Select **Use iterative calculation**.
3. Set **Maximum Iterations** and **Maximum Change**.

By default, Excel stops after 100 iterations, or earlier when values change by less than 0.001. The result can therefore be an approximation that depends on these limits. In the fee example above, iteration also ends at about 100. The loop `=C1*2` and `=B1+5` never settles, because its values grow with each round.

## Excel for the web and mobile

The web version has limited tools for this. For iPad, iPhone and Android, open the file in the desktop app to trace and correct the loop.

## If it doesn't work

- The list is empty but results are old: check the calculation mode. See [formulas not calculating](https://www.m365.fm/community/u/mirko-p/blog/excel-formulas-not-calculating-fix/).
- The loop returns after you save: in general experience, it can come from named ranges, hidden rows or hidden sheets.
- The loop involves another workbook: open all linked files and check again.
- You see an error code instead: see [#VALUE!, #N/A and #REF! explained](https://www.m365.fm/community/u/mirko-p/blog/excel-value-na-ref-errors-explained/).

## Common mistakes

- Turning on iterative calculation only to stop the warning.
- Ignoring a 0 result. It can be a loop, not a real zero.

## Sources

- [Remove or allow a circular reference in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/remove-or-allow-a-circular-reference-in-excel)
- [Display the relationships between formulas and cells (Microsoft Support)](https://support.microsoft.com/en-us/office/display-the-relationships-between-formulas-and-cells-a59bef2b-3701-46bf-8ff1-d3518771d507)
- [Change formula recalculation, iteration, or precision (Microsoft Support)](https://support.microsoft.com/en-us/excel/change-formula-recalculation-iteration-or-precision-in-excel)
