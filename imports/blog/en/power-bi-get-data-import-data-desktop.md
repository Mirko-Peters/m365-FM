---
title: "Power BI Get Data: How to Import Data in Power BI Desktop"
summary: "Power BI Get Data imports data in four steps: pick a connector, sign in, choose tables in Navigator, then Load or Transform Data and set Import or DirectQuery."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [power-bi-desktop, power-query, power-bi, directquery, on-premises-data-gateway]
video: rY9HxW88lfo
video_title: "Power BI Get Data: The Beginner's Guide to Importing Data"
video_date: 2026-12-03
keypoints:
  - "In Power BI Desktop, Get data sits on the Home ribbon and opens the list of connectors that Power Query uses to reach a source."
  - "Power Query Desktop connects in four stages: connection settings, authentication, data preview and query destination."
  - "The Navigator in Power Query Desktop shows at most 10,000 objects. Power Query Online has no such limit."
  - "Transform data opens the Power Query editor, where every change is saved as a step in Applied steps and replayed on each refresh."
  - "Import is the default storage mode in Power BI Desktop. You can't change an Import model to DirectQuery later."
  - "Microsoft says connectors marked Beta or Preview have limited support and shouldn't be used in production."
  - "Shared capacity allows eight scheduled refreshes per day; Premium, PPU and Fabric capacity allow up to 48."
faq:
  - q: "Does Power Query change my original Excel file or database?"
    a: "No. Microsoft Learn states that the underlying data isn't changed. Power Query Editor only shapes its own view of the data, and the steps are stored in the query, not in the source."
  - q: "Why is a connector missing from my Get Data list?"
    a: "Some connectors must be enabled first under File > Options and settings > Options > Preview features. These are Beta or Preview connectors, and a connector in preview in Power BI Desktop might not work in the Power BI service until it becomes generally available."
  - q: "Can I connect to a custom API secured with Microsoft Entra ID?"
    a: "Not today. Microsoft Learn states that you can't currently connect to custom data sources secured through Microsoft Entra ID."
  - q: "Can one report combine Import and DirectQuery tables?"
    a: "Yes. A composite model mixes Import and DirectQuery and lets you set the storage mode per table. This is the way out when you need one live table without giving up import speed for the rest."
  - q: "Do I need a gateway for an Excel file on SharePoint or OneDrive?"
    a: "No. Power BI checks files on OneDrive or SharePoint Online about every hour without a gateway. A gateway is only needed for on-premises sources such as a file share or a local SQL Server."
---

Get data is the Power BI Desktop command that connects a report to a data source through Power Query. To import data, select **Get data** on the Home ribbon, pick a connector, sign in, choose your tables in the Navigator, then select **Load** or **Transform data**. For most sources you also choose a storage mode, Import or DirectQuery. That choice decides report speed and data freshness more than anything you build later.

## How do you use Get Data in Power BI Desktop?

You start from **Home > Get data**, pick a source and work through four stages. Power Query, the data engine built into Power BI Desktop, runs each stage and saves the result as a query.

Microsoft Learn names the four stages of Power Query Desktop as follows:

1. **Connection settings:** where the data lives. A file path, a server and database name, or a URL.
2. **Authentication:** how you prove access. Options include Windows, Basic (username and password), Database, API Key, Anonymous, Organizational account (OAuth 2.0) and Service Principal.
3. **Data preview:** the **Navigator** window lists tables, sheets or lists on the left and sample rows on the right. Tick the tables you need.
4. **Query destination:** **Load** sends the data straight into the model. **Transform data** opens the Power Query editor first.

For an Excel workbook that means: **Get data**, select **Excel** and **Connect**, select the file, tick the sheets in Navigator, then load. The tables appear in the **Data** pane (called the **Fields** pane in older releases).

The saved query is a recipe, not a copy-paste. Every refresh replays the same connection, sign-in and steps. If the password behind stage 2 changes, scheduled refresh fails until someone updates the credentials.

## Which data sources can Power BI Get Data connect to?

Power BI connects to files, databases, Azure services, Microsoft Fabric items, Power Platform sources such as Dataverse, and online services. The full, current list lives in the Power Query connector reference on Microsoft Learn. Use the search box in the Get Data window instead of browsing categories.

Two limits are worth knowing before you start:

- The Navigator in Power Query Desktop shows at most **10,000 objects**.
- You can't currently connect to **custom data sources secured through Microsoft Entra ID**.

Microsoft also states that any connector marked **Beta** or **Preview** "has limited support and functionality, and shouldn't be used in production environments."

The dialog itself is changing. A **New Power Query experience** is in preview (File > Options and settings > Options > Preview features). It adds a **OneLake catalog** section, so you can find and use Fabric data items you already have access to instead of building a new connection. The legacy category-based Get Data dialog is still available.

For a worked example with one source, see [how to connect a SharePoint list to Power BI](https://www.m365.fm/community/u/mirko-p/blog/connect-sharepoint-list-to-power-bi/).

## Should you select Load or Transform Data?

Select **Transform data** whenever the source isn't already clean. Load is fine only for tidy tables with correct column types.

Transform data opens the Power Query editor. Every change you make, such as removing a column, fixing a date type or filtering blank rows, is saved as a step under **Applied steps**. When you are done, select **Close & Apply**. Your original file or database is not changed. Power Query only shapes its own view of the data.

| Choice | What happens | Use it when |
|---|---|---|
| Load | Data goes into the model as-is | The source is a clean table with correct types |
| Transform data | Power Query editor opens first, steps are saved | Extra columns, wrong types, blank rows, monthly files |
| Transform data later | Home > Transform data opens the same editor | You selected Load and spot problems afterward |

Take a folder where a new sales file lands each month, and each file carries a notes column nobody needs. Remove that column once in Power Query, and the step runs again on every refresh. My rule of thumb: if you would fix it by hand in Excel next month, fix it in Power Query now.

If you already clean data in Excel, the same engine is there too: [Power Query in Excel](https://www.m365.fm/community/u/mirko-p/blog/power-query-in-excel-how-to-use/) uses the same Applied steps idea.

## Import or DirectQuery: which mode should you pick in Get Data?

Pick Import unless you have a specific reason not to. Import is the default mode in Power BI Desktop and, according to Microsoft, "the most common mode used to develop semantic models", with fast in-memory queries.

For sources such as SQL Server, the connection dialog lets you select the **Import** or **DirectQuery** data connectivity mode.

| | Import | DirectQuery |
|---|---|---|
| Where data lives | A copy in the model, in memory | Stays in the source, queried on each click |
| Freshness | As of the last refresh | Current data |
| Speed | Fast | Only as fast as the source |
| Hard limits | Refresh quotas and duration | By default, queries against cloud sources fail above 1 million returned rows; service queries time out after four minutes |
| Switch later | Can't change to DirectQuery | Can switch to Import, not back |

DirectQuery sounds more advanced, so beginners pick it, and then their first report feels slow. My recommendation: choose DirectQuery on purpose when the data is too large to import or must be current to the minute. Otherwise import. A composite model can mix both modes per table. For the full comparison including Direct Lake in Fabric, read [Direct Lake vs Import vs DirectQuery](https://www.m365.fm/community/u/mirko-p/blog/direct-lake-vs-import-vs-directquery/).

## How do you refresh imported data after publishing?

Imported data is a snapshot, so you set up scheduled refresh in the Power BI service after you publish. The limits depend on capacity:

- **Shared capacity:** up to eight scheduled refreshes per day. The quota resets daily at 12:01 AM local time. A refresh must finish in less than two hours.
- **Premium, PPU or Fabric capacity:** up to 48 refreshes per day. On Premium, a refresh can run up to five hours.
- A full refresh needs about twice the memory of the semantic model, because Power BI keeps a copy online to answer queries while it loads.

On-premises sources need a gateway. Microsoft recommends an enterprise [on-premises data gateway](https://www.m365.fm/entity/on-premises-data-gateway/) instead of a personal gateway, and a semantic model can use only one gateway connection. Install it on a server that stays on, not on a laptop.

Files on OneDrive or SharePoint Online need no gateway. Power BI checks them about every hour. One trap: refresh tracks the file's item ID. Copying a new file over the old one creates a new ID and breaks refresh. Upload and replace the file instead.

## Sources

- https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-quickstart-connect-to-data
- https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-sources
- https://learn.microsoft.com/en-us/power-query/get-data-experience
- https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-query-overview
- https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand
- https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-use-directquery
- https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data
- https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models
- https://learn.microsoft.com/en-us/power-query/connectors/sql-server
- https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-field-list
