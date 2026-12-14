---
title: "Dataverse Table Types: Standard, Activity, Virtual, Elastic"
summary: "Dataverse table types are standard, activity, virtual and elastic. See what each one does, its limits, and which ownership type to choose before you build."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [dataverse, dataverse-virtual-tables, dataverse-elastic-tables, power-apps, cosmos-db]
video: ZzgJg9CjSdo
video_title: "Microsoft Dataverse Tables   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Microsoft Dataverse has four table types: standard, activity, virtual and elastic. You pick the type under Advanced options when you create a table."
  - "Standard tables such as Account, Contact, Task and User ship with every environment that includes Dataverse, and most of them can be customized."
  - "Activity tables track time-based actions like emails and appointments, always use Subject as the primary column and can only be owned by a user or team."
  - "Virtual tables read data from an external source such as Azure SQL Database at runtime, are organization owned and can't be converted from existing tables."
  - "Elastic tables are powered by Azure Cosmos DB and are meant for datasets in excess of tens of millions of rows, but they don't support multi-record transactions."
  - "After you create a custom table, you can't change its ownership type. Getting it wrong means deleting the table and creating a new one."
faq:
  - q: "Can I convert an existing Dataverse table into a virtual table?"
    a: "No. Microsoft Learn states that existing tables can't be converted to virtual tables. You create a new virtual table through a virtual connector provider, the OData v4 data provider or a custom data provider, and point it at the external source."
  - q: "Do elastic tables support calculated and rollup columns?"
    a: "No. Calculated, rollup, currency and formula columns are on the list of features elastic tables don't support, together with business rules, charts, business process flows, alternate keys, duplicate detection and queues. If you need those, use a standard table."
  - q: "Can I change a table's schema name after I create it?"
    a: "No. The schema name is generated from the display name and includes your solution publisher's prefix. It can't be changed after the table is saved, while the display name and plural display name can be changed later."
  - q: "Who can delete a custom Dataverse table?"
    a: "Only users with the System Administrator role can delete custom tables that aren't part of a managed solution. Deleting a table permanently deletes its data and any child rows in a parental relationship, so export what you need first."
  - q: "Can an email activity relate to more than one record?"
    a: "Yes. The activity party column lets an email relate to multiple business records, for example several contacts. Microsoft Learn notes this is currently supported only for the Email table, not for Task."
---

Microsoft Dataverse has four table types: standard, activity, virtual and elastic. Standard tables hold normal business data, activity tables hold time-based actions like emails and tasks, virtual tables show external data without copying it, and elastic tables handle tens of millions of rows. You choose the type, and the ownership type, when you create the table. If you are unsure, pick standard: it is the default and supports the most features.

This article covers one decision that is hard to undo: table type and ownership type. For the bigger picture of the platform, start with [What Is Microsoft Dataverse? A Beginner's Guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## What are the Dataverse table types?

A Dataverse table is a set of rows (records) and columns that defines the information you track, such as a company name, email or phone number. The table type decides where that data lives and which platform features the table supports.

| Table type | What it is for | Ownership | Main limits |
|---|---|---|---|
| Standard | Most business data; includes out-of-the-box tables like Account and Contact | User or team, or organization | Default type with the full feature set |
| Activity | Actions with a time element: tasks, emails, appointments, phone calls | User or team only | Primary column is always Subject |
| Virtual | Data that stays in an external source such as Azure SQL Database | Organization owned | No auditing, charts, column security or business process flows |
| Elastic | Very large datasets, in excess of tens of millions of rows | User or organization | No multi-record transactions, no N:N to standard tables |

You set the type in Power Apps under **Tables** > **New table** > **Set advanced properties** > **Advanced options** > **Type**. Virtual tables have their own path, **New table** > **Create a virtual table**.

## When should you use a standard table?

Use a standard table for almost everything. It is the default type and supports relationships, transactions, business rules and the full security model.

The term "standard table" covers two things. Microsoft ships tables like Account, Business Unit, Contact, Task and User with every environment that includes Dataverse, and most of them can be customized. Custom tables you create with the Standard type behave the same way.

Before you create a custom table, check whether Account or Contact already fits. Extending them keeps you compatible with Dynamics 365 apps.

## What is an activity table in Dataverse?

An activity table holds anything you could put on a calendar. Every activity has time data (start time, end time, due date, duration) and descriptive data (subject, description), and it can be open, canceled or completed.

Dataverse includes Appointment, Email, Fax, Letter, Phone Call, Recurring Appointment and Task as default activity tables. You can also create a custom activity table, for example "Site Visit". Three rules apply:

- **No primary column choice:** every activity table uses **Subject** as its primary column.
- **User or team ownership only:** an organization can't own an activity, so a person or team is always responsible.
- **Some settings are permanent:** once you save an activity table, you can't change its "Display in Activity menus" setting.

Create a custom activity table only when the record really is an action on a timeline. A "Customer Complaint" that lives for months is a standard table; the call that reported it is an activity.

## What is a virtual table in Dataverse?

A virtual table is a custom table whose columns come from an external data source. Rows look like normal Dataverse rows, but data is read at runtime from the source, so nothing is replicated.

Virtual tables connect through a data provider. Dataverse includes virtual connector providers for sources such as SQL Server, SharePoint and Microsoft Fabric, an OData v4 data provider, and support for custom providers built as plug-ins.

The trade-off is a long list of missing features. Virtual tables are organization owned and don't support row-level Dataverse security, so Microsoft recommends securing the data in the source system. Auditing, charts and dashboards, column security, mobile offline, Dataverse search, business process flows and change tracking aren't supported. Virtual tables can't be activity tables, and existing tables can't be converted.

Use a virtual table when another system owns the data and you only need to show it or edit a few rows in an app. If users need reporting, offline access or fine-grained security on that data, a copy in a standard table is often the better design. See the [Dataverse virtual tables entity page](https://www.m365.fm/entity/dataverse-virtual-tables/) for related topics.

## What is an elastic table in Dataverse?

Use an elastic table for very large or high-throughput data such as telemetry, logs or event histories. Elastic tables are powered by Azure Cosmos DB and scale automatically for size and throughput.

Microsoft Learn draws a clear line. Use elastic tables for unstructured or semi-structured data, a data model that changes often, automatic horizontal scaling, or high read and write volume. Use standard tables when you need strong consistency, relational modeling, transactions across tables or complex joins.

Know these limits before you commit:

- **Transactions:** multi-record transactions aren't supported, and a plug-in error in a synchronous PostOperation step doesn't roll back the created row.
- **Relationships:** many-to-many relationships to standard tables aren't supported, and you can't filter on related-table columns in views or queries.
- **Consistency:** strong consistency only applies within a logical session.
- **Time to live:** each elastic table gets a TTL column. Set a value in seconds, and the row is deleted automatically that long after its last modification.

Elastic tables still follow the Dataverse security model. They support user or organization ownership and column-level security. You can find more context on the [Dataverse elastic tables entity page](https://www.m365.fm/entity/dataverse-elastic-tables/).

## Which Dataverse table ownership type should you choose?

Choose user or team ownership unless you are sure every user should see every row the same way. Ownership is one of the few table settings you can't change later.

| Ownership | How access works | Typical use |
|---|---|---|
| User or team | Rows belong to a user or team; access can be controlled per user | Customers, cases, projects |
| Organization | Rows belong to the organization; access is controlled at organization level | Lookup lists like countries or product categories |
| Filtered | Users create or read rows based on a column value via filter privileges | Scenarios that need value-based access |

After you create a custom table, you can't change its ownership type. If you need a different one, you must delete the table and create a new one. The same applies to the schema name, which can't be changed after the table is saved.

Decide the ownership type with whoever owns security in your environment before the first table goes into a solution. If you are unsure, user or team ownership keeps more options open. For relationship and performance design after that, see [Dataverse Data Model Design: Build Tables That Stay Fast](https://www.m365.fm/community/u/mirko-p/blog/dataverse-data-model-design-for-performance/).

## Sources

- [Types of tables (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-entities)
- [Create and edit tables using Power Apps (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-entity)
- [Create and edit elastic tables (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-elastic-tables)
- [Create and edit virtual tables (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-virtual-entities)
