---
title: "Fabric Real-Time hub: How to connect sources and set alerts"
summary: "Fabric Real-Time hub setup in practice: open it, connect Azure Event Hubs or Fabric events as a stream, and set an Activator alert without writing code."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [fabric-real-time-intelligence, eventstream, fabric-data-activator, azure-event-hubs, fabric-capacity]
video: 9pWd0e_Ba5M
video_title: "Microsoft Fabric Real-Time Hub: The Ultimate Beginner's Guide"
video_date: 2026-12-06
keypoints:
  - "The Fabric Real-Time hub is provisioned automatically in every Microsoft Fabric tenant and needs no extra setup or management steps."
  - "You open the Real-Time hub by selecting Real-Time in the left navigation bar of the Fabric experience."
  - "Connecting Azure Event Hubs from the Real-Time hub needs a workspace on a Fabric capacity or trial with Contributor or higher permissions."
  - "Every streaming source you connect through Add data creates an eventstream, and the stream name ends in -stream."
  - "An alert on a stream monitors each event, each event that meets a condition, or each event grouped by a field, and saves the rule in an Activator item."
  - "Eventstreams need at least an F4 capacity and document a 1 MB message size, up to 90 days of retention and at-least-once delivery."
faq:
  - q: "Do I have to enable the Real-Time hub in the Fabric admin portal?"
    a: "No. Microsoft Learn states that every Fabric tenant is automatically provisioned with the Real-Time hub and that no extra setup or management steps are needed. What you still need is a workspace on a Fabric capacity or trial to create eventstreams and Activator items."
  - q: "Why does my stream not show the Set alert option?"
    a: "The alert flow in Microsoft Learn starts from a data stream whose parent is an eventstream. Check that the stream comes from a running eventstream you can access. For KQL tables, the hub offers other actions such as explore data, endorse and detect anomalies (preview)."
  - q: "Can I connect an event hub that sits behind a firewall?"
    a: "Yes, but not over the public path. Microsoft Learn says an event hub in a protected network must be connected through a managed private endpoint. Otherwise the event hub must be publicly accessible and not behind a firewall."
  - q: "Which consumer group should the Real-Time hub use?"
    a: "The wizard defaults to $Default, and you can enter a custom one. My recommendation: create a dedicated consumer group for Fabric so the eventstream does not compete with other readers of the same event hub."
  - q: "Where is the alert rule stored after I create it?"
    a: "In a Fabric Activator item. During setup you pick a workspace and either an existing Activator item or a new one. After creation you can open the rule in the Activator editor and change the condition, the message or the action."
---

The Fabric Real-Time hub is used in three steps: open **Real-Time** in the Fabric navigation, connect a source through **Add data** so it becomes a stream, then select the stream and choose **Set alert** to start an action. The hub already exists in every Fabric tenant. You only need a workspace on a Fabric capacity or trial.

| Step | Where in Fabric | Result |
|---|---|---|
| 1. Open the hub | **Real-Time** in the left navigation | Streaming data page with your streams and KQL tables |
| 2. Connect a source | **Add data**, for example the **Azure** tab | A new eventstream whose stream name ends in `-stream` |
| 3. Set an alert | Select the stream, then **Set alert** | A rule saved in a Fabric Activator item |

## What is the Fabric Real-Time hub?

The Real-Time hub is the tenant-wide, logical place for streaming data in Microsoft Fabric. It lists every stream and KQL table you can access, connects new sources and lets you act on events. Data in motion means data that keeps arriving, such as payments, sensor readings or file changes. An event is one thing that happened, and a stream is the flow of those events.

It sits inside [Fabric Real-Time Intelligence](https://www.m365.fm/entity/fabric-real-time-intelligence/). For the wider workload with eventhouses and dashboards, see [Fabric Real-Time Intelligence explained](https://www.m365.fm/community/u/mirko-p/blog/fabric-real-time-intelligence-explained/).

## How do you open the Real-Time hub?

Sign in to fabric.microsoft.com and select **Real-Time** in the left navigation bar. If you see **Power BI** at the bottom left, switch to the **Fabric** experience first.

The hub has these pages:

| Page | What you do there |
|---|---|
| Streaming data | Home page with your streams and the KQL tables available to you |
| Add data | Connect streaming sources, Azure services and samples |
| Business events | Define, publish and consume your own business events |
| Fabric events | Subscribe to Fabric system events, such as job or OneLake events |
| Azure events | Subscribe to Azure system events, such as Blob Storage changes |
| Rules (preview) | Review, start and stop Activator rules and recent activations |
| Event schema registry | Search and manage registered event schemas |

On a stream you can preview data, endorse it, open the underlying eventstream or set an alert. On a KQL table you can explore data, open the KQL database, endorse it, detect anomalies (preview), create a Real-Time dashboard (preview) or add it to a data agent.

## Which sources can you connect to the Real-Time hub?

The hub connects Microsoft streaming services, database change feeds, other clouds and platform events. Each one creates an [eventstream](https://www.m365.fm/entity/eventstream/) in a workspace you choose.

- **Microsoft streaming sources:** Azure Event Hubs, Azure Service Bus, Azure IoT Hub.
- **Database CDC feeds:** Azure SQL Database, Azure SQL Managed Instance, SQL Server on a VM, PostgreSQL, MySQL and Azure Cosmos DB. Change data capture (CDC) reads only the changes instead of copying the whole database.
- **Kafka:** Apache Kafka, Confluent Cloud Kafka, Amazon Managed Streaming for Apache Kafka.
- **Other clouds:** Google Cloud Pub/Sub, Amazon Kinesis Data Streams.
- **Fabric events:** capacity overview, workspace item, OneLake and job events.
- **Azure events:** storage account events.

## How do you connect Azure Event Hubs as a stream?

Use the **Azure** tab on the **Add data** page, which Microsoft recommends over **All sources**.

You need a workspace on a Fabric capacity or trial with Contributor or higher permissions, plus permission to read the event hub's access keys.

1. Select **Real-Time**, then **Add data**, then the **Azure** tab.
2. Hover over your Event Hubs namespace in the list and select the **Connect** button that appears.
3. Select the **event hub**, the **key name**, a **consumer group** (default `$Default`) and the **data format**, for example JSON or Avro.
4. Under **Stream details**, pick the Fabric workspace and name the eventstream. The stream name is the eventstream name plus `-stream`.
5. Select **Review and connect**, then **Connect**.

The stream then appears under **Recent streaming data** on the home page. With **Extended features** you can also set a starting position (earliest, latest or a specific point in time) and assign schemas from the event schema registry.

**Pitfall:** an event hub behind a firewall will not connect over the public path. Microsoft requires a managed private endpoint for event hubs in a protected network.

## How do you set an alert on a stream?

Select a stream whose parent is an eventstream, choose **Set alert**, define the condition and the action, and save it to an Activator item. No code is required.

The **Monitor** section offers three options:

- **On each event:** every event triggers the action.
- **On each event when:** a field, a condition and a value, for example temperature greater than 8.
- **On each event grouped by:** a grouping field such as a package or device ID, then a field to filter on, a condition and a value.

The **Action** section offers email, a Teams message (individual, group chat or channel post), a Fabric activity (pipeline, notebook, dataflow, Spark job, function, copy job or publish business event (preview)) or a custom action that runs a Power Automate flow. Under **Save location** you select the workspace and an existing or new [Fabric Activator](https://www.m365.fm/entity/fabric-data-activator/) item, then select **Create**.

For Fabric events, point to an event group on the **Fabric events** page and choose **Set alert** or **Create eventstream**.

My recommendation: use **grouped by** for device or order data. A plain "on each event when" rule fires on every matching reading, and noisy rules get ignored.

## What does the Real-Time hub cost, and which limits apply?

The eventstreams and Activator items you build on it run on [Fabric capacity](https://www.m365.fm/entity/fabric-capacity/). Microsoft Learn states that eventstreams need at least an F4 capacity. For Activator, Microsoft says you only incur cost while activators are actively running.

Limits that shape your design:

| Limit | Value |
|---|---|
| Minimum capacity for eventstreams | F4 |
| Maximum message size | 1 MB |
| Maximum retention of event data | 90 days |
| Delivery guarantee | At least once |

At-least-once delivery means a consumer can see the same event twice. If an alert starts a pipeline or opens a ticket, that action must handle duplicates. For sizing, see [Microsoft Fabric pricing explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-fabric-pricing-explained-capacity-licenses/).

## What mistakes should you avoid with the Real-Time hub?

- **Streaming everything.** Keep the real-time path for data that drives an immediate decision.
- **Skipping data quality.** One bad record flows into every downstream item. Filter or validate in the eventstream, close to the source.
- **Alerts without an owner.** Every rule that sends mail or starts a workflow needs an owner and a review date. Use the **Rules (preview)** page to see what is running.

## Sources

- [Introduction to Fabric Real-Time hub (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-hub/real-time-hub-overview)
- [Get started with Fabric Real-Time hub (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-hub/get-started-real-time-hub)
- [Add Azure Event Hubs as a source in Real-Time hub (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-hub/add-source-azure-event-hubs)
- [Set alerts on streams in Real-Time hub (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-hub/set-alerts-data-streams)
- [Explore Fabric events in Real-Time hub (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-hub/explore-fabric-events)
- [Business events overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-hub/business-events/business-events-overview)
- [Microsoft Fabric eventstreams overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/overview)
- [What is Fabric Activator? (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-introduction)
