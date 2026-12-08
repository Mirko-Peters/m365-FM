# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power BI Relationships: Cardinality, Direction, Fixes (53 characters) |
| Meta description | How Power BI relationships move filters, which cardinality and cross filter direction to pick, and how to fix numbers that look wrong in a report. (146 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-relationships/` |
| Main keyword | Power BI relationships |
| Search intent | Practical and diagnostic: "How do relationships work in Power BI, which settings should I choose, and why does my visual show the same number in every row?" Audience: report authors in Power BI Desktop who build or inherit a model |
| Secondary keywords | Power BI cardinality, cross filter direction, one-to-many relationship Power BI, many-to-many relationship Power BI, inactive relationship USERELATIONSHIP, bidirectional filter Power BI, ambiguous path Power BI, blank row Power BI, Power BI relationship troubleshooting, manage relationships Power BI Desktop |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,580 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Power BI relationships cardinality cross filter direction". Page one is Microsoft Learn ("Model relationships in Power BI Desktop", "Create and manage relationships"), Microsoft Learn training modules, W3Schools "Power BI Cardinality", tutorial sites such as GUVI and community forum threads.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn "Model relationships in Power BI Desktop" | complete reference: cardinality, direction, regular and limited relationships, ambiguity rules | long, abstract, no symptom-first path for a report author |
| Microsoft Learn "Create and manage relationships" | ribbon paths, autodetect, editor dialog | little on why numbers go wrong |
| Microsoft Learn training modules | short lessons with screenshots | do not cover limited relationships, blank rows or troubleshooting |
| W3Schools, GUVI and similar tutorials | simple definitions of cardinality | no worked examples, no troubleshooting, nothing on inactive relationships or ambiguity |
| Community threads | real error messages | fragmented, often version-specific |

**Gaps this article fills:** Most pages explain the settings. Few start from the symptom a report author sees ("same total in every row", "a (Blank) item in my slicer", "ambiguous path"). This article explains how a filter travels, how to read Model view, which settings to pick and why, and then gives a symptom table, a ten-step checklist and two worked examples. Table design (facts, dimensions, grain, surrogate keys) belongs to the previous unit on the star schema and is only referenced here.

---

# Power BI Relationships: Cardinality, Filter Direction and Why Your Numbers Look Wrong

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A Power BI relationship is a filter path between two tables, based on one column in each. It "propagates filters applied on the column of one model table to a different model table" [1]. Each relationship has a cardinality (which side holds unique values), a cross filter direction (which way filters flow) and an active flag. Use one-to-many with a single direction from dimension to fact as your default. When a visual shows the same number in every row, a missing or non-propagating relationship is the usual cause [3].

> **Key takeaways**
> - A relationship does not join or copy data. It only carries filters from one table to another, and several filters on one table always combine with AND [1].
> - Four cardinality types exist. One-to-many is the workhorse; one-to-one and many-to-many are exceptions with costs [1][6][7].
> - Single direction is the default and the safe choice. Microsoft advises keeping bidirectional relationships to a minimum [4].
> - Only one active path may exist between two tables. Other relationships stay inactive (dashed) and work only inside a measure with USERELATIONSHIP [1][5][8].
> - Relationships "don't enforce data integrity" [1]. Unmatched keys show up as a (Blank) row, and a duplicate on the one side makes the whole refresh fail [1].
> - Microsoft's ten-step checklist solves most "wrong number" cases. Start by turning the visual into a table [3].

> **About this unit:** This is unit 7 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit built the [star schema in Power BI](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-star-schema/). This unit connects its tables correctly. The next unit starts writing measures in [DAX for beginners](https://www.m365.fm/learn/course/power-bi-reporting-professional/dax-for-beginners/).

## What a relationship really does

The video for this unit, "Power BI Relationships: Why Your Numbers Look Wrong", opens with a familiar scene: five tables loaded, a chart built, and every row shows the same number. The data is fine. The tables simply do not talk to each other.

A [model relationship](https://www.m365.fm/entity/power-bi-relationships/) runs over one column in each table and lets a filter on one table reach the other. A relationship does not merge tables, does not copy columns and does not check your data [1].

Microsoft's own tutorial model has four tables: Category, Product, Year and Sales [1]. Category relates to Product, Product relates to Sales, and Year relates to Sales. Now follow a filter:

1. You select category **Cat-A** in a slicer.
2. The filter travels from Category to Product. Two products belong to Cat-A.
3. It travels on from Product to Sales. Sales is reduced to the rows for those two products. The quantity is **14 units** [1].
4. You also select year **CY2018**. That filter travels from Year to Sales.
5. Sales now keeps only rows that meet both conditions. One row is left, and the result is **11 units** [1].

The rule behind step 5 is short: "When multiple filters are applied to a table (like the Sales table in this example), it's always an AND operation" [1]. That is why one more slicer can cut a number much more than you expect, and why an empty visual sometimes just means two filters contradict each other.

Paths are "deterministic" [1]. If a number surprises you, the model did what it was told. Read what it was told.

Some tables have no relationship on purpose, such as the table a what-if parameter creates. Disconnected tables "aren't intended to propagate filters to other model tables" [1]. If such a table filters nothing, that is correct.

## Reading Model view in one minute

Open **Model view** in Power BI Desktop. Every line between two tables is a relationship, and its markings tell you almost everything [2][3].

| What you see | What it means |
|---|---|
| **1** at one end, **\*** at the other | One-to-many cardinality; the 1 side holds unique values |
| One arrowhead on the line | Single cross filter direction; filters flow the way the arrow points |
| Two arrowheads | Both directions (bidirectional) |
| Solid line | Active relationship |
| Dashed line | Inactive relationship; used only when a measure activates it |
| Hovering or selecting the line | Highlights the two related columns |

Hover over every line once to confirm the related columns; a ProductID related to a CustomerID looks normal from a distance [3]. And check that arrowheads point from each dimension toward the fact table.

## Create and edit relationships in Power BI Desktop

### Autodetect on load

When you load two or more tables at the same time, Power BI Desktop "attempts to find and create relationships for you" [2]. It looks at column names. "If Power BI Desktop can't determine with a high level of confidence there's a match, it doesn't create the relationship" [2]. So a missing line after loading is not a bug. It means your key columns have different names, such as `ProdID` and `Product Key`.

Three settings under **File > Options and settings > Options > Data Load** control this: "Import relationships from data sources on first load" (on by default), "Update or delete relationships when refreshing data" (off by default) and "Autodetect new relationships after data is loaded" [2].

Our recommendation: use autodetect while prototyping, then check every relationship it created. It can pick the wrong column when tables share a generic name such as `ID`.

### Create a relationship manually

You have three ways [2]:

1. **Ribbon:** On the **Modeling** tab, select **Manage relationships > New**. Pick the first table and its column, then the second table and its column, then **OK**.
2. **Drag and drop:** In Model view, drag a column from one table onto the matching column in the other table.
3. **Autodetect on demand:** **Modeling > Manage relationships > Autodetect**.

### Edit a relationship

Double-click a line in Model view, or right-click it and choose **Properties**, to open the relationship editor [2]. The page dated October 2025 also documents a **Relationship pane** in Model view as a preview feature [2]; check your Desktop version.

In the editor you set the cardinality, the cross filter direction and **Make this relationship active**. To switch which of two relationships is active, "you must first set the current relationship as inactive and then set the relationship you want to be active" [2].

To delete, select one or more lines and press Delete. "You can't undo the delete action" [2]. If you are unsure, make the relationship inactive first and test.

### The first error you will see

The first error most authors hit reads: *One of the columns must have unique values* [2]. It means neither column qualifies as a one side. Microsoft gives two clean fixes [2]:

- Use **Remove Duplicates** in Power Query, if the duplicates are truly wrong.
- Add an intermediary table with the distinct key values, and relate it to both tables.

Be careful with the first: duplicate keys often have a reason. Power Query itself is covered in [unit 2 on Power Query](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-query-explained/).

## Cardinality: which side is unique

[Cardinality](https://www.m365.fm/entity/cardinality/) answers one question: how often can a key value appear on each side? "The 'one' side means the column contains unique values; the 'many' side means the column can contain duplicate values" [1].

| Cardinality | Meaning | When to use |
|---|---|---|
| One-to-many (1:\*) | One side unique, many side repeats | Almost always: dimension to fact |
| Many-to-one (\*:1) | The same link seen from the other table | Same as above; only the reading order differs |
| One-to-one (1:1) | Both sides unique | Rarely; usually a sign the tables should be merged [7] |
| Many-to-many (\*:\*) | Both sides may repeat | Specific cases such as higher-grain targets; deliberate choice only [6] |

One-to-many and many-to-one are the same relationship. A Product table has one row per product. A Sales table repeats each ProductID once per sale. Read from Product, the link is one-to-many. Read from Sales, it is many-to-one.

### How Power BI guesses cardinality

Desktop "automatically detects and sets the cardinality type" by checking which columns contain unique values, and "sometimes, however, Power BI Desktop can get it wrong" [1]. A typical trap: a column that should allow duplicates holds only unique values in your small test extract, so Desktop makes it a one side. Then the real data arrives.

That breakage is total: "If a data refresh operation attempts to load duplicate values into a 'one' side column, the entire data refresh will fail" [1]. In DirectQuery there is no refresh to fail. Instead, Microsoft lists duplicates on the one side of a relationship between two DirectQuery tables as a reason for results that "aren't correct" [3]. Both are good reasons to set cardinality on purpose, not by luck.

### Why one-to-one is a warning sign

Microsoft says a one-to-one design clutters the Data pane, limits hierarchies and can "produce unexpected results when there isn't a complete match of rows between the tables" [7]. In its example, one of three products has no category row and shows a blank category. The fix: merge the two queries in Power Query with a left outer join, disable load of the second query and replace nulls with a token such as "[Undefined]" [7].

## Cross filter direction: single or both

The [cross filter direction](https://www.m365.fm/entity/cross-filter-direction/) decides which table may filter which. The options depend on cardinality [1]:

| Cardinality | Allowed directions |
|---|---|
| One-to-many or many-to-one | Single, Both |
| One-to-one | Both only |
| Many-to-many | Single (either way), Both |

**Single** is "the most common, default direction" [2]. Filters flow from the one side to the many side and stop. Your product list filters sales; sales do not filter the product list.

**Both** treats the two tables, "for filtering purposes, ... as if they're a single table" [2]. Filters flow in both directions. That sounds helpful, but bidirectional filtering "can impact negatively on performance" and "could result in ambiguous filter propagation paths" [1]. Microsoft's guidance is to minimize bidirectional relationships because they can also "deliver confusing experiences for your report users" [4].

The video offers a helpful picture: the unique list is the boss. It sends instructions to the transactions, and the transactions rarely need to send anything back. Leave the direction alone until a filter fails to reach a place it must reach.

### When Both is actually needed

The clearest case is Microsoft's bank example, which the video also uses [6]. Customers and accounts are many-to-many: one customer can hold several accounts, and one account can have several owners. The model uses a bridging table, AccountCustomer, between Customer and Account, and a Transaction fact table below Account.

With single direction everywhere, the filter from Customer stops at the bridge. Customer-91 and Customer-92 both show a balance of 275 [6]. After setting the Account to AccountCustomer relationship to Both, Customer-91 shows 75 and Customer-92 shows 275, with the total still 275 [6].

Microsoft's rules for this pattern are to "set *one* bi-directional relationship to allow filter propagation to continue to the fact table" and to hide the bridging table unless it holds columns users need [6].

### Alternatives to a bidirectional relationship

For the other common reasons people switch to Both, there are better tools [4]:

- **Slicer should list only items with data.** Add a visual-level filter on the slicer with a measure such as `Total Quantity` and the condition "is not blank".
- **One dimension should filter another for one calculation.** Turn on both directions only inside a measure with CROSSFILTER:

```dax
Different Countries Sold =
CALCULATE(
    DISTINCTCOUNT(Customer[Country-Region]),
    CROSSFILTER(
        Customer[CustomerCode],
        Sales[CustomerCode],
        BOTH
    )
)
```

CROSSFILTER accepts `None`, `Both`, `OneWay`, `OneWay_LeftFiltersRight` and `OneWay_RightFiltersLeft`, and it "will override any existing cross-filtering setting" [9]. It needs an existing relationship. On a many-to-many relationship, use one of the explicit `OneWay_...` values, because with plain `OneWay` "it is unclear which side is the lookup side" [9].

The [Fabric unit on star schema modeling](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-star-schema-modeling/) summarizes the same three alternatives from the platform side.

### Bidirectional filtering and row-level security

With direction Both, the extra option **Apply security filter in both directions** (the checkbox label in the relationship editor) lets the relationship also carry row-level security filters both ways [1]. Missing it is a known cause of empty visuals under RLS [3]. Security roles have their own [unit 15 on row-level security](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-row-level-security/).

## Active and inactive relationships

"There can only be one active filter propagation path between two model tables" [1]. Every additional relationship must be inactive, and it shows as a dashed line.

Why would you need two? Because one table can play several roles. A Sales table may have an order date, a ship date and a delivery date, all pointing to the same Date table. Microsoft calls this a role-playing dimension. Only one of the three relationships can be active.

You have two designs.

**Option 1: one table per role (recommended).** Microsoft recommends to "define active relationships whenever possible, especially when RLS roles are defined" [5]. In its flight example, the Airport table becomes two tables, `Departure Airport` and `Arrival Airport`, each with an active relationship [5]. A `Ship Date` copy of a small date table costs little; give its columns names such as "Ship Year".

**Option 2: inactive relationship plus a measure.** Keep one Date table, leave the extra relationships inactive and activate one inside a measure:

```dax
Orders Shipped =
CALCULATE(
    COUNTROWS(Sales)
    ,USERELATIONSHIP('Date'[Date], Sales[ShipDate])
)
```

USERELATIONSHIP "activates filter propagation for a specific relationship, but only during the evaluation of the expression" [5]. Microsoft suggests this design only when "there's no requirement for report visuals to simultaneously filter by different roles" [5].

Know the limits of option 2:

- USERELATIONSHIP works only inside functions that take a filter argument, such as CALCULATE [8].
- It "cannot be used when row level security is defined for the table in which the measure is included" [8].
- "RLS filters never propagate for inactive relationships, even when the USERELATIONSHIP DAX function is used" [5].
- Up to 10 USERELATIONSHIP calls can be nested [8].

If you are new to DAX, option 1 is the safer start. The next unit, [DAX for beginners](https://www.m365.fm/learn/course/power-bi-reporting-professional/dax-for-beginners/), explains CALCULATE and why the measure above works.

## Ambiguous paths: when Power BI cannot choose

If you add relationships freely, sooner or later two routes lead from one table to another. Microsoft documents six priority levels for choosing a path. Paths made only of one-to-many relationships win first, and "any other path" comes last [1]. Within one level, USERELATIONSHIP can add weight to a relationship; the number of relationships in a path does not matter [1]. "If Power BI detects multiple paths that have the same priority and the same weight, it returns an ambiguous path error" [1].

In daily work, you need two habits from Microsoft's troubleshooting guidance: "Delete or mark relationships as inactive to reduce ambiguity", or "bring in a table twice (with a different name the second time) to eliminate loops" [2]. Most ambiguity comes from a bidirectional relationship someone added to fix a slicer. Remove it first.

## Regular and limited relationships

This is the part of the reference page most authors skip, and it explains several odd results. A relationship is **regular** when the engine can determine the one side. "All one-to-many intra source group relationships are regular relationships" [1]. A relationship is **limited** "when there's no guaranteed 'one' side" [1]. That happens for two reasons [1]:

- The relationship uses many-to-many cardinality, "even if one or both columns contain unique values".
- The relationship crosses source groups, which only happens in composite models (for example, an Import table related to a DirectQuery table from another source).

You do not set this property. Power BI infers it [1]. The consequences matter:

| Behavior | Regular relationship | Limited relationship |
|---|---|---|
| Join semantics | Table expansion with left outer join (one-to-many) | Inner join; no table expansion [1] |
| Unmatched keys | Collected in a blank virtual row | Rows silently drop out of results [1] |
| RELATED function | Works | "can't be used to retrieve the 'one' side column values" [1] |
| Row-level security | Normal | "Enforcing RLS has topology restrictions" [1] |

The practical rule: if a visual is "missing data" and you see a many-to-many line or a composite model, suspect a limited relationship with blanks or unmatched keys [3]. Storage modes and composite models are the topic of [unit 13 on Direct Lake, Import and DirectQuery](https://www.m365.fm/learn/course/power-bi-reporting-professional/direct-lake-vs-import-directquery/).

## The (Blank) row and referential integrity

"Model relationships don't enforce data integrity" [1]. If a sale points to ProductID 999 and Product has no such row, Power BI does not reject the sale. In a regular one-to-many relationship it adds a blank virtual row to the Product table and puts the sale there [1]. Microsoft calls these rows "effectively unknown members" that "represent referential integrity violations" [1].

In a report, it looks like this: a slicer or a chart axis shows a "(Blank)" item, but your source has no blank product names. The sales amount next to it is real money that belongs to some product you cannot see. Microsoft lists the causes [3]:

- In a regular relationship, the many side contains values that are not stored on the one side.
- In a regular one-to-one relationship, related columns contain blanks.
- An inactive relationship's many side stores blanks or unmatched values.

Do not hide the (Blank) item with a filter. The [star schema unit](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-star-schema/) shows how to add "unknown" members to a dimension. The real fix belongs in the source or in Power Query.

### Assume referential integrity in DirectQuery

For DirectQuery models there is one more property. **Assume referential integrity** is "available only for one-to-many and one-to-one relationships between two DirectQuery storage mode tables that belong to the same source group", and only when the many side has no NULL values [1]. When on, the queries sent to the source use "an INNER JOIN rather than an OUTER JOIN", which is usually faster [1].

Microsoft says to "always enable this property when a database foreign key constraint exists between the two tables" [1]. Without that guarantee, the inner join drops unmatched rows and can cause "an understatement of the sales results" [1].

## Matching data types and the date trap

"The data type for both the 'from' and 'to' column of the relationship should be the same" [1]. Power BI does not always stop you. You can relate a text column to a whole number column, "but filters won't find any matches to propagate filters" [3]. The result is an empty visual or the same total everywhere.

Dates have a special trap. The engine "only uses DateTime data types"; Date is a formatting construct [1]. Two dates that look identical can differ in a hidden time part, such as 14:37. Formatting the column as Date does not remove it. Change the data type in Power Query Editor so the time is removed during load [1].

One more rule: "It's not possible to relate a column to a different column in the same table" [1]. A parent-child hierarchy, such as employee and manager in one table, needs the DAX parent-child functions, not a relationship [1].

## Troubleshooting: from symptom to cause

Start with the symptom. Microsoft's troubleshooting guide maps them as follows [3]:

| Symptom in the report | Likely relationship causes |
|---|---|
| Same value in every row or group | Relationship missing, inactive or pointing the wrong way |
| Visual shows nothing | Model not loaded; no data in the filter context; RLS enforced; filters not propagating; RLS needs a bidirectional setting |
| Numbers shown but wrong | Wrong columns related; wrong measure logic; data not refreshed; duplicates on the one side between DirectQuery tables |
| (Blank) item that does not exist in the source | Unmatched keys on the many side of a regular relationship |
| Rows missing | Unexpected filters; RLS; limited relationship with blanks or unmatched keys; assume referential integrity with bad data |
| RLS not applied correctly | Filters not propagating; bidirectional RLS filtering not enabled |

Then work through Microsoft's checklist in order [3]:

1. Switch the visual to a table or matrix, or open **See Data**. You need to see the rows.
2. If the result is empty, open Table view and confirm the tables have rows.
3. Switch to Model view.
4. Check that a relationship exists between the tables involved.
5. Check cardinality. A many side that currently holds unique values may have been set as a one side.
6. Check the relationship is active (solid line).
7. Check the arrowheads allow the filter to reach the table you summarize.
8. Hover over the line and check the right columns are related.
9. Check both columns have the same data type.
10. In Table view, check that matching values exist on both sides.

Step 1 matters most: a table shows a repeated value or a (Blank) row at once.

## Worked example 1: the same number in every row

A report author loads four tables from a sales export: Sales, Product, Store and Date. A bar chart of Sales Amount by Store Region shows 1.2 million for every region.

1. **Turn the chart into a table.** Every row shows 1.2 million, the grand total: a missing or non-propagating relationship [3].
2. **Open Model view.** Store has no line to Sales. Autodetect skipped it because the key is `StoreKey` in Store and `Store_ID` in Sales.
3. **Create it** with **Modeling > Manage relationships > New**, one-to-many, single direction.
4. **Still wrong:** the values do not split by region. The columns are correct, but `StoreKey` is a whole number and `Store_ID` is text with leading zeros, such as "0042" [3].
5. **Fix in Power Query:** change `Store_ID` to whole number and refresh. Each region now shows its own amount.
6. **Last check:** a "(Blank)" region with 3,400 in sales appears. Two sales rows refer to a store missing from the Store export. That goes to the source owner; do not filter it out.

With the checklist this takes minutes, not an afternoon of rewriting measures that were never the problem.

## Worked example 2: monthly targets at a higher grain

Sales are stored per day and product. Targets arrive from finance per month and product category. Can you relate them?

- **Date:** a one-to-many relationship from Date to Target works if Target stores the first day of each month, for example January 1 for January [6].
- **Category:** Category is not unique in the Product table, because many products share a category. Microsoft's guidance is a many-to-many relationship from Product to Target that "should propagate filters in a single direction, from the dimension table to the fact table" [6].

Then protect the numbers with measure logic. If someone puts Product or Day on a visual, the target must not be repeated or split. Microsoft's measure returns BLANK when it sees ISFILTERED on a lower-level column such as Product or Color, and it advises to "hide summarizable fact table columns", so only the measure can summarize targets [6]. Remember that this many-to-many relationship is limited: unmatched categories drop out instead of appearing as (Blank) [1]. Check category spellings match before you trust the totals.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Accepting every autodetected relationship | Wrong columns related, especially generic names like `ID` | Hover every line and confirm the columns [3] |
| Setting Both to make a slicer behave | Slower model, ambiguous paths, confusing filters | Visual-level "is not blank" filter on the slicer [4] |
| Filtering out (Blank) | Hides real revenue that belongs to unknown keys | Fix keys in source or add an "Unknown" member [1] |
| Inactive relationships plus RLS | Security filters do not reach the fact table | Duplicate the role-playing dimension [5] |

## Limits to know (as of December 2026)

- Limited relationships (many-to-many or cross source group) drop unmatched rows, do not support RELATED and restrict RLS [1].
- USERELATIONSHIP cannot be used when RLS is defined for the measure's table, and RLS never travels over inactive relationships [5][8].
- CROSSFILTER is not supported in DirectQuery mode inside calculated columns or RLS rules [9].
- The relationship Properties pane in Model view was documented as a preview feature on the October 2025 page [2]. Check the current state in your Desktop version.

## FAQ

### What is a relationship in Power BI?

A filter path between two tables based on one column in each, so a slicer on Product can reduce Sales. It does not merge tables or check data quality [1].

### Which cardinality should I use in Power BI?

One-to-many from a dimension (unique keys) to a fact table (repeated keys) for almost every relationship. Use many-to-many only for specific patterns such as higher-grain targets, and avoid one-to-one by merging tables [1][6][7].

### Should I set cross filter direction to both?

Usually not. Single direction is the default and keeps models fast and predictable. Use Both on one relationship of a many-to-many bridging table, or use CROSSFILTER inside a single measure [4][6][9].

### Why does my Power BI visual show the same value for every row?

The tables are not related, or the relationship is inactive, points the wrong way or relates columns with different data types. Turn the visual into a table and follow the ten-step checklist above [3].

### Why is there a (Blank) value in my slicer when my data has no blanks?

The fact table contains keys that do not exist in the dimension table. Power BI collects those rows in a blank virtual row. Fix the missing keys at the source [1][3].

### How do I use an inactive relationship in Power BI?

Write a measure that wraps your calculation in CALCULATE with USERELATIONSHIP, as shown above. If users must filter by two date roles at once, duplicate the date table instead [5][8].

## Conclusion and next steps

Relationships decide whether a correct measure shows a correct number. A relationship is a filter path, not a join. Choose one-to-many from dimension to fact, keep the direction single, and make extra paths inactive or, better, use separate role tables. When a number looks wrong, read the symptom first: repeated totals point to missing propagation, (Blank) items point to unmatched keys, and missing rows point to limited relationships or RLS.

Start with your current model:

1. Hover over every relationship in Model view to confirm the columns.
2. Remove every bidirectional setting you cannot explain.
3. For each dashed line, decide between a role table and a USERELATIONSHIP measure.
4. Hunt for (Blank) with a table visual per dimension.
5. Check key data types on both sides.

Next, continue with [unit 8, DAX for beginners](https://www.m365.fm/learn/course/power-bi-reporting-professional/dax-for-beginners/), where measures start using the filter paths you built here. Later, [unit 12 on report performance](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-report-performance/) shows how relationship choices affect speed. Glossary entries on m365.fm: [model relationships](https://www.m365.fm/entity/power-bi-relationships/), [cardinality](https://www.m365.fm/entity/cardinality/), [cross filter direction](https://www.m365.fm/entity/cross-filter-direction/), [star schema](https://www.m365.fm/entity/star-schema/) and [Power BI Desktop](https://www.m365.fm/entity/power-bi-desktop/). The full course is on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Power BI, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Model relationships in Power BI Desktop (last updated September 5, 2025). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/desktop-relationships-understand (S)
2. Create and manage relationships in Power BI Desktop (last updated October 1, 2025). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/desktop-create-and-manage-relationships (S)
3. Relationship troubleshooting guidance (last updated December 27, 2024). Microsoft Learn. https://learn.microsoft.com/power-bi/guidance/relationships-troubleshoot (S)
4. Bi-directional relationship guidance (last updated December 27, 2024). Microsoft Learn. https://learn.microsoft.com/power-bi/guidance/relationships-bidirectional-filtering (S)
5. Active vs inactive relationship guidance (last updated December 27, 2024). Microsoft Learn. https://learn.microsoft.com/power-bi/guidance/relationships-active-inactive (S)
6. Many-to-many relationship guidance (last updated November 26, 2025). Microsoft Learn. https://learn.microsoft.com/power-bi/guidance/relationships-many-to-many (S)
7. One-to-one relationship guidance (last updated December 27, 2024). Microsoft Learn. https://learn.microsoft.com/power-bi/guidance/relationships-one-to-one (S)
8. USERELATIONSHIP function (DAX) (last updated September 16, 2025). Microsoft Learn. https://learn.microsoft.com/dax/userelationship-function-dax (S)
9. CROSSFILTER function (DAX) (last updated December 13, 2024). Microsoft Learn. https://learn.microsoft.com/dax/crossfilter-function-dax (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): W3Schools "Power BI Cardinality", Microsoft Learn training modules "Work with relationships and cardinality" and "Configure relationships", GUVI "Understanding cardinality and cross filter direction", Fabric community forum threads on cardinality and greyed-out cross filter direction.

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 7 "Relationships" ("Cardinality and filter direction, and why numbers look wrong"). Video: T6VmYeO0o4k "Power BI Relationships: Why Your Numbers Look Wrong" (14:47; German transcript read). The video's examples (Cat-A 14 and 11 units, bank example, role-playing dates, star shape, surrogate keys, date/time trap, blank group, "same number in every row") all match Microsoft Learn [1][3][5][6]. No outdated statements found. Its star schema section overlaps unit 6 and is only referenced here.
- Boundaries: fact and dimension design, grain, surrogate keys and unknown members are in unit 6 (power-bi-star-schema) and in the Fabric article fabric-star-schema-modeling (linked once; the three bidirectional alternatives are kept short and consistent with it). RLS details belong to unit 15, storage modes and composite models to unit 13, DAX basics to unit 8.
- The relationship Properties pane: [2] (October 2025) still calls it a preview feature; status in current Desktop builds not verified. Phrased with a hedge.
- The DirectQuery duplicate behavior is taken from [3] ("results aren't correct"); [1] only states the Import refresh failure.
- Our recommendation, not from a source: the "hover every line" habit, autodetect only for prototyping, worked example 1 (illustrative numbers), the five-step closing checklist.
- Volatile: Desktop UI (Properties pane, Options paths). Recheck with each major Desktop release.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of T6VmYeO0o4k and 9 sources opened today (all Microsoft Learn, via WebFetch). No pre-written source article existed for this course; the Fabric article fabric-star-schema-modeling was read first for consistency.
- Internal links: course page (3x), units 6 (previous), 8 (next), 2, 12, 13, 15 (slugs from `artikel-slugs.txt`, written in parallel); Fabric unit fabric-star-schema-modeling (existing file); entities power-bi-relationships, cardinality, cross-filter-direction, star-schema, power-bi-desktop, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,573.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked [1], [2], [8], [9] with WebFetch: priority tiers (six), weight and ambiguity rules, cross filter options per cardinality, limited relationship behavior, assume referential integrity, DateTime trap, Data Load options, USERELATIONSHIP (RLS restriction, 10 nested) and CROSSFILTER (values, DirectQuery restriction) confirmed.
- Writer note on the relationship Properties pane: [2] (last updated October 1, 2025) still says "Editing relationships in the properties pane feature is currently in preview" with the preview switch **Relationship pane**; a web search found no GA announcement. The hedged wording stays. No corrections needed.
- Word count (`wc -w`, H1 to end of conclusion): 4,573.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer; meta 53/146 characters; 6 FAQ; course page 3x; prev/next links correct. Worked example 2 is now consistent with the budget example in unit 6.
- Clarified the what-if parameter sentence. Named the RLS option **Apply security filter in both directions** (UI label; [1] describes the property without naming it).
- Relationship Properties pane: [2] still says preview (rechecked); hedge kept. No other changes needed.
- Word count (`wc -w`, H1 to end of conclusion): 4,580.
- No exam codes, no certification names, no em dashes, no YouTube links.
