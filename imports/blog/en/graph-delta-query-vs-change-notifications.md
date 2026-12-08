---
title: "Graph Delta Query vs Change Notifications: Which to Use"
summary: "Graph delta query vs change notifications: delta query pulls changes on your schedule, notifications push them in near real time. Most apps should combine both."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [graph, entra-id, outlook, azure-event-hubs, azure-event-grid]
video: t88PcmlYUN0
video_title: "Microsoft Graph Delta Queries Simply Explained"
video_date: 2026-11-01
keypoints:
  - "Microsoft Graph delta query is a pull model: your app asks for created, updated or deleted items since its last saved deltaLink."
  - "Change notifications are a push model: Microsoft Graph calls your webhook, Event Hubs or Event Grid when a subscribed resource changes."
  - "Delta tokens for directory objects such as users and groups are valid for 7 days. A 410 Gone response means a full resync."
  - "Webhook endpoints must be public HTTPS, answer the validation request within 10 seconds and acknowledge notifications within 3 seconds."
  - "Microsoft documents a combined pattern: a notification signals a change, then delta query fetches everything since the last request."
  - "After a missed or subscriptionRemoved lifecycle event, Microsoft recommends resyncing the resource, for example with delta query."
faq:
  - q: "Can I use delta query without a public endpoint?"
    a: "Yes. Delta query only needs outbound HTTPS calls from your app to Microsoft Graph, so it works from a scheduled job inside a corporate network. Change notifications through webhooks need a publicly accessible HTTPS endpoint, or you can deliver them to Azure Event Hubs or Event Grid instead."
  - q: "How often should a delta sync run for users and groups?"
    a: "Delta tokens for directory objects expire after 7 days. My rule of thumb is to run the sync at least daily and alert on failures, so a broken job never gets close to the expiry. If the token expires anyway, start over with a full sync."
  - q: "Do change notifications include the changed data?"
    a: "Basic notifications contain only the resource id, so your app has to call Microsoft Graph for the details. Rich notifications include resource data, but for Outlook messages, events and contacts those subscriptions are limited to one day. That is one reason the combined pattern calls delta query after a notification."
  - q: "Which permission does a calendar delta sync need?"
    a: "For calendarView delta, Microsoft Learn lists Calendars.Read as the least privileged permission for delegated and application access. The request needs startDateTime and endDateTime, and other query parameters such as $select or $filter are not supported on that endpoint."
  - q: "Are change notifications and delta query available in Azure AD B2C?"
    a: "No. Microsoft Learn states that neither change notifications nor delta query are supported in Microsoft Entra External ID external tenants or Azure AD B2C tenants."
---

Graph delta query vs change notifications comes down to pull versus push. Delta query lets your app ask Microsoft Graph for only the items that changed since its last request, on a schedule you control. Change notifications let Microsoft Graph call your endpoint within seconds or minutes of a change. For most production sync apps, Microsoft documents combining both.

## What is the difference between Graph delta query and change notifications?

Microsoft Learn defines delta query, also called change tracking, as a way to discover newly created, updated or deleted entities without a full read of the resource on every request. Change notifications alert an app when a resource is created, updated or deleted. Microsoft Graph delivers them to a webhook, Azure Event Hubs or Azure Event Grid.

| Criterion | Delta query (pull) | Change notifications (push) |
|---|---|---|
| Who starts the call | Your app, on its schedule | Microsoft Graph, when data changes |
| Latency | As long as your sync interval | Seconds to minutes for many resources (Outlook messages: under 1 minute on average) |
| Infrastructure | Outbound HTTPS only | Public HTTPS webhook, or Event Hubs / Event Grid |
| State to keep | The saved deltaLink | Subscriptions with an expiry date |
| Expiry | Directory tokens: 7 days | Subscriptions: per resource, for example under 7 days for Outlook messages, under 29 days for users and groups |
| Gaps | Replays, processing delays, untracked properties | Missed or dropped notifications |
| Best for | Bulk sync, local caches, offline-capable apps | Fast reactions to single changes |

My rule of thumb: if a user would notice a delay of an hour, you need notifications. If nobody would notice, delta query alone is simpler.

## How does a Microsoft Graph delta query work?

You call the delta function once for the full state, follow every `@odata.nextLink` page, then store the `@odata.deltaLink`. On the next run you call that saved link and get only the changes.

A page never contains both links. A nextLink means more data is waiting; a deltaLink means the round is finished. Deleted items come back as an `id` with an `@removed` object, so your local store knows what to remove. Query parameters are encoded into the token, so set them in the first request. The full PowerShell loop for users is in [Microsoft Graph delta queries with PowerShell](https://www.m365.fm/community/u/mirko-p/blog/graph-delta-queries-powershell-user-sync-step-by-step/).

For calendars, the endpoint is `GET /me/calendarView/delta?startDateTime=...&endDateTime=...` with `Calendars.Read` as the least privileged permission. Events outside the date range can also show up under `@removed`, so filter them by your range.

[Microsoft Graph](https://www.m365.fm/entity/graph/) delta query covers many resources, including users, groups, devices, messages, mail folders, events, contacts, driveItems, list items, chat messages and To Do tasks.

## What are the limits of delta query?

Delta tokens expire, changes arrive with a delay, and not every property is tracked.

- **Token lifetime:** 7 days for directory and education objects. Outlook tokens have no fixed limit but are evicted when an internal cache fills up. An expired token returns a 40X error such as `syncStateNotFound`.
- **410 Gone:** Microsoft Graph can invalidate a token during internal maintenance or tenant migration. The app must restart with a full sync.
- **Replays and duplicates:** the same change can appear in consecutive responses, and one entity can appear more than once. Your writes must be idempotent.
- **Processing delays:** a change doesn't show up immediately, so retry the link later.
- **Untracked properties:** only properties in the main data store trigger changes. User skills live in SharePoint, so a skills update never appears.
- **Query options:** user and group delta don't support `$expand`, `$top` or `$orderby`. You track a user's manager or a group's members through `$select`, not `$expand`.

## What do change notifications require?

You need a subscription, a reachable endpoint and a renewal process. Webhooks are the most demanding delivery channel.

The webhook must be publicly accessible over HTTPS. When you create a subscription, Microsoft Graph sends a validation token, and your endpoint has to return it as plain text with `200 OK` within 10 seconds. After that, every notification needs a 2xx answer within 3 seconds. Slow or failed responses are retried with exponential backoff for up to 4 hours. If too many responses are slow, Graph marks the endpoint as "slow", then "drop", and dropped notifications cannot be recovered.

Subscriptions also expire. User and group subscriptions last under 29 days. Outlook message, event and contact subscriptions last under 7 days, and Teams chat message subscriptions last 3 days. A `clientState` secret is required, and lifecycle notifications warn you before a subscription or access token expires.

## Should you combine delta query and change notifications?

Yes, for most production apps. Microsoft Learn describes this pattern: subscribe to change notifications, and when one arrives, use delta query to request all changes since the last request.

Learn says this pattern nearly eliminates frequent polling for supported resources and greatly reduces the chance of being throttled. The lifecycle guidance points the same way. After a `missed` event, Microsoft recommends a full resync of the resource, for example with delta query. After `subscriptionRemoved`, you create a new subscription and can sync with delta query to find what you missed.

My recommendation: build delta query first, because it is your source of completeness. Add notifications as a trigger only where latency matters, and keep a scheduled delta run as a safety net.

## How do you choose for your scenario?

Pick by the latency you need and what you can host.

| Scenario | Choice |
|---|---|
| Nightly sync of users into an HR or ticketing system | Delta query, daily |
| Offline-capable app with a local cache | Delta query |
| Alert within a minute when a mail arrives in a shared mailbox | Change notifications plus delta query |
| App inside a corporate network with no public endpoint | Delta query, or notifications through Event Hubs / Event Grid |
| Teams chat message processing in near real time | Change notifications, with a delta query resync |

## What practical rules keep a delta sync reliable?

Six rules cover most failures I see:

1. Store the deltaLink in a database or secure store, and save it only after the last page was processed.
2. Run directory syncs well inside the 7-day window.
3. Treat 410 Gone and `syncStateNotFound` as normal events that trigger a full resync.
4. Make every write idempotent.
5. Test the flow in [Graph Explorer](https://www.m365.fm/entity/graph-explorer/) with a small scope before pointing it at a large tenant.
6. On HTTP 429, wait for the `Retry-After` value, or use exponential backoff when no header is returned. More on that in [Microsoft Graph 429 throttling in bulk scripts](https://www.m365.fm/community/u/mirko-p/blog/graph-429-throttling-bulk-scripts-signinactivity/).

## Sources

- [Use delta query to track changes in Microsoft Graph data](https://learn.microsoft.com/en-us/graph/delta-query-overview)
- [Set up notifications for changes in resource data](https://learn.microsoft.com/en-us/graph/change-notifications-overview)
- [Receive change notifications through webhooks](https://learn.microsoft.com/en-us/graph/change-notifications-delivery-webhooks)
- [Reduce missing subscriptions and change notifications (lifecycle notifications)](https://learn.microsoft.com/en-us/graph/change-notifications-lifecycle-events)
- [event: delta](https://learn.microsoft.com/en-us/graph/api/event-delta)
- [Microsoft Graph throttling guidance](https://learn.microsoft.com/en-us/graph/throttling)
