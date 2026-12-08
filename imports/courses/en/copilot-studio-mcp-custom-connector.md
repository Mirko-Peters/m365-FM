# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Studio MCP Custom Connector: Developer Guide 2026 (57 characters) |
| Meta description | Connect any MCP server to Copilot Studio: Streamable HTTP, the x-ms-agentic-protocol schema, auth, testing with curl, DLP and known errors. Dec 2026. (149 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-mcp-custom-connector/` |
| Main keyword | Copilot Studio MCP custom connector |
| Search intent | How-to for developers: "I have (or will build) an MCP server. How do I connect it to a Copilot Studio agent through a custom connector, which schema and transport does it need, how do I test it, and why does it fail?" Audience: pro developers who write APIs and own the MCP server |
| Secondary keywords | Copilot Studio MCP server, x-ms-agentic-protocol mcp-streamable-1.0, MCP Streamable HTTP Copilot Studio, MCP onboarding wizard, Copilot Studio MCP SSE deprecated, MCP custom connector OAuth, MCP tools not showing Copilot Studio, pac connector create, MCP data policy |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4481 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Copilot Studio MCP custom connector". The first page is Microsoft Learn (connect to an existing MCP server, the MCP overview, the Microsoft MCP Server for Enterprise setup, the Azure MCP Server deployment guide), two Microsoft blog posts from 2025, a Tech Community post, a community "five minutes to your first MCP connector" post and Microsoft Q&A threads about failing SSE connectors.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn: connect to an existing MCP server | 1,200 | the wizard, auth types, the sample YAML | no test method, no ALM, no failure list |
| Learn: MCP overview and add components | 500 to 800 each | tools vs resources, Allow all toggle | concepts only |
| Learn: troubleshooting | 300 | five known schema issues | nothing on auth, headers or hosting |
| Microsoft blogs (2025) | 800 to 1,200 | GA news, SSE deprecation | dated, describe SSE as still in preview |
| Community posts and Q&A threads | 600 to 1,500 | quick start, real error messages | often still SSE-based, no governance |

**Gaps this article fills:** No single page takes a developer from the server endpoint to a governed, deployable connector. This article adds a wizard vs custom connector decision table, the Streamable HTTP rules the connector must respect, a curl test that proves the server works before Copilot Studio is involved, a troubleshooting table that joins Microsoft's known issues with field errors, ALM with `pac connector`, data policy behavior and a worked OAuth example. Environment strategy is unit 14 and licensing is unit 16; both are only linked.

---

# Copilot Studio MCP Custom Connector: Connect Any MCP Server Step by Step

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A Copilot Studio agent reaches an external Model Context Protocol (MCP) server through a Power Platform connector. You create it with the MCP onboarding wizard (recommended) or by importing a Swagger 2.0 file into a custom connector in Power Apps, with one `POST /mcp` operation marked `x-ms-agentic-protocol: mcp-streamable-1.0` [1]. The server must use the Streamable HTTP transport, because Copilot Studio no longer supports SSE for MCP after August 2025 [1]. Generative orchestration must be on, and only MCP tools and resources are supported [2].

> **Key takeaways**
> - Two paths, one result: the wizard and the custom connector both end in a Power Platform connector, so data policies apply to both [1][9].
> - The connector needs a correct `host`, `basePath` and one MCP path. The `x-ms-agentic-protocol` line is what turns a normal operation into an MCP endpoint [1].
> - Streamable HTTP means one endpoint for POST and GET, an `Accept` header with `application/json` and `text/event-stream`, and an optional `Mcp-Session-Id` [6].
> - Copilot Studio reads tool names, descriptions and input schemas from the server. Union types, reference types and integer `exclusiveMinimum` values break tools [4].
> - Auth options as of December 2026: none, API key (header or query), and OAuth 2.0 with dynamic discovery, dynamic or manual registration [1].
> - Each MCP tool call is an agent action. The billing table lists agent actions at 5 Copilot Credits, zero-rated for Microsoft 365 Copilot licensed users in employee-facing agents [13].

> **About this unit:** This is unit 17 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit explained [how agent flows are billed](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-agent-flow-licensing/). This unit connects your own MCP server to Copilot Studio. The next unit compares [the Microsoft 365 Agents Toolkit with Copilot Studio](https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-365-agents-toolkit/).

## Why MCP in Copilot Studio is not plug and play

The video for this unit opens with a frustration many developers share. You filter the tool list in Copilot Studio by "Model Context Protocol" and see only Microsoft's servers, such as Dataverse. Your own server is not there. The video then builds a custom connector in Power Apps from a streamable MCP template on GitHub, fixes the host and base URL, aligns the schema and tests the agent.

Two things have changed since the recording, so treat parts of it as history:

- **There is now an onboarding wizard.** In the agent, go to **Tools** > **Add a tool** > **New tool** > **Model Context Protocol** and enter a server name, description and URL. Microsoft calls this the recommended path [1]. You don't need the custom connector for a simple server any more.
- **The GitHub template moved.** The `microsoft/mcsmcp` repository that many tutorials point to now only says that the lab moved to a new location [14]. Use the sample YAML on the Learn page [1] instead of an old copy.

What has not changed is the core message of the video: MCP in Copilot Studio is not a magic socket. A [Model Context Protocol](https://www.m365.fm/entity/mcp/) server is a JSON-RPC service with strict transport rules. Copilot Studio talks to it through the [custom connector](https://www.m365.fm/entity/custom-connectors/) infrastructure of the Power Platform. If one of those layers is wrong, you get an empty tool list, a truncated answer or a generic error.

If you are still deciding whether you need MCP at all or a plain REST connector is enough, the blog post [MCP vs API: do enterprises really need MCP?](https://www.m365.fm/community/u/mirko-p/blog/mcp-vs-api-do-enterprises-really-need-mcp/) covers that question. This article assumes the decision is made.

## How the pieces fit together

Think of the integration as four layers. Each layer has its own failure modes.

| Layer | What it is | Who owns it | Typical failure |
|---|---|---|---|
| Agent | Copilot Studio agent with generative orchestration | Agent maker | Orchestration off, tool never chosen [2] |
| Connector | Power Platform custom connector with the MCP operation | Developer or maker | Wrong host, base path or auth [1] |
| Transport | [Streamable HTTP](https://www.m365.fm/entity/streamable-http/) to one MCP endpoint | Server developer | SSE-only server, wrong headers [1][6] |
| Server | Your MCP server exposing tools and resources | Server developer | Schemas Copilot Studio can't parse [4] |

### What Copilot Studio uses from MCP

An MCP server can offer three kinds of capabilities: resources (file-like data), tools (functions the model can call) and prompts (templates). Copilot Studio currently supports tools and resources only [2]. Prompts on your server are ignored.

Tools and resources show up automatically. The server supplies each name, description, input and output. When you change the server, the agent sees the change: new tools appear and removed ones disappear [2]. That is convenient, and it is also a governance issue, which we cover later.

For resources there is a catch for server developers. Each resource must be configured as an output of one of the server's tools; otherwise, the agent can't use it [3]. A resource that only appears in `resources/list` is not enough.

### The JSON-RPC conversation

Under the connector, the conversation follows the MCP lifecycle of revision 2025-06-18. The client sends `initialize` with the protocol version and capabilities, the server answers with its own capabilities, and the client sends `notifications/initialized` [7]. After that, the client asks `tools/list` and calls tools with `tools/call` [15]. Tool results come back as `content` items, optionally with `structuredContent`. A tool that fails in business logic returns `isError: true` instead of a JSON-RPC error [15].

This matters for debugging. When you can replay these three calls with curl, you know the server is fine and the problem is in the connector or the agent.

## Wizard or custom connector: which path to use

Both paths are documented on the same Learn page [1]. The wizard is faster. The custom connector gives you a file you can version and deploy.

| Question | MCP onboarding wizard | Custom connector (Swagger import) |
|---|---|---|
| Where you work | Copilot Studio, Tools page | Power Apps, Custom connectors [1] |
| Input | Name, description, URL, auth type | Swagger 2.0 YAML with the MCP operation [1] |
| Auth | None, API key, OAuth 2.0 (discovery, dynamic, manual) [1] | Whatever the connector security tab supports |
| Source control | Nothing to commit unless you download it later | Definition file lives in your repo |
| Later edits | In Power Apps or Power Automate, Custom connectors [1] | Same place, or `pac connector update` [11] |
| Best for | Prototypes, public servers with OAuth discovery | Production, ALM, several environments |

Note that the wizard also creates a connector behind the scenes. The Microsoft MCP Server for Enterprise guide shows it: after the wizard, you open the generated connector in Power Apps to finish the security settings [12]. So in practice you will meet the custom connector either way.

## Step by step: build the MCP custom connector

### Step 1: Make the server speak Streamable HTTP

Start with the server, not with Copilot Studio. The Learn page on creating a server says to use the official MCP SDKs and to choose an auth model: none, API key or OAuth 2.0 [5]. Where you host it is your choice. If your team already runs Azure Functions or containers, see [unit 10 on Azure Functions](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-functions-power-automate/) for the hosting trade-offs.

The transport rules from the MCP specification (version 2025-06-18) that matter most here [6]:

- The server provides **one endpoint path** that supports POST and GET, for example `https://mcp.contoso.com/mcp`.
- Every client message is a new **HTTP POST**. The client sends `Accept: application/json, text/event-stream`.
- For a request, the server answers either with `Content-Type: application/json` (one JSON object) or `text/event-stream` (an SSE stream inside Streamable HTTP).
- The server **may** return an `Mcp-Session-Id` header on the `initialize` response. If it does, the client must send it on every later request. A server that requires the session ID should answer requests without it with HTTP 400.
- The client sends an `MCP-Protocol-Version` header on later requests.
- The server **must** validate the `Origin` header and **should** require authentication.

Streamable HTTP replaced the old HTTP+SSE transport from protocol version 2024-11-05 [6]. Microsoft's GA post from May 2025 called SSE deprecated [8], and the current Learn page says Copilot Studio no longer supports SSE for MCP after August 2025 [1]. If your server only has `/sse` and `/messages` endpoints, upgrade it first.

**Spec version note (as of December 2026).** The latest MCP revision is 2026-07-28. It makes the protocol stateless: it removes the `initialize` handshake and the `Mcp-Session-Id` header, adds a `server/discover` method that servers must implement and requires `Mcp-Method` and `Mcp-Name` headers on Streamable HTTP POST requests [16]. The Learn page doesn't say which revision Copilot Studio negotiates [1]. The rules and curl tests in this article follow revision 2025-06-18. If your SDK targets the newer revision, check which protocol versions your server still accepts and test with the version Copilot Studio actually sends.

### Step 2: Write the Swagger definition

Microsoft's sample for the Streamable transport is short. Replace the fictional values with yours [1]:

```yaml
swagger: '2.0'
info:
  title: Contoso
  description: MCP Test Specification, YAML for streamable MCP support in Copilot Studio
  version: 1.0.0
host: contoso.com
basePath: /
schemes:
  - https
paths:
  /mcp:
    post:
      summary: Contoso Lead Management Server
      x-ms-agentic-protocol: mcp-streamable-1.0
      operationId: InvokeMCP
      responses:
        '200':
          description: Success
```

The line that matters is `x-ms-agentic-protocol: mcp-streamable-1.0`. It marks the operation as an MCP Streamable endpoint [1]. The rest is ordinary Swagger 2.0.

The video spends a whole chapter on "fixing host and base URL", and it is right to. The connector builds the final URL from `schemes`, `host`, `basePath` and the path. Three rules avoid most mistakes (our guidance, based on how Swagger 2.0 composes URLs):

| Field | Put here | Don't put here |
|---|---|---|
| `host` | Host name only, for example `mcp.contoso.com` | `https://`, a path or a trailing slash |
| `basePath` | `/` or a prefix such as `/api` | The MCP path itself |
| `paths` | The MCP path, for example `/mcp` | The full URL |

If your server lives at `https://contoso-fn.azurewebsites.net/api/mcp`, use `host: contoso-fn.azurewebsites.net`, `basePath: /api` and path `/mcp`.

If the server expects an API key, add a standard Swagger 2.0 security definition. This snippet is our example, not a Microsoft sample:

```yaml
securityDefinitions:
  api_key:
    type: apiKey
    in: header
    name: x-api-key
security:
  - api_key: []
```

### Step 3: Import the connector

In the agent, go to **Tools** > **Add a tool** > **New tool** > **Custom connector**. Copilot Studio opens Power Apps. There, select **New custom connector** > **Import OpenAPI file**, choose your YAML, select **Import** and then **Continue** to finish [1].

From the command line, the Power Platform CLI does the same and lets you add the connector to a solution in one call [11]:

```bash
pac auth create --environment https://contoso-dev.crm.dynamics.com
pac connector create \
  --api-definition-file ./connector/apiDefinition.swagger.json \
  --api-properties-file ./connector/apiProperties.json \
  --solution-unique-name ContosoAgentTools
```

`pac connector init --connection-template ApiKey` (or `OAuthAAD`, `OAuthGeneric`, `BasicAuth`, `NoAuth`) creates a starting API properties file [11]. If you keep the definition in YAML, convert it to JSON for the CLI or keep both in your repo.

### Step 4: Add the tool to the agent and choose tools

Back in Copilot Studio, add the connector as a tool, create a connection and select **Add to agent** [1]. Open the server's settings page. You see two sections: **Tools** (names and descriptions) and **Resources** (a sample of the server's resources) [3].

All tools are on by default because **Allow all** is on. For production, turn **Allow all** off and enable only the tools the agent needs, then **Save** and **Publish**. With **Allow all** off, tools that the server adds later stay off until you turn them on [3]. That one switch is your first defense against a server that grows new write tools overnight.

### Step 5: Write a description the orchestrator can use

The server description is not decoration. Microsoft says it helps the orchestrator decide when to call the server, so make it clear and specific [1]. The same applies to each tool description on the server side, because Copilot Studio uses what the server publishes [2]. Write "Searches open sales leads by company name or lead ID and returns owner, stage and value" instead of "Lead tool".

## Testing and verifying the integration

Test in two stages. First prove the server, then prove the agent.

### Stage 1: Prove the server with curl

Send the initialize request yourself. The body follows the lifecycle example in the specification [7]; the headers follow the transport rules [6]:

```bash
curl -i -X POST https://mcp.contoso.com/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "x-api-key: $MCP_KEY" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize",
       "params":{"protocolVersion":"2025-06-18","capabilities":{},
       "clientInfo":{"name":"curl-test","version":"1.0.0"}}}'
```

Check three things in the response: HTTP 200, a `result` with `capabilities.tools`, and whether there is an `Mcp-Session-Id` header. Then send `notifications/initialized` (expect HTTP 202 with no body [6]) and `tools/list` with the session ID and an `MCP-Protocol-Version: 2025-06-18` header:

```bash
curl -s -X POST https://mcp.contoso.com/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "Mcp-Session-Id: $SESSION" \
  -H "MCP-Protocol-Version: 2025-06-18" \
  -H "x-api-key: $MCP_KEY" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'
```

Read every `inputSchema` in the result. Look for `"type": ["string","null"]`, `$ref` and integer `exclusiveMinimum` values, because Copilot Studio has known problems with exactly those [4].

### Stage 2: Prove the agent

Open the test pane, ask a question that clearly needs one of your tools, and watch the activity map. Since GA, the activity map shows which MCP server and which tool ran [8]. If the tool never runs, the problem is the description or orchestration. If it runs and fails, the problem is the connector or the server.

Write down three or four test prompts per tool and keep them in the repo next to the connector. They become your regression test when the server changes.

## Troubleshooting typical errors

Microsoft documents five known issues [4]. The other rows come from field experience and from the video, and are marked as such.

| Symptom | Likely cause | Fix |
|---|---|---|
| Tool missing from the list | Tool has reference-type inputs or outputs [4] | Inline the schema, remove `$ref` |
| Input schema looks cut off | `type` is an array such as `["string","null"]` [4] | Use one type per field [4] |
| `System.FormatException` | `exclusiveMinimum` is an integer in the input schema [4] | Use a Boolean `exclusiveMinimum` (draft-04 style) as [4] expects, or drop it and validate on the server |
| Enum arrives as plain string | Known behavior [4] | Validate allowed values on the server |
| SSE endpoint rejected | SSE transport, or an endpoint that isn't a full URI [1][4] | Move to Streamable HTTP |
| Connection works, every call fails | Wrong `host` or `basePath`, so the call hits the wrong URL | Compare the composed URL with your curl test |
| Empty or truncated answers | Server streams events the client doesn't finish reading, or very long text results (field experience, video) | Return one JSON response for short calls, keep results compact, test with curl |
| TLS error on connect | Self-signed or incomplete certificate chain (field experience, video) | Use a publicly trusted certificate on the endpoint |
| Data policy error when publishing | The connector is blocked by a data policy [1][9] | Ask the admin to classify the connector, see governance below |
| Agent never calls the tool | Vague descriptions or generative orchestration off [1][2] | Improve descriptions, turn on generative orchestration |

The video mentions chunked transfer headers as a source of trouble. We could not find a Microsoft statement on this, so treat it as a hint to check with curl, not as a documented rule.

## Worked example: Microsoft MCP Server for Enterprise with OAuth

A good way to learn the OAuth path is a Microsoft-built server that is not in the built-in list. The Microsoft Graph team documents how to add the read-only Microsoft MCP Server for Enterprise to Copilot Studio [12]. The steps show every moving part of the connector security settings.

**Prerequisites** [12]: a tenant admin with the Cloud Application Administrator role, the server provisioned, a client app registration with `MCP.*` permissions and admin consent, and a developer or sandbox environment that data policies don't block. Microsoft explicitly says to avoid the default environment.

**Steps** [12]:

1. In the agent, go to **Tools** > **Add a tool** > **Model Context Protocol**. Enter a name, a description and the URL `https://mcp.svc.cloud.microsoft/enterprise`.
2. Choose **OAuth 2.0** > **Manual**. Enter the client ID of your app registration, the authorization URL `https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize` and the token and refresh URL `https://login.microsoftonline.com/organizations/oauth2/v2.0/token`. Select **Create**.
3. Copy the redirect URL and register it as a **Web** redirect on a confidential client. Leave the wizard open.
4. In Power Apps, edit the generated **MCP-Server-for-Enterprise** connector. Under **Security**, enable service principal support with managed identity, set the tenant ID and resource URL, enable on-behalf-of login and select **Update connector**.
5. Copy the issuer and subject values and create a federated credential on the app registration.
6. On the **Test** tab, create a connection and sign in.
7. Back in Copilot Studio, select **Next**, create the connection, select **Add and configure**, and test with "How many users are in my tenant?"

Three lessons carry over to your own servers. The wizard and the connector are the same object. Security settings that the wizard can't express are finished in Power Apps. And a federated credential avoids the client secret, which, as the guide notes, must be re-entered every time you edit the connector [12]. The blog post [Copilot Studio custom connector on-behalf-of authentication setup](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-custom-connector-on-behalf-of-authentication-setup/) goes deeper on the on-behalf-of flow.

## ALM: from dev to production

A connector created by clicking in one environment is a dead end for a developer team. Treat it like code.

1. **Keep the definition in the repo.** Store the Swagger file, the API properties file and the icon next to the server code. Use `pac connector download --connector-id <guid>` to pull a connector that someone created in the portal [11].
2. **Add it to a solution.** Use `--solution-unique-name` on `pac connector create` or `pac connector update` [11]. Ship the agent and the connector in the same solution so the tool reference resolves after import.
3. **Use one host per environment.** A dev, test and prod server should have different hosts. Change the `host` value as part of your build, and keep secrets out of the definition file.
4. **Deploy with pipelines.** [Unit 12 on Azure DevOps and Power Platform Build Tools](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/) shows how to export, check and import the solution.
5. **Plan the environments.** [Unit 14 on Copilot Studio environment strategy](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-environment-strategy/) covers where agent development should happen and which data policies apply there.

## Governance: data policies and trust

### Data policies apply to MCP

MCP access in Copilot Studio relies on Power Platform connectors. If a data policy restricts those connectors, it also restricts the MCP server and its tools [1][3]. The Copilot Studio admin guide says the same from the other side: blocking Power Platform connectors also blocks tools in connected MCP servers [9]. Data policy enforcement has applied to all tenants since early 2025, and the old exemption for agents no longer exists [9].

For custom connectors, admins have two levers [10]:

- **Environment-level policies:** classify an individual custom connector by name as **Business**, **Non-Business** or **Blocked**.
- **Tenant-level policies:** classify custom connectors by their **host URL** with an ordered list of allow and deny patterns. The `*` pattern is always last and is set to **Ignore** by default for new policies.

As a developer, this means your host name is part of your security contract. A pattern such as `https://mcp.contoso.com/*` classified as **Business** is easy for an admin to approve. A random tunnel host or a personal test domain will be blocked in a well-run tenant. Agree on the host names with the admin before you build.

The Copilot Studio admin page does not describe blocking individual MCP tools through data policies; it only covers blocking the connectors that MCP relies on [9]. Per-tool control is the **Allow all** switch in the agent [3].

### Trust the server, not the protocol

Microsoft's own wording is blunt. Your agent relies on the tool names, descriptions, inputs and outputs a server publishes, and these can influence its behavior. When you connect to an external server, you are responsible for what you access. Review what the server exposes, confirm who operates it, control changes and review connected servers regularly [2]. The MCP specification adds that clients should treat tool annotations from untrusted servers as untrusted and that servers must validate inputs and rate limit calls [15].

The video makes the same point in its governance chapter: a correct MCP setup is what makes the integration auditable. A connector in a solution, with a known host, a classified data policy and a fixed set of enabled tools, is something your security team can review.

## Common mistakes

- **Building on SSE.** Old tutorials use `/sse`. Copilot Studio no longer supports SSE for MCP after August 2025 [1].
- **Putting the full URL in `host`.** The connector then calls a URL that doesn't exist.
- **Skipping the curl test.** Without it, you can't tell a server bug from a connector bug.
- **Leaving Allow all on in production.** New tools on the server then reach the agent without review [3].
- **Relying on MCP prompts.** Copilot Studio supports tools and resources only [2].
- **Exposing resources that no tool returns.** The agent can't use them [3].
- **Nullable union types in schemas.** They truncate the input schema [4].
- **Testing in the default environment.** Microsoft advises against it for the enterprise server example [12]; the same logic applies to your own servers.
- **One-word descriptions.** The orchestrator picks tools by description [1][2].
- **Hard-coding secrets in the definition file.** Use the connector's security settings and keep secrets out of source control.

## Limits and licensing (as of December 2026)

| Topic | Status as of December 2026 |
|---|---|
| Transport | Streamable HTTP only; SSE not supported after August 2025 [1] |
| MCP capabilities | Tools and resources; prompts not supported [2] |
| Orchestration | Generative orchestration required [2] |
| Auth | None, API key, OAuth 2.0 (dynamic discovery, dynamic, manual) [1] |
| Scope | The Learn pages apply to agents and agent flows on the standard harness [1][2] |
| Data policies | Apply through the underlying connectors [1][9] |
| Billing | Agent action: 5 Copilot Credits; zero-rated for Microsoft 365 Copilot licensed users in employee-facing agents that use the user's identity, subject to fair use [13] |

The billing rule has conditions. Zero rating doesn't apply to agents on the Microsoft Copilot harness, and autonomous agent flow runs, for example ones started by an event trigger, are charged at the standard rate [13]. Credit pack prices, pay-as-you-go and how agent flows compare with Power Automate are covered in [unit 16 on agent flow licensing](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-agent-flow-licensing/). Your server's hosting costs come on top.

There is also a second route to register a server: Microsoft Agent 365 (preview) with its CLI, followed by admin approval in the Microsoft 365 admin center. Approved servers can take up to 30 minutes to appear [1]. It's preview, so the custom connector stays the safer default for production as of December 2026.

## FAQ

### How do I add a custom MCP server to Copilot Studio?

Use the MCP onboarding wizard under **Tools** > **Add a tool** > **New tool** > **Model Context Protocol**, or import a Swagger 2.0 file with an `x-ms-agentic-protocol: mcp-streamable-1.0` operation as a custom connector in Power Apps [1]. The server must use Streamable HTTP.

### Why does Copilot Studio only show Microsoft MCP servers?

In the video, the MCP filter lists only Microsoft's own servers. Your server needs its own connection, which the onboarding wizard or a custom connector import creates [1]. After you add it, it appears on the agent's **Tools** tab [3].

### Does Copilot Studio support SSE for MCP?

No. Microsoft says Copilot Studio no longer supports SSE for MCP after August 2025 [1]. SSE as a transport was replaced by Streamable HTTP in the MCP specification [6].

### What does x-ms-agentic-protocol mean?

It's a connector extension on the operation. The value `mcp-streamable-1.0` tells Power Platform that the operation is an MCP Streamable endpoint rather than a normal REST call [1].

### Why are my MCP tools not showing in Copilot Studio?

Check the schema first. Tools with reference-type inputs or outputs are filtered out, and union types truncate the input schema [4]. Then check that **Allow all** or the tool's toggle is on and that you published the agent [3].

### Can I use MCP prompts and resources in Copilot Studio?

Resources yes, prompts no [2]. Each resource must be returned as an output of one of the server's tools, or the agent can't use it [3].

### Do data policies (DLP) apply to MCP servers?

Yes. MCP relies on Power Platform connectors, so a data policy that blocks the connector blocks the server and its tools [1][9]. Tenant admins can classify custom connectors by host URL pattern [10].

### How much does an MCP tool call cost in Copilot Studio?

Copilot Studio bills an agent action at 5 Copilot Credits, with no charge for Microsoft 365 Copilot licensed users in employee-facing agents under the stated conditions, as of December 2026 [13].

## Conclusion and next steps

Connecting an MCP server to Copilot Studio is a connector job with a protocol inside. Get the server right first: Streamable HTTP, one endpoint, clean schemas without union or reference types. Prove it with curl. Then create the connector with the wizard or a Swagger file, add it to a solution and switch off **Allow all**. Agree on the host name with your admin, so the data policy classifies it as business data.

Next steps:

1. Run the two curl calls from this article against your server and fix any schema issues before you touch Copilot Studio.
2. Put the connector definition into a solution with `pac connector create` and deploy it with your pipeline.
3. Continue with [unit 18 on the Microsoft 365 Agents Toolkit and Copilot extensibility](https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-365-agents-toolkit/), which shows when the same server is better used from a pro-code agent, and later with [unit 19 on declarative agents and API plugins](https://www.m365.fm/learn/course/power-platform-developer-advanced/declarative-agents-api-plugins/).

All units are on the [Power Platform Developer Advanced course page](https://www.m365.fm/learn/course/power-platform-developer-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked by this author today. (S, GitHub) = opened today as the raw file on raw.githubusercontent.com, because WebFetch has an hourly limit; the date is the page's `ms.date` where it has one.

1. Connect your agent to an existing Model Context Protocol (MCP) server (ms.date November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent (S)
2. Extend your agent with Model Context Protocol (ms.date November 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-extend-action-mcp (S)
3. Add tools and resources from a Model Context Protocol (MCP) server to your agent (ms.date October 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-components-to-agent (S)
4. Troubleshooting Model Context Protocol (MCP) integration (ms.date October 20, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-troubleshooting (S)
5. Create a new Model Context Protocol (MCP) server (ms.date August 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-create-new-server (S)
6. Model Context Protocol specification 2025-06-18: Transports. modelcontextprotocol.io. https://modelcontextprotocol.io/specification/2025-06-18/basic/transports (S)
7. Model Context Protocol specification 2025-06-18: Lifecycle. modelcontextprotocol.io. https://modelcontextprotocol.io/specification/2025-06-18/basic/lifecycle (S)
8. Model Context Protocol (MCP) is now generally available in Microsoft Copilot Studio (May 29, 2025). Microsoft Copilot Blog. https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/model-context-protocol-mcp-is-now-generally-available-in-microsoft-copilot-studio (S)
9. Configure data policies for agents (ms.date October 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention (S)
10. Data policies for custom connectors (ms.date November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/dlp-custom-connector-parity (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/admin/dlp-custom-connector-parity.md)
11. Microsoft Power Platform CLI connector command group (generated reference, current version). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/connector (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/developer/cli/reference/connector.md)
12. Use the Microsoft MCP Server for Enterprise in Copilot Studio (ms.date March 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/graph/mcp-server/use-enterprise-mcp-server-copilot-studio (S)
13. Billing rates and management (ms.date November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
14. microsoft/mcsmcp repository README ("This lab has been moved"). GitHub. https://github.com/microsoft/mcsmcp (S, GitHub: microsoft/mcsmcp/main/README.md)
15. Model Context Protocol specification 2025-06-18: Tools. modelcontextprotocol.io. https://modelcontextprotocol.io/specification/2025-06-18/server/tools (S)
16. Model Context Protocol specification 2026-07-28 (latest): Key changes. modelcontextprotocol.io. https://modelcontextprotocol.io/specification/2026-07-28/changelog (S, GitHub: modelcontextprotocol/modelcontextprotocol/main/docs/specification/2026-07-28/changelog.mdx; "latest" label checked in docs/docs.json)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`), unit 17 "MCP and custom connectors". Video: ZEJKL9Xjx9Y "Copilot Studio MCP Custom Connector: Setup Guide" (English summary and chapters reviewed).
- Video flags: "the MCP filter only shows built-in servers, so you need a custom connector" is outdated; the onboarding wizard now lets makers enter their own server URL (the Learn page sets no URL restriction and only advises connecting to trusted servers) [1], and the text says so. The GitHub template repo the video imports from now redirects to a lab [14]. "Chunked headers" and certificate problems are not documented by Microsoft; they are kept as field hints and labeled. "Streaming support" is explained through the spec's Streamable HTTP rules [6].
- Not from a source: the four-layer table, the host/basePath rules table (derived from Swagger 2.0 URL composition), the API key security snippet, the curl test sequence (built from [6][7][15]), the field-experience rows in the troubleshooting table, the ALM steps beyond the pac commands, and the common mistakes list.
- Not used: Copilot Studio credit pack prices and pay-as-you-go rate (no primary source opened for this unit); linked to unit 16 instead.
- Boundaries: environment strategy (unit 14), agent flow licensing (unit 16), Agents Toolkit (unit 18), declarative agents and API plugins (unit 19) only linked.
- Volatile: SSE status, auth options, Agent 365 registration (preview), billing rates, MCP spec version (article follows 2025-06-18; latest is 2026-07-28 [16]; Copilot Studio's negotiated revision is not documented). Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from sources [1] to [15], all opened today ([10], [11], [14] via raw.githubusercontent.com, the rest via WebFetch).
- Internal links checked: course page (About box, conclusion), units 10, 12, 14, 16, 18, 19 (slug list). Entities mcp, streamable-http, custom-connectors, mirko-peters (data/entities.json). Blog posts mcp-vs-api-do-enterprises-really-need-mcp and copilot-studio-custom-connector-on-behalf-of-authentication-setup (data/sidebar_related.json, blog:mirko-p/...).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4374.

### Round A: fact check 2026-12-04

- Re-checked [1] (ms.date 2026-11-18): wizard path, "recommended", SSE end after August 2025, auth options, Agent 365 (preview, up to 30 minutes), sample YAML. Confirmed. The page sets no URL restriction; editorial note reworded.
- MCP spec: 2026-07-28 is now the latest revision and removes the initialize handshake and `Mcp-Session-Id`. Added a version note in Step 1 with new source [16]; lifecycle text labeled as revision 2025-06-18.
- [13] re-checked (2026-11-24): agent action 5 credits, zero-rating conditions confirmed. "Autonomous runs" narrowed to autonomous agent flow runs, as the page states.
- [14] re-checked: README still says the lab moved (aka.ms link). Confirmed.
- Open: which MCP revision Copilot Studio negotiates is not documented.

- Word count (`wc -w`, H1 to end of conclusion): 4480.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer before the first H2; meta title 57 and description 149 characters confirmed; FAQ 8 real-search questions; course page linked twice; prev (unit 16) and next (unit 18) links correct.
- SEO: main keyword added to the step-by-step H2 ("build the MCP custom connector").
- Expert pass: transport rules, Swagger host/basePath guidance, curl sequence, schema pitfalls, DLP by host URL and ALM with `pac connector` hold up. No content corrections needed.
- Open: which MCP revision Copilot Studio negotiates (carried over from Round A).
- Word count (`wc -w`, H1 to end of conclusion): 4481.
