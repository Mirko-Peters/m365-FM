# SEO metadata

| Field | Value |
|---|---|
| Meta title | Dataverse Web API and Plug-ins: Developer Guide 2026 (52 characters) |
| Meta description | Call the Dataverse Web API, write plug-ins and design tables that scale: limits, bulk APIs, retries, stages, alternate keys and query rules. Dec 2026. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/` |
| Main keyword | Dataverse Web API and plug-ins |
| Search intent | How-to and decision for developers: "I write code against Dataverse. How do I call the Web API correctly, when do I put logic in a plug-in, and how do I design tables and queries so the solution stays fast under load?" Audience: pro developers with C#, JavaScript or Python experience who are new to Dataverse internals |
| Secondary keywords | Dataverse Web API tutorial, Dataverse plug-in development, service protection API limits, CreateMultiple UpdateMultiple, Dataverse batch requests, plug-in execution pipeline stages, Dataverse alternate keys upsert, Dataverse elastic tables, Dataverse query performance, pac plugin init |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3973 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Dataverse Web API plug-ins developer guide performance best practices". The first page is almost entirely Microsoft Learn: the plug-in best practices index (in many language copies), the general Dataverse best practices page and "Analyze plug-in performance". Community blogs on page two cover single topics such as a first plug-in in Visual Studio or Postman with the Web API.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn: best practices for plug-ins | 300 index plus 30 short rules | authoritative rule list | one rule per page; no end-to-end picture |
| Learn: Web API overview, plug-ins overview | 900 to 1,500 | concepts, getting started per language | no decision on where logic belongs; limits are on other pages |
| Learn: service protection limits, bulk operations | 3,000 to 5,000 each | exact numbers and error codes | long; no link back to data model design |
| Community blogs | 800 to 2,000 | step-by-step first plug-in or first call | often old SDK classes, no limits, no bulk APIs |

**Gaps this article fills:** Few pages connect the three things a developer must get right at the same time: calling the API, placing logic in the pipeline, and shaping tables and queries. This article adds a decision table for Web API vs SDK vs plug-in vs custom API, the current limits in one place (as of December 2026), a worked example of a nightly import that moves from 429 errors to stable throughput, plug-in stage rules with a code sample, and data model rules for developers (alternate keys, query anti-patterns, elastic tables). Dual-write is unit 6 and Azure Functions are unit 10; both are only linked.

---

# Dataverse Web API and Plug-ins: A Developer Guide to Scalable Dataverse Code

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Use the Dataverse Web API (OData v4 over HTTPS) or the SDK for .NET to read and write data from outside Dataverse [1]. Use a plug-in, a .NET class registered on a message and stage, only when logic must run inside the Dataverse transaction and declarative options are not enough [2]. Both paths go through the same organization service and the same event pipeline [1]. To scale, respect service protection limits, use bulk messages for volume, keep synchronous plug-ins short, and design tables and queries so the database can use its indexes [7][9][11].

> **Key takeaways**
> - The Web API and the SDK for .NET do the same operations; every request goes through the organization service and triggers registered plug-ins [1].
> - Default service protection limits per user and web server: 6,000 requests and 20 minutes of execution time in a 5-minute sliding window, plus 52 or more concurrent requests [7].
> - A message operation, including its registered plug-ins, must finish within 2 minutes. Microsoft says synchronous plug-ins over 2 seconds "seriously degrade performance" [6][9].
> - For volume, use `CreateMultiple`, `UpdateMultiple` and `UpsertMultiple`, sent in parallel; start with 100 to 1,000 records per request on standard tables [8].
> - Alternate keys give you upserts and a database index you control [12]. Leading wildcards and filters on large text columns can't use indexes [11].
> - Licensing as of December 2026: Power Apps Premium is $20 per user per month and rises to $22 on January 1, 2027, for new purchases and renewals [22].

> **About this unit:** This is unit 4 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed how to [migrate legacy portals to the Power Pages enhanced data model](https://www.m365.fm/learn/course/power-platform-developer-advanced/power-pages-enhanced-data-model/). This unit covers Dataverse from the code side. The next unit is about [custom SharePoint list forms that survive production](https://www.m365.fm/learn/course/power-platform-developer-advanced/sharepoint-custom-list-forms-power-apps/).

## Dataverse from a developer's point of view

The first video in this unit explains Dataverse for newcomers: tables, rows, columns, relationships, security roles and business rules, and how Dynamics 365, Power Apps, Power Automate and Power BI share the same data. The second video looks at why Dataverse apps get slow: too many columns, heavy relationships, cascading behavior and missing indexes. This article assumes you know the first part and focuses on what changes when you write code.

One fact shapes everything else. Microsoft describes the *organization service* as "what defines the platform." The Web API is a RESTful layer, "but ultimately all data operations go through the underlying organization service" [1]. Each operation is a named message such as Create, Update or Retrieve. The same names bind to the event framework, which decides which registered extensions run [1][5].

So a `PATCH` you send from a Python script, an update from a canvas app and an update from a Power Automate flow all trigger the same plug-ins. Your code is never alone in the pipeline.

## Choosing the right tool

| Need | Use | Why |
|---|---|---|
| Read or write data from an external service, any language | Web API | Open standard (OData v4), no dependency on a NuGet package [1] |
| .NET service or tool with strong typing and built-in retry | SDK for .NET (`ServiceClient`) | Handles service protection errors and waits for `Retry-After` [7] |
| Python script, notebook or agent | Dataverse SDK for Python | Open-source SDK, Azure identity credentials, CRUD without .NET [25] |
| Logic that must run in the same transaction as the data change | Synchronous plug-in | Can change data before save or cancel the operation [2][5] |
| Logic that may run a little later | Asynchronous plug-in or Power Automate | Runs after the operation, outside the transaction [4][9] |
| A reusable operation other code and flows can call | Custom API (often backed by a plug-in) | Defines your own message; callable from code and Power Automate [23] |
| Simple rules a maker could own | Declarative logic first | Microsoft: use plug-ins "when a declarative process doesn't meet your requirement" [2] |

Microsoft's plug-in overview is blunt about the trade-off. A well-written plug-in is "the most performant way to apply custom business logic," but "a poorly written plug-in can cause significant impact" on every user, and plug-ins have "a hard limit" on run time [2]. Unit 2 covered how fusion teams split this work; the rule here is to write a plug-in only when the logic must be atomic with the data change.

## Calling the Web API correctly

### Authentication

Dataverse uses OAuth 2.0 with Microsoft Entra ID as identity provider. Microsoft recommends the Microsoft Authentication Library (MSAL) and notes that ADAL is no longer supported [16]. For server-to-server code there is no interactive user, so you prove trust with a client secret or a certificate [16]. In practice you register an app in Entra ID, create an application user for it in the environment, and give that user a security role with only the privileges the integration needs.

### Requests that scale

The base URL pattern is `[Organization URI]/api/data/v9.2/` [8][15]. A few habits make most of the difference:

**Select only what you need.** "Only select the columns with data that you need" [15]. Without `$select`, Dataverse returns all columns.

```http
GET [Organization URI]/api/data/v9.2/accounts?$select=name,accountnumber&$filter=startswith(name,'Contoso')&$top=50
Accept: application/json
OData-MaxVersion: 4.0
OData-Version: 4.0
```

**Use ETags for concurrency.** Dataverse returns an `@odata.etag` with every record. Send it back in `If-Match` when you update, and the server rejects the write if someone changed the row in between [15]. That is optimistic concurrency without a custom version column.

```http
PATCH [Organization URI]/api/data/v9.2/accounts(00000000-0000-0000-0000-000000000001)
If-Match: W/"712345"
Content-Type: application/json

{ "creditlimit": 50000 }
```

**Upsert with alternate keys.** When you sync from another system, identify rows by that system's key. Define an alternate key (for example `accountnumber`) and address the row by it. Upsert creates the record if it doesn't exist and updates it if it does [12][26]. Don't repeat the key values in the body; the server strips them [26].

```http
PATCH [Organization URI]/api/data/v9.2/accounts(accountnumber='A-1001')
Content-Type: application/json

{ "name": "Contoso Ltd", "telephone1": "555-0100" }
```

### Service protection limits

These are the limits most integrations hit first. Dataverse evaluates them per user and per web server, and most environments have more than one web server [7].

| Measure | Default limit | Error code |
|---|---|---|
| Number of requests | 6,000 in a 5-minute sliding window | -2147015902 [7] |
| Combined execution time | 20 minutes (1,200 seconds) in a 5-minute window | -2147015903 [7] |
| Concurrent requests | 52 or higher | -2147015898 [7] |

Microsoft notes that "these limits can change and might vary between different environments" [7]. The response is HTTP 429 with a `Retry-After` header. Your client must wait that long and retry. Do not show the raw error to end users [7].

Three practical points:

- The SDK for .NET `ServiceClient` and `CrmServiceClient` retry automatically. The old `OrganizationServiceProxy` class is deprecated; replace it [7].
- For Web API code, use a retry policy that honors `Retry-After`. Microsoft's sample uses Polly with a fallback to exponential backoff [7].
- Requests made by plug-ins inside the sandbox don't count toward the request limit, but their execution time is added to the request that triggered them [7]. A slow plug-in can push an innocent caller over the execution time limit.

Portals are a special case: anonymous traffic often runs through one service principal, so a busy site can hit per-user limits [7]. That connects back to unit 3 if your Power Pages site calls Dataverse heavily.

### Entitlement limits are different

Service protection limits protect the service in the short term. Power Platform request limits (entitlements) are counted per 24 hours and per license. As of December 2026, paid Power Platform and Dynamics 365 user licenses (with exceptions such as per-app plans) give 40,000 requests per user per 24 hours, and licenses add up when a user has more than one [21]. Batching does not help here: entitlement limits count each create, update and delete inside a batch or bulk request [7][8].

## Throughput: bulk messages, batches and parallelism

A nightly import of 300,000 rows needs a different approach than an interactive app.

| Approach | What it does | When to use |
|---|---|---|
| Single requests in parallel | One operation per request, many at once | Often fastest; Microsoft: "Most scenarios are fastest sending single requests with a high degree of parallelism" [7] |
| `CreateMultiple`, `UpdateMultiple`, `UpsertMultiple` | Many rows of one table in one request and transaction | Highest throughput for creates and updates [8][9] |
| `$batch` (Web API) or `ExecuteMultiple` (SDK) | Groups different operations; each runs individually | Mixed operations, per-operation error handling; up to 1,000 operations [7][9] |

Rules from the bulk operations guidance, as of December 2026 [8][9]:

- On standard tables, start with 100 to 1,000 records per request if the rows are small and no plug-ins are registered. Make the batch size configurable, because large requests can hit size and time limits.
- Not every core table supports bulk messages. Custom tables do; tables such as Account or Contact may not. Microsoft provides a query to check [9].
- Bulk messages are "not forgiving of data errors." One bad row fails the whole request on standard tables [9].
- Bulk messages are not supported inside plug-ins. Only client applications should call them [8][9].
- Plug-ins registered for Create and Update still fire for each row; you can also register plug-ins on `CreateMultiple` and `UpdateMultiple` to process rows in one call [8].

For parallelism, read the `x-ms-dop-hint` response header. The SDK exposes it as `RecommendedDegreesOfParallelism`; use it to set `MaxDegreeOfParallelism` [10]. There is no fixed best number, because Dataverse allocates resources per environment [10].

A Web API bulk create looks like this. Each item needs its `@odata.type` [8]:

```http
POST [Organization URI]/api/data/v9.2/sample_examples/Microsoft.Dynamics.CRM.CreateMultiple
Content-Type: application/json

{
  "Targets": [
    { "@odata.type": "Microsoft.Dynamics.CRM.sample_example", "sample_name": "Row 1" },
    { "@odata.type": "Microsoft.Dynamics.CRM.sample_example", "sample_name": "Row 2" }
  ]
}
```

For one-off data migrations, administrators or users with a specific privilege can bypass custom plug-in logic with an optional parameter [9]. Use it deliberately and document what logic you skipped.

## Writing plug-ins that behave

### The basics

A plug-in is a class in a .NET Framework assembly that implements `IPlugin` and its single `Execute` method [3]. The fastest start is `pac plugin init`, which creates a Visual Studio compatible project with a generated `PluginBase` class. `pac tool prt` opens the Plug-in Registration tool, and `pac plugin push` uploads an updated assembly or plug-in package [3][18].

Three rules from the documentation matter from day one:

- **Stateless classes.** The platform caches plug-in instances and reuses them. Don't keep data in fields or properties; keep everything inside `Execute` [3].
- **Dependent assemblies.** Microsoft recommends using the dependent assembly (plug-in package) capability from the start, because adding it later is much harder. Without it, you must sign the assembly [17].
- **SDK assemblies are already there.** `Microsoft.CrmSdk.CoreAssemblies` and `Microsoft.PowerPlatform.Dataverse.Client` references are not uploaded with your code; the sandbox has them [17].

A minimal plug-in that validates a credit limit and traces its work:

```csharp
public class ValidateCreditLimit : IPlugin
{
    public void Execute(IServiceProvider serviceProvider)
    {
        var context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
        var tracing = (ITracingService)serviceProvider.GetService(typeof(ITracingService));

        if (context.InputParameters["Target"] is Entity target &&
            target.Contains("creditlimit"))
        {
            var limit = target.GetAttributeValue<Money>("creditlimit")?.Value ?? 0m;
            tracing.Trace("Credit limit requested: {0}", limit);

            if (limit > 1_000_000m)
            {
                throw new InvalidPluginExecutionException(
                    "Credit limits above 1,000,000 need finance approval.");
            }
        }
    }
}
```

Register it on Update of `account`, stage PreValidation, synchronous, with `creditlimit` as filtering attribute.

### Pick the right stage

| Stage | Inside the transaction | Use it for |
|---|---|---|
| PreValidation | No, for the initial operation | Cancel early, before the transaction and before security checks [4] |
| PreOperation | Yes | Change values of the record being saved. Avoid cancelling here; the rollback is expensive [4] |
| PostOperation (sync) | Yes | Adjust the response; avoid updating the same record, which triggers another Update [4] |
| PostOperation (async) | No, runs later via the asynchronous service | Integrations, notifications, anything that may wait [4][5] |

An exception at any synchronous stage inside the transaction rolls back the entire operation. To cancel on purpose, detect the condition in PreValidation and throw `InvalidPluginExecutionException` [5].

### Step registration settings that affect performance

- **Filtering attributes.** For Update, list only the columns that matter. Don't include the primary key, because it is always present and cancels the filter [4].
- **Execution order.** Set it explicitly. With equal values, order "isn't guaranteed and can be random" [4].
- **Pre-entity images.** Instead of retrieving the current record inside the plug-in, register an image with the columns you need [4].
- **Secure configuration.** It is not exported with the solution [4]. Plan how each environment gets its secrets.
- **Isolation mode.** Always Sandbox and Database in Dataverse online [4].

### Time and resource limits

"A Dataverse message operation must complete within 2 minutes." That includes the operation and its registered plug-ins; Microsoft names both synchronous and asynchronous ones. If it doesn't, Dataverse throws a `TimeoutException` and rolls back [6]. Microsoft's performance guidance is stricter: synchronous plug-ins that run longer than 2 seconds "seriously degrade performance" [9]. Move anything slow to an asynchronous step or a flow. For heavy work outside Dataverse, unit 10 covers [Azure Functions as code glue](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-functions-power-automate/).

### Observe and debug

- **Plug-in trace log.** `ITracingService.Trace` writes to the trace log when the `PluginTraceLogSetting` is on. Turn it on for troubleshooting only, because it uses storage [19].
- **Statistics.** Dataverse stores run-time data in the `PluginTypeStatistic` table, filled 30 minutes to one hour after execution [6].
- **Application Insights.** Plug-ins can write telemetry through `ILogger` [6].
- **Solution checker.** Run static analysis on solutions with plug-ins and web resources before you ship [20].

## Data model design for developers

The second video argues that slow apps usually come from schema design, not data volume. Microsoft's scalable customization series says the same in more technical terms: slow requests, generic SQL errors, deadlocks and limited throughput are "most often the result of custom implementations" that ignore how locking and transactions work [14]. Here are the decisions developers control.

### Standard or elastic table

| Standard table (Azure SQL) | Elastic table (Azure Cosmos DB) |
|---|---|
| Transactions, relational modeling, complex joins [13] | Horizontal scale, high read and write volume, changing or semi-structured data [13] |
| Plug-ins run inside the transaction [9] | No transactions; plug-ins can run before the operation [9] |
| Bulk requests: 100 to 1,000 rows each [8] | Bulk requests: send 100 operations per request, in parallel [8] |

Telemetry, IoT readings and audit-like event streams are typical elastic candidates. Orders, invoices and anything that needs consistent joins stay standard. A combination is common [13].

### Columns and relationships

- **Fewer columns per query.** Queries that return many columns, especially *logical columns* stored in other tables, are slower [11]. The video's example of a customer table with hundreds of columns is a design smell even if each query uses `$select`.
- **Relationships cost joins.** Every lookup you expand or filter on adds a join. The video replaces a many-to-many relationship with a lookup plus a choice column and reports faster loads. That can be right for small fixed lists. But check the query side: Microsoft lists ordering by choice columns as an anti-pattern [11].
- **Cascading behavior.** "Cascade All" performs the action on all related records [24]. Assign or delete on a parent with thousands of children becomes a long operation. Use Restrict or RemoveLink where the business allows it [24].

### Indexes: what you can and cannot control

The video talks about adding a nonclustered index to a column. That is SQL Server language. The Dataverse documentation used here describes no command to create an arbitrary secondary index yourself. What you control is:

- **Alternate keys.** They "use database indexes to enforce uniqueness and optimize lookup performance" [12]. Limits: up to 16 columns and 900 bytes per key, and only certain column types [12]. On large tables the index is built in the background; check its status before you rely on it [12].
- **Query shape.** Leading wildcards (`ends-with`, `like '%abc'`) can't use indexes and force a table scan. Search strings starting with a hyphen or apostrophe can behave the same way [11].
- **Large text.** Text columns longer than 850 characters and memo columns are "too large to effectively index"; don't filter on them [11].
- **Formula and calculated columns.** Avoid them in filter conditions [11].
- **Related-table ordering.** Avoid ordering by columns in related tables [11].

### Worked example: from 429 errors to a stable nightly sync

**Situation.** An Azure-hosted job syncs 300,000 product price rows from an ERP into a custom Dataverse table every night. It uses one application user, 64 parallel tasks and single `PATCH` requests by GUID. A synchronous PostOperation plug-in on Update recalculates a margin field and writes an audit row. The job takes four hours and logs thousands of 429 errors.

**Diagnosis.**
1. 64 parallel tasks exceed the default concurrency limit of 52, so many requests fail immediately [7].
2. The plug-in runs for every row and its time counts toward the job's execution time limit [7].
3. The job looks up each row by GUID first, then updates: two requests per row.

**Changes.**
1. Define an alternate key on `new_erpproductid` and use `UpsertMultiple` with batches of 200 rows [8][12]. One request now replaces 400.
2. Set parallelism from `RecommendedDegreesOfParallelism` instead of a fixed 64 [10].
3. Honor `Retry-After` with a Polly policy and log retries as warnings, not errors [7].
4. Move the margin calculation into a PreOperation step on Create and Update, which also fires for each row of a bulk message, so it changes values before save without a second update. Move the audit write to an asynchronous PostOperation step [4][8].
5. Add `new_price` and `new_cost` as filtering attributes so unrelated updates skip the plug-in [4].
6. Turn on trace logging for one test run, then off again [19].

**Result.** Microsoft publishes no benchmark for this case, so measure your own. The structural gains are clear: half the requests per row, fewer requests overall because of bulk messages, no concurrency errors, and less synchronous work per row. Keep the batch size configurable, because one bad row fails a whole bulk request on standard tables [9].

## Common mistakes

| Mistake | Consequence | Better |
|---|---|---|
| Retrying 429 errors immediately in a loop | `Retry-After` gets longer [7] | Wait the full duration, then ramp up gradually |
| Using `OrganizationServiceProxy` | Deprecated, no built-in retry [7] | `ServiceClient` |
| No `$select` | Every column returned, slower queries [11] | Select only needed columns |
| Class fields in a plug-in | Data leaks between executions [3] | Stateless code inside `Execute` |
| Long synchronous plug-ins | Slow UI, 2-minute timeout and rollback [6][9] | Async step, flow or Azure Function |
| No filtering attributes on Update | Plug-in runs on every update [4] | List only relevant columns |
| Calling bulk messages inside plug-ins | Not supported [8] | Use them only from client code |
| Huge batches to dodge request limits | Execution time limit instead [7] | Small batches, more parallel requests |
| Filtering with leading wildcards | Table scans [11] | `begins-with` or a dedicated key |
| Cascade All everywhere | Long locks on big parents [14][24] | Restrict or RemoveLink where possible |

## Limits and licensing (as of December 2026)

- **Service protection:** 6,000 requests and 20 minutes execution time per 5-minute window, 52 or more concurrent requests, per user and web server [7].
- **Entitlement:** 40,000 Power Platform requests per paid user license per 24 hours for most premium licenses; tenant-level pools apply to non-licensed users such as application users [21].
- **Plug-ins:** 2 minutes per message operation; CPU and memory limits in the sandbox [6].
- **Batches:** up to 1,000 operations in `$batch` or `ExecuteMultiple` [7][9].
- **Bulk messages:** not available for all core tables; `DeleteMultiple` only for elastic tables [8][9].
- **Alternate keys:** 16 columns and 900 bytes per key [12].
- **Licensing:** Power Apps Premium, the per-user Power Apps license, costs $20 per user per month and rises to $22 for new purchases, renewals and co-terminations from January 1, 2027; the 2,000-seat tier goes from $12 to $14 [22]. Existing subscriptions keep their price until the end of their term [22].

## FAQ

### What is the difference between the Dataverse Web API and the SDK for .NET?

Both perform the same operations through the organization service. The Web API is OData v4 over HTTPS and works in any language. The SDK for .NET gives strongly typed classes and built-in retry for service protection errors [1][7].

### When should I use a plug-in instead of Power Automate?

Use a plug-in when logic must run inside the database transaction, must be fast, or must cancel the operation. Use Power Automate or an asynchronous plug-in for logic that can run after the save [2][9].

### What are the Dataverse API limits?

By default, 6,000 requests and 20 minutes of execution time per user in a 5-minute window, and 52 or more concurrent requests, per web server. Exceeding them returns HTTP 429 with a `Retry-After` header [7].

### How long can a Dataverse plug-in run?

The whole message operation, including its registered plug-ins, must finish within 2 minutes or Dataverse rolls it back [6]. Aim for well under 2 seconds for synchronous plug-ins [9].

### How do I insert or update many Dataverse records fast?

Use `CreateMultiple`, `UpdateMultiple` or `UpsertMultiple`, start with 100 to 1,000 rows per request on standard tables, and send requests in parallel within the recommended degree of parallelism [8][10].

### Can I create an index on a Dataverse column?

The documented developer route is an alternate key, which creates a database index and enables upserts [12]. Also write queries that can use indexes: avoid leading wildcards and filters on large text columns [11].

### Should I use elastic tables?

Use them for high-volume, spiky or semi-structured data that doesn't need transactions or complex joins. Keep relational, transactional data in standard tables [13].

## Conclusion and next steps

Dataverse code is fast when it respects three layers: the API limits at the edge, the event pipeline in the middle, and the SQL or Cosmos DB storage below. Call the Web API with `$select`, ETags and alternate keys. Treat 429 errors as normal and retry on time. Use bulk messages for volume. Keep synchronous plug-ins short, filtered and stateless. Design tables with fewer columns, deliberate relationships and queries that can use indexes.

Next steps:

1. Search your integrations for `OrganizationServiceProxy`, missing `$select` and retry loops that ignore `Retry-After`.
2. List every synchronous plug-in step and check its filtering attributes and run time in `PluginTypeStatistic`.
3. Add alternate keys for every external system ID you sync.
4. Run solution checker on your main solution.

Related units in this course: [Dual-write](https://www.m365.fm/learn/course/power-platform-developer-advanced/dynamics-365-dual-write/) for finance and operations sync, [Logic Apps for Power Platform developers](https://www.m365.fm/learn/course/power-platform-developer-advanced/logic-apps-for-power-platform-developers/), and [Azure DevOps pipelines](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/) to ship plug-ins through ALM. The full course is at **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**. For background, see the m365.fm entries on [Dataverse](https://www.m365.fm/entity/dataverse/), [Dataverse plug-ins](https://www.m365.fm/entity/dataverse-plug-in/), [custom APIs](https://www.m365.fm/entity/dataverse-custom-api/), [alternate keys](https://www.m365.fm/entity/dataverse-alternate-keys/) and [elastic tables](https://www.m365.fm/entity/dataverse-elastic-tables/), and the blog posts on [alternate keys for clean data imports](https://www.m365.fm/community/u/mirko-p/blog/clean-data-imports-the-power-of-alternate-keys-in-dataverse/) and [Dataverse service protection limits in Logic Apps Standard](https://www.m365.fm/community/u/mirko-p/blog/dataverse-service-protection-limits-in-logic-apps-standard/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked by this author today. (S, GitHub) = opened today as the Markdown source of the Microsoft Learn page on raw.githubusercontent.com/MicrosoftDocs, because WebFetch has an hourly limit; the date is the page's `ms.date`. All GitHub paths below start with MicrosoftDocs/powerapps-docs/main/powerapps-docs/developer/data-platform/ unless stated otherwise.

1. Use the Microsoft Dataverse Web API (ms.date October 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview (S, GitHub: webapi/overview.md)
2. Use plug-ins to extend business processes (ms.date March 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/plug-ins (S, GitHub: plug-ins.md)
3. Write a plug-in (ms.date July 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in (S, GitHub: write-plug-in.md)
4. Register a plug-in (ms.date April 27, 2026), with the stage descriptions it includes. Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in (S, GitHub: register-plug-in.md and powerapps-docs/includes/cc-*-description.md)
5. Event framework (ms.date March 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework (S, GitHub: event-framework.md)
6. Analyze plug-in performance (ms.date August 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/analyze-performance (S, GitHub: analyze-performance.md)
7. Service protection API limits (ms.date October 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits (S, GitHub: api-limits.md)
8. Use bulk operation messages (ms.date October 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/bulk-operations (S, GitHub: bulk-operations.md)
9. Optimize performance for bulk operations (ms.date October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/optimize-performance-create-update (S, GitHub: optimize-performance-create-update.md)
10. Send parallel requests (ms.date October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/send-parallel-requests (S, GitHub: send-parallel-requests.md)
11. Query anti-patterns to avoid in Dataverse (ms.date October 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/query-antipatterns (S, GitHub: query-antipatterns.md)
12. Define alternate keys for a table (ms.date March 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity (S, GitHub: define-alternate-keys-entity.md)
13. Elastic tables (ms.date October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/elastic-tables (S, GitHub: elastic-tables.md)
14. Scalable customization design in Microsoft Dataverse (ms.date April 23, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/scalable-customization-design/overview (S, GitHub: scalable-customization-design/overview.md)
15. Perform conditional operations using the Web API (ms.date October 29, 2026) and Select columns using OData (ms.date October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api and https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/select-columns (S, GitHub: webapi/perform-conditional-operations-using-web-api.md, webapi/query/select-columns.md)
16. Use OAuth authentication with Microsoft Dataverse (ms.date July 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/authenticate-oauth (S, GitHub: authenticate-oauth.md)
17. Build and package plug-in code (ms.date July 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-and-package (S, GitHub: build-and-package.md)
18. Microsoft Power Platform CLI plugin command group (generated reference, current version). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/plugin (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/developer/cli/reference/plugin.md)
19. Tracing and logging (ms.date September 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing (S, GitHub: logging-tracing.md)
20. Improve solution performance, stability and reliability (solution checker; ms.date August 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker (S, GitHub: MicrosoftDocs/powerapps-docs/main/powerapps-docs/maker/data-platform/use-powerapps-checker.md)
21. Requests limits and allocations (ms.date November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/admin/api-request-limits-allocations.md)
22. New pricing for Power Apps Premium (announced September 9, 2026). Microsoft Licensing. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
23. Create and use custom APIs (ms.date August 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api (S, GitHub: custom-api.md)
24. Configure table relationship cascading behavior (ms.date October 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/configure-entity-relationship-cascading-behavior (S, GitHub: configure-entity-relationship-cascading-behavior.md)
25. Dataverse SDK for Python overview (ms.date May 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/sdk-python/overview (S, GitHub: sdk-python/overview.md)
26. Use Upsert to create or update a record (ms.date March 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record (S, GitHub: use-upsert-insert-update-record.md)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`), unit 4 "Dataverse for developers". Videos: VihobIAa3bs "What Is Microsoft Dataverse? Beginner's Guide" and HYaAvq6sSk8 "Dataverse Data Model Design for Fast Power Platform Apps" (English summaries and German transcripts reviewed).
- Video flags: "add a nonclustered index" is SQL Server language; the sources used here document alternate keys as the developer-controlled index, so the text says that and does not claim more. The case numbers (250-column table with 12-second form loads, 80 percent faster after replacing an M-to-N relationship, 6 seconds to under 200 ms with one index) are anecdotes without a source and are not repeated. Performance Insights (named in the video) was not checked; the text uses solution checker, PluginTypeStatistic and trace logs instead. The replace-with-choice-column advice is qualified with the "avoid ordering by choice columns" anti-pattern [11].
- Not from a source: the decision table wording, the credit-limit plug-in sample, the nightly sync worked example (no Microsoft benchmark), and the common mistakes list (our guidance built on the cited rules).
- Boundaries: Dataverse modeling for makers belongs to the sister course; dual-write (unit 6), Logic Apps (unit 9), Azure Functions (unit 10), pipelines (unit 12) only linked.
- Volatile: service protection defaults, entitlement numbers, Power Apps Premium price change on 2027-01-01, bulk message table support. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from sources [1] to [26], all opened today ([22] via WebFetch, the rest via raw.githubusercontent.com/MicrosoftDocs).
- Internal links checked: course page (About box and conclusion), units 3, 5, 6, 9, 10, 12 (slug list). Entities dataverse, dataverse-plug-in, dataverse-custom-api, dataverse-alternate-keys, dataverse-elastic-tables, mirko-peters (data/entities.json). Blog posts clean-data-imports-the-power-of-alternate-keys-in-dataverse and dataverse-service-protection-limits-in-logic-apps-standard (data/sidebar_related.json, blog:mirko-p/...).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 3954.

### Round A: fact check 2026-12-04

- Rechecked against the GitHub sources of [6], [7], [8], [9], [11], [12], [21] and the live licensing news [22]: service protection defaults, error codes and plug-in request rule [7]; 100 to 1,000 records, 100 per request for elastic tables, DeleteMultiple elastic only [8][9]; 2-second guidance [9]; PluginTypeStatistic delay and TimeoutException [6]; 850-character rule, leading wildcards, hyphen and apostrophe rule [11]; 16 columns and 900 bytes [12]; 40,000 requests and license stacking [21]; $20 to $22 and $12 to $14 [22].
- Corrected: the 2-minute limit covers the operation and its registered plug-ins; [6] names synchronous and asynchronous plug-ins, so "synchronous plug-ins" was widened in the takeaways, the limits section and the FAQ.
- Index advice kept as written: no Learn page found that documents creating arbitrary Dataverse indexes; the text already limits itself to alternate keys and query shape. Performance Insights not added.
- Word count (`wc -w`, H1 to end of conclusion): 3961.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer. Meta title 52, description 150 characters; FAQ 7; course page 2x; previous (3) and next (5) unit links correct.
- Expert fix: worked example registered the margin step on `UpdateMultiple` while the job uses `UpsertMultiple`, which also creates rows. It now uses PreOperation steps on Create and Update, which fire per row of a bulk message (GitHub source of [8] rechecked).
- No exam codes, no em dashes, no YouTube links. Word count (`wc -w`, H1 to end of conclusion): 3973.
