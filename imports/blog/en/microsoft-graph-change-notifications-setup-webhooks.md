---
title: "Microsoft Graph Change Notifications: Webhook Setup Guide"
summary: "Microsoft Graph change notifications replace polling: create a subscription, pass the validation handshake, answer within 3 seconds and renew before expiry."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [graph, event-driven-architecture, azure-event-hubs, azure-event-grid, azure-functions]
video: HBF9pvwsois
video_title: "Stop Polling! Use Microsoft Graph Change Notifications Instead"
video_date: 2026-11-01
keypoints:
  - "A Graph change notification subscription needs four properties: changeType, notificationUrl, resource and expirationDateTime."
  - "Graph validates a webhook by sending a validationToken. Your endpoint must echo it as text/plain with HTTP 200 within 10 seconds."
  - "Your endpoint must return a 2xx code within 3 seconds. Graph retries for about 4 hours, then drops the notification."
  - "If more than 10% of responses take over 3 seconds in a 10-minute window, new notifications are delayed by 10 minutes. If more than 15% take over 10 seconds, they are dropped."
  - "Subscriptions expire. Maximum lifetimes range from 60 minutes for presence to under 30 days for driveItem and SharePoint lists."
  - "Lifecycle notifications (reauthorizationRequired, subscriptionRemoved, missed) only arrive if you set lifecycleNotificationUrl at creation."
  - "Azure Event Hubs and Azure Event Grid are alternative delivery channels that need no public webhook endpoint."
faq:
  - q: "Can I add a lifecycleNotificationUrl to an existing Graph subscription?"
    a: "No. Microsoft states that subscriptions created without lifecycleNotificationUrl don't receive lifecycle notifications. To add it, delete the subscription and create a new one with the property set. The URL can be the same endpoint as notificationUrl, and both must pass validation when you use webhooks."
  - q: "Do change notifications contain the changed data?"
    a: "Basic notifications contain only the resource id, so your app calls Graph to fetch the current state. Rich notifications include resource data, but only for some resources, and they require includeResourceData plus an encryption certificate. Outlook rich subscriptions are limited to 1,440 minutes."
  - q: "What happens if I set a very short expiration time?"
    a: "Graph raises any expirationDateTime under 45 minutes after the request to 45 minutes. Short lifetimes also mean more renewal calls, so pick a value close to the resource maximum unless you have a reason not to."
  - q: "Why does creating a subscription return 403 Forbidden?"
    a: "Besides missing permissions, a 403 can mean you hit a subscription quota. For users and groups the limit is 100 subscriptions per app and tenant and 1,000 per tenant across all apps. Outlook allows 1,000 active subscriptions per mailbox. The error message names the exceeded limit."
  - q: "Do change notifications work in Azure AD B2C or External ID tenants?"
    a: "No. Microsoft lists change notifications as not supported in Microsoft Entra External ID external tenants and Azure AD B2C tenants. User change notifications are also not supported for personal Microsoft accounts."
---

Microsoft Graph change notifications let your app react to changes in Microsoft 365 data without polling. You create a subscription for a resource, Graph validates your HTTPS endpoint, then posts a notification whenever an item is created, updated or deleted. You keep it working by answering fast, renewing before expiry and reconciling with delta query.

Polling every few minutes wastes requests when nothing changed, misses changes between cycles and invites throttling. If you already fight 429 errors, read [why Graph throttles bulk scripts](https://www.m365.fm/community/u/mirko-p/blog/graph-429-throttling-bulk-scripts-signinactivity/) first. Change notifications flip the model: Graph tells you when something happened.

## How do Microsoft Graph change notifications work?

A subscription tells Graph what to watch and where to deliver. A notification is the HTTP POST Graph sends to that address when the watched resource changes.

There are three notification types:

- **Basic notifications** contain only the resource id. Your app then calls [Microsoft Graph](https://www.m365.fm/entity/graph/) to get the data.
- **Rich notifications** include the changed data, on supported resources only, encrypted with a certificate you provide.
- **Lifecycle notifications** warn you that you are at risk of missing notifications.

Supported resources include Outlook messages, events and contacts, users and groups, OneDrive driveItems, SharePoint lists, Teams chats, channel messages and presence, security alerts and To Do tasks.

## How do you create a Microsoft Graph change notification subscription?

Send `POST https://graph.microsoft.com/v1.0/subscriptions` with four required properties. Graph answers with `201 Created` and a subscription object that holds the subscription id you need for renewal and deletion.

| Property | Required | What it does |
|---|---|---|
| `resource` | Yes | Path to watch, without the base URL, for example `users` or `me/mailFolders('inbox')/messages` |
| `changeType` | Yes | `created`, `updated`, `deleted`, or a comma-separated combination |
| `notificationUrl` | Yes | Your endpoint. Must use HTTPS |
| `expirationDateTime` | Yes | UTC time the subscription ends, within the resource maximum |
| `clientState` | Recommended | Secret string you compare on every notification |
| `lifecycleNotificationUrl` | Optional, required for Teams resources beyond 1 hour | Endpoint for lifecycle events. Can only be set at creation |

A minimal request body for new and changed users looks like this. For users and groups, use `updated`: it also fires when a user is created or soft-deleted. `created` is not a supported change type for these resources, and `deleted` covers permanent deletion.

```json
{
  "changeType": "updated",
  "notificationUrl": "https://contoso.example/api/graph-webhook",
  "lifecycleNotificationUrl": "https://contoso.example/api/graph-lifecycle",
  "resource": "users",
  "expirationDateTime": "2026-12-30T08:00:00Z",
  "clientState": "<your-secret-value>"
}
```

My recommendation: always set `clientState` and `lifecycleNotificationUrl`. Both cost nothing at creation, and you can't add the lifecycle URL later without recreating the subscription.

## What is the validation handshake?

Before Graph accepts the subscription, it sends a POST to your `notificationUrl` with a `validationToken` query parameter. Your endpoint must return HTTP 200, content type `text/plain`, and the URL-decoded token as the body within 10 seconds.

Two details break most first attempts. The token must be returned decoded, because an encoded token fails validation. And the body must be the raw string, not JSON. If validation fails, Graph rejects the creation request. When you use a `lifecycleNotificationUrl` with webhooks, that endpoint must pass the same validation.

## How fast must your webhook endpoint respond?

Your endpoint must return a 2xx code within 3 seconds. If it doesn't, Graph retries for about 4 hours and then drops the notification for good.

Graph also measures your endpoint as a whole. If more than 10% of responses take longer than 3 seconds in a 10-minute window, the endpoint is marked slow and new notifications are delayed by 10 minutes. If more than 15% take longer than the 10-second retry timeout, notifications are dropped for a 10-minute window.

My rule of thumb: the webhook only writes the payload to a queue and returns `202 Accepted`. Microsoft recommends sending the 202 as soon as the notification arrives, even before validating it. The `clientState` check and all real work, such as fetching the item or calling other systems, run asynchronously in a separate worker such as [Azure Functions](https://www.m365.fm/entity/azure-functions/). If you can't persist the notification, return a 5xx code so Graph retries.

## How long do Graph subscriptions last, and how do you renew them?

Every subscription has a maximum lifetime that depends on the resource. Renew with `PATCH /subscriptions/{id}` and a new `expirationDateTime` before the current one passes.

| Resource | Maximum subscription lifetime |
|---|---|
| Teams presence | 60 minutes |
| Teams Shifts resources | 6 hours |
| Teams chat, chatMessage, channel, team | 4,320 minutes (3 days) |
| Outlook message, event, contact | 10,080 minutes (under 7 days), 1,440 minutes with resource data |
| user, group, other directory resources | 41,760 minutes (under 29 days) |
| OneDrive driveItem, SharePoint list | 42,300 minutes (under 30 days) |

Graph sets any expiration under 45 minutes to 45 minutes after the request.

Lifecycle notifications make renewal reliable. `reauthorizationRequired` (all resources) means you should get a valid token and call `POST /subscriptions/{id}/reauthorize` or renew with PATCH. `subscriptionRemoved` means create a new subscription. `missed` means some notifications weren't delivered. The last two are currently sent for Outlook resources, and `subscriptionRemoved` also for Teams chatMessage.

## Why do you still need delta query?

Change notifications can be lost: an endpoint outage longer than the retry window, a throttled host, an expired subscription. Microsoft's guidance for `subscriptionRemoved` and `missed` events is to resync the resource with delta query.

My recommendation: run a scheduled delta sync as a safety net, for example once a day, and an extra sync after every `missed` or `subscriptionRemoved` event. Notifications give you speed, delta query gives you completeness. The token handling is covered in [Graph delta queries with PowerShell](https://www.m365.fm/community/u/mirko-p/blog/graph-delta-queries-powershell-user-sync-step-by-step/).

## Should you use webhooks, Event Hubs or Event Grid?

Webhooks fit most apps. For high-throughput scenarios, or when you can't expose a public notification URL, Microsoft points to Azure Event Hubs as the alternative. [Azure Event Grid](https://www.m365.fm/entity/azure-event-grid/) fits when one subscription should feed several handlers.

| Criterion | Webhook | Azure Event Hubs | Azure Event Grid |
|---|---|---|---|
| Public HTTPS endpoint | Required | Not required | Not required |
| Setup step before delivery | Answer validation handshake | Ignore validation message, grant Data Sender role | Activate the partner topic, create an event subscription |
| Best fit | Low to medium volume, simple apps | High throughput, no public endpoint possible | Routing and filtering to several handlers |
| notificationUrl format | `https://...` | `EventHub:https://<namespace>.servicebus.windows.net/eventhubname/<hub>?tenantId=<domain>` | `EventGrid:?azuresubscriptionid=...&resourcegroup=...&partnertopic=...&location=...` |
| Notable limit | 3-second response rule | 1 MB message size, larger payloads via blob storage | 10 partner topics per tenant and app ID |

For Event Hubs, Microsoft recommends Entra ID RBAC with the Microsoft Graph Change Tracking service in the Azure Event Hubs Data Sender role. SAS authentication will be deprecated. For Event Grid, Graph creates the partner topic, and you must activate it and add an Event Grid event subscription before events flow.

## What are the most common pitfalls?

- **Quota errors:** users and groups allow 100 subscriptions per app and tenant, Outlook 1,000 per mailbox. Exceeding a quota returns 403.
- **Forgotten renewal:** a Teams chat subscription expires after at most three days unless you renew it.
- **Unsupported tenants:** External ID external tenants and Azure AD B2C don't support change notifications.
- **Trusting payloads blindly:** compare `clientState` on every notification and discard mismatches.

Start with one resource, one webhook and a queue. Add lifecycle handling and a daily delta sync before you go to production.

## Sources

- https://learn.microsoft.com/en-us/graph/change-notifications-overview
- https://learn.microsoft.com/en-us/graph/webhooks
- https://learn.microsoft.com/graph/api/resources/subscription
- https://learn.microsoft.com/en-us/graph/change-notifications-lifecycle-events
- https://learn.microsoft.com/graph/change-notifications-delivery-event-hubs
- https://learn.microsoft.com/azure/event-grid/subscribe-to-graph-api-events
