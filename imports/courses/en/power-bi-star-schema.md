# SEO metadata

| Field | Value |
|---|---|
| Meta title | How to Create a Star Schema in Power BI Desktop (47 characters) |
| Meta description | Step by step: turn a flat Excel or CSV export into fact and dimension tables with Power Query, add keys and a date table, and connect the model. (143 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-star-schema/` |
| Main keyword | create star schema in Power BI |
| Search intent | How-to: "I have one big flat table. How do I split it into a star schema in Power BI Desktop, with the clicks?" Audience: report authors who load Excel, CSV or database exports into Power BI Desktop themselves |
| Secondary keywords | flat table to star schema Power BI, Power Query dimension table, Power BI fact table, surrogate key Power Query index column, merge queries Power BI, Power BI date table, mark as date table, disable load Power Query, reference query Power BI, hide columns in Power BI model |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,595 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "how to create a star schema in Power BI from a flat table Power Query". Page one is w3schools "Power BI Star Schema", several Fabric Community threads ("Data Modelling Flat file to Star Schema", "Creating Dimensions from a flat file"), a book chapter preview ("Star Schema Preparation in Power Query Editor"), Towards Data Science posts on converting a flat table, a university knowledge base article and a DataCamp exercise.

| Page | Strengths | Gaps |
|---|---|---|
| w3schools "Power BI Star Schema" | simple diagram and definitions | no Power Query steps, no keys, no date table |
| Fabric Community threads | real flat-file questions | answers scattered across replies, partly outdated |
| Towards Data Science posts | full walk-through of a flat table split | written before current date table guidance; no warning about referenced queries running the source several times |
| Book chapter previews | deep coverage | behind a paywall |

**Gaps this article fills:** A single, current, click-level path from one flat export to a working star in Power BI Desktop: a staging query, dimensions with Reference and Remove duplicates, index-column keys, merges that put the keys in the fact table, a date table that meets Microsoft's rules, and the model cleanup that report authors forget. It also explains the costs of doing this in Power Query and when to move it upstream. Design theory (grain, fact table types, slowly changing dimensions, building the star in a Fabric warehouse) is in the sister course article [Star schema in Power BI and Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-star-schema-modeling/) and is not repeated here.

---

# How to Create a Star Schema in Power BI Desktop: From One Flat Table to Facts and Dimensions

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** To create a star schema in Power BI Desktop from a flat table, load the export once as a staging query with load disabled, build each dimension as a referenced query with only its columns and **Remove duplicates**, add an index column as a key, then merge those keys into the fact table and remove the descriptive text from it [1][3][4][5][8]. Add a proper date table, relate every dimension one-to-many to the fact, and hide the keys. Microsoft's goal for the result: "tables for filtering and grouping, and tables for summarizing" [1].

> **Key takeaways**
> - Dimensions "describe business entities"; facts "store observations or events" [1]. Every column of your flat table goes into one of the two, or out.
> - Staging queries that only feed other queries should not load into the model. Disable their load [8].
> - Referenced queries run their source again. Three dimensions from one CSV can mean the CSV is read several times per refresh [2].
> - Power Query is case-sensitive, the model engine is not. Normalize key text before **Remove duplicates**, or the refresh can fail on duplicate keys [4][10][13].
> - A date table must have unique, contiguous dates with no blanks across full years [6]. Turn off Auto date/time once you have one [8][11].
> - Hide keys and raw numeric columns; report authors should see attributes and measures [1].

> **About this unit:** This is unit 6 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed how report authors build on shared [semantic models](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-models/). This unit shows how to shape such a model as a star schema, hands-on in Power BI Desktop. The next unit goes deep into [relationships, cardinality and filter direction](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-relationships/).

## Why a flat table stops working

The first video in this unit, "Stop Building Digital Spaghetti: Power BI Star Schema Guide", names the problem in its title. The second, "Power BI Data Modeling: Star Schema, DAX and Relationships", adds the cost side: slow refreshes and wasted analyst time. This article shows the clicks in Power BI Desktop that turn spaghetti into a [star schema](https://www.m365.fm/entity/star-schema/).

Most report authors start with one wide table, such as an ERP export, where every row holds the order, customer, product, category and amount. That works until the requests come:

- "Add the budget." The budget is by month and product category, not by order line. It doesn't fit into the flat table.
- "Show customers without orders." They are not in an order export at all.
- "Why does the category slicer show 'Mountain Bikes' and 'Mountain-Bikes'?" Typing differences in the source become two categories.
- "Why is the file so big?" Every customer name is repeated on every order line.

A star schema answers all four. Microsoft's guidance puts it this way: a well-designed model "provides tables for filtering and grouping, and tables for summarizing" [1]. The tables for filtering and grouping are the dimensions. The tables for summarizing are the facts. The budget becomes a second fact sharing the dimensions, customers without orders live in the Customer dimension, and the category spelling gets cleaned once.

Microsoft defines the two table types clearly. "Dimension tables describe business entities, the things you model", and "Fact tables store observations or events, and can be sales orders, stock balances, exchange rates, temperatures, and more" [1]. The design theory behind this, including grain, fact table types and history tracking, is covered in the sister course article [Star schema in Power BI and Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-star-schema-modeling/).

## Before you click: sort the columns

Before you open Power Query, decide for each column where it goes. This worksheet is our recommendation, based on Microsoft's guidance [1].

| Column type | Example columns | Goes to |
|---|---|---|
| Event identifier | Order number, line number | Fact table (as a degenerate dimension) |
| Event date | Order date, ship date | Fact table, related to the date table |
| Description of a thing | Customer name, city, segment | Customer dimension |
| Description of another thing | Product code, product name, category, color | Product dimension |
| Number you add up | Quantity, sales amount, discount amount | Fact table |
| Number you don't add up | Unit price, discount percent | Fact table, but summarize only with measures |
| Nobody uses it | Internal flags, created-by user | Remove |

**Degenerate dimension.** "A degenerate dimension refers to an attribute of the fact table that's required for filtering" [1]. The order number is the classic case. It stays in the fact table; no Order dimension needed.

**Numbers you don't add up.** A sum of unit prices is meaningless. Microsoft's example is exactly this: the modeler "can hide the Unit Price column, and create measures for all appropriate aggregation functions" [1].

**Columns nobody uses.** Microsoft's data reduction guidance says you can "probably remove any column that doesn't serve either of these purposes", meaning neither reporting nor model structure [8].

Also decide the grain: what one row of your fact table means. In most exports it is one order line. If the export mixes order lines and order totals, fix that first, or totals will be wrong.

## Step 1: Load the flat source once as a staging query

Open Power BI Desktop, select **Get data**, connect to your file or database and select **Transform data** to open the [Power Query](https://www.m365.fm/entity/power-query/) editor. Rename the query to something like `stg_SalesExport`. In this query, do only what every later table needs:

1. Promote headers and set data types for every column.
2. Trim and clean text columns (**Transform > Format > Trim** and **Clean**).
3. Fix variant spellings with **Replace values**, and make casing consistent on key columns, for example **Format > UPPERCASE** on product codes. "Power Query is case-sensitive" [4], but the engine that stores the model "is *case insensitive*" [13]. So "BK-100" and "bk-100" survive **Remove duplicates** as two rows, and the model then sees one key twice.
4. Remove columns nobody uses [8].
5. Filter out rows that are not facts, such as subtotal rows some exports contain.

Then right-click the query in the **Queries** pane and clear **Enable load**. Microsoft's guidance: "Power Query queries that are intended to support data integration with other queries shouldn't be loaded to the model. To avoid loading these queries to the model, ensure that you disable the query load in these instances" [8].

### Know what Reference really does

In the next steps you create dimension and fact queries with **Reference** on the staging query. Reference creates a new query that starts from the staging query, so cleaning logic lives in one place.

It does not mean the source is read once. Microsoft is explicit: when three queries reference one query, "Power Query executes Query2, Query3, and Query4 separately", and the referenced query "is executed three times. The multiple executions can result in slow data refresh and negatively impact the data source" [2]. `Table.Buffer` doesn't help across queries, because a buffered table "can only be used within the same query execution" [2].

For a small CSV this is harmless; for a slow API or large view it matters. Microsoft's recommendation then is to "create a Dataflow Gen2 (or a dataflow (legacy) for Pro/PPU users without Fabric access) instead" [2]. Dataflows are the topic of [unit 3](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-dataflows/). Power Query basics are in [unit 2](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-query-explained/).

## Step 2: Build each dimension with Reference and Remove duplicates

For the Product dimension:

1. Right-click `stg_SalesExport` and select **Reference**. Rename the new query `Product`.
2. Select the product columns: product code, product name, subcategory, category, color. Select **Home > Choose columns > Remove other columns**, or right-click a selected header and select **Remove other columns**.
3. Select the product code column only. Select **Home > Remove rows > Remove duplicates** [4].
4. Check the row count in the status bar. It should be the number of distinct products.

Step 3 needs care. If you select all columns before **Remove duplicates**, you get "only rows with unique combinations across all columns" [4]. A product whose name was spelled two ways in the export then appears twice with the same code. Deduplicate on the key column instead. But Microsoft warns that "Power Query doesn't guarantee that it keeps the first instance in a set of duplicates when it removes duplicates" [4]. If the same product code carries two different names, you get one of them, and you can't be sure which.

So check for conflicts before you rely on the result:

1. In a temporary reference of the staging query, keep product code and product name.
2. Remove duplicates on both columns together.
3. Select the product code column and use **Home > Keep rows > Keep duplicates** [4]. Every row left is a code with more than one name.

If that list is empty, you are safe. If not, fix the names upstream, or decide a rule (for example, the most recent name) and implement it before deduplication. Then delete the temporary query.

Repeat Step 2 for Customer (customer number, name, city, country, segment) and for every other dimension on your worksheet. Keep these queries loaded; they are model tables.

### Flatten, don't snowflake

You might be tempted to build Category and Subcategory as their own tables, linked to Product. Don't. Keep category and subcategory as columns in Product. One practical reason from Microsoft: "It's not possible to create a hierarchy that comprises columns from more than one table" [1]. A Category > Subcategory > Product drill-down needs all three columns in one table.

## Step 3: Add a key to each dimension

Every dimension needs a column with one unique value per row, so the fact table can point to it. If the source has a clean single-column code, such as a product code, you can use it. When it doesn't, or when the identity of a row needs two columns (country plus customer number, for example), add a surrogate key. Microsoft's star schema guidance says: "In Power BI Desktop, you can achieve this requirement by adding a Power Query index column" [1].

1. In the dimension query, after **Remove duplicates**, select **Add column > Index column**.
2. Choose **From 1**, or **Custom** to set a starting index and increment. "By default, the starting index starts from the value 0 and has an increment of 1 per row" [5].
3. Rename the column `ProductKey` and move it to the front.

Two practical notes:

- **The index is rebuilt at every refresh.** It is a position, "explicit position values" in Microsoft's words [5]. Product 17 today might be 18 tomorrow if a new product sorts in front of it. That is fine inside one model, because the fact table gets its keys from the same refresh in Step 4. Don't export these keys to other systems or use them in bookmarks.
- **Unknown members.** If some fact rows have no product code, consider adding a row "Unknown" with key 0 or -1 to the dimension, and map blank codes to it in Step 4. Otherwise Power BI creates a blank row for you, which Microsoft calls "effectively unknown members" that "represent referential integrity violations" [10].

## Step 4: Build the fact table with merges

Now the fact table gets the keys and loses the descriptions.

1. Right-click `stg_SalesExport`, select **Reference** and rename the query `Sales`.
2. Select **Home > Merge queries** (not "as new"; the Sales query should be the left table) [3].
3. In the Merge dialog, the left table is Sales. Pick `Product` as the right table. Select the product code column in both tables. Keep the join kind **Left outer**, which returns "all rows from the left table, matching rows from the right table" [3].
4. Select **OK**. A new column named `Product` appears that "holds the values corresponding to the right table on a row-by-row basis" [3].
5. Select the expand icon on the new column, select only `ProductKey` and clear **Use original column name as prefix**.
6. Repeat for Customer and every other dimension.
7. Remove the descriptive columns that now live in dimensions: product name, category, customer name, city and so on. Keep the keys, dates, the order number and the numeric columns.

Two details decide whether the merge works:

- **Data types must match.** "The columns must be of the same data type, otherwise the merge operation might not yield correct results" [3]. A product code that is text in one query and a whole number in the other silently matches nothing.
- **Multi-column keys.** "When you select multiple columns for a join, the order you select the columns in each table must match" [3].

After the merge, filter the new key column for null. Every null is a fact row whose code was not found in the dimension. Since both come from the same staging data, a null usually means the code itself is empty in the export. Map those rows to the "Unknown" member.

### Check the result

The fact table should now be narrow: keys, dates, the order number and the numbers. If it still has 30 columns, you missed descriptions.

## Step 5: Add a proper date table

Every model with dates needs a date table. Microsoft lists the requirements [6]:

- "It must have a column of data type date (or date/time), known as the date column."
- "The date column must contain unique values."
- "The date column must not contain BLANKs."
- "The date column must not have any missing dates."
- "The date column must span full years." A year can be a fiscal year.

### Pick a way to create it

Microsoft lists five techniques, including Auto date/time and cloning with DAX [6]. The practical choices:

| Option | Use when |
|---|---|
| Date dimension from the source | Your data warehouse already has one; Microsoft recommends using it to "consistently define time within your organization" [11] |
| DAX `CALENDAR` | You want a fixed range, for example January 1, 2020 to December 31, 2027 [6] |
| DAX `CALENDARAUTO` | You want the range to "automatically encompass all dates stored in the model" [6] |
| Power Query | You want the date table in the same refresh logic as the rest, or share it from a dataflow |

A minimal DAX date table, created with **Modeling > New table**:

```
Date =
ADDCOLUMNS (
    CALENDAR ( DATE ( 2020, 1, 1 ), DATE ( 2027, 12, 31 ) ),
    "Year", YEAR ( [Date] ),
    "Month Number", MONTH ( [Date] ),
    "Month", FORMAT ( [Date], "MMM" ),
    "Year Month", FORMAT ( [Date], "YYYY-MM" )
)
```

Add quarter, fiscal year or week as needed, and cover the future months your budget uses.

### Sort month names correctly

Month names sort alphabetically in visuals (April, August, December). Fix it with **Sort by column**. In **Report view**, select the Month column, then on the **Column tools** tab select **Sort by column > Month Number** [9]. "The sort-by column must contain unique values for each value in the sorted column" [9].

### Mark it, or not

Whether you mark the table as a date table depends on which time intelligence you use. Microsoft's current guidance: "If using Classic time intelligence, the date table must be marked as a date table. This is not necessary if you use the recommended Calendar-based time intelligence, except in specific circumstances" [6]. The calendar-based option is still a preview as of December 2026 [12]. You also need to mark it when the relationship uses a non-date key such as a whole number, or when Excel users need advanced date filters in PivotTables [7].

To mark it, right-click the table in the **Data** pane and select **Mark as date table > Mark as date table**, or use **Table tools** [7]. Power BI then validates that the column "contains unique values", "contains no null values" and "contains contiguous date values" [7]. Marking removes the built-in automatic date tables, and "any visuals or DAX expressions you previously created based on those built-in tables no longer work properly" [7]. Mark the table early, before you build visuals.

[DAX time intelligence](https://www.m365.fm/entity/dax-time-intelligence/) itself comes later in the course, starting with [DAX for beginners](https://www.m365.fm/learn/course/power-bi-reporting-professional/dax-for-beginners/) in unit 8.

### Turn off Auto date/time

Auto date/time "creates hidden auto date/time tables for each date column in the model", and these "hidden tables are in fact calculated tables that increase the size of the model" [8]. Worse for a star: "you can't apply a time filter to one table and have it propagate to multiple model tables" [11]. With a date table that filters Sales and Budget, that is exactly what you need. Microsoft's advice is to disable the global Auto date/time option if it isn't relevant to your projects, so new files start without it [11]. Turn it off for the current file too: **File > Options and settings > Options > Current File > Data Load > Time intelligence**.

### Two dates in one fact

If Sales has an order date and a ship date, Microsoft's recommended approach is a separate date table per role. You can clone the date table with a calculated table: `Ship Date = 'Date'` [6]. Note that a DAX clone "only creates columns. It does not apply any model properties from the cloned table, like formats or descriptions. Also, hierarchies aren't cloned" [6]. Set formats and sort orders again on the clone, and rename its columns (Ship Year, Ship Month) so users can tell them apart.

## Step 6: Connect the tables in Model view

Select **Close & Apply** in Power Query. Open **Model view**. Power BI might have detected some relationships during load; check each one. Your target:

- Each dimension relates to the fact table on its key.
- One side on the dimension, many side on the fact.
- Single filter direction, from dimension to fact.
- The date table relates to the fact's date column. Each role-playing date table relates to its own date column.

To create a missing relationship, drag the key from the dimension onto the matching column in the fact table, then open it and check the settings: one-to-many, single direction [10].

Two failure modes come straight from the steps above:

- **Duplicate keys.** "If a data refresh operation attempts to load duplicate values into a 'one' side column, the entire data refresh will fail" [10]. That is why Step 2 checks for conflicting duplicates.
- **Missing keys.** Fact rows without a match show up under a blank member in visuals [10]. That is why Step 4 checks for nulls.

Cardinality, filter direction, inactive relationships and why numbers look wrong are the full topic of [unit 7](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-relationships/). For this unit, the rule is enough: one-to-many, single direction, dimension to fact.

## Step 7: Clean the model for report authors

A star schema is also a user interface. Whoever builds reports on it, you or a colleague with a live connection as in [unit 5](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-models/), should see business fields, not plumbing.

1. **Hide all keys.** In Model view, select `ProductKey`, `CustomerKey` and the fact table's date key columns and set them to hidden.
2. **Hide raw numeric columns** in the fact table and create explicit measures such as `Sales Amount = SUM ( Sales[Amount] )`. Microsoft calls visual-summarized columns "implicit measures" [1]; explicit measures give you one definition, a format and a description. Hide columns that must never be summed, like unit price [1].
3. **Rename** tables and columns to business words: `Product`, not `dim_prod`; `Category`, not `CAT_DESC`.
4. **Build hierarchies** in the dimensions, such as Category > Subcategory > Product and Year > Quarter > Month.
5. **Set formats** for measures and dates once in the model, not in every visual.

Remember from unit 5: hiding is for clarity, not security.

Whether a calculation should be a measure or a calculated column is unit 9, [calculated columns vs measures](https://www.m365.fm/learn/course/power-bi-reporting-professional/calculated-columns-vs-measures/). Microsoft's general preference for this unit's work: "Whenever possible, preference creating custom columns in Power Query", because calculated columns are less efficient than columns computed in M [8].

## Worked example: a web shop export becomes a star

*Illustrative example.* Tom runs reporting for a small online retailer. Each morning the shop system writes a CSV with 180,000 order lines and 26 columns to a SharePoint folder. His one-table report has three complaints: duplicate categories in the slicer, no way to add the budget, and slow visuals.

**Column sort.** He marks 9 columns as unused (internal IDs, export timestamp), 7 as product attributes, 5 as customer attributes, 2 dates, the order number and 2 numbers (quantity, net amount). Unit price and VAT rate stay as non-additive columns.

**Staging.** `stg_Orders` loads the CSV, sets types, trims text, replaces two variant spellings in category and removes the 9 columns. Load disabled [8].

**Dimensions.** `Product` by Reference, 7 columns, **Remove duplicates** on the SKU. The **Keep duplicates** check finds 14 SKUs with two names, caused by a product rename in March. Tom fixes the names in the shop export. `Customer` gets 5 columns, deduplicated on customer number. Both get an index key from 1 [5].

**Fact.** `Sales` by Reference, two left outer merges to bring in `ProductKey` and `CustomerKey`, then 12 descriptive columns removed [3]. A null filter on `ProductKey` finds 230 rows with an empty SKU, all manual corrections. Tom adds an "Unknown" product row and maps them to it.

**Date.** A DAX `CALENDAR` table from 2022 through 2027, marked as date table because his DAX uses classic time intelligence functions [6][7]. Auto date/time off. Month sorted by Month Number [9].

**Budget.** A second fact table, `Budget`, from an Excel file at month and category grain, related to `Date` on a first-of-month date. Because Budget is at category grain, it can't relate to `Product` on SKU. Tom relates it on category with a many-to-many relationship that filters from Product to Budget, the pattern explained in [unit 7](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-relationships/).

**Result.** The duplicate categories disappear, because category is cleaned once in staging. Budget versus actual works by month and category. The file shrinks, because names are stored once per customer and product, not once per order line. The CSV is read several times per refresh because of the referenced queries [2]; at this size the refresh still takes under a minute, so Tom keeps it in Desktop. If the export grows tenfold, the staging logic moves into a dataflow, as Microsoft recommends [2].

## When Power Query in Desktop is the wrong place

Building the star in the report file is right for many teams, but it has limits:

| Signal | Better place |
|---|---|
| The same dimensions are rebuilt in several PBIX files | A dataflow that several models use ([unit 3](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-dataflows/)) |
| Refresh is slow because referenced queries read a big source several times | A dataflow or a database view [2] |
| You need history, such as the region a sales rep belonged to last year | A warehouse or lakehouse build; see the sister course article [Star schema in Power BI and Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-star-schema-modeling/) |
| Several report authors need the same star | One shared semantic model ([unit 5](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-models/)) |

The star schema stays the same in all cases. Only the place where the transformation runs changes.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Staging query left with load enabled | The full flat table is in the model next to the star | Disable load on staging queries [8] |
| Deduplicating on all columns | Same code appears twice, refresh fails on the relationship [4][10] | Deduplicate on the key, check conflicts with **Keep duplicates** |
| Not normalizing case before deduplication | "BK-100" and "bk-100" stay two rows, the refresh fails on the key [4][13] | Trim, clean and fix case in staging |
| Merge keys with different data types | No matches, all keys null [3] | Same type on both sides |
| Category and Subcategory as separate tables | No cross-table hierarchy [1] | Flatten into Product |
| Text months without a sort column | April, August, December [9] | **Sort by column** on Month Number |
| Marking the date table after building visuals | Visuals based on auto date tables break [7] | Mark early, or use calendar-based time intelligence [6] |
| Leaving keys and raw numbers visible | Users sum unit prices and filter by keys | Hide them, add explicit measures [1] |

## FAQ

### How do I convert a flat table into a star schema in Power BI?

Load the flat table as a staging query with load disabled. Create one query per dimension with **Reference**, keep only its columns and select **Remove duplicates** on the key. Add an index column as key, merge the keys into a fact query, remove the descriptive columns from it and relate the tables one-to-many [1][3][4][5][8].

### Should I use Reference or Duplicate in Power Query for a star schema?

Use **Reference**, so your cleaning steps live in one staging query. Be aware that each referencing query runs the staging query again during refresh, so the source is read several times [2]. For large or slow sources, move staging into a dataflow [2].

### How do I create a surrogate key in Power BI?

In Power Query, after removing duplicates in the dimension, select **Add column > Index column** and choose a start value [5]. Microsoft's star schema guidance names this as the Power BI Desktop way to get a unique key [1]. Then merge the key into the fact table.

### Why does my relationship refresh fail with duplicate values?

The dimension side of a one-to-many relationship must be unique. "If a data refresh operation attempts to load duplicate values into a 'one' side column, the entire data refresh will fail" [10]. Check for case or whitespace differences: Power Query's **Remove duplicates** is case-sensitive [4], the model is not [13].

### Do I need to mark my table as a date table in Power BI?

Only in some cases. With classic time intelligence functions you must mark it; with calendar-based time intelligence it is generally not needed [6]. You also need it when the relationship uses a non-date key or for advanced date filters in Excel [7].

## Conclusion and next steps

Creating a star schema in Power BI Desktop is a sequence of plain Power Query steps: stage once, reference, deduplicate, key, merge, then relate and hide. None of them is hard. Skipping the checks is what hurts: conflicting duplicates break refreshes, mismatched types give empty keys, and visible plumbing confuses report users. Do the checks once, and every visual, measure and future fact table builds on a clean base.

Your next steps:

1. Take one flat-table report and sort its columns with the worksheet in this article.
2. Build the staging query and two dimensions; run the **Keep duplicates** check on each key.
3. Add a date table that meets Microsoft's five rules and turn off Auto date/time.
4. Continue with [unit 7, relationships](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-relationships/), to understand why numbers still look wrong when cardinality or filter direction is off.

All units are listed on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Microsoft Fabric, Power BI and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session with WebFetch. "Last updated" dates as shown on the page.

1. Understand star schema and the importance for Power BI (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/star-schema (S)
2. Referencing Power Query queries (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/power-query-referenced-queries (S)
3. Merge queries overview (last updated April 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-query/merge-queries-overview (S)
4. Working with duplicate values (last updated August 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-query/working-with-duplicates (S)
5. Add an index column (last updated July 24, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-query/add-index-column (S)
6. Create date tables in Power BI Desktop (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables (S)
7. Set and use date tables in Power BI Desktop (last updated October 23, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-date-tables (S)
8. Data reduction techniques for Import modeling (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction (S)
9. Sort one column by another column in Power BI (last updated July 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-sort-by-column (S)
10. Model relationships in Power BI Desktop (last updated September 5, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand (S)
11. Auto date/time guidance in Power BI Desktop (last updated December 12, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/auto-date-time (S)
12. Time intelligence in Power BI Desktop (last updated September 16, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-time-intelligence (S)
13. Data types in Power BI (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-data-types (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): w3schools "Power BI Star Schema", Fabric Community threads "Data Modelling Flat file to Star Schema" and "Creating Dimensions from a flat file", Packt/O'Reilly "Star Schema Preparation in Power Query Editor", Towards Data Science "Converting a flat table to a good data model in Power Query", DataCamp "Data Modeling in Power BI".

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 6 "Star schema" ("Facts and dimensions instead of digital spaghetti"). Videos: C1eYz_paK4A "Stop Building Digital Spaghetti: Power BI Star Schema Guide" (19:41; no summary or transcript available, title only) and Pka1unKvGvw "Power BI Data Modeling: Star Schema, DAX and Relationships" (English summary available; its claims were already checked in the sister article fabric-star-schema-modeling, including the 10,000 dollar ROI example, GUID keys and Premium capacity wording). Not repeated here.
- Angle and boundaries: hands-on Power Query path in Desktop from a flat export. Design theory, fact table types, SCD type 2, Fabric warehouse build and Direct Lake rules are in fabric-star-schema-modeling (linked twice in the article). Relationship settings in depth are unit 7; DAX unit 8; measures vs calculated columns unit 9.
- Calendar-based time intelligence: the date table pages [6][7] now call it "recommended" and say marking is generally not needed with it. Consistent with the Fabric article, which predates this nuance; recheck that article.
- The Auto date/time guidance page [11] names only the global option and no menu path; the current-file setting is described in general terms without a path.
- The index key approach (rebuilt each refresh) and the Keep duplicates conflict check are our recommendations based on [4][5], not a Microsoft procedure.
- Our recommendation, not from a source: column worksheet, staging step list, unknown member mapping in Power Query, worked example (illustrative), "wrong place" table, common mistakes.
- Volatile: Power Query menu labels, date table guidance (calendar-based time intelligence). Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the unit video titles, the English summary of Pka1unKvGvw and 11 Microsoft Learn sources opened today with WebFetch. No big source article existed for this course. Read the sister article fabric-star-schema-modeling first; facts kept consistent, theory not repeated.
- Internal links: course page (2x), units 5 (previous), 7 (next), 2, 3, 8, 9 (slugs from `artikel-slugs.txt`; written in parallel); Fabric Analytics Professional fabric-star-schema-modeling (2x in the article); entities star-schema, power-query, dax-time-intelligence, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,597.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked [2], [4], [6], [7], [11] with WebFetch, plus the time intelligence page (new source [12]).
- Corrected: the Power Query case quote. [4] says "Power Query is case-sensitive"; the earlier wording "is case-sensitive when comparing values" is not on that page.
- Writer note confirmed: [6] and [7] call calendar-based time intelligence "recommended" and say marking is generally not needed with it, except for non-date keys and Excel advanced date filters. Added: it is still labeled preview as of December 2026 (section heading "Calendar-based time intelligence (preview)" and preview switch "Enhanced DAX Time Intelligence" on [12]); no GA announcement found. Same sentence added to the Fabric article fabric-star-schema-modeling (with source).
- Trimmed two filler phrases to stay within the word limit.
- Word count (`wc -w`, H1 to end of conclusion): 4,597.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent (how to split a flat table) answered in the short answer; meta 47/143 characters; 5 FAQ; course page 2x; prev/next links correct.
- Expert fix: the article implied that "Bikes" and "bikes" show up as two slicer items. The model engine is case-insensitive and stores one variant, so that example was wrong. The casing problem is now framed correctly for keys ("BK-100" vs "bk-100" survive Power Query Remove duplicates and break the one side), with new source [13] (Data types in Power BI, quote checked). Slicer example changed to a spelling variant fixed with Replace values; worked example and common mistakes adjusted.
- Expert fix: after merging dimensions built from the same staging query, null keys mean empty codes, not casing differences; text and worked example corrected.
- Expert fix: the worked example's separate Category table for the budget would not filter Sales (and Product[Category] would not filter Budget). Replaced with the many-to-many Product-to-Budget pattern that unit 7 explains, keeping both articles consistent.
- Removed the Model view line-reading quote (covered in unit 7) to avoid repetition; added the current-file Auto date/time path.
- Word count (`wc -w`, H1 to end of conclusion): 4,595.
- No exam codes, no certification names, no em dashes, no YouTube links.
