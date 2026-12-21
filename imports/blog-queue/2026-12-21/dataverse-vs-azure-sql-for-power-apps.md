---
title: "Dataverse vs Azure SQL for Power Apps: Which Backend to Pick"
summary: "Dataverse vs Azure SQL for Power Apps: both need premium licenses. Pick Dataverse for governed maker apps, SQL when a DBA team owns heavy queries."
status: review
publish: false
author: mirko-p
date: 2026-12-21
render: v2
topics: [dataverse, azure-sql-database, power-apps, sql-server, dataverse-virtual-tables, power-apps-premium]
video: mfF22ESMbgw
video_title: "The Dataverse Migration Nobody Wants But Needs – SharePoint Lists vs Dataverse vs SQL, Costs, Licensing"
video_date: 2026-12-08
keypoints:
  - "Microsoft classifies the Azure SQL and SQL Server connectors as premium, so a Power Apps app on SQL needs the same standalone license as an app on Dataverse."
  - "A user accessing an app running on Dataverse needs a Power Apps per app or per user license, according to Microsoft's licensing FAQ."
  - "Dataverse capacity grows per license: each Power Apps per user license adds 250 MB database and 2 GB file capacity to the tenant pool."
  - "Dataverse includes role-based security, row sharing, column-level security and automatic system backups as platform features."
  - "Dataverse, SharePoint and SQL Server all support delegation in canvas apps; non-delegable queries return 500 rows by default and 10,000 at most."
  - "A Dataverse virtual table can show SQL Server data in Dataverse without copying it, but creating one requires a Dataverse license, not a Microsoft 365 license."
faq:
  - q: "Is Azure SQL cheaper than Dataverse for Power Apps?"
    a: "Not automatically. Both require standalone Power Apps licenses for every app user, because the SQL connectors are premium. Azure SQL Database is billed separately through your Azure subscription (vCore or DTU purchasing model), plus the staff time to run the database, while Dataverse adds capacity that may need add-ons as data grows. Compare the full cost, including people, not just storage."
  - q: "Can Power Apps users connect to Azure SQL with Microsoft 365 licenses only?"
    a: "No. Microsoft's licensing FAQ lists Azure SQL and SQL Server among the premium connectors and states that a standalone Power Apps or Power Automate license is required for premium, on-premises and custom connectors. Microsoft 365 licenses cover apps that use standard connectors."
  - q: "Can I use Dataverse and Azure SQL in the same solution?"
    a: "Yes. A common pattern keeps transactional app data in Dataverse and analytics or integration data in SQL. You can also surface SQL Server tables in Dataverse as virtual tables, which read the data at runtime instead of copying it. Virtual tables don't apply Dataverse row-level security filtering, so secure that data in SQL."
  - q: "What happens if Dataverse runs out of capacity?"
    a: "Microsoft sends notifications below 15% and 5% remaining capacity. Once the tenant is over its entitlement, operations such as creating, copying and restoring environments are blocked. Under the storage overage lifecycle Microsoft is rolling out, production environments are not disabled, but affected sandboxes are limited to admins after 30 days and blocked after 90 days."
  - q: "Does Microsoft itself use Dataverse or SQL Server for internal apps?"
    a: "Both. A Microsoft Inside Track article describes a team that used Dataverse for a user-facing Power App and SQL Server for backend systems that needed high-performance querying and analytics. The team called the decision contextual, not binary."
---

Dataverse vs Azure SQL for Power Apps comes down to who owns the data layer. Choose Dataverse when makers build governed business apps and need security, auditing and relationships without a database team. Choose Azure SQL when a DBA or developer team already runs SQL, owns complex queries and integrations, and the app is one consumer among many. Either way, every user needs a premium license.

The video behind this article also covers SharePoint lists. That comparison lives in [Dataverse vs SharePoint lists](https://www.m365.fm/community/u/mirko-p/blog/dataverse-vs-sharepoint-lists-which-to-use/). Here the question is the next step up: once a list is no longer enough, do you go to Dataverse or straight to SQL?

## Dataverse vs Azure SQL: what is the difference?

[Dataverse](https://www.m365.fm/entity/dataverse/) is the managed data platform of Power Platform. Azure SQL Database is a relational database service you run in your own Azure subscription. In short: Dataverse ships with app features built in, and Azure SQL ships with full database control.

Microsoft describes Dataverse as including tables, relationships, business rules, forms, role-based security, row sharing, column-level security and automatic system backups. Those system backups run on Azure SQL Database technology. With [Azure SQL Database](https://www.m365.fm/entity/azure-sql-database/) you get T-SQL, indexes, views and stored procedures, but you design security, auditing and the API layer yourself.

| Criterion | Dataverse | Azure SQL Database |
|---|---|---|
| Who builds on it | Makers and pro developers | Developers and DBAs |
| Power Apps license | Standalone per app or per user | Standalone (SQL connectors are premium) |
| Security model | Roles, business units, row sharing, column security | Database logins, permissions you design |
| Business logic | Business rules, Power Fx, plug-ins | Stored procedures, triggers, app code |
| Storage billing | Pooled Dataverse capacity per tenant | Billed via your Azure subscription (vCore or DTU model) |
| Backups | System backups automatic and continuous | Automated backups, retention set per database |
| Best fit | Governed apps across teams | Heavy queries, existing SQL estates, integration hubs |

## Do Dataverse and Azure SQL need the same Power Apps license?

Yes, in practice. Both need a standalone Power Apps license for every user. Microsoft's licensing FAQ lists Azure SQL and SQL Server as premium connectors, and it states that "a user accessing an app running on Dataverse needs to be licensed by either the Power Apps per app or per user plan."

So SQL is not a cheap way around Dataverse licensing. Microsoft 365 licenses cover apps on standard connectors such as SharePoint. As soon as an app connects to SQL or Dataverse, every user needs a premium license.

## Is Dataverse or Azure SQL cheaper for Power Apps?

Dataverse costs licenses plus capacity. Azure SQL costs licenses plus an Azure bill plus the people who run the database. Which is cheaper depends on data volume and on whether you already pay a database team.

Dataverse capacity is pooled per tenant. Per Microsoft's FAQ, each Power Apps per user license adds 250 MB database and 2 GB file capacity; each per app license adds 50 MB database and 400 MB file. Licenses add no log capacity. Table rows and metadata count as database, attachments and file or image columns as file, and audit logs as log. Over capacity, Microsoft blocks admin operations such as creating, copying or restoring environments.

Azure SQL has no Power Platform capacity pool. The database needs an active Azure subscription and is billed there, separately from Power Apps licenses: in the vCore model by compute, storage and backup storage, and in the DTU model by the DTUs you allocate. A free tier with monthly allowances exists, but standard databases can incur charges. On top of that, someone maintains the schema, tunes indexes, manages permissions and watches performance.

My rule of thumb: if nobody on the team can explain a query plan, the "cheap" SQL option will cost more in support hours than the Dataverse capacity you were trying to avoid.

## When should you choose Azure SQL over Dataverse for Power Apps?

Choose Azure SQL when the data already lives there, when other systems write to it, or when the workload is query-heavy. A Microsoft Inside Track case study describes exactly that split: Dataverse for a user-facing Power App, SQL Server for backend systems with complex joins, real-time exports and analytics.

Good reasons for SQL:

- **An existing SQL estate.** Rebuilding a working database in Dataverse just to host one app is wasted effort.
- **Integration hub.** Many systems read and write the same tables through T-SQL or ETL.
- **Complex reporting logic** that lives in views and stored procedures.
- **A team that owns it.** A DBA who will still be there in two years.

Bad reasons: "SQL is free" (it isn't, see above) and "we don't want Dataverse governance" (you still need governance; you just build it yourself).

## When is Dataverse the better choice?

Dataverse is the better choice when makers own the app, several teams share the data, and security has to hold up to an audit. You get role-based and column-level security, relationships and business rules without writing database code.

Dataverse also has no specified row limit, according to Microsoft's data source comparison; API requests are what is limited per license. For Copilot and automation, structured Dataverse tables are easier to ground on than ad-hoc SQL views no maker understands.

My recommendation: default to Dataverse for new Power Platform apps, and require a written reason for SQL. Moving from a list? Follow [migrate a SharePoint list to Dataverse](https://www.m365.fm/community/u/mirko-p/blog/migrate-sharepoint-list-to-dataverse/), not a SQL rebuild.

## Do Dataverse and SQL Server both support delegation in canvas apps?

Yes. Microsoft lists Dataverse, SharePoint and SQL Server as delegable sources. Delegation means the filter runs in the data source, not in the app. When a query can't be delegated, Power Apps retrieves only the first 500 rows by default (10,000 at most) and ignores the rest.

Delegable functions differ by source, so test your real filters on each one. For large Dataverse tables, see [fixing delegation warnings on large Dataverse tables](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/).

## Can you combine Dataverse and SQL with virtual tables?

Yes. A [Dataverse virtual table](https://www.m365.fm/entity/dataverse-virtual-tables/) maps SQL Server data so it appears in Dataverse, with data read at runtime instead of copied. SQL Server is one of the virtual connector providers, with Microsoft Entra or SQL authentication plus a gateway for on-premises servers.

Creating a virtual table requires a Dataverse license through Power Apps or Dynamics 365; Microsoft 365 or Teams licenses can't be used. The credentials you enter are used for all access, so give them only the SQL permissions the app needs. Virtual tables don't support the security filtering of user-owned tables, field-level security, auditing or offline caching, so keep sensitive data protected in SQL itself.

## Sources

- [Power Platform licensing FAQs (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq)
- [Dataverse capacity-based storage details (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/capacity-storage)
- [Why choose Microsoft Dataverse? (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/data-platform/why-dataverse-overview)
- [Compare data sources: Lists, Dataverse for Teams and Dataverse (Microsoft Learn)](https://learn.microsoft.com/power-apps/teams/compare-data-sources)
- [Compare vCore and DTU purchasing models of Azure SQL Database (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/purchasing-models)
- [Create a single database in Azure SQL Database (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/single-database-create-quickstart)
- [Understand delegation in a canvas app (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/canvas-apps/delegation-overview)
- [Create virtual tables using virtual connector providers (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/data-platform/create-virtual-tables-using-connectors)
- [Get started with virtual tables (Microsoft Learn)](https://learn.microsoft.com/power-apps/developer/data-platform/virtual-entities/get-started-ve)
- [Automated backups in Azure SQL Database (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/automated-backups-overview)
- [How our team chose between Dataverse and SQL Server (Microsoft Inside Track)](https://www.microsoft.com/insidetrack/blog/how-our-team-chose-between-dataverse-and-sql-server/)
