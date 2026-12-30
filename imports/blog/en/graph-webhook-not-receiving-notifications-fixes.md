---
title: "Graph Webhook Not Receiving Notifications: Causes and Fixes"
summary: "Graph webhook not receiving notifications? Check the validation handshake, 3-second response rule, subscription expiry, quotas and changeType, then resync."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [graph, event-driven-architecture, azure-functions, azure-queue-storage, entra-id]
video: ra62dODpiag
video_title: "Stop Polling! Master Microsoft Graph Webhooks for Real-Time Apps"
video_date: 2026-11-01
keypoints:
  - "If the validation handshake fails, creating a Microsoft Graph subscription returns 400 Bad Request and no subscription exists."
  - "The validation response must be HTTP 200 with content type text/plain and the URL-decoded token as body, within 10 seconds."
  - "Graph waits 3 seconds for a 2xx answer. If more than 10% of responses take longer than that in a 10-minute window, new notifications are delayed by 10 minutes."
  - "If more than 15% of responses take over 10 seconds, Graph drops notifications for a 10-minute window, and they do not come back."
  - "Subscriptions expire. Users and groups allow at most 41,760 minutes, Teams chats 4,320 minutes and presence 60 minutes."
  - "For users and groups, creation and soft-deletion fire the updated changeType, so a subscription for new users must include updated."
  - "Notifications lost during an outage, pause or removal are not replayed. Microsoft recommends delta query to fetch the missed changes."
faq:
  - q: "Can I test my webhook endpoint before creating a subscription?"
    a: "Yes. The Microsoft Graph Postman collection contains a Subscription Validation request in its Misc folder. It sends a validation call to your endpoint, so you can check status code, content type and the echoed token before Graph does it for real."
  - q: "Should I restrict my notification URL to Microsoft Graph IP addresses?"
    a: "You can, and it reduces exposure to forged notifications. Microsoft publishes the delivery IPs in the additional endpoints list for Microsoft 365, but warns that they can change at any time without notice. If you use an allow list, automate its updates, or a silent IP change will look exactly like a broken webhook."
  - q: "Why do I get several notifications in one POST?"
    a: "Graph can batch notifications for multiple subscriptions that point to the same notificationUrl into one request, each with its own subscriptionId. A batch is not guaranteed to belong to one subscription. Loop over every item in the value array and check clientState per item."
  - q: "Can I add a lifecycleNotificationUrl to a subscription that is already running?"
    a: "No. Microsoft states that you can't add it by updating the subscription. Delete the subscription and create a new one with lifecycleNotificationUrl set, then run a delta query to cover the gap between the two."
  - q: "Do Graph change notifications work in Azure AD B2C or External ID tenants?"
    a: "No. Change notifications aren't supported in Microsoft Entra External ID external tenants or Azure AD B2C tenants. User notifications also don't work for personal Microsoft accounts such as outlook.com."
---

When a Graph webhook is not receiving notifications, the cause is almost always one of five things: the validation handshake failed, your endpoint answers too slowly, the subscription expired or was paused, you hit a quota or permission limit, or the changeType doesn't match the event you expect. Check them in that order, then fetch the gap with delta query.

[Microsoft Graph](https://www.m365.fm/entity/graph/) calls webhooks "change notifications". A subscription tells Graph what to watch and which HTTPS URL to call. Every failure below breaks one link in that chain, and most of them are silent: Graph doesn't email you when it stops delivering.

## Why is my Graph webhook not receiving notifications?

Start with the symptom. The table maps what you see to the most likely cause and the first check.

| Symptom | Likely cause | First check |
|---|---|---|
| `POST /subscriptions` returns 400 Bad Request | Validation handshake failed | Endpoint response to `?validationToken=` |
| `POST /subscriptions` returns 403 Forbidden | Subscription quota exceeded or missing read permission | Quota counts and app permissions |
| `POST /subscriptions` returns 409 Conflict | Same resource and changeType already subscribed | `GET /subscriptions` for the existing id |
| Notifications arrive about 10 minutes late | Endpoint marked slow | Response times above 3 seconds |
| Some notifications never arrive | Endpoint in drop state or retries exhausted | Share of responses over 10 seconds, outages over 4 hours |
| Everything stops after hours or days | Subscription expired or paused for reauthorization | `expirationDateTime`, lifecycle events |
| No notification for new users | Subscribed only to `created` | Include `updated` |

My rule of thumb: log every request your endpoint receives, including headers and response time, before you debug anything else. Without that log you are guessing.

## Why does creating a Graph subscription fail with 400 Bad Request?

A 400 on creation means Graph could not validate your `notificationUrl`. Microsoft's API reference states that if validation fails, the create request returns 400 and no subscription is stored.

During creation Graph sends a POST to your URL with a `validationToken` query parameter. Your endpoint must:

- answer with HTTP 200 OK within 10 seconds,
- set `Content-Type: text/plain`,
- return the URL-decoded token as the raw body, not JSON and not encoded.

The usual mistakes are a framework that wraps the string in JSON, a token returned still URL-encoded, and a cold-starting function that needs more than 10 seconds. If you set a `lifecycleNotificationUrl`, that endpoint must pass the same validation. The URL must use HTTPS and be reachable from the internet, so an endpoint behind a VPN or on localhost will always fail.

On TLS, Microsoft Graph defaults the `latestSupportedTlsVersion` property to `v1_2` for endpoints that already support TLS 1.2. My recommendation: if the handshake fails before your code even logs a request, confirm that the endpoint accepts TLS 1.2. That rules out a transport problem in minutes.

## Why does creating a Graph subscription return 403 or 409?

Microsoft documents 403 Forbidden for every exceeded subscription quota. A missing read permission on the resource is the other usual suspect. The general limits are 100 subscriptions per app and tenant, 1,000 per tenant across all apps and 50,000 per app across all tenants. Outlook allows 1,000 active subscriptions per mailbox across all apps.

Permission traps are resource-specific. Users need `User.Read.All`, groups `Group.Read.All`. Delegated Outlook permissions only cover the signed-in user's own mailbox, and the `.Shared` permissions don't support subscriptions on shared folders. On OneDrive for Business you can only subscribe to the root folder, never to a single file.

A 409 means a subscription with the same `resource` and `changeType` already exists. Reuse or delete it instead of creating another one.

## Why do Graph notifications arrive late or get dropped?

In most cases your endpoint is too slow. Graph waits 3 seconds for a 2xx response and measures the share of late responses in a 10-minute window.

| Late responses in a 10-minute window | What Graph does |
|---|---|
| Up to 10% over 3 seconds | Normal delivery |
| More than 10% over 3 seconds | Endpoint marked slow, new notifications are delayed by 10 minutes |
| More than 15% over 10 seconds | Notifications are dropped for a 10-minute window |

Afterward, Graph tests the endpoint with a small number of notifications and returns to normal delivery once the share of late responses falls below the threshold. Without a 2xx, Graph retries for about 4 hours and then drops the notification.

The fix is architectural: persist the notification to a queue such as [Azure Queue Storage](https://www.m365.fm/entity/azure-queue-storage/), return 202 Accepted, and do the real work in a background worker like [Azure Functions](https://www.m365.fm/entity/azure-functions/). If you can't persist it, return a 5xx so Graph retries.

Also compare against expected latency before you blame your code. Microsoft's [change notifications overview](https://learn.microsoft.com/en-us/graph/change-notifications-overview) lists an average under 1 minute for driveItem (maximum 6 hours) and Outlook messages (maximum 3 minutes), and under 10 seconds for Teams chatMessage (maximum 1 minute). For some resources, such as users, the latency is listed as unknown.

## Why did my Graph webhook stop receiving notifications after a few days?

The subscription expired or delivery was paused. Every subscription has a resource-specific maximum lifetime, and Graph silently stops sending once it passes.

- presence: 60 minutes
- Teams chat, chatMessage, channel: 4,320 minutes
- Outlook message, event, contact: 10,080 minutes (1,440 with resource data)
- user, group: 41,760 minutes
- driveItem, SharePoint list: 42,300 minutes

Renew with `PATCH /subscriptions/{id}` and a new `expirationDateTime` before expiry. A second cause is an ignored `reauthorizationRequired` lifecycle event. Graph sends it when the access token or subscription is about to expire, or when an admin revoked permissions. If you don't reauthorize, delivery pauses and changes during the pause are lost. Lifecycle events only arrive if `lifecycleNotificationUrl` was set at creation.

## Why don't I get a notification when a new user is created?

For users and groups, Microsoft documents that creation and soft-deletion trigger the `updated` change type. User and group subscriptions support only `updated` and `deleted`, where `deleted` means permanent deletion. Waiting for `created` gets you nothing for these resources. Subscribe to `updated` and read the user's state in your worker.

## How do I recover missed Graph notifications?

You can't get them redelivered. Microsoft documents dropped and paused notifications as lost and recommends delta query after `reauthorizationRequired`, `subscriptionRemoved` and `missed` events: it returns only what changed since your last saved delta link. The full pattern is in [Graph delta queries with PowerShell](https://www.m365.fm/community/u/mirko-p/blog/graph-delta-queries-powershell-user-sync-step-by-step/).

My recommendation: run a scheduled delta sync even when everything looks healthy. Webhooks give you speed, delta query gives you completeness. If you fell back to polling and now see 429 errors, read [why Graph throttles bulk scripts](https://www.m365.fm/community/u/mirko-p/blog/graph-429-throttling-bulk-scripts-signinactivity/) before you shorten any interval.

## Sources

- https://learn.microsoft.com/en-us/graph/webhooks
- https://learn.microsoft.com/en-us/graph/change-notifications-overview
- https://learn.microsoft.com/en-us/graph/change-notifications-lifecycle-events
- https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions
- https://learn.microsoft.com/graph/api/resources/subscription
- https://learn.microsoft.com/en-us/graph/delta-query-overview
