---
title: "Power BI Relationships Not Working: Fix Wrong Numbers"
summary: "Power BI relationships not working show up as the same total in every row, empty visuals or blank slicer items. Check existence, direction, columns and types."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [power-bi-relationships, power-bi, power-bi-desktop, star-schema, semantic-model]
video: T6VmYeO0o4k
video_title: "Power BI Relationships: Why Your Numbers Look Wrong"
video_date: 2026-11-27
keypoints:
  - "A Power BI relationship is a filter pathway: it relates one column in one table to one column in a different table so filters can propagate."
  - "The same value for every grouping means the relationship doesn't exist or doesn't propagate filters, according to Microsoft's troubleshooting guidance."
  - "Only one active filter propagation path can exist between two model tables. Inactive relationships appear as dashed lines and work only through USERELATIONSHIP."
  - "Related columns should have the same data type. A text column related to a whole number column finds no matches, so no filters propagate."
  - "Model relationships don't enforce data integrity. Many-side values missing on the one side end up in a blank virtual row."
  - "If a refresh loads duplicate values into a one-side column, the entire data refresh fails."
faq:
  - q: "Why does my Power BI slicer show a blank item when the source has no blanks?"
    a: "In a regular one-to-many relationship, values on the many side that don't exist on the one side are grouped into a blank virtual row. Power BI adds it so those rows aren't lost. The real fix is cleaning the source data so every fact row points to an existing dimension key."
  - q: "Why do two dates that look the same not match in a relationship?"
    a: "The Power BI storage engine only uses DateTime values. Date and Time are formatting choices, so setting a column to Date doesn't remove a hidden time portion. Remove the time portion in Power Query Editor before loading the data."
  - q: "Can I use RELATED across a many-to-many relationship?"
    a: "No. Many-to-many relationships are limited relationships, and Microsoft states that the RELATED DAX function can't retrieve one-side column values through them. They also use inner join semantics and don't add blank virtual rows."
  - q: "Should I set every relationship to Both to make slicers work?"
    a: "No. Microsoft recommends bi-directional filtering only as needed because it can hurt performance and create ambiguous filter paths. Power BI Desktop won't allow Both when it would create ambiguity in reports."
---

Power BI relationships not working usually show one of three symptoms: the same total in every row, an empty visual, or numbers that look plausible but are wrong. The data is rarely broken. A missing, inactive or misdirected relationship, or two columns with different data types, stops filters from reaching the table you aggregate.

A relationship is a filter pathway. It relates one column in a table to one column in a different table, and it lets a filter on one side reach the other. When that path is cut or points the wrong way, every measure downstream reports the unfiltered total. The fix starts in Model view: confirm a solid relationship line connects the right columns, both columns share a data type, and the arrowhead points toward the table you aggregate.

## Why do Power BI relationships show the same value in every row?

Because the filter never reaches the fact table. Microsoft's troubleshooting guide lists two causes for "same value for each grouping": the relationship doesn't exist, or it exists but doesn't propagate filters.

Common reasons on Microsoft's checklist: the relationship is inactive (dashed line), the cross filter direction doesn't support propagation toward the table you summarize, or the wrong columns are related. You can check all three in Model view.

## How do you troubleshoot Power BI relationships not working?

Work through Microsoft's checklist in order and stop at the first failure. Start by switching the visual to a table or matrix, or open the See Data pane, because raw rows make a relationship problem obvious in a way a chart doesn't.

1. If the result is empty, open Table view and confirm the tables actually contain rows.
2. Open Model view and confirm a relationship exists between the tables.
3. Check cardinality. It can be wrong when a column that belongs on the many side happens to contain only unique values today and was set as the one side.
4. Check that the relationship is active (solid line).
5. Check the arrowheads: the filter must flow toward the table you aggregate.
6. Hover over the line and confirm the right columns are related.
7. Confirm both columns share a data type.
8. In Table view, confirm matching values exist on both sides.

| Symptom | Most likely cause | First check |
|---|---|---|
| Same value in every row | Relationship missing or not propagating | Model view: line exists, solid, arrow toward fact |
| Visual shows nothing | Empty table, filters exclude everything, or row-level security | Table view row count, filter pane |
| Plausible but wrong numbers | Wrong columns related, wrong measure, stale refresh | Hover the relationship line |
| Blank slicer item, no blanks in source | Fact keys missing on the dimension side | Compare key values in Table view |
| "One of the columns must have unique values" | Neither column is unique | Find duplicates on the intended one side |

My rule of thumb: don't trust a line just because it exists. Check which two columns it connects. A `ProductID` wired to a `CustomerID` still renders a chart.

## What does cardinality mean in a Power BI relationship?

Cardinality describes how often a value can repeat on each side. Power BI offers four types: one-to-many, many-to-one, one-to-one and many-to-many. One-to-many and many-to-one are the same link read from opposite ends.

The one side holds the unique list (products, customers, dates). The many side holds the repeats (sales rows). Power BI Desktop normally sets cardinality automatically, and you can override it, for example when you know the data will change. At least one side must hold a unique list of key values. If a later refresh loads a duplicate into a one-side column, the entire refresh fails.

When you see "one of the columns must have unique values", Microsoft suggests two fixes: remove duplicates on the intended one side, or add an intermediary table of distinct key values and relate it to both columns. Be careful with the first option, because keys are often duplicated for a reason.

Many-to-many relationships are limited relationships. They use inner join semantics, don't add blank virtual rows, and `RELATED` can't fetch one-side values through them. My recommendation: build on one-to-many and treat many-to-many as a deliberate exception.

## Which cross filter direction should you use in Power BI?

Use Single unless a filter provably can't reach where it must go. Single is the default: in a one-to-many relationship, filters flow from the one side to the many side only, which keeps paths predictable.

Both (bi-directional) treats the two tables as one for filtering. Microsoft recommends it only as needed: it can hurt performance and can create ambiguous filter paths. If Power BI finds several paths with the same priority and weight, it returns an ambiguous path error. Power BI Desktop also won't let you set Both when it would create ambiguity, for example in a loop of tables. The documented fixes are deactivating relationships or loading a table a second time under a different name so the loop becomes a star.

Microsoft also advises against Both when two or more tables share lookup tables, for example sales and budget tables that both connect to a department table.

## How do active and inactive relationships affect filters?

Only one active filter propagation path can exist between two tables. Model view shows active relationships as solid lines and inactive ones as dashed lines. An inactive relationship does nothing in visuals. It only works inside a DAX calculation that calls `USERELATIONSHIP`.

The classic case is a date table that should filter sales by order date, ship date and delivery date. Microsoft calls this a role-playing dimension. Either keep one active relationship and use `USERELATIONSHIP` in specific measures, or duplicate the date table per role so each copy has its own active line. Microsoft generally recommends active relationships where possible. More on measures in [what DAX is and how it works](https://www.m365.fm/community/u/mirko-p/blog/what-is-dax-power-bi-beginners-guide/).

## Why does a Power BI relationship find no matching values?

Relationships don't validate your data. Microsoft states plainly that model relationships don't enforce data integrity. Three traps cause most silent failures:

- **Type mismatch.** Power BI lets you relate a text column to a whole number column, but no values match, so nothing filters.
- **Hidden time values.** The storage engine only uses DateTime. Formatting a column as Date doesn't strip the time, so equal-looking dates may not match. Remove the time portion in Power Query Editor.
- **Orphan keys.** In a regular one-to-many relationship, many-side values without a match on the one side land in a blank virtual row. That blank slicer item is a data quality signal. Fix it in the source, not the model.

## How does a star schema prevent relationship errors?

A star schema keeps filter paths short and unambiguous: one fact table in the center, dimension tables around it, one active one-to-many link per pair. Power BI has no "fact table" setting. The one side of a relationship acts as the dimension and the many side as the fact, so the shape follows from the links you build.

My recommendation: model a star, leave direction at Single, and read the diagram before blaming the data. The [star schema](https://www.m365.fm/entity/star-schema/) entity and the basics of a [semantic model in Fabric](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-semantic-model-in-fabric-and-the-basics/) cover where these relationships live.

## Sources

- https://learn.microsoft.com/en-us/power-bi/guidance/relationships-troubleshoot
- https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand
- https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-create-and-manage-relationships
- https://learn.microsoft.com/en-us/power-bi/guidance/star-schema
