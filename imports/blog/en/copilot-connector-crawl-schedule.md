---
title: "Copilot Connector Crawl Schedule: Full vs Incremental Setup"
summary: "Copilot connector crawl schedule: set full and incremental crawls on the Sync tab, from 15 minutes to 12 hours, so Copilot answers from current, permitted data."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [copilot-connectors, semantic-index, microsoft-search, copilot-grounding, graph]
video: dXLr4couMoo
video_title: "Why Your Enterprise AI is Blind   The Case for Graph Connectors"
video_date: 2026-10-20
keypoints:
  - "A synced Copilot connector is only as fresh as its last successful crawl. The Last sync time on the connection shows that moment."
  - "Crawl schedules are set on the Sync tab under Custom setup in the Microsoft 365 admin center, or edited later on the published connection."
  - "An incremental crawl syncs only new or changed items. A full crawl syncs everything and is needed for deletions, ACL updates, crawl rule and schema changes."
  - "Incremental crawls don't process permission updates, so removed access only leaves the index after a full crawl."
  - "Crawl frequency within a day ranges from 15 minutes to 12 hours, and system load can delay a crawl start by up to an hour."
  - "Custom connectors built on the Microsoft Graph connectors API can push item changes as events instead of waiting for a schedule."
faq:
  - q: "Can I start a Copilot connector crawl manually?"
    a: "Yes. Besides scheduled crawls, you can run an on-demand full or incremental crawl from the connection pane. On-demand crawls are disabled while the connection is in the Syncing state, and on-premises connections need Microsoft Graph connector agent 2.1.0.0 or later."
  - q: "Does pausing a connector remove its content from Copilot?"
    a: "No. A paused connection stops crawling until an admin resumes it, but the data already indexed stays searchable. That also means Copilot keeps answering from content that gets older every day the pause lasts."
  - q: "What happens to items when a connector keeps failing?"
    a: "Data indexed before the failure stays searchable. If connection failures stop delete detection from running reliably, items that aren't rediscovered during crawls for 28 days are removed from the Microsoft 365 index automatically."
  - q: "What happens if a crawl runs longer than the interval?"
    a: "The next scheduled crawl is skipped and queued. When the ongoing crawl completes, only the opposite crawl type (full or incremental) is picked from the skipped queue. A long full crawl therefore delays your next incremental crawl."
  - q: "Do federated connectors need a crawl schedule?"
    a: "No. Federated connectors fetch data in real time over the Model Context Protocol (MCP) and don't index content into Microsoft 365. The data stays in the source system, so there is no crawl to schedule."
---

The Copilot connector crawl schedule decides how often a synced connector copies changes from an external system into the Microsoft Graph index that Copilot and Microsoft Search read. You set it on the **Sync** tab when you deploy a connector: incremental crawls catch new and changed items between 15 minutes and 12 hours apart, and periodic full crawls catch deletions and permission changes.

## Why does the crawl schedule matter for Copilot answers?

Copilot can only ground an answer in what the index holds at that moment. Microsoft Learn says it plainly: a connection "is as fresh as the last sync time."

Think about a ticket status, an approval state or a credit hold in an external system. If that value changed an hour ago and the connector crawls every six hours, Copilot answers with the old value, and it sounds just as confident. The crawl schedule is where you decide how old an answer is allowed to be for each kind of data. If you are new to the concept, start with [what Microsoft Graph connectors are](https://www.m365.fm/community/u/mirko-p/blog/microsoft-graph-connectors-explained/).

## What is the difference between a full and an incremental crawl?

An incremental crawl processes only items created or modified since the last successful crawl. A full crawl processes every item again, regardless of earlier crawls.

| | Incremental crawl | Full crawl |
|---|---|---|
| What it syncs | New or changed items since the last successful crawl | All items in the source |
| Speed | Fast | Slow on large sources |
| Detects deleted items | No | Yes |
| Updates permissions (ACLs) | No | Yes |
| Applies crawl rule and schema changes | No | Yes |
| Recovers from failed incremental crawls | No | Yes |
| Available on every connector | No | Yes |

Incremental refresh isn't available for every data source. Where it exists, it's optional and enabled by default. The bigger catch: Microsoft Learn states that incremental crawls don't currently process permission updates. If someone loses access in the source system, they can still see that item in Copilot until the next full crawl. That is a security question, not only a freshness question, and it ties directly to [identity mapping for Copilot connectors](https://www.m365.fm/community/u/mirko-p/blog/copilot-connector-identity-mapping-entra-id/).

## How do I set the Copilot connector crawl schedule?

You set the schedule on the **Sync** tab during deployment, or later by editing the published connection. Every connector type comes with a default schedule that you can override.

1. In the Microsoft 365 admin center, open the connector and choose **Custom setup**. It has three tabs: **Users**, **Content** and **Sync**.
2. On the **Sync** tab, configure the full crawl and, where supported, the incremental crawl separately.
3. For each crawl type, set:
   - **Recurrence**: daily, weekly, biweekly or every four weeks. Microsoft Learn labels the last option "monthly" in its Sync tab overview and "every four weeks" in its scheduling guidelines.
   - **Days**: specific weekdays.
   - **Frequency**: a repeat interval within the day, from 15 minutes to 12 hours, or run once a day.
   - **Start time**: when the crawl begins.
4. Leave fields blank if you want the service to pick an optimal start time. **Reset** restores the connector's default schedule.
5. Deploy to a subset of users first, as Microsoft recommends, and watch the first crawls before a wider rollout.

Two scheduling behaviors affect your plan. System load can delay a crawl start by up to an hour, so a 15-minute interval is a target, not a promise. And if a crawl overlaps the next scheduled one, that crawl is skipped and queued, and after the running crawl completes only the opposite type runs from the queue. A full crawl that takes four hours therefore delays the incremental crawls planned in that window.

## How often should each connector crawl?

Base the interval on how fast the source data changes and how costly a stale answer is. There is no single right setting.

**My rule of thumb:**

| Data in the source | Incremental crawl | Full crawl |
|---|---|---|
| Status fields: tickets, approvals, orders | Every 15 to 60 minutes | Daily, outside business hours |
| CRM records and project data | Every 1 to 4 hours | Daily or weekly |
| Wikis, knowledge base articles, policies | Every 12 hours or daily | Weekly |
| Archives and audit logs | Daily | Weekly or every four weeks |
| Sources where access changes often | Any of the above | Daily, because only full crawls update ACLs |

My recommendation: base the full crawl interval on how quickly permission changes must reach Copilot, and the incremental interval on how quickly content changes must reach it. Teams usually tune only the incremental crawl and forget that permission removals wait for the full crawl.

## Can a Copilot connector update in real time?

Not with a crawl schedule: 15 minutes is the shortest interval. For data that must be current to the minute, use one of two alternatives.

**Push changes with the Microsoft Graph connectors API.** A custom connector can create, update and delete external items directly with `PUT`, `PATCH` and `DELETE` calls on `/external/connections/{id}/items/{itemId}`. Microsoft Learn recommends event-based pushes for dynamic or sensitive data such as item status, and scheduled pushes for content-rich data such as wikis. When a status changes in your ERP, your integration sends that one item instead of waiting for the next crawl.

**Use a federated connector.** Federated connectors use the Model Context Protocol to fetch data in real time and don't index content into Microsoft 365. The trade-off is covered in [synced vs federated Copilot connectors](https://www.m365.fm/community/u/mirko-p/blog/synced-vs-federated-copilot-connectors/).

## How do I check when a Copilot connector last crawled?

Open the **Your connections** tab and read the **Connection state** and **Last sync time** columns. The states mean:

- **Syncing**: a crawl is running. On-demand crawls are disabled.
- **Ready**: no crawl is running. Content is as fresh as the Last sync time.
- **Paused**: an admin paused crawls. Indexed data stays searchable but stops updating.
- **Failed**: a permanent error needs manual action. Microsoft posts a notification in the service health dashboard under **Issues**.

Temporary failures resume automatically. If failures keep delete detection from running, items not rediscovered for 28 days are removed from the index. My recommendation: put Last sync time on a weekly admin check for every connection that feeds Copilot. A connection that says Ready can still be days behind. More on the connector family is on the [Copilot connectors entity page](https://www.m365.fm/entity/copilot-connectors/).

## Sources

- [Deploy connectors in the Microsoft 365 admin center (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/deployment-overview)
- [Configure a Copilot connector (Microsoft Learn)](https://learn.microsoft.com/microsoftsearch/configure-connector)
- [Manage Copilot connectors (Microsoft Learn)](https://learn.microsoft.com/microsoftsearch/manage-connector)
- [Microsoft 365 Copilot connectors overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/overview)
- [Create, update and delete items added by a custom connector (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/connecting-external-content-manage-items)
