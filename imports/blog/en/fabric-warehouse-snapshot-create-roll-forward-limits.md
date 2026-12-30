---
title: "Fabric Warehouse Snapshot: Create, Roll Forward, and Limits"
summary: "A Fabric warehouse snapshot is a read-only, point-in-time view of a warehouse. Learn to create it, roll it forward after ETL, and avoid its schema limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-31
render: v2
topics: [fabric-warehouse-snapshots, fabric-warehouse, etl, transact-sql, data-provenance, audit-readiness]
video: 8onBbEF1z68
video_title: "Microsoft Fabric Warehouse Snapshots: Stop Unreliable Data"
video_date: 2026-12-29
keypoints:
  - "A Fabric warehouse snapshot is a read-only child item that shows its parent warehouse at one point in time, without separate storage."
  - "ALTER DATABASE with SET TIMESTAMP = CURRENT_TIMESTAMP rolls a snapshot forward while consumers keep the same connection."
  - "Warehouse snapshots are limited by the parent's data retention: 30 days by default, configurable from 1 to 120 days."
  - "A warehouse snapshot freezes data, not schema: objects altered or dropped in the parent warehouse can break reports on the snapshot."
  - "Workspace admins, members and contributors can move a snapshot's timestamp, so a snapshot is not a tamper-proof archive."
  - "Power BI can use warehouse snapshots in Import or DirectQuery mode, but not in Direct Lake mode."
faq:
  - q: "Are Fabric warehouse snapshots generally available?"
    a: "Yes. Microsoft has announced general availability. The preview only covered warehouses created after March 2025, while the released version works with any existing warehouse. Snapshots aren't supported on the SQL analytics endpoint of a lakehouse."
  - q: "Can one warehouse have several snapshots?"
    a: "Yes. Microsoft supports multiple snapshots for the same parent warehouse, for example hourly, daily or weekly ones. Each needs a unique name that also differs from the warehouse and SQL analytics endpoint names."
  - q: "What happens to running queries when a snapshot is rolled forward?"
    a: "They finish against the version of the data they started with. Queries that start afterwards see the new state. Microsoft describes the update as immediate, as if it were a single atomic transaction."
  - q: "What happens to snapshots when I restore the warehouse?"
    a: "The associated snapshots are restored automatically with the warehouse. A restore overwrites the current warehouse, so don't use it just to look up an old figure. Query a snapshot or use time travel instead."
  - q: "Can I create a OneLake shortcut to a warehouse snapshot?"
    a: "No. Microsoft lists warehouse snapshots as unsupported sources for OneLake shortcuts. Connect through the snapshot's SQL connection string instead."
---

A Fabric warehouse snapshot is a read-only view of a Microsoft Fabric warehouse at a specific point in time. You create it in the Fabric portal under **Management > New warehouse snapshot**, then move it forward with `ALTER DATABASE ... SET TIMESTAMP`. It freezes data, not schema, and reaches back 30 days by default, 120 at most.

## What is a Fabric warehouse snapshot?

A warehouse snapshot is a child item of a warehouse with its own name in the workspace. You connect to it and run `SELECT` queries as you would with the parent, but you can't change data or create views in it.

The design is zero-copy: Microsoft lists "no separate storage" and "no parquet files" for snapshots. It relies on data versions the parent warehouse already keeps. Those do use [OneLake](https://www.m365.fm/entity/onelake/) storage, and the cost grows with retention and with how much data you modify.

New to the parent item? Start with [what Fabric Data Warehouse is](https://www.m365.fm/community/u/mirko-p/blog/what-is-fabric-data-warehouse/).

## Why use a warehouse snapshot for reporting?

A warehouse snapshot keeps report figures stable while ETL loads run. A load often has several transactions, and a query can run between them: sales may already be updated while returns are not. A snapshot hides these in-between states as long as you move its timestamp only after the load.

## How do you create a warehouse snapshot in Fabric?

You need a warehouse on an active or trial capacity and the Admin, Member or Contributor workspace role.

1. Open the warehouse in the Fabric portal.
2. In the ribbon, under **Management**, select **New warehouse snapshot**.
3. Give it a unique name and choose the point in time. It must be within retention and not earlier than the warehouse's creation.
4. Open the snapshot's **Settings** and copy the **SQL connection string**.
5. Connect your reports to the snapshot instead of the warehouse.

For automation, the Fabric REST API has a Create Warehouse Snapshot operation that also supports service principals and managed identities. If you leave out `snapshotDateTime`, it uses the current time.

One correction to the video: it uses `CREATE SNAPSHOT`, `sys.snapshots` and `AT SNAPSHOT`, but Microsoft's snapshot documentation contains none of them. You create snapshots in the portal or through the API, and use T-SQL to query and roll them.

To delete a snapshot, open its context menu in the workspace item list and select **Delete**.

## How do you roll a warehouse snapshot forward after ETL?

Run `ALTER DATABASE` with `SET TIMESTAMP` in the context of the parent warehouse. Microsoft's guide describes no automatic refresh, so make this the last step of your load. The statements follow Microsoft's documentation; I haven't run them for this article. The snapshot name is an example.

```sql
-- Move the snapshot to the current state
ALTER DATABASE [Sales_Current]
SET TIMESTAMP = CURRENT_TIMESTAMP;

-- Or to a specific UTC time within retention
ALTER DATABASE [Sales_Current]
SET TIMESTAMP = '2026-12-29T18:10:00.00';
```

In the portal, use **Capture new state** from the snapshot's context menu and pick **Current** or an earlier time within retention. To list all snapshots with their timestamps:

```sql
SELECT snapshot_name = v.name
, source_warehouse_name = s.name
, snapshot_timestamp = DATABASEPROPERTYEX(v.name,'TIMESTAMP')
FROM sys.databases AS v
INNER JOIN sys.databases AS s ON v.source_database_id=s.database_id;
```

My recommended order: load, transform, validate, roll forward. If validation fails, stop. The snapshot keeps yesterday's state, and a [pipeline failure alert](https://www.m365.fm/community/u/mirko-p/blog/fabric-pipeline-failure-alerts-email-on-fail/) tells you to act before the snapshot expires.

## What are the limits of Fabric warehouse snapshots?

Retention and schema changes matter most.

- **Retention:** The default is 30 days, and a workspace admin can set 1 to 120 days per warehouse. Individual snapshots can't have their own retention.
- **Order of changes:** A snapshot takes its access boundary from the parent's retention setting at creation. Raise retention before you create the snapshot. Raising it doesn't bring back history that was already cleaned up.
- **Lowering retention:** History outside the shorter window is permanently removed. Check your oldest snapshot's timestamp first.
- **Schema:** Tables, views and stored procedures modified after the snapshot timestamp become invalid in the snapshot. The video promises protection from schema drift, but Microsoft says the stable reporting promise covers data, not schema.
- **Permissions:** Snapshots inherit them from the parent, and changes apply instantly. If you deny access today, yesterday's snapshot is denied too.
- **Power BI:** Import and DirectQuery work, Direct Lake doesn't. See [Direct Lake vs Import vs DirectQuery](https://www.m365.fm/community/u/mirko-p/blog/direct-lake-vs-import-vs-directquery/).

An admin raises retention with this statement, run in the warehouse:

```sql
ALTER DATABASE CURRENT
SET TIME_TRAVEL_RETENTION_PERIOD = 120 DAYS;
```

## Warehouse snapshot vs time travel vs table clone vs restore point

Use a snapshot for stable reporting on a whole warehouse, time travel for a one-off query, a clone for a table you want to keep or change, and a restore point for recovery.

| | Warehouse snapshot | Time travel | Table clone | Restore point |
|---|---|---|---|---|
| Scope | Whole warehouse | One `SELECT` statement | One table | Whole warehouse |
| Writable | No | No | Yes, independent of the source | Replaces the current warehouse |
| How far back | Up to 120 days | Up to 120 days | Creation up to 120 days back; stays until deleted | Up to 120 days |
| Who can use it | Viewer and above, plus users the warehouse is shared with, can query | Viewer and above | Contributor and above can create | Only workspace admins can restore |
| Best for (my view) | Dashboards, month-end reports | Checking an old value | Test copies, keeping key tables | Undoing serious damage |

The 120 days depend on your setting; the default is 30. Time travel uses `OPTION (FOR TIMESTAMP AS OF ...)`, which isn't supported in Power BI Desktop's DirectQuery mode.

## How long can you keep a month-end snapshot?

A month-end snapshot is usable for 120 days at most, and only if retention is set that high. The video suggests keeping such snapshots indefinitely, which doesn't work.

Create a separate snapshot at the close and don't roll it forward. Finance can then rerun the same report on the same data while the snapshot is within retention and the schema stays unchanged. For longer reproducibility, Microsoft suggests exporting snapshot data to external storage. My recommendation: copy the closed period into dedicated tables as part of the close, and avoid changing tables that finance reports use until sign-off.

## Can you use a warehouse snapshot as audit evidence?

Only together with other records, because any admin, member or contributor can move a snapshot's timestamp. My minimum evidence pack:

1. Snapshot name and timestamp from the query above
2. The exact SQL text and its result
3. The pipeline run ID and validation result
4. The approval for the close

A snapshot alone isn't proof of [data provenance](https://www.m365.fm/entity/data-provenance/). Give report readers the Viewer role, keep the other roles small, and record the timestamp somewhere those users can't edit.

## Sources

- [Warehouse snapshots](https://learn.microsoft.com/en-us/fabric/data-warehouse/warehouse-snapshot)
- [Create and manage a warehouse snapshot](https://learn.microsoft.com/en-us/fabric/data-warehouse/create-manage-warehouse-snapshot)
- [Create Warehouse Snapshot (REST API)](https://learn.microsoft.com/en-us/rest/api/fabric/warehousesnapshot/items/create-warehouse-snapshot)
- [Warehouse Snapshots in Microsoft Fabric (Generally Available)](https://blog.fabric.microsoft.com/en-US/blog/warehouse-snapshots-in-microsoft-fabric-freeze-data-unlock-reliable-reporting/)
- [Data retention in Fabric Data Warehouse](https://learn.microsoft.com/en-us/fabric/data-warehouse/data-retention)
- [How to configure data retention](https://learn.microsoft.com/en-us/fabric/data-warehouse/how-to-configure-retention)
- [Query data as it existed in the past (time travel)](https://learn.microsoft.com/en-us/fabric/data-warehouse/time-travel)
- [Clone table](https://learn.microsoft.com/en-us/fabric/data-warehouse/clone-table)
- [Restore in-place from a restore point](https://learn.microsoft.com/en-us/fabric/data-warehouse/restore-in-place)
