---
title: "Copilot API Plugin on Microsoft Graph: Planner, SharePoint, Teams"
summary: "A Copilot API plugin on Microsoft Graph reads Planner tasks, SharePoint list items and Teams messages through OpenAPI functions with delegated OAuth scopes."
status: approved
publish: true
author: mirko-p
date: 2026-12-22
render: v2
topics: [api-plugins, declarative-agent, microsoft-graph-permissions, microsoft-planner, openapi, teams-channels]
video: d0xUrTY6qsA
video_title: "Custom Copilot Plugins for Microsoft 365   How to Turn Planner, SharePoint and Teams Data into One R"
video_date: 2026-12-08
keypoints:
  - "Microsoft Learn defines API plugins as custom actions inside declarative agents; they are not standalone installable plugin packages."
  - "Copilot uses the operationId of each operation in the OpenAPI description to create functions, and each function name in the plugin manifest must match an operationId."
  - "Learn warns that response quality can degrade when a plugin has more than 10 functions, and that large plugin outputs are truncated by the token window."
  - "Listing Planner tasks of a plan through Microsoft Graph needs the delegated Tasks.Read permission at minimum."
  - "Reading SharePoint list items through Graph needs Sites.Read.All at minimum; column values are requested with expand=fields(select=...)."
  - "Listing Teams channel messages needs delegated ChannelMessage.Read.All and returns 20 messages per page by default, up to 50 with $top."
  - "Graph signals throttling with HTTP 429 and a Retry-After header; Microsoft recommends backing off for that delay instead of retrying immediately."
faq:
  - q: "Can I import the full Microsoft Graph OpenAPI description into my plugin?"
    a: "You can technically describe any REST API, but Learn says quality can drop past 10 functions and that large outputs get truncated. My recommendation: write a small OpenAPI file with only the three or four Graph operations the agent needs, each with its own operationId and description."
  - q: "How does the plugin know that Project Apollo means a specific Planner plan?"
    a: "It doesn't on its own. Graph expects IDs such as plan-id, site-id and list-id. Put the mapping from project names to these IDs in the agent instructions or in a lookup function of your own API, and describe the ID parameters clearly in the OpenAPI file."
  - q: "Why does my plugin get 403 from Graph even though sign-in worked?"
    a: "Usually the token lacks a scope the endpoint needs, for example Tasks.Read for Planner or ChannelMessage.Read.All for channel messages, or a scope was never consented. Graph's Planner documentation names 403 and 404 as the most common errors to handle. Compare the Scope field of your auth config with the permission table of each endpoint and check whether the scope requires admin consent."
  - q: "Should the plugin write back to Planner or SharePoint?"
    a: "Start read-only. If you add write functions later, the plugin manifest schema supports a confirmation dialog per function and the ResourceStateUpdate value in security_info.data_handling. Learn also states that Copilot asks for confirmation by default before APIs that modify data run."
---

A Copilot API plugin on Microsoft Graph is an action inside a declarative agent that calls Graph endpoints for Planner tasks, SharePoint list items and Teams channel messages. To build one, you write a short OpenAPI description with only the Graph operations you need, list them as functions in a plugin manifest, and request delegated OAuth scopes such as `Tasks.Read`. Copilot then picks the right call and merges the results into one status answer.

This article covers the Graph side: endpoints, scopes and descriptions. For the no-code route with Agent Builder, see [How to Build a Copilot Agent for Project Status Reports](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-for-project-status-reports/).

## What is a Copilot API plugin?

An API plugin is a custom action that lets a declarative agent call a REST API that has an OpenAPI description. Microsoft Learn states that API plugins "provide actions within declarative agents" and are "not standalone installable plugin packages."

Three files work together:

- **OpenAPI description**: the endpoints, parameters and responses.
- **Plugin manifest**: functions, runtime and authentication reference. Copilot reads it to learn what the API can do. Each function `name` must match an `operationId` in the OpenAPI description.
- **Declarative agent manifest**: the agent that contains the plugin, with its instructions.

If you are still choosing between plugins, Copilot connectors and Graph grounding, read [Copilot Plugins, Graph Grounding and Copilot Studio Connectors Explained](https://www.m365.fm/community/u/mirko-p/blog/copilot-plugins-graph-grounding-and-connectors-explained/) first.

## Which Microsoft Graph endpoints does a project status plugin need?

Three list operations cover tasks, milestones and discussions. Each has its own permission and quirks.

| Source | Graph request | Least privileged delegated permission | What to watch |
|---|---|---|---|
| Planner tasks | `GET /planner/plans/{plan-id}/tasks` | `Tasks.Read` | Learn names 403 and 404 as the most common errors to handle |
| SharePoint milestones list | `GET /sites/{site-id}/lists/{list-id}/items?expand=fields(select=Title,Status)` | `Sites.Read.All` | Column values come through `expand=fields(select=...)`; `$filter` works best on indexed columns |
| Teams channel messages | `GET /teams/{team-id}/channels/{channel-id}/messages` | `ChannelMessage.Read.All` | 20 messages per page by default, up to 50 with `$top`; replies via `$expand` |

The SharePoint endpoint supports `$filter` with `eq`, `ne`, `lt`, `gt`, `le`, `ge` and `startswith`. Learn adds that only one indexed field can be filtered at a time. The channel messages endpoint supports only `$top` and `$expand`; Learn says other OData query parameters "aren't currently supported."

My rule of thumb: filter at the source wherever the endpoint allows it. Ask SharePoint for open milestones only, and ask Teams for one page of recent messages, not the whole channel history.

## How do you describe Graph operations so Copilot calls the right one?

Give every operation an `operationId` and a plain-language description. Learn's OpenAPI guidance says operation IDs "are used by Copilot to create functions," and that each parameter needs a description and, where useful, an example.

Practical rules I apply:

1. **Name parameters the way users talk.** A parameter called `projectName` with the description "Project name as users say it, for example Apollo" matches prompts better than `listFilterKey`.
2. **Write the mapping into the description.** If `planId` is a Planner plan ID, say so, and tell the agent in its instructions which plan belongs to which project.
3. **Describe success and error responses.** Learn asks for a status code and description for every response, plus examples.
4. **Keep the function count low.** Learn says quality "might degrade if more than 10 functions or tools are included."

Do not point the plugin at the full Graph OpenAPI description. A short file with the three operations above makes each function easy for the orchestrator to tell apart.

## Should the plugin call Graph directly or through your own API?

Call Graph directly for a small, read-only status agent. Put your own API in between when the raw Graph responses are too large or need combining.

| Approach | Strength | Weakness |
|---|---|---|
| Plugin calls Graph directly | No backend to host; Graph enforces the user's own permissions | Raw Planner and Teams payloads are large; IDs such as plan and bucket IDs need extra calls to resolve |
| Plugin calls your API, which calls Graph | You trim and merge responses into one status object | You host, secure and monitor the API |

Learn notes that the token window "truncates large content" coming from a plugin. Full message bodies with expanded replies (by default up to 200 per message) can hit that quickly. A thin API that returns title, due date, owner and status per item is my default for anything beyond a pilot.

On authentication, Learn's Entra SSO setup makes your API accept your own Application ID URI as token audience. If that API uses the on-behalf-of flow to call another API that needs user consent, Learn says to return `401 Unauthorized` so the agent prompts the user to sign in. As I read it, that fits the "own API" route. For direct Graph calls, the OAuth 2.0 authorization code flow (PKCE enabled by default) against the Microsoft identity platform, with an app you register in Microsoft Entra ID, is the natural fit. Learn's OAuth page does not mention Graph explicitly, so test it in a dev tenant first.

## Which OAuth scopes does a Graph API plugin need?

Request only the delegated scopes your functions use, plus `offline_access` for refresh tokens. Learn's OAuth page says to include `offline_access` "with any API-specific delegated scopes" when the provider is the Microsoft identity platform.

For the three endpoints above, that is `Tasks.Read`, `Sites.Read.All`, `ChannelMessage.Read.All` and `offline_access`. Write scopes such as `Sites.ReadWrite.All` belong in the plugin only once you actually add write functions. Check the admin consent column of the Graph permissions reference for every scope: Learn's OAuth page warns that scope consent isn't verified when you provision the auth config, so an unconsented scope fails later with "Need admin approval." Auth config setup, PKCE, redirect URIs and restrictions are covered in [Secure Microsoft 365 Copilot Declarative Agent API Plugins](https://www.m365.fm/community/u/mirko-p/blog/secure-copilot-declarative-agent-api-plugins-oauth-scopes/).

## Why do Copilot API plugins fail in production?

Throttling, tokens with missing scopes and oversized responses cause most failures.

- **429 Too Many Requests.** Graph returns a `Retry-After` header. Microsoft says to back off for that delay and avoid immediate retries, because throttled requests still count against usage.
- **403 Forbidden.** Usually a missing scope or missing admin consent, not a code bug.
- **Truncated answers.** Too many rows or full message bodies. Trim fields and filter at the source.
- **Wrong function called.** Vague operation descriptions or two functions that sound alike. Rewrite descriptions before adding more functions.

Test with a real project in a dev tenant: confirm that a Planner query returns only that plan's tasks and that the SharePoint call returns only the columns you selected.

## Sources

- [MCP and API plugins for declarative agents (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/overview-api-plugins)
- [Create effective OpenAPI descriptions for Microsoft 365 Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/openapi-document-guidance)
- [API plugin manifest schema 2.4 (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/api-plugin-manifest-2.4)
- [Configure OAuth 2.0 authentication for plugins (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/plugin-authentication-oauth)
- [Configure Microsoft Entra SSO authentication for plugins (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/plugin-authentication-entra-sso)
- [List tasks in a Planner plan (Microsoft Graph, Microsoft Learn)](https://learn.microsoft.com/en-us/graph/api/plannerplan-list-tasks)
- [List items in a SharePoint list (Microsoft Graph, Microsoft Learn)](https://learn.microsoft.com/en-us/graph/api/listitem-list)
- [List channel messages (Microsoft Graph, Microsoft Learn)](https://learn.microsoft.com/en-us/graph/api/channel-list-messages)
- [Microsoft Graph permissions reference (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/permissions-reference)
- [Microsoft Graph throttling guidance (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/throttling)
