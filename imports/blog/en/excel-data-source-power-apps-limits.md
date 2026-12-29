---
title: "Excel as a Data Source for Power Apps: Limits and When to Stop"
summary: "Excel as a data source for Power Apps works for small, one-editor apps. See the documented limits, the symptoms they cause and when to move to Dataverse."
status: approved
publish: true
author: mirko-p
date: 2026-12-28
render: v2
topics: [excel, excel-online, power-apps, dataverse, power-apps-delegation, advanced-connector-policies]
video: c0WQP2_rTJ8
video_title: "Excel is NOT a Database: Why Your Power Apps Fail"
video_date: 2026-12-26
keypoints:
  - "Power Apps can use an Excel file as a live data source only if the file is stored in the cloud and the data is formatted as a table."
  - "Every action of the Excel Online (Business) connector requires write access to the file, so an app that only displays data still needs users who could edit the workbook."
  - "Updates and deletes through the Excel connector change only the first matching row when a key value occurs more than once."
  - "Microsoft warns that recalculation timeouts can make the Excel connector insert the same data multiple times because of its retry policy."
  - "Classic Power Platform data policies can't block Excel Online (Business); an advanced connector policy on a managed environment can."
  - "Power Apps doesn't attempt to detect edit conflicts for Dataverse tables, so moving to Dataverse doesn't remove the need to design for simultaneous edits."
faq:
  - q: "Can Power Apps connect to an Excel file on my computer?"
    a: "Not as a live data source. Microsoft says Power Apps can connect only to Excel files stored in the cloud, such as in OneDrive for Business. You can upload a file from your device, but Power Apps then converts the data into a Dataverse table and the original file is no longer the source."
  - q: "Why does Power Apps say my Excel data is not formatted as a table?"
    a: "The connector reads named Excel tables, not loose cell ranges. Select the range in Excel, format it as a table, save the file and connect again. A calculated column is another blocker: Microsoft says you can't use Excel data that includes one to build an app."
  - q: "Do app users need access to the Excel file itself?"
    a: "Yes. Sharing the app isn't enough. For OneDrive for Business, Microsoft tells you to share the file itself. The Excel Online (Business) connector also needs write access for every action and otherwise returns a 403 Forbidden error."
  - q: "Is a SharePoint list better than Excel for a Power App?"
    a: "For a simple shared list, usually yes. SharePoint is on Microsoft's list of data sources that support delegation, and it's a standard connector. Choose Dataverse when you need related tables, column-level security or detailed role-based access."
---

You can use Excel as a data source for Power Apps, but only for small apps where one person or process changes the data at a time. The Excel connector doesn't support simultaneous edits, handles files up to 25 MB and needs write access for every user. For shared business records, use SharePoint lists or Dataverse instead.

## Can you use Excel as a data source for Power Apps?

Yes. There are three main ways to bring Excel data into Power Apps. Only a cloud connection keeps the workbook live.

| Method | Where the data lives | Good for |
|---|---|---|
| Excel Online (Business) connector | In the workbook, in its cloud location | Prototypes and small tools with one editor |
| Static data import | Inside the app, in memory | Reference data that rarely changes |
| **Start with data** > **Upload file** | In a new Dataverse table | Apps that several people will depend on |

A live connection has two basic requirements. The file must be in cloud storage, and the data must be formatted as an Excel table. If the data includes a calculated column, Microsoft says you can't use it to build an app.

The connector limits below are documented for Excel Online (Business). Power Apps can also reach a workbook through cloud-storage connections such as OneDrive, Dropbox or Google Drive, so check which method your app uses.

## What are the limits of Excel as a data source for Power Apps?

The main limits of the Excel Online (Business) connector are a 25 MB file size, no support for simultaneous edits and required write access. Concurrency is the most serious: Microsoft warns that writing to one file from multiple clients at once can cause merge conflicts and inconsistent data.

| What users notice | Documented cause |
|---|---|
| An edit is missing or contradicts another one | Simultaneous changes from Excel, Power Automate, Logic Apps or Power Apps aren't supported |
| A saved change doesn't show up | Adds, updates and deletes can take up to 30 seconds to appear |
| The file can't be updated or deleted | It may stay locked for up to 6 minutes after the connector last used it |
| The same row appears twice | Heavy formulas or too many rows can cause a timeout, and the retry can insert data again |
| The wrong row changes | If a key value occurs twice, only the first match is updated or deleted |
| Errors at busy times | Throttling: 100 API calls per connection per 60 seconds |
| Search misses records | Non-delegable queries read only the first 500 records by default, 10,000 at most |

The last row concerns **delegation**, which means the data source does the filtering instead of the app. Excel isn't among the popular delegable sources Microsoft lists for canvas apps, so the app can show a partial result that looks complete. See [how to fix Power Apps delegation warnings](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/).

### Do app users need write access to the Excel file?

Yes. The connector requires write access to the workbook for all actions, even reading. Anyone who can use the app with their own connection can therefore also open the file and change it there, past every check you built into the app.

## Is Excel cheaper than Dataverse for Power Apps?

On license cost, yes. Excel Online (Business) is a standard connector, while Microsoft requires a standalone Power Apps plan to run apps with Dataverse. Excel's cost shows up as manual work instead: merging copies, removing duplicates, correcting reports and finding out who changed a value. My recommendation: track those hours for one month and compare them with the license cost for the app's users.

## When should you move from Excel to SharePoint or Dataverse?

Move as soon as one "stop" condition below applies. Excel is good enough when mistakes are cheap and one person owns every change.

| Question | Excel is fine | Stop using Excel |
|---|---|---|
| Who writes? | One person or one process | Several people or flows |
| Who may see the data? | Everyone who has the file | Access differs by role, row or column |
| How many records? | Safely below the app's row limit | Close to 500, or growing without a cap |
| Do you need change history? | No | Yes, per field and person |

My rule of thumb: a prototype may start in Excel, but give it an end date. A simple shared list can go to SharePoint; related or sensitive data belongs in [Dataverse](https://www.m365.fm/entity/dataverse/). See [Dataverse vs SharePoint lists](https://www.m365.fm/community/u/mirko-p/blog/dataverse-vs-sharepoint-lists-which-to-use/).

## What does Dataverse fix that Excel can't?

Dataverse enforces rules in the data platform, not in the app or file:

- **Security:** Security roles control access to records, and column-level security can protect individual columns. Privileges add up, so one broad role can undo a narrow one.
- **Auditing:** Audit logs answer who changed a record, when, and what the previous value was. You must turn auditing on for the environment, the table and the column. Logs use log storage capacity, and this auditing doesn't cover retrieve or export operations.
- **Data quality:** Typed columns, lookups and business rules check data at entry. In canvas apps, a business rule must use the table as its scope.

Dataverse doesn't settle every simultaneous edit for you, though. Microsoft states that Power Apps "does not attempt to detect conflicts for changes to Dataverse tables." Plan for two people editing the same field.

## How do you move an existing app from Excel to Dataverse?

Model the data first, load it second and switch the app last. The steps, from the video behind this article:

1. List files and owners.
2. Define tables and keys.
3. Sketch security roles.
4. Set quality rules.
5. Build in development.
6. Choose the import path.
7. Validate the data.
8. Pilot the app.
9. Cut over, with rollback criteria.
10. Monitor, then retire the file.

For the upload itself, its pitfalls and licensing, follow [Replace Excel with Power Apps and Dataverse](https://www.m365.fm/community/u/mirko-p/blog/replace-excel-with-power-apps-and-dataverse/).

## How do you stop users from falling back to Excel?

1. **Archive the workbook.** Remove its connection from every app and flow, then make it read-only.
2. **Offer the add-in.** In Power Apps, **Tables** > **...** > **Edit data in Excel** opens a Dataverse table in Excel, and **Publish** writes changes back. It handles up to one million cells. If a row fails, later rows aren't saved, but earlier ones are.
3. **Control the connector.** Excel Online (Business) can't be blocked with a classic data policy. An [advanced connector policy](https://www.m365.fm/entity/advanced-connector-policies/) can block it on managed environments. My recommendation: do this in production environments only, and check first which flows use Excel legitimately.
4. **Name the source of truth.** State in the app where the data lives and who owns it.

## Sources

- [Excel Online (Business) connector](https://learn.microsoft.com/en-us/connectors/excelonlinebusiness/)
- [SharePoint connector](https://learn.microsoft.com/en-us/connectors/sharepointonline/)
- [Connect to Excel from Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-excel)
- [Connect to cloud storage from Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/cloud-storage-blob-connections)
- [Understand delegation in a canvas app](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview)
- [Errors function in Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/functions/function-errors)
- [Security concepts in Dataverse](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds)
- [Manage Dataverse auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing)
- [Create a business rule for a table](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule)
- [Open table data in Excel](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-excel-addin)
- [Connector classification in data policies](https://learn.microsoft.com/en-us/power-platform/admin/dlp-connector-classification)
- [Advanced connector policies](https://learn.microsoft.com/en-us/power-platform/admin/advanced-connector-policies)
- [Power Platform licensing FAQ](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq)
