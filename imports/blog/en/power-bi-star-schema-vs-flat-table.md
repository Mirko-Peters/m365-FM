---
title: "Power BI Star Schema vs Flat Table: Which Model to Use"
summary: "Power BI star schema vs flat table: a star schema separates facts from dimensions and is the better default. A flat table only fits small, simple models."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [star-schema, power-bi, semantic-model, power-query, power-bi-relationships]
video: C1eYz_paK4A
video_title: "Stop Building Digital Spaghetti: Power BI Star Schema Guide"
video_date: 2026-12-05
keypoints:
  - "A star schema classifies every model table as a dimension table for filtering and grouping or a fact table for summarization."
  - "A flat table stores facts and descriptive attributes in one denormalized table, so text values repeat on every row."
  - "Microsoft advises against mixing dimension and fact data in a single model table."
  - "The VertiPaq engine stores each column separately and uses hash encoding for text, so repeated descriptive columns cost storage and query time."
  - "In Power BI, the one side of a one-to-many relationship is always the dimension and the many side is always the fact table."
  - "Microsoft recommends Power Query to reshape denormalized exports into normalized fact and dimension tables."
faq:
  - q: "Is a flat table ever faster than a star schema in Power BI?"
    a: "For very simple aggregations on one table, a flat table can return results quickly. The advantage disappears with slicers, time intelligence and filters across several attributes, where a star schema filters small dimension tables instead of scanning the whole fact table. In SQLBI's tests, the single-table model was faster only on very simple queries. That advantage faded as queries grew more complex, and slicer-style queries ran about four times slower."
  - q: "Does a star schema make my Power BI file bigger?"
    a: "Usually not. Dimension tables store each descriptive value once, and the fact table keeps only keys and numbers. You add a few key columns, but you remove long text columns that would otherwise repeat on millions of fact rows."
  - q: "Can I build a star schema without a data warehouse?"
    a: "Yes. Power Query in Power BI Desktop can split a single export into fact and dimension queries, add an index column as a surrogate key and merge that key back into the fact query. For large volumes or slowly changing dimensions, Microsoft recommends building a data warehouse with ETL processes first."
  - q: "Should I snowflake dimension tables in Power BI?"
    a: "Generally no. Microsoft says the benefits of a single denormalized dimension table generally outweigh those of snowflaked tables, which load more tables and can't form a hierarchy from columns in different tables."
---

**Power BI star schema vs flat table** comes down to one choice: a star schema splits your data into fact tables (numbers and events) and dimension tables (customers, products, dates), while a flat table packs everything into one wide table. For almost every real report, the star schema is the better choice. It filters faster, keeps DAX simple and makes slicers trustworthy. A flat table only fits small, short-lived models.

## What is the difference between a star schema and a flat table in Power BI?

A star schema is a modeling approach that classifies every table as either a dimension or a fact. A flat table, sometimes called a single "fat" table, stores facts and their descriptive attributes together in one denormalized table.

Microsoft Learn defines the two table types:

- **Dimension tables** describe business entities, the things you model, such as products, customers or dates. They enable filtering and grouping and usually have a relatively small number of rows.
- **Fact tables** store observations or events, such as sales orders or stock balances. They enable summarization, can contain a large number of rows and keep growing over time.

In Power BI, you don't set a table type as a property. The relationship cardinality decides it: the one side of a one-to-many relationship is always the dimension, and the many side is always the fact table. Microsoft's guidance is direct: avoid mixing the two types in a single table.

| Criterion | Star schema | Flat table |
|---|---|---|
| Structure | Fact tables plus related dimension tables | One wide table with facts and attributes |
| Repeated text values | Stored once per dimension row | Repeated on every fact row |
| Slicer source | Small dimension table | Large fact table column |
| Time intelligence | Dedicated date table with one-to-many relationships | Raw date column, workarounds needed |
| Multiple fact tables | Share the same dimensions | Each table needs its own copies of attributes |
| Data pane for report authors | Grouped by business entity | One long list of columns |
| Good fit | Production reports, growing data, several fact sources | Quick prototypes, small one-off analyses |

## Why is a flat table slower in Power BI?

A flat table is slower because the VertiPaq engine has to work through repeated text columns that a star schema keeps in small dimension tables.

The VertiPaq storage engine uses separate internal data structures for each column. Numeric columns use value encoding, which is the most efficient. Text and other non-numeric columns use hash encoding: the engine assigns a numeric identifier to each unique value and needs a hash lookup during storage and querying. When a customer name, region or product description sits in a fact table with millions of rows, slicers and filters on that attribute work against that large column.

In a star schema, a slicer on Region reads a dimension table with a few dozen rows. The filter then travels along one relationship to the fact table. That is the pattern the engine is optimized for. SQLBI tested both designs on a fact table with four billion rows. The single table used almost three times the memory (44.5 GB vs. 16.8 GB). It was faster only on extremely simple queries, lost that edge as queries grew more complex and ran slicer-style queries about four times slower.

There is also a usability cost: a second fact table in a flat design needs its own copy of every attribute, and filters don't reach across. Shared dimensions solve that.

## When is a flat table good enough?

A flat table is acceptable for small, short-lived models: a quick prototype, a one-off data exploration or a report on a single small export that nobody will extend.

Microsoft's own guidance leaves room for this. It describes optimal model design as "part science and part art" and says you can sometimes break with the guidance when it makes sense. Even inside a star schema, one exception is normal: a **degenerate dimension**, such as a sales order number kept in the fact table so users can filter by it.

My rule of thumb: if the model has more than one fact source, needs year-to-date or prior-year comparisons, or will live longer than a month, build the star schema from the start. Refactoring a flat model after users depend on it costs far more than splitting it on day one.

## How do you tell if your model needs a star schema?

Three quick checks:

1. **Open the fact table.** If descriptive text such as customer names or region values repeats across tens of thousands of rows, the attributes belong in a dimension.
2. **Look at your slicers.** If most of them use columns from the large transaction table instead of small lookup tables, filters scan more data than they need to.
3. **Check your totals.** If slicing by an attribute drops rows or totals look wrong for combinations that have no transactions, the model is missing a dimension that lists all members.

One yes is a warning. Three mean the model's shape, not your DAX, is the problem.

## How do you convert a flat table into a star schema in Power Query?

Split it in Power Query into one fact query and several dimension queries, then relate them with one-to-many relationships. Microsoft recommends Power Query for turning denormalized exports into normalized tables.

1. **Fix the grain.** Decide what one fact row represents, such as one order line. Microsoft stresses that fact tables should always load data at a consistent grain.
2. **Create dimension queries.** Reference the source query, keep only the descriptive columns for one entity (for example, Customer, City and Region) and remove duplicates.
3. **Add a surrogate key if needed.** A surrogate key is a unique identifier you add for modeling. It isn't stored in the source. In Power BI Desktop, you can add a Power Query index column and merge the dimension query with the fact query so the fact table gets the key too.
4. **Slim the fact table.** Keep only keys and numeric columns. Remove the descriptive text you moved into dimensions.
5. **Add a date table.** Its date column must be of type date, contain unique values without blanks or missing dates, and span full years. Relate it to the fact table instead of slicing on the raw order date.
6. **Clean the labels.** Replace blanks with a clear value such as "Unknown" and translate codes like M or F into readable text with Power Query's Replace values, so slicers show business language.

For dimensions that arrive as a chain of lookup tables, flatten them into one table. Microsoft notes that the benefits of a single model table generally outweigh those of snowflaked tables, which load more tables and make the Data pane less intuitive.

My recommendation: hide the key columns and the raw numeric columns once the relationships work, and expose explicit measures instead. Report authors then see only dimensions and measures.

If you're new to the concepts behind this, start with [what a semantic model in Fabric is](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-semantic-model-in-fabric-and-the-basics/) and the [DAX beginner's guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-dax-power-bi-beginners-guide/). The [star schema](https://www.m365.fm/entity/star-schema/) and [Power Query](https://www.m365.fm/entity/power-query/) entity pages collect related articles.

## Sources

- [Understand star schema and the importance for Power BI (Microsoft Learn)](https://learn.microsoft.com/power-bi/guidance/star-schema)
- [Data reduction techniques for Import modeling (Microsoft Learn)](https://learn.microsoft.com/power-bi/guidance/import-modeling-data-reduction)
- [Date table guidance for Power BI Desktop (Microsoft Learn)](https://learn.microsoft.com/power-bi/guidance/model-date-tables)
- [Replace values and errors (Power Query, Microsoft Learn)](https://learn.microsoft.com/power-query/replace-values)
- [Power BI - Star schema or single table (SQLBI)](https://sqlbi.com/articles/power-bi-star-schema-or-single-table)
