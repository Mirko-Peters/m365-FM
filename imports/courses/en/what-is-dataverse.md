# SEO metadata

| Field | Value |
|---|---|
| Meta title | What Is Microsoft Dataverse? A Beginner's Guide (47 characters) |
| Meta description | Microsoft Dataverse explained for beginners: tables, columns, relationships, rules and security, plus a first data model that stays fast as it grows. (149 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/what-is-dataverse/` |
| Main keyword | what is Microsoft Dataverse |
| Search intent | Informational: "What is Dataverse in the Power Platform, how do tables, columns and relationships work, and how do I build a first data model that does not slow down later?" Audience: new makers, business analysts, Microsoft 365 admins who meet Dataverse for the first time |
| Secondary keywords | Dataverse tables and columns, Dataverse for beginners, Dataverse data model, Dataverse relationships, Dataverse column types, Dataverse business rules, Dataverse vs Excel, Dataverse performance, Dataverse capacity, Dataverse license |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4155 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "what is Dataverse" and "what is Dataverse tables columns relationships beginner". The plain query is ambiguous: most of the first page is about the open-source research data repository called Dataverse (guides.dataverse.org, Harvard Dataverse, university library pages, Wikipedia). Microsoft results are Microsoft Learn's "What is Microsoft Dataverse?" and "Why choose Microsoft Dataverse?" plus Microsoft Learn training modules. A few partner blogs (for example cloudthat.com) round it out. Pages were judged from titles and snippets for the non-Microsoft results, because our research environment's page budget was used up.

| Page | Type | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "What is Microsoft Dataverse?" | official overview | accurate definition, terminology table | no first-model walkthrough, no design advice, no costs |
| learn.microsoft.com "Why choose Microsoft Dataverse?" | official positioning | integration story | marketing angle, no decisions |
| Microsoft Learn training modules on tables, columns, relationships | official training | step by step | spread across many units, no performance view |
| guides.dataverse.org, Harvard, Wikipedia | other product | none for this intent | a different Dataverse; confuses beginners |

**Gaps this article fills:** One page that defines Microsoft Dataverse clearly (and separates it from the research repository of the same name), explains tables, columns, relationships, rules and security in beginner terms, walks through a first data model in a solution, and adds the design rules that keep a model fast as it grows, with licensing and capacity as of December 2026. The choice between Dataverse, Microsoft Lists and Dataverse for Teams is left to unit 7, and security roles to unit 9.

---

# What Is Microsoft Dataverse? Tables, Columns and a First Data Model That Scales

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Microsoft Dataverse is the cloud database of the Power Platform and Dynamics 365. Microsoft describes it this way: Dataverse "lets you securely store and manage data that's used by business applications" [1]. Data lives in tables made of rows and typed columns, connected by relationships, with business rules and role-based security attached to the data itself [1]. Power Apps, Power Automate, Power BI, Power Pages and Copilot Studio can all use the same rows, so you keep one record instead of many copies [1][2].

> **Key takeaways**
> - Dataverse stores data plus the rules about it: data types, relationships, validation and security [1].
> - The current terms are table, row, column and choice. Older material says entity, record, field and option set [1].
> - Some decisions can't be undone: a table's ownership type, its schema name and a column's data type [3][5][6].
> - Build in a solution with your own publisher from day one [10].
> - Fast apps come from a lean model: fewer columns per table, lookups where they help, and alternate keys on business identifiers [7][12].
> - Running apps on Dataverse needs a standalone Power Apps, Power Automate or Copilot Studio plan, as of December 2026 [16].

> **About this unit:** This is unit 6 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit explains what Dataverse is and how to build a first data model that scales. The previous unit covers [Power Pages and old portals](https://www.m365.fm/learn/course/power-platform-foundations/power-pages-vs-power-apps-portals/). The next unit helps you choose between [Dataverse, Microsoft Lists and Dataverse for Teams](https://www.m365.fm/learn/course/power-platform-foundations/dataverse-for-teams-alternatives/).

## First, which Dataverse?

If you search for "Dataverse", most results are about a different product: an open-source repository that universities use to publish research data. It has nothing to do with Microsoft. This unit is about **Microsoft Dataverse**, the data platform in the Power Platform. Older Microsoft material calls it Common Data Service. When you search, add "Microsoft" or "Power Apps" to the query.

## What Microsoft Dataverse does: the problem it solves

The first video in this unit, "What Is Microsoft Dataverse? Beginner's Guide", starts with a familiar picture. Sales keeps customers in one spreadsheet, service in another system, finance in a third. Every team has its own copy of the same customer, and no copy is fully right.

Dataverse replaces copies with one shared record. The video follows a single customer row through Dynamics 365, Power Apps, Power Automate and Power BI. Microsoft's documentation makes the same point: Dynamics 365 apps such as Sales and Customer Service store their data in Dataverse, so you can build apps on that data "without the need for integration" [1]. Business rules defined on a table apply "regardless of how your users access the data or which app they use" [1].

What you get, according to Microsoft [1]:

- **Easy to manage.** Data and its definition (metadata) live in the cloud. You don't manage servers.
- **Easy to secure.** People see data only if you grant access, with role-based security.
- **Rich metadata.** Data types and relationships are used directly by Power Apps.
- **Logic and validation.** Calculated columns, business rules, workflows and business process flows.
- **Productivity tools.** Tables are available in the Excel add-ins.

Microsoft also stresses that Dataverse handles more than rows: relational data, files, images, search and connections to a data lake [2]. Mobile apps can work offline with Dataverse data [2].

## The vocabulary in five minutes

Microsoft renamed the core terms in November 2020. You will still meet the old names in older videos, blog posts and the developer APIs, which kept their names [1].

| Current term | Old term | What it means | Example |
|---|---|---|---|
| Table | entity | a set of rows of one kind | Customer, Order |
| Row | record | one entry in a table | the customer "Contoso Ltd" |
| Column | field, attribute | one typed value in every row | Phone, Order date |
| Choice | option set, picklist | a fixed list of values | Priority: Low, Normal, High |
| Yes/No | two options | true or false | Is VIP |

A **lookup** is a column that points to a row in another table. It is how you connect tables. A **relationship** is the rule behind a lookup, including what happens when the parent row is deleted [7].

### Types of tables

When you open **Tables** in the Power Apps maker portal, you see tables of different kinds [3]:

| Type | What it is for | Example |
|---|---|---|
| Standard | most business data; includes the tables that come with every environment | Account, Contact, Task, User |
| Activity | things with a time element that appear on a timeline | Appointment, Email, Phone Call |
| Virtual | data that stays in an external system but appears as a table | rows from an Azure SQL database [3] |
| Elastic | very large data sets "in excess of tens of millions of rows", powered by Azure Cosmos DB [3] | sensor readings, logs |

You can use the standard tables that come with Dataverse, create **custom tables** for what is unique to your organization, or both [1]. Reusing Account and Contact is usually wise: Dynamics 365 apps, Power Pages and many templates expect them.

### Table ownership: decide once

Every table has an ownership type [3]:

- **User or team.** Rows belong to a person or team. Security can be set per user level, for example "see only my own rows".
- **Organization.** Rows belong to the organization. Access is all or nothing for the whole table.
- **Filtered.** Access is granted based on the value of a column.

Microsoft is explicit: "After you create a custom table, you can't change the ownership" [3]. If you choose wrong, you delete the table and create it again. For most business data, choose **User or team**. It keeps every option open for security later.

## Columns: choose the type before you save

Columns hold the actual values. Dataverse has many column types. These are the ones a beginner needs first [4][5]:

| Data type | Use it for | Watch out |
|---|---|---|
| Text | names, short codes | up to 4,000 characters; default 100 [4] |
| Multiline Text | notes, descriptions | up to 1,048,576 characters [4] |
| Whole Number | counts, quantities | no decimals |
| Decimal Number | exact values for reports | stored exactly [4] |
| Floating Point Number | measurements, ranges | stored as an approximation [4] |
| Currency | money | carries currency and exchange rate |
| Date Only / Date and Time | due dates, timestamps | pick Date Only when time does not matter |
| Choice | one value from a fixed list | changing values later is easy, changing the type is not |
| Choices | several values from a list | not usable in business rules, workflows, calculated or rollup columns, charts and reports [4] |
| Yes/No | flags | only two states |
| Lookup | a link to a row in another table | creates a relationship [7] |
| File / Image | documents, pictures | counts against file capacity [15] |
| Autonumber | readable IDs such as REQ-1001 | generated by the server [5] |

Three rules save you from rework:

1. **The data type is final.** "Once a column is saved, you can't change the data type except for converting text columns to autonumber columns" [5].
2. **Decimal or float?** Use Decimal when reports need exact values or you compare for equality. Use Floating Point for measurements you compare with greater-than or less-than. Microsoft notes that in most cases the difference "isn't noticeable" [4].
3. **Required with care.** Microsoft warns that people "might enter incorrect data simply to save the row" if a required column asks for data they don't have [5]. Make a column required only when the process truly cannot continue without it.

### The primary column and the schema name

Every standard table has a **primary column**, usually a name. Lookups show it when you pick a row, so make it meaningful ("Request title", not "Name"). Its display name and description can't be changed after you save the table [6].

Every table and column also has a **schema name**. Dataverse creates it from the display name and adds the customization prefix of the solution publisher, for example `contoso_request`. You can't change the schema name after the table is saved [6]. Display names can change; schema names stay forever.

## Relationships: how tables connect

Dataverse has two kinds of relationships [7]:

- **One-to-many (1:N).** One parent row, many child rows. One customer has many orders. You create it by adding a lookup column to the child table [7].
- **Many-to-many (N:N).** Many rows on both sides. A student takes many courses, and a course has many students. Dataverse stores the links in a hidden intersect table [7].

The designer also shows "many-to-one (N:1)". That is the same 1:N relationship seen from the child table [7].

### Relationship behavior

A 1:N relationship is more than a link. It also says what happens when something happens to the parent row [7]:

| Action on the parent row | Options | Example |
|---|---|---|
| Delete | Cascade All, Remove Link, Restrict | delete an order: delete its lines (Cascade All), or block the delete while lines exist (Restrict) |
| Assign | Cascade All, Active, User-owned, None | reassign an account: move its open tasks to the new owner |
| Share / Unshare | Cascade All, Active, User-owned, None | sharing a project also shares its tasks |

A relationship with cascading delete, assign, share and reparent is called **parental**. Usually only one relationship between two tables can be parental [7]. Pick behaviors on purpose. "Cascade All" on delete is convenient for order lines and a disaster for customers.

### Relationships or something simpler?

The second video, "Dataverse Data Model Design for Fast Power Platform Apps", warns against relationships that are not needed. Its example: a many-to-many relationship that existed only to tag records with a few categories. The team replaced it with a lookup and a choice column, and the video reports an 80 percent cut in form load time. That number is from the video's case and depends on the app, but the rule holds:

- Use a **choice** for short, stable lists that don't need their own data (status, priority, region).
- Use a **lookup to a table** when the list has its own columns, changes often, or needs security (products, departments with managers).
- Use **many-to-many** only when both sides are real business objects that link both ways (students and courses).

## Rules that live with the data

A spreadsheet accepts anything. Dataverse can refuse bad data on the server, before any app shows it.

**Business rules** apply logic and validation without code [8]. With conditions and actions, a business rule can set or clear column values, set defaults, and validate data with error messages [8]. Rules defined on a table apply to canvas and model-driven apps that use the table. Some actions, such as showing or hiding columns, work only on model-driven forms [8].

Other building blocks for logic in Dataverse [1]:

- **Business process flows** guide users through stages. They work only in model-driven apps.
- **Classic workflows** automate steps without user interaction. For new automation Microsoft says to create Power Automate flows instead [21].
- **Code (plug-ins)** handles advanced scenarios for developers.

In practice, use **Power Automate** cloud flows that trigger when a row is added or changed. Unit 2 of this course shows [your first flow](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-for-beginners/).

## Security in one paragraph

Dataverse combines business units, role-based security, row-based security and column-based security [1]. Users sign in with Microsoft Entra ID. Security roles group privileges such as create, read and write, and they are cumulative: a user gets the broadest access of all their roles and teams [9]. Every environment has one root business unit, and child business units can split users and data [9]. That is enough for this unit. Unit 9 explains [who sees which data](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharing-permissions/) in detail.

## Build your first data model, step by step

The example: a small team wants to replace a "training requests" spreadsheet. Employees request courses, managers approve, HR books them.

### Step 1: Create a solution and a publisher

1. Sign in to [Power Apps](https://make.powerapps.com) and choose the right environment (not the default one for real work).
2. Select **Solutions** > **New solution**.
3. Under **Publisher**, create a new publisher for your organization with a short prefix such as `trn` [10].
4. Select **Set as your preferred solution**, so new tables land in this solution even if you create them elsewhere [10].

Microsoft recommends a publisher "for your organization to use consistently across your environments" [10]. The prefix becomes part of every schema name, so choose it now.

### Step 2: Sketch before you click

Write the tables on paper first:

| Table | Primary column | Key columns | Ownership |
|---|---|---|---|
| Course | Course title | Provider, Price (Currency), Duration in days (Whole Number), Active (Yes/No) | Organization |
| Training request | Request title | Employee (lookup to User), Course (lookup), Requested date (Date Only), Status (Choice), Cost center (Text), Request number (Autonumber) | User or team |

Note what is **not** there: no "Course price" column on the request (it comes through the lookup), no "Manager email" (it comes from the user record), no 40 optional columns "just in case".

### Step 3: Create the tables

In the solution, select **New** > **Table**. The maker portal also lets you start with Copilot, which proposes tables and relationships from a description, or create a table from an Excel file, a CSV file or a SharePoint list [6]. Copilot is a good start for a draft. Check every proposed data type before you save, because types are final. Microsoft's own tutorial walks through the same steps for a pet grooming business [11].

For each table, set the display name, the primary column and, under advanced options, the ownership [6]. For the course list, Organization ownership fits; for requests, choose User or team.

### Step 4: Add columns and relationships

Add columns with the types from your sketch. Then add the lookup column **Course** on Training request. That one step creates the 1:N relationship between Course and Training request [7]. Open the relationship and set delete behavior to **Restrict**, so nobody deletes a course that still has requests.

### Step 5: Add a business rule

On Training request, add a rule: if Status equals "Approved" and Cost center is empty, show an error "Cost center is required for approved requests" [8]. The rule now protects data from every app that writes to the table.

### Step 6: Add data and an app

Import the existing spreadsheet with the Excel or CSV import, or with Power Query for repeated loads [1]. Then build a model-driven app on the two tables, or a canvas app if the layout matters. Unit 3 explains [which app type to pick](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-types-explained/). A flow can notify HR when a request is approved.

## Design for scale from day one

The second video's main message: Dataverse apps rarely slow down because of data volume. They slow down because of the model. Its cases are dramatic (a customer table with 250 columns and 12-second form loads; a report that dropped from 6 seconds to under 200 milliseconds after one index), and they illustrate patterns rather than promises. Microsoft's own guidance says to choose appropriate data types, define relationships deliberately and look at alternate keys to improve query performance [18].

### Five design rules for beginners

1. **Keep tables lean.** A table with hundreds of columns makes forms, views and integrations heavier. Split rarely used details into a related table. Microsoft calls this vertical partitioning: splitting a table by columns when queries don't use all of them [18].
2. **Normalize, but not to the end.** Separate tables for things with their own life (customers, products). Choices for short lists. Do not create a table for every list of three values.
3. **Be careful with cascades.** Cascading assign or share on a parent with thousands of children means every change touches every child [7].
4. **Define alternate keys on business identifiers.** An alternate key makes a column (or a set of columns) unique, such as an employee number or an external ID. Creating one "initiates a system job to create indexes on the database tables" [12]. That helps imports and integrations find rows fast and blocks duplicates.
5. **Turn off what you don't use.** Clear **Searchable** on columns nobody filters by, which also simplifies Advanced Find for users [5].

### A note on indexes

The second video talks about adding indexes as if every maker could create one. In Dataverse you don't manage the database directly, and there is no "create index" button for a column in the maker portal. The maker-side tools are alternate keys, which create database indexes [12], and lean views and filters. Dataverse search keeps its own index, which counts against database capacity [15]. If one specific query stays slow on a large table, involve your admin and Microsoft support (our recommendation).

### Check before go-live

- **Solution checker** analyzes a solution against best-practice rules and reports performance, stability and reliability issues [13].
- **Live monitor** shows the stream of events in an app session, such as too many network calls, large responses and slow requests [14].
- **Power Apps monitoring in the admin center.** The second video names "Performance Insights" in the Power Platform admin center. Microsoft Learn documents no feature under that name for model-driven apps as of December 2026. The current equivalent is **Monitor** > **Power Apps** in the Power Platform admin center, which shows operational health metrics such as app open success rate and session count, plus recommendations [20].

## Worked example: when the spreadsheet becomes a system

Back to the training requests. After six months the HR team wants more:

| New need | Bad design | Good design |
|---|---|---|
| Track external providers with contacts and contracts | add 15 provider columns to Course | a Provider table with a 1:N lookup to Course |
| Tag courses with skills | a N:N relationship to a "Skill" table with 6 rows | a Choices column, unless skills get their own data |
| Sync employees from HR software | match on full name | alternate key on employee number [12] |
| Keep certificates | file column on every request | file column only on completed requests, or a link to SharePoint when Dataverse security is not needed |
| Managers see only their team's requests | a filter in the app | security roles and business units [9] (unit 9) |

The point: the first model was small, so changes were cheap. Every column you don't add on day one is a column you never need to migrate.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Building in the default solution | components end up scattered, hard to move | own solution and publisher [10] |
| Organization ownership "for now" | can't be changed later [3] | User or team for business data |
| Text column for dates or amounts | no sorting, no math, type can't change [5] | Date Only, Currency, Whole Number |
| One giant table | slow forms, confusing views | split by purpose [18] |
| Choices (multi-select) everywhere | not usable in business rules, charts, rollups [4] | Choice or a related table |
| Required columns on day one | users enter junk to save [5] | require only what the process needs |
| Matching rows by name in imports | duplicates | alternate keys [12] |
| Security by hiding things in the app | data still readable through other apps | security roles [9] |

## Licensing and capacity as of December 2026

**Licenses.** Microsoft 365 licenses include some Dataverse capabilities for Microsoft services, but "a standalone Power Apps, Power Automate, or Copilot Studio plan is still needed to run apps/flows/bots with Dataverse" [16]. Power Apps Premium costs $20 per user per month (US list, annual commitment) and rises to $22 for terms that start on or after January 1, 2027 [17]. Existing subscriptions keep their price until the end of their term [17]. Dataverse for Teams environments are deprecated in three phases [19]; unit 7 covers what to do.

**Capacity.** Dataverse is billed by storage in three types: database, file and log [15]. Each license adds pooled capacity to the tenant [16]:

| License | Database | File |
|---|---|---|
| Power Apps per user (Premium) | + 250 MB | + 2 GB |
| Power Apps per app | + 50 MB | + 400 MB |
| Power Automate per user | + 250 MB | + 2 GB |

The default environment includes 3 GB database, 3 GB file and 1 GB log capacity. Trial, developer and Teams environments don't count against capacity [15]. Dataverse search indexes count at the database rate [15]. Microsoft notes there is no technical limit on environment size; the limits are entitlements from your licenses [15].

Practical capacity habits:

- Keep large files in SharePoint and store a link when you don't need Dataverse security on them.
- Watch audit logs and attachments, the usual space consumers.
- Check **Licensing** > **Dataverse** in the Power Platform admin center; storage policy recommendations (preview) suggest rows to clean up [15].

## FAQ

### What is Microsoft Dataverse in simple terms?

A managed cloud database for business apps. It stores data in tables with typed columns, connects them with relationships and protects them with business rules and security, so apps and flows can share one version of the data [1].

### Is Dataverse a SQL database?

You don't use it like one. Microsoft runs the database for you, and you work with tables, columns and relationships in the maker portal or through APIs [1]. Virtual tables can show data from an external SQL database inside Dataverse [3].

### What is the difference between Dataverse and SharePoint lists?

A SharePoint list stores rows for a team. Dataverse adds typed relationships, server-side rules, role-based and row-level security and a premium license. Unit 7 compares [Dataverse, Microsoft Lists and Dataverse for Teams](https://www.m365.fm/learn/course/power-platform-foundations/dataverse-for-teams-alternatives/) in detail.

### Is Dataverse included in Microsoft 365?

Not for your own apps. You need a standalone Power Apps, Power Automate or Copilot Studio plan to run apps, flows or agents with Dataverse, as of December 2026 [16].

### Can I change a column type in Dataverse?

No. After you save a column, its data type is fixed, except that text columns can be converted to autonumber [5]. Create a new column, copy the data and remove the old one.

### What is an entity in Dataverse?

The old name for a table. Microsoft changed entity to table, record to row and field to column in November 2020. The APIs kept the old names [1].

### Why is my Dataverse app slow?

Usually the model or the app, not the data volume: too many columns on forms, unnecessary relationships and cascades, or queries that fetch too much. Run solution checker and Live monitor to find the cause [13][14].

## Conclusion and next steps

Microsoft Dataverse is where Power Platform data lives when it has to be shared, secured and trusted. Tables, typed columns and relationships give the data a shape. Business rules and security keep it correct. Because Dynamics 365, Power Apps, Power Automate, Power BI, Power Pages and Copilot Studio read the same rows, you stop maintaining copies.

Your next steps:

1. Create a solution with your own publisher and prefix in a non-default environment [10].
2. Sketch two or three tables on paper, with ownership and column types decided.
3. Build them, add one lookup with a deliberate delete behavior and one business rule [7][8].
4. Run solution checker before you share the first app [13].

Next, unit 7 helps you decide whether Dataverse is the right home for your data or whether [Microsoft Lists or Dataverse for Teams](https://www.m365.fm/learn/course/power-platform-foundations/dataverse-for-teams-alternatives/) fit better. For a short version to share with colleagues, see our post [What Is Microsoft Dataverse? A Beginner's Guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/) and the entities [Dataverse](https://www.m365.fm/entity/dataverse/), [table relationships](https://www.m365.fm/entity/dataverse-table-relationships/), [alternate keys](https://www.m365.fm/entity/dataverse-alternate-keys/) and [solution publisher](https://www.m365.fm/entity/solution-publisher/). All units are on the [course page](https://www.m365.fm/learn/course/power-platform-foundations/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. Dates are the page's ms.date or "last updated" date. Most Microsoft Learn pages were read from Microsoft's published source files of the pages, because the shared web-fetch budget was used up.

1. What is Microsoft Dataverse? (ms.date March 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro (S, read from Microsoft's published source file of the page)
2. Why choose Microsoft Dataverse? (ms.date May 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/why-dataverse-overview (S, read from Microsoft's published source file of the page)
3. Types of tables (ms.date August 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-entities (S, read from Microsoft's published source file of the page)
4. Types of columns (ms.date September 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields (S, read from Microsoft's published source file of the page)
5. Create and edit columns in Dataverse using Power Apps (ms.date January 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal (S, read from Microsoft's published source file of the page)
6. Create and edit tables using Power Apps (ms.date August 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal (S, read from Microsoft's published source file of the page)
7. Microsoft Dataverse table relationships (ms.date September 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships (S, read from Microsoft's published source file of the page)
8. Create a business rule for a table (ms.date July 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule (S, read from Microsoft's published source file of the page)
9. Ownership-based security in Microsoft Dataverse (ms.date November 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds (S, read from Microsoft's published source file of the page)
10. Create a solution (ms.date January 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution (S, read from Microsoft's published source file of the page)
11. Create a custom table that has components in Power Apps (ms.date September 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-custom-entity (S, read from Microsoft's published source file of the page)
12. Define alternate keys to reference rows (ms.date December 1, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records (S, read from Microsoft's published source file of the page)
13. Improve solution performance, stability and reliability (solution checker; ms.date August 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker (S, read from Microsoft's published source file of the page)
14. Live monitor overview (ms.date November 14, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/monitor-overview (S, read from Microsoft's published source file of the page)
15. Dataverse capacity-based storage details (ms.date December 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage (S, read from Microsoft's published source file of the page)
16. Power Platform licensing FAQs, sections Dataverse and Microsoft 365 (ms.date October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq (S, read from Microsoft's published source file of the page)
17. Power Apps Premium price update (published September 9, 2026; effective January 1, 2027). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
18. Recommendations for optimizing data performance (Power Platform Well-Architected; ms.date August 15, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/well-architected/performance-efficiency/optimize-data-performance (S, read from Microsoft's published source file of the page)
19. Important changes (deprecations) coming in Power Platform, section Deprecation of Microsoft Dataverse for Teams environments (ms.date November 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/important-changes-coming (S, read from Microsoft's published source file of the page)
20. Metrics and recommendations for Power Apps (ms.date June 22, 2026). Microsoft Learn (Power Platform admin). https://learn.microsoft.com/en-us/power-platform/admin/monitoring/monitor-power-apps (S, read from Microsoft's published source file of the page)
21. Replace classic Microsoft Dataverse workflows with flows (ms.date August 12, 2022). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/replace-workflows-with-flows (S, read from Microsoft's published source file of the page)

Competitor pages for the competitive analysis: titles and snippets from web search; non-Microsoft pages were not opened because the shared web-fetch budget was used up.

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 6 "Dataverse for beginners". Videos: KpCnN3WbD6o "What Is Microsoft Dataverse? Beginner's Guide" (English summary and German transcript used: scattered copies, one shared record, tables and relationships, naming changes, Entra ID and security roles, business rules, Dynamics 365, Power Automate, Power BI, Power Apps, when Dataverse fits), HYaAvq6sSk8 "Dataverse Data Model Design for Fast Power Platform Apps" (English summary and German transcript used: overloaded schemas, normalization trade-offs, M-to-N relationships, cascading lookups, choice fields, indexing, Solution Checker and Performance Insights).
- Video caveats: the performance numbers in HYaAvq6sSk8 (250-column table with 12-second loads, 80% load-time cut, 6 s to under 200 ms after one index) are case examples and are labeled as such. The video implies makers add custom indexes; the article clarifies that the maker-side tool is alternate keys [12]. "Performance Insights in the Power Platform admin center" is not a documented feature name on Microsoft Learn; the article points to Monitor > Power Apps in the admin center [20], solution checker and Live monitor.
- Boundaries: Dataverse vs Lists vs Dataverse for Teams in unit 7; security roles, teams and business units in unit 9; deeper data modeling (formula columns, virtual tables, delegation) in the Power Platform Advanced course (`dataverse-data-modeling`, not linked: other course).
- Our recommendations, not from a source: ownership default, the five design rules (rules 2 and 3 as judgment), the worked example and the "bad vs good design" table, the advice to involve admin and support for slow queries.
- Volatile: Power Apps Premium price [17], capacity model and storage policy recommendations (preview) [15], Copilot table creation [6].

## Review log

### Round 1: draft 2026-12-04

- No source article for this course; researched from Microsoft Learn (Power Apps maker docs, Power Platform admin docs, Well-Architected) and Microsoft Licensing News.
- The shared WebFetch budget ran out early. Learn pages were read from Microsoft's published Markdown source files; [17] was opened with WebFetch.
- Internal links checked: course page (3x), units 2, 3, 5, 7, 9 (artikel-slugs.txt); entities dataverse, dataverse-table-relationships, dataverse-alternate-keys, solution-publisher, mirko-peters (data/entities.json); blog post what-is-microsoft-dataverse-beginners-guide (data/sidebar_related.json).
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- WebFetch budget was used up; Microsoft Learn pages were re-read from Microsoft's published Markdown sources on raw.githubusercontent.com (MicrosoftDocs/powerapps-docs, MicrosoftDocs/power-platform).
- Re-verified: Dataverse definition and November 2020 terminology [1], licensing FAQ quote and capacity per license [16], default environment capacity, Teams and trial capacity exclusion, no technical size limit [15].
- Open issue "Performance Insights": no Learn page under that name. Replaced the note with the documented admin center page Monitor > Power Apps (metrics and recommendations) and added source [20].

### Round B: critic/SEO/expert 2026-12-04

- Short answer (four sentences) answers "what is Microsoft Dataverse" before the first H2. Keyword added to an H2 ("What Microsoft Dataverse does: the problem it solves").
- Expert fix: classic workflows were presented as a normal building block; now flagged as classic, with Microsoft's advice to create Power Automate flows for new automation (new source [21]).
- Fixed a broken bullet list in "Check before go-live" (stray blank line).
- Checked: meta title 47, description 149 characters; course page linked 2x; previous unit 5 and next unit 7 correct; 7 FAQ items.
- Open issue (unchanged): competitive analysis based on titles and snippets for non-Microsoft pages.
- Word count (`wc -w`, H1 to end of conclusion): 4155.
- No exam codes, no em dashes, no YouTube links.
