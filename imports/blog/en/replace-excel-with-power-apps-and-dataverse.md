---
title: "Replace Excel with Power Apps and Dataverse: When and How"
summary: "Replace Excel with Power Apps and Dataverse when several people edit the same data or rules must apply to all. Signals, migration steps and licensing."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [excel, power-apps, dataverse, power-apps-delegation, default-environment, power-apps-premium]
video: NczYM5V2UOw
video_title: "Power Apps & Dataverse: Why Your Spreadsheets Fail"
video_date: 2026-12-02
keypoints:
  - "Microsoft states that simultaneous edits to one Excel file from Excel, Power Automate, Logic Apps or Power Apps aren't supported by the Excel Online (Business) connector."
  - "The Excel Online (Business) connector supports files up to 25 MB and can lock a file for up to 6 minutes after its last use."
  - "Excel isn't among the delegable data sources Microsoft lists for canvas apps; Dataverse, SharePoint, SQL Server and Salesforce are."
  - "The Upload file option under Start with data converts an Excel file of up to 5 GB into a Dataverse table."
  - "Microsoft says Dataverse business rules validate data across columns and tables regardless of the app used to create the data."
  - "Running apps with Dataverse requires a standalone Power Apps plan; Microsoft 365 licenses alone aren't enough."
faq:
  - q: "Can Power Apps keep using my Excel file instead of moving the data?"
    a: "Yes. With Start with data and the Excel Online (Business) connector, the workbook stays in its cloud location, such as OneDrive for Business. The data must be formatted as a named table. This works for small, single-team apps, but the connector's limits on concurrent edits and file size still apply."
  - q: "What happens to Excel values that don't match the new column type?"
    a: "Microsoft documents that if you change a column data type during upload and some existing values don't match the new type, Power Apps removes those values when it generates the table. Clean text such as 'n/a' out of date and number columns before you upload."
  - q: "Do I need Power Apps Premium to replace a spreadsheet with Dataverse?"
    a: "For production use, yes, or another standalone plan such as per app. Microsoft's licensing FAQ says a standalone Power Apps plan is needed to run apps with Dataverse. Each Power Apps Premium license also adds 250 MB of Dataverse database and 2 GB of file capacity to the tenant."
  - q: "Should attachments and photos go into Dataverse?"
    a: "They can, but file and image columns count against Dataverse file capacity, which is separate from database capacity. My rule of thumb: if the app is mostly documents, keep the files in SharePoint and store the record and a link in Dataverse."
---

Replace Excel with Power Apps and Dataverse when a spreadsheet has turned into a shared system: several people edit it at once, the same rules must apply to everyone, or other tools such as flows and reports depend on it. Microsoft's Excel connector doesn't support simultaneous edits from multiple clients; Dataverse gives the data typed columns, shared business rules and central security instead. The move itself takes one upload: **Start with data > Upload file** turns the workbook into a Dataverse table and generates an app on top of it.

Excel isn't the problem. It is a great tool for one person analyzing data. It becomes a problem when a team uses one workbook as its database, because nothing in the file owns the truth: no enforced column types, no shared validation, no row-level access.

## When should you replace Excel with Power Apps and Dataverse?

Move when two or more of the following signals are true. One signal alone is usually a reason to tidy the file, not to rebuild it.

| Signal | Keep Excel | Move to Power Apps + Dataverse |
|---|---|---|
| Who edits | One person or one at a time | Several people at the same time |
| Data rules | Informal, checked by eye | Required fields and validation for everyone |
| Structure | One flat table | Related tables, such as customers and orders |
| Access | Everyone sees everything | Different users see different rows or columns |
| Consumers | The file itself | Apps, Power Automate flows and Power BI reports |
| Size | Well under 25 MB | Growing toward connector limits |
| Device | Desk work | Phones and tablets in the field |

My rule of thumb: if someone exports the sheet every Friday, cleans it by hand and emails it around, the process has already outgrown the file.

## Why does Excel break as a shared data source for Power Apps?

Excel breaks because the Excel Online (Business) connector is built for files, not for concurrent transactions. Microsoft documents these limits for the connector:

- **No concurrent writers.** "Simultaneous file modifications made by other connectors, or manual edits are not supported." Writing to one file from Excel Desktop, Excel for the web, Power Automate, Logic Apps or Power Apps at the same time "can cause possible merge conflicts and data inconsistency."
- **File locks.** A file may be locked for an update or delete for up to 6 minutes after the connector last used it.
- **Size.** The maximum supported file size is 25 MB.
- **Delays.** Adds, updates and deletes can take up to 30 seconds to take effect after a successful response.
- **Throttling.** Each connection allows 100 API calls per 60 seconds.

Then there's delegation. **Delegation** means the data source filters and sorts on the server. Microsoft lists Dataverse, SharePoint, SQL Server and Salesforce as delegable sources; Excel isn't on that list. For non-delegable queries, Power Apps fetches only the first 500 records by default (maximum 10,000) and works with those. Apart from a delegation warning at design time, nothing fails, so a growing table quietly returns incomplete results. More on that in [how to fix Power Apps delegation warnings](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/).

## What does Dataverse do that a spreadsheet can't?

Dataverse is Microsoft's managed data store for business apps: Microsoft describes it as a way to "securely store and manage data that's used by business applications," with data held in tables.

Compared with a workbook, four things change:

1. **Typed columns.** Each column holds one data type, so a date column stays a date.
2. **Relationships.** An order row points to its customer row. Update the customer's phone number once and every related order sees it.
3. **Rules in the data.** Business rules "validate data across multiple columns and tables, and provide warning and error messages, regardless of the app used to create the data." You define a rule once on the table instead of rebuilding it in each app.
4. **Central security.** You can combine business units, role-based security, row-based security and column-based security instead of hiding columns in each app.

The same tables feed Power Apps, Power Automate and Power BI, and Dynamics 365 apps store their data in Dataverse too. For the basics, see [what is Microsoft Dataverse](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## How do you replace an Excel spreadsheet with Power Apps?

The fastest route is **Start with data > Upload file** on the Power Apps home screen. Power Apps converts the uploaded Excel file into a Dataverse table and generates an app on top of it.

The documented steps:

1. On the Power Apps home screen, select **Start with data**.
2. Select **Upload file**, then **Select from device**, and pick the Excel file.
3. Review and edit the table name, column names and data types.
4. Choose **Row ownership**.
5. Select **Save and open app**.

The maximum file size is 5 GB. Power Apps uploads the first 20 rows right away and the rest in the background.

Two cautions from Microsoft's documentation. If you change a column type and existing values don't match it, those values are removed. And the upload doesn't take the environment's data format setting into account, so check dates and decimals after import. For repeat imports or reshaping, Dataverse also supports Power Query, the same tool you know from Excel and Power BI. The Copilot variant is covered step by step in [turn an Excel spreadsheet into a Power App with Copilot](https://www.m365.fm/community/u/mirko-p/blog/turn-an-excel-spreadsheet-into-a-power-app-with-copilot/).

My recommendation: sketch the tables on paper first. Spreadsheets often hide two or three tables in one sheet, and splitting them later means rebuilding the app.

## What mistakes should you avoid when replacing a spreadsheet?

Most failed migrations treat Dataverse like a bigger spreadsheet. Watch for these:

- **Building in the default environment.** Every licensed user is a maker there, and Microsoft states it "doesn't provide any backup guarantees and shouldn't be used for production workloads." Use a production environment for apps you depend on.
- **Storing every file in Dataverse.** Attachments and file or image columns count against file capacity, audit records against log capacity, everything else against database capacity. For document-heavy apps, keep the files in SharePoint and store a link in Dataverse.
- **Skipping the data model.** Copying the sheet's flat layout one to one brings its duplicates with it.
- **Sharing with everyone.** Security roles only help if you assign narrow ones.

## What does Dataverse cost compared with Excel?

Excel data in OneDrive or SharePoint uses a standard connector, while Dataverse needs a standalone license. Microsoft's licensing FAQ says a standalone Power Apps plan "is still needed to run apps/flows/bots with Dataverse"; Microsoft 365 licenses aren't enough.

Each [Power Apps Premium](https://www.m365.fm/entity/power-apps-premium/) license adds 250 MB of Dataverse database and 2 GB of file capacity to the tenant pool; a per app license adds 50 MB and 400 MB. When capacity runs low, tenant admins receive capacity notifications. In overage, operations such as creating, copying or restoring environments are blocked; they each need at least 1 GB of free capacity. For learning, the Power Apps Developer Plan is free but not intended for production use.

My take: the license is the visible cost, but design decides the bill. Typed tables with few attachments stay small for a long time.

## Sources

- https://learn.microsoft.com/en-us/connectors/excelonlinebusiness/
- https://learn.microsoft.com/power-apps/maker/canvas-apps/get-started-create-from-data
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/get-started-create-from-blank
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro
- https://learn.microsoft.com/en-us/power-platform/admin/environments-overview
- https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage
- https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq
