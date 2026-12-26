---
title: "Microsoft Graph MCP Server: What It Does, Setup and Limits"
summary: "The Microsoft Graph MCP server, now called MCP Server for IT Admins, lets AI agents query and change Entra data. See the tools, setup, limits and logging."
status: approved
publish: true
author: mirko-p
date: 2026-12-27
render: v2
topics: [graph, mcp, entra-id, intune, microsoft-graph-permissions, microsoft-graph-activity-logs]
video: k_HoKevs9Wo
video_title: "Build AI Agents that Act: MCP, Semantic Kernel & Azure OpenAI"
video_date: 2026-12-25
keypoints:
  - "Microsoft MCP Server for Enterprise is deprecated. Its successor is Microsoft MCP Server for IT Admins at https://mcp.svc.cloud.microsoft/admin."
  - "The server covers Microsoft Entra with read and write access and Microsoft Intune with read-only access. Mail, files and Teams aren't supported."
  - "Every request uses delegated permissions, so it needs both a consented Graph permission and a signed-in user with the right role."
  - "Write actions need a client that supports elicitation on MCP protocol version 2026-07-28. Otherwise the server denies them."
  - "Each user can make up to 100 requests per minute, and the normal Microsoft Graph throttling limits also apply."
  - "The server has no extra cost or separate license, but the data you query can need one, such as Entra ID P2 or Entra ID Governance for PIM data."
faq:
  - q: "Is the Microsoft Graph MCP server free?"
    a: "Microsoft Learn says the server doesn't cost extra or need a separate license. You still need licenses for the data you access. Privileged Identity Management data, for example, requires Microsoft Entra ID P2 or Microsoft Entra ID Governance."
  - q: "Can the Microsoft Graph MCP server read Outlook mail or Teams messages?"
    a: "No. Microsoft 365 APIs such as mail, files and Teams aren't supported. Microsoft points to Work IQ MCP for those workloads. This server covers Entra and read-only Intune data."
  - q: "Does the server work in GCC High, DoD or China tenants?"
    a: "No. Microsoft Learn lists only the global service as available. US Government L4, US Government L5 (DOD) and China operated by 21Vianet are not available, and support for sovereign clouds is planned for a future release."
  - q: "Why does the MCP server return 403 Forbidden?"
    a: "Either the app lacks the Graph permission or the signed-in user lacks the Entra role. Add the permission and grant admin consent, or assign the role. An agent can also call the request_access tool to ask for missing permissions."
  - q: "Do I need an app registration for Claude Code?"
    a: "No. Claude Code supports Client ID Metadata Documents, so it identifies itself without an app registration. An administrator signs in from the client first and consents on behalf of the organization. VS Code, GitHub Copilot CLI, ChatGPT and the Claude app do need a registered app."
---

The Microsoft Graph MCP server is a Microsoft-hosted endpoint that lets AI agents query and change Microsoft Entra data, and read Intune data, in natural language. Its current name is Microsoft MCP Server for IT Admins. It turns a request into Microsoft Graph calls and runs them with the signed-in user's permissions.

The earlier Microsoft MCP Server for Enterprise is deprecated. This guide covers its tools, setup, client support and limits, based on Microsoft Learn as of December 2026.

## What can the Microsoft Graph MCP server do?

The server reads and manages Microsoft Entra objects such as users, groups, applications and devices, and reads Intune device and policy data.

The agent gets a small set of generic tools, not one per Graph endpoint:

| Tool | What it does | Access |
|---|---|---|
| `microsoft_graph_suggest_queries` | Finds Graph calls that match the request | Lookup |
| `microsoft_graph_list_properties` | Returns entity properties so the model builds valid queries | Lookup |
| `microsoft_graph_get` | Runs read-only Graph calls | Read |
| `microsoft_graph_post`, `_put`, `_patch`, `_delete` | Create, replace, update or delete resources | Write, with user confirmation |
| `request_access` | Requests missing permissions or task-scoped access | Consent or access request |

Ask "How many users do we have?" and the model first looks up a matching query, then runs `GET /users/$count` and puts the result into a sentence. If your client displays tool calls, you can reuse the Graph request in a script.

## How do you set up the Microsoft Graph MCP server?

For most clients, you register an app in Entra, grant it delegated Graph permissions, and point the client to the `/admin` URL. The setup needs the Cloud Application Administrator or Application Administrator role.

These are the steps for Visual Studio Code:

1. In the Microsoft Entra admin center, register a single-tenant app.
2. Add `http://localhost` as a redirect URI under **Mobile and desktop applications**. Under **Web**, sign-in would require a client secret.
3. Under **API permissions**, add the delegated Graph permissions `MCP.Server.Access` and `User.Read`, plus the ones your scenario needs, such as `User.Read.All`.
4. Select **Grant admin consent** on that page. Consent at client sign-in covers only the two required permissions.
5. In VS Code, run **MCP: Open User Configuration** and add the server:

```json
{
  "servers": {
    "mcp-admin": {
      "type": "http",
      "url": "https://mcp.svc.cloud.microsoft/admin",
      "oauth": { "clientId": "<REGISTERED_APP_CLIENT_ID>" }
    }
  }
}
```

6. Start the server, sign in, and ask "How many users are in my tenant?"

To limit who can use it, set **Assignment required?** to **Yes** on the enterprise application and assign a group. For the permission choice itself, see [Least Privilege Graph Permissions](https://www.m365.fm/community/u/mirko-p/blog/least-privilege-graph-permissions-how-to-choose/).

## Which AI clients and agents can make changes?

Only clients that support MCP elicitation on protocol version 2026-07-28 can write. Elicitation is the step where the server asks the user to confirm a change before it runs.

| Client | Read | Write | App registration |
|---|---|---|---|
| Visual Studio Code | Yes | Yes | Public client |
| GitHub Copilot app and CLI | Yes | Yes | Public client |
| Claude Code | Yes | Yes | Not needed |
| ChatGPT | Yes | Yes | Public client |
| Claude (web, desktop, mobile) | Yes | Denied | Public client |
| Copilot Studio, Microsoft Foundry | Yes | Not listed as supported | Web (confidential client) |

In Foundry, you add the server from the tool catalog with OAuth identity passthrough, and users sign in on first use. In Copilot Studio, you add it as a Model Context Protocol tool. Our guide to [connecting an MCP server to a Copilot Studio agent](https://www.m365.fm/community/u/mirko-p/blog/connect-mcp-server-to-copilot-studio-agent/) covers the general wizard.

## What are the limits of the Microsoft Graph MCP server?

The Microsoft Graph MCP server allows 100 requests per minute per user and doesn't cover Microsoft 365 workload data.

| Area | Limit |
|---|---|
| Rate | 100 requests per minute per user, plus normal Microsoft Graph throttling |
| Workloads | No mail, files or Teams; Microsoft points to Work IQ MCP for those |
| Intune | Read-only, without reporting APIs |
| Identity | Signed-in user required, no app-only access |
| Clouds | Global service only; no US Government L4, L5 (DOD) or China |
| Cost | No extra charge, but PIM data, for example, needs Entra ID P2 or Entra ID Governance |

## What changed from MCP Server for Enterprise?

The endpoint moved from `https://mcp.svc.cloud.microsoft/enterprise` to `https://mcp.svc.cloud.microsoft/admin`, and you must migrate your clients. Microsoft says the old endpoint keeps working "for a few months" and gives no exact date.

Changing the URL isn't enough. The migration also includes:

1. **Your own app registration,** except for Claude Code. The Visual Studio Code default app isn't supported.
2. **New permission names.** Each old `MCP.*` scope maps to the normal Graph permission. `MCP.User.Read.All` becomes `User.Read.All`.
3. **Admin consent and a new sign-in.** The client needs a token with the new permissions.
4. **Cleanup.** Once every client has moved, remove the old server entry and `MCP.*` grants, but keep `MCP.Server.Access`.

An "invalid scope" error usually means the client still uses the old configuration.

## Can the Microsoft Graph MCP server run unattended?

No. The server supports delegated permissions only, so every call needs a signed-in user, and every write waits for that user's confirmation.

An agent that fixes incidents at night under a managed identity needs a different design. My recommendation is to split the job:

- **Investigation with a person present:** use this server. It fits sign-in logs, role assignments, app ownership and device state.
- **Unattended fixes:** build a small MCP server of your own with a few narrow tools, and enforce limits and approvals in the tool code, not in the prompt. [Secure an MCP Server with Entra ID](https://www.m365.fm/community/u/mirko-p/blog/secure-mcp-server-entra-id/) explains the identity side.

To build such an agent, see [Microsoft Agent Framework](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-agent-framework/).

## How do you secure and audit the Microsoft Graph MCP server?

Two gates apply to every call: the Graph permissions consented to the app, and the roles of the signed-in user. If either is missing, the request fails. For a read-only setup, consent only to read permissions and enable only the read tools in the client.

For auditing, turn on Microsoft Graph activity logs and filter by the server's application ID. This query, adapted from Microsoft Learn, lists every non-GET call. Test it first:

```kusto
MicrosoftGraphActivityLogs
| where TimeGenerated >= ago(30d)
| where AppId == "e8c77dc2-69b3-43f4-bc51-3213c9d915b4"
| where RequestMethod != "GET"
| project TimeGenerated, UserId, RequestMethod, RequestUri, ResponseStatusCode
```

The server doesn't log request payloads. Your AI client might store prompts and returned directory data, so check its retention settings.

My rule of thumb: start with read permissions and a small assigned group, review the logs for two weeks, and only then consent to a write permission. Don't test with a Global Administrator account, because the agent inherits whatever that user may do within the consented permissions.

## Related

- [Microsoft Graph](https://www.m365.fm/entity/graph/)
- [Model Context Protocol](https://www.m365.fm/entity/mcp/)

## Sources

- [Overview of Microsoft MCP Server for IT Admins (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/mcp-server/overview)
- [Get started with Microsoft MCP Server for IT Admins (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/mcp-server/get-started)
- [Use the server from Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/mcp-server/use-it-admins-mcp-server-copilot-studio)
- [Use the server from Microsoft Foundry (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/mcp-server/use-it-admins-mcp-server-microsoft-foundry)
- [Work IQ MCP overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/overview)
