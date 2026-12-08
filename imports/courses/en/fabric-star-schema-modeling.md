# SEO metadata

| Field | Value |
|---|---|
| Meta title | Star Schema in Power BI and Fabric: Facts and Dimensions (56 characters) |
| Meta description | How to build a star schema for Power BI and Microsoft Fabric: grain, fact and dimension tables, surrogate keys and relationships that keep totals right. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-star-schema-modeling/` |
| Main keyword | star schema Power BI |
| Search intent | How-to with a design decision: "How do I turn my tables into a star schema so Power BI and Fabric give correct, fast numbers, and where in Fabric do I build it?" Audience: Power BI developers, analytics engineers and data engineers who model data for semantic models in Fabric |
| Secondary keywords | star schema Fabric, fact table vs dimension table, Power BI data modeling, surrogate key Power BI, one-to-many relationship Power BI, bidirectional filter Power BI, snowflake schema vs star schema, role-playing dimension, slowly changing dimension Power BI, dimensional modeling Fabric warehouse |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,320 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "star schema Power BI fact and dimension tables guide". Page one is dominated by Microsoft Learn ("Understand star schema and the importance for Power BI" in several locales, plus the Fabric warehouse dimensional modeling series), followed by w3schools, DataCamp, MSSQLTips, Medium and several dev.to beginner posts.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn "Understand star schema and the importance for Power BI" (December 30, 2024) | authoritative definitions, special dimension types | no step order, no Fabric build location, little on relationships settings, no worked example |
| Microsoft Learn Fabric warehouse dimensional modeling series (April 6, 2025) | deep design guidance for facts and dimensions in T-SQL | spread over four long pages, does not connect to Power BI relationship settings |
| w3schools, DataCamp, MSSQLTips, dev.to | simple diagrams, Power BI Desktop clicks | mostly Import-only, ignore Fabric and Direct Lake, rarely explain grain, blank rows or bidirectional risks |

**Gaps this article fills:** This article gives one practical order of work (grain, facts, dimensions, relationships), shows where in Fabric each piece is built and why that matters for Direct Lake, explains the relationship settings that silently change totals, and walks through a flat export turned into a star. It also checks the claims in the unit video against Microsoft guidance. DAX itself is the next unit and is only touched here.

---

# Star Schema in Power BI and Microsoft Fabric: Facts, Dimensions and Relationships That Keep Numbers Right

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** A star schema splits your data into fact tables, which store events such as sales lines, and dimension tables, which describe the things you analyze, such as product, customer and date [1][5]. In Power BI, dimensions filter and group, facts are summarized, and every relationship runs one-to-many from a dimension to a fact with a single filter direction [1][2]. Microsoft says it is "considered a prerequisite for enterprise Power BI semantic models" [5]. In Fabric, build the star upstream in a warehouse or lakehouse, because Direct Lake models cannot reshape data [5][8].

> **Key takeaways**
> - Decide the grain first. The dimension keys in a fact table set its dimensionality, and their values set its granularity [1][6].
> - Fact tables are narrow and long. Dimension tables are wide, descriptive and usually much smaller [6][7].
> - In Power BI the table type is not a setting. It follows from relationships: "The 'one' side is always a dimension table while the 'many' side is always a fact table" [1].
> - Use single-column surrogate keys for relationships. Duplicate values on the one side make an Import refresh fail and make Direct Lake queries fail [2][8].
> - Keep relationships single direction. Microsoft recommends using bidirectional filtering "only as needed" and offers alternatives [2][3].
> - History (slowly changing dimensions type 2) must be built in a warehouse or lakehouse. Power Query in the semantic model can't produce it [1][5].

> **About this unit:** This is unit 12 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit compared [Direct Lake, Import and DirectQuery](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/). This unit covers the table design underneath every storage mode. The next unit explains [how DAX thinks compared to Excel formulas](https://www.m365.fm/learn/course/fabric-analytics-professional/dax-vs-excel-formulas/), which gets much easier once the star is right.

## What a star schema is

A [star schema](https://www.m365.fm/entity/star-schema/) is a dimensional modeling technique from relational data warehousing. It requires you to classify each table as a fact or a dimension [1].

- **Fact tables** "store observations or events": sales orders, stock balances, exchange rates, temperatures [1]. They contain dimension keys and numeric measure columns. They grow over time and can hold billions of rows [6].
- **Dimension tables** "describe business entities", the things you model: products, people, places and dates [1]. They hold the text attributes people filter and group by [7].

The name comes from the diagram. A fact table sits in the center, and its related dimensions form the points of the star. A model often has several fact tables and therefore several stars that share dimensions [5]. Microsoft calls dimensions that relate to many fact tables *conformed dimensions*; date is the classic example [7].

The opposite of a star is the flat export: one wide table with every attribute repeated on every row. It looks simple, but it mixes descriptions with events and makes totals, filters and refresh harder. Microsoft's advice is to "avoid mixing the two types together for a single table" [1].

## Why the star schema matters for Power BI and Fabric

Every report visual sends a query to the [semantic model](https://www.m365.fm/entity/semantic-model/). A well-designed model gives those queries "tables for filtering and grouping, and tables for summarizing" [1]. That is exactly the split between dimensions and facts.

Four practical effects follow.

1. **Correct numbers.** Filters flow from the one side to the many side of a relationship. If every relationship runs from a dimension to a fact, a filter on product category reaches the sales rows by one clear path [1][2].
2. **Smaller models.** VertiPaq stores data by column and compresses repeated values well. Microsoft reports that 10x compression in memory is achievable for Import models [4]. Removing columns that serve neither reporting nor model structure is the first data reduction technique it lists [4].
3. **Simpler DAX.** Measures on a clean star need fewer filter tricks. You will see this in [unit 13 on DAX basics](https://www.m365.fm/learn/course/fabric-analytics-professional/dax-vs-excel-formulas/).
4. **Fabric reuse.** A dimensional model in a Fabric warehouse feeds not only the semantic model but also other experiences such as machine learning [5].

For Fabric there is a fifth reason. Direct Lake models read Delta tables as they are. Microsoft's dimension table guidance says to include all columns needed for filtering and grouping in the dimension, "because Direct Lake semantic models don't support calculated columns" [7]. That sentence is partly outdated: Direct Lake on OneLake now supports calculated columns in preview, user context only, as of December 2026 [8]. The design advice still stands: put the columns in the tables.

## Step 1: Declare the grain

The grain is the level of detail of one fact row. A sales fact table with an order date key and a product key has date-and-product grain. A sales target table that stores the first day of each month and a product key has month-and-product grain [1][6].

Practical rules:

- **Write the grain down in one sentence** before you design anything, for example "one row per sales order line".
- **Store the lowest grain you can afford.** Microsoft notes that splitting stored values down to a lower grain later is not easy [6].
- **Keep the grain consistent.** Fact tables should "always load data at a consistent grain" [1]. Never mix daily rows and monthly totals in one table.
- **Different grains get different fact tables.** Actual sales by day and budget by month are two facts that share the date and product dimensions.

A tip from Microsoft's Fabric guidance helps here: listen for the word "by". When someone wants sales by salesperson, by month and by product category, they have just named your dimensions and attributes [7].

## Step 2: Design the fact tables

A fact table holds four groups of columns [6]:

| Column group | Purpose | Example |
|---|---|---|
| Dimension keys | link to dimensions; set dimensionality | `OrderDate_Date_FK`, `Product_FK` |
| Attributes | extra detail that sets the grain, such as order numbers | `SalesOrderNo`, `SalesOrderLineNo` |
| Measures | numeric values to summarize | `Quantity`, `SalesAmount` |
| Audit attributes (optional) | who or what loaded the row and when | `AuditCreatedDate` |

Microsoft's Fabric fact table example has no primary key, because the set of dimension keys and attributes already identifies a row [6]. It also notes "it's an unusual fact table that doesn't include at least one date dimension key" [6].

### Know your measure types

Not every number can be summed. This decides how you write measures later [6].

| Type | Can be summed across | Example |
|---|---|---|
| Additive | all dimensions | quantity, revenue in one currency |
| Semi-additive | some dimensions only | stock balance (not across time), revenue with a currency key (not across currencies) |
| Non-additive | no dimension | temperature, unit price, ratios |

Microsoft recommends storing the parts of a ratio instead of the ratio itself, for example a discount amount instead of a discount percentage [6]. Then a measure can compute the ratio correctly at any level.

### Pick the fact table type

Microsoft's Fabric series describes three types [6]:

- **Transaction facts** store events at the lowest grain and rarely change. A sales line table is the typical case.
- **Periodic snapshot facts** store measurements at set intervals, such as end-of-day stock per product. Their measures are semi-additive.
- **Accumulating snapshot facts** track a process through milestones, such as order, ship and deliver, and are updated as each milestone happens.

A fourth pattern is the **factless fact table**, which has only dimension keys. It records events such as attendance, which you count [6]. Used as a bridging table between two dimensions, it is Microsoft's recommended way to model many-to-many relationships, for example salespeople assigned to several regions [1].

### Degenerate dimensions

Order numbers are a special case. They are needed for filtering but have no attributes of their own. Microsoft calls them *degenerate dimensions* and allows them to stay in the fact table as an exception to the "don't mix" rule [1].

## Step 3: Design the dimension tables

A dimension table typically has [7]:

- **A surrogate key**, a single-column unique identifier generated in the warehouse.
- **One or more natural keys**, the IDs from the source system.
- **Attributes**, mostly text, used to filter and group.
- **Optional foreign keys** to other dimensions, history tracking columns and audit columns.

### Use surrogate keys

Microsoft recommends a surrogate key "even when a natural key … seems an acceptable candidate" [7]. Surrogate keys protect the model from source changes, let you combine sources with clashing IDs, turn multi-column natural keys into one column, make history tracking possible and keep the fact table narrow when you use the smallest fitting integer type [7]. Don't give the key values meaning. The one exception is the date key [7].

In a Power BI model without a warehouse, Microsoft shows how to add a surrogate key in Power Query: add an index column to the dimension query, merge it into the fact query and load both [1].

### Denormalize, with few exceptions

Dimensions should almost always be denormalized: category and subcategory live as columns in the product table, not in separate tables [7]. The extra storage is small compared with the gain in speed and usability [7]. A [snowflake schema](https://www.m365.fm/entity/snowflake-schema/) of `Product`, `Subcategory` and `Category` tables means more tables to load, longer filter paths and a busier **Data** pane, and a Power BI hierarchy cannot span more than one table [1]. Microsoft's summary: "Generally, the benefits of a single model table outweigh the benefits of multiple model tables" [1].

Keep a snowflake in the warehouse only for good reasons, such as linking a higher-grain fact (targets by subcategory) or tracking history at a higher level. Then deliver a denormalized view or table to the semantic model [7].

### Add special members

Insert rows for missing, unknown, not applicable and error cases, for example surrogate keys 0, -1, -2 and -3 [7]. When a fact row arrives with a product code that is not in the product dimension, the ETL assigns -1 (unknown) instead of dropping the row or leaving the key empty. Fact keys stay `NOT NULL` [6].

### Build a proper date dimension

The date dimension is the most common dimension [1][7]. Microsoft's Fabric guidance [7]:

- One row per date. No time of day; if you need time, add a separate time dimension and two keys in the fact table.
- The surrogate key is an integer in `YYYYMMDD` format. This is the one key that may carry meaning.
- Include year, quarter, month, sort columns such as `MonthNumberInYear`, fiscal periods, week of year, holiday and weekday flags and relative offsets such as `RelativeMonthOffset`.
- Cover every date used by any fact table, plus future dates for budgets and forecasts.

For Import models, Microsoft also recommends disabling **Auto date/time** in Power BI Desktop, because it "creates hidden auto date/time tables for each date column in the model" that increase model size [4]. With your own date table, you don't need them. Mark it as a date table if you use classic DAX time intelligence; with the recommended calendar-based time intelligence (still a preview as of December 2026), marking is generally not needed [9].

## Step 4: Relationships that keep the numbers right

Relationships are where good table design turns into correct totals. [Model relationships](https://www.m365.fm/entity/power-bi-relationships/) in Power BI have a cardinality, a cross filter direction and an active flag [2].

### Cardinality: one-to-many from dimension to fact

| Cardinality | Meaning | Use in a star |
|---|---|---|
| One-to-many (or many-to-one) | one side unique, many side may repeat | the normal case: dimension to fact |
| One-to-one | both sides unique | rare; Microsoft says it "likely represents a suboptimal model design" [2] |
| Many-to-many | both sides may repeat | rare; prefer a bridging table between dimensions [1][3] |

Two rules protect you:

- **The one side must be unique.** In Import, a refresh that loads duplicates into a one-side column fails completely [2]. In Direct Lake, queries fail when duplicates are found [8].
- **Data types must match.** Direct Lake requires the related columns to have the same data type [8]. Integer surrogate keys on both sides are the safest choice. Direct Lake does not support GUID columns at all; they must be converted [8].

### Watch the blank row

Relationships "don't enforce data integrity" [2]. When a fact key has no match in the dimension, Power BI adds a blank virtual row to the dimension. Microsoft calls these "effectively unknown members" that "represent referential integrity violations" [2]. A visual then shows a "(Blank)" category with real sales. Fix it at the source or with the special members described above; don't hide it with a filter.

### Single direction by default

A single cross filter direction means filters flow from the dimension to the fact. **Both** lets filters flow back. Microsoft's guidance is to minimize bidirectional relationships, because they "can negatively impact on model query performance, and possibly deliver confusing experiences for your report users" [3]. They can also create ambiguous filter paths [2].

Microsoft names three cases where bidirectional filtering seems needed and gives alternatives [3]:

| Requirement | Instead of a bidirectional relationship |
|---|---|
| Slicer shows only items with data | add a visual-level filter on the slicer, using a measure with the "is not blank" condition |
| Analysis from one dimension to another, such as customer countries that bought a product | turn on both directions inside one measure with `CROSSFILTER(..., BOTH)` |
| Many-to-many between two dimensions | a bridging table; here at least one bidirectional relationship is required |

One-to-one relationships are always bidirectional; that is one more reason to avoid them [3].

### Role-playing dimensions

A fact table can reference the same dimension several times, such as order date and ship date [6]. Power BI allows only one active relationship between two tables. The others are inactive and only work inside measures with `USERELATIONSHIP` [1][2]. Microsoft recommends a separate dimension table per role, such as `Date`, `Ship Date` and `Delivery Date`, with self-describing column names such as `Ship Year` [1]. The extra storage is "rarely a concern" [1]. Use inactive relationships only when no visual needs to filter by two roles at once [2].

### Where to set this up in Power BI Desktop

In **Model view**, the relationship line shows the cardinality as 1 and * at the ends, arrowheads for the filter direction, a solid line when active and a dashed line when inactive [2]. Double-click a line to edit its properties.

## Where to build the star in Fabric

The star can be built in several places. In Fabric the location matters, because it decides which storage modes can use it.

| Location | Tool | Fits | Notes |
|---|---|---|---|
| Fabric warehouse | T-SQL tables, stored procedures | enterprise models, Direct Lake and Import | Microsoft's recommended prerequisite for enterprise semantic models [5]; foreign keys exist but are not enforced [7] |
| Fabric lakehouse | Spark notebooks, Dataflows Gen2, pipelines | lake-centric teams, Direct Lake | Delta tables are read directly by Direct Lake |
| Semantic model | Power Query in Import mode | self-service, small models | cannot manage history [5] |

The [Fabric warehouse](https://www.m365.fm/entity/fabric-warehouse/) has one quirk worth knowing: it supports foreign key constraints, but doesn't enforce them [7]. Your ETL must test integrity. Create the foreign keys anyway, because tools like Power BI Desktop can use them to detect relationships [7]. For the choice between the two engines, see [unit 4 on lakehouse vs warehouse](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-lakehouse-vs-warehouse/). For low-code shaping, see [unit 9 on Dataflows Gen2](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-dataflows-gen2/).

### History needs an upstream build

Slowly changing dimensions (SCD) decide what happens when a dimension attribute changes [1][7]:

- **Type 1** overwrites the value. Use it for most attributes, such as email or customer name. Past sales then roll up to the new value [7].
- **Type 2** adds a new version row with validity dates and a current flag. Use it only for attributes whose history matters, such as the sales region of a salesperson [7].

Microsoft is explicit: a Power BI model "uses Power Query, and so it can't produce this result", although it can load a type 2 dimension that a warehouse already built [1]. For type 2 members, include a label that names the version, for example "salesperson (Australia)" [7]. If an attribute changes often, Microsoft suggests moving it into the fact table instead [7].

### Junk dimensions

Many tiny flags, such as order status or payment type, can be combined into one *junk dimension*, built as all combinations of the values with one surrogate key. This reduces model size and **Data** pane clutter [1].

## Worked example: from a flat export to a star

*Illustrative example.* A distributor's ERP exports a CSV with 40 columns and 60 million rows: order number, line number, order date, ship date, customer number, customer name, city, country, segment, product code, product name, subcategory, category, color, unit price, quantity, discount percent, sales rep and region. Reports are slow, and totals by category don't match finance.

**1. Grain.** One row per sales order line.

**2. Fact table `f_Sales`.** Keys: `OrderDate_FK`, `ShipDate_FK` (integers in `YYYYMMDD` format), `Customer_FK`, `Product_FK`, `SalesRep_FK`. Attributes: order number and line number (degenerate dimension). Measures: `Quantity`, `SalesAmount` (quantity times unit price) and `DiscountAmount` (computed from the percentage, so it stays additive [6]). Unit price is non-additive and is never summed.

**3. Dimensions.** `d_Customer` (city, country and segment as columns, not a separate geography table), `d_Product` (subcategory and category flattened into the product table), `d_SalesRep` with region as an SCD type 2 attribute because finance reports by historical region, and one `d_Date` generated for 2015 to 2030.

**4. Special members.** 1,200 fact rows have product codes missing in the product master. The load assigns `Product_FK = -1` (Unknown). The "(Blank)" category disappears from the report, and an "Unknown" row shows the gap honestly [7].

**5. Build location.** The team uses a Fabric warehouse and T-SQL procedures, because SCD type 2 needs an upstream build [1][5].

**6. Semantic model.** Direct Lake on OneLake, with `d_OrderDate` and `d_ShipDate` built in the warehouse from `d_Date` (role-playing by separate tables [1]; fiscal periods are columns in both), all relationships one-to-many and single direction. The "only show products with sales" slicer uses a visual-level filter instead of a bidirectional relationship [3].

**Result.** The finance mismatch had two causes: sales reps who changed region and orphan product codes. Both are now visible and correct. The model also lost columns no report used, which is the first and simplest data reduction step [4].

## Star schema quality checklist

Use this before you publish a model.

- [ ] Every fact table has a one-sentence grain statement.
- [ ] No table mixes facts and descriptive attributes, except degenerate dimensions.
- [ ] Every relationship is one-to-many from a dimension to a fact.
- [ ] Every one-side key is unique and has the same data type as the many side.
- [ ] No visual shows a "(Blank)" member caused by missing keys.
- [ ] Bidirectional relationships exist only for bridging tables, each with a written reason.
- [ ] There is one marked date table; Auto date/time is off for Import models [4].
- [ ] Role-playing dates use separate, clearly named tables or documented inactive relationships.
- [ ] Unused columns are removed [4].
- [ ] History requirements are written down and built upstream if needed.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Importing one flat table | big model, slow visuals, hard measures | split into facts and dimensions |
| Natural text keys such as product names | a typo or extra space breaks the match | integer surrogate keys [7] |
| Bidirectional filters "to make the slicer work" | slower queries, confusing slicers, ambiguous paths [2][3] | visual-level filter or `CROSSFILTER` in a measure |
| Snowflaked product, subcategory and category tables in the model | longer filter chains, no cross-table hierarchy [1] | flatten into one product table |
| Mixing daily actuals and monthly budget in one table | double counting, wrong totals | two fact tables at their own grain |
| Calculated columns for every derived attribute | less efficient compression in Import [4], limited in Direct Lake [8] | create columns in Power Query, the warehouse or the lakehouse |
| Expecting history from Power Query | past sales move with the current value | SCD type 2 in the warehouse [1] |

## What the unit video gets right, and what to check

The video for this unit, "Power BI Data Modeling: Star Schema, DAX and Relationships", makes the same core points as Microsoft: a lean fact table with dimensions around it, one-to-many relationships from dimension to fact, surrogate keys instead of natural keys, single-direction filters, and `CROSSFILTER` or `TREATAS` in a measure when you really need more. It also recommends moving calculated columns into Power Query, which matches Microsoft's data reduction guidance [4]. A few points need context:

- **"Premium capacity".** The video talks about Power BI Premium capacity costs. Premium per-capacity P SKUs are being retired; new deployments use Fabric F SKUs, as of December 2026 [8]. The cost logic is the same.
- **GUID surrogate keys.** The video suggests numeric or GUID IDs. Prefer the smallest fitting integer [7]; Direct Lake does not support GUID columns [8].
- **The 10,000 dollar example.** The video says 200 analysts losing five minutes a day over 260 working days cost about 10,000 dollars a year. That is 4,333 hours, so 10,000 dollars implies about 2.30 dollars per hour. At realistic wages the waste is far higher. Treat the number as an illustration and do your own math.
- **Refresh claims.** Statements such as "refresh under three minutes" and the 12-hour to 45-minute case are anecdotes from the video, not Microsoft benchmarks.

## Limits to know (as of December 2026)

- Power BI hierarchies cannot span several tables [1].
- Only one active relationship can exist between two tables [2].
- Relationships do not enforce referential integrity; Fabric warehouse foreign keys are not enforced either [2][7].
- Direct Lake: related columns must have the same data type, one-side columns must be unique, and GUID and binary types are not supported [8].
- Calculated columns on Direct Lake on OneLake are preview and user context only; Direct Lake on SQL has none [8].

## FAQ

### What is a star schema in Power BI?

A model design with fact tables that store events and dimension tables that describe them, linked by one-to-many relationships from each dimension to the fact. Dimensions filter and group, facts are summarized [1].

### What is the difference between a fact table and a dimension table?

A fact table records events or measurements, has many rows and few columns, and holds keys plus numbers. A dimension table describes entities such as products or customers, has fewer rows and many descriptive columns [1][6][7].

### Is a star schema better than a snowflake schema for Power BI?

Usually yes. Microsoft says "the benefits of a single model table outweigh the benefits of multiple model tables" for a dimension, because a snowflake means more tables, longer filter chains and no hierarchy across tables [1]. A snowflake can still make sense in the warehouse.

### Should I use bidirectional relationships in Power BI?

Only when needed, for example with a bridging table for many-to-many dimensions. For slicers and dimension-to-dimension analysis, Microsoft recommends a visual-level filter or `CROSSFILTER` inside a measure [3].

### Do I need surrogate keys in Power BI?

You need a single unique column on the one side of each relationship. Microsoft recommends surrogate keys even when a natural key looks usable, because they isolate the model from source changes and support history tracking [7]. You can add them in Power Query if there is no warehouse [1].

### Does a star schema matter with Direct Lake?

Even more. Direct Lake reads the Delta tables as they are and can't use Power Query to reshape them. Build the star in the warehouse or lakehouse [5][8].

### Why does my Power BI visual show a (Blank) category?

Some fact rows have keys that don't exist in the dimension. Power BI adds a blank virtual row for them [2]. Fix the source or map them to an "Unknown" member.

## Conclusion and next steps

A star schema is the most reliable way to get correct and fast numbers from Power BI and Fabric. Decide the grain, keep facts narrow and dimensions wide, link them with integer surrogate keys, and let filters flow one way from dimension to fact. In Fabric, build the star upstream in a warehouse or lakehouse, especially for Direct Lake and for any history requirement.

Start this week:

1. Write a grain sentence for each fact table in your most used model.
2. Look for "(Blank)" members in your key visuals and trace the missing keys.
3. List every bidirectional relationship and replace those without a strong reason.
4. Flatten snowflaked dimensions into single tables.
5. Turn off Auto date/time in Import models and use one shared date dimension.

Next, continue with [unit 13 on DAX vs Excel formulas](https://www.m365.fm/learn/course/fabric-analytics-professional/dax-vs-excel-formulas/), where the star you built here makes measures simple. Row-level security on these dimensions follows in [unit 14](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-row-level-security/), and the model layer itself is explained in [unit 10 on semantic models](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model/). Glossary entries on m365.fm: [DAX](https://www.m365.fm/entity/dax/), [VertiPaq](https://www.m365.fm/entity/vertipaq/) and [Direct Lake](https://www.m365.fm/entity/direct-lake/). All units are on the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, Fabric, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Sources 1 to 4 and 9 were read with WebFetch on learn.microsoft.com; sources 5 to 8 from their published source files in the MicrosoftDocs/fabric-docs GitHub repository (raw.githubusercontent.com), with `ms.date` as the last updated date.

1. Understand star schema and the importance for Power BI (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/star-schema (S)
2. Model relationships in Power BI Desktop (last updated September 5, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand (S)
3. Bi-directional relationship guidance (last updated December 27, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering (S)
4. Data reduction techniques for Import modeling (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction (S)
5. Dimensional modeling in Fabric Data Warehouse (last updated April 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-overview (S)
6. Dimensional modeling in Microsoft Fabric Warehouse: Fact tables (last updated April 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-fact-tables (S)
7. Dimensional modeling in Microsoft Fabric Warehouse: Dimension tables (last updated April 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-dimension-tables (S)
8. Direct Lake overview (last updated September 2, 2026; includes the P SKU retirement note). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview (S)
9. Create date tables in Power BI Desktop (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): w3schools "Power BI Star Schema", DataCamp "Data Modeling in Power BI" tutorial, MSSQLTips "How to Create a Star Schema in Power BI Desktop" and "Star Schema Data Modeling for Power BI", Medium and dev.to beginner posts.

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 12 "Star schema modeling" ("Facts, dimensions and relationships that keep numbers right."). Video: Pka1unKvGvw "Power BI Data Modeling: Star Schema, DAX and Relationships" (13:36). English summary and chapters read; German transcript read in full. The opening of the transcript is an event advertisement and was ignored.
- Video checks: core advice matches Microsoft [1][2][3][4][7]. Flagged in the article: "Premium capacity" wording (P SKUs retiring [8]); GUID surrogate keys (not supported by Direct Lake [8], integers preferred [7]); the 10,000 dollar math (200 x 5 min x 260 days = 260,000 minutes = about 4,333 hours, which implies about 2.30 dollars per hour); refresh time claims are anecdotes. The video's claim that unnecessary columns increase memory "exponentially" is not repeated.
- Boundaries: DAX row and filter context (video chapter 8) is left to unit 13; storage modes to unit 11; semantic model basics to unit 10; RLS to unit 14.
- Microsoft's Fabric dimension table page [7] says Direct Lake doesn't support calculated columns; the Direct Lake overview [8] shows preview support on Direct Lake on OneLake. Noted in the text.
- Our recommendation, not from a source: the four-step order, the quality checklist, the common mistakes table, the worked example (illustrative).
- WebFetch returned stored copies for sources 1 to 4 (retrieved between November 22 and December 6, 2026); dates as shown on the pages.

## Review log

### Round 1: draft 2026-12-08

- Draft written from 8 Microsoft Learn sources opened today, the English video summary and the German transcript. No pre-written source article existed for this course (addendum of 2026-12-08).
- Competitive analysis based on one web search on 2026-12-08.
- Internal links: course page (3x), units 11 (previous), 13 (next, 3x), 4, 9, 10, 14 (slugs from `artikel-slugs.txt`, written in parallel); entities star-schema, semantic-model, snowflake-schema, power-bi-relationships, fabric-warehouse, dax, vertipaq, direct-lake, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,268.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked the Fabric dimensional modeling pages (April 6, 2025) and the Direct Lake overview (September 2, 2026) from fabric-docs, and the model relationships page with WebFetch. Quotes and rules confirmed (prerequisite for enterprise models, unenforced foreign keys, special members, `YYYYMMDD` date key, refresh failure on one-side duplicates, blank virtual row, GUID and binary unsupported in Direct Lake, calculated columns preview on OneLake only). Consistent with the Direct Lake and semantic model units.
- No corrections needed.
- Word count (`wc -w`, H1 to end of conclusion): 4,268.
- No exam codes, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent: the short answer before the first H2 defines facts, dimensions and relationship rules. Keyword in H1, intro and H2s; meta title count corrected to 56, description 152; FAQ 7; course page 2x (Round 1 note said 3x); previous (unit 11) and next (unit 13) links correct.
- Expert fixes in the worked example: `UnitPrice` replaced by an additive `SalesAmount` (unit price is non-additive, as the article itself says); the role-playing date tables now match the fact keys (order and ship date, built in the warehouse because Direct Lake tables cannot be copied in the model), fiscal periods are columns, not a role.
- Overlap: the Direct Lake unit no longer repeats the outdated calculated-column note; this unit keeps it.
- Word count (`wc -w`, H1 to end of conclusion): 4,288.
- No exam codes, no em dashes, no YouTube links.

### Round A addendum: date table 2026-12-08

- Added one sentence to "Build a proper date dimension": marking is required for classic time intelligence and generally not needed with calendar-based time intelligence, which Microsoft calls recommended but still labels preview. New source [9] (model-date-tables, opened with WebFetch; preview status from the desktop-time-intelligence page). Consistent with the Power BI Reporting Professional unit power-bi-star-schema.
- Word count (`wc -w`, H1 to end of conclusion): 4,320.
