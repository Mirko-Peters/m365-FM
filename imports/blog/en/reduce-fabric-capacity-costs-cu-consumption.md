---
title: "Reduce Fabric Capacity Costs: Find What Burns Your CUs"
summary: "Reduce Fabric capacity costs by finding the items, schedules and engines that burn capacity units, not by watching storage. A practical cost playbook."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [fabric-capacity, fabric, sql-analytics-endpoint, apache-spark, semantic-model, finops]
video: VLVstSn9GbY
video_title: "Your Fabric Bill Is Skyrocketing  And It's Not The Data"
video_date: 2026-12-03
keypoints:
  - "A Fabric capacity is one shared pool of capacity units (CUs). Reports, refreshes, pipelines, notebooks, warehouses and SQL queries all draw from it."
  - "Fabric smooths interactive operations over 5 to 64 minutes and background operations over 24 hours, so a short burst can affect the capacity for much longer."
  - "The Capacity Metrics app shows the last 14 days of compute, split into background and interactive use, with a matrix of items and operations sorted by CU seconds."
  - "Microsoft names three strategies for a highly used capacity: optimize, scale up and scale out. Only optimization removes the waste itself."
  - "Capacity overage billing stops throttling but costs three times the normal capacity rate, according to Microsoft Learn."
  - "The Fabric Chargeback app shows what share of a capacity each workspace, item or domain uses, breaks utilization down by user, and refreshes its data daily."
faq:
  - q: "Does OneLake storage drive most of a Fabric bill?"
    a: "Usually not. Storage is billed separately from the capacity, and the capacity SKU you pay for is sized by compute. If your bill grows while data volume stays flat, look at CU consumption by item and at refresh schedules first."
  - q: "Should I turn on capacity overage billing to avoid throttling?"
    a: "Use it as a safety net for known peaks such as quarter-end reporting. Microsoft Learn states that it costs three times the normal capacity rate. If overage becomes a daily event, fix the workloads or resize the capacity instead."
  - q: "Can I pause a Fabric capacity to save money?"
    a: "F SKUs can be paused, and Microsoft recommends pausing idle development capacities. Pausing settles accumulated smoothed usage as a billing event, and under a reservation pausing may not lower costs. Check scheduled refreshes before you automate a pause."
  - q: "Is the SQL analytics endpoint more expensive than Spark?"
    a: "Neither engine is cheaper in general. Cost depends on how the query is written and how much data it reads. Light, filtered reads fit the SQL endpoint well, while heavy transformations over large Delta tables usually belong in Spark notebooks or pipelines."
  - q: "How often should we review Fabric capacity costs?"
    a: "My recommendation is weekly during a cleanup phase and monthly after that. The Capacity Metrics app keeps 14 days of compute history, so a weekly review never loses data between sessions."
---

To reduce Fabric capacity costs, find out which items consume your capacity units (CUs) and when, then fix the schedules and engine choices behind them. A rising Fabric bill rarely comes from stored data. It comes from refresh overlap, repeated queries and background jobs that compete in one shared pool. The biggest levers are staggered refresh schedules, incremental refresh, the right engine for each workload, stopped idle Spark sessions and paused development capacities. Scaling up before you look only hides the waste.

## Why do Fabric capacity costs rise when data volume doesn't?

Fabric bills compute as a shared pool, so cost follows workload behavior, not data at rest. A [Fabric capacity](https://www.m365.fm/entity/fabric-capacity/) is one pool of CUs that every workload in its workspaces draws from: semantic model refreshes, dataflows, pipelines, notebooks, warehouse queries and report interactions.

Two mechanics make this hard to see:

- **Smoothing.** Microsoft Learn states that Fabric smooths interactive operations over at least 5 and up to 64 minutes, and background operations over 24 hours. A background job that ran for 10 minutes at 6 a.m. still counts against the capacity at noon.
- **Carryforward.** When usage exceeds the SKU after smoothing, and the overage passes the 10-minute throttling window, it becomes carryforward CUs that later idle timepoints must burn down.

So a small change in data can come with a large jump in CU use. More full refreshes, overlap and duplicate processing explain the gap, not the data.

## How do you find what consumes Fabric capacity units?

Open the Microsoft Fabric Capacity Metrics app and start with the matrix by item and operation, sorted by **CU (s)**. The compute page covers the last 14 days and lists workspace, item kind, item name, CU seconds, duration, users and billing type for each item.

Four views answer most cost questions:

1. **Top items by CU (s).** In most capacities a small set of items accounts for a large share of the load. That turns "Fabric is expensive" into "these ten items are expensive".
2. **Background vs interactive.** The Utilization tab shows Background % (for example, data refreshes) and Interactive % (for example, report page loads). High interactive use usually means real user demand. Background use that dominates before the workday starts points to schedules nobody has challenged.
3. **Time pattern.** Select a date on the ribbon chart to see 30-second timepoints. Spikes that repeat every 30 to 60 minutes usually match refresh cycles or pipeline triggers.
4. **Throttling and Overages tabs.** Throttling that appears in the same windows every day is a concurrency problem. A capacity that is simply too small shows steady pressure instead.

Add the optional **Performance delta** field to compare each item with seven days earlier. Items that turn orange or red are getting worse and belong on the review list.

For the mechanics of throttling stages and recovery, see my guide to [preventing Fabric capacity throttling and smoothing overages](https://www.m365.fm/community/u/mirko-p/blog/prevent-fabric-capacity-throttling-and-smoothing-overages/).

## Which Fabric workloads usually drive the bill?

Most cost leaks come from a few repeating patterns. The table maps each one to where it shows up and the fix I would try first.

| Pattern | Where it shows in the Metrics app | First fix |
|---|---|---|
| Overlapping refreshes from several teams | Background spikes every 30 to 60 minutes, often before business hours | One owner for the refresh calendar, staggered windows, remove duplicates |
| Refreshing more often than the source changes | High background CU on semantic models and dataflows | Match refresh frequency to the source; Learn's example: daily source, no hourly refresh |
| Full refresh of large fact tables | Long background operations on a few models | Incremental refresh and query folding |
| SQL endpoint used for everything | Warehouse and SQL items at the top of the matrix | Route heavy transformations to Spark, keep light reads on SQL |
| Idle Spark sessions | Notebook CU with low useful output | Stop sessions after use; default expiration is 20 minutes |
| Report bursting | Interactive and background peaks at the same hour | Spread scheduled report generation |

Learn's optimization guidance backs most of these rows. It lists missing incremental refresh and query folding for large fact tables, report bursting and inefficient Power Query logic as Power BI background hot spots. It also tells Spark users that active sessions accrue CU use.

## When should you route work from the SQL endpoint to Spark?

Route work to Spark when it transforms data, scans large tables repeatedly or runs on a schedule. Keep work on the [SQL analytics endpoint](https://www.m365.fm/entity/sql-analytics-endpoint/) when it is a light, filtered read for reports or ad hoc questions.

The SQL endpoint becomes a cost problem when it is the default answer to every request: exports, broad scans, report sources and quick fixes all through one path. Learn's warehouse guidance points the same way. Write efficient T-SQL, use a star schema to read fewer rows, use the smallest data types and keep statistics current.

Write the routing rule down: which query shapes stay on SQL, which preparation steps move to notebooks or pipelines, and which shortcuts are allowed in development but not in production. Without a written rule, convenience wins every time.

## Does scaling up Fabric capacity lower costs?

No. A bigger SKU reduces throttling, but it raises the fixed cost and leaves the waste in place. Microsoft names three strategies for a highly used capacity: optimize, scale up and scale out. Only optimization removes the waste.

Scale up when pressure is broad, steady and tied to real demand. Scale out when one group's workload hurts another. Learn suggests separate capacities for high-priority content such as executive reports, and for self-service or development content.

Capacity overage billing is a safety net, not an operating model. Learn states that it costs three times the normal capacity rate. Surge protection is another guardrail: it limits how much compute background jobs can consume and rejects background jobs while it is active. Like scaling up, it does not remove the waste.

## How do you reduce Fabric capacity costs in 30 days?

My recommendation is a short, owner-driven reset instead of a long redesign:

1. **Week 1:** Export the top 10 items by CU seconds. Assign an owner to each.
2. **Week 2:** Centralize refresh scheduling. Stagger windows and delete duplicate refreshes. Use pipeline dependencies so one job waits for another instead of colliding.
3. **Week 3:** Publish the SQL vs Spark routing rule and isolate heavy engineering work from business reporting where they compete.
4. **Week 4:** Turn on showback with the Fabric Chargeback app, which shows what share of the capacity each workspace, item or domain uses, breaks utilization down by user and refreshes its data daily.

Then review weekly: for each top consumer decide to keep, fix, isolate or retire it. Showback works because it ends the idea of a free shared pool. For how to set that up across teams, see [showback vs chargeback](https://www.m365.fm/community/u/mirko-p/blog/showback-vs-chargeback-allocating-cloud-cost-to-teams/).

## Sources

- [Evaluate and optimize your Microsoft Fabric capacity](https://learn.microsoft.com/en-us/fabric/enterprise/optimize-capacity)
- [Understand capacity throttling in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/enterprise/throttling)
- [Understand the metrics app compute page](https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app-compute-page)
- [What is the Microsoft Fabric Chargeback app?](https://learn.microsoft.com/en-us/fabric/enterprise/chargeback-app)
- [Cost optimization for Microsoft Fabric (Azure Well-Architected Framework)](https://learn.microsoft.com/en-us/azure/well-architected/microsoft-fabric/cost-optimization)
