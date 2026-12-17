---
title: "SQL Server R Performance Tuning: 6 Fixes for Slow R Scripts"
summary: "SQL Server R performance tuning starts with where R runs: use the SQL compute context, tune rowsPerRead, shape queries for parallel plans, predefine factors."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [sql-server, r-programming-language, transact-sql, sql-server-management-studio, machine-learning]
video: kk2_fdJHETE
video_title: "SQL Server Compute Context: The Secret to Faster R Scripts"
video_date: 2026-12-06
keypoints:
  - "In a local compute context, R runs on the client and every row from SQL Server must cross the network before analysis starts."
  - "R code run through sp_execute_external_script always uses the SQL Server computer as its compute context."
  - "The rowsPerRead parameter of RxSqlServerData defaults to 50,000 rows. Microsoft suggests 500,000 or one million on servers with enough memory."
  - "Passing a table name to RxSqlServerData makes parallel execution less likely than passing a well-shaped SQL query."
  - "Neither @parallel = 1 nor numTasks can create more R processes than the instance's MAXDOP setting allows."
  - "Declaring factor levels with colInfo avoids run-time conversion and keeps category encoding the same in training and scoring."
faq:
  - q: "Is R still supported in SQL Server 2022 and SQL Server 2025 Machine Learning Services?"
    a: "Yes. R isn't on the SQL Server 2025 discontinued list, and the SQL Server 2025 editions page lists basic R integration in Enterprise, Standard and Express, with advanced R integration in Enterprise only. Since SQL Server 2022, setup no longer installs the R runtime: you install R 4.2, the CompatibilityAPI and RevoScaleR packages yourself, register the runtime with RegisterRext.exe and enable external scripts."
  - q: "Can I still run R on my laptop against SQL Server with a remote compute context?"
    a: "Microsoft retired Microsoft R Client and standalone Machine Learning Server on July 1, 2022, and those were the usual client tools for remote RevoScaleR work. My recommendation: run new workloads inside SQL Server through sp_execute_external_script, which always executes on the server."
  - q: "Should I set @parallel = 1 for model training?"
    a: "Usually not. Microsoft describes @parallel = 1 as best for scripts that don't use RevoScaleR, such as batch scoring. With parallel processes each one sees only part of the data, which doesn't suit training that needs the whole data set."
  - q: "Why did my numTasks setting not create the number of processes I asked for?"
    a: "numTasks is a request, not a guarantee. The database engine never creates more processes than MAXDOP allows and can create fewer depending on resource governance, current load, other sessions and the query plan."
  - q: "Is it slower to store categories as integers in SQL Server?"
    a: "Not if you describe them. Microsoft recommends storing integer codes in the table and using colInfo with levels and newLevels to map them, so R receives labeled factors without converting each value at run time."
---

SQL Server R performance tuning is mostly about where R runs and what data it receives, not about rewriting the model. To speed up a slow R script, run it in the SQL Server compute context, raise `rowsPerRead`, pass a lean query the optimizer can parallelize, move transformations into T-SQL, declare factor levels with `colInfo` and check costly algorithm settings.

The fixes apply to Machine Learning Services in SQL Server 2022 and 2025, where R is still supported. In SQL Server 2025, basic R integration in Standard and Express is limited to two cores and in-memory data sets, so the parallel options pay off mainly in Enterprise.

| Fix | What to change | Why it helps |
|---|---|---|
| Compute context | Run R in SQL Server, not on the client | Data already in SQL Server never crosses the network |
| `rowsPerRead` | Raise from 50,000 toward 500,000 or one million | Fewer, larger batches on servers with enough memory |
| Query shape | Pass a SQL query with only needed columns | A parallel plan becomes more likely |
| Transformations | Precompute columns in T-SQL or a view | R doesn't repeat the work on every batch |
| Factors | Declare levels with `colInfo` | No run-time conversion, same encoding in training and scoring |
| Algorithm settings | Limit `rxDTree` depth, try `cube = TRUE` | Avoids very expensive model runs |

## Why is my R script slow in SQL Server?

An R script against SQL Server is usually slow because rows cross the network or reach R in an inefficient shape, rarely because of the algorithm.

Check these [SQL Server](https://www.m365.fm/entity/sql-server/) levers in order before touching model code:

1. Compute context: local client or SQL Server?
2. Query shape: only the needed rows and columns, and a parallel plan?
3. Batch size: is `rowsPerRead` still on the default?
4. Transformations: is R cleaning data row by row?
5. Factors: are category levels declared?
6. Algorithm settings: is a tree deeper than it needs to be?

## How does the SQL Server compute context make R faster?

The SQL Server compute context runs R code on the server, so data that is already in SQL Server never has to cross the network.

The compute context is where RevoScaleR functions execute. In a local compute context, all data moves over the network to your computer, and the cost depends on data size, network speed and other traffic. Microsoft's advice for large data sets is to always use the SQL compute context.

Two limits are worth knowing:

- **Data outside SQL Server:** the advantage only applies to data already in SQL Server. Data from other sources may need an ETL step first.
- **Client tooling:** Microsoft retired Microsoft R Client and standalone Machine Learning Server on July 1, 2022. R code run through `sp_execute_external_script` always uses the server as its compute context, so that path stays the safe default.

| Setting | Where R runs | Network cost | Best for |
|---|---|---|---|
| Local compute context | Client machine | Every row travels to the client | Small samples, exploration |
| SQL Server compute context | Inside SQL Server | None for data already in SQL Server | Large tables, training, batch scoring |

## How do you tune rowsPerRead in SQL Server R scripts?

`rowsPerRead` sets how many rows `RxSqlServerData` hands to R in each batch. The default is 50,000, chosen so it also works on machines with little memory.

With enough server memory, Microsoft says 500,000 or even one million can speed up large tables. For very wide tables or large columns, a smaller value avoids paging data out of memory.

Test in steps: 50,000, then 500,000, then one million, recording runtime and memory each time. When you see paging, go back one step and keep that value.

## How do you get a parallel plan for R queries in SQL Server?

Give `RxSqlServerData` a SQL query instead of a table name. With a table name, R picks columns heuristically and the work is less likely to run in parallel.

Before running R on large data, open the query in [SQL Server Management Studio](https://www.m365.fm/entity/sql-server-management-studio/), check the execution plan and fix issues such as missing indexes. Then keep the projection lean:

- Avoid `SELECT *` and pull only the columns the analysis uses.
- Remove GUID and rowguid columns, which R does not support.
- Check for date and time formats R can't handle.
- Use a view to select or convert columns instead of loading the raw table.

### When should you use @parallel or numTasks?

Use `@parallel = 1` in `sp_execute_external_script` when your R script does not use RevoScaleR functions. Use `numTasks` when you call `rx` functions in the SQL Server compute context.

| Option | Use when | Limit |
|---|---|---|
| `@parallel = 1` | Plain R scripts, for example batch scoring | Each process sees only part of the data, capped by MAXDOP |
| `numTasks` | RevoScaleR `rx` functions in SQL compute context | Never more than MAXDOP; the engine may create fewer |

Asking for more processes is not a guarantee. The database engine decides based on resource governance, current load, other sessions and the query plan.

## Should data transformations run in R or T-SQL?

Run them in [T-SQL](https://www.m365.fm/entity/transact-sql/) before the model starts. R transformation functions run on every batch and move data between SQL Server, the analytics engine and the R process, which costs time on every batch.

Microsoft recommends precomputing derived columns in the table or exposing them through a view. Point `RxSqlServerData` at that object, and R receives columns that are ready for analysis. Typical candidates are text-to-number conversions, date casts and cleanup of inconsistent strings.

Transform before the model loop, never during it. A view also gives reruns a stable, auditable input.

## How do you handle factors from SQL Server in R efficiently?

Declare the factor levels with the `colInfo` argument instead of letting R convert values at run time.

A common pattern is storing categories as integers in SQL Server. Without guidance, R converts those integers to strings and then to factors while it reads. Microsoft recommends keeping the integers and mapping them with `colInfo`:

```r
colInfo <- list(fruit = list(type = "factor",
  levels = as.character(1:3),
  newLevels = c("apple", "orange", "banana")))
```

If the column already holds strings, declare the levels directly with `levels = c("apple", "orange", "banana")`. Microsoft notes this can perform better as long as it makes no semantic difference to the model.

Declared levels also matter for stability. Reuse the same `colInfo` for training and scoring so every category keeps the same encoding.

## Which RevoScaleR algorithm settings affect speed?

Some algorithms trade accuracy for time. For `rxDTree`, `maxDepth` controls tree depth, and Microsoft warns that going beyond a depth of 10 to 15 can become very expensive. For `rxLinMod` and `rxLogit`, try `cube = TRUE` when the first dependent variable is a factor.

If you are planning new machine learning work outside the database instead, see [what Azure Machine Learning is](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-machine-learning-beginners-guide/).

## Sources

- [Performance tuning and data optimization for R (Microsoft Learn)](https://learn.microsoft.com/en-us/sql/machine-learning/r/r-and-data-optimization-r-services?view=sql-server-ver17)
- [Install SQL Server 2022 Machine Learning Services on Windows (Microsoft Learn)](https://learn.microsoft.com/en-us/sql/machine-learning/install/sql-machine-learning-services-windows-install-sql-2022?view=sql-server-ver17)
- [Editions and supported features of SQL Server 2025 (Microsoft Learn)](https://learn.microsoft.com/en-us/sql/sql-server/editions-and-components-of-sql-server-2025?view=sql-server-ver17)
- [What's new in SQL Server 2025 (Microsoft Learn)](https://learn.microsoft.com/en-us/sql/sql-server/what-s-new-in-sql-server-2025?view=sql-server-ver17)
- [Use RevoScaleR with SQL Server (Microsoft Learn, archived)](https://learn.microsoft.com/en-us/previous-versions/microsoft-r/r/how-to-revoscaler-sql-server)
- [Looking to the future for R in Azure SQL and SQL Server (Microsoft SQL Server Blog)](https://www.microsoft.com/en-us/sql-server/blog/2021/06/30/looking-to-the-future-for-r-in-azure-sql-and-sql-server/)
