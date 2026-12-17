---
title: "SharePoint List Best Practices for Power Apps: 8 Design Rules"
summary: "SharePoint list best practices for Power Apps: clean column names, few lookups, indexed filters, delegable formulas and site-level permissions keep apps fast."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [microsoft-lists, sharepoint, power-apps, power-apps-delegation, sharepoint-list-view-threshold, sharepoint-site-provisioning]
video: q_cIG2nhclE
video_title: "SharePoint Is Broken for AI   How Better Governance and Data Strategy Fix Microsoft 365 AI Failures"
video_date: 2026-10-20
keypoints:
  - "A SharePoint list can hold up to 30 million items, but the list view threshold of about 5,000 items can't be changed in SharePoint in Microsoft 365."
  - "You can index up to 20 columns per list. Multiple lines of text, calculated and multi-value columns can't be indexed."
  - "The list view lookup threshold is 12 join operations per query, counting lookup, Person or Group and workflow status columns."
  - "Power Apps returns 500 records by default for queries it can't delegate. The data row limit can be raised to 10,000, not beyond."
  - "With SharePoint, Not doesn't delegate, ID columns only delegate with =, and Person columns only delegate on Email and DisplayName."
  - "Microsoft supports up to 50,000 unique permissions per list but recommends staying under 5,000."
faq:
  - q: "How many items can a SharePoint list have before Power Apps gets slow?"
    a: "The item count alone is rarely the problem. A list can store 30 million items. What slows an app down is a query that can't be delegated or a view that filters on a column without an index once the list grows past about 5,000 items."
  - q: "Should I use Choice or Lookup columns in a list for Power Apps?"
    a: "Use Choice when you control a short, stable set of values. Use Lookup only for a real relationship to another list. Both are complex types in Power Apps, so StartsWith doesn't delegate on their subfields and sorting on them doesn't delegate either."
  - q: "Can I rename a SharePoint column after Power Apps uses it?"
    a: "You can change the label users see. Microsoft Graph keeps a separate API-facing name for each column next to its user-facing display name, and in my experience apps and flows keep working with that technical name. Fix names before the app goes live instead of renaming afterward."
  - q: "Do list attachments work in Power Apps?"
    a: "Yes, a file attached to a list item can be up to 250 MB. For business documents a document library is still the better home, because you get versioning, previews, co-authoring and retention labels per file."
  - q: "When should I stop using a SharePoint list and move to Dataverse?"
    a: "Move when the app needs several related tables, row-level security or more than a handful of lookups per view. At that point you are building a relational model, and Dataverse handles relationships and security roles natively."
---

SharePoint list best practices come down to one idea: design the list like a database table before an app or flow builds on it. Use stable column names, simple column types, one or two lookups at most, an index on every filtered column, delegable formulas and permissions at site level. In my experience, lists that follow these rules keep working well past 5,000 items.

## Which SharePoint list limits matter for Power Apps?

Most Power Apps built on SharePoint fail because of list design, not because SharePoint is too slow. A SharePoint list behaves like a lightweight table with hard query limits:

- **List view threshold:** about 5,000 items per query. You can store up to 30 million items in a list, but in SharePoint in Microsoft 365 the threshold can't be changed.
- **List view lookup threshold:** 12 join operations per query. Lookup, Person or Group and workflow status columns all count toward it.

A list with five lookups and a gallery filtering on unindexed text hits both.

## SharePoint list best practices: the 8 design rules

My checklist for every list that feeds an app or flow:

| Rule | What to do | Limit it protects you from |
|---|---|---|
| 1. Names | No spaces or symbols in column names at creation | API-facing name stays fixed |
| 2. Column types | Text, Number, Date, Yes/No first | Complex types delegate less |
| 3. Lookups | One, at most two per view | 12 joins per query |
| 4. Indexes | Index every filter column | 5,000-item threshold |
| 5. Delegation | Only delegable formulas on the list | 500-row default return |
| 6. Permissions | Break inheritance at site, not item | 5,000 recommended unique scopes |
| 7. Files | Documents in a library, not attachments | Missing library features per file |
| 8. Provisioning | Schema created by script, never by hand in production | Drift between environments |

### How should you name SharePoint list columns?

Name columns once, without spaces or punctuation, and change only the display label later. Microsoft Graph separates a column's API-facing `name` from its user-facing `displayName`, so a rename in the SharePoint UI changes only what people see. For default columns, Microsoft notes that the list settings page still shows the original name after a rename.

Name the list after the business noun (`Incidents`, not "Project X tracker") and create columns like `IncidentStatus` or `DueDate`. In my experience, Power Apps and Power Automate keep referencing that original name.

### Which column types work best with Power Apps?

Single line of text, Number, Date and Time and Yes/No are the safest types. In Power Apps, Choice, Lookup, Person, Group and Managed Metadata are complex types, and Microsoft's delegation table shows they have more gaps: `Sort` and `SortByColumns` don't delegate on them, and `StartsWith` doesn't delegate on Choice or Lookup subfields.

Use Choice only for a short vocabulary you control, and Lookup only for a real relationship.

### How many lookup columns should a list have?

Keep it to one lookup per view your app relies on, two at most. The 12-join threshold sounds generous, but Person or Group columns count as well. Delegation also gets harder: Microsoft notes that `In` only delegates for columns on the base data source, not for columns of a related table.

If the design needs multi-hop joins or transactional integrity, it is a [Dataverse vs SharePoint lists](https://www.m365.fm/community/u/mirko-p/blog/dataverse-vs-sharepoint-lists-which-to-use/) decision, not a list design problem.

## How do you index a SharePoint list for Power Apps?

Index every column your app or flow filters by, before the list grows. Go to **Settings** > **List settings**, scroll to **Columns**, select **Indexed columns**, then **Create a new index**.

Limits to know:

- Up to 20 indexed columns per list or library.
- Indexable: Single line of text, Choice (single value), Number, Currency, Date and Time, Person or Group (single value), Managed Metadata, Yes/No and Lookup.
- Not indexable: Multiple lines of text, multi-value Choice or Person, Calculated, Hyperlink or Picture and External data.

If the list already exceeds the threshold, you may be blocked from creating an index and need your administrator's help. An indexed lookup column also doesn't keep you under the list view threshold. The article on [large libraries and the list view threshold](https://www.m365.fm/community/u/mirko-p/blog/large-libraries-and-the-list-view-threshold/) covers recovery for lists that already grew too large.

## Which Power Apps formulas delegate to SharePoint?

`Filter` and `LookUp` delegate for all column types, and `=` delegates everywhere. Delegation means SharePoint runs the query and returns only matching rows. A non-delegable query returns only the first 500 records by default; you can raise the **Data row limit** under **Settings** > **General** to a maximum of 10,000.

The SharePoint gaps from Microsoft's connector documentation:

- `And` and `Or` delegate. `Not` doesn't.
- The ID column only delegates with `=`, not `<` or `>`.
- Person columns only delegate on Email and DisplayName.
- `IsBlank(Column)` doesn't delegate. `Column = Blank()` does, but treats an empty string differently.
- Comparisons such as `<` and `>` don't delegate on text columns.

My recommendation: set the data row limit to 1 while you build, as Microsoft suggests. Any formula that can't be delegated then returns one record and you see the bug on day one.

## How should permissions be set on lists used by apps?

Break inheritance at the site or list level, not per item. Microsoft supports 50,000 unique permissions per list but recommends staying under 5,000. Once a list holds more than 100,000 items, you can't break or restore inheritance on the list itself anymore.

Grant access through the owners, members and visitors groups instead of to individual users. If some rows must stay private, split them into a separate list with its own scope. [Why breaking inheritance creates debt](https://www.m365.fm/community/u/mirko-p/blog/permission-inheritance-why-breaking-it-creates-debt/) explains the long-term cost.

## Should you use list attachments or a document library?

Use a document library for business files and store the list item ID as a metadata column on each file. List attachments allow files up to 250 MB, but a library gives each file its own versioning, previews, co-authoring and retention labels.

For list data, turn on versioning under **List settings** > **Versioning settings** and limit how many versions are kept. My rule of thumb: 50 to 100 versions.

## How do you deploy the same list to dev, test and production?

Create lists from a script, not by hand. SharePoint site scripts are JSON files with an ordered list of actions, including creating lists, site columns and content types. Applied asynchronously, a script can hold up to 300 actions; the tenant limit is 100 site scripts and 100 site templates.

The app never creates schema, and nobody creates columns in production by hand. Give every list a named business owner and a backup, so it doesn't become an orphan with business-critical data.

## Sources

- [Connect to SharePoint from a canvas app (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-sharepoint-online)
- [Understand delegation in a canvas app (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview)
- [Manage large lists and libraries (Microsoft Support)](https://support.microsoft.com/en-us/office/manage-large-lists-and-libraries-b8588dae-9387-48c2-9248-c24122f07c59)
- [Add an index to a list or library column (Microsoft Support)](https://support.microsoft.com/en-us/sharepoint/data-and-lists/add-an-index-to-a-list-or-library-column)
- [SharePoint limits (Microsoft Learn)](https://learn.microsoft.com/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits)
- [Enable and configure versioning for a list or library (Microsoft Support)](https://support.microsoft.com/en-us/office/enable-and-configure-versioning-for-a-list-or-library-1555d642-23ee-446a-990a-bcab618c7a37)
- [SharePoint site templates and site scripts (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/declarative-customization/site-design-overview)
- [columnDefinition resource type (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/resources/columndefinition)
- [Default column name still shown after name change (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/troubleshoot/lists-and-libraries/default-column-name-still-shown)
