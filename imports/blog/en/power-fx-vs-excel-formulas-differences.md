---
title: "Power Fx vs Excel Formulas: What Changes for Excel Users"
summary: "Power Fx vs Excel formulas: same declarative model and familiar functions, but control properties instead of cells, behavior formulas and delegation limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [power-fx, excel, power-apps, canvas-app, power-apps-delegation, power-fx-user-defined-functions]
video: 64tFiD7JxGc
video_title: "Microsoft Power Fx Explained: The Excel Way to Build Apps"
video_date: 2026-12-01
keypoints:
  - "Power Fx borrows heavily from the Excel formula language. Microsoft keeps types, operators and function semantics as close to Excel as possible."
  - "In Power Apps, a formula lives in a control property such as Text or Visible, not in a cell, and refers to controls by name, for example Slider1.Value."
  - "Power Apps formulas don't start with an equals sign. Several conditions can sit in one If call without nesting, similar to Excel's IFS."
  - "Behavior formulas in properties like OnSelect can change state with Navigate, Collect or Set. Excel worksheet formulas only return values."
  - "Non-delegable queries only process the first 500 records by default, adjustable up to 10,000 under Settings > General > Data row limit."
  - "Named formulas in App.Formulas are the Power Fx equivalent of named cells and formulas in Excel's Name Manager."
faq:
  - q: "Can I paste an Excel formula directly into Power Apps?"
    a: "Usually not unchanged. Remove the leading equals sign and replace every cell reference with a control property, column or variable name. Simple functions such as Sum or If often carry over, but check the canvas apps formula reference for the exact name and arguments."
  - q: "Why does my formula use semicolons instead of commas?"
    a: "The separators follow the author's language. Where the decimal separator is a comma, Power Apps uses a semicolon as list separator and a double semicolon to chain actions. The stored formula doesn't change, so colleagues in other regions see their own separators."
  - q: "Is there a VLOOKUP in Power Fx?"
    a: "The closest match is LookUp. It returns the first record in a table that satisfies a formula, and you read a column from it with the dot operator or a third argument. If no record matches, LookUp returns blank instead of an error."
  - q: "Can I add comments to Power Fx formulas like notes in Excel?"
    a: "Yes. Microsoft points out that Excel has no way to comment inside a formula, so Power Fx uses C-like line comments with two slashes and inline comments between slash-asterisk markers. Use them on long OnSelect formulas and on shared rules in App.Formulas."
---

Power Fx vs Excel formulas comes down to one shift: Power Fx keeps Excel's declarative model and many of its functions, but a formula sits in a control property instead of a cell, points to controls and columns by name, and can also run actions. If you can write `=B2*C2`, you can learn Power Fx. The traps are in the differences.

Microsoft states that Power Fx "borrows heavily from the Excel formula language" and that "types, operators, and function semantics are as close to Excel as possible." Where Excel has no answer, Power Fx looks to SQL. That design is why Excel users get productive quickly, and also why they hit the same few surprises. For a general introduction to the language itself, start with [What is Power Fx?](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-fx-low-code-formula-language-explained/). This article is for people who already think in spreadsheets.

## What stays the same between Power Fx and Excel formulas?

The thinking model stays the same: you describe a result, and the engine decides when to recalculate it. Microsoft calls Power Fx "a declarative language, just as Excel is" and functional, "again, just as Excel is."

In practice that means:

- **Automatic recalculation.** A label with `Slider1.Value + 2` updates when the slider moves, exactly like a cell with `A1+2`.
- **Live editing.** There is no compile step. Microsoft describes an incremental compiler that continuously keeps the program in sync with the data it works on.
- **Familiar functions.** `Sum`, `If`, `Text`, `IsBlank` and `Concatenate` all exist in the canvas apps formula reference, with the same names Excel users know.
- **Regional separators.** As in Excel, the list separator follows the author's language: comma in dot-decimal regions, semicolon in comma-decimal regions.

## How is Power Fx different from Excel formulas?

Power Fx differs in where formulas live, how they reference data, and what they're allowed to do. This table is the short version for Excel users.

| Topic | Excel | Power Fx in canvas apps |
|---|---|---|
| Where the formula lives | In a cell | In a control property (Text, Visible, Color, OnSelect) |
| Start of a formula | `=` or `+` | No leading sign |
| References | Cell addresses (`B2`, `A1:A10`) | Names (`TextInput1.Text`, `Expenses.Amount`) |
| Multiple conditions | Nested `IF` or `IFS` | One `If` with several condition/result pairs, or `Switch` |
| Changing data | Not from a formula | Behavior formulas: `Patch`, `Collect`, `Set`, `Navigate` |
| Lookups | `VLOOKUP`, `INDEX`/`MATCH` or `XLOOKUP` on cell ranges | `LookUp`, `Filter`, `Search` on tables |
| Large data | Whole sheet is local | Delegation, with a 500-record default for non-delegable queries |
| Named logic | Name Manager | Named formulas and user-defined functions in `App.Formulas` |
| Comments | Not inside a formula | `//` and `/* */` |

### Why are there no cell references in Power Fx?

An app screen has no grid. Microsoft's own example replaces `A1` with `Input.Text`: the cell reference becomes a control property reference. So the question changes from "which cell holds the hours?" to "which control, column or variable holds them?"

My rule of thumb: rename controls before you write formulas. `txtHours.Text * txtRate.Text` stays readable; `TextInput3.Text * TextInput7.Text` doesn't.

### Why don't Power Apps formulas start with an equals sign?

Because the formula bar already belongs to one property. Microsoft Learn notes that "you don't precede a formula with an equals sign or a plus sign as you do in Excel," and you don't wrap formulas in quotes either. Quotes mark a text value, so `"Sum(30,12)"` shows the literal text and `Sum(30,12)` shows 42.

### How does If work differently from Excel?

Power Fx `If` accepts several condition/result pairs in one call. Microsoft writes that "in Power Apps (unlike Microsoft Excel), you can specify multiple conditions without having to nest If formulas." Current Excel versions offer `IFS` for the same pattern, so the difference matters most if you learned on nested `IF`. Conditions are checked in order and evaluation stops at the first true one. If no condition is true and you omit a default, the result is blank, not `FALSE`.

## What is a behavior formula in Power Fx?

A behavior formula runs when something happens, such as a button's OnSelect, and is allowed to change state. Excel worksheet formulas only return values. Worksheets don't typically submit changes to a database, but apps often do, so Microsoft added side effects to the same language.

Functions like `Navigate` and `Collect` work only in behavior properties. Put them in Text, Visible or Fill and Power Apps flags an error. To run several actions, chain them with a semicolon (a double semicolon in comma-decimal regions).

This is where Excel users get stuck most. They know `If` but not where an action like `Notify` belongs. Start from the outcome: a value on screen goes into a value property, an action after a tap goes into OnSelect.

## How do Excel ranges translate to Power Fx tables?

A range becomes a table you address by name, and a row becomes a record. `Filter(Products, 'Quantity Requested' > 'Quantity Available')` returns matching records; `LookUp` returns the first matching record, or blank if none match. None of these functions modify the source table. They return a table, a record or a single value instead, which is why they're safe in value properties.

The bigger difference is volume. Excel calculates the whole sheet locally. Power Apps tries to delegate a query to the data source. If it can't, it only fetches the first 500 records by default and marks the formula with a warning. You can raise the limit to 10,000 under **Settings > General > Data row limit**, but that hides the problem rather than fixing it. Microsoft documents the details in its delegation overview, and I cover the fixes in [how to fix Power Apps delegation warnings](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/).

My recommendation: whenever a formula filters a business table, look for the yellow triangle before you test with real data. Small test lists hide delegation problems.

## Is there a Name Manager in Power Fx?

Yes: named formulas in `App.Formulas`. Microsoft calls them "the equivalent of named cells and named formulas in Excel, managed with the Name Manager." You write `name = expression` once and reuse `name` anywhere in the app. Named formulas recalculate automatically, can't be changed elsewhere in the app, can't use behavior functions and can't reference each other in a circle.

User-defined functions extend this with typed parameters, for example a function that takes a genre and returns the filtered table. Use them when the same business rule appears on several screens, so one change updates every place.

## Where should an Excel user start?

Pick one screen and one rule. Add two text inputs and a label, put a calculation in the label's Text property, then make a button visible only when the result passes a threshold. That covers value formulas, references by name and `If` in a property. If your data already lives in a workbook, [turning an Excel spreadsheet into a Power App with Copilot](https://www.m365.fm/community/u/mirko-p/blog/turn-an-excel-spreadsheet-into-a-power-app-with-copilot/) gives you a working app to study. See also the [Power Fx entity page](https://www.m365.fm/entity/power-fx/).

## Sources

- https://learn.microsoft.com/en-us/power-platform/power-fx/overview
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/working-with-formulas
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/working-with-tables
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/global-apps
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview
- https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-if
- https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-filter-lookup
- https://learn.microsoft.com/en-us/power-platform/power-fx/reference/object-app
- https://learn.microsoft.com/en-us/power-platform/power-fx/formula-reference-canvas-apps
- https://learn.microsoft.com/en-us/power-platform/power-fx/expression-grammar
- https://support.microsoft.com/en-us/office/look-up-values-with-vlookup-index-or-match-68297403-7c3c-4150-9e3c-4d348188976b
- https://support.microsoft.com/en-us/office/ifs-function-36329a26-37b2-467c-972b-4a39bd951d45
