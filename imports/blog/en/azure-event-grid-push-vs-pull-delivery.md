---
title: "Azure Event Grid Push vs Pull Delivery: When to Use Each"
summary: "Azure Event Grid push vs pull delivery: push sends events to your endpoint, pull lets your app read them from a namespace topic. Pick by endpoint and network."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [azure-event-grid, event-driven-architecture, azure-event-hubs, azure-private-link, azure-functions]
video: jzYDUPoOd0w
video_title: "Azure Event Grid Explained: No More Polling for Data"
video_date: 2026-12-05
keypoints:
  - "With push delivery, Event Grid sends each event to the destination defined in an event subscription, such as a webhook or an Azure function."
  - "With pull delivery, your application connects to Event Grid and reads events from a namespace topic when it is ready, using queue-like semantics."
  - "Pull delivery is available only on namespace topics in the Event Grid standard tier. System topics and partner topics are basic tier and use push."
  - "Microsoft Learn states that receiving events over a private link is possible only with pull delivery, not with push delivery."
  - "Pulled events carry a lock token. The consumer acknowledges, releases or rejects each event, and rejected events go to dead-letter if a destination is configured."
  - "Namespace topics retain events for up to 7 days. Basic tier topics retain events for up to 1 day."
faq:
  - q: "Can I use pull delivery for Blob Storage events?"
    a: "Not directly. Blob Storage events arrive through a system topic, and system topics are basic tier, which only supports push delivery. Microsoft Learn states that system topics can't be created in a namespace, so for pull you would need your own application to publish to a namespace topic."
  - q: "Does pull delivery mean I am polling again?"
    a: "Partly. Your consumer calls the receive operation, but by default the broker waits up to 60 seconds for events before it answers. That long-polling pattern avoids the empty checks of a timer-based scheduler, and you still decide when your consumer runs."
  - q: "Can several consumers read from the same pull subscription?"
    a: "Yes. Microsoft Learn states that one or more consumer applications can connect to the same namespace endpoint and use the same topic and event subscription. A received event is locked to the consumer that received it until it is acknowledged, released or rejected."
  - q: "Which destinations does push delivery support on namespace topics?"
    a: "Fewer than in the basic tier. Microsoft Learn lists Event Hubs and webhooks for namespace push delivery. Azure Functions, Service Bus, relay hybrid connections and storage queues as push targets are basic tier only. Microsoft says namespaces will support more destinations in coming releases."
  - q: "How do I know if a pulled event was delivered before?"
    a: "Each received event carries broker properties with a lock token and a deliveryCount. A deliveryCount above 1 means the event was delivered before, for example after a release. Use it to log retries, and keep your handler safe to run more than once."
---

Azure Event Grid push vs pull delivery comes down to who starts the connection. With push delivery, Event Grid sends each event to an endpoint you define. With pull delivery, your application connects to Event Grid and reads events when it is ready. Use push when your app can accept requests at any time. Use pull when it can't, or when traffic must stay private.

## What is the difference between Event Grid push and pull delivery?

Push delivery means Event Grid calls your handler. Pull delivery means your handler calls Event Grid.

With push, the event subscription holds a destination, for example a webhook, an Azure function or an Event Hub. Event Grid delivers each matching event as it arrives and retries if the destination doesn't answer. With pull, the event subscription has its delivery mode set to `queue`. Your consumer sends a receive request, gets a batch of events, and tells Event Grid what happened to each one.

If you are new to topics and subscriptions, start with [what Azure Event Grid is and how it works](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-event-grid/).

## Azure Event Grid push vs pull delivery: comparison table

The deciding factors are the tier, the event source and the network path, not the volume.

| Question | Push delivery | Pull delivery |
|---|---|---|
| Who opens the connection? | Event Grid calls your endpoint | Your app calls Event Grid |
| Event Grid tier | Basic (custom, system, partner topics, domains) and standard (namespace topics) | Standard only (namespace topics) |
| Azure system events (Blob Storage, Key Vault) | Yes, through system topics | No |
| Partner events | Yes | No |
| Receive events over private link | No | Yes |
| Endpoint needed | Yes, reachable by Event Grid | No, outbound connection only |
| Consumer controls timing | No | Yes |
| Event format | Event Grid schema or CloudEvents (basic), CloudEvents JSON (namespaces) | CloudEvents 1.0 JSON |
| Maximum event retention | 1 day (basic), 7 days (namespace topics) | 7 days |

## When should you use push delivery in Event Grid?

Use push delivery when your handler is always reachable and you want it to run the moment something changes. This is the classic event-driven setup that replaces timer-based polling, as described in [polling vs event-driven integration](https://www.m365.fm/community/u/mirko-p/blog/polling-vs-event-driven-integration/).

Push is also the only option for most Azure-native scenarios. Azure service events come through system topics, and third-party events come through partner topics. Both are basic tier resources, and the basic tier supports push only. Microsoft Learn adds a less obvious case: push suits an application that can't make outbound calls.

In the basic tier, push delivery reaches the widest set of handlers: webhooks, Azure Functions, Event Hubs, Service Bus queues and topics, relay hybrid connections and storage queues. Event Grid waits 30 seconds for a response before it queues the event for retry. It retries on a best-effort schedule (10 seconds, 30 seconds, 1 minute, 5 minutes and so on, up to every 12 hours) until the defaults of 30 attempts or a 1,440-minute (24-hour) time-to-live are reached. Then the event is dropped, unless you turn on dead-lettering, which is off by default.

If the event comes from an Azure service and your handler is an Azure function, use push.

## When should you use pull delivery in Event Grid?

Use pull delivery when your consumer decides when and how fast it reads events. Microsoft Learn lists four situations:

1. Your app isn't always running or stable, or it processes events at set times, for example at night.
2. You need control over consumption, such as handing an event back when a downstream system is down.
3. You need private links, which keep traffic on private IP space and work with pull delivery only. See [Azure Private Link and private endpoints](https://www.m365.fm/community/u/mirko-p/blog/azure-private-link-explained-private-endpoints/) for the networking side.
4. Your app can't expose an endpoint but can connect outbound to Event Grid.

Pull also scales on the consumer side: several consumers can connect to the same namespace topic and event subscription, so you add readers when the backlog grows. Choose pull for a locked-down network or a scheduled consumer. Choose it for throughput only after you check the namespace limits below.

### How does pull delivery work step by step?

A pulled event is locked to one consumer until that consumer settles it. The operations are:

- **Receive:** reads one or more events per request. By default the broker waits up to 60 seconds for events. Each event carries a lock token and a `deliveryCount`.
- **Acknowledge:** deletes the event after successful processing so it isn't delivered again.
- **Release:** hands the event back for redelivery, immediately or after a delay.
- **Reject:** for permanent problems such as a malformed event. Rejected events go to dead-letter if a destination is configured. Otherwise, they are dropped.
- **Renew lock:** renews the lock on a received event while your consumer is still processing it.

## What are the limits of pull delivery on namespace topics?

Pull delivery runs on Event Grid namespaces, which scale with throughput units (TUs). According to the Event Grid quotas page:

- Event retention on namespace topics: up to 7 days.
- Ingress: 1,000 events per second or 1 MB per second per TU, whichever comes first.
- Egress for the push and pull APIs, and for the acknowledge, release, reject and renew lock APIs: up to 2,000 events per second or 2 MB per second per TU each.
- Namespace topics: 100 per TU. Subscriptions per topic: 500.
- Maximum event size: 1 MB. Batch size: 1 MB. Events per request: 1,000.
- Up to 40 TUs per namespace and 50 namespaces per Azure subscription.

The tier comparison page lists up to 40 MB/s ingress and 80 MB/s egress for namespace topics, versus up to 5 MB/s each in the basic tier. The quotas page doesn't list a lock duration, so test locks against real processing times.

## What are the common pitfalls when choosing between push and pull?

The biggest pitfall is planning pull delivery for Azure system events. Namespace topics only accept your own CloudEvents. You can't create system, domain or partner topics in a namespace, so Blob Storage or Key Vault events stay on push.

The second is assuming namespace push equals basic push. Push from a namespace topic supports fewer destinations: Microsoft Learn lists Event Hubs (over AMQP) and webhooks. For a Service Bus queue or storage queue target, use a basic tier topic.

The third applies to both modes: Event Grid delivers at least once, duplicates can occur, and order isn't guaranteed. Make handlers idempotent by checking the event `id` first.

For a quick decision, ask whether your app can accept a request at any moment from a public endpoint. If yes and the source is an Azure service, push. If no, or private networking is mandatory, pull from a namespace topic. For more context, see the [Azure Event Grid entity page](https://www.m365.fm/entity/azure-event-grid/).

## Sources

- [Pull delivery with HTTP (Microsoft Learn)](https://learn.microsoft.com/azure/event-grid/pull-delivery-overview)
- [Push delivery on namespace topics (Microsoft Learn)](https://learn.microsoft.com/azure/event-grid/namespace-push-delivery-overview)
- [Push delivery with HTTP (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/event-grid/push-delivery-overview)
- [Event Grid namespace concepts (Microsoft Learn)](https://learn.microsoft.com/azure/event-grid/concepts-pull-delivery)
- [Choose the right Event Grid tier (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/event-grid/choose-right-tier)
- [Event Grid quotas and limits (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/event-grid/quotas-limits)
- [Event Grid delivery and retry (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry)
