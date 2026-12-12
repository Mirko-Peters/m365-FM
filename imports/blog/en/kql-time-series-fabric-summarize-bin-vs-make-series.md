---
title: "KQL Time Series in Fabric: summarize bin vs make-series"
summary: "KQL time series in Fabric: use summarize with bin() for quick hourly counts and make-series when gaps, defaults, trends and anomaly detection matter."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [kql, eventhouse, fabric-real-time-intelligence, azure-data-explorer, fabric]
video: UfdQGvC28l4
video_title: "KQL & Fabric: Turning Real-Time Data Into Actionable Answers"
video_date: 2026-12-05
keypoints:
  - "summarize ... by bin(Timestamp, 1h) groups events into time buckets, but a bucket without events produces no row at all."
  - "make-series builds a regular time series with every interval present and fills empty intervals with a default value, which is 0 unless you set another one."
  - "For sensor readings, set default=double(null) so a silent device is not shown as a reading of zero, then fill or inspect the gaps on purpose."
  - "render must be the last operator in a KQL query. Use render timechart in a KQL queryset to check the pattern before you build a dashboard."
  - "series_decompose_anomalies() needs a regular series from make-series. Scores above 1.5 or below -1.5 mark mild anomalies, above 3.0 or below -3.0 strong ones."
  - "KQL is case-sensitive for table names, column names, operators and functions."
faq:
  - q: "Can I run these time series queries against Log Analytics data from Fabric?"
    a: "Yes. Microsoft Learn states that a KQL queryset can run cross-service queries against an Azure Monitor Log Analytics workspace or an Application Insights resource, besides eventhouses, KQL databases and Azure Data Explorer. The same bin() and make-series syntax applies, only the table and timestamp column names differ."
  - q: "Why does my make-series query return nothing for a quiet period?"
    a: "If the filtered input is empty, make-series returns an empty result. Add kind=nonempty after make-series to get a series of default values instead. That is useful for alerts and dashboards that should show a flat zero line rather than no data."
  - q: "How many points can a single make-series array hold?"
    a: "Microsoft documents a limit of 1,048,576 values per generated array. Larger arrays cause an error or truncation. Reduce the time range or increase the step size if you get close to that limit."
  - q: "Can I write the query in SQL and convert it?"
    a: "Partly. In a KQL queryset you can start with a T-SQL comment line (--), put the keyword explain before a T-SQL SELECT statement and get the KQL equivalent. Microsoft positions this as a way to understand KQL syntax, and time series operators like make-series have no direct SQL counterpart, so treat it as a learning aid and review the generated query yourself."
---

KQL time series analysis in Microsoft Fabric starts with one choice: use `summarize ... by bin(Timestamp, 1h)` for a quick count per time bucket, and use `make-series` when every interval must exist, when empty intervals need a defined meaning, or when you want trend and anomaly functions. Both run in a KQL queryset against an eventhouse.

The difference sounds small. In practice, it decides whether a missing hour shows up as a gap, as a zero or not at all, and that changes what an operations team believes happened.

## What is a time series in KQL?

A time series in KQL is a measurement aggregated per fixed time interval, such as failed requests per hour or average temperature per 15 minutes. KQL builds it either as rows (one row per bucket with `summarize` and `bin()`) or as arrays (one array per entity with `make-series`).

With `make-series`, each group gets two arrays of equal length: the values and the matching timestamps. Event tables in a KQL database hold one timestamped row per event. The timestamp is what turns "500 failures today" into "500 failures, 400 of them in 20 minutes after a deployment". A KQL query is a read-only request, and operators are chained with the pipe symbol `|`. Microsoft notes that operator order affects both results and performance, so filter on time first.

## summarize with bin vs make-series: which one should you use?

Use `summarize` with `bin()` for exploration and simple tables. Use `make-series` for charts that must not hide gaps, for many entities at once, and for any `series_*` analysis.

| Question | summarize + bin() | make-series |
|---|---|---|
| Output shape | One row per bucket and group | One array per group, plus a time axis array |
| Empty buckets | No row is returned | Filled with the default value (0 if not set) |
| Range control | Only what the data contains | `from`, `to` (exclusive) and `step` |
| Works with series_decompose_anomalies, series_fit_line | No | Yes |
| Easy to export to Power BI or a grid | Yes | Needs `mv-expand` to turn arrays back into rows |
| Typical use | "How many errors per hour today?" | "Which of 300 devices drifted this week?" |

My rule of thumb: start with `summarize` while you learn the data. Switch to `make-series` as soon as you chart it for someone else or compare many devices.

## How do you count events per hour with bin()?

`bin()` rounds a value down to a multiple of the bin size, so every timestamp between 10:00 and 10:59 lands in the 10:00 bucket.

```kusto
ServiceEvents
| where Timestamp > ago(24h)
| where StatusCode == 500
| summarize FailureCount = count() by bin(Timestamp, 1h)
| sort by Timestamp asc
| render timechart
```

The bucket size changes the story. A 1-day bin can bury a five-minute outage, and a 5-minute bin over six months looks like noise. Pick the bucket from the decision you need to make: `5m` for an incident, `1h` for a day, `1d` for a trend.

The catch: an hour without any failure produces no row. Microsoft's `bin()` documentation recommends padding the table with the missing bins and shows a `union` with `range` and `mv-expand` to do it. That works, but `make-series` handles it in one operator.

## How does make-series handle missing data?

`make-series` creates a regular series with every step present and writes a default value into empty steps. If you don't set `default`, the value is 0.

```kusto
ServiceEvents
| where Timestamp > ago(24h)
| where StatusCode == 500
| make-series FailureCount = count() default = 0
    on Timestamp from ago(24h) to now() step 1h by ServiceName
| render timechart
```

For error counts from a reliable source, zero is usually correct: no rows means no errors. For sensor readings it is wrong. A temperature sensor that goes offline would appear as a sudden drop to 0 degrees. Set `default = double(null)` instead. Microsoft recommends a null default when you plan to interpolate afterward, so you can decide per case with `series_fill_linear()`, `series_fill_forward()`, `series_fill_backward()` or `series_fill_const()`.

```kusto
DeviceReadings
| where Timestamp > ago(7d)
| make-series AvgTemp = avg(Temperature) default = double(null)
    on Timestamp from ago(7d) to now() step 15m by DeviceId
| extend AvgTemp = series_fill_linear(AvgTemp)
| render timechart
```

Before you fill gaps, count them. A missing hour can mean no traffic, a silent device or a broken ingestion path, and those need different owners.

Two more details from the documentation: `to` is exclusive, and if the filtered input is empty the result is empty unless you add `kind=nonempty`. Each array is limited to 1,048,576 values.

If a grid, an export or a Power BI table needs rows again, expand the arrays after the analysis:

```kusto
ServiceEvents
| where Timestamp > ago(24h)
| where StatusCode == 500
| make-series FailureCount = count() default = 0
    on Timestamp from ago(24h) to now() step 1h by ServiceName
| mv-expand Timestamp to typeof(datetime), FailureCount to typeof(long)
```

The result looks like the `summarize` output, but every hour is present, including the hours with zero failures.

## How do you find trends and anomalies in a KQL time series?

Once you have a regular series, the `series_*` functions work on it directly. `series_fit_line()` returns a slope for general trend detection, and `series_decompose_anomalies()` scores each point against a seasonal and trend baseline.

```kusto
DeviceReadings
| where Timestamp > ago(14d)
| make-series AvgTemp = avg(Temperature) default = double(null)
    on Timestamp from ago(14d) to now() step 1h by DeviceId
| extend AvgTemp = series_fill_linear(AvgTemp)
| extend (Anomalies, Score, Baseline) = series_decompose_anomalies(AvgTemp, 1.5)
| render anomalychart with (anomalycolumns = Anomalies)
```

Microsoft defines scores above 1.5 or below -1.5 as mild anomalies and above 3.0 or below -3.0 as strong anomalies. `series_decompose_forecast()` extrapolates the same baseline into the future.

An anomaly flag only says that a value is unusual. It can't tell a broken sensor from a marketing campaign or a real incident. Get timestamps, bucket size and the meaning of missing values right first. The function comes last.

## Where do you run and use these queries in Fabric?

Run them in a KQL queryset connected to an eventhouse or KQL database, such as the queryset that Fabric attaches to every new KQL database. Select **Run** or press Shift+Enter. The same queryset can also query Azure Data Explorer and, as cross-service queries, Log Analytics and Application Insights.

Three habits save time:

- `render` must be the last operator in the query. Use it to test whether the result answers the question before you build a Real-Time Dashboard or a Power BI report.
- KQL is case-sensitive for table names, column names, operators and functions. Run `take 10` first and copy column names from the result.
- If you think in SQL, start with a `--` comment line and put `explain` before a T-SQL `SELECT` to see the KQL equivalent, then rewrite it yourself.

For the bigger picture of eventstreams, eventhouses and Activator, see [Fabric Real-Time Intelligence explained](https://www.m365.fm/community/u/mirko-p/blog/fabric-real-time-intelligence-explained/). If your logs live in Azure Monitor instead, the same operators apply in [Log Analytics](https://www.m365.fm/community/u/mirko-p/blog/what-is-log-analytics-azure-monitor-beginners-guide/). More on the language itself: [KQL](https://www.m365.fm/entity/kql/) and [eventhouse](https://www.m365.fm/entity/eventhouse/).

## Sources

- https://learn.microsoft.com/en-us/kusto/query/make-series-operator
- https://learn.microsoft.com/en-us/kusto/query/bin-function
- https://learn.microsoft.com/en-us/kusto/query/time-series-analysis
- https://learn.microsoft.com/en-us/kusto/query/anomaly-detection
- https://learn.microsoft.com/en-us/kusto/query/render-operator
- https://learn.microsoft.com/en-us/kusto/query/t-sql
- https://learn.microsoft.com/en-us/fabric/real-time-intelligence/create-database
- https://learn.microsoft.com/en-us/kusto/query
- https://learn.microsoft.com/fabric/real-time-analytics/kusto-query-set
- https://learn.microsoft.com/en-us/fabric/real-time-intelligence/tutorial-4-query-data
