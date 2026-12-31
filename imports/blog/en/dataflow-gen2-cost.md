---
title: "Dataflow Gen2 Cost: CU Rates, Examples and How to Cut It"
summary: "Dataflow Gen2 cost is 12 CU per second for a query's first 10 minutes, then 1.5 CU. See the rates, worked examples and the changes that lower your bill."
status: approved
publish: true
author: mirko-p
date: 2027-01-01
render: v2
topics: [dataflow-gen2, fabric-capacity, fabric-data-factory, fabric-lakehouse, medallion-architecture]
video: DVQ3TiVNf9o
video_title: "Microsoft Fabric: Stop Wasting Money on Dataflows Gen 2"
video_date: 2026-12-31
keypoints:
  - "Dataflow Gen2 (CI/CD) standard compute costs 12 CU per second for the first 10 minutes of a query and 1.5 CU per second after that."
  - "Older Dataflow Gen2 items without CI/CD support are charged a flat 16 CU per second of query duration."
  - "Staging adds High Scale compute at 6 CU per second, and Fast Copy adds data movement at 1.5 CU per second of core time."
  - "The rate drops per query, not per dataflow, so six 10-minute queries use far more CU seconds than one 60-minute query."
  - "Partitioned compute finishes sooner but can use at least as many CUs as a sequential run, because the durations of all partitions are added up."
faq:
  - q: "Is Dataflow Gen2 free on a Fabric trial?"
    a: "You aren't charged these rates on a trial. Microsoft's Dataflow Gen2 pricing applies to F2 and above, not to Fabric trial capacities. Use the trial to measure your query durations, then calculate what they'd use on a paid capacity."
  - q: "Does a failed or canceled refresh cost capacity units?"
    a: "Plan for it. Compute is metered by how long queries run, and Microsoft's pricing page lists no exemption for refreshes that fail or get canceled. Check the refresh in the Capacity Metrics app to see what was recorded."
  - q: "Does publishing a dataflow use capacity?"
    a: "Yes. Microsoft bills publishes as well as refreshes. In a CI/CD item, saving publishes your changes and Save and run also refreshes the data. In older items, a successful publish starts a refresh. If you edit a large dataflow several times a day, include those runs."
  - q: "Does a virtual network data gateway increase the cost?"
    a: "Yes. A virtual network data gateway is charged at 4 CU for as long as it's on, in addition to the dataflow's own consumption. It appears as a separate charge, so check its uptime as well as your refresh durations."
---

Dataflow Gen2 cost depends on how long your queries run. A Dataflow Gen2 with CI/CD support uses 12 capacity units (CU) per second for the first 10 minutes of each query and 1.5 CU per second after that. Staging, Fast Copy and a virtual network gateway add their own charges. To cut the cost, load shared sources once, refresh less often and shorten your queries.

## How much does Dataflow Gen2 cost per refresh?

A refresh costs the sum of every engine it uses. The rates are in CU. What a CU costs depends on your region and how you pay for your [Fabric capacity](https://www.m365.fm/entity/fabric-capacity/).

| Engine | When it's charged | Rate |
|---|---|---|
| Standard compute, CI/CD item | Every query evaluation | 12 CU per second up to 10 minutes, then 1.5 CU |
| Standard compute, non-CI/CD item | Every query evaluation | 16 CU per second |
| High Scale compute | When staging is enabled | 6 CU per second |
| Fast Copy | When a fast copy connector is used | 1.5 CU per second of core time |
| Virtual network data gateway | While the gateway is on | 4 CU |

New Dataflow Gen2 items have CI/CD support by default. Core time is added up across all cores, so it can be higher than the duration you see.

### How do you calculate Dataflow Gen2 CU seconds?

For a query in a CI/CD item:

- **Up to 600 seconds:** duration × 12
- **More than 600 seconds:** 7,200 + (duration − 600) × 1.5

Without staging or Fast Copy:

| Query duration | CI/CD item | Non-CI/CD item |
|---|---|---|
| 5 minutes | 3,600 CU seconds | 4,800 CU seconds |
| 10 minutes | 7,200 CU seconds | 9,600 CU seconds |
| 30 minutes | 9,000 CU seconds | 28,800 CU seconds |
| 60 minutes | 11,700 CU seconds | 57,600 CU seconds |

An F2 capacity provides 2 CU, which is 172,800 CU seconds in 24 hours. One 30-minute query uses about 5% of that day. Run it every hour and it needs 216,000 CU seconds, more than the F2 has.

To turn CU seconds into money, divide by 3,600 and multiply by your region's price per CU hour from the [Fabric pricing page](https://azure.microsoft.com/en-us/pricing/details/microsoft-fabric/). The 30-minute query uses 2.5 CU hours. On a fixed capacity, that's its share of what you already pay, not an extra charge.

## Why is Dataflow Gen2 so expensive?

Usually, work is split across many queries, refreshes run too often or the same data is loaded several times.

**Runtime split across many queries.** The lower rate starts after 10 minutes *per query*. One 60-minute query uses 11,700 CU seconds. Six 10-minute queries use 43,200 for the same total runtime. Making a single query shorter still lowers its cost.

**The same source loaded by several teams.** If five teams each run the same 5-minute import, they use 18,000 CU seconds per cycle. One shared import uses 3,600.

**Partitioned compute.** This preview feature processes data in parallel. Runs finish sooner, but the durations of all partitions are billed, so they can use as many CUs as a sequential run, or more.

## How do you reduce Dataflow Gen2 cost?

I'd remove unnecessary runs first, then shorten the remaining queries.

### 1. Load each source once

Load raw data into one [lakehouse](https://www.m365.fm/entity/fabric-lakehouse/) table (the bronze layer) and let every team read from there. Cleaning and business rules go into a second step, the silver layer. My guide to [medallion architecture in Fabric](https://www.m365.fm/community/u/mirko-p/blog/medallion-architecture-in-fabric-workspace-setup/) covers the workspace setup.

A second dataflow that reads the shared table is still charged by query duration. You save the repeated import, not the transformation.

### 2. Match the schedule to the source

Refreshing hourly when the source changes once a day means 23 runs that bring nothing new. Dataflow Gen2 allows up to 48 scheduled runs per day.

### 3. Use Fast Copy for plain loads

Fast Copy moves data without the slower query engine. It supports sources such as Azure Data Lake Storage Gen2, Azure SQL Database, Snowflake and on-premises SQL Server. By default, it starts at 100 MB for CSV or Parquet files and at 5 million rows for databases. It only loads directly to a lakehouse destination.

In **Options** > **Scale**, check that **Allow use of fast copy connectors** is on. Keep complex transformations in a separate query, because unsupported steps prevent Fast Copy from running.

### 4. Check the modern query evaluation engine

New CI/CD items have it enabled by default. For older ones, check **Modern query evaluation engine** on the **Scale** tab. It helps most with filters, new columns and cleanup steps that can't run in the source system.

### 5. Test staging instead of assuming it helps

Staging saves intermediate results so that a SQL engine can process them. That adds the 6 CU meter, so it pays off only if standard compute drops by more. A warehouse destination requires staging. For a lakehouse destination, it's off by default.

### 6. Refresh only what changed

Incremental refresh splits the data into time ranges, called buckets, and skips those that haven't changed. By default, the query must fully fold, which means the source runs the filter. The destination needs a fixed schema.

## How does Dataflow Gen2 cost compare with Gen1?

Microsoft tested both generations in August 2026:

| Test | Feature | Gen1 (CU seconds) | Gen2 (CU seconds) | Reduction |
|---|---|---|---|---|
| Copying Parquet files without changes | Fast Copy | 84,411 | 14,593 | 83% |
| Heavy transformations | Modern evaluator | 56,855 | 10,485 | 82% |
| Transforming a lakehouse table | Optimized copy to Lakehouse | 50,788 | 2,391 | 95% |

Compared with Gen2 before 2026, Microsoft estimates savings of 14% for the first test, 84% for the second and 83% for the third. Measure your own workload.

## How do you check what a dataflow really costs?

Combine the refresh history with the Fabric Capacity Metrics app:

1. In the workspace, open the dataflow's menu and select **Recent runs**.
2. Select a start time, then open each activity to see its duration.
3. Apply the formula above to those durations to estimate standard compute.
4. In the Capacity Metrics app, filter by the dataflow's name and compare the total. High Scale compute and data movement appear there as separate operations.
5. Change one setting, refresh again and compare.

For your ten largest dataflows, I'd multiply the CU seconds per run by the runs per day. The highest results show where to start. If dataflows aren't your biggest consumer, see my guide to [reducing Fabric capacity costs](https://www.m365.fm/community/u/mirko-p/blog/reduce-fabric-capacity-costs-cu-consumption/).

## Does a lower CU total reduce your Azure bill?

Not automatically. With a pay-as-you-go capacity, you pay for its size while it's running, however much you use. Lower consumption saves money when you can choose a smaller SKU, avoid a larger one or pause the capacity. Otherwise, it only frees up room for your other workloads. When you pause, Azure bills any remaining overages and smoothed usage.

## Sources

- [Dataflow Gen2 pricing for Data Factory in Microsoft Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/pricing-dataflows-gen2)
- [Dataflow Gen2 cost and performance benchmarks (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-cost-performance-benchmarks)
- [Best practices for Dataflow Gen2 performance (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-performance-best-practices)
- [Fast copy in Dataflow Gen2 (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflows-gen2-fast-copy)
- [Data destinations and managed settings (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-data-destinations-and-managed-settings)
- [Incremental refresh in Dataflow Gen2 (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-incremental-refresh)
- [Dataflow Gen2 refresh (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-refresh)
- [Modern evaluator for Dataflow Gen2 (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-modern-evaluator)
- [Partitioned compute in Dataflow Gen2 (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-partitioned-compute)
- [Pause and resume a Fabric capacity (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/enterprise/pause-resume)
- [Refresh history and monitoring (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflows-gen2-monitor)
- [Dataflow Gen2 with CI/CD and Git integration (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-cicd-and-git-integration)
