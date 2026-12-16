---
title: "Dynamics 365 and Dataverse: How They Connect and Share Data"
summary: "Dynamics 365 and Dataverse need no sync: Sales and Customer Service store their data in Dataverse, while Finance and Business Central connect to it."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [dataverse, dynamics-365, dynamics-365-sales, dynamics-365-customer-service, dual-write, dataverse-security-roles]
video: MweeWw0hxro
video_title: "What is Microsoft Dataverse? The Ultimate Plain English Guide"
video_date: 2026-12-11
keypoints:
  - "Dynamics 365 Sales and Dynamics 365 Customer Service use Dataverse to store and secure the data they work with, so there is no separate database to sync."
  - "Finance and operations apps keep their own database and reach Dataverse through dual-write or virtual tables."
  - "Dual-write is near-real-time, bidirectional integration between finance and operations apps and Dataverse."
  - "Virtual tables for finance and operations apps allow full create, read, update and delete from Dataverse without copying the data."
  - "Business Central integrates with Dynamics 365 Sales through Dataverse, using couplings between tables and synchronization."
  - "Dataverse security roles, business units and column-level security apply to the data itself, not to one app screen."
faq:
  - q: "Do I need a connector to use Dynamics 365 Sales data in Power Apps?"
    a: "No separate integration is needed. The Sales data already lives in Dataverse tables in the same environment, so a canvas or model-driven app can use the same account, contact and opportunity tables. Users still need the right licenses and security roles."
  - q: "Can Power Automate react to changes in Dynamics 365 records?"
    a: "Yes. The Dataverse trigger 'When a row is added, modified or deleted' starts a flow on create, update or delete of a row. Its scope can be set to User, Business Unit, Parent: Child business unit or Organization."
  - q: "Is the Common Data Model the same thing as Dataverse?"
    a: "No. The Common Data Model is a standardized collection of data schemas published by Microsoft. Dataverse is the data platform that stores and secures the rows. Microsoft says Dynamics 365 customers are already using Common Data Model, and that its schemas are influenced by data schemas in Dynamics 365."
  - q: "Should I choose dual-write or virtual tables for finance and operations data?"
    a: "Use dual-write when both sides need their own copy of the data kept in step in near real time. Use virtual tables when Dataverse apps only need to read or change finance and operations data where it already lives, without copying it."
  - q: "Can a security role in one app hide data that another role grants?"
    a: "No. Dataverse privileges are cumulative, so a user gets the broadest access from all their roles and team memberships. If one role grants organization-level read on contacts, another role cannot hide a specific contact."
---

Dynamics 365 and Dataverse connect in two ways. Dynamics 365 customer engagement apps such as Sales and Customer Service store and secure their data in Dataverse, so no connector or sync is needed: a customer created in Sales is the same Dataverse row a support agent, a Power App or a flow uses. Finance and operations apps and Business Central keep their own database and connect to Dataverse through dual-write, virtual tables or synchronization.

## How does Dynamics 365 use Dataverse?

Dataverse is the data layer of Dynamics 365 Sales and Dynamics 365 Customer Service. Microsoft Learn states that Dynamics 365 applications "use Dataverse to store and secure the data they use."

Dataverse stores data in tables. A table is a set of rows (formerly records) and columns (formerly fields or attributes). Dataverse provides standard tables, such as account and contact, for the most common business concepts, and you add custom tables for data that is unique to your organization. For the basics of the platform itself, see [What is Microsoft Dataverse? A beginner's guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

The practical result: when a salesperson creates an account and a contact, a service agent can attach a case to that same account. Nobody exports a customer list from Sales and imports it into a service tool. The question changes from "how do we sync two customer lists?" to "which people and apps may work with this row, and what may they do?"

## Which Dynamics 365 apps run on Dataverse and which connect to it?

Customer engagement apps run on Dataverse. Finance and operations apps and Business Central connect to it through an integration layer. This distinction decides what "integration" means for each app.

| Dynamics 365 app | Where its data lives | How it reaches Dataverse |
|---|---|---|
| Sales, Customer Service (customer engagement apps) | In Dataverse | Natively, same tables |
| Finance and operations apps | Own database | Dual-write (copies data both ways) or virtual tables (no copy) |
| Business Central | Own database | Integration through Dataverse with couplings and synchronization |

### What is dual-write?

Dual-write is out-of-box infrastructure that provides near-real-time interaction between customer engagement apps and finance and operations apps. Microsoft describes it as tightly coupled, bidirectional integration between finance and operations apps and Dataverse: any data change in finance and operations apps causes writes to Dataverse, and any data change in Dataverse causes writes to finance and operations apps.

### What are virtual tables for finance and operations apps?

Virtual tables (virtual entities) make finance and operations apps a virtual data source in Dataverse. They allow full create, read, update and delete operations from Dataverse and Power Platform, while the data stays in the finance and operations app. All OData entities in finance and operations apps are available as virtual entities, but you must make them available in Dataverse first.

### How does Business Central connect?

Business Central integrates with Dynamics 365 Sales through Dataverse. You set up couplings between Business Central tables and Sales tables, and the integration synchronizes them, in some cases in both directions. Because this is a synchronization between two databases, you should plan for sync errors and conflicts. See [Business Central Dataverse sync errors and conflicts](https://www.m365.fm/community/u/mirko-p/blog/business-central-dataverse-sync-errors-and-conflicts/).

My rule of thumb: if the app is a customer engagement app, "integration" means building on shared tables. If it is ERP, "integration" means a real data flow with its own failure modes, and you plan monitoring for it.

## What does Dataverse add beyond storage for Dynamics 365?

Dataverse adds security and business logic that sit with the data, so every app that uses the table gets the same rules. This is why a Power App on Sales data doesn't need its own permission logic.

- **Security roles** group privileges such as Create, Read, Write, Delete, Append, Append To, Assign and Share, each with an access level like user, business unit, parent-child business unit or organization. User-level Read on the contact table lets a user read only the contacts they own.
- **Business units** define security boundaries. Every Dataverse database has one root business unit, and every user belongs to one business unit.
- **Column-level security** protects single columns, such as personal identifiers, through column security profiles. It never grants access to a row on its own.
- **Business rules** validate data across columns and tables, regardless of the app used to create the data.

One trap: privileges are cumulative. A user receives the broadest access granted by all their roles and team memberships, so you can't hide a row with an extra restrictive role. More on the [Dataverse security roles](https://www.m365.fm/entity/dataverse-security-roles/) entity page.

## How do Power Apps, Power Automate and Power BI use Dynamics 365 data?

They work on the same Dataverse tables that Dynamics 365 uses. Microsoft describes Dataverse data as usable in Power Apps, Power Automate and Power BI "along with data that's already available from the Dynamics 365 applications."

- **Power Apps:** a model-driven app needs a data model in Dataverse, and builds forms, views, charts and dashboards on top of tables. A focused app for field staff or contract managers can sit next to Dynamics 365 Sales without a second customer database. For the choice of app type, see [canvas vs model-driven apps](https://www.m365.fm/community/u/mirko-p/blog/canvas-vs-model-driven-apps-which-to-pick/).
- **Power Automate:** the Dataverse trigger "When a row is added, modified or deleted" starts a flow on a create, update or delete, for example to notify the owner of a new lead in Teams.
- **Power BI:** reports read the business data people already maintain, instead of weekly spreadsheet exports.
- **Power Query:** imports and transforms data from many online sources into Dataverse tables.

My recommendation: decide which table owns a piece of data before you import anything. Importing without a target model only moves the confusion into Dataverse.

## When should you build on Dataverse next to Dynamics 365?

Dataverse fits when several people and apps need connected business data with clear access rules and repeatable processes, especially data that Dynamics 365 already holds. It is not a replacement for every system. The following table is my recommendation, not an official Microsoft decision matrix.

| Need | Recommended fit (my assessment) |
|---|---|
| Customer, sales and service data shared across Dynamics 365, apps, flows and reports | Dataverse |
| Personal analysis or a quick list | Excel |
| Simple team tracking inside Microsoft 365 | SharePoint lists |
| Full developer control over schema and queries | Azure SQL |

## Is Dataverse the same as the Common Data Model?

No. The Common Data Model often comes up in this context. Microsoft describes it as a standardized, modular and extensible collection of data schemas, influenced by the data schemas in Dynamics 365. It gives business apps a shared definition of entities such as Account. It describes data shapes; Dataverse is the platform that stores and secures the rows.

## Sources

- https://learn.microsoft.com/en-us/powerapps/maker/data-platform/data-platform-intro
- https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/dual-write-overview
- https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/power-platform/virtual-entities-overview
- https://learn.microsoft.com/en-us/dynamics365/business-central/admin-prepare-dynamics-365-for-sales-for-integration
- https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds
- https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview
- https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger
- https://learn.microsoft.com/en-us/common-data-model/
