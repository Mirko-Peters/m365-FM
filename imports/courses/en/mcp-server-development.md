# SEO metadata

| Field | Value |
|---|---|
| Meta title | Build an MCP Server: C#, Python and Azure Guide (2026) (54 characters) |
| Meta description | Build an MCP server for AI agents: tool design, C# and Python code, testing, Azure Functions hosting, Foundry and Agent Framework clients, security rules. (154 characters) |
| Slug | https://www.m365.fm/learn/course/ai-agent-engineering-professional/mcp-server-development/ |
| Main keyword | build an MCP server |
| Search intent | Practical: developers and architects want to build their own Model Context Protocol server, test it, host it on Azure and connect it safely to agents in Microsoft Foundry or the Microsoft Agent Framework |
| Secondary keywords | MCP server C#, MCP server Python, Azure Functions MCP, remote MCP server Azure, MCP Streamable HTTP, MCP 2026-07-28, MCP security best practices, Foundry MCP tool, Azure MCP Server, API Management MCP |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,192 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "MCP server development guide Azure 2026", "learn.microsoft.com build MCP server .NET C# SDK quickstart" and "Azure Functions MCP extension remote MCP server". The pages below were opened and read.

| Page | What it covers | Gaps |
|---|---|---|
| modelcontextprotocol.io "Build an MCP server" | Weather server in several languages, logging rules, Inspector CLI | Local stdio only for most languages; no hosting, identity or enterprise governance |
| learn.microsoft.com "Create a minimal MCP server using C# and publish to NuGet" (last updated March 4, 2026) | .NET template, tool attributes, VS Code test, NuGet publishing | Written before protocol version 2026-07-28; no remote security, no agent connection |
| learn.microsoft.com "Azure Functions MCP extension" (last updated August 25, 2026) | Tool, resource and prompt triggers, endpoints, keys | Binding reference; no tool design, no client side |
| learn.microsoft.com "Build and register your own MCP server" for Foundry (last updated September 21, 2026) | Functions template, Foundry connection, auth options | One path only; little on what a good tool looks like |
| Community tutorials (Medium, dev.to) | "First MCP server in 30 minutes" | Often use deprecated SSE transport or session assumptions |

**Gaps this article fills:** what protocol version 2026-07-28 changed for server authors (stateless requests, deprecated features), a tool design checklist, the same server in C# and Python, testing against both protocol eras, three Azure hosting routes compared, how Foundry Agent Service and Agent Framework consume a server (approval, allowed tools, auth types, timeouts), the security rules that are MUST in the specification, and two worked examples. MCP inside Copilot Studio and agent-to-agent communication are unit 9 and only referenced.

---

# How to Build an MCP Server for AI Agents: C#, Python and Azure

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** To build an MCP server, pick an official SDK (C# or Python are the easiest on Azure), expose a small set of well-described tools, test them locally over stdio, then host the server remotely over Streamable HTTP, for example on Azure Functions with the MCP extension [5][6]. Connect it to agents in Microsoft Foundry or the Microsoft Agent Framework with an allowlist of tools and approval for anything that writes [8][9]. Build for the current protocol version, 2026-07-28: every request is self-contained and the server must not rely on connection state [1][2].

> **Key takeaways**
> - MCP is a JSON-RPC 2.0 protocol between hosts, clients and servers. Servers offer tools, resources and prompts [1].
> - Since 2026-07-28 MCP is stateless. State that spans requests needs an explicit ID passed on each call, bound to the authenticated user [2][3].
> - Sampling, roots, logging and Dynamic Client Registration are deprecated in 2026-07-28. Do not build new features on them [3][13].
> - Tool descriptions decide whether an agent uses a tool correctly. Clients treat them as untrusted input [1][8].
> - For a remote server, require authentication, validate that tokens were issued for your server and never pass them through [3][7].
> - Foundry's MCP tool allows all tools if `allowed_tools` is empty and times out non-streaming calls after 100 seconds [8].

> **About this unit:** This is unit 8 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit is about building and hosting your own Model Context Protocol server and connecting agents to it. The previous unit compares the [Microsoft Agent Framework and Semantic Kernel](https://www.m365.fm/learn/course/ai-agent-engineering-professional/microsoft-agent-framework-semantic-kernel/). The next unit covers [A2A and MCP in Copilot Studio](https://www.m365.fm/learn/course/ai-agent-engineering-professional/a2a-protocol-copilot-studio/).

## MCP in five minutes

The first video of this unit calls MCP "the HTTP for AI agents", and the second explains the problem MCP solves with the picture of a universal remote. Without a shared protocol, every agent needs custom glue code for every database, ticket system and API, each with its own authentication and error handling. With MCP, you build one server for a system and every MCP-capable agent can use it.

The specification describes MCP as "an open protocol that enables seamless integration between LLM applications and external data sources and tools" [1]. It uses JSON-RPC 2.0 messages between three roles [1]:

- **Hosts**: LLM applications that start connections, for example an IDE or your agent app.
- **Clients**: connectors inside the host, one per server.
- **Servers**: services that provide context and capabilities.

Servers can offer three features [1]:

| Feature | What it is | Example |
|---|---|---|
| Tools | Functions the model can execute | `create_ticket`, `get_order_status` |
| Resources | Context and data for the user or the model | A customer profile, a log file |
| Prompts | Templated messages and workflows for users | "Summarize incident" template |

Clients can offer **elicitation** to servers, which lets a server ask the user for missing information [1]. The protocol also defines utilities such as progress, cancellation and error reporting, and opt-in extensions such as Tasks for long-running operations and MCP Apps for inline UI [1].

The second video introduces Microsoft's Azure MCP Server and says MCP was started by Anthropic and adopted by OpenAI, Google, Microsoft and others. Its explanation of tools, resources and prompts is still correct. Where it describes connection sessions or older transports, read the next section: the protocol has moved on.

## What protocol version 2026-07-28 changed for server authors

The current specification is version 2026-07-28 [1]. Three changes matter most when you write a server.

**1. Statelessness.** "The Model Context Protocol (MCP) is a stateless protocol: all the information needed to process a request is contained in the request itself" [2]. Servers "MUST NOT rely on prior requests over the same connection to establish context" such as capabilities, protocol version or client identity [2]. Every client request carries `io.modelcontextprotocol/protocolVersion` and `io.modelcontextprotocol/clientCapabilities` in its `_meta` field; a request without them must be rejected with error `-32602` [2]. State that must span requests "MUST be referenced by an explicit identifier the client passes on each request" [2]. Even a stdio process is not a session [2].

**2. Deprecations.** Sampling and root directory lists (client features), logging (a utility) and Dynamic Client Registration are deprecated in this version. They still work, but new implementations should not adopt them, and they can be removed in the first revision released on or after July 28, 2027 [13]. For logging, the migration path is stderr for stdio servers and OpenTelemetry for observability [13]. Server-assigned session IDs belong to protocol version 2025-11-25 and earlier [3].

**3. New message patterns.** Besides request and response, the base protocol defines multi round-trip requests, where a server asks for more input (for example elicitation) before it completes, and subscribe and notify [2]. Results carry a `resultType` such as `complete` or `input_required` [2].

What this means in practice: write each tool so it can run on any instance, with no memory of earlier calls. That also matches Microsoft's Foundry guidance, which lists Container Apps and Azure Functions hosting for MCP servers as "Stateless only" [8].

Many SDK samples and blog posts were written for the 2025 protocol. The MCP project's own tutorial tells you to test against both: run the Inspector CLI in the `modern` protocol era, then again in `legacy` [4].

## Before you build: do you need your own server?

Building is not always the right answer.

| Situation | Option | Why |
|---|---|---|
| Agents must manage Azure resources | Azure MCP Server | Microsoft's server for Azure services, Entra ID authentication and RBAC [11]; 3.0 stable since October 12, 2026 [12] |
| You already have REST APIs in Azure API Management | Expose the API as an MCP server in API Management | API operations become MCP tools; you keep APIM policies such as rate limits, JWT validation and IP filtering [10] |
| An internal system has no MCP server and the logic is more than one API call | Build your own server | Full control over tools, validation and identity [7] |
| A vendor offers an official MCP server | Use it after a security review | Rely on servers hosted by trusted providers, not proxies [8][9] |

API Management has one important limit: it "currently supports MCP server tools, but doesn't support MCP resources or prompts" [10]. If you need resources or prompts, build the server.

The Azure MCP Server page also warns that the local server "is intended strictly for developer use within your organization" [11]. For teams that need shared access and central configuration, Microsoft suggests self-hosting a remote Azure MCP Server [12].

## Design the tool surface first

Most MCP servers fail on design, not code. The model only sees the name, the description and the input schema. Use this checklist before you write a line.

1. **One job per tool.** `get_invoice` and `void_invoice`, not `invoice_manager` with a `mode` parameter.
2. **Verb and object in the name.** `search_kb_articles` tells the model more than `kb`.
3. **Descriptions like a briefing for a new colleague.** Say what the tool does, when to use it, when not to use it and what it returns. The Semantic Kernel video in unit 7 makes the same point about function descriptions.
4. **Tight input schemas.** Enums instead of free text, formats for IDs, required fields marked. MCP uses JSON Schema 2020-12 by default [2].
5. **Separate read and write.** Read tools can run without approval. Write tools get approval in the client (see below). Tool annotations such as `readOnlyHint` and `destructiveHint` describe this to clients, but clients treat them as hints, not guarantees [1].
6. **Small, structured outputs.** Return what the model needs, not the full API payload. Large outputs waste context and can carry injected instructions.
7. **Clear errors.** Return "order not found" instead of a stack trace.
8. **Few tools.** A focused server with five to ten tools is easier to secure and for the model to use than one with fifty. This is our recommendation, not a protocol limit.
9. **No hidden state.** If a multi-step process needs state, return a random handle and require it as an argument, bound to the user [3].

## Build a local server in C#

Microsoft's quickstart uses a project template [5]. You need the .NET 10 SDK.

```bash
dotnet new install Microsoft.McpServer.ProjectTemplates
dotnet new mcpserver -n SampleMcpServer
cd SampleMcpServer
dotnet build
```

The template is in preview as of the page's last update [5]. It asks for the transport: local stdio or remote HTTP. A stdio project configures the stdio server transport; an HTTP project adds the HTTP server transport and `MapMcp()` [5]. Set a unique `<PackageId>` in the project file if you plan to publish to NuGet [5].

A tool is a method with attributes [5]:

```csharp
[McpServerTool]
[Description("Describes random weather in the provided city.")]
public string GetCityWeather(
    [Description("Name of the city to return weather for")] string city)
{
    var weather = Environment.GetEnvironmentVariable("WEATHER_CHOICES");
    if (string.IsNullOrWhiteSpace(weather))
    {
        weather = "balmy,rainy,stormy";
    }

    var weatherChoices = weather.Split(",");
    var selectedWeatherIndex = Random.Shared.Next(0, weatherChoices.Length);

    return $"The weather in {city} is {weatherChoices[selectedWeatherIndex]}.";
}
```

Note the `Description` on the method and on the parameter. That text becomes the tool definition the model reads.

**Publishing.** `dotnet pack -c Release` creates the tool package plus platform-specific packages, and `dotnet nuget push` publishes them. A `server.json` file tells NuGet.org how to generate client configuration, including environment variables and arguments. Clients then run the package with `dnx`, which ships with the .NET 10 SDK [5].

## Build a local server in Python

The MCP project's tutorial uses the Python SDK 2.0 or later and Python 3.10 or later [4]:

```bash
uv init weather
cd weather
uv venv
source .venv/bin/activate
uv add "mcp[cli]"
```

The `MCPServer` class builds tool definitions from type hints and docstrings [4]:

```python
from mcp.server import MCPServer

mcp = MCPServer("weather")

@mcp.tool()
async def get_alerts(state: str) -> str:
    """Get weather alerts for a US state.

    Args:
        state: Two-letter US state code (e.g. CA, NY)
    """
    ...

if __name__ == "__main__":
    mcp.run(transport="stdio")
```

One rule breaks more first servers than any other: for stdio servers, "Never write to stdout. Writing to stdout will corrupt the JSON-RPC messages and break your server" [4]. Use the `logging` module, which writes to stderr [4]. HTTP servers can log to standard output [4].

## Test before you connect an agent

Test in two layers.

**Protocol test.** Use the MCP Inspector CLI to list tools. The tutorial shows `npx @modelcontextprotocol/inspector --cli <your start command> --protocol-era modern --method tools/list` and then the same with `--protocol-era legacy`, because the Inspector defaults to the legacy era [4]. Both runs should list the same tools. This catches servers that still depend on the old handshake.

**Agent test in VS Code.** The .NET quickstart registers a local server in `.vscode/mcp.json` [5]:

```json
{
  "servers": {
    "SampleMcpServer": {
      "type": "stdio",
      "command": "dotnet",
      "args": ["run", "--project", "<relative-path-to-project-file>"],
      "env": { "WEATHER_CHOICES": "sunny,humid,freezing" }
    }
  }
}
```

In GitHub Copilot Chat agent mode, check that the tools appear under **Select tools**, then ask a question that should trigger one [5]. If the agent ignores the tool, the quickstart suggests naming the tool in the prompt or checking that the server started [5]. If you have to name it, improve the description.

Write a short test list per tool: a normal call, a call with a bad argument, a call the user is not allowed to make and a prompt that should not call the tool at all.

## Host it remotely on Azure

Local stdio servers are fine for one developer. Agents in Foundry need a remote endpoint: the Foundry MCP tool supports only remote servers [8]. Remote MCP uses the Streamable HTTP transport. The older Server-Sent Events transport is deprecated in newer protocol versions [6][10].

### Route 1: Azure Functions with the MCP extension

The Azure Functions MCP extension turns functions into MCP features with three triggers: tool, resource and prompt [6]. It serves Streamable HTTP at `/runtime/webhooks/mcp` and the legacy SSE endpoint at `/runtime/webhooks/mcp/sse`; Microsoft says to use Streamable HTTP "unless your client specifically requires it" [6].

Language support as of the page's last update: C# (isolated worker model only), Java, JavaScript/TypeScript and Python; no PowerShell and no Go [6].

Authentication has two layers [6]:

- In Azure, the endpoint requires the system key named `mcp_extension`, sent as `x-functions-key` header or `code` query parameter. Without it, requests get `401 Unauthorized`.
- On top, you can use built-in MCP server authorization as an identity-based access control layer.

The Foundry guide shows the quickest path from template to agent [7]:

```bash
azd init --template remote-mcp-functions-python -e mcpserver-python
func start      # local test
azd up          # deploy
```

The resulting endpoint is `https://<function_app_name>.azurewebsites.net/runtime/webhooks/mcp` [7].

### Route 2: Your own web host

"MCP is an open protocol that works with any HTTP server," so ASP.NET Core, Express.js or Flask work too, as long as the server implements the specification endpoints [7]. For private networking with Foundry, the tested configuration is Azure Container Apps with internal-only ingress on a dedicated MCP subnet, and it requires the Standard agent setup with your own virtual network [7][8]. Function Apps and App Service "might work but aren't internally validated" for private MCP [8].

### Route 3: API Management in front

Whichever host you choose, you can place Azure API Management in front of an existing MCP server. It supports Streamable HTTP at `/mcp`, and policies for rate limits, quotas, JWT validation with Entra ID, IP filtering and caching [10]. Azure API Center can register MCP servers so teams can find approved ones [10]. API Management MCP features are not supported in workspaces as of the page's last update [10].

## Connect agents to your server

### From Microsoft Foundry Agent Service

In the Foundry portal, go to **Build** > **Tools**, select **Connect a tool**, open the **Custom** tab, select **MCP** and enter the endpoint and authentication [7]. In code, the Python SDK uses an `MCPTool` [8]:

```python
tool = MCPTool(
    server_label="api-specs",
    server_url="https://api.githubcopilot.com/mcp",
    require_approval="always",
    project_connection_id=MCP_CONNECTION_NAME,
)
```

The parameters that matter [8]:

| Parameter | Meaning |
|---|---|
| `server_label` | Unique label for the server within the agent |
| `allowed_tools` | Optional list of tool names. Empty or missing allows **all** tools |
| `require_approval` | `always` (default), `never`, or per-tool lists |
| `project_connection_id` | Connection that stores the credentials |

When approval is needed, the response contains an `mcp_approval_request`. Your app shows the server, tool and arguments, then sends an `mcp_approval_response` in the same conversation [8].

Authentication types for the connection include `custom-keys`, `oauth2`, `user-entra-token` (passes the caller's identity), `project-managed-identity` and `agentic-identity` [8]. For a Functions server with Microsoft Entra authentication, the Foundry guide uses the project managed identity with the function app's Application ID URI as audience [7]. Unauthenticated access is "not recommended for production workloads" [7].

Two limits to design for: non-streaming MCP tool calls time out after 100 seconds, and private MCP endpoints need the Standard agent setup with private networking [8]. For long operations, background mode is in preview [8]. More on hosted agents is in unit 3, [Foundry Agent Service](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-service/).

### From the Microsoft Agent Framework

Agent Framework connects to local servers with `MCPStdioTool` and to remote ones with `MCPStreamableHTTPTool` in Python, and with `McpClient` in C# [9]. Approval is configured per tool [9]:

```python
mcp_server = MCPStreamableHTTPTool(
    name="operations",
    url="https://mcp.example.com",
    approval_mode={
        "always_require_approval": ["delete_record"],
        "never_require_approval": ["read_record"],
        "default": "always_require",
    },
)
```

Set a `default`. Without it, unmatched tools do not require approval [9]. Python needs `mcp>=2.2.0,<3` for these classes [9].

## Security rules for MCP servers

The specification is direct: "Tools represent arbitrary code execution and must be treated with appropriate caution," and hosts must get explicit user consent before invoking any tool [1]. MCP cannot enforce this at protocol level, so implementers must [1]. Here are the rules that apply to you as a server author, most of them MUST requirements [3].

| Risk | Rule |
|---|---|
| Token passthrough | "MCP servers MUST NOT accept any tokens that were not explicitly issued for the MCP server." Validate the audience; call downstream APIs with your own token or an on-behalf-of token [3] |
| State handle hijacking | Verify every request. Do not treat a handle as authentication. Use random handles bound to the user ID from the verified token [3] |
| Over-broad scopes | Start with minimal scopes and step up with targeted challenges; avoid wildcard scopes [3] |
| Confused deputy (proxy servers) | Per-client consent before forwarding to a third-party authorization server, exact redirect URI matching, single-use `state` [3] |
| Local server abuse | Prefer stdio for local servers; if you use local HTTP, require a token [3] |
| SSRF in clients that fetch OAuth metadata | HTTPS only, block private IP ranges, use egress proxies [3] |
| Prompt injection through tool output | Clients should treat tool descriptions, annotations and results as untrusted [1][8] |

Microsoft adds operational rules for Foundry: review and track the servers you add, rely on servers hosted by the provider instead of proxies, and log the data you share with remote servers [8]. Store secrets in Key Vault, not in code [7]. Unit 18 covers [prompt injection defense](https://www.m365.fm/learn/course/ai-agent-engineering-professional/prompt-injection-defense/) in depth, and unit 11 the broader [guardrails for autonomous agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-agent-guardrails/).

## Worked example 1: a leave-balance server for an HR agent

A fictional company wants an HR agent in Foundry that answers "How many vacation days do I have left?" from its HR system, which has a REST API but no MCP server.

**Design.** Two tools:

- `get_leave_balance()`: no arguments. Returns remaining days by leave type for the signed-in employee. Description: "Returns the caller's own leave balance. Never use it for other employees."
- `request_leave(start_date, end_date, leave_type)`: creates a draft request, enum for `leave_type`, ISO dates.

No employee ID parameter. The server takes the identity from the validated token, so the model cannot ask for someone else's data.

**Build.** Python on Azure Functions from the `remote-mcp-functions-python` template [7]. The tool functions call the HR API with the server's own identity, or with an on-behalf-of token if the HR API supports delegated access, and filter by the user ID from the validated token [3].

**Identity.** The Foundry connection uses `user-entra-token` so the server sees the employee [8]. The server validates the audience and rejects tokens issued for other APIs [3].

**Agent configuration.** `allowed_tools` lists both tools; `require_approval` is set to always for `request_leave` and never for `get_leave_balance` [8].

**Tests.** Balance for self, a prompt asking for a colleague's balance (expected: no tool can do it; polite refusal), invalid dates, and an HR API timeout (expected: clear error, no retry storm).

**Result.** One server, two tools, no hidden state, and the risky action needs a human click.

## Worked example 2: Azure MCP Server for operations, read-only first

The second video shows a Container App failure diagnosed through one conversation with the Azure MCP Server. Here is a safe way to repeat that in your team.

1. Install the Azure MCP Server in VS Code or Visual Studio; its tools are disabled by default in supported hosts [11].
2. Start it in read-only mode with `--read-only` while you learn. Send tools for Azure Communication Services email and SMS are excluded in that mode [12].
3. Sign in with a least-privilege identity. Tool availability follows your Azure RBAC permissions [11].
4. Ask inspection questions: revision status, recent logs, configuration of the failing Container App.
5. Only when the diagnosis is clear, switch to a session with write tools and approve each change.
6. For a shared team setup, self-host a remote Azure MCP Server instead of everyone running the local one [12].

The video's natural-language flow is accurate. The extra steps here are our recommendation for production subscriptions.

## Common mistakes

- **Printing to stdout in a stdio server.** It corrupts the JSON-RPC stream [4].
- **Keeping state in memory between calls.** The protocol is stateless; hosted servers must be [2][8].
- **Empty `allowed_tools` in Foundry.** That allows all tools [8].
- **Forwarding the user's token to downstream APIs.** Token passthrough is forbidden [3].
- **Anonymous function endpoints in production.** Use keys plus identity, or identity alone [6][7].
- **Building on SSE or sampling.** The HTTP+SSE transport is deprecated, sampling is deprecated in 2026-07-28 [6][13].
- **Testing only one protocol era.** Run the Inspector in both the modern and the legacy era [4].
- **Long-running tools without a plan.** Foundry fails non-streaming calls after 100 seconds [8].
- **A tool per API endpoint.** Design tools around tasks the agent needs, not around your API surface.

## Limits and status as of December 2026

| Item | Status as of December 2026 |
|---|---|
| MCP specification | Version 2026-07-28, stateless; sampling, roots, logging and Dynamic Client Registration deprecated, earliest removal in a revision on or after July 28, 2027 [1][2][13] |
| .NET MCP server template | Preview, requires .NET 10 SDK; page last updated March 4, 2026 [5] |
| Python MCP SDK | Tutorial requires SDK 2.0 or later [4]; Agent Framework requires `mcp>=2.2.0,<3` [9] |
| Azure Functions MCP extension | Tool, resource and prompt triggers; C# isolated, Java, JS/TS, Python; no PowerShell or Go; the page does not state GA or preview [6] |
| Foundry MCP tool | Remote servers only; 100-second timeout for non-streaming calls; private endpoints need Standard setup with BYO VNet; .NET SDK for it in preview [8] |
| API Management | Tools only, no resources or prompts; not in workspaces [10] |
| Azure MCP Server | 3.0 stable since October 12, 2026; local server for developer use only [11][12] |
| Cost | The protocol and SDKs are free; you pay for hosting (Functions, Container Apps, API Management) and for model usage in the agent |

## FAQ

### How do I build an MCP server?

Pick an SDK, define a few tools with clear descriptions, run it locally over stdio, test with the MCP Inspector and an agent, then host it over Streamable HTTP with authentication [4][5][6].

### What is the difference between a local and a remote MCP server?

A local server runs as a process next to the client and talks over stdio. A remote server runs on a web host and talks over Streamable HTTP. Foundry agents can only use remote servers [8].

### Can I host an MCP server on Azure Functions?

Yes. The MCP extension exposes functions as tools, resources and prompts at `/runtime/webhooks/mcp` [6]. Microsoft's Foundry guide uses it as the reference path [7].

### Is MCP stateful?

No. Since version 2026-07-28, MCP is stateless and every request carries its own protocol version and client capabilities [2].

### How do I secure an MCP server?

Require authentication, accept only tokens issued for your server, never pass tokens through, bind any state handle to the user, keep scopes minimal and require approval for write tools in the client [3][8].

### Can I turn an existing REST API into an MCP server without code?

Yes, with Azure API Management: API operations become MCP tools. Resources and prompts are not supported there [10].

### What is the Azure MCP Server?

Microsoft's MCP server for managing Azure resources in natural language, with Entra ID authentication and RBAC [11]. Version 3.0 became stable in October 2026 [12].

### Should my tools require approval?

Read-only tools usually not. Anything that creates, changes or deletes data should. Foundry defaults to `always` [8].

## Conclusion and next steps

Building an MCP server is a small amount of code and a large amount of design. Keep the tool list short, write descriptions as if for a new colleague, keep every call stateless and put identity at the center: the server knows who the user is from a validated token, not from an argument the model fills in. Then host it remotely over Streamable HTTP, put an allowlist and approvals on the client side and log what flows through.

Next steps:

1. Build the C# or Python sample from this article and list its tools with the Inspector in both protocol eras.
2. Write the design checklist for one real internal system before you code its server.
3. Deploy the Functions template, connect it to a Foundry agent with `allowed_tools` and approval for write tools.
4. Continue with unit 9, [A2A and MCP in Copilot Studio](https://www.m365.fm/learn/course/ai-agent-engineering-professional/a2a-protocol-copilot-studio/), to use your server from Copilot Studio and connect agents to each other.

If you build agents in Copilot Studio rather than code, the Copilot Productivity Professional course looks at the same protocol from the maker side in [context engineering for Copilot agents](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-context-engineering-mcp/). All units, videos and the final test of this course are on the [AI Agent Engineering Professional course page](https://www.m365.fm/learn/course/ai-agent-engineering-professional/). Related entity pages: [Model Context Protocol](https://www.m365.fm/entity/mcp/), [Azure MCP Server](https://www.m365.fm/entity/azure-mcp-server/), [Streamable HTTP](https://www.m365.fm/entity/streamable-http/), [Azure Functions](https://www.m365.fm/entity/azure-functions/) and [Azure API Management](https://www.m365.fm/entity/azure-api-management/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

1. Model Context Protocol specification, version 2026-07-28. modelcontextprotocol.io. https://modelcontextprotocol.io/specification/latest (S)
2. MCP base protocol overview, version 2026-07-28 (statelessness, `_meta`, deprecations). modelcontextprotocol.io. https://modelcontextprotocol.io/specification/2026-07-28/basic (S)
3. MCP security best practices, version 2026-07-28. modelcontextprotocol.io. https://modelcontextprotocol.io/specification/2026-07-28/basic/security_best_practices (S)
4. Build an MCP server (tutorial). modelcontextprotocol.io. https://modelcontextprotocol.io/docs/develop/build-server (S)
5. Create a minimal MCP server using C# and publish to NuGet (last updated March 4, 2026). Microsoft Learn (.NET). https://learn.microsoft.com/en-us/dotnet/ai/quickstarts/build-mcp-server (S)
6. Azure Functions MCP extension overview (last updated August 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-mcp (S)
7. Build and register your own MCP server for Foundry agents (last updated September 21, 2026). Microsoft Learn (Foundry). https://learn.microsoft.com/en-us/azure/foundry/mcp/build-your-own-mcp-server (S)
8. Connect agents to Model Context Protocol servers (last updated November 17, 2026). Microsoft Learn (Foundry). https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/model-context-protocol (S)
9. Using MCP tools with agents (last updated November 10, 2026). Microsoft Learn (Agent Framework). https://learn.microsoft.com/agent-framework/agents/tools/local-mcp-tools (S)
10. Overview of MCP servers in Azure API Management (last updated September 11, 2026). Microsoft Learn. https://learn.microsoft.com/azure/api-management/mcp-server-overview (S)
11. What is the Azure MCP Server? (last updated June 23, 2026). Microsoft Learn. https://learn.microsoft.com/azure/developer/azure-mcp-server/overview (S)
12. Azure MCP Server 3.0 stable release (October 14, 2026). Azure SDK blog. https://devblogs.microsoft.com/azure-sdk/azure-mcp-server-3-0-stable-release/ (S)
13. Deprecated features registry, version 2026-07-28. modelcontextprotocol.io. https://modelcontextprotocol.io/specification/2026-07-28/deprecated (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- No pre-written source article for this course. Researched on Microsoft Learn, the Azure SDK blog and the official MCP site on December 4, 2026; all twelve sources opened today.
- Videos: Fx-gtMVg6tE has no English summary and no German transcript in the repo, so only its theme (MCP as a common protocol) is used. sOxE3zGOtNw (English summary and German transcript read): problem statement, three primitives, Azure MCP Server, Entra ID and RBAC, Container App example. Flagged: any session or SSE wording predates protocol version 2026-07-28 [2]; the on-behalf-of claim from the video summary is not repeated because the Azure MCP Server overview [11] does not mention it.
- New spec facts used: stateless protocol, per-request `_meta`, `-32602` rejection, deprecated sampling, roots, logging and Dynamic Client Registration, MRTR pattern, `resultType` [2][3]; Inspector modern and legacy protocol eras [4].
- Our recommendations without a Microsoft or MCP source: the "Before you build" decision table wording, the nine-point design checklist (point 4 and 9 sourced), "five to ten tools", the test list, both worked examples (example 1 fictional; example 2 steps 5 and 6 partly our advice).
- Not verified: whether the .NET template left preview after March 2026 (page not updated since); whether the Functions MCP extension is GA (page does not say) [6].
- Overlap check: Copilot Studio MCP and A2A (unit 9), prompt injection (unit 18), guardrails (unit 11), Foundry Agent Service threads (unit 3) only referenced. The live article copilot-context-engineering-mcp is linked once for the maker view; no content repeated.
- Volatile, recheck monthly: spec version [1], Foundry MCP limits and auth types [8], APIM limits [10], Azure MCP Server version [12].
- Word count H1 to end of conclusion (`wc -w`): 4079.

### Round A: fact check 2026-12-04

- Re-opened [1][2][3][4][5][6][7][8][9][10][11][12] today and added [13]. Confirmed: 2026-07-28 is the latest spec; statelessness quotes, required `_meta` fields, `-32602`, `resultType`, MRTR, JSON Schema 2020-12 [2]; token passthrough, state handles, SSRF, scope rules [3]; Python SDK 2.0+, `MCPServer`, stdout rule, Inspector `--protocol-era` with legacy default [4]; .NET template still preview, .NET 10 SDK [5]; Functions endpoints, languages, `mcp_extension` key [6]; Foundry MCP limits, auth types, approval defaults [8]; Agent Framework MCP classes and `mcp>=2.2.0,<3` [9]; APIM tools only, not in workspaces [10]; Azure MCP Server 3.0 released October 12, 2026 [12].
- Fixed: deprecations now cited to the official deprecated-features registry [13] with earliest removal date; "Hosted servers must be stateless" was not a verbatim quote (page lists "Stateless only") [8]; softened "Microsoft recommends" to what [7] and [12] actually say.
- Open: Functions MCP extension and APIM MCP pages do not state GA or preview [6][10].

### Round B: critic/SEO/expert 2026-12-04

- Checked: short answer gives the build path before the first H2; meta title 54 and description 154 characters; keyword in H1 and intro; 8 FAQ items; course page 2x; prev (unit 7) and next (unit 9) links correct.
- Expert additions: tool annotations (`readOnlyHint`, `destructiveHint`) as hints only; worked example 1 now names on-behalf-of as the alternative to the server's own identity [3]; fixed the mislabeled "one client" common mistake (it is about protocol eras).
- Author box trimmed to the standard wording.
- Open: none beyond Round A (GA status of Functions MCP extension and APIM MCP).
