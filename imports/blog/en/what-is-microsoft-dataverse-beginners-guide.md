---
title: "What Is Microsoft Dataverse? A Beginner's Guide"
summary: "Microsoft Dataverse is Microsoft's cloud data platform for business apps: tables, security, storage capacity, licensing and when to pick it over SharePoint."
status: approved
publish: true
author: mirko-p
date: 2026-12-04
render: v2
topics: [dataverse, power-apps, dataverse-security-roles, dataverse-table-relationships, microsoft-lists, dataverse-for-teams]
video: KpCnN3WbD6o
video_title: "What is Microsoft Dataverse? The Ultimate Beginner's Guide"
video_date: 2026-10-16
keypoints:
  - "Dataverse stores business data in tables made of rows and columns. Dynamics 365 apps store their data in Dataverse too."
  - "Since November 2020, entity is table, field or attribute is column, and record is row. APIs kept the old names."
  - "Security combines business units, security roles, row-based and column-based security. Roles are cumulative, so one role can't hide what another grants."
  - "Capacity is split into database, file and log. Audit logs, plug-in trace logs and elastic tables count as log."
  - "Users of an app that runs on Dataverse need Power Apps Premium, a per app license or pay-as-you-go. Microsoft 365 alone isn't enough."
  - "No new Dataverse for Teams environments can be created from November 15, 2026. Upgrade the ones you need before October 30, 2027."
faq:
  - q: "What is Microsoft Dataverse in simple terms?"
    a: "Dataverse is Microsoft's cloud data platform for business apps. It stores data in tables with typed columns and relationships, and adds security, business rules and auditing on top. Power Apps, Power Automate, Copilot Studio and Dynamics 365 all use it."
  - q: "Is Dataverse included in Microsoft 365?"
    a: "Not the full version. Microsoft 365 licenses include a limited set of Dataverse capabilities, but running apps, flows or bots on Dataverse needs a standalone plan, such as Power Apps Premium, Power Apps per app or pay-as-you-go."
  - q: "What is the difference between Dataverse and a SharePoint list?"
    a: "A SharePoint list is a simple list with a 5,000 item threshold per list view and item-level permissions. Dataverse is a relational database with security roles, business units, column-level security and server-side business rules, but it needs premium licenses."
  - q: "What are database, file and log capacity in Dataverse?"
    a: "They are the three storage types. Attachments and file or image columns count as file, audit logs, plug-in trace logs and elastic tables count as log, and everything else counts as database. Database capacity can offset file and log overages, and log can offset file. File can't offset anything."
  - q: "What happened to entities, fields and records?"
    a: "They were renamed in November 2020. Entity is now table, field or attribute is column, record is row, option set is choice, and two options is Yes/No. The APIs still use the old names."
---

What is Microsoft Dataverse? It's Microsoft's cloud data platform for business apps. Dataverse stores data in tables, applies security and business rules to that data, and is the storage layer behind Power Apps, Power Automate, Copilot Studio and Dynamics 365.

## What is Microsoft Dataverse made of? Tables, columns, relationships

A **table** holds one type of business object, such as accounts, contacts or support cases. Each **row** is one item, and each **column** has a data type, so an email column only takes email addresses.

The terms changed in November 2020. The APIs still use the old words:

| Old term | Current term |
|---|---|
| Entity | Table |
| Field, attribute | Column |
| Record | Row |
| Option set, picklist | Choice |
| Two options | Yes/No |

Dataverse ships **standard tables** such as Account, Contact and Case. You add **custom tables** for data that's unique to your business. When you create a table, you pick a type:

- **Standard** for most tables.
- **Activity** for tasks, calls and similar items. These can only be owned by a user or team.
- **Virtual** for data that stays in an external system.
- **Elastic** for very large data volumes with high throughput.

**Relationships** connect tables. There are only two real types: one-to-many (1:N), built with a lookup column on the child table, and many-to-many (N:N), which uses a hidden intersect table. Many-to-one is just a 1:N relationship seen from the child side. For each 1:N relationship you set cascade behavior for actions like Assign, Share and Delete, for example Cascade All, Remove Link or Restrict.

My rule of thumb: use the standard Account and Contact tables before you build your own "Customer" table.

## How does Dataverse security work?

Dataverse security sits on the data, not on the app, so the same rules apply in every app and flow. The building blocks:

- **Business units** are security boundaries. Every environment has one root business unit, and every user belongs to one.
- **Security roles** bundle privileges such as Create, Read, Write, Delete, Append, Append To, Assign and Share. Each privilege has an access level: User, Business unit, Parent-child business unit or Organization.
- **Teams** come as owner teams, which can own rows and hold roles, and access teams, which only grant access to shared rows. A group team links a team to a Microsoft Entra security group.
- **Sharing** grants access to single rows for exceptions.
- **Column-level security** protects individual columns through column security profiles. It doesn't grant row access on its own.

Two details catch beginners. Privileges are cumulative: a user gets the broadest access across all roles and teams, so a second role can't hide anything. And you choose a table's ownership when you create it: user or team owned, or organization owned. Organization-owned tables only know all or nothing.

My recommendation: assign roles through group teams linked to Entra groups, not to individual users. Joiners and leavers then stay in one place. When roles aren't enough, see [record-level security beyond roles](https://www.m365.fm/community/u/mirko-p/blog/canvas-apps-record-level-security-dataverse-beyond-roles/).

## How much storage does Dataverse include?

Dataverse storage comes in three pools (database, file and log), and licenses add capacity to the tenant pool:

| Capacity type | What counts here |
|---|---|
| Database | All tables not listed below, plus Dataverse search |
| File | Attachments, notes, file and image columns, web resources |
| Log | Audit logs, plug-in trace logs, elastic tables |

Each Power Apps Premium or Power Automate per user license adds 250 MB database and 2 GB file. Each Power Apps per app license adds 50 MB database and 400 MB file. The tenant also gets a default capacity at sign-up (see the Power Platform Licensing Guide), and the default environment itself includes 3 GB database, 3 GB file and 1 GB log.

When you run out, database capacity can offset file and log overages, and log can offset file. File can't offset anything. Over 100%, admins can't create, copy, restore, convert or recover environments, or add Dataverse to one. With the upcoming Storage Validation experience, sandboxes that stay over capacity go into administration mode after 30 days and are disabled after 90 days. Production environments, sandboxes with active pay-as-you-go billing and Finance and Operations tenants are exempt. Check usage in the Power Platform admin center under **Licensing** > **Dataverse**.

In practice: turn on auditing with a retention period from day one. Audit data in the log pool grows quietly and is the usual surprise in capacity reports.

## What license do you need for Dataverse?

Users of an app that runs on Dataverse need **Power Apps Premium** (formerly Power Apps per user) or a **Power Apps per app** license, which covers one app in one environment. Pay-as-you-go is the third option, billed through Azure for each user who runs the app in a month. Microsoft 365 licenses include standard connectors and a limited set of Dataverse capabilities, but running apps, flows or bots on Dataverse still needs a standalone plan.

**Dataverse for Teams** was the free entry point inside Teams. It's deprecated. From November 15, 2026 you can't create new Dataverse for Teams environments, and environments that aren't upgraded to full Dataverse are decommissioned on October 30, 2027. Upgraded apps then need Power Apps licenses to run.

## Dataverse vs SharePoint lists vs SQL: which should you choose?

A SharePoint list for simple team tracking, Dataverse for business apps with rules and roles, SQL for custom apps built by developers.

| | SharePoint list | Dataverse | Azure SQL Database |
|---|---|---|---|
| Best for | Simple team tracking | Business apps with rules and roles | Custom apps built by developers |
| Scale signal | 5,000 item list view threshold, 30 million items max | Built for large relational data | You design and tune it |
| Relationships | Lookup columns | 1:N and N:N with cascade rules | Full SQL, your own schema |
| Security | Site and item permissions | Roles, business units, row and column security | You build it |
| License for Power Apps | Included with Microsoft 365 | Premium | Premium (SQL connector) |

Choose Dataverse when more than one app or team works on the same connected data, and access must differ by role. Choose a SharePoint list for a single, flat list owned by one team. Choose SQL when developers own the app and need full control over schema and queries. If a SharePoint-based app already struggles with large lists, [delegation warnings](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/) are the first sign.

## A Dataverse starter checklist

- Create a separate environment with Dataverse instead of building in the default one.
- Reuse standard tables before creating custom ones.
- Decide row ownership per table before you create it.
- Build security roles per job, assign them through Entra group teams.
- Watch the database, file and log pools monthly.

## Related

- [Dataverse](https://www.m365.fm/entity/dataverse/)
- [Dataverse security roles](https://www.m365.fm/entity/dataverse-security-roles/)
- [Dataverse elastic tables](https://www.m365.fm/entity/dataverse-elastic-tables/)
- [Microsoft Lists](https://www.m365.fm/entity/microsoft-lists/)

## Sources

- [What is Microsoft Dataverse? (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-intro)
- [Create and edit tables (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/data-platform/create-edit-entities-portal)
- [Create and edit relationships between tables (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/data-platform/create-edit-entity-relationships)
- [Security concepts in Microsoft Dataverse (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/wp-security-cds)
- [Dataverse capacity-based storage details (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/capacity-storage)
- [Power Apps and Power Automate licensing FAQ (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq)
- [About the Microsoft Dataverse for Teams environment (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/about-teams-environment)
- [Manage large lists and libraries (Microsoft Support)](https://support.microsoft.com/office/manage-large-lists-and-libraries-b8588dae-9387-48c2-9248-c24122f07c59)
