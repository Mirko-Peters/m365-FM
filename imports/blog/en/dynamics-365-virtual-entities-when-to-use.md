---
title: "Dynamics 365 Virtual Entities: What They Are, When to Use Them"
summary: "Dynamics 365 virtual entities, now called virtual tables, show external data in Dataverse without copying it. When they fit, and when a synced table is better."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [dataverse-virtual-tables, virtual-table-data-provider, dataverse, dynamics-365, odata, model-driven-app]
video: CNEa6wrsr8o
video_title: "Dynamics 365 Virtual Entities   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Virtual entities, now called virtual tables, represent data from external systems as Dataverse tables without replicating that data."
  - "Dataverse includes an OData v4 data provider by default, and it supports create, read, update and delete operations."
  - "Every external record needs a GUID that the data provider can map to the Dataverse table ID."
  - "Virtual tables don't support Dataverse auditing, Dataverse search, charts, dashboards, offline caching, or calculated and rollup columns."
  - "Virtual tables are organization-owned. Security roles turn access on or off, but row-level security and field-level security don't apply."
  - "A virtual table can't be converted to a standard table later, and a standard table can't be converted to a virtual table."
  - "Finance and operations OData entities are available as virtual entities in Dataverse and run queries in the context of the calling user."
faq:
  - q: "Do I need a special license for virtual tables?"
    a: "Virtual tables built with the virtual connector provider need a Dataverse license through Power Apps or Dynamics 365. Microsoft says Microsoft 365 or Teams licenses can't be used for them. The external system keeps its own licensing on top of that."
  - q: "Can I connect an on-premises SQL Server as a virtual table?"
    a: "Yes. SQL Server is one of the connectors supported by the virtual connector provider. An on-premises SQL Server needs a gateway, and the credentials you enter are used for all authentication on that virtual table, so pick an account with only the permissions users should have."
  - q: "Can I export virtual table data with Azure Synapse Link for Dataverse?"
    a: "No. Virtual tables don't support change tracking, so Dataverse sync features such as Azure Synapse Link for Dataverse can't pick them up. Analytics on that data should run against the source system or its own export path."
  - q: "How fast are finance and operations virtual entities?"
    a: "Microsoft recommends placing finance and operations apps and Dataverse in the same Azure region. When they are co-located, Microsoft expects the virtual entity overhead to be less than 30 milliseconds per call."
  - q: "How do I ship virtual tables from development to production?"
    a: "Put the virtual table into a managed solution together with its connection reference. Environment variables currently work only with the SharePoint and SQL virtual connectors, so plan how other connectors get their production settings."
---

Dynamics 365 virtual entities, now called virtual tables, are Dataverse table definitions that show records stored in another system without copying them. Use them when an ERP, warehouse or finance system owns the data and your users only need the current value inside Dynamics 365. Choose a standard table with sync when you need auditing, offline access, search or dashboards.

## What are virtual entities in Dynamics 365?

A virtual entity is a table in Microsoft Dataverse whose rows live in an external system. Microsoft describes virtual tables as a way to represent external data as Dataverse tables "without replication of data and often without custom coding."

[Dataverse](https://www.m365.fm/entity/dataverse/) stores the table definition: name, columns and the mapping to external fields. It does not store the rows. When a user opens a view or a form in a [model-driven app](https://www.m365.fm/entity/model-driven-app/), Dataverse requests the data from the source at that moment and displays it like any other table. Current Power Apps documentation says [virtual tables](https://www.m365.fm/entity/dataverse-virtual-tables/), while finance and operations documentation still says virtual entities. Both names mean the same thing.

## How do Dynamics 365 virtual entities work?

Three parts work together: a data provider, a data source and the virtual table.

- **Data provider:** translates Dataverse requests into calls the external system understands. Dataverse includes an OData v4 provider by default, and it supports create, read, update and delete (CRUD). An Azure Cosmos DB provider is available from Marketplace.
- **Data source:** a record that tells the provider where the service is. For OData v4 you enter a name, a URL and a timeout under **Administration** > **Virtual entity data sources** in the advanced settings.
- **Virtual table:** the table definition with its column mapping.

The newer route is the virtual connector provider. In make.powerapps.com you open a solution and select **New** > **Table** > **Virtual table**. Microsoft lists SQL Server, SharePoint, Microsoft Fabric, Salesforce, Oracle Database, Snowflake, PostgreSQL and Azure Databricks; Fabric, Salesforce and Oracle are marked as preview. If none of these fits, developers can build a [custom data provider](https://www.m365.fm/entity/virtual-table-data-provider/) with plug-ins for each CRUD operation.

One requirement decides early whether a source works at all: every external record needs a GUID that the provider maps to the Dataverse table ID. Microsoft says the most direct way is to use GUIDs as primary keys in the external source.

## When should you use virtual entities instead of copying data?

Use a virtual table when another system owns the record and users only need to see or occasionally change it while they work in Dynamics 365. Copy the data when Dynamics 365 itself has to work with it as a stored record.

| Question | Virtual table | Standard table (synced copy) |
|---|---|---|
| Who owns the record? | The external system | Dataverse holds its own copy |
| Freshness | Current at the moment of the request | As fresh as the last sync run |
| Dataverse auditing | Not supported | Available |
| Dataverse search | Not supported | Available |
| Charts and dashboards | Not supported | Available |
| Mobile offline | Not supported | Available |
| Calculated and rollup columns | Not supported | Available |
| Row-level and column security | Not supported, organization-owned only | Available (row-level security needs a user- or team-owned table) |
| Change tracking and Azure Synapse Link | Not supported | Available |
| Performance | Depends on the external system | Reads from Dataverse |

The limits come from Microsoft's virtual table documentation. On standard tables, auditing, change tracking and Dataverse search must be turned on first.

Good fits are stock levels, product catalogs, purchase status and invoice status shown next to an account, opportunity or case. These values change during the day, so a nightly copy is outdated by lunchtime.

My rule of thumb: ask whether Dynamics 365 has to run the lifecycle of the record. If it doesn't, and users need the latest value, start with a virtual table.

## What are the limitations of virtual tables in Dataverse?

Virtual tables look like normal tables, but many Dataverse features need stored rows. Microsoft documents these limits:

- No auditing, no Dataverse search, no charts and dashboards.
- No offline caching and no mobile offline capability.
- No calculated or rollup columns. Calculations happen in the source or in the provider.
- No business process flows, queues, SLAs, duplicate detection or change tracking, and a virtual table can't be an activity.
- By default only a Name and an Id column. System columns such as Created On or Modified On aren't supported, and neither are Currency, Image or Customer columns.
- You can show a virtual table lookup column in a grid, but you can't filter or sort by it.
- Column rules don't validate external values. A minimum value of zero on a Whole Number column doesn't stop a query from returning negative values.

The choice is also permanent. A virtual table can't be converted to a standard table, and a standard table can't be converted to a virtual table.

## How does security work for Dynamics 365 virtual entities?

Virtual tables are organization-owned. Security roles can turn access to the table on or off, but Dataverse doesn't apply user-owned row security or field-level security to external rows. Microsoft recommends implementing your own security model in the external data source.

Finance and operations works differently. Dataverse passes the identity of the calling user to finance and operations apps, which run the query in the context of the associated finance and operations user. The service-to-service calls use a Microsoft Entra application whose user should have access only to the CDSVirtualEntityAdapterService web API and the CDSVirtualEntityListEntity catalog entity. These privileges are included in the out-of-box CDSVirtualEntityApplication security role.

For the virtual connector provider, the credentials you enter are used for all authentication on that virtual table. Before you expose finance or stock data, write down which system checks permissions when a user opens a record. With a shared service account, the external system sees every request as the same user.

## What are finance and operations virtual entities?

All OData entities in Dynamics 365 finance and operations apps are available as virtual entities in Dataverse, with full CRUD from Dataverse and Power Platform. The data stays in the finance and operations app, which applies its own business logic to every change.

Before you can use an entity, you must make it available as a virtual entity in Dataverse. For latency, Microsoft recommends keeping finance and operations apps and Dataverse in the same Azure region.

## Do virtual tables replace data integration?

No. Virtual tables give users one place to work, not reporting or history. For analytics and audit trails you still need data stored somewhere, in Dataverse or in the source system. If Copilot is part of the plan, read [how to get external data into Dataverse for Dynamics 365 Copilot](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-copilot-external-data-dataverse/) first. If you are new to the platform, start with [what Microsoft Dataverse is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## Sources

- https://learn.microsoft.com/en-us/power-apps/developer/data-platform/virtual-entities/get-started-ve
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-virtual-entities
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-virtual-tables-using-connectors
- https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/power-platform/virtual-entities-overview
