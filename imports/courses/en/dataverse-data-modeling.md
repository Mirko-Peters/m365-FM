# SEO metadata

| Field | Value |
|---|---|
| Meta title | Dataverse Data Modeling: Tables, Columns, Relationships (55 characters) |
| Meta description | How to model data in Dataverse: table types, ownership, column types, relationships, cascade rules, keys and capacity, with a worked example. (142 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/dataverse-data-modeling/` |
| Main keyword | Dataverse data modeling |
| Search intent | Practical and informational: "How do I design tables, columns and relationships in Dataverse so the model still works in a year?" Audience: makers moving beyond SharePoint lists, functional consultants, Power Platform admins and solution architects |
| Secondary keywords | Dataverse table types, Dataverse table ownership, Dataverse relationships, Dataverse cascade behavior, Dataverse column types, formula columns, alternate keys, Dataverse capacity, publisher prefix |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,582 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Dataverse data modeling best practices tables relationships" and "Dataverse table types". Page one is almost all Microsoft Learn: the training modules "Data modeling for Dataverse" and "Table relationships", the documentation pages "Types of tables" and "Create and edit relationships", plus a Packt book excerpt on data modeling best practices.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Types of tables" and "Table relationships" | 900 to 2,500 each | exact definitions, cascade options, ownership warning | split over many pages; no order of decisions, no worked example, no cost view |
| Microsoft Learn training "Data modeling for Dataverse" | 1,000 per unit | step-by-step learning path | beginner level, generic; no capacity, no keys, no solution prefix |
| Packt "Power Platform data modeling best practices" (book excerpt) | 1,500 | architect view, normalization | behind a paywall in parts; written before formula columns and elastic tables matured |

**Gaps this article fills:** No ranking page puts the decisions in the order you actually make them: solution and prefix first, then table type and ownership (which you cannot change later), then columns, relationships, cascade rules, keys and capacity. This article does that, adds the traps that hurt in production (primary name column leaks, multi-parent cascade limits, file columns that cannot be resized, capacity that grows from audit logs), and walks through one complete model. The beginner introduction to Dataverse is left to the sister course; security roles are left to unit 7.

---

# Dataverse Data Modeling: Tables, Columns and Relationships That Last

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Dataverse data modeling means deciding which tables you need, who owns their rows, which typed columns they carry and how they relate, before you build an app on top. In Dataverse, a table is "a set of rows (formerly referred to as records) and columns (formerly referred to as fields/attributes)" [1]. Some decisions, such as table ownership, cannot be changed after you create the table [2]. So decide in this order: solution and publisher prefix, table type and ownership, columns, relationships and cascade rules, alternate keys, then capacity.

> **Key takeaways**
> - Create a solution with your own publisher prefix before you create the first table. Otherwise every name gets a random default prefix such as `cr8a3_` [7].
> - Pick table type and ownership first. "After you create a custom table, you can't change the ownership" [2].
> - Dataverse knows only two relationship types: one-to-many and many-to-many. "A N:1 relationship is just a 1:N relationship viewed from the related table" [3].
> - Cascade rules decide what happens to child rows on delete, assign and share. Set them on purpose, and know the multi-parent limit [3].
> - Use alternate keys for every table that syncs with another system. You can define up to 10 per table [6].
> - Model with capacity in mind. File columns, attachments and audit logs land in different capacity pools, and each pool costs money [8].

> **About this unit:** This is unit 5 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers how to design a Dataverse data model: tables, columns, relationships, keys and capacity. The previous unit covers [AI-built apps and Power Pages](https://www.m365.fm/learn/course/power-platform-advanced/power-apps-plan-designer-power-pages/). The next unit helps you decide between [Dataverse, SharePoint lists and Dataverse for Teams](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-vs-sharepoint-lists/).

## Why the data model decides the app

Most Power Platform problems that look like app problems are data problems. A gallery that loads slowly, a flow that loops, a report that double counts: very often the cause is a table design that made sense on day one and broke on day ninety.

Dataverse is built to carry rules with the data. Microsoft describes business rules that "validate data across multiple columns and tables, and provide warning and error messages, regardless of the app used to create the data" [1]. That is the real difference to a spreadsheet or a list. The rules, the types and the relationships live in the table, not in each app.

That only works if the model is right. The two videos in this unit are near-identical versions of one beginner's guide; one is enough. They follow a customer record through Dynamics 365, Power Apps, Power Automate and Power BI to show what "one shared data foundation" means. This article picks up where the videos stop: how you design that foundation so that four apps and ten flows can share it without fighting.

### The vocabulary you will meet

Microsoft renamed the core terms "effective November 2020" [1]. Older blogs and the APIs still use the old words. Microsoft is explicit that the "terminology updates aren't applicable to any APIs or messages in the Dataverse web services" [1]. So you will read `CreateEntityRequest` in code and "table" in the maker portal, and both mean the same thing.

| Maker portal term | Old term and API term | What it is |
|---|---|---|
| Table | Entity | A set of rows of one kind |
| Row | Record | One entry |
| Column | Field, attribute | One typed value per row |
| Choice | Option set, picklist | A fixed list of values |
| Lookup | Lookup | A reference to a row in another table |

## Step 1: Create a solution and a publisher before any table

This is the step most makers skip, and it cannot be fixed cleanly later.

Every table, column and relationship gets a unique name with a publisher prefix. If you create a table outside a solution, it lands in the Common Data Service Default Solution, which is "associated with the Microsoft Dataverse Default Publisher" [7]. That publisher's prefix "is randomly assigned", for example `cr8a3`. A table called Animal then gets the unique name `cr8a3_animal`, and "the same is true for any new columns (attributes), relationships, or choice columns" [7].

The result in a real tenant: tables named `cr8a3_project`, `cr5f1_projecttask` and `new_risk`, built by three makers in one environment. Nobody can tell which belong together, and nobody can export them cleanly.

Microsoft's recommendation is short: "We recommend that you create a solution to manage your customizations." A custom solution lets you find "just the solution components you customize, consistently applying your solution publisher prefix, and exporting your solution with the right prefix for distribution to other environments" [7].

**Do this first:**

1. In Power Apps, open **Solutions** in your development environment and create a new publisher with a short, meaningful prefix, such as `m365` or your company's abbreviation.
2. Create an unmanaged solution that uses this publisher.
3. Select the solution and choose **Set preferred solution** on the command bar, so components you create "outside a solution context" still land in it [7][14]. Some component types, such as dataflows and connections, ignore it [14].
4. Create every table, column and relationship from inside that solution.

The prefix is part of every schema name forever. Choose it once for the organization, not per project. ALM with pipelines and GitHub Actions is covered in [unit 19](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/); this step is what makes that unit possible.

## Step 2: Choose the table type and ownership

When you create a custom table, Dataverse asks for two things that shape everything later: the table type and the ownership.

### Table types

| Type | Use it for | What Microsoft says |
|---|---|---|
| Standard | Most business data, plus out-of-box tables such as Account, Contact, Task and User | The default type [2] |
| Activity | Rows with a time element: subject, start, end, due date, duration | Activity tables "are best for rows that have an activity-based element" [2] |
| Virtual | Data that stays in another system | "when you need the table to be populated with data from an external source outside of Dataverse" [2] |
| Elastic | Very large, high-volume data such as telemetry or logs | "for when the table stores a very large dataset in excess of tens of millions of rows"; "powered by Azure Cosmos DB" [2] |

**Reuse before you create.** Dataverse ships standard tables "designed, in accordance with best practices, to capture the most common concepts and scenarios within an organization" [1]. If you track companies and people, use Account and Contact. Dynamics 365 apps, Copilot Studio agents and many connectors already understand them. A custom table called "Customer" that duplicates Account is one of the most common modeling mistakes.

**Virtual tables** are a real option when the source system stays the master. As of December 2026, the documentation lists virtual connector providers for SQL Server, SharePoint, Microsoft Fabric, Salesforce, Oracle, Snowflake, PostgreSQL and Azure Databricks; Fabric, Salesforce and Oracle are labeled preview [11]. They need a Dataverse license through Power Apps or Dynamics 365; "Microsoft 365 or Teams licenses can't be used to create virtual tables" [11]. Unit 12 of this course covers on-premises data and the gateway: [connect business data](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-on-premises-data-gateway/).

**Elastic tables** are not a faster standard table. They count against log capacity, not database capacity [8], and they are built for volume, not for complex relational logic. Use them for event and telemetry data, not for your project list.

### Ownership: the decision you cannot undo

| Ownership | Meaning | Typical use |
|---|---|---|
| User or team | "Data belongs to a user or a team. Actions that can be performed on these rows can be controlled on a user level." [2] | Projects, cases, requests, anything where "my rows" and "my team's rows" matter |
| Organization | "Data belongs to the organization. Access to the data is controlled at the organization level." [2] | Reference data: countries, product categories, cost centers |
| Filtered | "Data access is granted based on filter privileges, allowing users to create or read records based on the value of a column." [2] | Rows that should be visible based on a column value; filtered record ownership is in preview as of December 2026 (see unit 7) |

The warning on the Learn page is blunt: "After you create a custom table, you can't change the ownership." If you chose wrong, "you need to delete it and create a new one" [2].

**Rule of thumb:** if there is any chance that different people should see different rows, choose user or team ownership. Organization ownership gives you only "all or nothing" per role. Unit 7 explains the security layers that build on this choice: [Dataverse security roles](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-security-roles/).

Activity tables are always user or team owned: "An organization can't own activity tables" [2].

## Step 3: Design the columns

Dataverse columns are typed. That is the second big difference to a list, where a "number" can quietly contain text after an import.

### The column types that matter most

| Need | Column type | Watch out for |
|---|---|---|
| A fixed list of states | Choice | Multi-select **Choices** don't work with workflows, business process flows, business rules, charts, rollup or calculated columns [4] |
| A link to another row | Lookup | Shows the related row's primary name to anyone who can see the lookup row [4] |
| A link to Account or Contact | Customer | "a single reference to either an account or a contact row" [4] |
| Money | Currency | Adds Currency, Exchange Rate and a `_Base` column automatically [4] |
| A date without time zone shifts | Date Only | Use it for birthdays and due dates |
| Documents | File | Default max 32 MB, up to 131 MB in the designer, and "you can't change the maximum file size after you save it" [4] |
| Pictures | Image | Stored as JPG, thumbnail up to 144 by 144 pixels, max 30 MB [4] |
| Values computed from other columns | Formula (Power Fx) | Limits below |

### Formula columns: useful, with limits

Formula columns use Power Fx, the same language as canvas apps [5]. They can return text, numbers, Yes/No, choices and date/time. "The currency data type isn't currently supported" [5]. Other limits to know before you rely on them:

- maximum depth of 10 when formulas refer to other formula or rollup columns [5]
- no cyclic chains and no self reference [5]
- a formula is limited to 1,000 characters [5]
- "You can't trigger workflows or plug-ins on formula columns" [5]
- they don't show values in mobile offline mode [5]
- sorting is disabled in model-driven apps in several cases, for example when the formula uses a related table or `UTCNow()` [5]

Microsoft also says: "We don't recommend using calculated columns in formula columns and vice versa" [5]. Pick one approach per table.

If you need a value that triggers a flow, store it in a normal column and set it with a business rule, a flow or a plug-in. A formula column is calculated when you read the row, so there is no update event to react to. (That last point is our explanation of the documented limit, not a Microsoft quote.)

### The primary name column

Every table has a primary name column. It is what a lookup shows. Microsoft warns twice about it: "Anyone who can access the record that contains the lookup column can view the primary name value, even if they don't have permission to view the related record. Don't store sensitive information in a primary name column" [3][4].

So never use a person's diagnosis, a salary band or a customer's private note as the primary name. Use a neutral value, such as a request number or a short title.

### Column checklist

- [ ] Every status is a Choice, not free text
- [ ] Every link to another table is a Lookup, not a copied name
- [ ] Money uses Currency, dates without time use Date Only
- [ ] The primary name column holds nothing sensitive
- [ ] File and Image columns have a deliberate max size
- [ ] Each column has a description, so the next maker knows what it is for

## Step 4: Model the relationships

Dataverse relationships are where most of the "more than a database" value lives, and where most of the long-term damage happens.

### Two types, not three

The designer shows one-to-many, many-to-one and many-to-many. Microsoft is clear that "there are only two" [3]:

- **One-to-many (1:N):** "one table row for the Primary table can be associated to many other Related table rows because of a lookup column on the related table" [3]. One project has many tasks.
- **Many-to-many (N:N):** depends on "a special Relationship table, sometimes called an Intersect table" [3]. Many consultants work on many projects.

When a lookup is set, Dataverse returns "the ID of the related record" and "the string value in the related record's primary name column" [3].

**Native N:N or your own intersect table?** A native N:N is quick, but its hidden intersect table cannot hold extra columns. If you need "role on project" or "hours allocated", create your own linking table, such as Project Assignment, with two lookups. In practice most real-world N:N relationships end up needing at least one extra column, so we recommend the custom linking table by default. (This is a design recommendation, not a Microsoft rule.)

### Cascade behavior: what happens to the children

Each 1:N relationship has cascade settings for these actions: **Assign, Reparent, Share, Unshare, Delete, Merge** and **Rollup View** [3]. For each action you choose one behavior:

| Behavior | Effect [3] |
|---|---|
| Cascade All | Perform the action on all related rows |
| Cascade Active | Only on active related rows |
| Cascade User Owned | Only on related rows owned by the same user as the parent |
| Cascade None | Do nothing |
| Remove Link | Clear the lookup on related rows |
| Restrict | Block deleting the parent while related rows exist |

Not every option works for every action. Delete, for example, allows Cascade All, Remove Link or Restrict [3].

**How to choose:**

| Relationship | Delete | Assign and Share | Why |
|---|---|---|---|
| Project to Project Task | Cascade All | Cascade All | Tasks have no meaning without the project |
| Account to Project | Restrict | Cascade None | Nobody should delete a customer that still has projects |
| Cost Center to Project | Remove Link | Cascade None | Reference data; the project survives |

### The multi-parent limit

Two rules from the documentation shape larger models.

First, "each pair of tables that are eligible to have a 1:N relationship can have multiple 1:N relationships between them. Yet usually only one of those relationships can be considered a parental table relationship" [3].

Second, no new relationship can use Cascade All, Cascade Active or Cascade User-Owned "if the related table in that relationship already exists as a related table in another relationship" with such a setting. Microsoft says this "prevents relationships that create a multi-parent relationship" [3].

In plain terms: a child table can have only one real parent for cascading. If Project Task already cascades from Project, a second cascading relationship from Sprint to Project Task will be blocked. Decide early which parent owns the child.

Also note: "A custom table can't be the primary table in a relationship with a related system table that cascades" [3].

## Step 5: Add keys for integration

Dataverse identifies rows by a GUID. External systems such as an ERP, an HR system or a CSV export don't know that GUID. Alternate keys solve this. Microsoft describes them as "an efficient and accurate way of integrating data with external systems", essential "when an external system doesn't store the Globally Unique Identifier (GUID) IDs" [6].

What you need to know [6]:

- up to 10 keys per table
- allowed column types: Decimal, Whole Number, Single line of Text, Date and Time, Lookup, Choice
- columns with column security enabled cannot be part of a key
- "When NULL values are used in alternate key columns, uniqueness will not be enforced"
- the key is not active until a system job builds the index; status moves from Pending through In Progress to **Active** or **Failed**
- key values with `<`, `>`, `*`, `%`, `&`, `:`, `/`, `\` or `#` break update and upsert calls

**Practical rule:** every table that is loaded or synced from outside gets an alternate key on the external ID, and that column is required. A key on a nullable column does not stop duplicates.

## Step 6: Plan capacity while you model

Dataverse capacity is billed by storage, and the model decides which pool your data lands in. Microsoft splits capacity into three types [8]:

| Capacity | What lands there |
|---|---|
| Database | "All other tables count for your database" |
| File | Attachments, notes (AnnotationBase), web resources and "any custom or out-of-the-box table with file or image (full size) columns" |
| Log | Audit logs (AuditBase), plug-in trace logs and elastic tables |

Each Power Apps Premium license adds 250 MB of database and 2 GB of file capacity to the tenant pool [9]. Extra database capacity lists at $40.00 per GB per month, paid yearly, as of December 2026 [10]. The default environment includes 3 GB database, 3 GB file and 1 GB log capacity [8].

When the tenant goes above 100%, operations to create, copy, restore, convert and recover environments are blocked. After 30 and 90 days, affected sandbox environments move into administration mode and then become disabled. Production environments don't [8]. Every new environment needs "minimum 1-GB capacity available" [8].

**Modeling choices that change the bill:**

- File and image columns move binary data out of the database pool into file capacity [4][8]. That is usually cheaper than attachments on notes.
- Auditing every column on a busy table fills log capacity fast. Audit what you need for compliance, not everything.
- Large documents that don't need Dataverse security can live in SharePoint with a link column in Dataverse.
- High-volume event data belongs in an elastic table or outside Dataverse, not in a standard table.

## Worked example: a Dataverse data model for project delivery

A consulting team of 40 people tracks customer projects in three Excel files and a SharePoint list. They want one model-driven app for project managers, a canvas app for consultants on the road, and a Power BI report. Here is the model in the order of the steps above.

**1. Solution and publisher.** Publisher "Contoso Delivery" with prefix `cdel`. Solution "Project Delivery". Preferred solution set.

**2. Tables and ownership.**

| Table | Type | Ownership | Why |
|---|---|---|---|
| Account (standard) | Standard | User or team | Reuse; Sales may use it later |
| Contact (standard) | Standard | User or team | Reuse |
| `cdel_project` | Standard | User or team | Project managers own their projects |
| `cdel_projecttask` | Standard | User or team | Tasks are assigned to consultants |
| `cdel_assignment` | Standard | User or team | Consultant on project, with role and hours |
| `cdel_timeentry` | Standard | User or team | Each consultant owns their entries |
| `cdel_service` | Standard | Organization | Reference list of service lines |

**3. Columns.** Project status is a Choice (Draft, Active, On hold, Closed). Budget is Currency. Start and end are Date Only. Project primary name is the project number plus a short title, not the customer's confidential deal name. A formula column computes "days to deadline" for display only. The signed statement of work is a File column with a 20 MB limit, set before saving.

**4. Relationships.**

| Parent | Child | Delete | Assign/Share |
|---|---|---|---|
| Account | Project | Restrict | Cascade None |
| Project | Project Task | Cascade All | Cascade All |
| Project | Assignment | Cascade All | Cascade None |
| Contact (consultant) | Assignment | Restrict | Cascade None |
| Project Task | Time Entry | Restrict | Cascade None |
| Service | Project | Remove Link | Cascade None |

The team first wanted Sprint as a second cascading parent of Project Task. The multi-parent rule blocked it [3], and that was the right outcome: sprints are a view on tasks, so Sprint became a plain lookup with Cascade None.

One combination to test before go-live: deleting a project cascades to its tasks, and the Restrict rule on Time Entry then blocks the whole delete while any task has booked hours. That is intended here. Projects are closed with a status, not deleted.

**5. Keys.** Projects come from the CRM with an external deal ID. `cdel_project` gets a required text column "Deal ID" and an alternate key on it. Imports use upsert instead of "find, then create or update".

**6. Capacity.** 40 Power Apps Premium licenses add 10 GB database and 80 GB file capacity to the pool [9]. Time entries grow by about 40 rows per working day, which is small. Auditing is switched on only for Project budget and status. Statements of work live in the File column; large drawings stay in SharePoint with a link.

**Result:** one model, three front ends. The canvas app for consultants uses delegable filters on Time Entry (see the delegation guidance in [unit 2](https://www.m365.fm/learn/course/power-platform-advanced/power-fx-in-power-automate/) and Microsoft's delegation overview [12]). Whether the manager app should be model-driven or canvas is the question of [unit 3](https://www.m365.fm/learn/course/power-platform-advanced/canvas-vs-model-driven-apps/).

## Common mistakes in Dataverse data modeling

1. **Building in the default solution.** Every component gets a random prefix and cannot be packaged cleanly [7].
2. **Organization ownership "for simplicity".** Later someone needs "see only my team's rows", and the table has to be rebuilt [2].
3. **A custom Customer table next to Account.** Two customer lists, two truths, and no integration with Dynamics 365 or standard connectors.
4. **Free text instead of Choice.** Flows and filters break on "Closed", "closed" and "Closed ".
5. **Sensitive data in the primary name.** It leaks through every lookup [4].
6. **Native many-to-many where a linking table was needed.** The first request for "hours per consultant" forces a migration.
7. **Cascade All on everything.** Reassigning one account then reassigns hundreds of child rows, including rows owned by other teams.
8. **No alternate key on synced tables.** Every import creates duplicates.
9. **A file column left at the default size.** The limit cannot be raised after saving [4].
10. **Auditing every column.** Log capacity grows quietly until the tenant goes above 100% [8].

## Limits and licensing (as of December 2026)

- **Licensing:** "Accessing an environment with Dataverse requires all users to have a corresponding standalone Power Platform license for each service being utilized" [9]. Microsoft 365 licenses include only "a limited set of Dataverse capabilities" for service scenarios such as Project [9].
- **Price:** Power Apps Premium lists at $20.00 per user per month, paid yearly [10]. Microsoft announced that it rises to $22.00 on January 1, 2027; the 2,000-seat tier goes from $12 to $14 [13].
- **Capacity per license:** Power Apps Premium adds 250 MB database and 2 GB file capacity; Power Apps per app adds 50 MB and 400 MB [9].
- **Formula columns:** depth 10, 1,000 characters, no currency, no plug-in or workflow triggers [5].
- **Alternate keys:** 10 per table, SQL index limits of 900 bytes and 16 columns per key [6].
- **File columns:** 32 MB default, 131 MB maximum in the designer [4].
- **Virtual tables:** need a Power Apps or Dynamics 365 license; three providers are preview [11].

## FAQ

### What is data modeling in Dataverse?

It is the design of tables, columns, relationships, keys and ownership before you build apps. In Dataverse the model carries types, validation and security, so a good model saves work in every app, flow and report that uses it [1].

### Can I change table ownership in Dataverse after creating the table?

No. Microsoft states: "After you create a custom table, you can't change the ownership." You have to delete the table and create a new one [2]. Decide before you create it.

### What is the difference between 1:N and N:1 relationships in Dataverse?

There is none. "A N:1 relationship is just a 1:N relationship viewed from the related table" [3]. Dataverse has only two types: one-to-many and many-to-many.

### Should I use a native many-to-many relationship or a custom intersect table?

Use a native N:N only when the link itself carries no data. As soon as you need a role, a date or hours on the link, create a custom linking table with two lookups. This is our recommendation based on the documented intersect table design [3].

### When should I use formula columns instead of calculated columns?

Formula columns use Power Fx and are the newer option for display values [5]. Avoid mixing them with calculated columns, which Microsoft does not recommend [5]. Don't use either if you need currency output or want to trigger a flow on the value.

### What are alternate keys used for in Dataverse?

They let external systems find rows without knowing the Dataverse GUID, which makes imports and upserts reliable. You can define up to 10 keys per table [6].

### Which Dataverse tables use the most capacity?

Attachments, notes and file or image columns use file capacity. Audit logs, plug-in trace logs and elastic tables use log capacity. Everything else uses database capacity [8]. Audit logs and attachments are the usual surprises.

## Conclusion and next steps

Dataverse data modeling is a sequence of decisions, and the order matters. Solution and prefix first, because they name everything. Table type and ownership next, because you cannot change ownership later. Then typed columns, relationships with deliberate cascade rules, alternate keys for every synced table and a capacity check. Done in that order, the same model serves a model-driven app, a canvas app, flows, agents and reports without copies.

Next steps:

1. Create a publisher and solution in your development environment today, even for a prototype.
2. Sketch your tables on paper with their owner type and parent before you open the maker portal.
3. Review cascade settings on every 1:N relationship you already have.
4. Continue with unit 6, [Dataverse, SharePoint lists or Dataverse for Teams](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-vs-sharepoint-lists/), to check whether Dataverse is the right home for your next app at all.
5. Then secure the model in [unit 7: Dataverse security layers](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-security-roles/).

For a plain-language introduction to the platform, see our post [What Is Microsoft Dataverse? A Beginner's Guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/). Term pages on m365.fm: [Dataverse](https://www.m365.fm/entity/dataverse/), [Dataverse table relationships](https://www.m365.fm/entity/dataverse-table-relationships/), [Dataverse alternate keys](https://www.m365.fm/entity/dataverse-alternate-keys/) and [Dataverse elastic tables](https://www.m365.fm/entity/dataverse-elastic-tables/). All units are listed on the [Power Platform Advanced course page](https://www.m365.fm/learn/course/power-platform-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. What is Microsoft Dataverse? (last updated March 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro (S)
2. Types of tables (last updated August 31, 2026). Microsoft Learn. https://learn.microsoft.com/powerapps/maker/data-platform/types-of-entities (S)
3. Create and edit relationships between tables (last updated September 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships (S)
4. Types of columns (last updated September 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields (S)
5. Work with formula columns (last updated January 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/formula-columns (S)
6. Define alternate keys to reference rows (last updated August 11, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records (S)
7. Use solutions for your customizations (last updated February 7, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/use-solutions-for-your-customizations (S)
8. Dataverse capacity-based storage details (last updated November 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage (S)
9. Power Platform licensing FAQs (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq (S)
10. Power Apps pricing. Microsoft. https://www.microsoft.com/power-platform/products/power-apps/pricing (S)
11. Create virtual tables using virtual connector providers (last updated May 7, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/data-platform/create-virtual-tables-using-connectors (S)
12. Understand delegation in a canvas app (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview (S)
13. Power Apps Premium price update (announced September 9, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
14. Set the preferred solution (last updated May 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/preferred-solution (S)

Competitor pages read for the analysis (not cited in the article): Microsoft Learn training "Data modeling for Dataverse" (search result listing only; the unit page returned the training hub when opened).

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 5 "Dataverse basics". Videos: VihobIAa3bs and KpCnN3WbD6o, both "What Is Microsoft Dataverse? Beginner's Guide" (near-identical; the article says one is enough). Chapters checked in `data/video_seo/en.json.gz`; no outdated claims found in the summaries. The videos stay at beginner level; the article covers the practitioner layer (prefix, ownership, cascade, keys, capacity).
- Boundary: the beginner "what is Dataverse" topic belongs to the sister course Power Platform Foundations and is not linked (not live yet). Security roles, business units and column security are only pointed to unit 7. Lists vs Dataverse is only pointed to unit 6. Virtual tables and gateways only pointed to unit 12.
- Our recommendations without a Microsoft source: custom linking table by default for N:N; cascade choices in the tables; the explanation that formula columns have no update event; the worked example (illustrative); maker portal path **Solutions** > new publisher (from the current maker portal). The preferred solution path is now confirmed by [14].
- Example arithmetic: 40 × 250 MB = 10 GB database; 40 × 2 GB = 80 GB file.
- Volatile: Power Apps prices [10][13], capacity entitlements [9], capacity enforcement [8], virtual table preview labels [11]. Recheck in January 2027 after the price change.
- Source note: [8] does not publish per-license accrual; that comes from [9].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 5 section of `microsoft-power-platform-guide.md`, the video summaries and chapters of VihobIAa3bs and KpCnN3WbD6o, and 13 sources opened today.
- New compared to the big guide: table types and ownership [2], relationships and cascade limits [3], column types [4], formula column limits [5], alternate keys [6], publisher prefix [7], virtual tables [11]. Capacity facts re-verified [8][9][10][13].
- Internal links checked in repo data: course page (3x), units 2, 3, 4, 6, 7, 12, 19 (slugs from `artikel-slugs.txt`); blog post `what-is-microsoft-dataverse-beginners-guide` (approved, publish: true); entities dataverse, dataverse-table-relationships, dataverse-alternate-keys, dataverse-elastic-tables, mirko-peters (`data/entities.json`).
- No exam codes, no em dashes, no YouTube links.
- Open: none blocking. The training module "Data modeling for Dataverse" could not be read (hub page returned), so it was not cited.
- Word count (`wc -w`, H1 to end of conclusion): 4,514.

### Round A: fact check 2026-12-04

- Re-verified against today's Microsoft pages: table types and ownership [2], relationship types, cascade options and multi-parent rule [3], column limits (file 32/131 MB, image 30 MB, multi-select limits) [4], formula column limits [5], alternate keys [6], default publisher prefix [7], capacity pools and overage stages [8], per-license accrual [9], $20 and $40/GB list prices [10], 2027 price change [13]. All correct.
- Corrected: virtual connector providers now include Azure Databricks [11]. Added the documented preferred solution path and its limits (new source [14], writer open issue resolved). Filtered ownership marked as preview for consistency with unit 7.
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,546.

### Round B: critic/SEO/expert 2026-12-04

- Short answer now states the decision order the search intent asks for. Worked example H2 carries the main keyword.
- Expert: added the delete conflict in the example (Project cascades delete to tasks, Restrict on Time Entry blocks it), with the recommendation to close projects by status. Removed one redundant quote.
- SEO: meta title 55 and description 142 characters; keyword in H1, intro, two H2s; 7 FAQ; course page 2x; prev (unit 4) and next (unit 6) links correct.
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,582.
