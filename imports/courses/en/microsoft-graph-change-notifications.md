# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Graph Change Notifications: Webhooks Guide (52 characters) |
| Meta description | Create Microsoft Graph subscriptions, pass the validation handshake, renew on time and handle lifecycle events. Code, limits and options, Dec 2026. (147 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-graph-change-notifications/` |
| Main keyword | Microsoft Graph change notifications |
| Search intent | How-to for developers: "My app polls Microsoft Graph and gets throttled. How do I set up webhooks (change notifications) correctly, keep the subscription alive and not lose events?" Audience: pro developers who build Power Platform and Microsoft 365 solutions with Azure Functions, Logic Apps or flows |
| Secondary keywords | Microsoft Graph webhooks, Graph subscription validation token, Graph subscription renewal, lifecycleNotificationUrl, reauthorizationRequired, Graph rich notifications, Graph change notifications Event Hubs, Event Grid Graph partner topic, Graph webhook Power Automate |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4517 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft Graph change notifications webhook subscription tutorial" and related terms. The first page is dominated by Microsoft Learn: "Receive change notifications through webhooks", the change notifications overview and the Outlook-specific overview, plus the official ASP.NET Core and Java Spring samples. The main independent result is a PnP Community blog post by Andrew Connell (May 2024, about 2,000 to 2,500 words) on Graph webhooks with delta query.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn: webhooks delivery and overview | 2,000 to 2,800 each | exact rules (3-second window, 4-hour retry, slow and drop states) | spread over five pages; lifetimes, quotas and latency live in separate includes; no end-to-end design |
| Learn samples (ASP.NET Core, Java, Node.js) | code | working endpoint code | no guidance on operations, renewal scheduling or Power Platform hosting |
| PnP blog post | 2,000 to 2,500 | readable "why and how", combines webhooks and delta | no Event Hubs or Event Grid, no lifecycle notifications, no retry behavior, no Power Automate, typos in sample URLs |

**Gaps this article fills:** one page that takes a Power Platform developer from "we poll every five minutes" to a production design: subscription request, validation handshake, a queue-first endpoint, a renewal job, lifecycle events, rich notifications, quotas, latency per resource and the choice between webhooks, Event Hubs and Event Grid. It also covers what a Power Automate HTTP trigger can and cannot do as an endpoint. Delta query mechanics are unit 8 and are only linked here.

---

# Microsoft Graph Change Notifications: Webhooks That Don't Miss Events

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft Graph change notifications let your app subscribe to a resource, such as a mailbox folder, a SharePoint list or the users in a tenant, and get an HTTP POST when it changes instead of polling [1][2]. You create a subscription with `POST /subscriptions`, your endpoint echoes a validation token in plain text within 10 seconds, and then it must answer every notification with a 2xx status within 3 seconds [2][3]. Subscriptions expire, so you renew them with `PATCH`, react to lifecycle notifications, and use delta query to catch up when something was missed [4][9].

> **Key takeaways**
> - A subscription has four parts that matter: `resource`, `changeType`, `notificationUrl` and `expirationDateTime`. Always add a secret `clientState` and a `lifecycleNotificationUrl` [2][4][5].
> - Answer fast and work later: validate, put the notification on a queue, return `202 Accepted` [2].
> - Slow endpoints are throttled. More than 10% of responses over 3 seconds in 10 minutes marks the endpoint "slow"; more than 15% over 10 seconds marks it "drop", and dropped notifications can't be recovered [2].
> - Lifetimes differ a lot by resource: 60 minutes for presence, about 3 days for most Teams resources, under 7 days for Outlook, under 29 days for users and groups, under 30 days for drive items and lists (as of December 2026) [1].
> - For high volume or multitenant apps, deliver to Azure Event Hubs or Azure Event Grid instead of your own HTTPS endpoint [7][8].

> **About this unit:** This is unit 7 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [dual-write between finance and operations apps and Dataverse](https://www.m365.fm/learn/course/power-platform-developer-advanced/dynamics-365-dual-write/). This unit replaces polling of Microsoft 365 data with push notifications. The next unit shows how to [sync only what changed with Graph delta queries](https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-graph-delta-query/).

## Why polling breaks at scale

Both videos in this unit start with a mailbox picture. Polling is walking to the mailbox every five minutes to see if a letter arrived. Change notifications are the postman ringing the bell.

A flow that reads a SharePoint list every five minutes makes 288 calls a day, almost all returning nothing new. Multiply that by sites, mailboxes or tenants and you hit throttling. Microsoft lists "you want to avoid frequently polling Microsoft Graph which might cause you to hit the throttling limits" as one of the three reasons to use change notifications, next to resources that change often and the need to react in near real time [1]. When you are throttled, Graph returns `429 Too Many Requests` with a `Retry-After` header, and your requests fail until you back off [10].

There are three types of notifications [1]:

- **Basic notifications** carry the `id` of the changed resource but no data. Your app calls Graph to read the object.
- **Rich notifications** include the changed resource data, encrypted with your certificate [4].
- **Lifecycle notifications** warn you that you are about to miss notifications because of the subscription's state [3].

> **Not the same thing:** Dataverse has its own webhooks (service endpoints registered for plug-in steps). They push Dataverse events, not Microsoft 365 events. If your trigger is a Dataverse row, see [unit 4 on the Dataverse Web API and plug-ins](https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/) and our post on [Dataverse webhooks and long-running work in Logic Apps](https://www.m365.fm/community/u/mirko-p/blog/dataverse-webhooks-and-long-running-work-in-logic-apps/).

## How a subscription works

The flow has four steps [2]:

1. Your app sends `POST https://graph.microsoft.com/v1.0/subscriptions`.
2. Graph checks the request. If it is valid, Graph sends a validation token to your `notificationUrl`.
3. Your endpoint returns the token in plain text.
4. Graph checks the token and returns `201 Created` with the subscription object, including its `id`.

From then on, every change to the resource produces a `POST` to your `notificationUrl` until the subscription expires or you delete it [2].

### The subscription request

Here is a request that watches a SharePoint list, written the way we would ship it:

```http
POST https://graph.microsoft.com/v1.0/subscriptions
Content-Type: application/json

{
  "changeType": "updated",
  "notificationUrl": "https://func-graph-hooks.azurewebsites.net/api/notify?code=<function-key>",
  "lifecycleNotificationUrl": "https://func-graph-hooks.azurewebsites.net/api/lifecycle?code=<function-key>",
  "resource": "/sites/{site-id}/lists/{list-id}",
  "expirationDateTime": "2026-12-30T08:00:00Z",
  "clientState": "<random 64-character secret from Key Vault>"
}
```

What each property does [5]:

| Property | Required | Notes |
|---|---|---|
| `changeType` | Yes | `created`, `updated`, `deleted`, comma-separated. Drive root items and lists support only `updated`. Users and groups support `updated` and `deleted`; creation and soft delete arrive as `updated`, `deleted` means permanent deletion. |
| `notificationUrl` | Yes | HTTPS only. Query string parameters are passed back on every notification, which is how a function key can travel with the call [2][5]. |
| `resource` | Yes | Path without the base URL, for example `/users`, `/me/mailFolders('inbox')/messages`, `/sites/{id}/lists/{id}` [1]. |
| `expirationDateTime` | Yes | UTC. Values under 45 minutes from now are set to 45 minutes. The maximum depends on the resource. |
| `clientState` | Strongly advised | Up to 128 characters. Graph sends it back in every notification. The webhooks guide calls it required [2]; the resource reference lists it as optional [5]. Treat it as required. |
| `lifecycleNotificationUrl` | Advised | Required for Teams resources when the expiration is more than one hour away. Can't be added later; you have to delete and recreate the subscription [3][5]. |
| `includeResourceData` | No | `true` asks for rich notifications; then `encryptionCertificate` and `encryptionCertificateId` are needed [4][5]. |
| `latestSupportedTlsVersion` | No | Defaults to `v1_2` when your endpoint supports TLS 1.2 [5]. |

Two errors you will meet early. A second subscription with the same `changeType` and `resource` fails with `409 Conflict` ("Subscription Id <> already exists for the requested combination") [2]. And when you hit a quota, creation fails with `403 Forbidden` and a message that names the limit [1].

### Permissions

Your app needs read permission on the resource it watches. Messages need `Mail.Read` (or `Mail.ReadBasic` delegated), events `Calendars.Read`, OneDrive for work or school `Files.Read.All`, SharePoint lists `Sites.Read.All`, users and groups `Group.Read.All` or the matching user permission [6]. Many Teams resources support only application permissions at organization scope, for example `/teams/getAllMessages` with `ChannelMessage.Read.All` [6]. Check the permission table for the exact path, because `/chats/{id}` and `/chats` have different rules.

## The validation handshake

Graph won't create a subscription until your endpoint proves it is yours and reachable. This is where most first attempts fail. The rules [2]:

1. Graph sends `POST {notificationUrl}?validationToken={opaque token}` with `Content-Type: text/plain`.
2. Your endpoint URL-decodes the token.
3. Within **10 seconds** it returns `200 OK`, `Content-Type: text/plain` and the decoded token as the body.
4. If the token comes back encoded, or in JSON, validation fails and no subscription is created.

If you set a `lifecycleNotificationUrl`, Graph validates that URL the same way [2]. Treat the token as opaque, because its format can change without notice, and escape it, because a notification endpoint is a classic target for cross-site scripting attempts. Microsoft says Graph never sends HTML or JavaScript in this value [2].

Both videos get the 10-second rule right. One nuance they skip: Graph also validates the URL when you change `notificationUrl` on an existing subscription with `PATCH`, because the update method can change the delivery URL [5]. Keep the validation branch in your endpoint forever, not only for the first deployment.

## A queue-first endpoint

After validation, the real contract starts. A notification is delivered when Graph receives a 2xx response within **3 seconds**. Without one, Graph retries with exponential backoff for up to **4 hours**, with a 10-second timeout on retries [2]. Microsoft's guidance [2]:

- Return `200 OK` if you finished processing within 3 seconds.
- Otherwise validate the notification, persist it to a queue and return `202 Accepted`.
- Return a `5xx` code if you could not process or queue it, so Graph retries.

The throttling rules make this more than a recommendation [2]:

| State | Trigger (10-minute window) | Effect |
|---|---|---|
| Slow | more than 10% of responses take longer than 3 seconds | new notifications are delayed by 10 minutes |
| Drop | more than 15% of responses take longer than the 10-second retry timeout | notifications are dropped for 10 minutes, without recovery |

The second video makes the right point: this doesn't mean every notification must be fully processed in 3 seconds. It means your endpoint must acknowledge in 3 seconds.

### Example: an Azure Function in TypeScript

The following function shows the pattern. It is a minimal sketch on the Azure Functions Node.js v4 programming model, not production code.

```typescript
import { app, HttpRequest, HttpResponseInit } from "@azure/functions";
import { QueueClient } from "@azure/storage-queue";

const queue = new QueueClient(process.env.QUEUE_CONNECTION!, "graph-notifications");
const expectedState = process.env.GRAPH_CLIENT_STATE!;

app.http("notify", {
  methods: ["POST"],
  authLevel: "function",              // key arrives via ?code= in notificationUrl
  handler: async (req: HttpRequest): Promise<HttpResponseInit> => {
    // 1. Validation handshake: return the decoded token as plain text
    const token = req.query.get("validationToken");
    if (token) {
      return { status: 200, headers: { "Content-Type": "text/plain" }, body: token };
    }

    // 2. Notifications: check clientState, queue, acknowledge
    const payload = (await req.json()) as { value?: any[] };
    for (const n of payload.value ?? []) {
      if (n.clientState !== expectedState) {
        // do not trust it; log for investigation
        continue;
      }
      await queue.sendMessage(Buffer.from(JSON.stringify(n)).toString("base64"));
    }
    return { status: 202 };
  },
});
```

A worker function reads the queue, calls Graph for the changed object and does the business work. That keeps your 3-second budget for one thing: accept and store. The Azure Functions side, including hosting plans and why this beats fragile script glue, is the topic of [unit 10 on Azure Functions with Power Automate](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-functions-power-automate/).

### What a notification looks like

A single `POST` can contain several notifications, even for different subscriptions. This example, shortened from Microsoft's mail sample, shows one [2]:

```json
{
  "value": [
    {
      "subscriptionId": "{subscription-guid}",
      "subscriptionExpirationDateTime": "2026-12-30T08:00:00Z",
      "clientState": "<your secret>",
      "changeType": "updated",
      "resource": "users/{user-guid}@{tenant-guid}/messages/{id}",
      "tenantId": "{tenant-guid}",
      "resourceData": { "@odata.type": "#Microsoft.Graph.Message", "id": "{id}" }
    }
  ]
}
```

Process each item on its own. Check `clientState` first: if it doesn't match, the notification may not come from Graph, and Microsoft advises you to investigate its origin [2]. Use `subscriptionExpirationDateTime` as a hint for renewal [2]. Graph retries failed deliveries for up to 4 hours [2], so a notification can arrive late or after a later change was already processed. Make the worker idempotent: key your processing on the resource `id` plus a version or timestamp, not on the notification.

### Locking down the endpoint

Your endpoint must be public HTTPS. Graph doesn't send notifications to endpoints it can't reach [2]. You can narrow exposure with a firewall that only accepts the Microsoft Graph IP ranges listed in the "additional endpoints for Microsoft 365" list [2]. Combine that with `clientState`, a function key in the query string and, for rich notifications, validation of the JWT tokens Graph sends [4].

## Keeping subscriptions alive

Every subscription has an expiry. When `expirationDateTime` passes, Graph deletes the subscription and stops sending notifications [2]. Maximum lifetimes as of December 2026 [1]:

| Resource | Maximum lifetime |
|---|---|
| Teams presence | 60 minutes |
| Teams Shifts resources | 360 minutes (6 hours) |
| Outlook message, event, contact (rich notifications) | 1,440 minutes (under 1 day) |
| Most Teams resources (chat, chatMessage, channel, team, members) | 4,320 minutes (3 days) |
| Group conversation, To Do task, print resources | 4,230 minutes (under 3 days) |
| Outlook message, event, contact (basic) | 10,080 minutes (under 7 days) |
| Users, groups, other directory resources | 41,760 minutes (under 29 days) |
| OneDrive driveItem, SharePoint list | 42,300 minutes (under 30 days) |
| Security alert, Teams approvals | 43,200 minutes (under 30 days) |

Microsoft warns that requests beyond these values "will fail" in the future, so don't rely on longer values being accepted today [1]. The first video says SharePoint files can live "up to 30 days"; that matches the table, but note it is just under 30 days.

### The renewal job

Renew with a `PATCH` that sets a new expiration [2]:

```http
PATCH https://graph.microsoft.com/v1.0/subscriptions/{id}
Content-Type: application/json

{ "expirationDateTime": "2027-01-28T08:00:00Z" }
```

Success returns `200 OK` with the updated subscription. Delete with `DELETE /subscriptions/{id}`, which returns `204 No Content` [2]. `GET /subscriptions` lists the active subscriptions of your app [5].

Our rules for a renewal job:

1. Store every subscription in your own table: `id`, `resource`, `changeType`, `expirationDateTime`, tenant, last renewal result.
2. Run a timer more often than your shortest renewal window, for example every 10 minutes, and renew anything that expires within the next 25% of its maximum lifetime. For a 3-day Teams subscription that is the last 18 hours; for presence it means renewing about every 45 minutes.
3. If a renewal returns `404`, the subscription is gone. Recreate it and run a delta catch-up (unit 8).
4. Alert when a renewal fails twice. A silent renewal failure is the most common reason a webhook "just stopped working".

The access token behind a subscription has its own life cycle, usually about an hour [2]. A renewal also refreshes it [2][3]. If the token expires, notifications aren't delivered, but Graph keeps retrying each one for up to 4 hours, so a reauthorization within that window still gets them delivered [2].

## Lifecycle notifications

Lifecycle notifications go to your `lifecycleNotificationUrl` and tell you to act before you lose events. There are three kinds [3]:

| Lifecycle event | Supported for | What it means | What to do |
|---|---|---|---|
| `reauthorizationRequired` | all resources | Graph needs the subscription reauthorized: token or subscription about to expire, or an admin revoked permissions | Reply `202`, validate, then call `POST /subscriptions/{id}/reauthorize` or `PATCH` with a new expiration |
| `subscriptionRemoved` | Outlook message, event, contact; Teams chatMessage | Graph removed the subscription | Reply `202`, validate, create a new subscription, then resync with delta |
| `missed` | Outlook message, event, contact | Some notifications weren't delivered, for example because of throttling | Reply `202`, validate, resync with delta |

The payload has no resource data, only `subscriptionId`, `clientState`, `tenantId` and a `lifecycleEvent` value [3]. Several lifecycle notifications can arrive in one batch.

Three details trip people up [3]:

- **Don't reauthorize and update within 10 minutes.** Sending `POST /reauthorize` and `PATCH` for the same subscription in quick succession can leave the subscription in an inconsistent state. If you want both, send one `PATCH` with a new expiration.
- **Reauthorizing doesn't renew.** The expiry still applies. Renewing, however, also reauthorizes.
- **Don't assume a frequency.** Challenges can come every few minutes for one subscription and rarely for another. Let the notifications drive the action.

Notifications that occur while delivery is paused, and before you recreate a removed subscription, are lost. Microsoft's answer in every case is the same: fetch the changes separately, for example with delta query [3]. This is why the videos call delta "the safety net".

## Rich notifications

Rich notifications save the extra `GET` per change. Set `includeResourceData: true` and provide a base64-encoded certificate with a public key in `encryptionCertificate`, plus your own `encryptionCertificateId` [4][5]. Graph then sends the data in `encryptedContent`. Decryption has three steps [4]:

1. Decrypt the symmetric key in `dataKey` with your private key using OAEP padding.
2. Compute the HMAC-SHA256 of `data` with that key and compare it with `dataSignature`. If they differ, treat the payload as tampered and don't decrypt it.
3. Decrypt `data` with AES using the symmetric key.

Rich notifications also carry `validationTokens`, an array of JWTs, one per app and tenant pair in the batch. Validate each one: signature, audience equal to your app ID, and for v2.0 tokens the `azp` claim, which must be `0bf30f3b-4a52-48df-9a82-234910c4a086` [4]. A `null` `validationTokens` value means Graph could not encrypt the data because of app configuration [4].

Trade-offs to weigh. Rich subscriptions for Outlook resources live at most 1,440 minutes instead of 10,080 [1]. You also manage a certificate and its rotation. For a few changes per minute, basic notifications plus a `GET` are simpler. For Teams chat messages at volume, rich notifications usually pay off.

## Choosing the delivery channel

Graph can deliver to three targets [1]:

| Channel | `notificationUrl` format | Best for | Watch out |
|---|---|---|---|
| Webhook | `https://...` | single-tenant apps, moderate volume | you own the 3-second contract, throttling and availability [2] |
| Azure Event Hubs | `EventHub:https://<namespace>.servicebus.windows.net/eventhubname/<hub>?tenantId=<domain>` or a Key Vault secret URL | many resources, frequent changes, multitenant apps [7] | grant the "Microsoft Graph Change Tracking" service principal the Data Sender role, or store the connection string in Key Vault; SAS authentication is going away, Microsoft recommends Entra ID RBAC [7] |
| Azure Event Grid | `EventGrid:?azuresubscriptionid=...&resourcegroup=...&partnertopic=...&location=...` | routing events by type to several consumers [8] | authorize Graph as a partner first; Graph creates the partner topic, but you must activate it and add event subscriptions [8] |

Event Hubs and Event Grid remove the validation reply: with Event Hubs you can ignore the validation message [7]. They also take the "slow" and "drop" risk off your code, because a managed service accepts the event. Microsoft itself points to them for endpoints that can't meet the performance rules [2]. Event Grid lets you route, for example, `Microsoft.Graph.UserUpdated` and `Microsoft.Graph.UserDeleted` events to an offboarding app while other events go elsewhere [8]. Our post [Azure Event Grid vs Service Bus vs Event Hubs](https://www.m365.fm/community/u/mirko-p/blog/azure-event-grid-vs-service-bus-vs-event-hubs/) compares the services in general.

Our rule of thumb: a webhook on Azure Functions for one tenant and a few subscriptions, Event Hubs for many tenants or thousands of mailboxes, Event Grid when different teams need different slices of the same events.

## Can a Power Automate flow be the endpoint?

Makers often ask whether the "When an HTTP request is received" trigger can receive Graph notifications. It can work, with limits you should know.

- **Validation:** the flow needs a condition on `triggerOutputs()?['queries']?['validationToken']` and a Response action that returns status 200, `Content-Type: text/plain` and the token. That part is straightforward.
- **Authentication:** the trigger's "Who can trigger the flow?" setting offers "Any user in my tenant", "Specific users in my tenant" and the legacy "Anyone" [12]. The first two expect an Entra ID token from the caller. Graph authenticates its notifications through `clientState` and, for rich notifications, `validationTokens`, not through a token the trigger checks. In our assessment you end up on "Anyone" plus the `sig` in the URL and a `clientState` check, which is weaker than a function behind a firewall.
- **Timing:** inbound requests to flows time out after 120 seconds [13], but Graph only gives you 3 seconds. A flow that does work before the Response action will hit the "slow" state under load.
- **Licensing:** Microsoft marks the Request trigger "When a HTTP request is received" as premium [15], so the flow needs Power Automate Premium or a process license (as of December 2026) [14].

Use a flow endpoint for prototypes and low volume. For anything that must not lose events, put an Azure Function in front, queue the notification, and let a flow or Logic App pick it up. When the processing itself outgrows Power Automate, [unit 9 on moving flows to Logic Apps](https://www.m365.fm/learn/course/power-platform-developer-advanced/logic-apps-for-power-platform-developers/) shows the decision.

Check first whether a standard connector trigger, such as Outlook's "When a new email arrives", already covers your case. You need your own Graph subscription when no trigger covers the resource, or when you need control over scope, volume and catch-up behavior.

## Latency and quotas

Notifications are fast but not instant, and some resources have wide ranges. Microsoft's latency table (as of December 2026) [1]:

| Resource | Average | Maximum |
|---|---|---|
| Teams chatMessage, presence, onlineMeeting | under 10 seconds | 1 minute |
| Outlook message, contact, calendar | under 1 minute | 3 minutes |
| OneDrive driveItem, SharePoint list | under 1 minute | 6 hours |
| To Do task | under 2 minutes | 15 minutes |
| Teams callRecord | under 30 minutes | 150 minutes |
| user, group, Outlook event | unknown | unknown |

Six hours maximum for SharePoint lists is the number that surprises people. If a business process needs a guaranteed reaction time on list items, design for it: notifications for speed, a scheduled delta run as the floor.

Quotas also shape the design [1]:

- Outlook message, event, contact: 1,000 active subscriptions per mailbox across all apps.
- Users: 100 subscriptions per app and tenant, 1,000 per tenant across all apps, 50,000 per app across all tenants. Not supported for personal Microsoft accounts or Azure AD B2C tenants.
- Teams: one organization-wide limit of 10,000 subscriptions shared across all Teams change notification subscriptions.
- Teams approvals: one subscription per app and tenant.

Change notifications aren't supported in Microsoft Entra External ID external tenants or Azure AD B2C tenants [1].

## Worked example: SharePoint list to Dataverse

**Scenario.** HR keeps an onboarding list in SharePoint. Today a scheduled flow reads all 4,000 items every 10 minutes and updates Dataverse. It is slow and throttled at month end.

**Design.**

1. App registration with the `Sites.Read.All` application permission [6].
2. Azure Function `notify` as above, `lifecycle` endpoint for lifecycle events, storage queue between them.
3. Subscription on `/sites/{site-id}/lists/{list-id}` with `changeType: "updated"`, the only type lists support [5], expiry 29 days ahead.
4. Worker: on each notification, call delta on the list items with the stored delta link and upsert the changed rows into Dataverse through the Web API. The notification only says the list changed. Delta says what changed (unit 8).
5. Timer: renew subscriptions with less than 7 days left; run a delta catch-up every 6 hours regardless of notifications, because list latency can reach 6 hours [1].

**Result.** The flow no longer pages through all 4,000 items six times an hour; the worker makes a few delta calls per burst of changes, and Dataverse is updated within minutes in normal operation.

## Worked example: Teams messages for a compliance archive

**Scenario.** An ISV app archives all channel messages for a regulated customer.

**Design.** One subscription on `/teams/getAllMessages` with `ChannelMessage.Read.All` application permission [6], rich notifications to avoid a `GET` per message [4], delivered to Event Hubs [7]. Because the expiration is more than one hour away, a `lifecycleNotificationUrl` is required for Teams [5]. Renew every 2 days against the 3-day maximum [1].

**A pricing note.** Older posts describe metered Teams APIs with `model=A` and `model=B`. Microsoft's payment model page states that from August 25, 2025 the Teams APIs it lists are no longer metered and the `model` parameter is ignored, with exceptions for Teams meeting AI insights and DLP `PATCH` APIs; the page itself is marked deprecated (as of December 2026) [11]. Check current terms before you quote costs to a customer.

## Common mistakes

- **Doing the work inside the request.** Any database call or Graph call before the response puts you on the road to "slow" and "drop" [2].
- **Returning the token as JSON or HTML-encoded.** Validation fails and no subscription is created [2].
- **No `lifecycleNotificationUrl`.** It can't be added later; you must recreate the subscription [3].
- **No renewal store.** If you only renew "when a notification arrives", quiet resources expire silently.
- **Trusting every POST.** Always compare `clientState`; validate JWTs for rich notifications [2][4].
- **Using notifications as the source of truth.** They are a signal. The state comes from Graph, ideally via delta.
- **Duplicate subscriptions per deployment slot.** Same `changeType` and `resource` returns `409` [2]; staging and production need different resources or one shared subscriber.

## Production checklist

- [ ] Endpoint answers validation within 10 seconds with plain text [2]
- [ ] Endpoint acknowledges notifications within 3 seconds; work goes to a queue [2]
- [ ] `clientState` from Key Vault, checked on every notification [2]
- [ ] `lifecycleNotificationUrl` set and validated [3]
- [ ] Subscription table and timer-based renewal with alerting
- [ ] Handlers for `reauthorizationRequired`, `subscriptionRemoved`, `missed` [3]
- [ ] Delta catch-up after gaps and on a schedule [9]
- [ ] Retry with `Retry-After` on all Graph calls from the worker [10]

## FAQ

### What is the difference between Microsoft Graph webhooks and change notifications?

None in practice. "Change notifications" is Microsoft's name for the feature; webhooks are one of three delivery channels, next to Azure Event Hubs and Azure Event Grid [1]. Most people say "Graph webhooks" when they mean change notifications delivered to an HTTPS endpoint.

### Why does my Graph subscription validation fail?

Usually the endpoint returns the token in the wrong form or too late. It must return `200 OK`, `Content-Type: text/plain` and the URL-decoded token within 10 seconds [2]. Also check that the URL is publicly reachable over HTTPS and that a `lifecycleNotificationUrl`, if set, passes the same check.

### How long does a Microsoft Graph subscription last?

It depends on the resource: from 60 minutes for presence to just under 30 days for drive items and SharePoint lists, as of December 2026 [1]. Plan a renewal job; Graph doesn't extend subscriptions on its own.

### How do I renew a Graph subscription?

Send `PATCH /subscriptions/{id}` with a new `expirationDateTime`. The response is `200 OK` with the updated object [2]. The same call also reauthorizes the subscription, so it answers a `reauthorizationRequired` lifecycle event too [3].

### What happens if my webhook endpoint is down?

Graph retries with exponential backoff for up to 4 hours [2]. If your endpoint is slow rather than down, Graph first delays and then drops notifications, and dropped ones can't be recovered [2]. For Outlook resources a `missed` lifecycle notification tells you to resync [3]; for everything else, run a delta catch-up after an outage.

### Can I get the changed data in the notification itself?

Yes, for resources that support rich notifications. Set `includeResourceData` and supply an encryption certificate; you then decrypt `encryptedContent` with OAEP, HMAC-SHA256 and AES [4].

## Conclusion and next steps

Change notifications are the right default whenever an app polls Microsoft 365 data on a timer. The mechanics are small: a subscription, a validation reply, a fast acknowledgment. The work is in operations: a queue-first endpoint, a renewal job, lifecycle handlers and a catch-up path for the gaps Microsoft openly documents. Build those four pieces once and reuse them for every resource.

Next steps:

1. Pick one polling flow or script in your tenant and list the resource it reads.
2. Check the resource's lifetime, latency and quota in the tables above.
3. Build the endpoint and renewal job, and test validation with a short-lived subscription.
4. Continue with [unit 8 on Graph delta queries](https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-graph-delta-query/) to build the catch-up path.

For a deeper look at SharePoint-specific pitfalls, read our post on [building reliable Microsoft Graph webhooks for SharePoint and Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-reliable-microsoft-graph-webhooks-for-sharepoint-and-m365/). The full course overview is on the [Power Platform Developer Advanced course page](https://www.m365.fm/learn/course/power-platform-developer-advanced/). Background on the API itself is on our [Microsoft Graph](https://www.m365.fm/entity/graph/) entity page.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked by this author today. (S, GitHub) = opened today as the Markdown source of the Microsoft Learn page on raw.githubusercontent.com (microsoftgraph/microsoft-graph-docs-contrib, MicrosoftDocs/azure-docs, MicrosoftDocs/power-automate-docs, MicrosoftDocs/power-platform), because learn.microsoft.com can't be fetched directly from this environment; the date is the page's `ms.date`, and included tables were read from their include files.

1. Set up notifications for changes in resource data (ms.date December 27, 2024; supported resources include updated May 5, 2026; lifetime and latency includes November 7, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/change-notifications-overview (S, GitHub)
2. Receive change notifications through webhooks (ms.date January 15, 2025; notificationUrl validation include November 7, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/change-notifications-delivery-webhooks (S, GitHub)
3. Reduce missing subscriptions and change notifications (lifecycle notifications; ms.date December 20, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/change-notifications-lifecycle-events (S, GitHub)
4. Set up change notifications that include resource data (ms.date April 16, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/graph/change-notifications-with-resource-data (S, GitHub)
5. subscription resource type (v1.0). Microsoft Learn. https://learn.microsoft.com/en-us/graph/api/resources/subscription?view=graph-rest-1.0 (S, GitHub)
6. Create subscription (v1.0, permissions table; ms.date October 28, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0 (S, GitHub)
7. Receive change notifications through Azure Event Hubs (ms.date August 29, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/graph/change-notifications-delivery-event-hubs (S, GitHub)
8. Subscribe to Microsoft Graph via Event Grid (ms.date July 23, 2026). Microsoft Learn (Azure Event Grid). https://learn.microsoft.com/en-us/azure/event-grid/subscribe-to-graph-api-events (S, GitHub)
9. Use delta query to track changes in Microsoft Graph data (ms.date January 15, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/graph/delta-query-overview (S, GitHub)
10. Microsoft Graph throttling guidance (ms.date January 14, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/graph/throttling (S, GitHub)
11. Payment models and licensing requirements for Microsoft Teams APIs (marked deprecated; page footer May 8, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/graph/teams-licenses (S)
12. Add OAuth authentication for HTTP request triggers (ms.date October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/oauth-authentication (S, GitHub)
13. Limits of automated, scheduled, and instant flows (timeouts). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/limits-and-config (S, GitHub)
14. Types of Power Automate licenses (ms.date September 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types (S, GitHub)
15. Using site designs and Power Automate to track site creation requests (ms.date June 5, 2024; note: "The Request trigger is now PREMIUM"). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/dev/declarative-customization/site-design-trigger-flow-tutorial (S, GitHub source: sp-dev-docs)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`), unit 7 "Graph webhooks and change notifications". Videos: ra62dODpiag "Microsoft Graph Webhooks Explained: Subscriptions & Setup" and HBF9pvwsois "Microsoft Graph Change Notifications Explained Simply" (English summaries and German transcripts reviewed).
- Video check: 10-second validation, 3-second acknowledgment, slow/drop thresholds (10%/15%, 10 minutes), 4-hour retry and "up to 30 days" for SharePoint files all match [1][2]. Added nuance: just under 30 days (42,300 minutes); validation also matters when `notificationUrl` is changed by `PATCH` [5]. Both videos open with an event announcement (M365 Con, January 2027) that is not part of this article.
- Not from a source (our guidance, marked as such where relevant): the 25% renewal rule, hourly timer, idempotency advice, "Anyone" conclusion for the Power Automate HTTP trigger, rule of thumb webhook vs Event Hubs vs Event Grid, worked examples and their numbers (288 calls a day and six full reads an hour are arithmetic on the scenarios).
- The Request (HTTP) trigger as premium is now sourced to [15], a Microsoft Learn tutorial that labels it PREMIUM (Round A).
- `clientState` is "required" in [2] and "optional" in [5]; the text says so.
- [11] is marked deprecated and was to be removed in June 2026, but was still reachable today. Recheck.
- Boundaries: delta query details belong to unit 8; Azure Functions hosting to unit 10; Logic Apps decision to unit 9; Dataverse webhooks to unit 4.
- Internal links verified: course page (About box, conclusion), units 4, 6, 8, 9, 10 (slug list), entities `graph` and `mirko-peters` (data/entities.json), blog posts `how-to-build-reliable-microsoft-graph-webhooks-for-sharepoint-and-m365`, `dataverse-webhooks-and-long-running-work-in-logic-apps`, `azure-event-grid-vs-service-bus-vs-event-hubs` (data/sidebar_related.json).
- Volatile: lifetimes, latency, quotas [1]; Teams API payment terms [11]; Power Automate licensing [14]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summaries and German transcripts and sources [1] to [14], opened today. Learn pages were read from their GitHub Markdown sources (learn.microsoft.com is blocked for curl here); [11] was opened with WebFetch.
- Competitive analysis from two web searches and the PnP blog post (WebFetch).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4506.

### Round A: fact check 2026-12-04

- Rechecked the GitHub sources of [1] (lifetime, latency and supported-resources includes), [2], [3], [12] and [13]; [11] opened with WebFetch.
- Verified: 10-second validation, 3-second acknowledgment, 4-hour retries, slow/drop thresholds, lifetime table, latency table, quotas (1,000 per mailbox; 100/1,000/50,000 for users; 10,000 shared Teams quota), lifecycle event support, External ID/B2C exclusion, trigger authentication options and 120-second inbound timeout.
- Added [15]: a Microsoft Learn page that marks the Request trigger as premium; the licensing bullet now cites it.
- [11] still reachable, still marked deprecated ("will be removed in June 2026"); the text already says so. Teams API metering ended August 25, 2025, confirmed.
- Word count (wc -w, H1 to end of conclusion): 4512.
- Open: the "Anyone" conclusion for flow endpoints stays our assessment.

### Round B: critic/SEO/expert 2026-12-04

- Renewal job: an hourly timer can't renew 60-minute presence subscriptions in their last 25%; the timer now runs more often than the shortest renewal window (example 10 minutes).
- Reworded "the access token that Graph holds for your endpoint" to "the access token behind a subscription" (the token belongs to the subscription, not the endpoint).
- SEO checked: title 52, description 147, keyword in H1/intro/H2s, 6 FAQs, course page 2x, prev/next correct. Actual word count updated.
- Word count (wc -w, H1 to end of conclusion): 4517.
