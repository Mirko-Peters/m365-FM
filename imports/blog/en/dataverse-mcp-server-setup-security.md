---
title: "Dataverse MCP Server: Setup, Security and When to Use It"
summary: "Dataverse MCP server setup: enable it per environment, allow each client, connect via local proxy or Entra app. Security roles still apply; governance has gaps."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [dataverse-mcp-server, dataverse, mcp, power-platform-admin-center, dataverse-security-roles, ai-governance]
video: XQiweTktF0w
video_title: "Why Custom API Connectors Are Killing Your AI Strategy"
video_date: 2026-12-02
keypoints:
  - "Dataverse can act as an MCP server at https://{org}.crm.dynamics.com/api/mcp, so any allowed MCP client can work with tables and records without a custom connector."
  - "The Copilot Studio client is enabled by default. Other clients, such as GitHub Copilot or Claude, must be enabled per environment in the Power Platform admin center."
  - "Non-Microsoft clients connect through the @microsoft/dataverse local proxy (Node.js 18 or later) or through the remote endpoint with a registered Microsoft Entra app."
  - "Microsoft says the Dataverse MCP server respects Dataverse security roles and row-level security, so users only reach tables and records their role permits."
  - "Advanced connector policies can show and block an entire MCP server, but not individual MCP tools inside it."
  - "Since December 15, 2025, Dataverse MCP tools are charged when used by agents built outside Copilot Studio, with exceptions for qualifying licenses."
faq:
  - q: "Do I need Dataverse search for the Dataverse MCP server?"
    a: "Only for the search_data tool. Microsoft states that search_data appears only when Dataverse search is turned on for the environment. The other tools, such as read_query, create_record and describe, work without it."
  - q: "Can I connect one MCP client to several Dataverse environments?"
    a: "Yes. Each environment has its own MCP server configuration and URL. You add a separate server entry per environment in your client. Copilot Studio also offers an MCP onboarding wizard for connecting an agent to Dataverse MCP servers in several environments."
  - q: "What is the difference between /api/mcp and /api/mcp_preview?"
    a: "The /api/mcp endpoint serves the generally available tools. The /api/mcp_preview endpoint adds preview tools that can change or disappear without notice, and an administrator must enable the preview features setting first. Keep production agents on /api/mcp."
  - q: "My MCP client can't authenticate to Dataverse. What should I check?"
    a: "First check the environment URL in the client configuration against Settings > Session details in Power Apps. Then check that the client is enabled in the Power Platform admin center under the environment's Dataverse Model Context Protocol advanced settings. For the local proxy, add --log-level Debug --log-file to capture a log."
---

The Dataverse MCP server lets AI clients such as Copilot Studio, GitHub Copilot and Claude work with Dataverse tables and records through the Model Context Protocol instead of a custom connector. To set it up, an admin enables it per environment, allows each client, and the client connects to `https://{org}.crm.dynamics.com/api/mcp`. Dataverse security roles still apply.

The video behind this article argues that custom API wrappers for every AI tool turn into integration debt. That argument holds, but only if the replacement is governed. This guide covers the setup Microsoft documents, what the security model does and does not cover, and when a custom connector is still the better choice.

## What is the Dataverse MCP server?

The Dataverse MCP server is a built-in MCP endpoint of a Dataverse environment. It exposes tools that MCP clients discover at runtime, so one server can serve many AI clients without client-specific integration code.

[MCP](https://www.m365.fm/entity/mcp/) is an open protocol for connecting LLM applications to external data and tools. Microsoft lists Copilot Studio agents, GitHub Copilot in Visual Studio Code, GitHub Copilot CLI, Claude desktop and Claude Code as supported clients. The current tool set includes:

- `search` for table schemas and business skills, and `search_data` for structured and unstructured data
- `describe` for details on tables, records, schemas, skills and apps
- `read_query` for supported Dataverse SQL `SELECT` queries
- `create_record`, `update_record` and `delete_record`
- `create_table`, `update_table` and `delete_table`
- `invoke_api` for Dataverse custom APIs, plus file upload and download tools

Microsoft states that `delete_record` and `delete_table` run only after explicit user approval. Note the recent changes: the old `describe_table`, `list_tables` and `fetch` tools were removed, `describe` replaces `fetch`, and the old data `search` tool is now `search_data`. If your client filters tools by name, update those lists.

## How do you set up the Dataverse MCP server?

Enable the server in the environment, allow the client you want, then point that client at the server. You need the Power Platform administrator role for the admin steps.

1. In the Power Platform admin center, go to **Manage** > **Environments**, select the environment and then **Settings**.
2. Under **Product** > **Features**, find **Dataverse Model Context Protocol** and make sure **Allow MCP clients to interact with Dataverse MCP server** is on.
3. Select **Advanced Settings**, open the client record (for example **Microsoft GitHub Copilot**), set **Is Enabled** to **Yes** and select **Save & Close**.
4. Point the client at `https://{org}.crm.dynamics.com/api/mcp`. You can find your environment URL in Power Apps under **Settings** > **Session details**.

The Copilot Studio client is enabled by default for all environments. Every other client needs step 3 first.

## How do you connect Claude or other non-Microsoft clients?

Microsoft documents two routes: a local proxy or the remote endpoint with your own Microsoft Entra app.

| | Local proxy | Remote endpoint |
|---|---|---|
| What runs | `@microsoft/dataverse` npm package on the user's machine | Client connects directly to `/api/mcp` |
| Prerequisite | Node.js 18 or later | Permission to register an app in Microsoft Entra ID |
| One-time admin work | Admin consent for the Dataverse CLI app, then enable the **Dataverse CLI** client | Register an app with the **Dynamics CRM** > **mcp.tools** permission, then add it as a client and enable it |
| Example | `npx @microsoft/dataverse mcp https://yourorg.crm.dynamics.com` | Client config with the URL and the Application (client) ID |
| Best for | Microsoft recommends it for most non-Microsoft clients that can run local MCP servers | Clients that can't run a local server, or teams that want their own app registration |

For Claude Code, Microsoft shows `claude mcp add dataverse -t stdio -- npx -y @microsoft/dataverse mcp https://yourorg.crm.dynamics.com`. After restarting the client, users sign in with their own credentials. For the business view of Claude and Power Automate, see [Power Automate with MCP and Claude](https://www.m365.fm/community/u/mirko-p/blog/power-automate-claude-mcp-what-finance-teams-should-know/).

## Is the Dataverse MCP server secure?

Data access is only as secure as your Dataverse security model. Microsoft states that the server respects [Dataverse security roles](https://www.m365.fm/entity/dataverse-security-roles/) and row-level security, and that no MCP-specific access controls are needed beyond that.

This is the strongest argument against custom connectors. A custom wrapper often runs with a service account and filters data in its own code. With the MCP server, a user sees through the agent what the user's role allows, and nothing more.

Three gaps remain:

- **Server-level blocking only.** [Advanced connector policies](https://learn.microsoft.com/en-us/power-platform/admin/advanced-connector-policies) list MCP servers next to other connectors and can block an entire server. Granular control over individual MCP tools isn't available yet. To manage the Dataverse MCP server through these policies, the environment must be a Managed Environment.
- **Write and schema tools are exposed.** A user with a broad role can let an agent create tables or update records. Least privilege in Dataverse now matters more, not less.
- **Prompt injection through data.** Long text fields, such as notes or support cases, can carry hidden instructions that an agent reads as part of its context. Treat any record an agent reads as untrusted input.

For a clearer record of which agent did what, consider [Microsoft Entra Agent ID](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id), which gives AI agents their own identities to authenticate, authorize and govern.

My recommendation: enable one client in one non-production environment first, with test users whose roles you have reviewed.

## Does the Dataverse MCP server cost money?

Yes, outside Copilot Studio. Microsoft's FAQ says that since December 15, 2025, Dataverse MCP tools are charged when accessed by AI agents built outside Copilot Studio. Users with qualifying Dynamics 365 Premium licenses or a Microsoft 365 Copilot user subscription license aren't charged for accessing Dynamics 365 data.

`search_data` uses usage-based Copilot Credit billing. All other tools are charged at the basic text and generative AI tools rate per 10 responses. Check the [Copilot Credits](https://www.m365.fm/entity/copilot-credits/) rates before you open the server to many users.

## When is a custom connector still the better choice?

When the workload is fixed, high-volume or latency-sensitive. MCP helps when an agent must discover tables and choose operations at runtime. A nightly sync of a million rows or a fixed integration between two systems doesn't need an agent to reason about anything, so a direct API or a classic connector stays simpler and more predictable.

| Situation | Better fit |
|---|---|
| Several AI clients need the same Dataverse data | Dataverse MCP server |
| Agent must explore tables and pick operations | Dataverse MCP server |
| Bulk load, scheduled sync, strict latency | Direct Web API or a connector |
| Exact, fixed business transaction with its own logic | Dataverse custom API, called via `invoke_api` or directly |

My rule of thumb: stop building a new wrapper for each new AI tool, but don't migrate working system-to-system integrations just because MCP exists. The broader decision is covered in [MCP vs API: do enterprises really need MCP?](https://www.m365.fm/community/u/mirko-p/blog/mcp-vs-api-do-enterprises-really-need-mcp/).

## Sources

- [Connect to Dataverse with Model Context Protocol (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp)
- [Configure the Dataverse MCP server for an environment (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp-disable)
- [Connect Dataverse MCP with non-Microsoft clients (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp-other-clients)
- [Dataverse MCP server FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp-faq)
- [Advanced connector policies (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/advanced-connector-policies)
- [What is Microsoft Entra Agent ID? (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
