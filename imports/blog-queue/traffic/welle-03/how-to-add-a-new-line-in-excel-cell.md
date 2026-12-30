---
title: "How to Add a New Line in an Excel Cell (Alt+Enter)"
summary: "How to start a new line in an Excel cell: press Alt+Enter on Windows or Control+Option+Return on Mac. Plus Wrap Text, row height and formulas."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel, excel-online]
keypoints:
  - "On Windows, double-click the cell, click where the line should break and press Alt+Enter."
  - "On a Mac, double-click the cell, click the break point and press Control+Option+Return."
  - "Wrap Text breaks long text automatically to fit the column width. It does not let you choose where the line breaks."
  - "If lines are cut off, use AutoFit Row Height. Merged cells or a fixed row height can hide text."
  - "In a formula, join text with CHAR(10) and turn on Wrap Text to see the separate lines."
faq:
  - q: "How do I go to the next line in the same Excel cell?"
    a: "Double-click the cell or select it and press F2. Click where the new line should start and press Alt+Enter on Windows. On a Mac, press Control+Option+Return. Then press Enter to finish editing."
  - q: "Why does Enter move to the next cell?"
    a: "Enter confirms what you typed and moves on. To stay in the cell and start a new line, use Alt+Enter on Windows or Control+Option+Return on a Mac while you are editing the cell."
  - q: "How do I add a line break in an Excel formula?"
    a: "Put CHAR(10) between the pieces of text, for example =A2&CHAR(10)&B2. Then select the cell and turn on Wrap Text on the Home tab so both lines show."
---
To start a new line in an Excel cell, double-click the cell, click where the line should break and press **Alt+Enter**. On a Mac, press **Control+Option+Return** instead. Then press **Enter** to finish. The text stays in one cell and shows on two or more lines.

## Add a line break while typing or editing

Plain **Enter** finishes the entry and leaves the cell. The line break shortcut keeps you inside it.

**Windows**

1. Double-click the cell, or select it and press **F2**.
2. Click the spot where the new line should start.
3. Press **Alt+Enter**.
4. Press **Enter** when you are done.

**Mac**

1. Double-click the cell.
2. Click the spot where the line should break.
3. Press **Control+Option+Return**.

You can press the shortcut more than once to add several lines, for example for an address with a name, street and city.

## Wrap Text or line break?

The two features look similar but do different jobs.

| Method | Where the line breaks | Best for |
| --- | --- | --- |
| Alt+Enter | Exactly where you press it | Addresses, short lists, labels |
| Wrap Text | Wherever the column width requires | Long sentences and notes |

To wrap automatically, select the cells, then on the **Home** tab, in the **Alignment** group, select **Wrap Text**. When you change the column width, the wrapping changes too.

## Show all lines: adjust the row height

Sometimes the break is there but you only see the first line.

1. Select the cell or range.
2. On the **Home** tab, in the **Cells** group, select **Format**.
3. Under **Cell Size**, select **AutoFit Row Height**.

You can also choose **Row Height** and type a value, or drag the bottom border of the row. Microsoft names two causes for hidden wrapped text: a fixed row height and merged cells. If you merged cells for a heading, our article on [merging cells in Excel](https://www.m365.fm/community/u/mirko-p/blog/how-to-merge-cells-in-excel/) explains the options.

## Add line breaks with a formula

If the text comes from other cells, build the break into the formula. In general experience, character code 10 is the line break, and the cell shows it only when **Wrap Text** is on. Use this formula:

`=A2&CHAR(10)&B2`

With "Anna Berg" in A2 and "Main Street 5" in B2, the result shows the name on the first line and the street on the second. Remember to turn on **Wrap Text** for the formula cell.

To join several cells and skip empty ones, use TEXTJOIN, which is available in Microsoft 365, Excel for the web and Excel 2019 or later:

`=TEXTJOIN(CHAR(10),TRUE,A2:C2)`

The first argument is the separator. TRUE tells Excel to ignore empty cells, so a missing value does not leave a blank line.

Microsoft's CHAR page notes that Excel for the web supports only some of the low character codes. Code 10 is one of them.

## Remove line breaks again

Imported data often has breaks you don't want. The SUBSTITUTE function can replace each one with a space:

`=SUBSTITUTE(A2,CHAR(10)," ")`

Copy the results and paste them as values if you want to delete the original column. To combine columns in other ways, see [how to combine two columns in Excel](https://www.m365.fm/community/u/mirko-p/blog/how-to-combine-two-columns-in-excel/).

In general experience, you can also remove breaks without a formula. Press **Ctrl+H**, click in the **Find what** box and press **Ctrl+J**. The box looks almost empty. Type a space in **Replace with** and select **Replace All**. Try it on a copy of the data first, and select only the cells you want to change.

## If it doesn't work

- **Enter jumps to the next cell.** Hold **Alt** while you press **Enter**, and make sure you are editing the cell.
- **Only one line is visible.** Turn on **Wrap Text**, then use **AutoFit Row Height**.
- **The row does not grow.** Check whether the cell is merged or the row height was set by hand.
- **The formula shows one long line.** Turn on **Wrap Text** for that cell.
- **You can't edit the cell at all.** Check whether the sheet is protected. See [how to lock cells in Excel](https://www.m365.fm/community/u/mirko-p/blog/how-to-lock-cells-in-excel/) for how protection works.

## Sources

- [Wrap text in a cell in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/wrap-text-in-a-cell-in-excel)
- [Fix data that is cut off in cells in Excel for Mac (Microsoft Support)](https://support.microsoft.com/en-us/excel/fix-data-that-is-cut-off-in-cells-in-excel-for-mac)
- [TEXTJOIN function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/textjoin-function)
- [CHAR function (Microsoft Support)](https://support.microsoft.com/en-us/office/char-function-bbd249c8-b36e-4a91-8017-1c133f9b837a)
- [SUBSTITUTE function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/substitute-function)
