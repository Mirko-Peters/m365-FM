---
title: "Dataverse Data Model Design: Build Tables That Stay Fast"
summary: "Dataverse data model design for performance: keep tables lean, pick relationships and cascades by cost, write index-friendly filters, check before go-live."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [dataverse, dataverse-table-relationships, dataverse-indexing, model-driven-app]
video: HYaAvq6sSk8
video_title: "Dataverse Deep Dive How to Design Scalable Data Models for Fast Power Platform and Model-Driven"
video_date: 2026-10-30
keypoints:
  - "Every column on a form adds data that has to be transferred each time a row is edited, so lean tables load faster."
  - "Microsoft says that if you plan hundreds of custom columns on one table, you should question the design."
  - "A many-to-many relationship uses a hidden intersect table that can't hold custom columns."
  - "Cascading behavior on a 1:N relationship can repeat assign, share, reparent, merge and delete actions on related child rows."
  - "Leading wildcards, filters on calculated or formula columns and filters on large text columns can't use database indexes well."
  - "Rollup columns are calculated by asynchronous system jobs, with a default limit of 50 per table and 200 per environment."
faq:
  - q: "Can I create my own SQL indexes on a Dataverse table?"
    a: "Dataverse doesn't document a maker setting for custom SQL indexes. What you control is whether your queries can use the indexes that exist: avoid leading wildcards, don't filter on large text, calculated or formula columns, and use Dataverse search for 'contains' style searches. When a query on standard tables performs poorly, Dataverse might also optimize it automatically."
  - q: "Should I use a choice column or a lookup to another table?"
    a: "Use a choice column for a short, stable list of categories. Microsoft advises against choice columns for things that are really separate items of data, such as hundreds of manufacturers. Those belong in their own table, referenced through a lookup."
  - q: "Is a rollup column cheaper than a subgrid with related rows?"
    a: "For displaying a summary, often yes, because the value is calculated in the background and stored on the row. The trade-off is freshness: the incremental job has a default minimum recurrence of one hour, so the value can lag behind the related rows."
  - q: "Does solution checker find data model problems?"
    a: "Only partly. Solution checker runs static analysis on unmanaged solutions, covering custom workflow activities, web resources, configurations such as SDK message steps, flows and Power Fx. It flags performance patterns such as plug-ins registered on Retrieve and RetrieveMultiple messages, but it doesn't judge whether your tables or relationships are well designed."
---

Dataverse data model design decides whether a model-driven app stays fast at scale. Keep tables lean, store only columns a current process uses, choose relationships and cascading behavior by their runtime cost, and write views and filters that can use database indexes. Most slow apps have too much structure, not too much data.

If you're new to tables, columns and relationships, start with [what Microsoft Dataverse is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## Why is my Dataverse app slow with only a few thousand rows?

Usually because of the schema, not the row count. Wide tables, heavy forms, chains of related tables and filters that can't use indexes slow down every query, no matter how small the table is.

Microsoft states it plainly: the number of columns you add to a form increases the amount of data transferred each time a row is edited and affects system performance. The upper limit for columns per table isn't a fixed number. It depends on how much space all columns use in a row, and Microsoft adds that if you plan hundreds of custom columns on one table, you should reconsider the design.

Forms add their own cost. Data-driven controls such as quick view forms, subgrids, the timeline and the assistant need extra data beyond the primary row. Controls on the default tab always render when a record opens. Controls on secondary tabs don't initialize until the user opens that tab.

## How do you design a lean Dataverse data model?

Each column should describe the row it sits on and serve a process you run today.

My rule of thumb for every new column:

1. **Is there a standard table or column for it?** Microsoft recommends using standard tables and columns for their intended purpose before you create custom ones.
2. **Does a current process read or write it?** "Might need it later" is not a reason.
3. **Is it a category or a separate item of data?** Use a choice column for a short, stable list. If the values are really separate things, such as hundreds of manufacturers, create a table and use a lookup.
4. **Does it belong on the default form tab?** Put the most-used fields at the top of the default tab. Keep only the most-used subgrids and quick view forms there and move the rest to secondary tabs.

Normalization still matters, but every extra table you have to join on a normal read costs query time. Data that rarely changes and is always read together with the parent row can often live on the parent as a choice or text column.

## Which Dataverse relationship type should you use?

Use a one-to-many (lookup) relationship by default and a many-to-many relationship only when rows are true peers on both sides. Each relationship type changes how Dataverse retrieves and updates your data.

| Option | What it is | Good fit | Watch out for |
|---|---|---|---|
| 1:N lookup | Lookup column on the child row | Clear parent-child data, most business data | Cascading behavior on high-activity parents |
| N:N relationship | Hidden intersect table links both tables | Peers, such as opportunities and competitors | No custom columns on the intersect table, extra join on every read |
| Custom link table (two lookups) | Your own table between two tables | You need data about the link itself, such as role or dates | One more table to secure and maintain |
| Choice column | Fixed list stored on the row | Short, stable categories | Not for separate items of data |
| Rollup or calculated column | Value derived from related or own data | Displaying a summary without loading related rows | Rollups lag behind; calculated values can't be filtered efficiently |

In a native many-to-many relationship, an intersect table stores the association. Microsoft notes you can't add custom columns to it and it never appears in the user interface. If you later need to know *why* two rows are linked, you'll have to rebuild the relationship as a custom table, so decide early. For the concepts, see the [table relationships](https://www.m365.fm/entity/dataverse-table-relationships/) entity page.

## How does cascading behavior affect Dataverse performance?

Cascading behavior repeats an action on related child rows. On a parent with thousands of children, one assign, share or reparent can touch thousands of rows in the background.

A 1:N relationship lets you configure cascading for **Assign**, **Share**, **Unshare**, **Reparent**, **Delete** and **Merge**. The options include **Cascade All**, **Cascade Active**, **Cascade User Owned** and **Cascade None**, and for delete also **Remove Link** and **Restrict**. When an assign cascades, active workflows and business rules on the reassigned records are deactivated.

My recommendation: use parental (Cascade All) behavior only where the child truly can't exist without the parent. For reference data such as products, regions or categories, use Cascade None for assign and share and Restrict or Remove Link for delete.

## How do you make Dataverse queries use indexes?

Write filters that the database can satisfy through an index. Microsoft's query anti-pattern guidance lists the patterns that force table scans:

- **Leading wildcards** such as "ends with" or `%234`. Dataverse can't use database indexes for them and heavily throttles leading wildcard queries that put the environment at risk. Use Dataverse search or change the data model instead.
- **Filters on calculated and formula columns.** Their values are computed at retrieval, so Dataverse must calculate them for every possible row before filtering.
- **Filters on large text columns.** Memo columns and text columns with a maximum length over 850 characters are too large to index effectively.
- **Ordering by choice columns** in FetchXML or QueryExpression, which sorts by localized label and costs more compute.
- **Selecting all columns.** Return only the columns the view, flow or app needs.

When a query on standard tables performs poorly, Dataverse might also optimize it automatically. This is enabled by default and needs no configuration. Canvas app makers have an extra trap here, covered in [fixing delegation warnings on large Dataverse tables](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/).

## When should you replace related rows with rollup columns?

When a form or view only needs a summary, such as a count or total of related rows. A rollup column stores the value on the parent, so the form doesn't load the child rows.

Rollups are calculated by asynchronous system jobs. The incremental job has a default minimum recurrence of one hour, and the defaults allow 50 rollup columns per table and 200 per environment. Microsoft warns that more than 100 rollup columns in an environment can degrade performance and increase storage use.

## How do you check a Dataverse data model before go-live?

Test with realistic data volumes and run the tools Microsoft provides.

Run solution checker on your unmanaged solution before you export it. In Power Apps, open **Solutions**, select **...** next to the unmanaged solution, then **Solution checker** > **Run**. Then walk through your highest-traffic views and list every column they filter or sort on. If any of those filters hits one of the anti-patterns above, change the design now. For multi-table queries in flows, see [FetchXML multi-table queries with List rows](https://www.m365.fm/community/u/mirko-p/blog/fetchxml-multi-table-queries-dataverse-list-rows-action/).

A short go-live checklist for a Dataverse data model:

- Every custom column serves a current process, and no standard column already covers it.
- Choice columns hold short, stable lists; separate items of data live in their own table.
- Only the most-used subgrids, quick view forms and timeline stay on the default form tab; the rest sit on secondary tabs.
- N:N relationships are only used where the link itself needs no data.
- Cascade All is limited to children that can't exist without their parent.
- No high-traffic view filters with leading wildcards or on calculated, formula or large text columns.
- Views, flows and apps request only the columns they need.
- Summaries that don't need to be real-time use rollup columns instead of subgrids.

## Sources

- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-metadata
- https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/optimize-form-performance
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-nn-relationships
- https://learn.microsoft.com/en-us/power-apps/developer/data-platform/configure-entity-relationship-cascading-behavior
- https://learn.microsoft.com/en-us/power-apps/developer/data-platform/query-antipatterns
- https://learn.microsoft.com/en-us/power-apps/developer/data-platform/fetchxml/optimize-performance
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-rollup-fields
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker
