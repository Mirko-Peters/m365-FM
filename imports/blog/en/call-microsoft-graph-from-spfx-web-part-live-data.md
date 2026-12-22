---
title: "Call Microsoft Graph from SPFx: Live Data in Web Parts"
summary: "To call Microsoft Graph from SPFx, use MSGraphClientV3, declare least-privilege scopes in package-solution.json and get them approved under API access."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [sharepoint-framework, graph, microsoft-graph-permissions, pnpjs, sharepoint]
video: Qrfg1pQlvG4
video_title: "Stop Building Static SPFX Web Parts: How to Use Live Data"
video_date: 2026-12-06
keypoints:
  - "MSGraphClientV3 is the SPFx client for Microsoft Graph. It wraps version 3 of the Graph JavaScript client library and needs SPFx v1.15.0 or later."
  - "An SPFx solution requests Graph scopes in webApiPermissionRequests inside config/package-solution.json."
  - "Admins approve requested scopes under Advanced > API access in the SharePoint admin center. For Microsoft Graph, approval requires a Global Administrator."
  - "Microsoft recommends $select to return only the properties your app needs, which reduces network load and improves performance."
  - "Microsoft Graph returns HTTP 429 when you are throttled. Wait for the Retry-After value before retrying."
  - "The Microsoft Graph Toolkit is deprecated. Its retirement period began September 1, 2025, and full retirement was planned for August 28, 2026. Microsoft points to the Graph SDKs instead."
  - "SharePoint webhooks only support list items, expire after at most 180 days and carry no change data, so you call GetChanges."
faq:
  - q: "Can I use MSAL directly in an SPFx web part instead of MSGraphClientV3?"
    a: "Microsoft's SPFx tutorial says using MSAL directly with SPFx 1.4.1 and later isn't supported. Use the framework-provided MSGraphClientV3 for Microsoft Graph operations instead."
  - q: "Why does my SPFx web part work for me but return 403 for other users?"
    a: "Usually the requested scope was never approved, or you tested only with an admin account. Microsoft also notes that some Graph operations need both a delegated permission and a supported Entra role for the signed-in user. Test with a normal user account before you ship."
  - q: "Does MSGraphClientV3 work in SharePoint Server?"
    a: "No. Microsoft says MSGraphClientV3 guidance applies to SharePoint Online. SharePoint Server only supports SPFx versions below 1.15.0, and installing a newer client package does not make it supported on premises."
  - q: "Where did the SPFx permission grants move in Microsoft Entra ID?"
    a: "Starting in March 2025, Microsoft began moving SPFx permissions from the SharePoint Online Client Extensibility Web Application Principal to a new principal called SharePoint Online Web Client Extensibility. Existing grants were copied over. Permissions can no longer be granted from the Entra ID UI, so use the API access page or PowerShell."
  - q: "How often do I need to renew a SharePoint webhook subscription?"
    a: "A SharePoint webhook subscription expires no later than 180 days after creation, and it defaults to 180 days if you omit expirationDateTime. Your backend must renew subscriptions on a schedule, or the live updates stop silently."
---

To call Microsoft Graph from SPFx, you get an `MSGraphClientV3` instance from `this.context.msGraphClientFactory`, declare the Graph scopes your web part needs in `webApiPermissionRequests`, and have an admin approve them under API access in the SharePoint admin center. SPFx handles the tokens. Your job is choosing the right scopes, keeping payloads small and planning how data stays fresh.

## How do you call Microsoft Graph from SPFx?

`MSGraphClientV3` is the Microsoft Graph client that SPFx provides through the web part context. You request it with `getClient('3')` and call a Graph endpoint with it. It was introduced in SharePoint Framework v1.15.0 and wraps version 3 of the Microsoft Graph JavaScript client library. It replaces the older `MSGraphClient` from SPFx v1.6.0.

```typescript
import { MSGraphClientV3 } from '@microsoft/sp-http';

const client: MSGraphClientV3 =
  await this.context.msGraphClientFactory.getClient('3');

const me = await client
  .api('/me')
  .select('displayName,jobTitle,mail')
  .get();
```

The same client also works in SharePoint Framework Extensions. For authentication, Microsoft's tutorial is explicit: calling Microsoft Graph directly with MSAL isn't supported in SPFx 1.4.1 and later. Use the framework-provided `MSGraphClientV3` instead.

## Which permissions does an SPFx web part need for Microsoft Graph?

An SPFx web part needs delegated Graph permissions that you declare in the solution package and an admin approves. Nothing works for regular users until that approval exists.

The setup has three steps:

1. **Declare the scopes** in `config/package-solution.json`:

```json
"webApiPermissionRequests": [
  { "resource": "Microsoft Graph", "scope": "User.ReadBasic.All" }
]
```

2. **Deploy the package** to the app catalog. The requests then appear as pending.
3. **Approve them** in the SharePoint admin center under **Advanced > API access** by selecting the request and choosing **Approve or reject access**. Microsoft states that approval for Microsoft Graph requires a Global Administrator.

Microsoft asks you to pick the least-privileged delegated permission for each endpoint and not to assume every tenant grants `User.Read.All`. Some Graph operations also need a supported Microsoft Entra role for the signed-in user, so a granted scope alone does not guarantee access. For a method to pick scopes, see [how to choose least-privilege Graph permissions](https://www.m365.fm/community/u/mirko-p/blog/least-privilege-graph-permissions-how-to-choose/).

My rule of thumb: run the first test with a normal user account. Admin accounts hide missing scopes and role requirements, and you only find out after rollout.

### What changed with SPFx permissions in Entra ID?

If a web part that used to work suddenly loses Graph access, check the permission principal. Starting in the second week of March 2025, Microsoft began moving SPFx permission grants from the "SharePoint Online Client Extensibility Web Application Principal" to a new principal named "SharePoint Online Web Client Extensibility". Microsoft says existing grants were copied automatically, so existing apps keep working. The rollout took time, and the old principal is not deleted automatically. Permissions can no longer be granted from the Entra ID UI. If your app uses Sites.Selected, it loses access to the target site until the site permissions are granted again.

## How do you make Graph calls in SPFx faster?

You make Graph calls faster by asking for fewer properties, calling less often and handling throttling correctly.

- **Use `$select`.** Microsoft recommends `$select` to limit returned properties, especially for large result sets, because it reduces network load. For users and groups, v1.0 returns only a default subset, so properties outside it need `$select` anyway.
- **Cache stable data.** Names, job titles and office locations rarely change. PnPjs offers a `Caching` behavior that can store responses in session storage (`Caching({ store: "session" })`).
- **Respect throttling.** Graph returns HTTP 429 with a `Retry-After` header. Wait that long, then retry. Immediate retries count against your limits.
- **Show failures.** Display a fallback message instead of an endless spinner.

Microsoft also warns that continuous polling makes throttling more likely and points to change tracking and change notifications instead. Background on bulk patterns is in [handling Graph 429 throttling](https://www.m365.fm/community/u/mirko-p/blog/graph-429-throttling-bulk-scripts-signinactivity/).

## Should you use PnPjs or MSGraphClientV3 in SPFx?

Use `MSGraphClientV3` for Microsoft Graph and PnPjs for SharePoint REST. They solve different problems and work well side by side.

| Need | Use | Why |
|---|---|---|
| Users, groups, Teams, mail, calendars | MSGraphClientV3 | Built into SPFx, handles tokens through the approved scopes |
| SharePoint lists, items, files | PnPjs (`@pnp/sp`) | Fluent API over SharePoint REST with batching and caching |
| Graph UI components | Your own React components with MSGraphClientV3 | The Graph Toolkit is deprecated; full retirement was planned for August 28, 2026 |
| Real-time list changes | SharePoint webhook plus a push channel | Avoids polling and throttling |

PnPjs is open source and Microsoft provides no SLA for it. You wire it up with `spfi().using(SPFx(this.context))` and read items with `.items.select("Id", "Title")()`. The [PnPjs entity page](https://www.m365.fm/entity/pnpjs/) collects related material.

### Is the Microsoft Graph Toolkit still an option?

No, not for new projects. Microsoft Learn states that the toolkit is deprecated, that the retirement period began September 1, 2025, and that full retirement was planned for August 28, 2026. Microsoft directs developers to the Microsoft Graph SDKs. My recommendation: replace MGT components in existing web parts with your own React components fed by `MSGraphClientV3`.

## How do you get real-time updates into an SPFx web part?

You combine a SharePoint webhook with a push channel to the browser. The webhook tells your backend that a list changed, and the backend pushes a signal to every open web part.

SharePoint webhook facts you have to design around:

- Webhooks support **list items only**, in lists and document libraries.
- A subscription expires **no later than 180 days** after creation (180 days is also the default), so your service must renew it.
- The notification **contains no change data**. Your service calls `GetChanges` and stores the change token.
- Failed deliveries are retried **up to 5 times, 5 minutes apart**. After that the notification is dropped, but your next `GetChanges` call can still pick up the missed changes from the change log.

For the browser side, Microsoft offers Azure Web PubSub for Socket.IO, a managed service that handles hosting and scaling of Socket.IO connections. Microsoft says migrating a self-hosted Socket.IO app to Azure takes only a few added lines of code, and the service removes the need for an adapter server when you scale out.

My recommendation: keep the push message small, such as "list X changed", and let each web part fetch the delta itself with `$select`. That way permissions stay with the user and the push channel never carries data the user may not see. For Graph resources beyond SharePoint lists, see [Microsoft Graph change notifications setup](https://www.m365.fm/community/u/mirko-p/blog/microsoft-graph-change-notifications-setup-webhooks/).

## Sources

- [Use the MSGraphClientV3 to connect to Microsoft Graph (Microsoft Learn)](https://learn.microsoft.com/sharepoint/dev/spfx/use-msgraph)
- [Consume Microsoft Graph in the SharePoint Framework (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/use-aad-tutorial)
- [Changes on SPFx permission grants in Microsoft Entra ID (Microsoft 365 Developer Blog)](https://devblogs.microsoft.com/microsoft365dev/changes-on-sharepoint-framework-spfx-permission-grants-in-microsoft-entra-id/)
- [Use query parameters to customize responses (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/query-parameters)
- [Microsoft Graph throttling guidance (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/throttling)
- [Use @pnp/sp (PnPJS) with SPFx web parts (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/web-parts/guidance/use-sp-pnp-js-with-spfx-web-parts)
- [Microsoft Graph Toolkit overview (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/toolkit/overview)
- [Overview of SharePoint webhooks (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/apis/webhooks/overview-sharepoint-webhooks)
- [Socket.IO support in Azure Web PubSub (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-web-pubsub/socketio-overview)
