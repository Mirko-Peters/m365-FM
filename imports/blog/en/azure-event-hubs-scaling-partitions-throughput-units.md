---
title: "Azure Event Hubs Scaling: Partitions, Throughput Units, Tiers"
summary: "Azure Event Hubs scaling depends on two settings: capacity (TUs, PUs or CUs) sets the namespace limit, partitions set how many consumers read in parallel."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [azure-event-hubs, event-hubs-partitions, event-hubs-consumer-groups, azure-functions, apache-kafka]
video: HD-ADEbEieQ
video_title: "How to Handle Millions of Events per Second with Azure Event Hubs"
video_date: 2026-10-31
keypoints:
  - "One Standard-tier throughput unit allows up to 1 MB/s or 1,000 events/s ingress and up to 2 MB/s or 4,096 events/s egress."
  - "A Standard namespace can have up to 40 throughput units, shared by all event hubs in that namespace."
  - "Partition count doesn't change the price. Cost depends on throughput units, processing units or capacity units."
  - "Basic and Standard event hubs can't change their partition count after creation. Premium and Dedicated can increase it, never decrease it."
  - "The number of partitions is the maximum number of parallel consumers per consumer group, and the cap for Azure Functions instances."
  - "Auto-inflate works only in the Standard tier and doesn't scale throughput units back down when traffic drops."
faq:
  - q: "What happens when an event hub exceeds its throughput units?"
    a: "Ingress is throttled and the client gets an EventHubsException with the reason ServiceBusy. Egress doesn't throw throttling exceptions, but it still can't go beyond the purchased capacity. Add throughput units, enable auto-inflate or move to Premium."
  - q: "Can I add partitions to an existing Standard event hub?"
    a: "No. In Basic and Standard the partition count is fixed at creation. Premium and Dedicated let you increase it, but not decrease it, and adding partitions changes how partition keys map to partitions, which affects ordering."
  - q: "Does auto-inflate reduce throughput units after a spike?"
    a: "No. Microsoft states that auto-inflate doesn't automatically scale down when rates drop. Lower the count yourself on the Scale page or with automation once the peak is over."
  - q: "How many readers can share one partition in a consumer group?"
    a: "Microsoft recommends one active reader per partition per consumer group. Up to five non-epoch receivers can read the same partition, but each sees the same events, so it doesn't add processing throughput."
  - q: "Do more partitions make Event Hubs more expensive?"
    a: "No. Microsoft states that a Standard event hub with 32 partitions or with one partition costs the same at one throughput unit. Partitions add processing complexity, not cost."
---

You scale Azure Event Hubs with two separate settings. Capacity (throughput units in Standard, processing units in Premium, capacity units in Dedicated) sets how much data the namespace accepts. Partitions set how many consumers can read in parallel. You raise capacity at any time, but in Basic and Standard the partition count is fixed. To handle a very high event rate, you size both, and you size partitions before you create the hub.

Event Hubs is a managed streaming service: producers send events, the service keeps them for a retention period, and several applications read the same stream independently.

## How does Azure Event Hubs scaling work?

Throughput comes from the namespace. Parallelism comes from partitions. All partitions and consumers in an event hub share the capacity bought for the namespace, so more partitions without more capacity don't raise the ceiling.

| Lever | What it controls | Where it applies | Can you change it later? |
|---|---|---|---|
| Throughput units (TU) | Ingress and egress limit of the namespace | Basic, Standard (max 40) | Yes, manually or with auto-inflate (Standard only) |
| Processing units (PU) | Isolated CPU and memory for the namespace | Premium (1, 2, 4, 6, 8, 10, 12 or 16) | Yes |
| Capacity units (CU) | Single-tenant cluster capacity | Dedicated (10, more via support) | Yes |
| Partitions | Parallel readers per consumer group, ordering scope | All tiers | Basic and Standard: no. Premium and Dedicated: increase only |
| Consumer groups | Independent views of the same stream | Basic 1, Standard 20, Premium 100, Dedicated 1,000 | Yes |

## How many throughput units do you need?

To size throughput units, divide your peak ingress by 1 MB/s and your peak event rate by 1,000 events/s, and take the larger number. One Standard throughput unit allows up to 1 MB/s or 1,000 events/s ingress, whichever comes first, and up to 2 MB/s or 4,096 events/s egress.

Example: 2,000 sensors sending one 500-byte reading per second produce about 1 MB/s, but 2,000 events/s. The event count is the binding limit, so you need at least two throughput units, plus headroom for peaks and for every extra consumer group reading the stream.

When ingress exceeds the purchased units, Event Hubs throttles it and returns a ServiceBusy error. You can change the count manually on the namespace's **Scale** page or let auto-inflate raise it. Throughput units are billed by the hour with a minimum of one hour, so a short spike counts for the full hour.

The ceiling matters: a Standard namespace tops out at 40 throughput units, shared by every event hub in it. Multiplied by the per-unit limits, that works out to about 40 MB/s or 40,000 events/s of ingress (my calculation, not a figure Microsoft publishes). Beyond that you split the load across namespaces or move to Premium or Dedicated. Microsoft gives no fixed throughput per processing unit: it depends on your producers, consumers and processing rate. As an example, one Premium PU with one 100-partition event hub offers roughly 5 to 10 MB/s ingress and 10 to 20 MB/s egress.

## How do you enable auto-inflate in Event Hubs?

Open the namespace in the Azure portal, select **Settings** > **Scale**, tick **Enable** for auto-inflate, set the maximum number of throughput units and select **Save**. In an ARM template the properties are `isAutoInflateEnabled` and `maximumThroughputUnits`.

Two limits apply. Auto-inflate is supported only in the Standard tier, and it never scales down on its own. After a spike, the extra units remain and stay billed until you lower them.

My rule of thumb: set the auto-inflate maximum to a number you'd accept on an invoice, and add a scheduled job or alert that lowers the throughput units after known peaks.

## How many partitions should an event hub have?

Choose at least as many partitions as you need at peak load, because in Basic and Standard you can't change the count later. Microsoft's starting estimates are about 1 MB/s ingress and 2 MB/s egress per partition in Standard, and about 1 to 2 MB/s ingress and 2 to 5 MB/s egress per partition in Premium and Dedicated. Divide expected ingress and egress by these rates, take the larger result and validate it with a load test.

The maximum per event hub is 32 in Basic and Standard, 100 in Premium and 1,024 in Dedicated.

Three things decide the number in practice:

- **Consumer parallelism:** the partition count equals the maximum number of parallel consumers per consumer group. With 8 partitions, a ninth reader sits idle.
- **Ordering:** events with the same partition key land in the same partition and keep their order. Order is tied to a single partition. If you need absolute order across all events, you can't take advantage of many partitions.
- **Complexity:** many partitions make the processing side harder to run. Microsoft warns against simply picking the maximum.

My recommendation: in Standard, pick the partition count from your expected peak a year out, not from today's traffic. It's free, and recreating the hub later means migrating producers and consumers.

## How do consumers keep up at high event rates?

Give each downstream application its own consumer group, run one reader per partition, and checkpoint offsets to durable storage. Analytics, archiving and alerting then each read every event without blocking each other.

In AMQP, checkpointing is the consumer's job. Microsoft's guidance for Azure Blob Storage as a checkpoint store is a separate container per consumer group, a storage account in the same region as the application, and hierarchical namespace, soft delete and versioning turned off. After a crash, the reader resumes from its last checkpoint.

With [Azure Functions](https://www.m365.fm/entity/azure-functions/), target-based scaling uses the partition count as the limit for the maximum instance count. A function app reading a 32-partition hub can scale to valid counts such as 8, 16 or 32 instances. The default target per instance is `maxEventBatchSize`, which is 100 events from version 6.0.0 of the Event Hubs extension (10 before), and Microsoft warns that `batchCheckpointFrequency` above 1 can cause incorrect scaling.

## Which Event Hubs tier fits a high-volume workload?

Standard covers most workloads up to its 40-unit ceiling. Premium adds isolated resources, up to 100 partitions per hub and 90 days of retention. Dedicated is a single-tenant cluster for the largest steady loads.

| Limit | Basic | Standard | Premium | Dedicated |
|---|---|---|---|---|
| Max partitions per event hub | 32 | 32 | 100 | 1,024 |
| Consumer groups per event hub | 1 | 20 | 100 | 1,000 |
| Max retention | 1 day | 7 days | 90 days | 90 days |
| Max event or batch size | 256 KB | 1 MB | 1 MB | 20 MB |
| Capture | Not available | Billed per hour | Included | Included |

Producers can send over AMQP 1.0, HTTPS or the [Apache Kafka](https://www.m365.fm/entity/apache-kafka/) protocol (clients 1.0 and later). HTTPS can only send, not receive, so readers use AMQP or Kafka. Event Hubs is a stream, not a work queue. If you need transactions, duplicate detection or a dead-letter queue, Service Bus is the better fit. For reacting to resource events, use Event Grid. For an example of Event Grid in an event-driven Microsoft 365 setup, see [real-time Dataverse events and where Event Grid fits](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-dataverse-event-triggers-and-event-grid/).

## Sources

- https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-scalability
- https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-quotas
- https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-features
- https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-auto-inflate
- https://learn.microsoft.com/en-us/azure/event-hubs/enable-auto-inflate
- https://learn.microsoft.com/en-us/azure/azure-functions/functions-target-based-scaling
