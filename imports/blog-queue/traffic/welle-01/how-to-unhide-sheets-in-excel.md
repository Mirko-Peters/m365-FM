---
title: "How to Unhide Sheets in Excel (One, Many or Very Hidden)"
summary: "Unhide sheets in Excel by right-clicking a tab. Show several at once, fix a grayed-out Unhide command, and find very hidden sheets and hidden windows."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel, vba]
keypoints:
  - "Right-click any visible sheet tab, choose Unhide, select the sheet and click OK."
  - "Hold Ctrl (Command on Mac) in the Unhide dialog to select several sheets."
  - "A protected workbook structure blocks unhiding. It needs the workbook password."
  - "Very hidden sheets don't appear in the dialog. They were hidden with VBA code."
  - "If no tabs show at all, check the workbook window and the Excel display options."
faq:
  - q: "Can I unhide all sheets at once?"
    a: "Yes, if your version allows several selections in the Unhide dialog. Hold Ctrl (Command on a Mac), click each sheet and click OK. In versions that accept only one sheet, repeat the steps."
  - q: "Why is Unhide grayed out?"
    a: "Either no sheet is hidden in the normal way, or the workbook structure is protected. In the second case, unprotect the workbook with its password."
  - q: "What is a very hidden sheet?"
    a: "It is a sheet set to xlSheetVeryHidden with VBA. It is not listed in the Unhide dialog. Ask the workbook owner before you change it."
---
Right-click any visible sheet tab in Excel, choose **Unhide**, select the sheet in the list and click **OK**. The sheet is visible again. You can also go to **Home** > **Format** > **Hide & Unhide** > **Unhide Sheet**.

## Unhide several sheets at once

In the **Unhide** dialog, hold **Ctrl** (**Command** on a Mac) and click each sheet you want. You can also hold **Shift** and use the arrow keys. Then click **OK**. If your version lets you pick only one sheet at a time, repeat the steps.

## Hide a sheet

Select the tab, or several tabs with **Ctrl** or **Shift**, then right-click and choose **Hide**. At least one sheet must stay visible.

Hidden sheets keep working. Other sheets and workbooks can still use their data in formulas.

## Unhide is grayed out

First check whether the workbook structure is protected. That setting stops users from adding, moving, deleting, hiding or renaming sheets.

1. Open the **Review** tab.
2. Select **Protect Workbook**.
3. Enter the password to remove the protection.
4. Unhide the sheet, then protect the workbook again.

If you don't know the password, ask the file owner. Microsoft can't recover it. This is different from sheet protection, which is explained in [how to unprotect an Excel sheet](https://www.m365.fm/community/u/mirko-p/blog/how-to-unlock-or-unprotect-excel-sheet/).

If the workbook is not protected, there may simply be no sheet hidden in the normal way.

## Very hidden sheets

A sheet can be hidden with VBA code using the setting `xlSheetVeryHidden`. It then does not appear in the Unhide dialog. Microsoft's advice is to contact the workbook owner. Such sheets often hold settings or lookup data that should not be changed.

If the file is yours and you know why the sheet is there, you can make it visible with VBA:

1. Save a copy of the workbook.
2. Press **Alt+F11** to open the Visual Basic Editor (Windows).
3. Press **Ctrl+G** to open the Immediate window.
4. Type `ActiveWorkbook.Worksheets("Data").Visible = True`, replacing Data with the sheet name, and press **Enter**.

The editor's project list shows the sheet names. To show all sheets, a short macro can loop through them with these lines: `For Each sh In ActiveWorkbook.Sheets`, `sh.Visible = True`, `Next sh`, placed inside a Sub. See [how to enable macros](https://www.m365.fm/community/u/mirko-p/blog/how-to-enable-macros-in-excel/) before you run code, and only run code you understand. A locked VBA project or protected workbook needs its password.

## Find out what is hidden

The **Unhide** dialog also shows what is hidden: it lists the sheets hidden in the normal way. Open it and read the names, then click **Cancel** if you don't want to change anything.

A formula such as `=Data!B2` points to a sheet named Data. If you see no tab with that name and it is not in the dialog, it may be very hidden. Ask the person who built the file what it is for before you edit or remove it.

## All tabs or the whole workbook are missing

| Problem | Where to look |
|---|---|
| The workbook opens but you see no grid | **View** > **Unhide** in the Window group |
| Tab bar is missing | **File** > **Options** > **Advanced** > **Display options for this workbook**, select **Show sheet tabs** |
| Only some tabs visible | Scroll the tab arrows or widen the window |
| On a Mac, a window is hidden | The **Window** menu |

If **Unhide** on the View tab is unavailable, no workbook window is hidden.

## Check before you share

Hidden sheets stay in the file. Anyone who receives the workbook can often unhide them. Don't treat hiding as protection for salaries, personal data or passwords. Remove such sheets from a copy before sharing, and keep the original, because formulas may depend on them.

## Common mistakes

- Looking for Unhide on a blank area instead of right-clicking a sheet tab.
- Confusing a hidden sheet with hidden rows. For rows, see [how to unhide all rows](https://www.m365.fm/community/u/mirko-p/blog/how-to-unhide-all-rows-in-excel/).
- Deleting a sheet that looks unused. From general Excel experience, Undo does not bring back a deleted sheet, and formulas may break. Save a copy first.

These steps apply to Excel for Microsoft 365, Excel for the web and Excel 2021 and 2024. VBA macros do not run in Excel for the web.

## Sources

- [Hide or unhide worksheets (Microsoft Support)](https://support.microsoft.com/en-us/excel/hide-or-unhide-worksheets)
- [Protection and security in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/protection-and-security-in-excel)
- [Where are my worksheet tabs? (Microsoft Support)](https://support.microsoft.com/en-us/office/where-are-my-worksheet-tabs-42623d50-2f9b-4583-ad9c-f1b381185e48)
- [Use the Immediate window (Microsoft Learn)](https://learn.microsoft.com/en-us/office/vba/language/reference/user-interface-help/use-the-immediate-window)
- [Worksheet.Visible property (Microsoft Learn)](https://learn.microsoft.com/en-us/office/vba/api/excel.worksheet.visible)
