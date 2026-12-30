---
title: "Excel Absolute Reference: What the $ Dollar Sign Does"
summary: "What the dollar sign in Excel means: lock a cell, row or column in a formula with F4, with copy examples for relative, absolute and mixed references."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "A dollar sign fixes the column or row that follows it when you copy a formula."
  - "$B$1 is absolute, B$1 fixes the row, $B1 fixes the column and B1 is relative."
  - "Select a reference in the formula bar and press F4 to cycle through the types."
  - "Use an absolute reference for rates and other single values that many rows share."
faq:
  - q: "What does the $ sign mean in an Excel formula?"
    a: "It locks part of a cell reference. When you copy the formula, the part with the dollar sign stays the same."
  - q: "What is the F4 shortcut for absolute references on a Mac?"
    a: "Press Command+T in Excel for Mac. Each press moves the selected reference to the next type, just like F4 on Windows."
  - q: "Why does my copied formula show wrong results or zeros?"
    a: "A reference that should stay fixed probably moved. Add dollar signs to that reference, for example $B$1, and copy the formula again."
---
A dollar sign locks part of a cell reference when you copy an Excel formula. **$B$1** always points to B1. To add the signs, select the reference in the formula bar and press **F4** (**Command+T** on a Mac). Press it again to switch between the absolute, mixed and relative forms.

The sign has nothing to do with currency. It only controls what changes when a formula is copied or filled.

## The four reference types

| Reference | Column | Row | Copied two rows down and two columns right |
|---|---|---|---|
| A1 | moves | moves | C3 |
| $A$1 | fixed | fixed | $A$1 |
| A$1 | moves | fixed | C$1 |
| $A1 | fixed | moves | $A3 |

A normal reference like A1 is relative. Excel remembers its position compared with the formula cell, so it shifts as you copy.

## Example: one tax rate for many rows

B1 holds the tax rate 19%. A3 to A5 hold the net prices 100, 200 and 50.

1. In B3, enter `=A3*$B$1`.
2. Copy B3 down to B5.

Results: B3 shows 19, B4 shows 38 and B5 shows 9.5. In B4 the formula reads `=A4*$B$1`. The price reference moved down, and the rate reference stayed the same.

Without the dollar signs, B4 would read `=A4*B2`. B2 is empty, so the result would be 0. This is the typical sign of a missing dollar sign: the first row is right and the rows below are wrong.

## Example: a multiplication table with mixed references

Put 1, 2 and 3 in B1 to D1, and 1, 2 and 3 in A2 to A4. In B2 enter `=$A2*B$1` and copy it across to D and down to row 4.

- `$A2` always reads column A, but follows the row.
- `B$1` always reads row 1, but follows the column.

D4 then reads `=$A4*D$1` and returns 9. C3 reads `=$A3*C$1` and returns 4.

## Add dollar signs with F4

1. Select the cell with the formula.
2. In the formula bar, click into or select the reference.
3. Press **F4**. Each press moves to the next type.

On a Mac, press **Command+T** instead. In general experience, some laptops need **Fn+F4**. You can always type the `$` yourself.

## Use it in ranges and lookups

In a lookup, the table should stay fixed while the lookup value moves. For example, `=VLOOKUP(A2,$F$2:$G$10,2,FALSE)` keeps the same table range when you copy it down. Our [VLOOKUP guide](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-vlookup-in-excel/) explains the arguments.

In a running total, only the start of the range is fixed. In C2 enter `=SUM($B$2:B2)` and copy down. With 5, 10 and 15 in B2 to B4, column C shows 5, 15 and 30.

## Copy to other sheets

A reference to another sheet looks like `=Sheet2!B2`. Sheet names with spaces or other non-alphabetic characters need single quotes, such as `='Price List'!$B$2`. The dollar signs work the same way after the exclamation point.

## A name instead of dollar signs

You can give a cell a name, such as TaxRate, in the Name Box next to the formula bar. Then `=A3*TaxRate` copies down without any dollar signs. A clear name also makes the formula easier to read.

## Where absolute references matter

[Conditional formatting](https://www.m365.fm/community/u/mirko-p/blog/conditional-formatting-excel-rules/) formulas use the same rules. A rule such as `=$C2="Done"` applies to whole rows, because the column is fixed and the row moves.

## If it doesn't work

- F4 does nothing: make sure you are editing the formula and the cursor is in a reference. Try **Fn+F4**.
- Copied results do not change at all: you may have fixed both parts of a reference that should move.
- The formulas show as text or keep old values: see [formulas not calculating](https://www.m365.fm/community/u/mirko-p/blog/excel-formulas-not-calculating-fix/).
- Errors such as #REF! after copying: in general experience, the reference moved past the edge of the sheet. Lock it.

## Common mistakes

- Fixing the row when you meant the column. The sign locks the part that follows it.
- Typing the rate into each formula. A single cell with an absolute reference is easier to update.

## Sources

- [Switch between relative, absolute, and mixed references (Microsoft Support)](https://support.microsoft.com/en-us/Excel/switch-between-relative-absolute-and-mixed-references)
- [Switch between relative and absolute references, Mac (Microsoft Support)](https://support.microsoft.com/en-us/excel/switch-between-relative-and-absolute-references)
- [Create or change a cell reference (Microsoft Support)](https://support.microsoft.com/en-us/excel/create-or-change-a-cell-reference)
