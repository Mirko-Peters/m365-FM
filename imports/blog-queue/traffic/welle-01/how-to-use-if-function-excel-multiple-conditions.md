---
title: "Excel IF Function With Multiple Conditions (AND, OR, IFS)"
summary: "Use the Excel IF function with multiple conditions: combine IF with AND or OR, nest IF formulas, or use IFS. Examples with checked results."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel, conditional-formatting]
keypoints:
  - "Use =IF(AND(test1,test2),yes,no) when every condition must be true."
  - "Use =IF(OR(test1,test2),yes,no) when one true condition is enough."
  - "For several possible results, nest IF functions or use IFS, and test the strictest condition first."
  - "IFS needs TRUE as the last test if you want a default result. Without it, no match gives #N/A."
faq:
  - q: "How do I use IF with two conditions in Excel?"
    a: "Put AND or OR inside IF. =IF(AND(B2>=1000,C2=\"Yes\"),\"Bonus\",\"No bonus\") needs both tests. =IF(OR(B2>=1000,C2=\"Yes\"),\"Bonus\",\"No bonus\") needs only one."
  - q: "What is the difference between nested IF and IFS?"
    a: "A nested IF puts a new IF in the false part of the one before it. IFS lists test and result pairs in one function. IFS is available in Microsoft 365, Excel for the web and Excel 2019 and later."
  - q: "Why does IFS return #N/A?"
    a: "None of the tests was TRUE and there is no default. Add TRUE as the last test, followed by the value you want for all other cases."
---
To use the Excel IF function with multiple conditions, put **AND** or **OR** inside it. **=IF(AND(B2>=1000,C2="Yes"),"Bonus","No bonus")** returns Bonus only when both tests are true. Replace AND with **OR** if one true test is enough. For three or more possible results, nest IF functions or use **IFS**.

The basic form is `=IF(logical_test, value_if_true, value_if_false)`. The third part is optional. Text in a formula needs quotes. Numbers do not.

## Example table

| | A | B | C |
|---|---|---|---|
| 1 | Name | Sales | Trained |
| 2 | Ana | 1200 | Yes |
| 3 | Ben | 1500 | No |
| 4 | Cara | 700 | Yes |
| 5 | Dev | 400 | No |

Enter each formula in row 2 and copy it down to row 5.

## All conditions must be true: IF with AND

`=IF(AND(B2>=1000,C2="Yes"),"Bonus","No bonus")`

Only Ana gets **Bonus**. Ben has the sales but no training. Cara has training but not the sales.

## One condition is enough: IF with OR

`=IF(OR(B2>=1000,C2="Yes"),"Bonus","No bonus")`

Ana, Ben and Cara get **Bonus**. Dev gets **No bonus**.

## Reverse a test: IF with NOT

`=IF(NOT(C2="Yes"),"Book training","Done")`

Ben and Dev see **Book training**. You can also write the test as `C2<>"Yes"`.

## Mix AND and OR

Suppose a bonus needs training, and also either sales of at least 1000 or the name Cara:

`=IF(AND(C2="Yes",OR(B2>=1000,A2="Cara")),"Bonus","No bonus")`

Ana and Cara get **Bonus**. Excel evaluates the inner OR first, then the AND. Check the parentheses carefully: each function needs its own closing parenthesis.

## Several results: nested IF

To grade sales as High, Medium or Low, put a second IF where the "false" result would go:

`=IF(B2>=1000,"High",IF(B2>=500,"Medium","Low"))`

Ana and Ben are **High**, Cara is **Medium**, Dev is **Low**. Order matters. If you test `B2>=500` first, Ana is labeled Medium, because Excel stops at the first true test.

## Several results: IFS

IFS takes pairs of tests and results:

`=IFS(B2>=1000,"High",B2>=500,"Medium",TRUE,"Low")`

The results are the same as with the nested version. The last pair uses TRUE to set the default result. IFS accepts up to 127 pairs, but Microsoft advises against long chains, because they are hard to test and update. IFS works in Microsoft 365, Excel for the web and Excel 2019 or later. It is missing from Excel 2016.

| Method | Best for | Note |
|---|---|---|
| IF with AND or OR | Two results, several tests | Works in all current versions |
| Nested IF | Several results | Check the parentheses |
| IFS | Several results, easier to read | Excel 2019 or later |
| Lookup table | Many bands that change often | Edit the table, not the formula |

For the last option, use VLOOKUP with approximate match against a sorted table of limits and results.

## Count or highlight instead

If you only want to know how many rows match, use [COUNTIFS](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-countif-and-countifs-excel/) instead of a helper column. To color matching rows, you can use AND, OR or NOT directly in a [conditional formatting rule](https://www.m365.fm/community/u/mirko-p/blog/conditional-formatting-excel-rules/), without IF. Select A2:C5, go to **Home** > **Conditional Formatting** > **New Rule**, choose to use a formula, and enter `=AND($B2>=1000,$C2="Yes")`.

## Fix errors in IF and IFS

- **#NAME?** Text is missing its quotes, or your version doesn't have IFS.
- **#N/A from IFS.** No test was true. Add `TRUE,"Other"` at the end.
- **#VALUE! from IFS.** One test does not give TRUE or FALSE.
- **"Too few arguments".** An IFS test has no result next to it.
- **Wrong label.** The tests are in the wrong order. Start with the highest limit when you use `>=`.
- **A match is not found.** The cell may contain a space after the word. Check it with TRIM.
- **Excel rejects the formula.** From general Excel experience, some regional settings use a semicolon instead of a comma between arguments.

## Common mistakes

- Writing `=IF(B2>=1000 AND C2="Yes",...)`. AND is a function, so it goes before its arguments.
- Putting numbers in quotes, such as `B2>="1000"`. That compares a number with text, so the test does not check the amount. Write `B2>=1000`.
- Using `>` when you mean `>=`, so a value exactly on the limit lands in the wrong group.

## Sources

- [Using IF with AND, OR and NOT functions in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/using-if-with-and-or-and-not-functions-in-excel)
- [IFS function (Microsoft Support)](https://support.microsoft.com/en-us/excel/functions/ifs-function)
