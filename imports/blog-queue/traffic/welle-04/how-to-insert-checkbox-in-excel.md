---
title: "How to Insert a Checkbox in Excel (and Count Them)"
summary: "Insert a checkbox in Excel with Insert, Checkbox. Learn how to check and remove boxes, count checked boxes and strike through finished tasks."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel, conditional-formatting]
keypoints:
  - "Select the cells and choose Insert, Checkbox in Excel for Microsoft 365 or Excel for the web."
  - "A checked box has the value TRUE and an unchecked box has the value FALSE."
  - "Count checked boxes with =COUNTIF(range,TRUE)."
  - "In versions without the Checkbox button, use a Form Controls check box from the Developer tab."
faq:
  - q: "Why is there no Checkbox button on my Insert tab?"
    a: "Microsoft lists the in-cell checkbox for Excel for Microsoft 365 on Windows and Mac and for Excel for the web, not for Excel 2024, 2021 or 2019. Update your Microsoft 365 apps, or use a Form Controls check box."
  - q: "How do I remove checkboxes in Excel?"
    a: "Select the cells and press Delete. Unchecked boxes are removed at once. Checked boxes are unchecked first, so press Delete again to remove them."
  - q: "How do I count checked boxes?"
    a: "Use =COUNTIF(B2:B10,TRUE). A checked box counts as TRUE and an unchecked box as FALSE."
---
Select the cells where you want a checkbox, then choose **Insert** > **Checkbox**. Click a box to check it, or select it and press **Spacebar**. This works in Excel for Microsoft 365 on Windows and Mac, and in Excel for the web. One-time purchase versions such as Excel 2021 use a Form Controls check box instead.

## Insert checkboxes in cells

1. Select the range, for example B2:B6.
2. Open the **Insert** tab.
3. Select **Checkbox**.

The boxes are part of the cells. A checked box has the value **TRUE** and an unchecked box has the value **FALSE**. Other formulas can use these values.

## Check, uncheck and remove

- Click a box to switch it.
- Select one or more cells and press **Spacebar** to switch them all.
- Select the cells and press **Delete**. If all boxes are unchecked, they are removed. If some are checked, the first press unchecks them and a second press removes them.
- To keep TRUE and FALSE but remove the boxes, select the cells and choose **Home** > **Clear** > **Clear Formats**. This also removes other formatting.

## Count checked boxes

With tasks in A2:A6 and boxes in B2:B6:

| Goal | Formula |
|---|---|
| Count checked | `=COUNTIF(B2:B6,TRUE)` |
| Count unchecked | `=COUNTIF(B2:B6,FALSE)` |
| Share done | `=COUNTIF(B2:B6,TRUE)/ROWS(B2:B6)` |

Example: three boxes are checked and two are not. The formulas return 3, 2 and 0.6. Format the last cell as a percentage to show 60%.

To sum amounts only for checked rows, with values in C2:C6, use `=SUMIF(B2:B6,TRUE,C2:C6)`. If C2 to C6 hold 10, 20, 30, 40 and 50 and the boxes in rows 2, 3 and 4 are checked, the result is 60.

## Strike through finished tasks

1. Select the task cells A2:A6.
2. Select **Home** > **Conditional Formatting** > **Manage Rules** > **New Rule**.
3. Choose **Use a formula to determine which cells to format**.
4. Enter `=$B2=TRUE`.
5. Select **Format**, check **Strikethrough** on the font settings and confirm.

The dollar sign fixes column B, so every row looks at its own box. Read more about [conditional formatting rules](https://www.m365.fm/community/u/mirko-p/blog/conditional-formatting-excel-rules/).

## Older versions: Form Controls check box

If you do not see **Checkbox** on the Insert tab, use the classic control. First show the Developer tab in Excel for Windows:

1. Select **File** > **Options** > **Customize Ribbon**.
2. Under **Main Tabs**, check **Developer** and select **OK**.

Then add the box:

1. Select **Developer** > **Insert**.
2. Under **Form Controls**, pick the check box icon.
3. Click the sheet where you want it.
4. Right-click the box and choose **Format Control**.
5. On the **Control** tab, type a cell address in **Cell link**.

In general experience, the linked cell then shows TRUE or FALSE. These controls float above the cells, so you set a link for each one. You can add only one at a time, but you can copy and paste them. To delete one, right-click it and press **Delete**.

## Which one to use

| Feature | Insert, Checkbox | Form Controls |
|---|---|---|
| Where the box sits | In the cell | Floating object |
| Value | In the same cell | In a linked cell |
| Setup for 100 rows | One action | One link per box |

Use the in-cell checkbox when you can. Its value is in the cell, so you can use the [FILTER function](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-filter-function-excel/) to show only open tasks.

## If it doesn't work

- No Checkbox button: update Office, or use the Form Controls method.
- Someone opens the file in an older Excel version: in general experience, they may see TRUE and FALSE instead of boxes. Test the file with them first.

## Common mistakes

- Using a symbol such as a check mark character and expecting it to calculate. It is only text.
- Writing `"TRUE"` with quotation marks in the conditional formatting rule.

## Sources

- [Using check boxes in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/using-check-boxes-in-excel)
- [Form controls (Microsoft Support)](https://support.microsoft.com/en-us/excel/form-controls)
- [Show the Developer tab (Microsoft Support)](https://support.microsoft.com/en-gb/topic/show-the-developer-tab-e1192344-5e56-4d45-931b-e5fd9bea2d45)
- [Use conditional formatting to highlight information (Microsoft Support)](https://support.microsoft.com/en-us/excel/use-conditional-formatting-to-highlight-information-in-excel)
