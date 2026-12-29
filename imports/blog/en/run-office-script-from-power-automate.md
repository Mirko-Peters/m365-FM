---
title: "Run an Office Script From Power Automate and Pass Data"
summary: "Run an Office Script from Power Automate with the Run script action, typed parameters and a return value. Includes a batch pattern, limits and common failures."
status: approved
publish: true
author: mirko-p
date: 2026-12-29
render: v2
topics: [office-scripts, power-automate, excel, excel-online]
video: 7Hyfck1WyFY
video_title: "Stop Using Python for Glue in Power Automate: The Better Way"
video_date: 2026-12-28
keypoints:
  - "A flow runs an Office Script through the Excel Online (Business) connector. Parameters of the script's main function become input fields in the Run script action."
  - "The script's return value appears in later flow steps as dynamic content."
  - "As of December 2026, Microsoft's connector reference labels both Run script actions as deprecated but names no replacement."
  - "Run script allows 3 calls per 10 seconds and 1,600 calls per day, so send rows as one array instead of calling the script once per row."
  - "Scripts in a flow run in UTC and can't use fetch or selection methods such as getActiveCell and getSelectedRange."
  - "If you change a script's parameters or return type, you have to redo the Run script step in the flow."
faq:
  - q: "Can Power Automate run a script while someone has the workbook open?"
    a: "Don't build on it. Microsoft says the Excel Online (Business) connector doesn't support simultaneous changes from other clients and warns of merge conflicts and inconsistent data. Give the flow its own workbook, or run it when nobody is editing."
  - q: "Can I run VBA macros with the Run script action?"
    a: "No. The action runs Office Scripts, which are written in TypeScript. It can open a macro-enabled .xlsm workbook, but it runs an Office Script against that file, not the VBA inside it."
  - q: "Do I need Power Automate Premium to run Office Scripts?"
    a: "Not for the connector itself. Excel Online (Business) is a standard connector, and Microsoft asks for a business license of Microsoft 365. Other steps in the same flow, such as a custom connector, can still require a premium license."
  - q: "Can I schedule an Office Script without building a flow?"
    a: "Not at the moment. Microsoft says script scheduling in Excel is temporarily disabled, although existing scheduled scripts keep running. Until it returns, build a flow with a scheduled trigger and the Run script action."
---

To run an Office Script from Power Automate, add the **Run script** action of the Excel Online (Business) connector, then pick the workbook and the script. Parameters of the script's `main` function become input fields in the action, and its return value becomes dynamic content for later steps. Send many rows as one array.

Before you build: as of December 2026, Microsoft's connector reference labels **Run script** and **Run script from SharePoint library** as deprecated. It names no replacement and no end date, and the Office Scripts documentation still teaches both. I recommend checking which action your designer offers and keeping the logic in the script, so that only one flow step would have to change.

## How do you run an Office Script from Power Automate?

You need a Microsoft 365 business license, a saved script, a workbook in OneDrive or SharePoint, and a flow with the matching action.

1. In Excel, open **Automate** > **New Script** > **Create in Code Editor**, then write and save the script.
2. In Power Automate, create a flow with the trigger you need.
3. Select **+**, then **Add an action**, and search for "Excel run script".
4. Choose **Run script** if the script is in your OneDrive, or **Run script from SharePoint library** if your team stores it in SharePoint.
5. Set the location, library and script. Select the workbook with the file browser instead of typing its name.
6. Fill in the script's parameters, save the flow and test it.

For shared flows, I recommend the SharePoint option so that the script isn't tied to one person's OneDrive.

## How do you pass data from Power Automate to an Office Script?

Add parameters to `main`. The first parameter must be the workbook. Every further parameter shows up as a field in the action.

| You need | Declare it as | What the flow shows |
|---|---|---|
| A single value | `region: string` | A text field |
| A prefilled value | `region: string = "West"` | A field that already contains "West" |
| A fixed set of choices | `region: "West" \| "East"` | A dropdown list |
| An optional value | `note?: string` | A field you can leave empty |
| Many rows | `rows: OrderRow[]` | An array input |

Supported types are `string`, `number`, `boolean`, `unknown`, `object`, arrays of these types and objects built from them. A union has to consist of literals of one type, so `"West" | 5` doesn't work.

By default, Power Automate asks for array items one at a time. To pass a whole array, select **Switch to input entire array** in the upper-right corner of the field. The property names in your array should match the names in the script's interface.

## How do you return data from an Office Script to the flow?

Add a return type to `main` and return the value. This example takes a batch of orders, skips IDs that are already in the table and reports what happened. I wrote it for this article and haven't run it in a tenant, so test it with a copy of your workbook.

```TypeScript
interface OrderRow {
  orderId: string;
  amount: number;
}

interface ImportResult {
  added: number;
  skipped: number;
}

function main(workbook: ExcelScript.Workbook, rows: OrderRow[]): ImportResult {
  const table = workbook.getTable("Orders");
  if (!table) {
    throw new Error("Table 'Orders' was not found.");
  }

  // The first two columns of the table are OrderId and Amount.
  const current = table.getRangeBetweenHeaderAndTotal().getValues();
  const knownIds = current.map((row) => String(row[0]));
  const newRows: (string | number)[][] = [];

  rows.forEach((row) => {
    if (knownIds.indexOf(row.orderId) === -1) {
      newRows.push([row.orderId, row.amount]);
      knownIds.push(row.orderId);
    }
  });

  if (newRows.length > 0) {
    table.addRows(-1, newRows);
  }
  return { added: newRows.length, skipped: rows.length - newRows.length };
}
```

The table needs exactly two columns here, because `addRows` expects one value per column. The ID check matters when a flow runs twice: orders that are already in the table are skipped. Format the OrderId column as text first. Otherwise, Excel can turn an ID such as 00123 into the number 123, and the check no longer matches. In the flow, use the returned counts in a condition, for example to send a message only when `skipped` is greater than 0.

If you later change the parameters or the return type, redo the **Run script** step. Otherwise, the flow doesn't pick up the new fields.

## Why does an Office Script work in Excel but fail in Power Automate?

Power Automate runs the script in its own Excel session, without a user, a selection or an open window. Check these differences first:

| Symptom | Cause | Fix |
|---|---|---|
| Error at `getActiveCell`, `getSelectedRange` or `select` | No user selection exists in a flow | Name the sheet, table and range |
| The script changes the wrong sheet | `getActiveWorksheet` returns the first sheet by default | Use `getWorksheet("Name")` |
| `fetch is not defined` | External calls aren't available in a flow | Call the service in the flow and pass the result in |
| PivotTable stays old, without an error | Refresh methods do nothing in a flow | Refresh in Excel or calculate in the script |
| Times are off by hours | The flow always uses UTC | Pass the date in as a parameter |
| A parameter is missing | The signature changed or a type isn't supported | Add the action again and check the types |
| `BadGateway` | The workbook is Strict Open XML or read-only | Save as a standard .xlsx with write access |

The PivotTable row is the most dangerous one, because the run is marked as successful. For errors that do stop the flow, add [try-catch and logging](https://www.m365.fm/community/u/mirko-p/blog/power-automate-try-catch-logging-nested-child-flows/) around the action.

## What limits apply when a flow runs Office Scripts?

These limits decide how you design the flow:

- **Calls:** 3 per 10 seconds and 1,600 per user per day. The daily count resets at 12:00 AM UTC.
- **Time:** synchronous operations time out after 120 seconds.
- **Data:** 5 MB per connector request and 25 MB per workbook.
- **File lock:** a workbook can stay locked for up to 6 minutes after the connector last used it.
- **Cloud:** Run script isn't available in GCC, GCC High or DoD, according to the connector reference.

This is why **Apply to each** around **Run script** is a poor design. With 500 rows, it makes 500 calls and uses almost a third of the daily limit. One call with a 500-row array does the same job. If a batch gets close to 120 seconds, split it.

## When should you not use an Office Script?

Skip the script if a connector action already does the job, such as adding one row or sending an approval. Every script is code that someone has to maintain.

Some teams put Python behind a custom connector for simple Excel chores, which the video criticizes. [Office Scripts vs Python in Power Automate](https://www.m365.fm/community/u/mirko-p/blog/office-scripts-vs-python-power-automate/) explains when that extra service is worth it. My rule of thumb: use a connector action for one row, an Office Script for reshaping a workbook, and a separate service only for real computation.

## Sources

- [Run Office Scripts with Power Automate](https://learn.microsoft.com/en-us/office/dev/scripts/develop/power-automate-integration)
- [Tutorial: Update a spreadsheet from a Power Automate flow](https://learn.microsoft.com/en-us/office/dev/scripts/tutorials/excel-power-automate-manual)
- [Pass data to and from scripts in Power Automate](https://learn.microsoft.com/en-us/office/dev/scripts/develop/power-automate-parameters-returns)
- [Get user input for scripts](https://learn.microsoft.com/en-us/office/dev/scripts/develop/user-input)
- [Use JSON to pass data to and from Office Scripts](https://learn.microsoft.com/en-us/office/dev/scripts/develop/use-json)
- [Troubleshoot Office Scripts running in Power Automate](https://learn.microsoft.com/en-us/office/dev/scripts/testing/power-automate-troubleshooting)
- [Platform limits and requirements with Office Scripts](https://learn.microsoft.com/en-us/office/dev/scripts/testing/platform-limits)
- [Office Scripts in Excel](https://learn.microsoft.com/en-us/office/dev/scripts/overview/excel)
- [Use macro files in Power Automate flows](https://learn.microsoft.com/en-us/office/dev/scripts/develop/macros-power-automate)
- [Excel Online (Business) connector reference](https://learn.microsoft.com/en-us/connectors/excelonlinebusiness/)
