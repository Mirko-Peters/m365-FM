---
title: "Business Central to Fabric: APIs vs bc2adls vs Mirroring"
summary: "Business Central to Fabric works three ways: APIs, the unsupported bc2adls code sample, or mirroring into OneLake. Compare limits, costs and the right choice."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [dynamics-365-business-central, fabric, fabric-mirroring, onelake, power-bi, odata]
video: e4_tqEEYFLc
video_title: "Microsoft Fabric vs Business Central: Which One for Your Data?"
video_date: 2026-12-05
keypoints:
  - "Business Central online supports reading data only through APIs, either standard APIs or custom API pages and queries."
  - "Business Central mirroring to Fabric replicates selected companies and tables into an open mirrored database in OneLake in Delta Parquet format."
  - "Mirroring supports up to 1,000 selected tables across manual selections and configuration packages, and it is a production-ready preview."
  - "Business Central online limits OData V4 traffic to 6,000 requests per user in a 5-minute sliding window and returns HTTP 429 when the limit is exceeded."
  - "Microsoft lists bc2adls as unsupported, so a new project that depends on it takes on ownership of open source code."
  - "Mirroring needs an active Fabric capacity. Replication compute is not charged, but querying through SQL, Power BI or Spark is billed as usual."
faq:
  - q: "Does Business Central mirroring to Fabric work with Business Central on-premises?"
    a: "Microsoft documents the mirroring setup for Business Central online only. The Fabric workspace must be in the same Microsoft Entra tenant as the environment. On-premises installations can read the database directly or take a backup for a historical load instead."
  - q: "Can I mirror custom tables from my own extensions?"
    a: "Yes, if they pass the app's export validation. Microsoft says you can select standard and extension tables, but not every AL table or field is eligible. Check the synchronization results after you add a table."
  - q: "How often does mirrored Business Central data refresh in Fabric?"
    a: "The Minutes Between Exports setting controls the interval between continuous export runs. End-to-end latency also includes the export work and Fabric's ingestion, so Microsoft gives no fixed completion time. Plan reports around minutes, not seconds."
  - q: "Are deleted Business Central records removed from the mirrored copy?"
    a: "Yes. Microsoft's FAQ states that mirroring supports deleted records. After schema changes in source tables or extensions, review the synchronization results and use Reset table if a table needs a new full snapshot."
  - q: "What happens to mirroring if the Fabric capacity is paused?"
    a: "Replication stops. Microsoft states that a paused or deleted capacity stops Fabric replication, so the workspace must stay assigned to an active capacity for the copy to stay current."
---

Business Central to Fabric integration works in three ways: pull data through Business Central APIs, copy data with the unsupported bc2adls code sample, or use Business Central data mirroring, which replicates selected companies and tables into OneLake. For new projects with many tables, mirroring is the strongest default. For a few reports, the built-in Power BI connection is often enough.

## Do you need Fabric for Business Central reporting?

Not always. If you only need a handful of Power BI reports on Business Central data, the existing Power BI integration usually covers it without Fabric.

Business Central is a transactional system built to record orders, invoices and ledger entries. Analysis scans years of history across departments, and heavy queries against the live system compete with the people booking orders.

Microsoft's [Power BI guidance for Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/admin-powerbi) covers Marketplace apps and data exposed through API pages or OData web services.

Fabric earns its place when one of these is true:

- You need to blend Business Central with other systems, such as a point-of-sale system, a CRM or another ERP company.
- The data volume and number of questions exceed what the built-in reports handle comfortably.
- Several tools, including AI agents, should work from one shared copy of the data in [OneLake](https://www.m365.fm/entity/onelake/).

Rule of thumb: if the business question lives inside Business Central, answer it there. If it spans systems or needs serious reshaping, move the data.

## Business Central to Fabric: how do the three methods compare?

The three methods differ in who maintains the pipeline and how they handle volume. APIs give the most control, bc2adls depends on community code, and mirroring is the managed option.

| Criterion | Business Central APIs | bc2adls | Business Central mirroring |
|---|---|---|---|
| Support status | Supported, the only supported read option online | Listed as unsupported by Microsoft | Production-ready preview |
| Who maintains it | You | You or the community | Microsoft |
| Incremental loads | You build them with `lastModifiedDateTime` filters | Depends on how you configure bc2adls | Initial snapshot plus incremental sync |
| Scale | Limited by OData request limits | Depends on your setup | Up to 1,000 selected tables, multiple companies |
| Lands in | Wherever your pipeline writes | Azure Data Lake Storage | Open mirrored database in OneLake (Delta Parquet) |
| Best for | Small, well-defined scopes | Existing deployments that work | New projects with many tables or companies |

## How do Business Central APIs handle data extraction?

APIs are the only supported way to read Business Central online data. They can be the standard APIs that ship with Business Central or custom APIs that you build in Visual Studio Code and ship as an extension.

For incremental loads, filter on `lastModifiedDateTime`, which maps to the `SystemModifiedAt` field. That retrieves only the records added or changed since your last successful read. Microsoft's [data extraction guidance](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-extract-data) also recommends setting `DataAccessIntent = ReadOnly` on API pages so reads go to the read-only replica, and tracking a watermark so pipelines can be rerun safely.

Business Central online enforces these OData V4 limits. Rate and concurrency apply per user; page size and timeout apply per environment:

- **Rate:** 6,000 requests per user in a 5-minute sliding window. Above that, the service returns `429 - Too Many Requests`.
- **Concurrency:** 5 requests processed at the same time per user. Others wait in a queue for up to 8 minutes, then get `503 - Service Temporarily Unavailable`.
- **Page size:** 20,000 entities per request. Above that, `413 - Request Entity Too Large`.
- **Timeout:** 8 minutes per request, then `408 - Request Timeout`.

Throughput shapes the first load. Microsoft says 2 MB per second per API call isn't unusual. At that rate, a 100-GB database can take up to one day to load. For the historical load, Microsoft suggests exporting a BACPAC from the Business Central admin center and restoring it to Azure SQL Database or SQL Server, then switching to delta loads.

## Is bc2adls still a good option?

bc2adls is a code sample that transfers Business Central data from the Business Central Server directly to an Azure Data Lake Storage data lake. Microsoft's extraction guidance labels it unsupported.

My recommendation: if you already run bc2adls and it works, there is no urgent reason to rebuild. For a new project, it means you own open source code in the middle of your architecture.

## How does Business Central mirroring to Fabric work?

Business Central data mirroring connects Business Central online to an open mirrored database in a Fabric workspace. You choose companies and tables, and Business Central sends an initial snapshot and then ongoing changes into OneLake.

The [Business Central mirroring documentation](https://learn.microsoft.com/en-us/dynamics365/business-central/admin-fabric) lists the setup steps:

1. Create an open mirrored database in a Fabric workspace.
2. Create a service principal in Microsoft Entra for the **Dynamics 365 Business Central Fabric Export** application.
3. Grant the service principal access to the workspace.
4. Connect Business Central to the workspace and database.
5. Select companies and tables, manually or with Microsoft's configuration package of standard tables.
6. Start synchronization and monitor each run.

Finishing the assisted setup guide does not start synchronization. You must choose **Start synchronization** separately. The mirrored database includes a SQL analytics endpoint, and Fabric IQ, Power BI and Data Factory can read the Delta tables without calling Business Central APIs again. For general mirroring behavior, see [Fabric mirroring: what it is, costs and limits](https://www.m365.fm/community/u/mirko-p/blog/fabric-mirroring-what-it-is-costs-limits/).

Microsoft labels the feature a production-ready preview under supplemental terms of use, with no general availability date on Microsoft Learn. Check the status before you commit production reporting to it.

## What does Business Central mirroring cost?

Mirroring requires an active Fabric capacity. Fabric does not charge for the background compute used for replication, and mirrored storage has a free allowance based on capacity size.

Querying the mirrored data through SQL, Power BI or Spark consumes capacity as usual, so the bill grows with query volume, not replication. For open mirroring, which Business Central uses, the [Fabric mirroring overview](https://learn.microsoft.com/en-us/fabric/mirroring/overview) states one free terabyte of mirroring storage for every capacity unit (CU) you purchase, so an F64 capacity includes 64 TB. Above that limit, or while the capacity is paused, you pay for OneLake storage.

## What usually goes wrong with Business Central to Fabric projects?

The most common problem is not technical: moving data does not fix meaning. If finance and sales define revenue differently, OneLake reproduces that disagreement.

The second is scope creep in hand-built pipelines: one API call grows into dozens of tables, several companies and custom retry logic. Once you maintain more than a few extraction endpoints, evaluate mirroring before you write more code.

Before buying capacity, answer three questions: why does this need Fabric, how will you read data without hurting the live system, and what will it cost to run every month? For the wider design pattern, see [why OneLake keeps one copy of your data](https://www.m365.fm/community/u/mirko-p/blog/what-is-onelake-one-copy-principle/), and the [Business Central entity page](https://www.m365.fm/entity/dynamics-365-business-central/) for related topics.

## Sources

- [Business Central data mirroring to Microsoft Fabric](https://learn.microsoft.com/en-us/dynamics365/business-central/admin-fabric)
- [Business Central Fabric mirroring FAQ](https://learn.microsoft.com/en-us/dynamics365/business-central/fabric-faq)
- [Business Central data extraction methods](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-extract-data)
- [Business Central operational limits online](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/operational-limits-online)
- [Using Power BI with Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/admin-powerbi)
- [Mirroring in Microsoft Fabric overview](https://learn.microsoft.com/en-us/fabric/mirroring/overview)
