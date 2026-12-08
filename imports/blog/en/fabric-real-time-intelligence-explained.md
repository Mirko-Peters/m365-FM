---
title: "Fabric Real-Time Intelligence Explained: Parts, Uses, Limits"
summary: "Fabric Real-Time Intelligence is the Microsoft Fabric workload that ingests, stores, shows and acts on data in motion. Parts, uses, limits and when to skip it."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [fabric-real-time-intelligence, eventstream, eventhouse, fabric-data-activator, kql, fabric-capacity]
video: f0gh1YksX98
video_title: "Microsoft Fabric Real-Time Intelligence: The Complete Guide"
video_date: 2026-11-26
keypoints:
  - "Fabric Real-Time Intelligence is a Microsoft Fabric workload for finding, transforming, storing, visualizing and acting on streaming data and events."
  - "Microsoft states that data does not have to flow at high rates and volumes to use Real-Time Intelligence. The value comes from reacting to events."
  - "The Real-Time hub is automatically provisioned in every Fabric tenant and needs no setup."
  - "Eventstreams need at least an F4 capacity and document a 1 MB message size, up to 90 days of retention and at-least-once delivery."
  - "A new KQL database keeps and caches data for 3,650 days by default. Set both policies on purpose."
  - "Fabric Activator can show how often a rule would have fired on historical data before you activate it."
faq:
  - q: "Is Fabric Real-Time Intelligence the same as Azure Data Explorer?"
    a: "No. Azure Data Explorer is a separate Azure service, and Microsoft lists it as an eventstream source (in preview), so you can bring its data into Fabric. Real-Time Intelligence stores data in an eventhouse inside Fabric, with OneLake availability and Fabric capacity instead of a separate Azure resource."
  - q: "Do I have to learn KQL to use Real-Time Intelligence?"
    a: "Not on day one. Eventstreams are built on a no-code canvas, Activator rules need no code, and Microsoft lists Kusto copilot and a no-code query exploration experience. KQL querysets also support many SQL functions. For anything beyond simple dashboards, basic KQL pays off quickly."
  - q: "Can Activator start a Power Automate flow or a Fabric pipeline?"
    a: "Yes. Microsoft Learn lists email, Teams notifications and Power Automate flows as actions, plus Fabric items such as pipelines, notebooks, Spark jobs, dataflows, User Data Functions and copy jobs."
  - q: "Why does the first query on my eventhouse take a few seconds?"
    a: "An eventhouse suspends itself when it is not in use to save cost, and Microsoft says reactivation can add a few seconds of latency. If that delay matters, enable the Capacity Planner setting so the eventhouse stays active."
  - q: "Should I replace scheduled Power BI refreshes with Real-Time Intelligence?"
    a: "Only where a faster answer changes a decision. Numbers that move once a day are served well by a scheduled refresh, and it puts less load on shared capacity. Keep Real-Time Intelligence for events that need a reaction within minutes."
---

Fabric Real-Time Intelligence is the Microsoft Fabric workload that collects streaming data, stores it in an eventhouse, shows it on live dashboards and triggers actions with Activator. You need it when a decision changes because you learn about an event minutes after it happens instead of tomorrow morning. Data volume is not the test.

This guide covers the five components, how one event moves through them, how Real-Time Intelligence fits next to Power BI and Azure, and the limits that decide whether it is worth switching on.

## What is Fabric Real-Time Intelligence?

Microsoft describes Real-Time Intelligence as a service that lets everyone in an organization extract insights and visualize their data in motion. It is one workload inside [Microsoft Fabric](https://www.m365.fm/entity/fabric/), so it shares OneLake storage, workspaces, governance and capacity with the rest of the platform.

The key shift is from schedule to event. A scheduled report tells you what already happened. An event-driven system reacts while you can still act. In Microsoft's words, even though it is called "real-time", your data doesn't have to flow at high rates and volumes. A sensor that reports every few minutes is a valid use case if the reaction matters.

## Which components make up Fabric Real-Time Intelligence?

Five building blocks carry most setups: the Real-Time hub, eventstreams, eventhouses with KQL databases, Real-Time dashboards and Activator.

| Component | What it does | Code needed? | Key fact from Microsoft Learn |
|---|---|---|---|
| Real-Time hub | Tenant-wide place to discover, ingest and manage streaming data | No | Provisioned automatically in every Fabric tenant |
| Eventstream | Ingests, transforms and routes events | No (SQL operator in preview) | Needs at least F4 capacity |
| Eventhouse / KQL database | Stores and queries time-based event data | KQL (plus many SQL functions) | Built to query billions of events in seconds |
| Real-Time dashboard | Shared live view of the data | No | Supports natural language and Copilot |
| Activator | Watches data and runs actions when a rule matches | No | Subsecond response for stateless rules on streaming data |

An **eventstream** pulls events from sources such as Azure Event Hubs, Azure IoT Hub, Azure Service Bus, database change data capture feeds, Apache Kafka, Amazon Kinesis Data Streams or Google Cloud Pub/Sub. On a canvas you add operators like Filter, Manage fields, Aggregate, Group by, Union, Expand and Join, then route the result to an eventhouse, a lakehouse, a derived stream, a custom endpoint or Activator. Eventstreams also offer an Apache Kafka endpoint for existing Kafka clients.

An **eventhouse** is a container for one or more KQL databases. Data is organized automatically by arrival time, which keeps time-window queries fast. Queries use [KQL](https://www.m365.fm/entity/kql/) (Kusto Query Language) in a KQL queryset, which also supports many SQL functions, and Kusto copilot can draft a first query from a plain-language question.

**Activator** is a no-code event detection engine. Its actions include email, Teams notifications, Power Automate flows and Fabric items such as pipelines, notebooks and dataflows.

## How does one event travel through Real-Time Intelligence?

A reading moves from source to eventstream to eventhouse, then to a dashboard and an Activator rule. Take a cold-chain shipment with a temperature sensor:

1. The sensor sends readings to Azure IoT Hub, which you connect as an eventstream source from the Real-Time hub.
2. The eventstream drops unused fields, converts units and routes clean events to a table in a KQL database.
3. A Real-Time dashboard or Power BI report shows temperature per package.
4. An Activator rule watches the average temperature per package over a three-hour window and messages the technician on duty when it crosses your threshold.

Activator uses a **lookback period**, the span of historical data it reads to evaluate a rule, so late-arriving readings still count. Microsoft's own example uses a six-hour lookback for a three-hour average.

## Where does Fabric Real-Time Intelligence fit with Power BI and Azure?

It stores data once and lets other tools reuse it. Eventhouse data can be made available in OneLake, at database or table level, so Spark, the warehouse and Power BI read the same data without exports. Activator can also watch Power BI reports and Real-Time dashboards.

Azure is usually where events start. My assessment: separate Azure services such as Azure Stream Analytics and Azure Data Explorer still make sense when a team wants to run and tune each stage as its own resource. Fabric bundles the stages into one experience on shared capacity, with eventstreams, eventhouses and Activator in the same workspace. If you are new to the platform, start with [what Microsoft Fabric is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/).

## What are the limits of Fabric Real-Time Intelligence?

The limits that matter most are shared capacity, storage policies and stream guarantees.

- **Capacity:** eventstreams need at least an F4 capacity. Every workload on that capacity draws from the same pool of capacity units, so a busy eventhouse can slow other teams' reports. See [how to prevent Fabric capacity throttling](https://www.m365.fm/community/u/mirko-p/blog/prevent-fabric-capacity-throttling-and-smoothing-overages/).
- **Retention and caching:** a new KQL database keeps data for 3,650 days and caches it for 3,650 days by default. Change both under **Manage** > **Data policies**. The caching period can't exceed the retention period.
- **Eventstream guarantees:** messages up to 1 MB, retention up to 90 days, at-least-once delivery. Design for duplicate events.
- **Cold start:** an eventhouse suspends when unused, and reactivation can add a few seconds. The **Capacity Planner** setting keeps it always active.
- **Alert noise:** Activator shows how often a rule would have fired on historical data before you activate it. Use that preview before anyone gets a notification.

## When should you use Real-Time Intelligence instead of a scheduled report?

Use it when a faster answer changes what someone does. Microsoft lists automotive, manufacturing, IoT, fraud detection, business operations and anomaly detection as typical scenarios, plus AI scenarios such as monitoring agent telemetry and content safety signals.

My rule of thumb: if you can't name the decision someone would make differently in the next few minutes because of the data, keep the scheduled refresh. Real-time is a tool for decisions that can't wait, not a maturity badge.

## How do you start with Fabric Real-Time Intelligence?

Start small and on purpose:

1. Open the Real-Time hub, which already exists in your tenant, and connect one source. The eventstream **Sample data** source works for practice.
2. Build one loop end to end: one eventstream, one KQL table, one dashboard tile, one Activator rule.
3. Set retention and caching deliberately and write down why.
4. Talk to the capacity owner before you scale up, because Real-Time Intelligence shares that capacity.

My recommendation: prove the smallest loop works before adding a second source or complex transformations.

## Sources

- [What is Real-Time Intelligence in Microsoft Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/overview)
- [Microsoft Fabric eventstreams overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/overview)
- [Eventhouse overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/eventhouse)
- [Data retention and caching policies (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-policies)
- [What is Fabric Activator? (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-introduction)
- [Real-Time hub overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-hub/real-time-hub-overview)
