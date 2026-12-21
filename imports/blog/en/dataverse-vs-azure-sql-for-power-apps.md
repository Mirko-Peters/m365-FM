---
title: "Dataverse vs Azure SQL for Power Apps: Which Backend to Pick"
summary: "Dataverse vs Azure SQL for Power Apps: pick Dataverse when makers own the app and need built-in security, Azure SQL when developers own heavy data work."
status: approved
publish: true
author: mirko-p
date: 2026-12-22
render: v2
topics: [dataverse, azure-sql-database, power-apps, power-apps-premium, dataverse-security-roles, dataverse-virtual-tables]
video: mfF22ESMbgw
video_title: "The Dataverse Migration Nobody Wants But Needs   SharePoint Lists vs Dataverse vs SQL, Costs, Licens"
video_date: 2026-12-08
keypoints:
  - "Both backends need premium Power Apps rights: Dataverse is a premium feature, and the SQL Server connector is premium in Power Apps, Power Automate and Copilot Studio."
  - "Dataverse brings role-based security, row sharing, column-level security and auditing at environment, table and column level without writing code."
  - "Azure SQL Database is billed in Azure through the vCore or DTU purchasing model, separate from Dataverse database, file and log capacity."
  - "The SQL Server connector times out after 110 seconds and needs a primary key for GetItem, PatchItem and DeleteItem, so the schema has to be designed for Power Apps."
  - "Rule of thumb: makers and governed business apps mean Dataverse. Developers, complex joins and existing SQL data mean Azure SQL, often surfaced in Dataverse as a virtual table."
faq:
  - q: "Is Azure SQL cheaper than Dataverse for a Power Apps app?"
    a: "Not on the license side, because users need premium Power Apps rights for either backend. The difference is storage and operations. Dataverse consumes tenant database, file and log capacity, while Azure SQL is billed in your Azure subscription by compute and storage. Microsoft's own IT team found Dataverse's licensing model cost-effective for smaller apps but expensive at scale, with SQL Server costs more predictable."
  - q: "Can I use Azure SQL data in a model-driven app?"
    a: "Yes, through a Dataverse virtual table that uses the SQL Server virtual connector provider. The table appears in Dataverse, so model-driven apps and Power Automate can use it, while the rows stay in SQL. All access runs with the credentials stored in the connection, so give that account only the permissions the app needs."
  - q: "Does Dataverse replace SQL Server for reporting?"
    a: "Not always. Dataverse integrates with Power BI, Excel and SQL Server Management Studio and includes a managed data lake for analytics. For heavy, real-time exports and complex joins, Microsoft's IT team kept SQL Server for backend systems while Dataverse ran the business app."
  - q: "Do SQL views work as a Power Apps data source?"
    a: "You can read from them, but the SQL Server connector documentation states that SQL views don't support a primary key. Operations that need a key, such as updating or deleting a specific row, then fail. Write to the base table or call a stored procedure instead."
---

Dataverse vs Azure SQL for Power Apps comes down to who owns the app. Choose Dataverse when makers build and run the app and need security, auditing and relationships without writing code. Choose Azure SQL Database when developers own the data, the workload needs complex queries or high volume, or the data already lives in SQL. Both need premium Power Apps licenses.

This guide skips SharePoint lists. If a list is still on the table, read [Dataverse vs SharePoint Lists: Which to Use for Your App](https://www.m365.fm/community/u/mirko-p/blog/dataverse-vs-sharepoint-lists-which-to-use/) first. Here the question is the next step up: managed business database or full relational database.

## How do Dataverse and Azure SQL compare for Power Apps?

Dataverse is a managed data platform for Power Platform with security and business logic built in. Azure SQL Database is a relational database service where you design the schema, security and operations yourself.

| | Dataverse | Azure SQL Database |
|---|---|---|
| Who builds it | Makers in Power Apps | Developers or DBAs |
| Power Apps license | Premium (Dataverse is a premium feature) | Premium (SQL Server connector is premium) |
| Security model | Security roles, row sharing, column-level security, manager and position hierarchies | Database permissions plus row-level security with security policies |
| Auditing | Built in, enabled per environment, table and column | You configure it yourself |
| Billing | Tenant Dataverse capacity: database, file, log | Azure subscription: vCore or DTU model |
| Business logic | Business rules, workflows, plug-ins | Stored procedures, triggers, views |
| Delegation in canvas apps | Yes | Yes |
| Model-driven apps | Native | Through virtual tables |

My rule of thumb: if nobody on the team can write a `CREATE SECURITY POLICY` statement, the app belongs in Dataverse.

## Do you need a premium license for Azure SQL in Power Apps?

Yes. The SQL Server connector is classified as premium in Power Apps, Power Automate and Copilot Studio. Every user of an app that connects to Azure SQL needs premium Power Apps rights, just like a Dataverse app.

Microsoft's licensing FAQ lists premium connectors, Dataverse entities, on-premises data gateways and custom APIs as features that require premium entitlements. Power Apps Premium, a Power Apps per app plan or the per app pay-as-you-go meter generally covers them. That removes the most common myth in this debate: SQL isn't a way around premium licensing. If saving licenses is the goal, compare against SharePoint, not SQL.

## When should you choose Dataverse over Azure SQL?

Choose Dataverse when the app is a governed business process that makers maintain. The platform handles the parts that SQL leaves to you.

- **Security without code.** Dataverse uses role-based security, row-by-row sharing, column-level security and hierarchy security. In SQL, you build the equivalent with permissions and row-level security predicates.
- **Auditing.** Dataverse logs create, update and delete operations and changes to sharing privileges once you turn auditing on for the environment, the table and the column.
- **Model-driven apps and Dynamics 365.** Model-driven apps run on Dataverse, and Dynamics 365 customer engagement apps store their data there.
- **Backups and operations.** Dataverse runs automatic system backups and unlimited manual backups that don't count against storage limits.

The trade-off is capacity. Audit logs consume log capacity, and the default retention is Forever. When the tenant goes over 100% of its capacity, operations such as creating, copying and restoring environments are blocked. Budget storage before you turn auditing on everywhere.

## When is Azure SQL the better backend for Power Apps?

Choose Azure SQL when developers own the data layer or the workload is query-heavy. SQL gives you full control over joins, indexes, stored procedures and views.

Microsoft's own IT team compared both on low-code development, security, extensibility, cost, governance and performance. They used Dataverse for a user-facing validation app and SQL Server for backend systems that needed high-performance querying, real-time exports and complex joins. They also found Dataverse's licensing model cost-effective for smaller apps but expensive at scale, with SQL Server costs more predictable.

Azure SQL Database bills through two purchasing models. The vCore model offers provisioned or serverless compute. Serverless pauses the database when it's inactive and bills compute per second. The DTU model bundles compute and storage. For tiers and limits, see [What Is Azure SQL Database? Tiers, Pricing Models and Limits](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-sql-database-beginners-guide/).

## What are the limits of the SQL Server connector in Power Apps?

The SQL Server connector works well for canvas apps, but its limits shape your schema. Plan for them before the first screen exists.

- Queries and stored procedures time out after 110 seconds.
- A primary key is required for GetItem, PatchItem and DeleteItem. SQL views don't support a primary key, and Power Apps doesn't accept `tinyint` or `smallint` primary keys.
- Insert and update fail if a server-side trigger is defined on the table.
- In Power Apps, the connector allows 300 API calls per user per 30 seconds and 125 concurrent calls per connection.
- Microsoft recommends `varchar` and `nvarchar` over `char` and `nchar`. `!IsBlank()` doesn't delegate, but `<> Blank()` does.

Non-delegable formulas only see the first 500 rows by default, for SQL and Dataverse alike. For complex writes, call a stored procedure. See [Call SQL Server Stored Procedures Directly From Power Apps With Power Fx](https://www.m365.fm/community/u/mirko-p/blog/call-sql-server-stored-procedures-power-apps-power-fx/).

## Can you use Dataverse and Azure SQL together?

Yes. A [Dataverse virtual table](https://www.m365.fm/entity/dataverse-virtual-tables/) with the SQL Server virtual connector provider shows SQL rows as a Dataverse table, while the data stays in SQL. Virtual tables allow full create, read, update and delete unless the source forbids it.

Two catches. All access runs with the credentials stored in the connection, so that account's SQL permissions apply to every user. And creating a virtual table requires a Dataverse license through Power Apps or Dynamics 365. Microsoft 365 or Teams licenses don't qualify.

My recommendation: keep the system of record where it already is. If an ERP or line-of-business system writes to SQL, surface it through a virtual table or the SQL connector instead of copying it into Dataverse.

## How do you choose between Dataverse and Azure SQL?

Ask three questions in this order.

1. **Who maintains it in two years?** Makers point to Dataverse. A dev team with DBA skills makes SQL realistic.
2. **Where does the data live today?** Existing SQL data stays in SQL. A new process without a home starts in Dataverse.
3. **What does the workload look like?** Forms, approvals and per-role access fit Dataverse. Heavy reporting, complex joins and integration backends fit SQL.

If you're moving off a list now, the migration steps are in [Migrate a SharePoint List to Dataverse: Steps and Pitfalls](https://www.m365.fm/community/u/mirko-p/blog/migrate-sharepoint-list-to-dataverse/).

## Sources

- [Why choose Microsoft Dataverse?](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/why-dataverse-overview)
- [SQL Server connector reference](https://learn.microsoft.com/en-us/connectors/sql/)
- [Connect to SQL Server from Power Apps](https://learn.microsoft.com/en-us/powerapps/maker/canvas-apps/connections/connection-azure-sqldatabase)
- [Power Apps licensing FAQ](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-licensing-faq)
- [Understand delegation in a canvas app](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview)
- [Dataverse capacity-based storage details](https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage)
- [Back up and restore environments](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments)
- [Manage Dataverse auditing](https://learn.microsoft.com/power-platform/admin/manage-dataverse-auditing)
- [Create virtual tables using virtual connectors](https://learn.microsoft.com/power-apps/maker/data-platform/create-virtual-tables-using-connectors)
- [Row-level security](https://learn.microsoft.com/en-us/sql/relational-databases/security/row-level-security)
- [Azure SQL Database purchasing models](https://learn.microsoft.com/azure/azure-sql/database/purchasing-models)
- [How our team chose between Dataverse and SQL Server (Microsoft Inside Track)](https://www.microsoft.com/insidetrack/blog/how-our-team-chose-between-dataverse-and-sql-server/)
