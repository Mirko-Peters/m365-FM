---
title: "What Is MCP? Model Context Protocol Explained for AI Agents"
summary: "MCP (Model Context Protocol) is an open standard that lets AI agents discover and call tools, read data and use prompts on external servers. This guide explains how MCP works, where it breaks and what Microsoft offers."
status: review
publish: false
author: mirko-p
date: 2026-12-22
render: v2
topics: [mcp, ai-agent, json-rpc, function-calling, streamable-http, oauth-2-0, azure-mcp-server, copilot-studio, azure-api-management, entra-id]
video: sOxE3zGOtNw
video_title: "What is MCP? Model Context Protocol Explained for AI Agents"
video_date: 2026-10-21
keypoints:
  - "MCP is an open standard on JSON-RPC 2.0. A server offers tools (model-controlled), resources (application-controlled) and prompts (user-controlled)."
  - "As of December 22, 2026, the current revision 2026-07-28 is stateless: no initialize handshake, no protocol-level sessions, no Mcp-Session-Id header."
  - "Function calling is a model feature. MCP is the protocol through which an application discovers and calls tools on servers that many AI clients can share."
  - "Two transports exist: stdio for local servers and Streamable HTTP for remote ones. The older HTTP+SSE transport is deprecated."
  - "Authorization is optional and defined for HTTP only. A server must not accept tokens issued for other services. Microsoft's Azure MCP Server guidance says every reachable tool adds attack surface."
  - "Azure MCP Server 3.0 became stable on October 12, 2026. The Azure DevOps remote MCP Server was announced as generally available (GA) on August 5, 2026."
faq:
  - q: "What is the Model Context Protocol (MCP)?"
    a: "MCP is an open standard that lets an AI application connect to external tools, resources (data) and prompts through one common interface. An MCP server publishes what it offers, an MCP client in the AI application discovers it, and the model decides when to call a tool. Messages use JSON-RPC 2.0. Anthropic open-sourced MCP on November 25, 2024."
  - q: "Is MCP the same as an API or function calling?"
    a: "No, an API is the interface of one service. Function calling is a model feature in which the application lists functions, the model returns a structured call and the application runs it. MCP is a protocol for discovering and calling tools on servers that many AI clients can share. An MCP server often wraps existing APIs, for example in Azure API Management."
  - q: "What is the difference between stdio and Streamable HTTP in MCP?"
    a: "With stdio (standard input/output), the client starts the server as a subprocess on the same machine and exchanges JSON-RPC messages over standard input and output. With Streamable HTTP, the server runs independently behind one HTTP endpoint, each client message is an HTTP POST, and many clients can connect. Remote servers use Streamable HTTP."
  - q: "Is MCP stateless?"
    a: "Yes, at the protocol level, in revision 2026-07-28, the current one as of December 22, 2026. Protocol-level sessions, the Mcp-Session-Id header and the initialize handshake were removed, and each request carries its protocol version and capabilities. Servers that still need state across calls pass explicit handles as tool arguments and should bind them to the authenticated user."
  - q: "Is MCP secure by default?"
    a: "No. Authorization is optional, and the specification says the protocol cannot enforce user consent by itself. Security comes from the host (approval dialogs), from OAuth on HTTP transports, from least-privilege permissions behind the tools and from treating tool descriptions and outputs as untrusted input."
  - q: "Which Microsoft products support MCP?"
    a: "As of December 22, 2026, Microsoft documents MCP in the Azure MCP Server, the Azure DevOps MCP Server, Microsoft Copilot Studio, Microsoft 365 Copilot plugins, Azure API Management, Dataverse, the Dynamics 365 ERP MCP server and Visual Studio (the IDE). Support differs: per Microsoft Learn, Copilot Studio supports tools and resources, and API Management supports tools only."
---

The [Model Context Protocol (MCP)](https://www.m365.fm/entity/mcp/) is an open standard that lets an AI application connect to external systems through one common interface instead of one custom connector per tool. An MCP server publishes tools, resources (data) and prompts, an MCP client inside the AI application discovers them, and the model decides when to call a tool. Messages use [JSON-RPC](https://www.m365.fm/entity/json-rpc/) 2.0, a request and response format in which every call has a method name and parameters. Companion video: [What is MCP? Model Context Protocol Explained for AI Agents](https://www.youtube.com/watch?v=sOxE3zGOtNw), published October 21, 2026; where the video differs, this article and its sources apply.

## What problem does MCP solve for AI agents?

An [AI agent](https://www.m365.fm/entity/ai-agent/) that checks stock or restarts a service needs connections to real systems, and every connection brings its own authentication, error handling and data format. The official introduction compares MCP to a USB-C port for AI applications: one standard way to connect assistants such as [Claude](https://www.m365.fm/entity/claude/) to data sources, tools and workflows.

Anthropic open-sourced MCP on November 25, 2024, according to its announcement. The governance page (copy dated October 27, 2026) says the project "has been established as Model Context Protocol a Series of LF Projects, LLC" and that maintainer seats belong to individuals, not companies.

This article describes revision 2026-07-28, the current revision as of December 22, 2026. For the tenant view, start with [MCP Explained for Microsoft 365 Admins](https://www.m365.fm/community/u/mirko-p/blog/mcp-explained-for-microsoft-365-admins/).

## How does MCP work: hosts, clients and servers?

MCP uses a client-server architecture with three participants:

- **MCP host:** the AI application that coordinates one or more clients, for example Claude Code or [Visual Studio Code](https://www.m365.fm/entity/vs-code/).
- **MCP client:** a component inside the host with a dedicated connection to one server.
- **MCP server:** a program that provides context to clients.

The host creates one client per server. "Server" names the program, not its location: a local server runs on your machine; a remote one is hosted elsewhere. Local servers typically serve one client; remote servers typically serve many. The two transports, standard input/output (stdio) and [Streamable HTTP](https://www.m365.fm/entity/streamable-http/), are explained below.

## How is MCP different from an API and from function calling?

An API is the interface of one service, [function calling](https://www.m365.fm/entity/function-calling/) is a model feature, and MCP is a protocol for discovering and calling tools that many AI clients can share.

| Concept | What it is | Who defines the tools | Reusable across AI clients |
|---|---|---|---|
| REST API | The interface of one service | The service owner | Only with custom client code |
| Function calling | Model feature: you list functions, the model returns a call with structured arguments, your application runs it | The application developer | No, each application defines its own |
| MCP | Protocol to discover and call tools, resources and prompts | The MCP server, found at runtime | Yes, any compatible MCP client |

Microsoft Learn describes function calling this way: the model generates the call and your application executes it. The concepts work together: according to the MCP architecture page, the host gives the model the tools its clients discovered and routes the model's call to the right server. An MCP server often wraps existing APIs: [Azure API Management](https://www.m365.fm/entity/azure-api-management/) can expose a REST API's operations as MCP tools. When the extra layer pays off is covered in [MCP vs API: Do Enterprises Really Need MCP?](https://www.m365.fm/community/u/mirko-p/blog/mcp-vs-api-do-enterprises-really-need-mcp/).

## What can an MCP server offer: tools, resources and prompts?

An MCP server can expose three primitives: tools (model-controlled), resources (application-controlled) and prompts (user-controlled).

| Primitive | What it is | Controlled by | Main methods |
|---|---|---|---|
| Tools | Functions the model can call, such as a query or an API call | The model | `tools/list`, `tools/call` |
| Resources | Read-only data for context, addressed by URI | The application | `resources/list`, `resources/read` |
| Prompts | Reusable instruction templates with arguments | The user | `prompts/list`, `prompts/get` |

Each tool has a name, a description and a JSON Schema for its inputs. Clients offer primitives to servers too. Elicitation lets a server ask the user for input, in revision 2026-07-28 through the multi round-trip requests shown below. Roots (telling a server which directories to use) and sampling (a server asking the client's model for a completion) are deprecated as of 2026-07-28 but stay functional for at least 12 months. A tutorial built on sampling still works today, but new designs should not rely on it.

Not every client supports every primitive. As of December 22, 2026, Microsoft Learn says [Microsoft Copilot Studio](https://www.m365.fm/entity/copilot-studio/) supports MCP tools and resources and does not name prompts as supported; Azure API Management supports tools only. In Copilot Studio, a resource works only if the server owner configures it as an output of a tool.

### What does a tool call look like?

An MCP tool call is a JSON-RPC request with the method `tools/call`, the tool name and its arguments, answered with a `content` array. The MCP documentation (revision 2026-07-28) shows a weather example: the client lists tools with `tools/list`, calls `weather_current` with `location` "San Francisco" and `units` "imperial", and the server returns a text item beginning "Current weather in San Francisco: 68°F, partly cloudy." The model never talks to the server directly: the client sends the call the model produced and the host feeds the result back.

## MCP transports: stdio or Streamable HTTP, local or remote?

Use stdio for a local server that one user runs, and Streamable HTTP for a remote server that several clients share. A transport is the channel that carries the JSON-RPC messages.

| Aspect | stdio | Streamable HTTP |
|---|---|---|
| How it runs | The client starts the server as a subprocess | The server runs independently behind one HTTP endpoint |
| Messages | One JSON-RPC message per line over stdin and stdout | Each client message is an HTTP POST, answered with JSON or an event stream |
| Watch for | Only MCP messages on stdout, logs on stderr | Validate `Origin` (required); bind local servers to 127.0.0.1 and authenticate (both recommended) |

The older HTTP+SSE transport is deprecated. SSE means Server-Sent Events, a way for a server to stream messages to a client over HTTP.

Microsoft's on-behalf-of how-to deploys the [Azure MCP Server](https://www.m365.fm/entity/azure-mcp-server/) on Azure Container Apps over Streamable HTTP, and the Azure MCP Server overview says the local server is intended strictly for developer use.

My rule of thumb: start with stdio on one developer's laptop, and move to Streamable HTTP once a production workload or several people depend on the server.

### Is MCP stateless? Sessions and revision 2026-07-28

Yes, at the protocol level. As of December 22, 2026, MCP revision 2026-07-28 has no protocol-level sessions, no `initialize` handshake and no `Mcp-Session-Id` header. The versioning page names it as current; the documentation index (December 21, 2026) lists no later dated revision.

Among the changes the 2026-07-28 changelog lists are:

| Earlier revisions (up to 2025-11-25) | Revision 2026-07-28 |
|---|---|
| Mandatory `initialize` handshake; optional sessions with `Mcp-Session-Id` | Removed. Each request carries protocol version and client capabilities in `_meta` |
| A dropped SSE stream could be resumed | Removed. The client sends the lost request again as a new request |
| Servers sent their own requests to the client | Multi round-trip requests: the server returns an input-required result and the client retries with the answer |
| Long-running tasks in the core protocol | Moved to the extension `io.modelcontextprotocol/tasks` |

Because a lost request is sent again as a new request, a write tool can run twice. Servers that need state across calls use explicit handles, such as a cart ID, passed as tool arguments, and should bind them to the authenticated user: holding a handle is not authentication.

My rule of thumb: make write tools idempotent (safe to run twice), or let them accept a key supplied by the client.

To check which revision a server speaks, read its documentation or the `server/discover` answer. Microsoft's Azure MCP Server 3.0 release post (October 14, 2026) says the server uses the stateless protocol 2026-07-28.

## How do authentication and permissions work in MCP?

Authorization is optional in MCP and defined for HTTP transports; a stdio server reads credentials from its environment instead. When used, the MCP server acts as an [OAuth](https://www.m365.fm/entity/oauth-2-0/) 2.1 resource server (the specification lists OAuth 2.1 as an IETF draft) and the client as an OAuth client. In four steps:

1. The client calls the server without a token. The server answers HTTP 401 and points to its protected resource metadata, which names the authorization server, the sign-in service.
2. The client registers there: with a pre-registered client ID, with a Client ID Metadata Document (an HTTPS URL that describes the client), or with dynamic client registration, which is deprecated.
3. The user signs in through the authorization code flow with PKCE (Proof Key for Code Exchange, which protects the code in transit), and the client names the target server in a `resource` parameter.
4. The client sends the access token as `Authorization: Bearer` on every request, and the server rejects tokens not issued for it.

[Microsoft Entra ID](https://www.m365.fm/entity/entra-id/) shapes step 2. Microsoft's Azure App Service guide says Entra ID does not support dynamic client registration, so the client needs a preconfigured client ID, and the guide recommends pre-authorized clients. As of December 22, 2026, Microsoft says Entra's Client ID Metadata Document support is in public preview and not recommended for production workloads. The specification lets a server require extra scopes (permissions) for single operations.

The Azure MCP Server uses Entra ID through the Azure Identity library, with your credentials or a [managed identity](https://www.m365.fm/entity/managed-identity/). Microsoft's security page says this authenticates callers and tells you to treat the server as an OAuth 2.1 resource server: verify issuer, audience and expiry and require PKCE. [Azure role-based access control (Azure RBAC)](https://www.m365.fm/entity/azure-rbac/) decides what each call may do. The identity behind a call depends on the deployment:

| Deployment | Identity used for the Azure call | Consequence |
|---|---|---|
| Local Azure MCP Server | Your Azure identity | Developer use only, no production data |
| Remote, on-behalf-of | The signed-in user, via token exchange | The user's own RBAC applies |
| Remote, without on-behalf-of | The server's own managed identity | Every caller gets the server's rights |

Hosting your own server is covered in [Secure an MCP Server with Entra ID](https://www.m365.fm/community/u/mirko-p/blog/secure-mcp-server-entra-id/).

## Is MCP secure? Security limits and risks

Not by default: the MCP specification says hosts must obtain explicit user consent before invoking a tool and admits that MCP cannot enforce this at the protocol level. MCP and Microsoft security guidance name these risks:

| Risk | What happens | Control |
|---|---|---|
| Token passthrough | A server accepts a token meant for another service or forwards it | Accept only tokens issued for the server |
| Confused deputy | An MCP proxy with a static client ID and a consent cookie lets a malicious client obtain a code without the user's consent | Store consent per client ID |
| Tool poisoning, [prompt injection](https://www.m365.fm/entity/prompt-injection/) | Malicious tool descriptions or outputs steer the agent | Treat both as untrusted; review schema changes like dependency changes |
| Malicious local server | A start command reads files or sends data out | Show the exact command, sandbox it |

Microsoft's Azure MCP Server security page says every reachable tool adds to the attack surface, so limit both the enabled tools and the Azure RBAC roles, and prefer the official Microsoft-maintained server over an unverified one.

According to Microsoft Learn (page updated July 30, 2026), Visual Studio 2026 and 2022 version 17.14 (the IDE, not Visual Studio Code) disable MCP tools by default and let you confirm a tool for the current session, the current solution or all future invocations. The MCP specification calls tool descriptions and annotations untrusted unless the server is trusted.

My rule of thumb: allow "all future invocations" only for tools that are read-only by enforcement, such as a server started with `--read-only`, never because a description says so.

## What does Microsoft offer for MCP today?

As of December 22, 2026, Microsoft documents MCP in the products below. The last column gives each status with its announcement date; "No label found" means the Microsoft Learn page read for this article shows neither general availability (GA) nor preview.

| Product | What MCP does there | Access control or guidance per Microsoft Learn | Status with evidence |
|---|---|---|---|
| Azure MCP Server | Agents work with Azure resources; tool areas include Storage, Cosmos DB, Monitor and Azure CLI | Entra ID, Azure RBAC | Stable: 1.0 announced October 28, 2025; 3.0 released October 12, 2026 |
| [Azure DevOps](https://www.m365.fm/entity/azure-devops/) MCP Server | Work items, pull requests, builds; remote server hosted by Azure DevOps | Entra authentication; the organization needs an Entra tenant; Microsoft-account-only organizations are unsupported | Remote server GA announced August 5, 2026 |
| Copilot Studio | Connects an agent to an MCP server; tools and resources; needs generative orchestration | Only servers you trust | GA announced May 29, 2025. Microsoft Learn (updated November 18, 2026): Streamable transport type, no SSE after August 2025. The Microsoft Learn page for the newer agent experience has "(preview)" in its title. |
| Microsoft 365 Copilot | A plugin connects to a remote MCP server | OAuth or Entra single sign-on | No label found |
| Azure API Management | Exposes a REST API as an MCP server; tools only | JSON Web Token (JWT) validation, rate limits | No label found |
| [Dataverse MCP server](https://www.m365.fm/entity/dataverse-mcp-server/) | Serves tables and records over MCP; `search_data` bills per use in Copilot Credits | You enable the server and allowed clients per environment | GA December 15, 2025, per the archived 2025 release wave 2 plan |
| [Dynamics 365 ERP MCP server](https://www.m365.fm/entity/dynamics-365-erp-mcp-server/) | Data, form and action tools for finance and operations apps | The authenticated user's security role | No label found |

For the Dynamics row, the Microsoft Learn page (last updated August 19, 2026) says the earlier "static" server, with 13 fixed tools, "will be retired on October 1, 2026" and recommends the dynamic server. It does not confirm that the shutdown happened. For the dynamic server, see [Dynamics 365 ERP MCP Server: What It Is and How It Works](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-erp-mcp-server-explained/).

In Visual Studio, MCP servers let [GitHub Copilot agent mode](https://www.m365.fm/entity/github-copilot-agent-mode/) use outside tools; see [GitHub Copilot Instructions, Skills, MCP and Custom Agents: Setup Guide](https://www.m365.fm/community/u/mirko-p/blog/github-copilot-instructions-skills-mcp-and-custom-agents-setup/). For Copilot Studio, see [Connect an MCP Server to a Copilot Studio Agent](https://www.m365.fm/community/u/mirko-p/blog/connect-mcp-server-to-copilot-studio-agent/), and for Azure, [Azure MCP Server: What It Does, Setup and Security Limits](https://www.m365.fm/community/u/mirko-p/blog/azure-mcp-server-what-it-does-setup-security/).

## What do the sources not confirm?

As of December 22, 2026, three points are not confirmed by the sources read for this article (copies dated October 21 to December 21, 2026):

- The Microsoft Learn pages for Microsoft 365 Copilot plugins, Azure API Management and the Dynamics 365 ERP MCP server carry no GA or preview label, and no official GA statement for API Management MCP support was found.
- No page read confirms that the Dynamics 365 ERP static server was shut down.
- No Microsoft Learn page read recommends Streamable HTTP for production in general; Microsoft's samples and the Azure DevOps remote server use it.

Every "rule of thumb" in this article is my practice, not Microsoft or MCP guidance.

## What should you do first with MCP?

Decide first whether you need MCP at all. These are my rules of thumb:

| Situation | Better fit |
|---|---|
| One application calls one API with a fixed contract | A direct API call, simpler to test |
| Several AI clients should reuse the same capabilities | An MCP server |
| An agent must discover capabilities at runtime | An MCP server |

If MCP fits, start small and read-only:

1. **Pick one use case with an owner**, for example "show errors from the last hour for one service."
2. **Prefer the official server** over an unverified one, as Microsoft's security page advises for Azure.
3. **Choose local or remote:** stdio for one developer, Streamable HTTP behind a gateway otherwise.
4. **Decide the identity:** per-user identity gives clear audit trails; a server identity needs minimal roles.
5. **Enable only the tools needed.** Microsoft's on-behalf-of template starts with the `storage` namespace and `--read-only`.
6. **Keep approvals on for tools that write.**

If you have no server yet, follow the [Azure MCP Server setup guide](https://www.m365.fm/community/u/mirko-p/blog/azure-mcp-server-what-it-does-setup-security/) to install the local server with `--read-only`, connect it from Visual Studio Code to a development subscription and ask three real questions. Note which tool the model picks, which approvals appear and which call fails.

## Related guides

- [MCP vs API: Do Enterprises Really Need MCP?](https://www.m365.fm/community/u/mirko-p/blog/mcp-vs-api-do-enterprises-really-need-mcp/): decide if you need MCP.
- [Azure MCP Server: What It Does, Setup and Security Limits](https://www.m365.fm/community/u/mirko-p/blog/azure-mcp-server-what-it-does-setup-security/): set up the local server.
- [Secure an MCP Server with Entra ID](https://www.m365.fm/community/u/mirko-p/blog/secure-mcp-server-entra-id/): host your own server.
- [MCP Explained for Microsoft 365 Admins](https://www.m365.fm/community/u/mirko-p/blog/mcp-explained-for-microsoft-365-admins/): find and block tools.

## Sources

- https://modelcontextprotocol.io/docs/getting-started/intro
- https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture
- https://modelcontextprotocol.io/docs/2026-07-28/learn/server-concepts
- https://modelcontextprotocol.io/specification/latest
- https://modelcontextprotocol.io/specification/versioning
- https://modelcontextprotocol.io/specification/2026-07-28/changelog
- https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio
- https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http
- https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
- https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration
- https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices
- https://modelcontextprotocol.io/community/governance
- https://modelcontextprotocol.io/llms.txt
- https://www.anthropic.com/news/model-context-protocol
- https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/function-calling
- https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/overview
- https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/security
- https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/tools/
- https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/how-to/deploy-remote-mcp-server-on-behalf-of
- https://devblogs.microsoft.com/azure-sdk/azure-mcp-server-3-0-stable-release/
- https://devblogs.microsoft.com/azure-sdk/announcing-azure-mcp-server-stable-release/
- https://learn.microsoft.com/en-us/azure/devops/mcp-server/mcp-server-overview
- https://devblogs.microsoft.com/devops/azure-devops-remote-mcp-server-ga/
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-extend-action-mcp
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-components-to-agent
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/tools-add-mcp-server
- https://www.microsoft.com/en-us/copilot/blog/copilot-studio/model-context-protocol-mcp-is-now-generally-available-in-microsoft-copilot-studio/
- https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/build-mcp-plugins
- https://learn.microsoft.com/en-us/azure/api-management/mcp-server-overview
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp
- https://learn.microsoft.com/en-us/power-platform/release-plan/2025wave2/data-platform/dataverse-mcp-server
- https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-mcp
- https://learn.microsoft.com/en-us/visualstudio/ide/mcp-servers
- https://learn.microsoft.com/azure/app-service/configure-authentication-mcp
- https://learn.microsoft.com/en-us/entra/agent-id/client-id-metadata-documents
