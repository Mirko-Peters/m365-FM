---
title: "Open a CSV in Excel With Correct Columns and UTF-8"
summary: "Open a CSV file in Excel with correct columns, special characters and leading zeros: use Data, From Text/CSV and set File Origin to UTF-8."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel, power-query]
keypoints:
  - "Do not double-click the CSV. In Excel, use Data, From Text/CSV."
  - "Set File Origin to the UTF-8 entry (65001) if characters look broken."
  - "Pick the right delimiter, usually comma or semicolon."
  - "Set columns with leading zeros or long numbers to Text before loading."
faq:
  - q: "Why does my CSV open in one column in Excel?"
    a: "The delimiter in the file probably differs from the list separator Excel expects. Import the file with Data, From Text/CSV and choose the delimiter yourself."
  - q: "Why do accents and special characters look wrong?"
    a: "Excel read the file with the wrong character set. In the import preview, set File Origin to the UTF-8 entry (65001). UTF-8 files with a byte order mark open correctly by default."
  - q: "How do I keep leading zeros in a CSV?"
    a: "Select Data, From Text/CSV, choose Transform Data, set the column type to Text and select Replace current before Close & Load. If the zeros are already gone from the saved file, get a new export."
---
For correct columns, import the CSV instead of double-clicking it. Open a blank workbook and select **Data** > **From Text/CSV**. Pick the file, set **File Origin** to the UTF-8 entry (65001) if characters look wrong, choose the correct **Delimiter** and select **Load**.

| Problem | Setting to change |
|---|---|
| Everything in column A | Delimiter |
| Broken characters such as Ã¤ | File Origin |
| Missing leading zeros | Column data type: Text |
| Long numbers shown as 1.23E+15 | Column data type: Text |

## Import the CSV step by step

1. Open a new workbook in Excel for Windows.
2. On the **Data** tab, select **From Text/CSV**. You may also find it under **Get Data**.
3. Select your CSV file and select **Import**.
4. In the preview, check **File Origin** and **Delimiter**.
5. Select **Load** to put the data on a sheet, or **Transform Data** to change column types first. Some versions show **Edit** instead of **Transform Data**.

The preview shows the result before Excel adds data to the sheet. Check the File Origin value there, because Excel may pick the wrong character set. When you open a CSV directly, UTF-8 is read correctly if the file starts with a byte order mark (BOM), a small marker at the start of the file.

## Choose the delimiter

A CSV normally uses commas. In many countries where the comma is the decimal sign, files use semicolons instead. If all text appears in one column, try **Semicolon**, **Comma** or **Tab** in the Delimiter list. You can also enter a custom delimiter.

## Keep leading zeros and long numbers

Values such as ZIP codes (`00420`) or account numbers lose information when Excel reads them as numbers. Excel keeps only 15 digits of precision in long numbers.

1. Start the import and select **Transform Data**.
2. Select the column header. Use **Ctrl**+click for several columns.
3. Select **Home** > **Data Type** > **Text**.
4. If asked, select **Replace current**. This matters: in general experience, a second type step converts the number to text only after the zeros are gone.
5. Select **Close & Load**.

Excel for Microsoft 365 and Excel 2024 also offer switches under **File** > **Options** > **Data**, in the automatic data conversion section. You can turn off removing leading zeros and turning long numbers into scientific notation.

## Use the older Text Import Wizard

If you prefer the wizard:

1. Go to **File** > **Options** > **Data**.
2. Under the legacy import wizards, check **From Text (Legacy)**.
3. Then use **Data** > **Get Data** > **Legacy Wizards** and pick the text option.

Follow the wizard and set each sensitive column to **Text**. Renaming a .csv file to .txt and opening it also starts the wizard.

## Save back to CSV

A CSV holds only the active sheet. Formatting, formulas and other sheets are lost, so save an .xlsx copy first.

1. Select **File** > **Save As**.
2. Under **Save as type**, pick **CSV UTF-8 (Comma delimited)** to keep special characters. Microsoft lists this name for Excel for Mac. The name may differ in Excel for Windows.
3. Save and accept the warning.

The separator Excel writes follows your regional list separator. You can change it in Windows Region settings, but that affects other programs as well.

## Clean the data after import

A CSV often has extra spaces or duplicate rows. Once the data is loaded, you can [split text into columns](https://www.m365.fm/community/u/mirko-p/blog/how-to-split-cells-text-to-columns-excel/) or [remove duplicates](https://www.m365.fm/community/u/mirko-p/blog/how-to-remove-duplicates-in-excel/). If you import the same file every week, learn [Power Query in Excel](https://www.m365.fm/community/u/mirko-p/blog/power-query-in-excel-how-to-use/) and select **Refresh** instead of repeating the steps.

## If it doesn't work

- Characters are still wrong: the file may not be UTF-8. Try another entry in **File Origin**, such as a Western European one.
- The file is very large: an Excel sheet holds up to 1,048,576 rows and 16,384 columns. Filter the data in Power Query before loading.
- A field with a comma splits into two columns: ask the sender for a new export with quotation marks around that field.

## Common mistakes

- Double-clicking the file and saving it, which can remove leading zeros for good.
- Editing the only copy of the export.
- Fixing broken characters with Find and Replace instead of importing with the right File Origin.
- Saving in an older CSV format, which, in general experience, can lose special characters.

The Mac and web versions have different screens. The steps above are for Excel for Windows.

## Sources

- [Opening CSV UTF-8 files correctly in Excel (Microsoft Support)](https://support.microsoft.com/en-us/office/opening-csv-utf-8-files-correctly-in-excel-8a935af5-3416-4edd-ba7e-3dfd2bc4a032)
- [Import or export text (.txt or .csv) files (Microsoft Support)](https://support.microsoft.com/en-us/excel/get-started/import-or-export-text-txt-or-csv-files)
- [Keeping leading zeros and large numbers (Microsoft Support)](https://support.microsoft.com/en-us/excel/keeping-leading-zeros-and-large-numbers)
- [Power Query Text/CSV connector (Microsoft Learn)](https://learn.microsoft.com/en-us/power-query/connectors/text-csv)
- [File formats supported in Excel for Mac (Microsoft Support)](https://support.microsoft.com/en-US/Excel/file-formats-supported-in-excel-for-mac)
- [Data import and analysis options in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/data-import-and-analysis-options-in-excel)
