# SEO metadata

| Field | Value |
|---|---|
| Meta title | Dynamics 365 Dual-Write: A Developer's Guide (44 characters) |
| Meta description | Dynamics 365 dual-write for developers: table maps, keys, filters, transforms, sync limits, initial sync, pause and catch-up, ALM and when not to use it. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/dynamics-365-dual-write/` |
| Main keyword | Dynamics 365 dual-write |
| Search intent | Concept and how-to: "What is dual-write between finance and operations apps and Dataverse, how do I set it up and extend table maps, which limits will hit my code, and when should I use something else?" Audience: Power Platform and Dynamics 365 developers and solution architects |
| Secondary keywords | dual-write table maps, dual-write setup Lifecycle Services, dual-write initial sync, dual-write limits, dual-write transaction timeout, dual-write custom table map, dual-write filter OData, dual-write value map JSON, dual-write vs virtual tables, dual-write async, dual-write pause catch-up, dual-write ALM solution |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4580 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Dynamics 365 dual-write finance and operations Dataverse setup table maps". The first page is almost entirely Microsoft Learn: "Enable table maps for dual-write", "Customization guidance for dual-write", "Customize table and column mappings", the dual-write FAQ, the mapping reference and the ALM article, many of them in several language versions. Partner blogs follow below.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn dual-write overview and home page | 900 to 1,000 | scope and scenarios | no limits, no design guidance |
| Learn setup, maps, customization | 1,100 to 1,700 each | exact steps | spread over 30+ pages, little on why things fail |
| Learn limits and initial sync | 1,300 to 2,000 | hard numbers | not connected to design decisions |
| Partner blogs | 1,000 to 2,000 | real projects | often dated (pre app ID change, pre async preview) |

**Gaps this article fills:** Microsoft documents dual-write thoroughly, but in many small pages. A developer has to collect the hard limits (1,000 records and two minutes per transaction, 500,000 rows and 40 legal entities for initial sync, one day and 1 GB for a pause), the key rules and the ALM model from different places. This article puts them in one design guide, shows the code-level consequences (X++ transaction patterns, plug-in time, alternate keys, OData filters, JSON value maps), explains the 2025 app ID change and the async preview, and gives a decision table for dual-write versus virtual tables and other options.

---

# Dynamics 365 Dual-Write: How It Syncs Finance and Operations Data with Dataverse, and How to Build On It

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Dynamics 365 dual-write is Microsoft's built-in, near-real-time, bidirectional integration between finance and operations apps (Finance, Supply Chain Management, Commerce, the Human Resources module) and Dataverse, where Sales, Customer Service, Field Service and Power Apps live [1][5]. It works through table maps that link a finance and operations data entity to a Dataverse table by matching keys, and in live sync a change on one side is written to the other in the same transaction [6][14]. That tight coupling is its strength and its main design constraint: each transaction must finish within two minutes and, from finance and operations to Dataverse, carry at most 1,000 records [9].

> **Key takeaways**
> - Dual-write links exactly one finance and operations environment with one Dataverse environment, in the same Microsoft Entra tenant and the same Azure datacenter [2][14].
> - Table maps need matching keys: a Dataverse alternate key that equals the finance and operations entity key [6].
> - In live sync, if the write fails on one side, it fails on the other too, and the user sees an error [14].
> - Transaction limits: two minutes, including your Dataverse plug-ins, and 1,000 records per transaction from finance and operations to Dataverse [9].
> - Initial sync is capped at 500,000 rows per run and 40 legal entities. For more, migrate both sides separately and skip initial sync [10].
> - Table maps are solution-aware. Move them with Dataverse solutions, not by hand [13].
> - Since September 10, 2025 dual-write uses a new app ID for finance and operations to Dataverse calls, which changes the "Modified by" user [17].

> **About this unit:** This is unit 6 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course for developers on m365.fm with a final test and a certificate from M365.FM. In this unit you learn how dual-write keeps finance and operations data and Dataverse in sync and what that means for your code. The previous unit covers [custom SharePoint list forms in Power Apps](https://www.m365.fm/learn/course/power-platform-developer-advanced/sharepoint-custom-list-forms-power-apps/). The next unit covers [Microsoft Graph change notifications](https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-graph-change-notifications/).

## The problem dual-write solves

The course video, "Dynamics 365 Dual-write: Sync Finance & Operations and Dataverse", opens with a familiar story. Sales updates a customer's address in the CRM. Finance still sees the old one and sends the invoice to the old office. Someone exports a spreadsheet, fixes a few rows and imports them elsewhere. Soon "Northwind Bikes" and "Northwind Bicycle Company" are two records for the same customer.

Dual-write is Microsoft's answer: an out-of-box infrastructure for near-real-time interaction between customer engagement apps and finance and operations apps [1]. Microsoft describes it as tightly coupled and bidirectional: a data change in finance and operations apps causes writes to Dataverse, and a change in Dataverse causes writes to finance and operations apps [1].

The scenarios Microsoft supports out of the box include an integrated customer and vendor master, unified product mastering, prospect to cash, procure to pay, finance and tax reference data, on-hand inventory lookups, project to cash, activities and notes, and the party and global address book model [1].

A note on scope that the video also makes: dual-write is for finance and operations apps. Dynamics 365 Business Central connects to Dataverse through its own integration, with integration table mappings and a synchronization engine that runs in Business Central [19].

## How dual-write works: infrastructure and table maps

Microsoft splits dual-write into two parts [1]:

- **Infrastructure:** synchronous, bidirectional data flow; play, pause and catch-up modes; initial sync; combined activity and error logs; custom alerts and thresholds; a UI for filters and transforms; extensibility for standard and custom maps; and ALM through solutions.
- **Application:** the Marketplace solutions with the prebuilt maps and the Dataverse schema changes they bring, such as the company and party concepts, extended currency precision and date effectivity [1].

### Table maps

A table map links one finance and operations data entity to one Dataverse table and lists the column mappings between them [6][7]. Think of it as the agreed translation sheet from the video: one column identifies the record on each side, and the rest says which fields belong together.

The linking rule is strict. You must define an alternate key in Dataverse, and its value must match the key of the finance and operations entity. Microsoft's example: in the Customers V3 map, the finance and operations key `CustomerAccount` maps to the Dataverse alternate key `accountnumber` on the Account table [6].

Each column mapping has a direction, unidirectional or bidirectional, and optional transforms [7]:

| Transform | What it does |
|---|---|
| Default | Sets a destination value when the source has none, for required destination columns |
| Value map | Maps values on one side to values on the other, for example enum values to choice values |

### Data ownership and company striping

Many finance and operations entities are company-specific. Dual-write supports mappings only between cross-company tables on both sides or company-specific tables on both sides, not a mix [14]. To make a custom Dataverse table company-specific, add an N:1 relationship to the company table and include the company foreign key in the table's key [14]. For a company-specific map, don't map the company field itself, because it's already part of the key [8].

Ownership of rows in Dataverse is another surprise. The root business unit's default team becomes the default owner of all rows integrated through dual-write. Because that team needs a security role, every user in the root business unit inherits read access to those rows. If that isn't wanted, keep users out of the root business unit [3].

## How a change travels

In live sync, a change is part of the original transaction. When a user saves a customer in finance and operations, dual-write writes the mapped record to Dataverse before the transaction commits. Microsoft's FAQ is explicit about the consequence: if synchronization fails on one app, the other app also fails, and the user receives an error [14].

That gives strong consistency and a hard dependency: a failing or slow Dataverse plug-in can block saving a customer in finance and operations.

Dual-write is also sequential. After a pause, the queue replays every change in order: a name changed from NameA to NameB to NameC goes through B to C on the other side, not straight to C [14].

Two technical triggers matter for X++ developers. Dual-write fires on the `Insert`, `Update` and `Delete` events of finance and operations tables. It isn't triggered by `doInsert`, `doUpdate` and `doDelete` [2]. If your code uses the `do` methods to skip business logic, it also skips dual-write. And dual-write doesn't support distributed transactions. Microsoft's example: if a product receipt posting is canceled, dual-write might already have created the receipt in Dataverse but not in Supply Chain Management [2].

## Set it up: prerequisites and the setup path

### Requirements

As of December 2026, Microsoft lists these requirements and limits [2]:

- Finance and operations build 10.0.9 with platform update 33 or later, and customer engagement platform 9.1.0000.11732 or later.
- One finance and operations instance with one Dataverse instance. Microsoft's plan of record keeps this 1:1; Dataverse can't act as a hub between several finance and operations environments [14].
- Same Microsoft Entra tenant and same Azure datacenter. Cross-tenant scenarios aren't supported [2][3].
- Not supported on trial instances or cloud-hosted environments (CHE). For development and test, Microsoft recommends a sandbox or a Unified Developer Environment (UDE) [2][4].
- No side-by-side use with the Prospect to cash solution for Data integrator; uninstall it first [2][3].
- No cross-company data sharing [2].
- Available in a fixed list of regions, with no plans for more [2].

### Setup from Lifecycle Services

The supported path is Lifecycle Services [4][5]:

1. Complete the Power Platform integration for the finance and operations environment, with a new or an existing Dataverse environment.
2. On the **Environment Details** page, expand **Power Platform Integration** and select **Dual-write application**. Review the terms and select **Configure**. Setup typically takes 30 minutes or less.
3. Select **Link to Power Platform environment**. Linking typically takes under five minutes.
4. Open the dual-write area in the finance and operations app: **Workspaces** > **Data management** > **Dual Write** tile [6].

Make sure the dual-write link and the Lifecycle Services Power Platform integration point to the same Dataverse environment. Lifecycle Services warns when they don't, and business events, virtual tables and add-ins rely on the same connection. Microsoft no longer relinks through support tickets; use the reset action instead [4].

### Application users and security

If the automated setup fails with error `DW9003` ("Failed to connect to CRM" or "Failed to connect to AX"), the application users lack permissions [3][4]. The manual steps [3]:

- In finance and operations, under **Microsoft Entra ID applications**, register client IDs `6f7d0213-62b1-43a8-b7f4-ff2bb8b7b452` and `2e49aa60-1bd3-43b6-8ab6-03ada3d9f08b` with a suitable application user.
- In Dataverse, create application users for the dual-write apps with a security role that has create, read, write and delete on all mapped tables.
- Add all dual-write users to the **Dual-Write App User** role, because company and currency exchange tables are global and need read access. Give non-admin users who create rows in dual-write tables the **Dual-Write Runtime User** role [3][10].
- Install the dual-write solutions from Marketplace, such as Application Core, Finance, Supply Chain and Human Resources, and select **Apply Solution** in the dual-write wizard [3].

### The 2025 app ID change

Microsoft changed the identity that dual-write uses to call Dataverse. Since September 10, 2025, the app ID `f1752846-f0df-4766-96f5-c109adf67d7f` replaces the legacy `00000015-0000-0000-c000-000000000000` [17][15]. Records created or edited by the dual-write runtime now show a different user in **Created by** and **Modified by**, and audit logs show the difference [17].

For developers this matters if you built logic on that user, for example a plug-in that skips processing when "Modified by" is the dual-write service user. Microsoft says these fields aren't recommended for logic and asks you to remap such dependencies [17]. Microsoft gives a FetchXML query to check the new application user:

```xml
<fetch>
  <entity name="applicationuser">
    <attribute name="applicationid" />
    <attribute name="applicationname" />
    <filter>
      <condition attribute="applicationid" operator="eq"
                 value="f1752846-f0df-4766-96f5-c109adf67d7f" />
    </filter>
    <link-entity name="systemuser" from="applicationid" to="applicationid"
                 link-type="inner" alias="appuser">
      <attribute name="fullname" />
      <attribute name="internalemailaddress" />
    </link-entity>
  </entity>
</fetch>
```

Microsoft also lists minimum solution versions: 3.5.1.135 for the party and global address book solutions and 2.3.4.265 for the supply chain extended solution [17].

## Enable and run table maps

A table map moves through five states [6]:

| Status | Meaning | Actions |
|---|---|---|
| Not running | Not enabled | Run |
| Initializing | Initial write in progress | None |
| Running | Live sync active | Stop, Pause |
| Paused | New changes are queued | Run |
| Resuming | Queued changes are being replayed | None |

When you select **Run**, a dialog lists the dependent maps. Customers V3 to Contacts, for example, depends on customer groups and currencies. Enable them too, or you get errors later [6]. You can reorder the maps in the dialog [6].

If the same key exists on both sides with different values, a merge conflict occurs. The **Master for initial sync** value decides which side wins; the default is Dataverse. It only resolves conflicts. It doesn't set the direction of data flow [6].

## Customize maps like a developer

### Filters

Each map can filter rows on both sides. Dataverse uses OData filter syntax, finance and operations uses query range expressions [7]:

| Filter | Dataverse | Finance and operations |
|---|---|---|
| Enum | `AccountType eq '3'` | `(AccountType == AccountType::Customer)` |
| Date | `TransactionDate le '2021-06-23'` | `(TransactionDate <= 23\06\2021)` |
| Range | `numberofemployees gt 1000 and numberofemployees le 2000` | `((numberofemployees > 1000) && (numberofemployees <= 2000))` |

Supported are comparison, logical and grouping operators. Nested lookups and `contains` aren't supported [7]. Incorrect filter syntax is a known cause of live sync problems [20].

### Value maps as JSON

The value map editor has a **Show JSON** option. Edit the JSON directly when the fields can't express what you need. Typing "null" in a field stores the string "null"; to map finance and operations "0" to a real `null` in Dataverse, Microsoft shows this JSON [7]:

```json
[
  {
    "transformType": "ValueMap",
    "valueMap": {
      "0": null
    }
  }
]
```

Stop a map before you change it, otherwise changes aren't saved. When you save, you're asked for a publisher and version [7].

### Custom tables and maps

Microsoft's customization guidance depends on where the entity exists [8]:

| Entity exists in | What to do |
|---|---|
| Both apps | Create a map. Make the integration keys match; create keys if missing. |
| Finance and operations only | Create a Dataverse table, add a lookup to `cdm_companies` if the data is company-specific, mimic the finance and operations key with an alternate key, then map. |
| Dataverse only | Create a finance and operations data entity that is public and enabled for data management, so OData can consume it. Add matching keys, then map. |
| Neither | Create both, define matching keys, then map. |

If create and update operations in finance and operations don't trigger sync for an entity, check the `BusinessEventsDefinition` table for a record for that table and entity combination [8].

Computed and virtual columns on finance and operations entities can flow to Dataverse, but watch the X++ cost. A round trip in the same transaction isn't allowed: a transaction that starts in Dataverse can't use a virtual column to calculate a value in X++ and return it in that transaction [14].

### Number sequences

Number sequences aren't connected between the apps. For multi-mastered tables, use separate formats or ranges, for example `F0001` in finance and operations and `C0001` in Dataverse, or `US0001` to `US4999` and `US5000` to `US9999` [14]. Forget this, and two users create two customers with the same account number on different sides.

## Limits that shape your code

These live sync limits are the ones developers hit most, as of December 2026 [9]:

| Direction | Records per transaction | Time limit | Throughput |
|---|---|---|---|
| Finance and operations to Dataverse | 1,000 records | 2 minutes | Dataverse service protection API limits |
| Dataverse to finance and operations | Payload up to 116.85 MB per transaction, not a fixed record count | 2 minutes | Priority-based throttling |

Live sync supports up to 250 legal entities per transaction [9][2].

The two-minute limit covers the whole transaction, including the time spent in standard and custom Dataverse plug-ins. If a transaction runs longer, dual-write rolls it back on both sides [9]. Microsoft's advice is to optimize the Dataverse plug-ins [9]. If you write plug-ins on dual-written tables, the patterns from unit 4, [Dataverse Web API and plug-ins](https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/), apply with a hard timer on top.

The 1,000-record limit affects X++ batch code. A process that creates many invoices inside one `ttsbegin`/`ttscommit` block sends them as one transaction. Above 1,000 records, split it. Microsoft's pattern commits every 1,000 records [9]:

```xpp
i = 1;
commitPending = false;
while (/* loop condition */)
{
    if (i == 1)
    {
        ttsbegin;
        commitPending = true;
    }
    InvoiceN.create();
    if (i == 1000)
    {
        ttscommit;
        commitPending = false;
        i = 0;
    }
    i++;
}
if (commitPending)
{
    ttscommit;
}
```

Note the trade-off: in a single transaction, a failure rolls back everything; with several transactions, only the failed one is rolled back and the others stay committed [9]. Your process must handle partial success.

Records that reference each other in one batch need entity relationships in finance and operations. Otherwise Dataverse can't resolve the lookups and returns a 400 error [20].

## Initial sync: plan it like a migration

Initial sync copies existing data between the two apps before live sync starts [10]. It has its own limits [10]:

- **500,000 rows per run**, per legal entity. Above that, migrate data into both apps separately and skip initial sync.
- **24 hours** for the finance and operations side to return an import result when syncing from Dataverse. For single-threaded tables, don't sync more than 70,000 rows from Dataverse to finance and operations.
- **40 legal entities** while environments are linking.
- **10 or more lookups** on a map aren't supported for initial sync from Dataverse; Microsoft describes splitting the lookups across runs.
- **Five minutes** for a finance and operations export; slow `postLoad` virtual columns or missing indexes cause timeouts.
- Double quotes in data can break parsing. Only the top five errors are visible in the log.

Single-threaded tables, such as Customers V3, Vendors V2, warehouses, sales tax codes and product categories, should be migrated into finance and operations first and then synced to Dataverse. Multithreaded tables go into Dataverse first [10]. And don't enable maps before a data migration is done; migration with running maps is slow [10].

In short: under the limits, run initial sync; above them, load both sides yourself and enable maps with **Initial Sync** cleared [10][6].

## Pause, catch-up, errors and alerts

You can pause a running map manually or through alert rules. Changes are then queued in Azure storage and replayed when you resume [11]. Two limits matter as of December 2026: a pause can last at most one day, and the queue holds at most 1 GB. Reaching either blocks further records until you resume, and changes older than a day can be lost [11].

When you resume, you choose [11]:

- **Catch up synchronization of queued records:** replay the queue, then return to live sync.
- **Skip to live synchronization preserving queued records to catch-up errors for retry:** live sync resumes now; queued records move to the **Catch-up errors** list.
- **Skip to live synchronization and discard queued records:** live sync resumes; the queue is dropped.

Records that fail during catch-up stay on the **Catch-up errors** tab, where you can retry them. The queue keeps errored records for one day, then purges them [12].

For monitoring, each map has an activity log and an error log you can download [12]. Alert settings can email a person or group and act on your behalf, for example pause dual-write after 10 application errors in 15 minutes. Restart the maps after you change alerts [12]. This is the safety net for planned maintenance: pause, maintain, resume, check catch-up errors.

When the message in finance and operations is too short to diagnose, set `IsDebugMode` to Yes on `DualWriteProjectConfigurationEntity`, for example with the Excel add-in, rerun the scenario and read the `DualWriteErrorLog` table [20].

A classic live sync error is `0x80072560` "The user isn't a member of the organization" with a 403. It means the dual-write application users or owning team aren't configured correctly [20].

## Dual-write async (preview)

Not every scenario needs a synchronous transaction. Dual-write async, in preview as of December 2026, moves data asynchronously with eventual consistency and its own error management. It avoids long blocking transactions and the live sync limits such as transaction timeouts and size limits [16]. It needs platform update 64 (10.0.40) or later, an application foundation version above 7.0.7425.0 and dual-write Core solution 1.0.24093.1 or later [16][15]. You set it up under **Data Management** > **Dual-write** > **Integration jobs**, add table maps to a job and start it [16].

Microsoft positions it for entities with large peak volumes loaded by background processes. As a preview, it isn't meant for production use [16].

## ALM: table maps are solution components

Dual-write is solution-aware. A dual-write solution contains one or more table maps, and you move it like any Dataverse solution [13]:

1. Customize maps in a development environment and save them with a publisher and version.
2. Create a solution in Power Apps, select **Add existing** > **Other** > **Dual Write table map** and add your maps. Use the same publisher you chose when saving the maps.
3. Run the solution checker, export as managed and import into test and production.
4. In the target finance and operations app, apply the solution on the dual-write page and check that the maps appear.

Because maps are solution components, you can version them and automate the move with Azure DevOps [14]. Unit 12 covers [Azure DevOps pipelines with Power Platform Build Tools](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/).

Environment refreshes need care. Treat each linked pair as one unit: refresh the finance and operations sandbox and its Dataverse environment from their production counterparts together. Unlink first, then clean `DualWriteProjectConfiguration`, `DualWriteProjectFieldConfiguration` and `BusinessEventsDefinition` in finance and operations and `DualwriteRuntimeConfiguration` in Dataverse, relink and reactivate the maps [14].

## Dual-write or something else?

Dual-write copies data. Sometimes you don't need a copy.

| Need | Better fit | Why |
|---|---|---|
| Shared master data used daily on both sides, such as customers, products, vendors | Dual-write | Data exists in both apps, near real time, consistent [1] |
| Read or edit finance and operations data from Power Apps without copying it | Virtual tables (virtual entities) | Data stays in finance and operations; full CRUD from Dataverse; under 30 ms overhead per call when co-located [18] |
| High-volume background loads with eventual consistency | Dual-write async (preview) or data management | Avoids blocking transactions [16] |
| Business Central with Dataverse | Business Central's own Dataverse integration | Dual-write is for finance and operations apps [19][5] |

Virtual tables deserve a closer look for developers. All public OData entities in finance and operations can be made available as virtual tables in Dataverse, and the provider implements Create, Update, Delete, Retrieve, RetrieveMultiple and PerformAction [18]. Security stays separate: finance and operations and Power Platform keep their own user security, so a plug-in that reads a virtual table must use a user or app user that has rights in finance and operations [18].

## Worked example: syncing a custom "Service contract" table

A manufacturer keeps service contracts in a custom finance and operations table. Field technicians work in Field Service on Dataverse and need to see contract status and edit the contact person.

1. **Decide the pattern.** Technicians need the data offline in the mobile app, so a copy is needed. Dual-write, not a virtual table.
2. **Model Dataverse.** Create `contoso_servicecontract` with a lookup to `cdm_companies`, because contracts are company-specific, and an alternate key on contract number plus company [8][14].
3. **Expose finance and operations.** Make the data entity public and enabled for data management, with the contract number as key [8].
4. **Map.** Add a table map. Contract number maps to contract number; the company field isn't mapped, because it's part of the key [8]. Status is unidirectional from finance and operations; contact person is bidirectional [7].
5. **Value map.** Map the finance and operations status enum to Dataverse choice values; use the JSON editor for the "no status" case [7].
6. **Number sequence.** Contracts are only created in finance and operations, so the number sequence lives there only [14].
7. **Check plug-ins.** An existing Dataverse plug-in on the contract table calls an external API synchronously. Within the two-minute window that's risky [9]. Move the call to an asynchronous step.
8. **Initial sync.** 38,000 contracts in one legal entity: under the limits, so run initial sync from finance and operations [10].
9. **Ship.** Add the map to a managed solution and deploy it through the pipeline [13].
10. **Operate.** Add an alert rule that pauses the map after a burst of application errors and notifies the integration team [12].

## Common mistakes

- **Treating dual-write as a generic ETL tool.** It's transaction-coupled; a failure on one side stops the save on the other [14].
- **Slow synchronous plug-ins on mapped tables.** Their time counts toward the two-minute limit [9].
- **Large X++ transactions.** More than 1,000 records in one transaction fail; split them [9].
- **Missing or mismatched keys.** Maps need a Dataverse alternate key that matches the finance and operations key [6].
- **Logic based on "Modified by".** The 2025 app ID change replaced the dual-write user [17].
- **Refreshing only one side of a linked pair.** Refresh both and relink [14].
- **Building on cloud-hosted environments.** Not supported; use a sandbox or UDE [2][4].

## Limits and licensing (as of December 2026)

- One finance and operations environment to one Dataverse environment; same tenant and datacenter [2][14].
- Live sync: 1,000 records and two minutes per transaction from finance and operations; 116.85 MB payload from Dataverse; 250 legal entities [9].
- Initial sync: 500,000 rows per run, 40 legal entities, 70,000 rows for single-threaded tables from Dataverse [10].
- Pause: one day, 1 GB queue [11].
- Async: preview, not for production [16].
- Not on trial instances or cloud-hosted environments [2].
- Licensing: the dual-write documentation reviewed for this article lists no separate dual-write SKU or fee. Users still need licenses for the finance and operations and customer engagement apps they use, and, in our assessment, synced rows count toward Dataverse storage like any other rows. Confirm the details in the Dynamics 365 licensing guide for your agreement.

## FAQ

### What is dual-write in Dynamics 365?

An out-of-box, near-real-time, bidirectional integration between finance and operations apps and Dataverse. Changes on one side are written to the other through table maps [1].

### What is the difference between dual-write and virtual tables?

Dual-write copies data into Dataverse and keeps it in sync. Virtual tables leave the data in finance and operations and read or write it on demand through Dataverse [18].

### Does dual-write work with Business Central?

No. Dual-write connects finance and operations apps with Dataverse [5]. Business Central has its own Dataverse integration with integration table mappings [19].

### Why does my dual-write transaction time out?

Each transaction must complete within two minutes, including Dataverse plug-in time. Large transactions or slow plug-ins exceed it, and dual-write rolls back both sides [9].

### How many records can dual-write initial sync handle?

Up to 500,000 rows per run and legal entity. For more, migrate data into both apps separately and skip initial sync [10].

### How do I move dual-write table maps between environments?

Add the maps to a Dataverse solution, export it as managed and import and apply it in the target. You can automate this with Azure DevOps [13][14].

## Conclusion and next steps

Dual-write gives front office and back office one consistent view of shared records. For developers it's a tightly coupled integration with hard rules: matching keys, two-minute transactions, 1,000-record batches, plug-ins that run on the clock, initial sync limits and table maps that travel as solution components. Respect those rules in your X++ code, your Dataverse plug-ins and your release process, and dual-write runs quietly. Ignore them, and a slow plug-in can stop finance from saving a customer.

Next steps:

1. Measure every synchronous Dataverse plug-in on your dual-written tables, and search your X++ code for transactions above 1,000 records and for `doInsert` or `doUpdate` on mapped tables.
2. Put your custom table maps into a solution and your pipeline.
3. Continue with unit 7, [Microsoft Graph change notifications](https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-graph-change-notifications/), or return to the [course page](https://www.m365.fm/learn/course/power-platform-developer-advanced/). For background, see the m365.fm entries on [dual-write](https://www.m365.fm/entity/dual-write/), [dual-write table maps](https://www.m365.fm/entity/dual-write-table-map/), [Dataverse virtual tables](https://www.m365.fm/entity/dataverse-virtual-tables/) and [Dataverse alternate keys](https://www.m365.fm/entity/dataverse-alternate-keys/), Mirko's post on [dual-write table maps and data ownership](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-dual-write-table-maps-data-ownership/) and the podcast episode [Dynamics 365 Dual-Write Simply Explained](https://www.m365.fm/show/episodes/dynamics-365-dual-write-simply-explained/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026 and marked (S) = opened and checked by this author today. All were read from their public Microsoft Learn source files at raw.githubusercontent.com (MicrosoftDocs/dynamics-365-unified-operations-public, MicrosoftDocs/power-platform, MicrosoftDocs/dynamics365smb-docs) because the shared web fetch budget is limited; the date is the `ms.date` of that file. Dual-write pages live under https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/.

1. Dual-write overview (ms.date January 15, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/dual-write-overview (S, GitHub source)
2. System requirements for dual-write (ms.date May 4, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/dual-write-system-req (S, GitHub source)
3. System requirements and prerequisites troubleshooting (ms.date August 19, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/requirements-and-prerequisites (S, GitHub source)
4. Dual-write setup from Lifecycle Services (ms.date April 3, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/lcs-setup (S, GitHub source)
5. Guidance for dual-write setup (ms.date January 15, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/connection-setup (S, GitHub source)
6. Enable table maps for dual-write (ms.date April 3, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/enable-entity-map (S, GitHub source)
7. Customize table and column mappings (ms.date April 3, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/customizing-mappings (S, GitHub source)
8. Customization guidance for dual-write (ms.date January 15, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/custom-best-practices (S, GitHub source)
9. Dual-write limits for live synchronization (ms.date April 3, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/sync-limits (S, GitHub source)
10. Considerations for initial synchronization (ms.date January 15, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/initial-sync-guidance (S, GitHub source)
11. Pause dual-write for maintenance (ms.date April 3, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/pause-for-maintenance (S, GitHub source)
12. Error management and alert notifications (ms.date April 3, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/errors-and-alerts (S, GitHub source)
13. Application lifecycle management (dual-write; ms.date January 15, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/app-lifecycle-management (S, GitHub source)
14. Dual-write FAQ (ms.date April 3, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/dual-write-faq (S, GitHub source)
15. What's new or changed in dual-write (ms.date May 7, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/whats-new-dual-write (S, GitHub source)
16. Set up and manage dual-write async in finance and operations apps (preview) (ms.date January 15, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/dual-write-async (S, GitHub source)
17. Migrate the dual-write app to strengthen communication from finance and operations to Dataverse (ms.date November 17, 2025). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/app-migration-dual-write (S, GitHub source: power-platform)
18. Virtual entities overview (finance and operations; ms.date January 21, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/power-platform/virtual-entities-overview (S, GitHub source)
19. Integrating with Microsoft Dataverse via data sync (Business Central; ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/business-central/admin-common-data-service (S, GitHub source: dynamics365smb-docs)
20. Troubleshoot live synchronization problems (ms.date January 15, 2026). Microsoft Learn. https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/dual-write-troubleshooting-live-sync (S, GitHub source)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`), unit 6 "Dual-write". Video: _mJwG2OcARk "Dynamics 365 Dual-write: Sync Finance & Operations and Dataverse". English summary and German transcript reviewed.
- Video flags: the video is a plain-language explainer and stays accurate in substance (near real time, table maps, ownership, pause and catch-up, initial sync, monitoring, no Business Central). It doesn't mention the September 2025 app ID change [17], the async preview [16] or the deprecation of Power Platform integration for cloud-hosted environments [4]; all three are added. "Orders" sync in the video refers to the prospect-to-cash maps [1].
- Doc inconsistency: [3] still notes that app ID 00000015-... isn't required in customer-managed cloud-hosted environments, while [2] says dual-write isn't supported on CHE and [4] calls Power Platform integration for CHE deprecated. The article follows [2] and [4].
- Boundaries: Dataverse plug-in development (unit 4), Graph change notifications (unit 7), Azure DevOps pipelines (unit 12) only linked. Business events left out of the decision table (no source opened).
- Licensing: no Microsoft source with a dual-write price was found in the dual-write docs; the article says so and points to the Dynamics 365 licensing guide (not opened).
- Not from a source: the decision table (derived from [1], [16], [18], [19]), the worked example, the common mistakes list.
- Volatile: async preview status [16], region list [2], minimum solution versions [17].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summary and German transcript and the sources above, all read from their GitHub source files.
- Competitive analysis from one web search (December 4, 2026).
- Internal links checked in repo data: course page (2x); units 5 and 7 (prev/next), units 4 and 12 from the slug list; entities dual-write, dual-write-table-map, dataverse-virtual-tables, dataverse-alternate-keys, mirko-peters (data/entities.json); blog post dynamics-365-dual-write-table-maps-data-ownership and episode dynamics-365-dual-write-simply-explained (data/sidebar_related.json).
- No exam codes, no em dashes, no YouTube links.
- Actual word count (wc -w, H1 to end of conclusion): 4572.
- Open: licensing guide not opened; CHE wording conflict between [2], [3] and [4].

### Round A: fact check 2026-12-04

- Rechecked the GitHub sources of [2], [4], [9], [10], [11], [14], [16] and [17] today.
- Verified: requirements (10.0.9/PU33, 9.1.0000.11732, 250 legal entities, no trial, "not supported on cloud-hosted environments (CHE)" in [2]; [4] calls Power Platform integration for CHE deprecated and points to sandbox or UDE, so the text follows "not supported"; the only CHE mention in [15] is a bug fix note), live sync limits (1,000 records, 2 minutes, 116.85 MB), initial sync limits (500,000 rows, 24 hours, 70,000, 40 legal entities, 5 minutes, top five errors), pause limits (one day, 1 GB), async preview prerequisites, app ID change on September 10, 2025 and solution versions.
- Changed: the Dataverse storage remark in the licensing bullet is now marked as our assessment; no Microsoft page found that states dual-write licensing, so the bullet stays hedged.
- Word count unchanged in substance (wc -w, H1 to end of conclusion): 4580.
- Open: no Microsoft source for dual-write licensing.

### Round B: critic/SEO/expert 2026-12-04

- Short answer covers the main intent (what dual-write is, how it syncs, the key limit). No factual corrections needed from an expert view; the X++ `do` method, plug-in timer and virtual table points are correct and practical.
- Meta title: dropped "(2026)" so it doesn't date in January (44 characters). Actual word count filled in.
- SEO checked: description 153, keyword in H1/intro/H2s, 6 FAQs, course page 2x, prev/next correct.
- Word count (wc -w, H1 to end of conclusion): 4580.
- Open: dual-write licensing still has no Microsoft source (hedged in text).
