---
title: "View Native Query Greyed Out? 5 Causes and Fixes in Power BI"
summary: "View Native Query is greyed out when a step stops folding, a custom SQL statement blocks it, or the connector can't show it. How to find and fix the cause."
status: approved
publish: true
author: mirko-p
date: 2027-01-02
render: v2
topics: [query-folding, power-query, power-bi-desktop, power-query-m, power-bi]
video: d0kMzCj-NXU
video_title: "Why Your Power BI Queries are Slow: The Secret of Query Folding"
video_date: 2027-01-01
keypoints:
  - "If a connector normally supports View Native Query and the option is disabled for a step, that step has stopped folding."
  - "A greyed-out option isn't proof on its own, because its availability also depends on the connector."
  - "CSV and Excel files have no query engine, so Power Query can't fold queries to them."
  - "Query folding indicators and the query plan are available only in Power Query Online, not in Power BI Desktop."
  - "In Power BI Desktop, Query Diagnostics shows the query sent to the source in the Data Source Query column, on connectors that support it."
  - "In Microsoft's example, a query on a table with 3.6 million rows took about 361 seconds without folding and about 31 seconds with full folding."
faq:
  - q: "Is a query that doesn't fold always a problem?"
    a: "No. In my view, local processing is acceptable for a small Import table. It matters for large tables and for incremental refresh, where the date filter should reach the source. A DirectQuery or Dual storage mode table must fold."
  - q: "Does one greyed-out step mean nothing in my query folds?"
    a: "No. Folding can be partial. Microsoft explains that generally everything up to the last folding step runs at the source, and the Power Query engine handles the rest. Click backward through the applied steps to find that point."
  - q: "Can a later step fold again after one that didn't?"
    a: "Yes, but it's uncommon. Folding is judged for the whole query up to the selected step. In Microsoft's example, capitalizing a column stops folding, but removing that column afterward lets the query fold again."
  - q: "Is View data source query the same as View Native Query?"
    a: "They serve the same purpose. Microsoft Learn names both options together as ways to inspect the request that Power Query sends to the data source. Availability depends on the connector."
---

View Native Query is greyed out for one of five reasons: a step stopped folding, you started from custom SQL, the source is a file, the connector doesn't show the option, or privacy levels block folding. If the option is active on an earlier step, fix the step right after it. If it's grey on every step, check the other causes.

Query folding means that Power Query translates your steps into one request, such as a SQL statement, that the source runs itself. **View Native Query** shows that request.

## Why is View Native Query greyed out?

Check the five causes in this order:

| Cause | How to recognize it | Fix |
|---|---|---|
| A step doesn't fold | The option works on earlier steps and then turns grey | Move, replace or remove that step |
| Custom SQL statement | It's grey from the first step, and the source dialog contains SQL | Connect to a table or view instead |
| File source | The source is CSV or Excel | Nothing to fix; files can't fold |
| Connector doesn't show it | It's grey everywhere, even with no transformations | For ODBC, try `HideNativeQuery=false`; otherwise use Query Diagnostics |
| Privacy levels | The problem starts when you combine two sources | Review the privacy level of each source |

Also check which step you've selected. With SQL Server, the **Source** step is only a catalog of tables. Start at the **Navigation** step, the first one that reads data.

## Does a greyed-out View Native Query mean no query folding?

Not always. If your source normally supports the option, Microsoft Learn says [the step has stopped folding](https://learn.microsoft.com/en-us/power-query/query-folding-examples). Otherwise, the grey entry tells you nothing.

ODBC is one example. In [a Fabric Community thread](https://community.fabric.microsoft.com/t5/Desktop/View-native-query-Grayed-out/m-p/2820994), a user found the option grey for ODBC tables that, by their account, met the folding rules. The accepted answer is to add `HideNativeQuery=false` to the options of `Odbc.DataSource` in the **Source** step.

Folding can also be partial: the source runs the steps it can translate, and Power Query runs the rest.

## How do you find the step that breaks query folding?

### In Power BI Desktop

1. Select **Transform data** to open the Power Query Editor.
2. Right-click the last entry under **Applied steps** and look at **View Native Query**.
3. If it's grey, right-click the step above it. Repeat until the option is active.
4. The step directly below the last active one is your suspect.

If the option is grey everywhere, use [Query Diagnostics](https://learn.microsoft.com/en-us/power-query/query-diagnostics):

1. Open the **Tools** tab in the Power Query Editor.
2. Select the step, then select **Diagnose Step**.
3. Read the **Data Source Query** column in the result. If your filter appears in the query text, it folded.

That column is available only on certain connectors. For SQL Server, you can also watch the incoming requests with SQL Server Profiler.

### In Power Query Online

In dataflows, an icon next to each step shows [whether the query folds up to that point](https://learn.microsoft.com/en-us/power-query/step-folding-indicators), and **View Query plan** shows which operations run remotely. Both are [available only in Power Query Online](https://learn.microsoft.com/en-us/power-query/handlingqueryfolding).

If Desktop gives no clear answer, rebuild the query in a dataflow and read the indicators there.

## Which Power Query steps stop query folding?

It depends on the connector, the source and the step. These results come from Microsoft's SQL Server examples:

| Step | Folds in Microsoft's SQL examples? |
|---|---|
| Choose columns | Yes, unless it follows a step that doesn't fold |
| Sort rows | Yes |
| Keep top rows | Yes, as `TOP` |
| Keep bottom rows | No, T-SQL has no equivalent |
| Capitalize Each Word | No |

The video on this page also names index columns, custom functions, and R or Python scripts as typical blockers. Test them on your own source.

## How do you fix View Native Query when it's greyed out?

### Reorder the steps

Move steps that fold above the one that doesn't. Put column selection and filters before text formatting, so less data reaches your machine. Check the result afterward, because order can change it: filtering before or after **Keep top rows** returns different rows.

### Replace the step with one that folds

Microsoft's example needs the last 10 sales from a table with 3,644,356 rows. "Keep bottom rows" doesn't fold, but sorting in descending order and keeping the top rows does:

```powerquery-m
#"Sorted rows" = Table.Sort(#"Choose columns", {{"Sale Key", Order.Descending}}),
#"Kept top rows" = Table.FirstN(#"Sorted rows", 10)
```

| Version | Rows requested | Duration in Microsoft's example |
|---|---|---|
| No folding | 3,644,356 | About 361 seconds |
| Partial folding | 3,644,356 | About 184 seconds |
| Full folding | 10 | About 31 seconds |

### Remove the custom SQL statement

If you typed SQL into the connection dialog, clear it and select the table or view in the Navigator. That is [the accepted answer in the Fabric Community](https://community.fabric.microsoft.com/discussions/power-bi-services/view-native-query-always-disabled/1305544). For complex SQL, connect to a database view.

If you must keep the SQL, some connectors, including SQL Server, PostgreSQL and Snowflake, can [fold steps on top of a native query](https://learn.microsoft.com/en-us/power-query/native-query-folding). Connect without SQL, right-click the database itself (not the server or a table) in the Navigator and select **Transform Data**. Then select **fx** next to the formula bar and enter:

```powerquery-m
Value.NativeQuery(Source, "SELECT DepartmentID, Name FROM HumanResources.Department", null, [EnableFolding = true])
```

Don't rely on this for incremental refresh, because Microsoft's Power BI guidance says it can't use a native SQL query. Check folding with diagnostics, not only with the menu: in the ODBC thread above, one user reported that `EnableFolding=true` itself turned the option grey.

### Check privacy levels when you combine sources

Power Query doesn't fold [data marked **Private** into another source](https://learn.microsoft.com/en-us/power-query/privacy-levels). Set the correct level for each source under **File** > **Options and settings** > **Data source settings** > **Edit Permissions**. Ignoring privacy levels can improve performance, but Microsoft warns that it can expose confidential data to unauthorized people.

### Move the logic into the source

If no folding alternative exists, create a view in the database. The view does the work, and Power Query only reads the result.

## Do you always need to fix it?

No. My rule of thumb: leave it if the table is small, the source is a file, or the remaining local step runs on data that is already filtered. Fix it if the refresh is slow, the table uses DirectQuery, or you use incremental refresh. For the last case, see the [folding checks for incremental refresh](https://www.m365.fm/community/u/mirko-p/blog/fix-query-folding-breaks-power-bi-incremental-refresh/).

With a gateway, steps that don't fold also cost resources there. See [what a Power BI gateway does](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-bi-gateway/).

## Sources

- [Microsoft Learn: Query folding examples](https://learn.microsoft.com/en-us/power-query/query-folding-examples)
- [Microsoft Learn: Overview of query evaluation and query folding](https://learn.microsoft.com/en-us/power-query/handlingqueryfolding)
- [Microsoft Learn: Query folding indicators](https://learn.microsoft.com/en-us/power-query/step-folding-indicators)
- [Microsoft Learn: Query plan](https://learn.microsoft.com/en-us/power-query/query-plan)
- [Microsoft Learn: Query diagnostics](https://learn.microsoft.com/en-us/power-query/query-diagnostics)
- [Microsoft Learn: Query folding on native queries](https://learn.microsoft.com/en-us/power-query/native-query-folding)
- [Microsoft Learn: Privacy levels](https://learn.microsoft.com/en-us/power-query/privacy-levels)
- [Microsoft Learn: Query folding guidance in Power BI Desktop](https://learn.microsoft.com/en-us/power-bi/guidance/power-query-folding)
- [Fabric Community: View Native Query always disabled](https://community.fabric.microsoft.com/discussions/power-bi-services/view-native-query-always-disabled/1305544)
- [Fabric Community: View native query grayed out with ODBC](https://community.fabric.microsoft.com/t5/Desktop/View-native-query-Grayed-out/m-p/2820994)
