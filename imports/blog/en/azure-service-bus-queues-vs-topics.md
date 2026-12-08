---
title: "Azure Service Bus Queues vs Topics: When to Use Which"
summary: "Azure Service Bus queues vs topics: a queue gives each message to one consumer, a topic copies it to every subscription. Use topics when several systems react."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [azure-service-bus, message-broker, event-driven-architecture, microservices, azure-queue-storage]
video: "w_UgktBRaNo"
video_title: "Azure Service Bus Explained: Queues, Topics & Decoupling"
video_date: 2026-10-31
keypoints:
  - "Azure Service Bus is a fully managed enterprise message broker with message queues and publish-subscribe topics."
  - "A Service Bus queue delivers each message to exactly one of its competing consumers, typically in the order the messages were added."
  - "A Service Bus topic makes each published message available to every subscription, and each subscription behaves like a virtual queue."
  - "Topics and subscriptions require the Standard or Premium tier. The Basic tier supports queues only."
  - "A topic supports up to 2,000 subscriptions, 2,000 SQL filters and 100,000 correlation filters."
  - "Microsoft recommends correlation filters over SQL filters whenever possible because they are much more efficient."
  - "Sessions are the way to get strict processing order. Without them, sequence numbers guarantee queuing order but not processing order."
faq:
  - q: "Can I switch from a queue to a topic later without changing the receivers?"
    a: "Not directly, because receivers read from a subscription path instead of a queue path. My recommendation (not an official Microsoft migration path) is auto-forwarding: create the topic, add a subscription that forwards to the existing queue, and point senders at the topic. Auto-forwarding only works within the same namespace, isn't available on the Basic tier, and a session-enabled entity can't be the forwarding source. Test it before you switch production senders."
  - q: "Do messages expire from the dead-letter queue?"
    a: "No. Microsoft documents that the dead-letter queue doesn't observe time-to-live and has no automatic cleanup. Messages stay there until a receiver reads and completes them, so you need monitoring and a process to drain it."
  - q: "What does a new topic subscription receive if I add no rules?"
    a: "Everything. Each new subscription starts with a default rule that uses a true filter and no action, so it selects all messages sent to the topic. Replace or remove that default rule when you add your own filters, otherwise the subscription keeps receiving every message."
  - q: "Is the dead-letter queue shared across all subscriptions of a topic?"
    a: "No. Every queue and every topic subscription has its own dead-letter subqueue. For a subscription, the path is <topic path>/Subscriptions/<subscription path>/$deadletterqueue."
  - q: "How large can a Service Bus message be?"
    a: "In the Basic and Standard tiers a message can be up to 256 KB, including system and user properties. In Premium, the default limit per queue or topic is 1 MB; you can raise it to up to 100 MB for messages sent over AMQP, while HTTP stays at 1 MB. For bigger payloads, store the data in Blob Storage and send a reference."
---

Azure Service Bus queues vs topics comes down to how many receivers need each message. A queue hands every message to exactly one consumer, which suits work distribution like order processing. A topic copies every message to each of its subscriptions, so several independent systems can react to the same event. Topics need the Standard or Premium tier.

Both are entities inside a Service Bus namespace, both store messages durably, and both decouple senders from receivers. The difference is the routing. This guide shows when each fits, what limits apply and which features you need either way.

## What is Azure Service Bus?

Azure Service Bus is a fully managed enterprise message broker with message queues and publish-subscribe topics. A namespace is the container for those queues and topics and often serves as an application container.

A message broker sits between applications. The sender drops off a message and moves on. The receiver picks it up when it's ready. Microsoft Learn describes three effects of that:

- **Temporal decoupling:** sender and receiver don't need to be online at the same time, because messages are stored durably.
- **Load leveling:** the consumer only has to handle the average load, not the peak, because the queue absorbs spikes.
- **Loose coupling:** sender and receiver don't know about each other, so you can upgrade one without touching the other.

If you're still deciding whether Service Bus is the right broker at all, see the [message broker](https://www.m365.fm/entity/message-broker/) entity and the [Azure Service Bus](https://www.m365.fm/entity/azure-service-bus/) overview first.

## What is the difference between Service Bus queues and topics?

A queue is point-to-point: one message, one consumer. A topic is publish/subscribe: one message, one copy per matching subscription.

| | Queue | Topic with subscriptions |
|---|---|---|
| Pattern | Point-to-point | Publish/subscribe |
| Who gets a message | One of the competing consumers | Every subscription whose filter matches |
| Receivers read from | The queue | A subscription (a virtual queue) |
| Filtering | None | SQL, correlation and Boolean filters per subscription |
| Tier | Basic, Standard, Premium | Standard, Premium |
| Typical job | Distribute work across workers | Notify several systems of one business event |
| Adding a new receiver | Shares the existing load | Gets its own full copy |

With a queue, multiple workers can read in parallel, and each message is processed by only one of them. Microsoft calls this pull-based load balancing: every worker processes at its own maximum rate. With a topic, each subscription gets its own copy and its own receivers, so a CRM sync, a marketing system and a support tool can each react to "customer registered" without the sender knowing any of them.

## When should you use a queue vs a topic?

Use a queue when one piece of work must be done once by whoever is free. Order processing, invoice generation, image resizing and calls to a slow downstream API are typical.

Use a topic when several independent systems must react to the same event, when each receiver needs only part of the messages (filters), or when you expect to add receivers later without touching the sender.

My rule of thumb: if the message is a command ("charge this card"), it goes into a queue. If it's a fact ("an order was placed") that more than one system might care about, it goes into a topic.

- **Choose a queue** for work distribution, load leveling in front of a slow backend, or when you're on the Basic tier.
- **Choose a topic** for fan-out to several receivers, per-receiver filtering, or when each new receiver needs its own full copy of the stream.

A queue also works as a buffer in front of a fragile system. The web front end confirms the order immediately, and a pool of workers processes the queue at a pace the backend can handle.

## How do topic subscription filters work?

Each subscription has rules. A rule has a filter condition that selects messages and an optional action that changes properties on the copy in that subscription. A new subscription starts with a default rule that uses a true filter, so it receives everything.

Service Bus offers three filter types:

- **SQL filters** evaluate a SQL-like expression against system and custom properties, for example `region = 'Europe' AND priority = 'high'`.
- **Correlation filters** match exact values of properties such as `CorrelationId`, `Subject`/`Label`, `To` or any custom property.
- **Boolean filters** select all messages (TrueFilter) or none (FalseFilter).

Microsoft recommends correlation filters whenever possible because they're much more efficient and have less impact on throughput. The limits reflect that: a topic allows 2,000 SQL filters but 100,000 correlation filters, and up to 2,000 subscriptions.

Filters work on properties, not on the message body. Put the values you want to route on, such as region or customer type, into custom properties when you send.

## Which features work the same on queues and topics?

The advanced features apply to queues and to topic subscriptions alike. They're what separates Service Bus from a simple storage queue.

- **Peek lock and settlement:** in peek lock mode, Service Bus locks a message for the receiver. The receiver completes it after processing or abandons it to make it available again. This gives at-least-once processing.
- **Dead-letter queue:** every queue and subscription has a dead-letter subqueue. A message moves there when its delivery count exceeds `MaxDeliveryCount` (default 10), or on expiry if dead-lettering on expiration is enabled.
- **Sessions:** messages with the same session ID are locked to one receiver and processed in order. Sequence numbers alone guarantee queuing order, not processing order. Sessions require Standard or Premium.
- **Duplicate detection:** Service Bus drops a message whose `MessageId` was already seen within the detection window. The default window is 10 minutes, the minimum 20 seconds and the maximum 7 days. Duplicate detection requires Standard or Premium.
- **Scheduled delivery, deferral, auto-forwarding and transactions** cover delayed messages, setting a message aside, chaining entities in one namespace and grouping operations on one entity atomically.

My recommendation: decide on sessions and duplicate detection before you create the entity. Enabling sessions changes how every client must send and receive, because a session-enabled entity no longer accepts regular messages.

## What are the message size and tier limits for queues and topics?

In the Basic and Standard tiers a message can be up to 256 KB, including properties. Premium allows 1 MB per message by default; per queue or topic you can raise that to 100 MB over AMQP, while HTTP stays at 1 MB. A queue or topic on Basic and Standard can be 1 to 5 GB, or 80 GB with partitioning. Premium entities can be 80 GB.

Premium also adds dedicated messaging units with resource isolation, virtual network integration, Private Link and geo-replication. For large payloads, send a reference to a blob instead of the data itself.

## Service Bus queue or Azure Storage queue?

[Azure Queue Storage](https://www.m365.fm/entity/azure-queue-storage/) caps messages at 64 KB and offers no ordering guarantee, sessions, automatic dead-lettering, duplicate detection, transactions or topics. It fits simple background jobs or queues larger than 80 GB. As soon as you need any of the features above, Service Bus is the documented choice.

If your question is Service Bus versus Event Grid or Event Hubs rather than queue versus topic, my short version is: Event Grid routes reactive notifications, Event Hubs ingests high-volume streams, Service Bus handles business messages that must not get lost. Event Grid shows up in low-code scenarios too, for example in [Copilot Studio Dataverse event triggers](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-dataverse-event-triggers-and-event-grid/).

## Sources

- [Azure Service Bus messaging overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-messaging-overview)
- [Service Bus queues, topics, and subscriptions (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions)
- [Service Bus topic filters and actions (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/service-bus-messaging/topic-filters)
- [Service Bus quotas (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-quotas)
- [Service Bus dead-letter queues (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues)
- [Message sessions (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-sessions)
- [Duplicate detection (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/service-bus-messaging/duplicate-detection)
- [Service Bus Premium and Standard tiers (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-premium-messaging)
- [Storage queues and Service Bus queues compared (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-azure-and-service-bus-queues-compared-contrasted)
