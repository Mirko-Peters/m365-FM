# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Query in Power BI: Applied Steps, M and Folding (53 characters) |
| Meta description | Power Query in Power BI explained: editor, applied steps, M, data types, merge vs append, parameters, privacy levels and query folding, with an example. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/power-query-explained/` |
| Main keyword | Power Query in Power BI |
| Search intent | Informational and how-to: "What is Power Query in Power BI, how do applied steps work, and how do I build queries that refresh fast and do not break?" Audience: report authors in Power BI Desktop, from first report to first production model |
| Secondary keywords | what is Power Query, Power Query Editor, applied steps, Power Query M, query folding, merge vs append, Power Query parameters, Power Query data types, privacy levels Power Query, Power Query best practices |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,538 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "what is Power Query in Power BI applied steps" and related phrases. Page one is Microsoft Learn ("Query overview in Power BI Desktop", "Using the Applied Steps list"), W3Schools tutorial pages on Power Query and applied steps, Corporate Finance Institute explainers, a Wikipedia entry, MSSQLTips "What is Power Query", a Data School blog post and several Medium and vendor posts.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn (Desktop query overview, applied steps) | exact UI, current names, the new editor preview | split across many pages, no order of work, little on why queries break |
| W3Schools tutorials | very simple step-by-step | no folding, no privacy levels, no parameters, no M |
| CFI and MSSQLTips explainers | good definitions, Excel angle | generic, partly older UI, no production view |
| Blog and Medium posts | personal tips | often outdated, no sources |

**Gaps this article fills:** Most results explain what Power Query is and show three clicks. Few explain what happens behind the applied steps, why the same query is fast against SQL Server and slow against a folder of CSV files, and why a query that worked on Monday fails on Friday. This article covers the editor, applied steps and the M code behind them, a practical order of steps, query folding in plain terms, data types, merge and append, parameters, privacy levels, a worked example with code and a checklist of mistakes. Dataflows, gateways and modeling have their own units in this course and are only linked.

---

# Power Query in Power BI Explained: Applied Steps, M and Query Folding

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Power Query is the data preparation engine inside Power BI Desktop. You connect to a source, clean and shape the data in the Power Query Editor, and every action is saved as a step in the **Applied steps** list [1][2]. Behind the steps, Power Query writes code in the M formula language. Your source data is never changed; Power Query only shapes its view of the data and loads the result into the model when you select **Close & Apply** [2]. Where the source supports it, Power Query sends the work back to the source as a native query, which is called query folding [4].

> **Key takeaways**
> - Each click becomes an applied step and a line of M. You can rename, reorder, insert and delete steps, and read or edit the code in the Advanced Editor [2][3].
> - Order matters. Filter early, set data types, do expensive operations like sorts last, and remove helper steps such as **Keep First Rows** before you finish [5].
> - Query folding decides speed. Databases such as SQL Server can fold; CSV and Excel files cannot [4].
> - Privacy levels can block a merge between two sources. "Ignore privacy levels" is a security decision, not a performance tweak [10].
> - Parameters make queries portable and are the base for incremental refresh, which uses the reserved names `RangeStart` and `RangeEnd` [11][12].

> **About this unit:** This is unit 2 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed [where finished reports live in Microsoft 365](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-microsoft-365-adoption/). This unit starts the build: getting and shaping data with Power Query. The next unit moves the same logic to the cloud with [Power BI dataflows](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-dataflows/).

## What Power Query is and where it runs

Microsoft defines Power Query as "a data transformation and data preparation engine. It includes a graphical interface for getting data from sources and a Power Query editor for applying transformations" [1]. The important part comes next: "Power Query transforms data but doesn't provide a single storage destination; the product or service that hosts Power Query determines where the results are loaded" [1]. In Power BI Desktop, the result lands in the semantic model. In Excel, it lands in a worksheet or the data model. In a dataflow, it lands in cloud storage.

Among the problems Microsoft says it solves, one matters most: shaping done by hand "is one-off and not repeatable" [1]. A manual clean-up in Excel is repeated every month. A Power Query step runs again on every refresh.

There are two flavors [1]:

| Flavor | Where you meet it | Notes |
|---|---|---|
| Power Query Desktop | Power BI Desktop, Excel | Runs inside the desktop app |
| Power Query Online | Power BI dataflows, Dataflow Gen2 in Fabric, Power Platform dataflows, Excel for the web | Runs in the browser |

They share the core editor and transformation experience, but "available connectors, authentication methods, destinations, and product-specific capabilities can differ by host" [1]. That matters later: some tools, such as query folding indicators, exist only in Power Query Online [4]. Microsoft says Power Query offers "connectivity to hundreds of data sources and over 350 types of data transformations" [1].

The video in this unit, "Power Query Simply Explained" (13:54), walks through the same basics in the editor. The editor's look is changing: Microsoft's Desktop page says a new Power Query experience is in preview while the legacy experience is still available [2]. If your screen looks different from the video, the steps and concepts below still apply.

## The Power Query Editor in Power BI Desktop

To open the editor, "select **Transform data** from the **Home** tab of Power BI Desktop" [2]. After a query loads, the editor shows five areas [2]:

| Area | What you do there |
|---|---|
| Ribbon | Pick transformations: remove columns, split, group by, merge, append, change type |
| Queries pane | See all queries, organize them in groups, create parameters |
| Current view | See a preview of the data after the selected step |
| Query settings | Rename the query and work with the **Applied steps** list |
| Status bar | See column and row counts, execution time and processing status |

Two facts to keep in mind from the start:

1. **The source is safe.** "The underlying data *isn't* changed. Rather, Power Query Editor adjusts and shapes its view of the data" [2]. You cannot break the source system from the editor.
2. **The preview is not the full data.** The data profiling tools look at the first 1,000 rows by default. To profile everything, select **Column profiling based on top 1000 rows** in the lower-left corner and switch to **Column profiling based on entire data set** [6].

When you are done, select **Close & Apply** from the **File** menu. "This action applies the changes and closes the editor" [2]. Power BI then runs every query against the full source and loads the result.

## Applied steps: your recipe, step by step

"Every transformation applied to your query is saved as a step in the **Applied steps** section" [2]. Think of the list as a recipe. Power BI follows it from top to bottom on every refresh.

What you can do with steps, according to Microsoft [3]:

| Action | How |
|---|---|
| Change a step's settings | Select the step settings icon, or right-click > **Edit settings** |
| Rename a step | Right-click > **Rename**, or **Properties** to add a description |
| Delete a step | Right-click > **Delete**, or select the **X** |
| Delete a step and everything after it | Right-click > **Delete until end** |
| Insert a step in the middle | Right-click > **Insert step after** |
| Move a step | Right-click > **Move before** or **Move after**, or drag and drop |
| Split a long query | Right-click the first step you don't want > **Extract Previous** |

Three habits pay off right away:

- **Rename steps.** "Removed Columns1" says nothing. "Keep sales columns" does. Microsoft's best practices call for meaningful names and descriptions for steps, queries and groups [5].
- **Be careful when you insert, move or delete steps.** Later steps refer to earlier ones by name and fail if their input disappears.
- **Select a step to time-travel.** Clicking an earlier step shows the data at that point, the fastest way to find where a column disappeared.

### The M code behind the steps

Every applied step is one line in a `let` expression in the Power Query M formula language. "The **Advanced Editor** lets you see the code that Power Query Editor is creating with each step. It also lets you create your own code" [2]. The M specification describes the language as "mostly pure, higher-order, dynamically typed, partially lazy functional language," and explains that "the `let` expression allows a set of values to be computed, assigned names, and then used in a subsequent expression that precedes the `in`" [13].

A small example. A query that reads an orders table, keeps 2024 and later, keeps four columns and sets a currency type looks like this:

```
let
    Source = Sql.Database("sql01", "SalesDB"),
    Orders = Source{[Schema = "dbo", Item = "Orders"]}[Data],
    #"Keep 2024 and later" = Table.SelectRows(Orders, each [OrderDate] >= #date(2024, 1, 1)),
    #"Keep sales columns" = Table.SelectColumns(#"Keep 2024 and later", {"OrderID", "OrderDate", "CustomerID", "Amount"}),
    #"Set types" = Table.TransformColumnTypes(#"Keep sales columns", {{"Amount", Currency.Type}})
in
    #"Set types"
```

Each line names a step and refers to the step before it. The `in` part names the step whose result is loaded. You don't need to write M from scratch to be a good report author. But you should be able to read it, because it shows you exactly which column names and values are hard-coded. That is where most refresh errors start.

## Order matters: a practical sequence for every query

Microsoft's Power Query best practices list 12 recommendations [5]. For report authors they boil down to a sequence you can apply to almost every query:

1. **Choose the right connector.** "Choose the purpose-built connector for your data source when one is available" [5]. A SQL Server connector can fold; a generic ODBC or web connector may not.
2. **Filter rows and remove columns early.** "Filter data as early as possible to reduce the number of rows that Power Query processes in later transformations" [5]. The same logic applies to columns: every column you load costs memory in the model.
3. **Set data types.** "It's crucial that you always work with the correct data types for your columns" [5]. Type-specific filters and transformations only appear when the type is right.
4. **Clean and reshape.** Trim, replace values, split columns, unpivot, fill down.
5. **Combine.** Merge (join) and append (stack) queries.
6. **Do expensive operations last.** Sorts and similar operations that need all rows should come at the end: "perform such streaming operations first, and do any more expensive operations last" [5].
7. **Remove development shortcuts.** If you used **Keep First Rows** to work on a subset, remove that step so the query "processes the full data set" [5].
8. **Document and organize.** Name steps, add descriptions, group queries into folders in the Queries pane [5]. For helper and staging queries that only feed a merge or append, right-click the query and clear **Enable load**, so they don't end up as extra tables in the model. Prefer **Reference** over **Duplicate** when a second query builds on the first: a reference reuses the steps, a duplicate copies them and drifts.

Once a report grows, **split large queries into modules** with **Extract Previous** [5] and **future-proof** your queries: "Design queries to handle expected changes in the source data so future refreshes continue to succeed" [5]. A query that selects columns by name will survive a new column in the source. A query that removes "Column7" by position will not.

## Data types: the step most people get wrong

Power Query knows Text, True/False, Decimal number, Fixed decimal number, Whole number, Percentage, Date/Time, Date, Time, Date/Time/Timezone, Duration, Binary and Any [7]. The choice is not cosmetic: text that should be a number breaks sums, and a date that stays text cannot drive a date table.

### Automatic type detection

For unstructured sources such as Excel, CSV and text files, Power Query detects types automatically. It inspects "the first 200 rows of your table" and adds two steps: **Promote column headers** and **Changed type** [7]. This is helpful and dangerous at the same time:

- If row 201 contains a text value in a column detected as a number, refresh produces errors for that row.
- The **Changed type** step lists every column by name. When the source drops or renames a column, the step fails, and with it the whole refresh.

You can control detection in **File** > **Options and settings** > **Options**, globally under **Global** > **Data load** > **Type detection** or per file under **Current file** > **Data load** [7]. The global choices are: always detect, detect according to each file's setting, or never detect [7].

A practical rule: let detection run while you explore, then replace the automatic **Changed type** step with your own, deliberate type step near the end of the query, and set only the columns you keep.

### Dates and locales

A classic problem: a CSV from a UK system has dates like 03/04/2026, and your Power BI Desktop runs with US settings. Setting the column to Date turns the 3rd of April into March 4th, or fails. Microsoft's fix is **Change type** > **Using locale**, where you pick both the data type and the locale of the source, for example English (United Kingdom) [7]. Do this for every date and decimal column from a source whose regional format differs from yours.

## Combining data: merge vs append

Two operations combine queries, and they are easy to mix up.

**Append** stacks tables on top of each other. It "creates a single table by adding the contents of one or more tables to another" [9]. Use it when you have the same kind of data split across files or periods, for example sales 2025 and sales 2026. Columns are matched by name, not position, and if one table lacks a column, the result shows null values in it [9]. So a renamed column in one file silently creates a second, half-empty column.

**Merge** joins tables side by side on a key, like a lookup. Power Query offers six join kinds [8]:

| Join kind | Keeps | Typical use |
|---|---|---|
| Left outer | All rows from the left, matching rows from the right | Add customer details to orders |
| Right outer | All rows from the right, matching rows from the left | Rarely needed; swap tables instead |
| Full outer | All rows from both | Reconcile two lists |
| Inner | Only matching rows | Keep only orders with a known customer |
| Left anti | Only rows from the left with no match | Find orders with unknown customers |
| Right anti | Only rows from the right with no match | Find customers without orders |

Both operations exist in two versions. **Merge queries** and **Append queries** change the current query. **Merge queries as new** and **Append queries as new** create a new query and leave the originals as they are [8][9]. The "as new" versions are usually cleaner, because the original queries stay reusable.

Fuzzy matching is available for text columns only [8]; check the result, because a fuzzy match is a guess.

One modeling warning: merging every lookup table into one wide fact table feels like a VLOOKUP, but in Power BI it is usually better to keep customers, products and dates as separate tables and relate them in the model. See the course unit on the [Power BI star schema](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-star-schema/).

## Query folding: why the same steps are fast or slow

Query folding is the most important performance concept in Power Query. Microsoft defines it like this: "Query folding translates supported M transformations into operations that the data source can perform. Power Query tries to run as much of the query as possible at the data source and evaluates any remaining transformations in the Power Query engine" [4].

There are three outcomes [4]:

| Outcome | At the data source | In the Power Query engine |
|---|---|---|
| Full folding | All transformations | Minimal work |
| Partial folding | Transformations that translate to the native query language | The rest |
| No folding | Only returns the source data | All transformations |

Which sources fold? "Connectors for structured data sources with query-processing capabilities, such as SQL Server and OData Feed, commonly support query folding. Sources without a query engine, such as CSV and Excel files, don't support query folding" [4].

In plain terms: with a SQL database, a filter step becomes a `WHERE` clause and only the filtered rows travel over the network. With CSV files, every row is read and then filtered on your machine or the gateway. And once a step breaks folding, every later step runs in the Power Query engine.

### How to check folding in Power BI Desktop

In Power Query Online, query folding indicators next to each step and a query plan show what folds [4]. Microsoft notes that "these features are available only in Power Query Online" [4]. In Power BI Desktop, right-click a step and use **View Native Query** where the connector supports it [4]. If you can open it and see SQL, that step folds. If the option is greyed out, it may not fold, but availability "depends on the connector" [4], so treat a greyed-out option as a hint, not proof.

A practical approach: put filters, column selections and type changes at the top, check **View Native Query** after each new step, and when folding breaks, move the step later or into a SQL view.

Incremental refresh depends on folding, as the next section shows. The full performance picture is in the course unit on [Power BI report performance](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-report-performance/).

## Parameters: make queries portable

"A parameter serves as a way to easily store and manage a value that can be reused" [11]. Typical uses for report authors are server and database names, file paths, a start date or a threshold.

Two ways to create one [11]:

- Right-click a query that returns a simple constant (a date, text or number) and select **Convert to Parameter**.
- On the **Home** tab, open **Manage Parameters** > **New Parameter**, fill in the form and select **OK**.

A parameter has a name, an optional description, a **Required** checkbox, a type, suggested values (any value, a list of values or a query) and a current value [11]. Microsoft recommends that "you always set up the data type of your parameter" [11]. You can also turn a query into a reusable custom function with **Create Function** [11], which is the tidy way to apply the same steps to many similar sources.

The most common win: a `ServerName` and `DatabaseName` pair, so switching from test to production is one change.

### Parameters and incremental refresh

Incremental refresh is the main reason every Power BI report author should understand parameters. It starts with "two Power Query date/time parameters with the reserved, case-sensitive names `RangeStart` and `RangeEnd`" [12]. You filter the date column of the large table with these parameters, then define the policy in Power BI Desktop in the **Incremental refresh and real-time data** dialog [12].

Three facts matter for authors, as of December 2026 [12]:

- The filter must be referenced manually in the filter expression; the parameters can't be used through the standard **Custom Filter** dialog.
- Query folding must combine the source step with the filter on `RangeStart` and `RangeEnd`. Without folding, refresh can become slow and "run out of resources," which defeats the purpose.
- Incremental refresh works with Pro, Premium Per User, Premium and Embedded. Pro models have a two-hour refresh limit; Premium capacity models have five hours [12].

The lesson for this unit: name the parameters exactly, keep the filter foldable and test with a small date range first.

## Privacy levels: when Power Query blocks your merge

Sooner or later, a merge between an Excel file and a database fails with a privacy error, by design. Privacy levels "classify each source as **None**, **Private**, **Organizational**, or **Public**" [10]. They control whether data from one source may be sent to another during folding.

| Level | Meaning [10] |
|---|---|
| Private | Sensitive or confidential; "can't fold into other data sources, including other private data sources" |
| Organizational | Can fold into private and other organizational sources, not into public ones |
| Public | Files, internet sources and workbook data that anyone may see |
| None | No privacy settings; "be careful setting this option" |

Microsoft's example: a workbook set to **Private** merged with a SQL Server table set to **Organizational**. "Because Private is more restrictive than Organizational, Power Query blocks the information exchange between the data sources" [10].

How to fix it properly in Power BI Desktop: open **File** > **Options and settings** > **Data source settings**, select the source, choose **Edit Permissions** and set the right privacy level [10]. Internal company sources are usually **Organizational**.

There is also an option to ignore privacy levels, called Fast Combine. Microsoft's caution is direct: it "could expose sensitive or confidential data to an unauthorized person. Don't enable Fast Combine unless you're confident that the data source doesn't contain sensitive or confidential data" [10]. Treat it as a security decision, not as a performance tweak.

## Worked example: monthly sales files plus a customer table

A sales team drops one CSV export per month into a SharePoint folder. Customer data lives in a SQL Server database. The goal is a clean sales table and a clean customer table in Power BI Desktop. This example is illustrative.

**Customers (SQL Server, folds):**

1. Connect with the SQL Server connector, not a generic one [5].
2. Choose the `dbo.Customer` table, keep only the columns the report needs, filter out test customers.
3. Check **View Native Query** on the last step. You should see one SQL statement [4].
4. Set types for the key and the date columns. Name each step.

**Sales (CSV files, no folding):**

1. Connect to the SharePoint folder and combine the files.
2. Use **Keep First Rows** with 1,000 rows while you build the steps, so the editor stays fast [5].
3. Remove columns you don't need first, then trim text, replace blanks and remove the total rows at the bottom of each file.
4. Set the date column with **Change type** > **Using locale**, because the export uses UK date format [7].
5. Replace the automatic **Changed type** step with one deliberate type step for the columns you keep [7].
6. Profile the entire data set and check column quality for errors [6].
7. Remove the **Keep First Rows** step [5].

**Combine:**

1. Use **Merge queries as new** with a left anti join from sales to customers, to list sales rows with unknown customer IDs [8]. Send that list to the data owner.
2. Do not merge customer columns into the sales table. Load both tables and relate them in the model.
3. If the merge reports a privacy error, set both sources to **Organizational** in **Data source settings** [10].

**Finish:**

1. Create parameters for the SharePoint site URL and the SQL server name [11].
2. Group queries into "Facts", "Dimensions" and "Helpers" in the Queries pane [5].
3. Select **Close & Apply** and save the file [2].

When the report is published, the SQL source and possibly the SharePoint source will need credentials or a gateway for scheduled refresh. That is the topic of the unit on the [Power BI gateway](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-gateway/).

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Keeping the automatic **Changed type** step on every column | Refresh fails when a source column is renamed or removed | One deliberate type step for the columns you keep [7] |
| Selecting or removing columns by position | Wrong column after the source changes | Select by name; future-proof the query [5] |
| Forgetting **Keep First Rows** | Report shows only part of the data | Remove development shortcuts before **Close & Apply** [5] |
| Sorting early | Slow previews and refresh on sources that don't fold; the model doesn't keep row order anyway | Expensive operations last, or no sort at all [5] |
| Profiling only the first 1,000 rows | Errors in later rows go unnoticed | Switch to the entire data set before you finish [6] |
| Setting dates without a locale | Days and months swapped | **Change type** > **Using locale** [7] |
| Ignoring privacy levels to make a merge work | Possible exposure of confidential data | Set correct levels in **Data source settings** [10] |
| Merging every lookup into one wide table | Big, slow model, hard DAX | Separate tables and relationships (star schema) |
| Unnamed steps like "Custom1" | Nobody can maintain the query | Rename steps and add descriptions [3][5] |

## Limits to know (as of December 2026)

- Query folding indicators and the query plan exist only in Power Query Online; in Desktop use **View Native Query**, whose availability depends on the connector [4].
- Automatic type detection reads the first 200 rows; data profiling reads the first 1,000 rows by default [6][7].
- Incremental refresh needs exact, case-sensitive `RangeStart` and `RangeEnd` parameters; Pro models have a two-hour refresh limit [12].
- The new Power Query experience in Power BI Desktop is in preview; the legacy experience is still available [2].

## FAQ

### What is Power Query in Power BI used for?

Power Query is used to connect to data sources and clean and shape the data before it is loaded into the Power BI semantic model. It performs extract, transform and load (ETL) work, and each transformation is saved as a repeatable step [1][2].

### What are applied steps in Power Query?

Applied steps are the saved list of every transformation in a query. Power BI runs them from top to bottom on every refresh. You can rename, move, insert, delete or extract steps in the Query settings pane [2][3].

### Is Power Query the same as M?

No. Power Query is the engine and the editor. M is the formula language it writes behind the scenes. You can see and edit the M code in the Advanced Editor [2][13].

### What is the difference between merge and append in Power Query?

Merge joins two tables side by side on a key, like a lookup, with six join kinds. Append stacks tables on top of each other and matches columns by name [8][9].

### How do I know if query folding works in Power BI Desktop?

Right-click a step and check **View Native Query**. If it opens and shows a query in the source's language, the step folds. Folding indicators and the query plan are only available in Power Query Online [4].

### Why does my Power Query merge fail with a privacy error?

Your sources have privacy levels that do not allow data to be combined, for example a Private workbook and an Organizational database. Set the correct levels in **Data source settings** instead of ignoring privacy levels [10].

## Conclusion and next steps

Power Query in Power BI turns repeatable data preparation into a recipe of applied steps backed by M code. Good queries follow a clear order: right connector, early filters, deliberate data types, clean-up, combine, expensive steps last. Query folding decides whether the source or your machine does the work. Parameters make queries portable and enable incremental refresh. Privacy levels protect you when you combine sources, so set them instead of switching them off.

Try this on your next report:

1. Open **Transform data** and rename every step in one important query.
2. Read the query once in the Advanced Editor.
3. Replace automatic **Changed type** steps with one deliberate type step.
4. Check **View Native Query** on the last step of every database query.
5. Create parameters for server names and file paths.

Next, continue with [unit 3 on Power BI dataflows](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-dataflows/), where you move Power Query logic to the cloud and reuse it across reports. For the Fabric side of the same engine, the sister course has an article on [Dataflow Gen2](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-dataflows-gen2/). Later in this course, [semantic models](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-models/) show what happens to your data after **Close & Apply**. Glossary entries on m365.fm: [Power Query](https://www.m365.fm/entity/power-query/), [Power Query M](https://www.m365.fm/entity/power-query-m/), [query folding](https://www.m365.fm/entity/query-folding/), [query diagnostics](https://www.m365.fm/entity/query-diagnostics/) and [Power BI Desktop](https://www.m365.fm/entity/power-bi-desktop/). The full course is on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Power BI, Fabric, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. What is Power Query? (last updated September 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-query/power-query-what-is-power-query (S)
2. Query overview in Power BI Desktop (last updated September 29, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/desktop-query-overview (S)
3. Using the Applied Steps list (last updated April 8, 2026). Microsoft Learn. https://learn.microsoft.com/power-query/applied-steps (S)
4. Query folding basics / overview of query evaluation and query folding (last updated August 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-query/query-folding-basics (S)
5. Best practices when working with Power Query (last updated August 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-query/best-practices (S)
6. Using the data profiling tools (last updated August 28, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-query/data-profiling-tools (S)
7. Data types in Power Query (last updated August 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-query/data-types (S)
8. Merge queries overview (last updated April 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-query/merge-queries-overview (S)
9. Append queries (last updated April 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-query/append-queries (S)
10. Privacy levels (last updated August 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-query/privacy-levels (S)
11. Using parameters (last updated April 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-query/power-query-query-parameters (S)
12. Incremental refresh and real-time data for semantic models (last updated September 24, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview (S)
13. Power Query M language specification, introduction (last updated August 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/powerquery-m/m-spec-introduction (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): W3Schools "Power BI Power Query" and "Power Query Applied Steps", Corporate Finance Institute "Power Query in Power BI" and "What is Power Query", MSSQLTips "What is Power Query", The Data School "Understanding Power Query", Wikipedia "Power Query", Medium "Unleashing the Power of Power Query".

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 2 "Power Query" ("Get and shape data with applied steps."). Video: XOOmOG-GWfI "Power Query Simply Explained" (13:54). No English summary in `data/video_seo/en.json.gz` and no German transcript in `transcripts/de/` for this ID, so the video content could not be checked; the article mentions the video only by title and notes the new editor preview.
- Boundaries: dataflows (unit 3, and the Fabric course article fabric-dataflows-gen2), gateway (unit 4), star schema (unit 6) and report performance (unit 12) are only linked. Incremental refresh is introduced only as a reason to learn parameters.
- The M example is illustrative (server, database and column names invented) and assumes `OrderDate` is of type date.
- Our recommendation, not from a source: the eight-step order (condensed from [5]), replacing the automatic Changed type step, the three-step folding check, the worked example, the common mistakes table.
- Volatile: new Power Query editor preview in Desktop, folding indicator availability, refresh time limits. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from 13 Microsoft Learn sources opened today with WebFetch (several served as stored copies from October to December 2026). No pre-written source article existed for this course.
- Internal links: course page (3x), units 1, 3, 4, 5, 6, 12 (slugs from `pbi-writer-common.md`, written in parallel); Fabric Analytics Professional article fabric-dataflows-gen2 (exists in `imports/courses/en/`); entities power-query, power-query-m, query-folding, query-diagnostics, power-bi-desktop, mirko-peters (all in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,493.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- New Power Query experience in Desktop: [2] (September 29, 2026) still labels it "(Preview)", enabled under Options > Preview features, legacy editor still available. No GA announcement found. Confirmed.
- Folding indicators and query plan "available only in Power Query Online", View Native Query availability "depends on the connector" [4]: confirmed. Incremental refresh licenses, 2-hour and 5-hour limits, RangeStart/RangeEnd and Custom Filter note [12]: confirmed.
- Corrected: status bar row now matches [2] (execution time, column and row counts, processing status).
- Word count (`wc -w`, H1 to end of conclusion): 4,492.

### Round B: critic/SEO/expert 2026-12-08

- Search intent ("Power Query in Power BI": what it is, applied steps, M, folding) is answered in the short answer before the first H2; keyword in H1, intro and the conclusion. Meta title 53, description 152 characters. FAQ 6. Course page 2x; prev (power-bi-microsoft-365-adoption) and next (power-bi-dataflows) correct.
- Expert fixes: the "Sorting early" mistake said folding is lost; a sort folds on SQL sources, so the row now says slow on non-folding sources and that the model does not keep row order. Added the practitioner rules for helper queries (clear **Enable load**) and **Reference** vs **Duplicate**.
- Removed a filler sentence on lazy evaluation of M.
- Privacy levels are explained here in full; the gateway unit now links here instead of repeating the table.
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,538.
