---
title: "Dynamics 365 Finance Power BI: How to Connect Your F&O Data"
summary: "Dynamics 365 Finance Power BI connection options compared: Fabric link, Business performance analytics, embedded reports, Synapse Link CSV and OData."
status: approved
publish: true
author: mirko-p
date: 2027-01-02
render: v2
topics: [d365-finance-operations, power-bi, fabric, direct-lake, financial-dimensions, odata]
video: G9Wn-q7TjFc
video_title: "D365 F&O Reporting: Solve Financial Data Silos with Microsoft Fabric"
video_date: 2027-01-01
keypoints:
  - "Link to Microsoft Fabric makes finance and operations tables available in a Fabric lakehouse without your own storage account, Synapse workspace or Spark pool."
  - "Microsoft says OData endpoints are still supported for Power BI but intended for legacy solutions."
  - "The Synapse Link Delta Lake export has been closed to new customers since October 15, 2026, and existing customers must move off it by December 2027."
  - "Business performance analytics is included in the Dynamics 365 Finance license, refreshes twice a day and covers up to eight quarters of data."
  - "Finance and operations tables are not selected automatically in a Fabric link. You pick them under Finance and Ops in the Select Tables step."
  - "Fabric link updates typically take up to one hour to appear, so Power BI reports built on it are near real time, not live."
faq:
  - q: "Do I need a Fabric capacity to report on Dynamics 365 Finance in Power BI?"
    a: "For Fabric link, yes: Microsoft requires a Power BI Premium license or Fabric capacity, and a Fabric trial capacity also works for a test. Embedded analytical workspaces don't need a separate Power BI license, because the Power BI Embedded service license is bundled with the application."
  - q: "Why does my OData report show only one company?"
    a: "By default, OData returns only data from the user's default company. Add the query option cross-company=true to get data from all companies the user has access to. To read one other company, combine it with a filter on dataAreaId."
  - q: "Can I use data entities instead of tables in Fabric?"
    a: "Plan on tables. Microsoft documents data entities for Azure Synapse Link, not for Fabric link. There you enable the entity as a virtual table in Dataverse and turn on change tracking, which isn't possible for all finance and operations entities. Enabled entities start with the prefix mserp_."
  - q: "Can I build a rolling forecast on the connected data?"
    a: "Yes, but the connection only delivers the history. Build the actuals model first, reconcile it, and then add forecast values as a separate table with a version and a creation date. That way you can compare each forecast with the actuals that followed."
  - q: "Does the Fabric capacity have to be in the same region as Dynamics 365?"
    a: "Not for Fabric link, which supports cross-region and cross-geography links from Dataverse. Business performance analytics is different: its Fabric workspace must be in the same Azure region as the Dataverse environment. A Direct Lake semantic model must also be in the same region as its lakehouse."
---

To connect Dynamics 365 Finance to Power BI, use Link to Microsoft Fabric for most new reporting projects. It makes finance and operations tables available in a Fabric lakehouse, and Power BI reads them through a semantic model. Use Business performance analytics for prebuilt finance reports, embedded Power BI for in-app workspaces, and OData only for small legacy reports.

This guide reflects Microsoft Learn as of January 1, 2027. "F&O" means the finance and operations apps, including Dynamics 365 Finance.

## Which Dynamics 365 Finance Power BI option should you choose?

Choose by where the data has to end up: Fabric, your own warehouse, or the Finance app.

| Option | Best for | Freshness | Main limit |
|---|---|---|---|
| Link to Microsoft Fabric | New custom reports, several data sources | Typically up to 1 hour | Needs capacity; uses Dataverse database storage |
| Business performance analytics | Prebuilt finance reports | Twice a day | Up to eight quarters of data |
| Embedded Power BI on Entity store | Reports inside F&O workspaces | Depends on the Entity store refresh | Needs a development environment and deployment |
| Azure Synapse Link, CSV | Feeding your own data warehouse | Time interval you set | You build the processing |
| OData | Small legacy reports | At each refresh | Intended for legacy solutions; pages of up to 10,000 records |

Check Business performance analytics first. If its model doesn't answer your questions, use Fabric link.

### Can you still connect Power BI to F&O with OData?

Yes, but avoid it for new analytical work. Microsoft's training says OData endpoints are supported but [intended for legacy solutions](https://learn.microsoft.com/en-us/training/modules/build-reports-finance-operations/02-power-bi-reports). To maintain an existing report, use the [OData service root](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/odata): your F&O root URL followed by `/data`. Add `?cross-company=true` to the entity URL if you need more than the user's default company.

### Is Azure Synapse Link still an option?

Yes, but new customers can only use the CSV export. The Delta Lake (Parquet) export with your own storage account, Synapse workspace and Spark pool [is deprecated](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-select-fno-data). It closed to new customers on October 15, 2026; existing customers must move to CSV output or Fabric link by December 2027.

## How do you connect Dynamics 365 Finance to Power BI with Fabric link?

Create the link in Power Apps, pick tables, and build a semantic model on the lakehouse.

### What do you need first?

- **F&O environment:** a Tier-2 sandbox or higher, or one provisioned with an ERP-based template, on a supported build. The general version list starts at 10.0.36, but low-latency sync has [higher minimum builds](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/fabric-link-to-data-platform), listed for 10.0.47 through 10.0.49.
- **Dataverse:** the System Administrator role in the Power Platform environment.
- **Fabric:** administrator of the workspace, plus Capacity Contributor permissions or capacity administrator access.
- **Tenant settings:** permission to create Fabric items and workspaces, and OneLake access for apps external to Fabric.

### What are the steps?

These steps follow Microsoft Learn; I haven't run them for this article.

1. Sign in to Power Apps and select the environment linked to your F&O apps.
2. Select **Link data** > **+ New link** > **Link data via Fabric**.
3. In **Setup Configuration**, choose the workspace and create the connection. Microsoft recommends workspace identity.
4. In **Select Tables**, select **Finance and Ops** and choose your tables. They aren't selected by default.
5. Review and select **Finish**. Tables show as unidentified until the initial sync completes.
6. Create a semantic model on the lakehouse tables and build the Power BI report on it.

For standard F&O tables, you don't define virtual tables or enable change tracking one by one. Custom tables do need change tracking. For missing tables or a stuck sync, use the [Fabric link troubleshooting guide](https://www.m365.fm/community/u/mirko-p/blog/troubleshoot-dynamics-365-finance-fabric-link-synapse-link-direct-lake/).

### How current is the data?

Incremental updates [typically take up to one hour](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/fabric-link-faq) to appear. Plan for near real time, not the "up to the minute" numbers promised in the video. A few system tables, including `DATAAREA` and `USERINFO`, refresh only once a day.

## When is Business performance analytics the better choice?

Business performance analytics is a reporting tool [included in the Dynamics 365 Finance license](https://learn.microsoft.com/en-us/dynamics365/finance/business-performance-analytics/business-performance-analytics-home-page), with preconfigured reports and a dimensional model.

Check these limits first:

- Data refreshes twice a day, at 12:00 AM and 12:00 PM UTC.
- Reports cover up to eight quarters.
- It requires Finance version 10.0.45 or later.
- A linked Fabric workspace must be in the same Azure region as the Dataverse environment.

## When should you use embedded Power BI in Finance?

Use embedded Power BI when users need analytics inside an F&O workspace. These reports query the Entity store, a database built for Power BI integration, through DirectQuery.

The [Power BI Embedded license is bundled](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/analytics/power-bi-embedded-integration) with the application. The trade-off is development effort: extending the reports [requires a development environment](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/analytics/author-distribute-power-bi-reports). Connecting to the Entity store from PowerBI.com with DirectQuery also requires a Power BI Pro license.

## How do you model F&O tables for Power BI?

Raw F&O tables aren't report-ready. Add a transformation step between the lakehouse and the report:

- **Financial dimensions:** ledger account combinations are stored in `DimensionAttributeValueCombination`. Join on its record ID, not on `DisplayValue`, because [the display value doesn't uniquely identify a record](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/financial/ledgeraccountcombinations).
- **Derived tables:** fields from a base table aren't included. For `DirPerson`, you also need `DirPartyTable`.
- **Renamed and shortened fields:** ID fields become `FnO_Id`, and memo and other long text fields are cut to 2,000 characters.
- **Inconsistent codes:** if one budget uses "BU01" and another "business unit 01", as in the video's example, add a mapping table.

Keep the joins in materialized tables. Direct Lake on OneLake [can't use non-materialized SQL views](https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview), and Direct Lake on SQL falls back to DirectQuery for them unless fallback is disabled, in which case the queries fail. See [Direct Lake, Import and DirectQuery compared](https://www.m365.fm/community/u/mirko-p/blog/direct-lake-vs-import-vs-directquery/).

## How do you check that Power BI matches Dynamics 365 Finance?

Reconcile the Power BI model to the trial balance before you share any report. I recommend this order:

1. Pick one legal entity and one closed period.
2. Compare the total per main account with the trial balance in Finance.
3. Add dimensions such as department, and route blanks to a visible "Unassigned" member.
4. Compare the vendor and customer totals with their ledger accounts.
5. Show the last data update on every report page.

Don't assume that F&O security roles carry over to your lakehouse and semantic model. Define access there and test it with a restricted user.

Start small: one legal entity, actuals against budget, and only the tables that the report needs. Linked tables consume Dataverse database capacity.

## Sources

- [Learn: Choose finance and operations data in Azure Synapse Link for Dataverse](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-select-fno-data)
- [Learn: Configure your environment and link to Microsoft Fabric](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/fabric-link-to-data-platform)
- [Learn: Fabric Link FAQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/fabric-link-faq)
- [Learn: What is Business performance analytics?](https://learn.microsoft.com/en-us/dynamics365/finance/business-performance-analytics/business-performance-analytics-home-page)
- [Learn: Prerequisites for Business performance analytics](https://learn.microsoft.com/en-us/dynamics365/finance/business-performance-analytics/configure-bpa)
- [Learn: Connect Business performance analytics data to Microsoft Fabric](https://learn.microsoft.com/en-us/dynamics365/finance/business-performance-analytics/bpa-fabric)
- [Learn: Power BI Embedded integration](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/analytics/power-bi-embedded-integration)
- [Learn: Features available through the Power BI integration](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/analytics/power-bi-integration)
- [Learn: Create analytical reports by using Power BI Desktop](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/analytics/author-distribute-power-bi-reports)
- [Learn: Create and modify reports by using Power BI](https://learn.microsoft.com/en-us/training/modules/build-reports-finance-operations/02-power-bi-reports)
- [Learn: Open Data Protocol (OData)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/odata)
- [Learn: Ledger account combinations](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/financial/ledgeraccountcombinations)
- [Learn: Direct Lake overview](https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview)
