---
title: "Migrate a SharePoint List to Dataverse: Steps and Pitfalls"
summary: "Migrate a SharePoint list to Dataverse in five steps: inventory, clean up, model tables with keys, import the data, then rebuild apps, flows and security roles."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [dataverse, microsoft-lists, dataverse-alternate-keys, power-platform-dataflows, dataverse-security-roles, dataverse-virtual-tables]
video: "-DC-SA3zwpg"
video_title: "Dataverse vs SharePoint Lists: Which One Do You Actually Need?"
video_date: 2026-11-29
keypoints:
  - "Power Apps can create a Dataverse table from a SharePoint list via Tables > New table > Create with external data > SharePoint list (preview)."
  - "The wizard skips image, attachment, managed metadata, task outcome, external data and SharePoint system columns because Dataverse doesn't support those types."
  - "Dataverse identifies rows by GUIDs, not SharePoint item IDs. Alternate keys let you match rows by a stable business value or the old list ID."
  - "Every user of an app running on Dataverse needs a standalone Power Apps per app or per user license; Microsoft 365 licenses aren't enough."
  - "Table rows count against Dataverse database capacity, files and attachments mostly against file capacity, and audit logs against log capacity."
  - "My rule of thumb: treat the move as a redesign, run old and new side by side for a pilot group, and keep the list read-only as a rollback."
faq:
  - q: "Does the SharePoint list stay in sync with the new Dataverse table?"
    a: "Don't count on it with the Create with external data wizard. Microsoft describes it as populating a new table and ingesting the full dataset after you save; it documents no ongoing sync. If you need repeated loads during a transition, use a Power Platform dataflow with scheduled refresh instead, and switch it off on cutover day."
  - q: "Can I keep the data in SharePoint and still use it like a Dataverse table?"
    a: "Yes, with a virtual table. SharePoint is one of the virtual connector providers in Power Apps, so the rows stay in the list while apps see a Dataverse table. Creating virtual tables needs a Dataverse license through Power Apps or Dynamics 365; Microsoft 365 or Teams licenses can't be used. The SharePoint connector's own limitations still apply."
  - q: "What happens to my SharePoint attachments during the migration?"
    a: "The SharePoint list wizard doesn't carry single or multiple attachments over. Move them separately into file or image columns, or into notes with attachments, and plan for file capacity, because Dataverse stores the files themselves there and only some access attributes in the database."
  - q: "Should I migrate a Dataverse for Teams table instead of a SharePoint list?"
    a: "Don't pick Dataverse for Teams as a target. Microsoft marks Dataverse for Teams environments as deprecated and asks owners to upgrade them to Dataverse before they're decommissioned. Since November 15, 2026 you can't create new Dataverse for Teams environments, and environments that aren't upgraded are suspended on September 15, 2027 and decommissioned on October 30, 2027. Migrate lists straight into a regular Dataverse environment."
---

To migrate a SharePoint list to Dataverse, treat it as a small redesign, not a copy job. Inventory the list and everything that uses it, remove dead data, model the Dataverse tables with keys, import the rows, then rebuild the app, the flows and the permissions. Pilot with a few users and keep the list read-only as your rollback.

The hard parts are lookups, attachments, ID-based flows and permissions. If you're still deciding whether to move at all, start with [what Dataverse actually is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/) and come back once the answer is yes.

## When should you migrate a SharePoint list to Dataverse?

Migrate when the list needs things SharePoint doesn't do well: real relationships between tables, per-role or per-record security, auditing, or scale far past where list views stay comfortable. Stay on the list when it's one flat table that the whole site may see.

Microsoft's comparison page puts lists at up to 30 million rows, with extra considerations for lists above 100,000 items. For Dataverse it names no specified row limit and lists roles, business units, auditing and field-level security as security options. Below that size and without row-level access needs, [improve the list instead](https://www.m365.fm/community/u/mirko-p/blog/microsoft-lists-tips-views-rules-and-limits/).

| Signal in your list | Stay on the list | Migrate to Dataverse |
|---|---|---|
| Data shape | One flat table, few lookups | Several related tables, many lookups |
| Who sees what | Everyone on the site sees all items | Rows or columns must be hidden per role |
| Audit needs | Version history is enough | Compliance needs a change audit |
| Size and growth | Well below 100,000 items | Past 100,000 items or growing fast |
| Users' licenses | Microsoft 365 only | Standalone Power Apps licenses budgeted |

## What do you need before you start?

You need a regular Dataverse environment, enough Dataverse capacity and a standalone Power Apps license for every user of the new app. Microsoft's licensing FAQ states that "a user accessing an app running on Dataverse needs to be licensed by either the Power Apps per app or per user plan." The limited Dataverse capabilities in Microsoft 365 licenses don't cover running your own apps.

Capacity matters more than people expect. Table rows count against database capacity, files and attachments mostly against file capacity, and audit logs against log capacity. Over capacity, Microsoft blocks operations such as creating or copying environments, so clean up before the import.

Don't use Dataverse for Teams as a cheaper target. Microsoft marks those environments as deprecated, and since November 15, 2026 new ones can't be created.

## How do you migrate a SharePoint list to Dataverse step by step?

Follow these five steps in order. The order is my recommendation; Microsoft documents the tools used in each step.

1. **Inventory.** List every column with its type, every lookup to other lists, every Power Automate flow, every Power App and every view or report that reads the list.
2. **Clean up.** Delete or archive closed items, test entries, duplicate rows and columns nobody fills. Every row you move costs database capacity.
3. **Model the tables.** Create the tables in a solution, turn lookups into real relationships and replace free-text fields with choices where you can. Add a text column for the old SharePoint ID and an alternate key on it.
4. **Import the data.** Use the Create with external data wizard or a dataflow (compared below). Load the parent tables first, then the child tables, so lookups can resolve against existing rows.
5. **Rebuild and pilot.** Point the app at Dataverse, rebuild the flows, create security roles, test with a pilot group, then make the list read-only.

## Which import option should you use: wizard, dataflow or virtual table?

For a simple, one-time move, use the built-in wizard. For a staged move with repeated loads, use a dataflow. If the data should stay in SharePoint, use a virtual table instead of migrating.

| Option | Best for | Where the data lives | Watch out for |
|---|---|---|---|
| Create with external data (preview) | One-time move of a simple list | New Dataverse table | Skips attachments, images, managed metadata and system columns |
| Power Platform dataflow | Staged move with repeated loads | Dataverse tables, with optional scheduled refresh | Not available with the Power Apps Developer Plan |
| Virtual table | Keeping the list as the source | Stays in the SharePoint list | The SharePoint connector's limitations still apply |

**Create with external data.** In Power Apps, go to **Tables** > **New table** > **Create with external data** > **SharePoint list** (preview). Power Apps shows the first 20 rows as a preview and ingests the full dataset after you save. The wizard leaves out image, task outcome, external data, managed metadata, single and multiple attachment columns, SharePoint system columns, currency, prefix or postfix symbols on number columns, and unique values settings.

**Power Platform dataflows.** A dataflow uses Power Query, stores its tables in Dataverse by default and can refresh on a schedule in 30-minute increments. That fits a transition period where the list is still in use. Microsoft notes that dataflows aren't available with the Power Apps Developer Plan.

**Not migrating at all.** A [virtual table](https://www.m365.fm/entity/dataverse-virtual-tables/) over SharePoint leaves the data in the list while apps see a Dataverse table. Creating one still requires a Dataverse license, and the SharePoint connector's limitations don't go away.

## How do you keep lookups and flows from breaking?

Store the old SharePoint ID, put an [alternate key](https://www.m365.fm/entity/dataverse-alternate-keys/) on it, and rebuild every flow against the Dataverse connector. Dataverse identifies rows by GUIDs, so any flow that filters by list item ID stops working after the move.

Microsoft describes alternate keys as the way to integrate data when an external system "doesn't store the globally unique identifier (GUID) IDs" of Dataverse rows. You create them under **Solutions** > your solution > **Tables** > your table > **Keys** (in the **Schema** area) > **New key**. Two details catch people out: the key isn't usable right away because a system job builds the index first, and GET or PATCH requests fail if key values contain characters such as `/`, `#`, `%`, `&`, `:`, `+` or `?`.

For flows, replace SharePoint triggers with the Dataverse trigger **When a row is added, modified or deleted**. It lets you set a scope (Organization, Business Unit, Parent: Child business unit or User), filter rows with an OData expression and pick the columns whose changes should start the flow.

## How do SharePoint permissions map to Dataverse security?

They don't map one to one. SharePoint lists use site roles such as Owners, Members and Visitors plus item permissions. Dataverse uses security roles, business units, teams and optional field-level security.

My recommendation: don't try to recreate SharePoint groups. Write down who must create, read, update and delete which rows, and build roles from that list. Then test each role with a real pilot user. For row-level patterns beyond roles, see [record-level security for canvas apps on Dataverse](https://www.m365.fm/community/u/mirko-p/blog/canvas-apps-record-level-security-dataverse-beyond-roles/).

## What are the most common migration pitfalls?

- **Forgotten attachments.** The wizard skips them, so plan a separate file move.
- **ID-based flows.** Anything that stores the SharePoint item ID needs rework.
- **Big-bang cutover.** Without a pilot and a read-only list as fallback, every mistake hits all users at once.
- **Unbudgeted licenses.** The app only works for users with a standalone Power Apps license.

My rule of thumb: if the inventory finds more than a handful of flows or lookups, plan the migration as a project with a cutover date, not as a Friday afternoon task.

## Sources

- [Create and edit tables using Power Apps (Create with external data)](https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-create-entity)
- [Compare data sources: Lists, Dataverse for Teams and Dataverse](https://learn.microsoft.com/power-apps/teams/compare-data-sources)
- [Power Platform licensing FAQs](https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq)
- [Dataverse capacity-based storage details](https://learn.microsoft.com/power-platform/admin/capacity-storage)
- [Create and use dataflows in Power Apps](https://learn.microsoft.com/power-apps/maker/data-platform/create-and-use-dataflows)
- [Define alternate keys using Power Apps](https://learn.microsoft.com/power-apps/maker/data-platform/define-alternate-keys-portal)
- [Trigger flows when a row is added, modified or deleted](https://learn.microsoft.com/power-automate/dataverse/create-update-delete-trigger)
- [Create virtual tables using virtual connector providers](https://learn.microsoft.com/power-apps/maker/data-platform/create-virtual-tables-using-connectors)
- [Important changes (deprecations) coming in Power Platform](https://learn.microsoft.com/power-platform/important-changes-coming)
