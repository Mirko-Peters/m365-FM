---
title: "EF Core LINQ to SQL Translation: How Queries Really Work"
summary: "EF Core LINQ to SQL translation explained: expression trees, provider, query cache, null compensation, materialization and the traps behind slow queries."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [entity-framework-core, linq, dotnet, csharp, sql-server]
video: vZClK-fOgI0
video_title: "How EF Core Actually Works: From LINQ to SQL Translation"
video_date: 2026-11-29
keypoints:
  - "EF Core turns a LINQ query into an expression tree, caches the processed result and hands it to the database provider, which translates it to SQL."
  - "LINQ operators only build the query. It is sent to the database when results are consumed, for example by ToList, Single, Count or a foreach loop."
  - "Since EF Core 3.0, client evaluation is only allowed in the top-level projection. Untranslatable code anywhere else throws a runtime exception."
  - "EF Core caches queries by tree shape. Constants inlined into the tree create a new cache entry per value, variables become SQL parameters and reuse one entry."
  - "SQL uses three-valued logic, so EF Core adds IS NULL checks to keep results identical to C#. Non-nullable columns produce simpler, faster SQL."
  - "Queries that return entity types are tracking by default. AsNoTracking skips change tracking and is generally quicker for read-only data."
faq:
  - q: "How can I see the SQL that EF Core generates for a LINQ query?"
    a: "Call ToQueryString on the LINQ query to get the SQL it would execute, or configure LogTo(Console.WriteLine) on the DbContext options to log every command. By default EF Core keeps data values out of exception messages; EnableSensitiveDataLogging shows them, which helps debugging but should stay out of production."
  - q: "Does EF Core still evaluate parts of a query in memory?"
    a: "Only in the final Select. If a method in the top-level projection has no SQL translation, EF Core fetches the needed columns and runs that method on the client. In a Where, OrderBy or any other position it throws instead. To move work to the client on purpose, call AsEnumerable or ToList first."
  - q: "When should I use compiled queries in EF Core?"
    a: "Use EF.CompileAsyncQuery for hot paths that run very often with the same shape. A compiled query skips the cache lookup and the delegate is thread-safe across context instances. It works against a single EF Core model and supports only simple scalar parameters."
  - q: "Can I turn off EF Core's null compensation?"
    a: "Yes, UseRelationalNulls on the provider options builder switches to plain database null semantics and removes the extra checks. Microsoft warns that LINQ queries then no longer mean what they mean in C# and may return different results, so use it only when you understand every nullable comparison."
  - q: "Why does a query with several Include calls get slow?"
    a: "Since EF Core 3.0, each LINQ query becomes a single SQL query, which can get very slow when it loads multiple related collections through Include. EF Core 5.0 added AsSplitQuery, which splits the load into several SQL queries. This can significantly improve performance, but results can be inconsistent if data changes between the queries."
---

EF Core LINQ to SQL translation is a pipeline: EF Core captures your LINQ query as an expression tree, processes and caches it, and passes it to the database provider, which decides what can run in the database and writes provider-specific SQL. The returned rows are then materialized into objects.

Most EF Core surprises happen in one of those stages: an exception about an untranslatable expression, memory that grows for no visible reason, or SQL full of extra `IS NULL` terms. Knowing which stage you are in tells you where to look.

## How does EF Core LINQ to SQL translation work step by step?

Microsoft's [How Queries Work](https://learn.microsoft.com/en-us/ef/core/querying/how-query-works) article describes the life of a query. The table splits it into five stages, each with the problem that typically shows up there.

| Stage | What happens | Typical problem |
|---|---|---|
| Expression tree | LINQ operators build an in-memory representation, nothing runs yet | Code that only makes sense in C# ends up in the tree |
| Processing and cache | EF Core prepares the tree for the provider and caches the result | Constants create a new cache entry per value |
| Provider translation | The provider picks what the database can evaluate and writes SQL | Untranslatable method, exception at runtime |
| Execution | SQL is sent when results are consumed | Query runs more often than expected |
| Materialization | Rows become entities or projections, tracked or not | Duplicate instances, slow loads with many includes |

A query is sent only when you consume results: a `foreach` loop or an operator such as `ToList`, `ToArray`, `Single` or `Count` and their async versions. Calling `Where` or `Select` alone does nothing against the database.

## What is an expression tree in EF Core?

An expression tree is an object model of your query. A filter like `c => c.City == "Paris"` is not executed. It is stored as nodes for a property access, an equality comparison and a constant, which EF Core can inspect before deciding on SQL.

This is why a query that works in LINQ to Objects can fail in EF Core. In memory, a custom helper method simply runs. In EF Core it is a method call node that the provider has no SQL template for.

## Why does EF Core throw "could not be translated" errors?

EF Core evaluates as much as possible on the server and allows client evaluation only in the top-level projection, which is essentially the last `Select`. An untranslatable expression anywhere else, for example a helper method inside `Where`, throws a runtime exception.

Before EF Core 3.0 the default was different: client evaluation could happen anywhere, with only a logged warning, and could pull whole tables into memory. The current rule is stricter on purpose. If you really want client-side work, make it explicit with `AsEnumerable` (streams) or `ToList` (buffers, one database query) after the server-side part.

My rule of thumb: treat a translation exception as a design question. Either rewrite the condition with translatable members, or filter on the server first and only then switch to client code on a small result.

Watch for one memory trap in projections. If a cached query captures an instance constant, such as an instance method that references `this`, that object can stay referenced by the cache, and memory grows over time. Microsoft recommends static methods or passing scalar values instead.

## How does the EF Core query cache affect performance?

EF Core caches compiled queries by the shape of the query tree, so the same LINQ query with different parameter values runs fast after the first execution. The trap is the difference between constants and variables:

- `p.Title == "post1"` and `p.Title == "post2"` are two different trees and are compiled separately.
- `p.Title == postTitle` with a local variable becomes a SQL parameter, and both executions reuse one compiled query.

Dynamically built queries are a common place where this breaks. Microsoft's benchmark shows an Expression API query with a constant at about 1,666 µs and 110 KB allocated, against about 757 µs and 55 KB for the parameterized version.

EF Core uses `IMemoryCache` for this, with a default size limit of 10240, where a compiled query counts 10. EF Core's metrics report a Query Cache Hit Rate, which should reach 100% soon after startup. If it stays below 100%, something in your code defeats the cache.

My recommendation: check that metric before you tune indexes. For hot paths, `EF.CompileAsyncQuery` compiles a query into a delegate that bypasses the cache lookup entirely.

## Why does EF Core add extra NULL checks to the SQL?

SQL uses three-valued logic (true, false, null), while C# uses plain booleans. EF Core compensates by adding null checks so the database returns what the same LINQ query would return in memory.

Microsoft's [null comparison article](https://learn.microsoft.com/en-us/ef/core/querying/null-comparisons) shows the effect. `e.Id != e.NullableInt` becomes `WHERE ([e].[Id] <> [e].[NullableInt]) OR [e].[NullableInt] IS NULL`, because without the extra term rows with a null value would disappear. Comparing two nullable strings with `==` adds an `IS NULL AND IS NULL` branch, and `!=` produces an even longer, potentially slower expression.

How to get simpler SQL:

- Mark columns as non-nullable wherever the data allows.
- Prefer `==` over `!=` (negating `==` doesn't help).
- Filter nulls explicitly (`e.String1 != null && ...`) so EF Core can treat the column as non-nullable.

`UseRelationalNulls` turns compensation off, but then your LINQ no longer means what it means in C#.

## What happens during materialization?

Materialization turns rows into objects. For tracking queries, the default for entity types, EF Core checks whether the entity is already in the change tracker and returns that instance, otherwise, it creates and tracks a new one. No-tracking queries always create new instances and are generally quicker when you don't update the data.

| Option | Change tracking | Identity resolution | Use when |
|---|---|---|---|
| Default (tracking) | Yes | Yes | You will update and save the entities |
| `AsNoTracking` | No | No | Read-only lists, reports, APIs |
| `AsNoTrackingWithIdentityResolution` | No | Yes | Read-only, but the same entity appears many times |

Projections of scalar values are not tracked. Entity instances inside an anonymous type are. If a query with several collection `Include` calls is slow, `AsSplitQuery` loads the collections in separate SQL queries.

## How do you debug an EF Core query?

Look at the SQL first. `ToQueryString` returns the SQL a LINQ query would execute, and `LogTo(Console.WriteLine)` logs every command during development. For production logging Microsoft points to Microsoft.Extensions.Logging. Then compare the SQL against the stage table above: missing parameters point to the cache, odd `IS NULL` terms to null semantics, and an exception before SQL to the provider.

If your queries run against Azure, the [Azure SQL Database guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-sql-database-beginners-guide/) covers the database side, and the [OWASP Top 10 2025 for .NET](https://www.m365.fm/community/u/mirko-p/blog/owasp-top-10-2025-for-dotnet-developers/) covers why user input must be validated before it shapes a query. More on the framework itself is on the [Entity Framework Core](https://www.m365.fm/entity/entity-framework-core/) and [LINQ](https://www.m365.fm/entity/linq/) pages.

## Sources

- https://learn.microsoft.com/en-us/ef/core/querying/how-query-works
- https://learn.microsoft.com/en-us/ef/core/querying/client-eval
- https://learn.microsoft.com/en-us/ef/core/querying/null-comparisons
- https://learn.microsoft.com/en-us/ef/core/performance/advanced-performance-topics
- https://learn.microsoft.com/en-us/ef/core/querying/tracking
- https://learn.microsoft.com/en-us/ef/core/logging-events-diagnostics/simple-logging
- https://learn.microsoft.com/en-us/ef/core/what-is-new/ef-core-5.0/whatsnew
