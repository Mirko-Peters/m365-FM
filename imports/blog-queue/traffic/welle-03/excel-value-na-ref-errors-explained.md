---
title: "Excel #VALUE!, #N/A and #REF! Errors: How to Fix Them"
summary: "What the #VALUE!, #N/A and #REF! errors in Excel mean, how to find the cause and how to fix each one with simple formula examples."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "#VALUE! usually means a formula mixes incompatible data, such as text where a number is expected."
  - "#N/A means a value is not available, most often because a lookup found no match."
  - "#REF! means a reference is no longer valid, often because referenced cells were deleted."
  - "Select the error cell and use Formulas, Evaluate Formula (Windows) to see which step fails."
  - "Fix the cause before you hide an error with IFERROR, which hides every error type."
faq:
  - q: "Why does SUM work when a formula with + shows #VALUE!?"
    a: "The + operator fails when a cell holds text. SUM ignores the text and adds the rest. The error is gone, but the text value is missing from the total, so check the cell."
  - q: "Why does VLOOKUP return #N/A when the value exists?"
    a: "Excel probably sees two different values. One may be a number and the other text, one may have extra spaces, or the formula uses approximate match. Set the last VLOOKUP argument to FALSE and compare the data types."
  - q: "How do I fix #REF! after deleting a column?"
    a: "Press Ctrl+Z right away to undo the deletion. If that is no longer possible, edit the formula and replace #REF! with the correct cell. Range references such as B2:D2 survive deleted columns inside the range better than a list of single cells."
---
Excel error codes tell you what to repair. **#VALUE!** means the wrong type of data, **#N/A** means a value was not found, and **#REF!** means a referenced cell no longer exists. Select the cell with the error and read its formula. In Excel for Windows, **Formulas** > **Evaluate Formula** shows which part fails.

| Error | What it means | First thing to check |
|---|---|---|
| #VALUE! | The formula mixes incompatible data, such as text and numbers | Text or spaces in number cells |
| #N/A | A value is not available | The lookup value and its data type |
| #REF! | A reference is not valid | Deleted cells, columns or sheets |

## Find the failing part

1. Select the cell with the error.
2. Go to **Formulas** > **Evaluate Formula** (Windows only).
3. Select **Evaluate** repeatedly and watch which step turns into the error.

## Fix #VALUE!

Example: A2 holds 10 and B2 holds the text `five`. The formula `=A2+B2` returns #VALUE!. The formula `=SUM(A2:B2)` returns 10, because SUM ignores text. That removes the error, but the text value is then not counted, so correct the cell if it should be a number.

Work through these causes:

1. **Text in a number cell.** Test with `=ISTEXT(B2)` in an empty cell. TRUE means the cell holds text. Retype the value or clean it.
2. **Hidden spaces.** Select the column, then **Home** > **Find & Select** > **Replace**. Type one space in **Find what** and leave **Replace with** empty. Careful: **Replace All** removes every space in the selection, so do not use it on columns with names or sentences. Work on a copy if you are not sure.
3. **Dates stored as text.** They often sit on the left side of the cell. Select the column, go to **Data** > **Text to Columns**, select **Next** twice, choose **Date** and select **Finish**.
4. **A broken data connection.** Restore the connection or ask the file owner for a copy with values only.
5. **Subtraction fails on Windows.** The list separator in the Region settings may be set to the minus sign. Change it to a comma or semicolon. This Windows setting affects other programs too.

## Fix #N/A

This error is most common with lookup functions such as XLOOKUP, VLOOKUP and MATCH.

1. **The value is not in the source.** Check the spelling in both places.
2. **Numbers against text.** An order number stored as text does not match the same number stored as a number. Make both columns the same type.
3. **Extra spaces.** `=VLOOKUP(D2,TRIM(A2:B7),2,FALSE)` trims the lookup table. Older Excel versions need **Ctrl+Shift+Enter** for this. TRIM returns text, so a number found this way also comes back as text. For numbers, clean the source cells instead.
4. **Approximate match.** Set the last argument of VLOOKUP to FALSE. For MATCH, set the match type to 0.

Example: A2:A4 holds `P1`, `P2`, `P3` and B2:B4 holds 4, 7, 9. `=VLOOKUP("P2",A2:B4,2,FALSE)` returns 7. `=VLOOKUP("P5",A2:B4,2,FALSE)` returns #N/A, because P5 is not in the list.

If a missing value is normal, show your own text: `=IFERROR(VLOOKUP("P5",A2:B4,2,FALSE),"Not found")` returns `Not found`. In general Excel practice, IFNA is the safer choice here, because it replaces only #N/A and leaves other errors visible: `=IFNA(VLOOKUP("P5",A2:B4,2,FALSE),"Not found")`. See [how to use VLOOKUP](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-vlookup-in-excel/) for the basics, or [XLOOKUP examples](https://www.m365.fm/community/u/mirko-p/blog/xlookup-excel-syntax-examples/) for the newer function.

## Fix #REF!

1. **You deleted a column, row or cell.** Press **Ctrl+Z** first. With `=SUM(B2,C2,D2)`, deleting column C breaks the formula. `=SUM(B2:D2)` still works, because Excel shortens the range.
2. **The VLOOKUP column number is too high.** `=VLOOKUP("P2",A2:B4,3,FALSE)` returns #REF!, because the range has only two columns. Widen the range or lower the number.
3. **INDEX points outside its range.** `=INDEX(B2:B4,5)` returns #REF!, because the range has three rows.
4. **INDIRECT or a dynamic array points to a closed workbook.** Open that workbook.

## Hide errors with care

`=IFERROR(A2/B2,"")` shows an empty cell when the formula fails. It hides every error type, including real mistakes, and it does not repair anything. Add it only after the formula works.

## If it doesn't work

- The formula shows as text or old results stay: see [formulas not calculating](https://www.m365.fm/community/u/mirko-p/blog/excel-formulas-not-calculating-fix/).
- The error comes from another cell. Follow the references one by one, because an error passes on to every formula that uses it.
- The file links to other workbooks. Open the source files and check again.

## Common mistakes

- Deleting helper columns without checking which formulas use them.
- Treating **#####** as one of these errors. It means that the column is too narrow, or that the cell holds a negative date or time.

## Sources

- [How to correct a #VALUE! error (Microsoft Support)](https://support.microsoft.com/en-us/excel/how-to-correct-a-value-error)
- [How to correct a #N/A error (Microsoft Support)](https://support.microsoft.com/en-us/excel/how-to-correct-a-n-a-error)
- [How to correct a #REF! error (Microsoft Support)](https://support.microsoft.com/en-us/excel/how-to-correct-a-ref-error)
- [Detect formula errors in Excel (Microsoft Support)](https://support.microsoft.com/en-au/excel/detect-formula-errors-in-excel)
