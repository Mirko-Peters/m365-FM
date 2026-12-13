---
title: "Polling vs Event-Driven Integration: When to Switch"
summary: "Polling vs event-driven integration: polling checks on a timer and pays for empty checks, events push changes as they happen. When to switch, and how on Azure."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [event-driven-architecture, azure-event-grid, azure-service-bus, graph, dataverse, azure-logic-apps]
video: 1xBM73DsKW8
video_title: "The Silent Tax on Your Enterprise   The End of Legacy Middleware"
video_date: 2026-12-03
keypoints:
  - "A polling trigger checks a service on a schedule for new data. A push or webhook trigger listens and fires only when the event happens."
  - "In Azure Logic Apps, every polling call is metered and billed, even when the trigger finds no data and no workflow run starts."
  - "Event Grid delivers at least once, retries for up to 24 hours by default and doesn't guarantee order, so consumers must be idempotent."
  - "Microsoft Graph change notifications for users and groups arrive in under 2 minutes on average, with a maximum latency of 15 minutes."
  - "Dataverse webhooks time out after 60 seconds. Azure Service Bus is the better target when Dataverse pushes many events."
  - "BizTalk Server 2020 is the final release. Mainstream support runs through April 12, 2028."
faq:
  - q: "Is polling always worse than event-driven integration?"
    a: "No. Polling is simple, works against any API that can be queried, and is fine for low-value data where a delay of minutes or hours is acceptable. It becomes expensive when many integrations poll often and most checks return nothing. Switch when the delay or the cost of empty checks starts to matter."
  - q: "What happens to events while a Power Automate flow is turned off?"
    a: "It depends on the trigger type. A polling trigger picks up where it left off and processes the events that occurred while the flow was off, which can cause a backlog. A webhook trigger only processes new events after the flow is turned back on, so events in between are not processed."
  - q: "Do I still need a scheduled sync if I use change notifications?"
    a: "Usually yes, as a safety net. Graph drops a notification after it retries for about 4 hours without a successful response, and Event Grid drops events once its retry limits are reached unless dead-lettering is configured. A periodic reconciliation, for example with Graph delta query, catches what was lost."
  - q: "Should I replace BizTalk Server with one big new middleware product?"
    a: "Microsoft's own migration guidance starts with Azure Logic Apps Standard and adds Service Bus, API Management or Event Grid only when the solution needs message brokering, API lifecycle management or event distribution. Moving every flow one to one into another central box keeps the old polling patterns alive."
---

Polling vs event-driven integration comes down to who starts the conversation. With polling, your integration asks a system on a timer whether anything changed and pays for every empty answer. With event-driven integration, the source system pushes a notification the moment something happens. Switch when the delay or the cost of empty checks hurts the business.

In short: poll when the source has no events or a delay is harmless, and use events when stale data or constant empty checks cost you money. Many enterprise integrations still sync CRM, ERP and identity data on fixed schedules, and that schedule is a hidden delay in every decision built on the data, including your AI tools' answers.

## What is the difference between polling and event-driven integration?

Polling is pull: the consumer checks the source at fixed intervals, whether or not anything changed. Event-driven integration is push: the source or a broker notifies the consumer when an event occurs.

Microsoft describes the two trigger patterns in Azure Logic Apps this way: a *polling* trigger regularly checks a service on a specified schedule for new data or a specific event, while a *push* or *webhook* trigger listens for new data or an event without polling. Power Automate uses the same split.

An event-driven architecture consists of event producers, event consumers and event channels such as brokers. Producers don't know which consumers listen, so new consumers can be added without changing the producer.

| Criterion | Polling (pull) | Event-driven (push) |
|---|---|---|
| Who starts the transfer | The consumer, on a timer | The source or broker, on change |
| Typical delay | Up to one full polling interval | Seconds to minutes, up to an hour for some sources |
| Cost when nothing changes | Every check still runs and, in Logic Apps, is billed | Nothing fires |
| Works with any API | Yes, if the data can be queried | Only if the source emits events or webhooks |
| Missed data while offline | Picked up on the next poll, possibly as a backlog | Depends on retries, dead-lettering or a resync |
| Ordering | Follows the query | Event Grid doesn't guarantee order |
| Complexity | Low | Higher: idempotency, retries, schema versions |

## What does polling really cost?

You pay for the question even when the answer is "nothing changed", and the data is stale for up to one interval.

The cost part is documented. In the Consumption plan for Azure Logic Apps, Microsoft states that a polling trigger's outbound call is metered and billed as an execution "whether or not the trigger fires or is skipped", for example when it checks an endpoint and finds no data. In the Standard plan, the call is also metered and billed, and metering is per call, not per execution. A workflow that polls every minute creates 1,440 billable checks a day, even on a day without a single new record.

The delay part is simple math. With a CRM-to-ERP sync every 15 minutes, a sales rep can see a price that is up to 15 minutes old. The same applies to identity data: if leaver updates sync on a schedule, people keep access longer than intended.

My rule of thumb: list your integrations by "cost of a stale record" times "number of polls per day". The top three on that list are your first candidates.

## How does event-driven integration work on Azure and Microsoft 365?

The platform already emits most of the events you need. You subscribe instead of asking.

- **Azure Event Grid** is the service Microsoft recommends for publish-subscribe scenarios. It delivers each event at least once to each matching subscription, retries with exponential backoff (default up to 30 attempts and a time-to-live of 1,440 minutes) and doesn't turn on dead-lettering unless you configure a storage account.
- **Azure Service Bus** is a message broker with queues and topics. Microsoft describes it as a full queuing mechanism for high-scale processing, for example when Dataverse pushes many events.
- **Microsoft Graph change notifications** tell your app when Microsoft 365 data changes. They can be delivered through webhooks, Azure Event Hubs or Azure Event Grid. Event Grid lets one Graph subscription feed several destinations with filtering, retries and dead-letter queues. Setup details are in [Microsoft Graph change notifications: webhook setup guide](https://www.m365.fm/community/u/mirko-p/blog/microsoft-graph-change-notifications-setup-webhooks/).
- **Dataverse webhooks** send server events as POST requests with a JSON payload to an external endpoint. Microsoft recommends Azure Service Bus instead when Dataverse pushes many events, because a webhook only scales as far as your web service does.

For the underlying concepts, see [event-driven architecture](https://www.m365.fm/entity/event-driven-architecture/).

## Is event-driven integration really real time?

It is near real time, not instant, and the latency depends on the source.

Microsoft publishes latency figures for Graph change notifications. For users and groups, the average is under 2 minutes and the maximum is 15 minutes. For Teams chat messages, the average is under 10 seconds and the maximum 1 minute. Call records can take up to 60 minutes. That is fast, but not sub-second.

Delivery limits matter too. Graph expects a 2xx response within 3 seconds. Otherwise it retries for about 4 hours and then drops the notification. Dataverse webhooks time out after 60 seconds and retry only once, on 502, 503 or 504 responses.

My recommendation: use events for speed and keep a slower scheduled reconciliation for completeness. For Microsoft 365 data, [Graph delta query vs change notifications](https://www.m365.fm/community/u/mirko-p/blog/graph-delta-query-vs-change-notifications/) explains how to combine both.

## When should you keep polling?

Keep polling when the source has no events, the data changes rarely, or a delay is harmless.

Microsoft's Architecture Center says an event-driven style might not suit simple request-response workflows, transactions that need strong consistency across services, or teams without experience running distributed asynchronous systems. The trade-offs are eventual consistency, out-of-order events, idempotent consumers, correlation IDs and schema versioning.

A nightly export of a reference table is a fine polling job. A price change that a sales rep quotes ten minutes later is not.

## How do you migrate from polling to event-driven integration?

Prove the gain on one integration first.

1. **Inventory every timer.** List each scheduled sync and polling trigger with its interval and business process.
2. **Pick one high-volume sync.** Inventory updates or shipping notifications are typical. Replace it with a Dataverse webhook, a Graph change notification or an Event Grid subscription.
3. **Make consumers idempotent.** At-least-once delivery means duplicates will happen. Store a processed-event ID or use upserts.
4. **Configure dead-lettering and alerts.** Event Grid drops events after its retry limits unless a dead-letter location exists.
5. **Publish an event catalog.** Other teams then subscribe instead of building their own polling loops.

Legacy middleware adds urgency. Microsoft states that BizTalk Server 2020 is the final release, with mainstream support through April 12, 2028. Its migration guidance starts with Azure Logic Apps Standard and adds Service Bus, API Management or Event Grid only where the design needs them. My recommendation: treat the migration as a chance to remove polling loops, not to copy them into a new product.

## Sources

- [Event-driven architecture style, Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven)
- [What are connectors in Azure Logic Apps (trigger types)](https://learn.microsoft.com/azure/connectors/introduction)
- [Usage metering, billing and pricing for Azure Logic Apps](https://learn.microsoft.com/azure/logic-apps/logic-apps-pricing)
- [Optimize Power Automate triggers](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/optimize-power-automate-triggers)
- [Event Grid message delivery and retry](https://learn.microsoft.com/azure/event-grid/delivery-and-retry)
- [Set up notifications for changes in resource data, Microsoft Graph](https://learn.microsoft.com/en-us/graph/webhooks)
- [Microsoft Graph change notifications API overview](https://learn.microsoft.com/en-us/graph/api/resources/change-notifications-api-overview)
- [Receive Microsoft Graph API events through Azure Event Grid](https://learn.microsoft.com/azure/event-grid/subscribe-to-graph-api-events)
- [Use webhooks to create external handlers for server events, Dataverse](https://learn.microsoft.com/power-apps/developer/data-platform/use-webhooks)
- [BizTalk Server to Azure Integration Services overview](https://learn.microsoft.com/azure/logic-apps/biztalk-server-to-azure-integration-services-overview)
