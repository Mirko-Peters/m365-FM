---
title: "Import Excel to Dataverse Without Duplicates or Lost Lookups"
summary: "Import Excel to Dataverse safely: clean the sheet, add an alternate key, load parent tables first and map lookups by key, so repeat imports update rows."
status: approved
publish: true
author: mirko-p
date: 2026-12-29
render: v2
topics: [dataverse, excel, dataverse-alternate-keys, power-platform-dataflows, power-query, dataverse-table-relationships]
video: aWbU3GgoFJg
video_title: "Excel to Dataverse: 5 Common Mistakes That Kill Your Power Apps"
video_date: 2026-12-28
keypoints:
  - "Without a key column, every refresh of a dataflow creates new rows in Dataverse, even if the same records already exist."
  - "An alternate key lets Dataverse recognize a row by a business value such as a product code instead of its GUID."
  - "The primary name column in Dataverse is only a label. It isn't the row's identity and doesn't have to be unique."
  - "A lookup column appears in the dataflow mapping only if the table it points to has an alternate key."
  - "Alternate keys don't enforce uniqueness for rows with NULL values in the key columns."
  - "The Restrict delete behavior stops users from deleting a parent row that still has related rows."
faq:
  - q: "Can I import several Excel files into one Dataverse table?"
    a: "Yes, with a dataflow. Power Query's Combine Files option appends files with the same structure and adds a Source.Name column. If each file has its own index numbers, use the index and Source.Name together as a composite alternate key."
  - q: "Can an import delete rows that are no longer in Excel?"
    a: "Yes. A dataflow has the option to delete rows that no longer exist in the query output, and it needs a key for that. Be careful with partial files: rows missing from the file count as deleted. If any row fails to load, the delete step for that table is skipped in that refresh."
  - q: "Can I import images or multi-select choices from Excel?"
    a: "Not with Import data from Excel. Microsoft lists image, file, time zone and multi-select choice columns as unsupported. System fields such as Created On and Owner aren't imported either."
  - q: "Can I undo an Excel import into Dataverse?"
    a: "Don't count on an undo button. My recommendation: import a small sample into a development environment first, and add a column with a batch name to every row. If something goes wrong, you can then filter for that batch and correct or delete it."
---

To import Excel to Dataverse without duplicates, give every row a stable ID and make it an alternate key in Dataverse. Clean the data in Power Query, load parent tables such as suppliers first, then map the lookups by key. For one file, use **Import data from Excel**. For repeated loads, use a dataflow.

## Which way should you import Excel to Dataverse?

Choose by how often the data comes in and whether the table already exists.

| Method | Use it for | Watch out for |
|---|---|---|
| **Start with data** > **Upload file** | A new app and table from one sheet | The flat layout stays one table |
| **Import** > **Import data from Excel** | A one-time load into an existing table | You need the Environment Maker role; not in the Developer Plan |
| Dataflow | Repeated loads, cleanup, lookups | Not in the Developer Plan |

Still deciding whether to move? Read [when to replace Excel with Power Apps and Dataverse](https://www.m365.fm/community/u/mirko-p/blog/replace-excel-with-power-apps-and-dataverse/).

### How do you import one Excel file into an existing table?

1. In Power Apps, select **Tables**, then **Import** > **Import data from Excel**.
2. Select the table and then **Next**.
3. Select **Upload** and choose your file.
4. If the mapping shows errors, select **Map status**, fix the columns and select **Save Changes**.
5. When you see **Mapping was successful**, select **Import**. At the end, Power Apps shows how many rows were inserted and updated.

Microsoft recommends exporting the table first and using that file as your template, because it already has the right columns.

## Why does an Excel import create duplicate rows in Dataverse?

Dataverse creates duplicates when the import doesn't use a key to recognize existing rows. A dataflow without a key column adds every row as a new record on each refresh. With a key, it updates the rows that exist and creates the rest. This is called an upsert.

Three terms are easy to confuse:

- **Unique identifier:** the GUID that Dataverse creates for each row. This is the row's real identity.
- **Primary name column:** the label people see in views and lookups. It doesn't have to be unique.
- **Alternate key:** one or more columns whose values must be unique, such as a product code. Imports use it to find the right row.

Choose a code that never changes. Product names get renamed and reused. If the sheet has no usable code, add one before the first import and keep it in the sheet permanently.

An index column from Power Query also works as a key, but if someone sorts the sheet or inserts a row, the numbers move to other records. I'd use it only for sheets whose order never changes.

### How do you create the alternate key?

1. In Power Apps, open your solution and select the table.
2. In the **Schema** area, select **Keys** > **New key**.
3. Enter a name, choose the column or columns and select **Save**.
4. Wait until the key is **Active**. A system job builds the index first.
5. Select this key in the dataflow's field mapping. Creating it on the table isn't enough.

Follow two rules. Fill the key column in every row, because uniqueness isn't enforced for NULL values. Keep characters such as `/`, `&`, `#`, `%` and `:` out of key values, because updates by key fail with them.

## How do you clean Excel data before importing it to Dataverse?

Give every column one type and one meaning, and do it in Power Query so that the same cleanup runs every time.

| In Excel | In Dataverse |
|---|---|
| Counts, such as stock | Whole number |
| Weights and measurements | Decimal number |
| Prices | Currency |
| Due dates without a time | Date only |
| "Yes", "Y", "1", "true" | Yes/No |
| A short, fixed list, such as status | Choice |
| A name with its own details, such as a supplier | Lookup to a separate table |

Text keys need the most care, because an extra space is enough to turn one supplier into two. This Power Query formula replaces nonbreaking spaces, removes control characters, trims the ends and converts the text to uppercase. The column must have the type Text:

```
Text.Upper(Text.Trim(Text.Clean(
    Text.Replace([SupplierCode], Character.FromNumber(160), " ")
)))
```

Then remove empty rows and check for duplicates. Don't just let Power Query drop them: two rows with the same code and different prices need a decision from someone who knows the data.

### What do you do with a column that has several meanings?

Split it. A status such as "Active, waiting for QA" is a state plus a comment. Put the state in a choice column and the comment in a text column. I also keep the original text in a temporary column until someone has checked the result.

## How do you import lookup columns from Excel to Dataverse?

Create a separate table for the parent, give it an alternate key and map your Excel text to that key. Dataverse then stores a reference to the supplier row, not a copy of its name. If the supplier is renamed, products still point to the same row.

1. Create the parent table, such as Supplier, with an alternate key on `SupplierCode`.
2. Import the suppliers and check that every code appears once.
3. In the products table, add a lookup column to Supplier.
4. In the products dataflow, map the Excel code to the field that belongs to the lookup, such as `Supplier.SupplierCode`.
5. Refresh the products only after the suppliers have loaded.

If the lookup is missing from the mapping, the parent table probably has no alternate key. Lookups that can point to several tables, such as Customer, can't be mapped in a standard dataflow.

Use two separate dataflows for parents and children, because Microsoft doesn't guarantee the loading order within one. Load the parents first: a product can't point to a supplier that doesn't exist yet. Microsoft's page currently says to refresh the child dataflow first, which contradicts that logic, so test the order with a small sample.

## How do you prevent orphaned rows after the import?

Set the delete behavior of the relationship to **Restrict**. A supplier then can't be deleted while products still refer to it. The alternative, **Remove Link**, empties the lookup in all related rows.

The video says a required lookup is enforced everywhere. It isn't: [Business Required is enforced in model-driven apps, not by the API](https://www.m365.fm/community/u/mirko-p/blog/dataverse-data-validation-business-rules-keys-plug-ins/), so an import can still save a product without a supplier. Create a view that shows rows with an empty supplier and check it after each load.

## How do you check that the import worked?

Run the same import twice with a small sample and check four things:

- **First run:** the number of new rows matches your cleaned sheet.
- **Second run:** the total stays the same. If it doubles, the key isn't used.
- **One changed price:** exactly one row is updated.
- **Lookups:** the view for empty suppliers returns nothing.

Load the full file only when all four checks pass. Afterward, make the old workbook read-only, or people will keep editing it.

## Sources

- [Import data from Excel and export data to CSV](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export)
- [Create an app from data (upload a file)](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/get-started-create-from-data)
- [Sync your Excel data source with Dataverse using a dataflow](https://learn.microsoft.com/en-us/power-query/dataflows/sync-excel-cds-dataflow)
- [Field mapping considerations for standard dataflows](https://learn.microsoft.com/en-us/power-query/dataflows/get-best-of-standard-dataflows)
- [Map relationships in standard dataflows](https://learn.microsoft.com/en-us/power-query/dataflows/relationships-in-standard-dataflows)
- [Create and use dataflows in Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-and-use-dataflows)
- [Define alternate keys using Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-portal)
- [Define alternate keys to reference rows](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records)
- [Column data types in Dataverse](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields)
- [Table relationships in Dataverse](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships)
