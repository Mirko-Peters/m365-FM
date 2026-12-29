---
title: "Power BI Data Quality Checks: Freshness, Gaps and Accuracy"
summary: "Power BI data quality checks compare data age, record counts and known totals with agreed limits. Build them in DAX, Power Query and Fabric notebooks."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [power-bi, data-quality, semantic-model, semantic-link, power-query, fabric-lakehouse]
video: OUARMX1BkN0
video_title: "Power BI vs. Reality: Fixing Bad Production Data"
video_date: 2026-12-21
keypoints:
  - "A successful Power BI refresh proves that the load ran, not that the source data was current, complete or correct."
  - "Data age should be measured from the newest event timestamp in the data, not from the time of the last refresh."
  - "Power Query profiles only the first 1,000 rows by default, so switch column profiling to the entire data set before you trust it."
  - "A Direct Lake model shows Delta tables as of the last successful framing operation, which isn't necessarily their latest state."
  - "Incremental refresh doesn't reload rows dated before the refresh period, so late records for older dates can stay missing."
  - "In Fabric materialized lake views, a failed row-level constraint stops the refresh by default; DROP removes the bad rows and continues."
faq:
  - q: "Does Power BI have a built-in data quality score?"
    a: "I know of no single score in Power BI that covers freshness, completeness and accuracy. Power Query shows valid, error and empty values per column. Checks against your own limits need measures, notebooks or rules in the data layer."
  - q: "Can I stop a Power BI refresh when a data quality check fails?"
    a: "Yes, if your process starts the refresh. Microsoft describes testing the data source with notebooks or Power Automate before a refresh and preventing the refresh if the tests fail. A separate refresh schedule would bypass that check, so remove it."
  - q: "Should failed rows be deleted or kept?"
    a: "My recommendation is to keep them in a separate table with the failed rule and the check time. Deleting them hides the cause and makes totals look complete. Report the number of excluded rows next to the affected figure."
  - q: "How often should data quality checks run?"
    a: "Run them after every load and before the model exposes the new data. Data age is the exception: it grows while nothing loads, so calculate it when the report is queried or check it on a separate schedule."
  - q: "Who should set the limits for data quality?"
    a: "The person who acts on the number should set them, together with the owner of the source system. The report builder can measure data age or gaps, but can't decide how much error a business decision tolerates."
---

Power BI data quality checks test whether the data behind a report is fresh, complete and accurate enough for the decision it supports. Compare the newest event time with the current time, received records with expected records, and key totals with a trusted source. Then show the result in the report or block the load.

## Why does Power BI show wrong data when the refresh succeeded?

A successful refresh only proves that the load ran. Power BI can calculate correctly from records that are old, missing, duplicated or in the wrong unit.

The symptom tells you where to look first:

| Symptom | Likely cause | First check |
|---|---|---|
| All figures stop at the same time | Failed refresh or stopped source load | Refresh history, then newest event in the source |
| One machine, store or region is behind | One feed stopped while others continued | Data age per source |
| Total is too high | Records delivered or loaded twice | Rows minus distinct event IDs |
| Total is too low for older dates | Late records outside the refresh period | Source count vs. model count per day |
| Same total in every row | Model problem, not data quality | [Relationships and filter direction](https://www.m365.fm/community/u/mirko-p/blog/power-bi-relationships-not-working-fix-wrong-numbers/) |

## Which Power BI data quality checks do you need?

Three Power BI data quality checks cover most cases: freshness, completeness and accuracy. Each needs an agreed limit.

- **Freshness** is the age of the newest usable record.
- **Completeness** is the share of expected records that arrived, counted once each.
- **Accuracy** is the difference between a reported value and a trusted reference.

Set limits per decision, not per dataset. A shift review may tolerate a small, visible gap. An investigation of one short stop can't. I recommend writing one line per key figure with the owner, the three limits and the reaction to a breach. For example: "Data older than 30 minutes: show a warning. Coverage below 98%: hide the efficiency figure." Replace these numbers with your own.

## How do you check data freshness in Power BI?

Measure the age of the newest event, not the time of the last refresh. A refresh at 08:00 can load data that ended at 02:00. This measure assumes an `Events` table with timestamps stored in UTC:

```dax
Data Age (min) =
VAR LastEvent = MAX ( Events[EventTimeUtc] )
RETURN
    IF ( NOT ISBLANK ( LastEvent ), DATEDIFF ( LastEvent, UTCNOW (), MINUTE ) )
```

The value is calculated when the visual is queried. A source without events returns blank, so list expected sources from a separate, related table and turn on **Show items with no data**.

Show data age per source, because a single overall value hides a silent machine behind the ones that still report. Keep date filters away from this visual. A negative age means a timestamp lies in the future, which points to an incorrect clock or time zone.

What "fresh" means also depends on the [storage mode](https://www.m365.fm/community/u/mirko-p/blog/direct-lake-vs-import-vs-directquery/):

- **Import** holds a copy, so changes appear only after a refresh. Microsoft allows eight scheduled refreshes a day on shared capacity and 48 on Premium, Premium Per User or Fabric capacity.
- **DirectQuery** queries the source, so old data usually points upstream.
- **Direct Lake** shows Delta tables as of the last successful framing, the step that points the model to the latest files. Power BI suspends its default automatic updates after a non-recoverable refresh error; a successful on-demand refresh resumes them.

If a source reports only when a value changes, silence can mean "no change" or "connection lost". A regular heartbeat signal tells them apart.

## How do you find missing and duplicate records?

Compare distinct records received with records expected. Check for duplicates first, because they can hide gaps:

```dax
Duplicate Events =
COUNTROWS ( Events ) - DISTINCTCOUNT ( Events[EventID] )
```

This works only if the ID is created with the original event and survives retries. `DISTINCTCOUNT` counts a blank as a value, so check blank IDs separately.

Then calculate coverage: distinct records received divided by records expected. Suppose a machine should send one record per minute during a 480-minute shift, and 468 distinct records arrive. Coverage is 97.5%, and 12 minutes are unexplained. Take the expected number from the operating schedule, so planned downtime doesn't count as a gap.

Watch late data if you use [incremental refresh](https://www.m365.fm/community/u/mirko-p/blog/power-bi-incremental-refresh-setup-guide/). Rows dated before the refresh period aren't refreshed. With a three-day refresh period, records arriving five days late can be missed.

## How do you check data accuracy in Power BI?

Compare key totals with a source outside the same pipeline. Microsoft also suggests testing the results of measures and DAX queries against known baselines.

1. **Profile the columns.** In Power Query Desktop, open **View** and enable the options under **Data preview**. Column quality shows valid, error and empty values. By default, it covers only the first 1,000 rows. Select the message in the lower-left corner to profile the entire data set.
2. **Reconcile one closed period.** Compare yesterday's total with the ERP posting, a physical count or the source system.
3. **Test ranges and units.** A plausible value can still have the wrong unit, so store the unit with the reading.

## Where should data quality checks run: Power BI or Fabric?

Block bad data before it reaches the semantic model, and show remaining uncertainty in the report.

| Place | Good for | Limit |
|---|---|---|
| Power Query | Exploring a new source | Manual inspection, not monitoring |
| DAX measures | Showing age and coverage to readers | Warns, but doesn't stop a load |
| Fabric notebook with semantic link | Testing tables, measures and DAX queries against rules | Needs Python and a schedule; tests data already in the model |
| Materialized lake view constraints | Rejecting bad rows in the lakehouse | Rules apply to that view only |

For notebooks, Microsoft documents the open-source library Great Expectations with [semantic link](https://www.m365.fm/entity/semantic-link/). These checks read the semantic model, so they run after its refresh. To block a load, test the source tables first.

In materialized lake views, a row-level constraint has two reactions. **FAIL** stops the refresh at the first violation and is the default. **DROP** removes the violating rows, and the lineage view shows how many. Row-level rules can't find duplicate keys; use the separate column-level checks for uniqueness. I recommend FAIL for missing keys and DROP only if someone reviews the dropped count.

With Direct Lake, consider turning off automatic updates, so you can run the checks first and refresh the model afterwards.

## What should the report show when a check fails?

Show the limitation next to the number, or withhold the number. Label estimates, and state coverage beside averages. If a breach needs action, notify the source owner through [Power BI alerts, Activator or Power Automate](https://www.m365.fm/community/u/mirko-p/blog/power-bi-alerts-data-alerts-vs-activator-vs-power-automate/).

If you can build only one check, start with data age per source.

## Sources

- [Data refresh in Power BI (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)
- [Power BI implementation planning: Validate content (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-content-lifecycle-management-validate)
- [Using the data profiling tools (Microsoft Learn)](https://learn.microsoft.com/en-us/power-query/data-profiling-tools)
- [Incremental refresh overview (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview)
- [How Direct Lake works (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-how-it-works)
- [Data quality in materialized lake views (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-engineering/materialized-lake-views/data-quality)
- [Tutorial: Validate data with Great Expectations and semantic link (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/tutorial-great-expectations)
- [DATEDIFF function (Microsoft Learn)](https://learn.microsoft.com/en-us/dax/datediff-function-dax)
- [UTCNOW function (Microsoft Learn)](https://learn.microsoft.com/en-us/dax/utcnow-function-dax)
- [DISTINCTCOUNT function (Microsoft Learn)](https://learn.microsoft.com/en-us/dax/distinctcount-function-dax)
- [Show items with no data (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-show-items-no-data)
