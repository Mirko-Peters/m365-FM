---
title: "Excel Removes Leading Zeros: How to Keep Them"
summary: "Excel removes leading zeros from codes and phone numbers. Keep them with Text format, an apostrophe, custom formats, TEXT or Power Query import."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "Format the cells as Text before you type or paste, or start the entry with an apostrophe."
  - "In newer Excel versions, turn off the conversion under File, Options, Data, Automatic data conversion."
  - "A custom format such as 00000 shows zeros but doesn't change the stored number."
  - "Import CSV files with Data, From Text/CSV, and set the column type to Text."
  - "Excel keeps only 15 significant digits, so store longer codes as text."
faq:
  - q: "How do I stop Excel from removing leading zeros?"
    a: "Select the cells first, press Ctrl+1, choose Text on the Number tab, then type or paste. For a single cell, type an apostrophe before the number."
  - q: "How do I add leading zeros that are already gone?"
    a: "For codes with a fixed length, use a formula such as =TEXT(A1,\"00000\") or apply a custom number format such as 00000. For values with no fixed length, import the original file again with the column set to Text."
  - q: "Why does my long number end in zeros?"
    a: "Excel has a maximum precision of 15 significant digits. In numbers with 16 or more digits, the digits after the 15th become zeros. Enter them as text."
---
Excel removes leading zeros because it reads an entry like 00123 as a number. To keep them, select the cells, press **Ctrl+1**, choose **Text** on the **Number** tab, and only then type or paste the data. For a single cell, type an apostrophe first: `'00123`. Zeros already removed do not come back by changing the format.

## Choose the right method

| Situation | Best method |
| --- | --- |
| Typing or pasting new data | Text format or apostrophe |
| Fixed-length codes used as numbers | Custom number format |
| Zeros already lost, fixed length | TEXT formula |
| CSV or text file import | Power Query |
| Excel often removes zeros | Conversion setting |

## Method 1: Text format

1. Select the empty cells or the whole column.
2. Press **Ctrl+1**.
3. On the **Number** tab, choose **Text** and select **OK**.
4. Enter your data.

This only affects entries made after the change. Existing numbers stay as they are.

## Method 2: Apostrophe

Type `'` before the number, for example `'007`. Excel stores the entry as text.

## Method 3: Turn off the automatic conversion

Excel has a setting for this. Microsoft lists it for Excel for Microsoft 365 and Excel 2024, on Windows and Mac. These are the steps for Windows:

1. Go to **File** > **Options** > **Data**.
2. Find the **Automatic data conversion** section.
3. Clear **Enable all default data conversions when entering, pasting, or loading text into Excel** to make the individual options available.
4. Make sure **Remove leading zeros and convert to a number** is cleared. Keep the other options as you prefer.
5. Select **OK**.

On the same page you can also ask Excel to notify you about conversions when you load a .csv file. In Excel for Mac, look for **Automatic Data Conversion** in Excel's settings.

## Method 4: Custom number format

Use this when every code has the same length and you want to keep working with numbers.

1. Select the cells and press **Ctrl+1**.
2. On the **Number** tab, choose **Custom**.
3. Type a format such as `00000` for five digits, or `000-00-0000` for a pattern.

The cell shows 00123, but the stored value is still 123. That matters for lookups and exports. The **Special** category also offers formats such as Zip Code and Phone Number.

## Method 5: TEXT formula for lost zeros

If the zeros are gone and you know the length, put this in an empty column:

```
=TEXT(A1,"00000")
```

The result is text with five digits. To replace the old column, copy the results and paste them as values (general experience). If your codes have different lengths, a formula can't guess how many zeros were there. Go back to the source file.

## Method 6: Import with Power Query

Opening a CSV file by double-clicking can strip zeros before you see them (general experience). Import it instead:

1. On the **Data** tab, select **From Text/CSV**.
2. Pick the file. In the preview, select **Transform Data** to open the Power Query Editor. Some versions call this button **Edit**.
3. Select the column header. Hold **Ctrl** to select several columns.
4. Go to **Home** > **Transform** > **Data Type** and choose **Text**.
5. If asked, select **Replace Current**.
6. Select **Close & Load**.

When the source file changes, use **Data** > **Refresh**. For an introduction, see [how to use Power Query](https://www.m365.fm/community/u/mirko-p/blog/power-query-in-excel-how-to-use/). For file encoding and column problems, see [how to open a CSV in Excel correctly](https://www.m365.fm/community/u/mirko-p/blog/how-to-open-csv-in-excel-with-correct-columns-utf-8/).

## Excel for the web

Select the cells, right-click, choose **Format Cells**, pick **Text** under **Choose Category**, and then type or paste. Microsoft points to the desktop app for keeping leading zeros, so use it for imports and important files.

## Long numbers: the 15-digit limit

Excel keeps at most 15 significant digits. In a number with 16 or more digits, such as a card number, the digits after the 15th turn into zeros. A custom format can't bring them back. Set the column to **Text** before you enter such codes.

## If zeros are still missing

- **The cell is Text but the zeros are still missing.** The number was entered before you changed the format. Enter it again.
- **A lookup no longer finds the value.** Check whether one side is text and the other is a number.
- **Zeros vanish when you save as CSV and reopen.** Import the file with Power Query instead of opening it directly.
- **A duplicate check gives unexpected results.** Make the column type consistent first, then see [how to find duplicates](https://www.m365.fm/community/u/mirko-p/blog/find-duplicates-in-excel/).

## Common mistakes

- Overwriting the original file before checking the import. Keep a copy.
- Treating phone numbers, postal codes and IDs as numbers. You don't calculate with them, so store them as text.

## Sources

- [Keeping leading zeros and large numbers (Microsoft Support)](https://support.microsoft.com/en-us/excel/keeping-leading-zeros-and-large-numbers)
- [Data import and analysis options in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/data-import-and-analysis-options-in-excel)
- [Format numbers to keep leading zeros in Excel for the web (Microsoft Support)](https://support.microsoft.com/en-us/office/format-numbers-to-keep-leading-zeros-in-excel-for-the-web-633401e5-f2ad-4ac7-afef-05ed58b1c9a1)
- [Power Query Text/CSV connector (Microsoft Learn)](https://learn.microsoft.com/en-us/power-query/connectors/text-csv)
