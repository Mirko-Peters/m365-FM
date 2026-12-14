---
title: "What Is Azure Event Grid? How It Works and When to Use It"
summary: "Azure Event Grid is a fully managed publish-subscribe service that routes events to handlers. Learn how topics, subscriptions, filters and retries work."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [azure-event-grid, event-driven-architecture, azure-functions, azure-blob-storage, serverless-computing]
video: ZyAbwcxDnn8
video_title: "Event Grid   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Azure Event Grid is a fully managed publish-subscribe service that uses MQTT and HTTP and supports the CloudEvents 1.0 specification."
  - "A topic holds published events, an event subscription selects which events you want, and an event handler is where Event Grid pushes them."
  - "System topics come from Azure services such as Blob Storage, Key Vault and Service Bus. Custom topics are for events from your own applications."
  - "Event Grid retries push delivery up to 30 times or for 1,440 minutes (24 hours) by default, then drops the event unless dead-lettering is configured."
  - "Dead-lettering is off by default. You turn it on by pointing the event subscription at a Blob Storage container."
  - "Event Grid delivers at least once and does not guarantee order, so handlers must tolerate duplicates and out-of-order events."
faq:
  - q: "Is Azure Event Grid a message queue?"
    a: "No. Event Grid routes lightweight event notifications to handlers. It does not hold work items in order for consumers the way a queue does. If you need FIFO ordering, transactions or duplicate detection, Azure Service Bus is the better fit."
  - q: "How large can an Event Grid event be?"
    a: "Microsoft Learn lists a maximum event size of 1 MB. Events larger than 64 KB are charged in 64 KB increments, so a 130 KB event counts as three. Keep events small and put a link to the actual data in the event."
  - q: "Do I have to create a system topic before I can subscribe to storage events?"
    a: "Not strictly. Creating an event subscription on the resource as an extension resource creates a system topic automatically and deletes it with the last subscription. Microsoft recommends creating the system topic first, and the Azure portal always does it that way. Only one system topic is allowed per source."
  - q: "Which event schema should I use, Event Grid schema or CloudEvents?"
    a: "Microsoft recommends the CloudEvents schema. The Event Grid event schema is not being retired, but Microsoft says it will not get major improvements. For new custom topics, start with CloudEvents."
  - q: "Can Event Grid send events to an endpoint outside Azure?"
    a: "Yes, through a webhook. Event Grid only supports HTTPS webhook endpoints, and the endpoint must answer within 30 seconds or the delivery counts as failed and is retried."
---

Azure Event Grid is a fully managed publish-subscribe service that routes events from Azure services and your own applications to the services that should react to them. Instead of a script that polls a folder or an API every few seconds, a publisher sends an event once, and Event Grid pushes it to every subscribed handler, such as an Azure function, a Logic Apps workflow or a webhook.

## What is Azure Event Grid used for?

Event Grid is used to react to state changes without polling. Typical examples: a file lands in Blob Storage and a function processes it, a Key Vault secret nears expiry and a workflow rotates it, or a resource deployment fails and a team gets notified.

Event Grid uses the MQTT and HTTP protocols and supports two delivery models:

- **Push delivery:** you define a destination in an event subscription, and Event Grid sends events to it.
- **Pull delivery:** subscriber applications connect to Event Grid and read events when they are ready. Pull delivery is available for topics in an Event Grid namespace.

Event Grid also includes an MQTT broker for IoT scenarios, with clients publishing and subscribing over MQTT v3.1.1 and v5.0. It supports the CloudEvents 1.0 specification for interoperability. For the wider design pattern, see [event-driven architecture](https://www.m365.fm/entity/event-driven-architecture/).

## How does Azure Event Grid work?

A publisher sends an event to a topic. An event subscription on that topic decides which events go where. Event Grid then delivers each matching event to the subscription's event handler.

| Building block | What it is | Example |
|---|---|---|
| Event | The smallest amount of information that fully describes something that happened | A blob was created |
| Event source | Where the event happens | A storage account |
| Publisher | The application that sends events to Event Grid | Your order system |
| Topic | Holds events that are published to Event Grid | System topic for a storage account |
| Event subscription | Tells Event Grid which events on a topic you want | Only new PDF files in the invoices container |
| Event handler | Where Event Grid sends the event with push delivery | An Azure Function |

### What is inside an Event Grid event?

An event is a short notification, not the data itself. In the Event Grid event schema, the required properties are `id`, `subject`, `eventType`, `eventTime` and `data`. The `subject` is a publisher-defined path, which for Blob Storage looks like `/blobServices/default/containers/<container>/blobs/<blob>`.

The maximum event size is 1 MB, and events over 64 KB are charged in 64 KB increments. My rule of thumb: put an identifier or URL in the event and let the handler fetch the actual content. Microsoft recommends the CloudEvents schema for new work. The Event Grid schema stays supported but won't get major improvements.

### What is the difference between system topics and custom topics?

System topics are built-in topics for events from Azure services. Custom topics are endpoints you create for events from your own applications.

Services that publish to system topics include Blob Storage, Key Vault, Service Bus, Event Hubs, IoT Hub, Container Registry, App Configuration, resource groups and subscriptions. Event Grid allows only one system topic per source, and the system topic must be in the same Azure subscription as the source. There are also partner topics for events published by third-party partners.

A custom topic is a standalone resource with its own endpoint. Your application publishes to it, and you must always publish events in an array, even if the batch contains only one event.

## Which event handlers does Event Grid support?

For push delivery, Microsoft Learn lists these handlers: webhooks (which also cover Azure Automation runbooks and Logic Apps), Azure Functions, Event Hubs, Service Bus queues and topics, Relay hybrid connections, Storage queues, Azure Monitor alerts (Key Vault source only) and Event Grid namespace topics.

One event can match several subscriptions, so a single "blob created" event can start a function, a Logic Apps workflow and a Storage queue entry at the same time. This fan-out is the main reason to use Event Grid instead of wiring services together directly. Webhook endpoints must use HTTPS.

## How do you filter Event Grid events?

You filter in the event subscription, so each handler only receives the events it needs. Without filters, a subscription receives every event type from the source.

Event Grid offers three filter options:

1. **Event types:** for example only `Microsoft.Storage.BlobCreated`.
2. **Subject begins with or ends with:** for example `/blobServices/default/containers/invoices/` as the prefix and `.pdf` as the suffix.
3. **Advanced filters:** operators on fields inside the event data. The limit is 25 advanced filters and 25 filter values across all filters per subscription, and 512 characters per string value.

String comparisons in advanced filters are not case-sensitive. My recommendation: always set at least an event type filter.

## What happens when Azure Event Grid delivery fails?

Event Grid retries with exponential backoff, and after the retry policy runs out it either dead-letters the event or drops it. The default retry policy is 30 delivery attempts or a 1,440-minute (24-hour) event time-to-live, whichever comes first.

Event Grid waits 30 seconds for a response, then retries on a best-effort schedule: 10 seconds, 30 seconds, 1 minute, 5 minutes, 10 minutes, 30 minutes, 1 hour, 3 hours, 6 hours, then every 12 hours up to 24 hours. Some errors are not retried. For webhooks, 400, 401, 403 and 413 responses stop retries, and a 400 or 413 response schedules the event for dead-lettering immediately.

Dead-lettering is not enabled by default. You enable it by giving the event subscription a Blob Storage container. Without it, an event that can't be delivered is simply gone.

Two more delivery facts matter for design:

- **At least once:** Event Grid tries to deliver each event at least once per matching subscription, so a handler can see the same event twice.
- **No ordering:** Event Grid doesn't guarantee delivery order.

For production: configure a dead-letter container on every production subscription, and make handlers idempotent by checking the event `id` before doing work.

## When should you use Event Grid instead of Service Bus or Event Hubs?

Use Event Grid when a service needs to react to a discrete event. The services work together: Event Hubs and Service Bus are both valid Event Grid handlers.

| Service | Use it when |
|---|---|
| Event Grid | A service must react to a discrete event |
| Event Hubs | You ingest high-volume telemetry streams |
| Service Bus | Business messages need ordering, transactions or duplicate detection |

For the Service Bus side, see [Azure Service Bus queues vs topics](https://www.m365.fm/community/u/mirko-p/blog/azure-service-bus-queues-vs-topics/). For streaming capacity, see [Azure Event Hubs scaling with partitions and throughput units](https://www.m365.fm/community/u/mirko-p/blog/azure-event-hubs-scaling-partitions-throughput-units/). The [Azure Event Grid entity page](https://www.m365.fm/entity/azure-event-grid/) collects related topics.

## Sources

- https://learn.microsoft.com/en-us/azure/event-grid/overview
- https://learn.microsoft.com/en-us/azure/event-grid/concepts
- https://learn.microsoft.com/en-us/azure/event-grid/event-schema
- https://learn.microsoft.com/en-us/azure/event-grid/system-topics
- https://learn.microsoft.com/en-us/azure/event-grid/event-handlers
- https://learn.microsoft.com/en-us/azure/event-grid/event-filtering
- https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry
