---
title: "Excel Formulas Not Calculating? How to Fix It"
summary: "Excel formulas not calculating or updating? Set calculation to Automatic, turn off Show Formulas and convert text-formatted cells. Steps and shortcuts."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "If results do not update, set Formulas, Calculation Options to Automatic."
  - "If cells show the formula instead of the result, turn off Show Formulas or change the cell format from Text to General."
  - "F9 recalculates changed formulas in all open workbooks; Ctrl+Alt+F9 recalculates all formulas."
  - "The calculation mode applies to all open workbooks, so one file can switch the others to Manual."
faq:
  - q: "Why does Excel keep switching back to manual calculation?"
    a: "Excel takes the mode from the first workbook you open and uses it for all others. If that file was saved in Manual mode, every file follows. Open it, set Automatic and save it."
  - q: "Why does Excel show the formula instead of the result?"
    a: "Show Formulas is switched on, or the cell is formatted as Text. Turn off Show Formulas on the Formulas tab. For a text cell, set the format to General, then press F2 and Enter."
  - q: "How do I force Excel to recalculate?"
    a: "Press F9 to recalculate changed formulas in all open workbooks. Shift+F9 does the active sheet only. Ctrl+Alt+F9 recalculates all formulas in all open workbooks."
---
When Excel formulas do not calculate, go to **Formulas** > **Calculation Options** and choose **Automatic**. If a cell shows the formula instead of a result, turn off **Show Formulas**, or set the cell format from Text to **General**, then press **F2** and **Enter**.

| What you see | Likely cause | Fix |
|---|---|---|
| Old results that do not change | Manual calculation | Set Automatic |
| Formulas in every cell | Show Formulas is on | Turn it off |
| Formula text in a few cells | Cells formatted as Text | Change to General, re-enter |
| A warning about a loop | Circular reference | Remove the loop |

These steps are for Excel desktop on Windows.

## Set calculation to Automatic

1. Open the **Formulas** tab.
2. In the **Calculation** group, select **Calculation Options**.
3. Choose **Automatic**.

The same setting is under **File** > **Options** > **Formulas** > **Workbook Calculation**. There is also a **Partial** setting, called **Automatic except for data tables** in some places. It recalculates everything except data tables. Choose **Automatic** if only your data tables show old results.

### Why the setting changes by itself

Excel uses one calculation mode for all open workbooks. It takes the mode from the first workbook you open. If that file was saved in Manual mode, the files you open afterwards use Manual too. Set it back to Automatic, then save the file that carried the Manual setting. A file also stores the mode that is active when you save it.

## Force a recalculation

| Shortcut | What it does |
|---|---|
| **F9** | Recalculates changed formulas and their dependents in all open workbooks |
| **Shift+F9** | Same, for the active sheet only |
| **Ctrl+Alt+F9** | Recalculates all formulas in all open workbooks |
| **Ctrl+Shift+Alt+F9** | Rechecks dependencies, then recalculates everything |

Use these shortcuts to update results in Manual mode. The **Calculate Now** button on the Formulas tab does a similar job.

## Turn off Show Formulas

If many cells show formulas such as `=A2*B2`:

1. Go to the **Formulas** tab.
2. In **Formula Auditing**, select **Show Formulas** to switch it off.

The shortcut is **Ctrl+`** (the key above Tab on many keyboards).

## Fix cells formatted as Text

A cell formatted as Text displays what you type, including formulas.

**One cell:**

1. Select the cell and press **Ctrl+1**.
2. Choose **General** and select **OK**.
3. Press **F2**, then **Enter**.

**A whole column:**

1. Select the column.
2. Apply the **General** number format.
3. Go to **Data** > **Text to Columns** > **Finish**.

Example: A2 holds 12 and B2 holds 3. After the fix, `=A2*B2` shows 36 instead of the formula text.

## Check the separators

Excel uses a comma or a semicolon between arguments, depending on your system locale and Excel settings. `=SUM(A2,B2)` works on one computer, while another needs `=SUM(A2;B2)`. If you copied a formula from a website and Excel rejects it, try the other separator.

## Check for a circular reference

A formula that refers back to its own cell, directly or through other cells, can show 0 or an old value. Look for **Circular References** in the status bar, then follow our guide to [find and fix a circular reference](https://www.m365.fm/community/u/mirko-p/blog/excel-circular-reference-how-to-find-and-fix/).

## Numbers that are really text

The calculation can be correct and still look wrong. SUM ignores text in cells, so if A2 holds 5 and A3 holds the text `7`, `=SUM(A2:A3)` returns 5. Test with `=ISTEXT(A3)`. TRUE means the value is text. Select the column and use **Data** > **Text to Columns** > **Finish** after you set a number format.

## If it doesn't work

- The result is an error code: see [#VALUE!, #N/A and #REF! explained](https://www.m365.fm/community/u/mirko-p/blog/excel-value-na-ref-errors-explained/).
- A copied formula gives the same wrong result in each row. Check the dollar signs, because they keep a reference fixed.
- The file is very large. Calculation may still be running, so watch the status bar.
- The formula links to a closed workbook. Open the source file and recalculate.

## Common mistakes

- Pressing F9 repeatedly instead of switching back to Automatic.
- Changing the format to General without pressing F2 and Enter.

## Sources

- [Change formula recalculation, iteration, or precision (Microsoft Support)](https://support.microsoft.com/en-us/excel/change-formula-recalculation-iteration-or-precision-in-excel)
- [How to avoid broken formulas in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/how-to-avoid-broken-formulas-in-excel)
- [How Excel determines the current mode of calculation (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/microsoft-365-apps/excel/current-mode-of-calculation)
- [Remove or allow a circular reference (Microsoft Support)](https://support.microsoft.com/en-us/excel/remove-or-allow-a-circular-reference-in-excel)
