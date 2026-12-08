# SEO metadata

| Field | Value |
|---|---|
| Meta title | A2A Protocol in Copilot Studio: Connect Agents and MCP (54 characters) |
| Meta description | Connect Copilot Studio to A2A agents and MCP servers: endpoints, agent cards, auth, Foundry A2A, limits and the security checks as of December 2026. (148 characters) |
| Slug | https://www.m365.fm/learn/course/ai-agent-engineering-professional/a2a-protocol-copilot-studio/ |
| Main keyword | A2A protocol Copilot Studio |
| Search intent | Practical and informational: developers and architects want to connect a Copilot Studio agent to an agent running elsewhere (A2A) and to an external MCP server, and need to know which protocol fits, how to configure it, how to authenticate it and what breaks |
| Secondary keywords | Agent2Agent protocol, Copilot Studio A2A agent, agent card, A2A vs MCP, Copilot Studio MCP server, MCP onboarding wizard, x-ms-agentic-protocol, Foundry A2A endpoint, A2A version 1.0, connected agents Copilot Studio |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,397 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Copilot Studio connect agent A2A protocol" and "Copilot Studio MCP connect existing server". The pages below were opened and read.

| Page | What it covers | Gaps |
|---|---|---|
| learn.microsoft.com "Connect to an agent over the Agent2Agent (A2A) protocol" (last updated August 26, 2026) | A2A vs HTTP connector table, UI steps, authentication options, .NET sample with Dev Tunnels, payload with chat history | No protocol version, no GA or preview label, no governance procedure, no Foundry side, agent card path differs from A2A 1.0 |
| microsoft.github.io/mcscatblog "Quickstart: Connect an A2A Agent to Copilot Studio" (December 2025, updated August 2026, about 1,600 words) | Hands-on round trip with an Agent Framework sample and authentication set to none | No production authentication, no governance, no MCP comparison, Foundry only in passing |
| learn.microsoft.com "Connect your agent to an existing MCP server" (November 18, 2026) | MCP onboarding wizard, authentication options, custom connector with `x-ms-agentic-protocol` | Reference only; no decision help between MCP, A2A and connected agents |
| Linux Foundation press release on A2A (April 9, 2026) | Adoption, v1.0, signed agent cards | No how-to |

**Gaps this article fills:** one place that explains when to use A2A, MCP, a connected Copilot Studio agent or a plain connector; the A2A objects a developer actually handles (agent card, task, message, artifact); step-by-step setup in Copilot Studio for both protocols with real menu paths; the Foundry side of A2A (incoming endpoint and A2A tool, versions 1.0 and 0.3); the agent card path mismatch to watch for; a security and review checklist; two worked examples; and the statements in the unit videos that are outdated in December 2026.

---

# A2A Protocol in Copilot Studio: Connect Agents and MCP Servers

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Copilot Studio can delegate work to an agent that runs outside it over the Agent2Agent (A2A) protocol. On the main agent's **Agents** page you select **Add agent**, then **A2A agent**, enter the agent's communication endpoint, pick an authentication type and save [1]. Use A2A when the other side is an agent with its own reasoning, and MCP when it is a set of tools or resources; Copilot Studio connects MCP servers through an onboarding wizard on the **Tools** page and supports the Streamable transport only [4][5].

> **Key takeaways**
> - MCP connects an agent to tools and resources. A2A connects an agent to another agent that plans and reasons on its own [1][11].
> - In Copilot Studio you enter the A2A communication endpoint, not the agent card URL. A valid card fills the name and description for you [1].
> - Copilot Studio sends the full chat history in the A2A message metadata. Check what that means for data sharing before you connect a third party [1].
> - A2A 1.0 is the first stable version of the protocol. Microsoft Foundry supports 1.0 as generally available and 0.3 as preview [8][10].
> - Microsoft Foundry agents that use the responses protocol can be exposed as A2A endpoints, with Microsoft Entra ID authentication only and text-only, non-streaming responses as of December 2026 [8].
> - MCP in Copilot Studio needs generative orchestration, supports tools and resources, and reflects server changes automatically. That last point is why you review servers regularly [4].
> - Microsoft says it is your responsibility to review data flows, permissions and oversight for every connected agent and server [1][4].

> **About this unit:** This is unit 9 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit connects Copilot Studio to the outside world: agents over A2A and tool servers over MCP. The previous unit covers [building an MCP server](https://www.m365.fm/learn/course/ai-agent-engineering-professional/mcp-server-development/). The next unit covers [multi-agent orchestration](https://www.m365.fm/learn/course/ai-agent-engineering-professional/multi-agent-orchestration/).

## Why agents need a protocol between them

Most organizations do not build one agent. They build several, on different platforms. HR has a Copilot Studio agent. The data team has a Foundry agent. A vendor ships an agent with its product. Each one is useful alone. The trouble starts when a user asks a question that crosses two of them.

The first video of this unit describes the old answer: custom integrations. One team writes an HTTP endpoint, another team writes a wrapper, and every new pair of agents needs another wrapper. That works for two agents. It does not work for ten.

A2A replaces those wrappers with one contract. Google published the protocol in April 2025 and donated it to the Linux Foundation that June [11]. In its one-year announcement, the Linux Foundation reported more than 150 supporting organizations, including Microsoft, and the release of version 1.0 as the first stable specification [10]. According to the A2A builder's guide on the Agentic AI Foundation site, the project moved into that foundation on August 17, 2026, alongside MCP [11].

Microsoft describes the difference to a plain HTTP call in one table. A2A is designed for agent workflows, supports multiturn interactions, carries rich contextual metadata and works across frameworks. An HTTP connector does none of that by design [1]. Or, in Microsoft's words: "By using A2A, Copilot Studio can delegate tasks to another agent, not just call APIs" [1].

## A2A vs MCP: which protocol for which job

The two protocols are often mentioned together, and both appear in Copilot Studio. They solve different problems. The A2A builder's guide puts it in one sentence: "MCP standardizes how an agent uses a tool or resource; A2A standardizes how one agent delegates work to another" [11].

| Question | MCP | A2A |
|---|---|---|
| What sits on the other side? | A server that exposes tools, resources and prompts | A complete agent with its own model, instructions and tools |
| Who decides how the work is done? | Your agent picks the tool and fills the inputs | The remote agent plans the work itself |
| Typical unit of work | One tool call with typed inputs and outputs | A task that can take several turns and produce artifacts |
| Where you add it in Copilot Studio | **Tools** page | **Agents** page |
| What Copilot Studio supports | Tools and resources, Streamable transport [4][5] | Endpoint plus None, API key or OAuth 2.0 authentication [1] |

Microsoft's own guidance gives the alternatives in one list [1]:

- Connect to APIs or basic HTTP services: custom connectors or HTTP tools.
- Use MCP tools or resources: MCP servers.
- Integrate agents built with the Microsoft 365 Agents SDK: the Activity Protocol.
- Connect to agents on external frameworks, hosted outside Copilot Studio, with their own reasoning: A2A.

There is a fifth option that many teams forget. If the other agent is a Copilot Studio agent in the same environment, you do not need A2A at all. You add it as a connected Copilot Studio agent [6]. A2A earns its place when the other agent lives somewhere else.

You can combine models. "You can combine multiple integration models within the same Copilot Studio agent" [1]. A procurement agent can call an MCP server for supplier data and delegate contract review to an A2A agent in the same turn.

## The A2A building blocks a developer handles

You do not need to read the whole specification to connect two agents. You do need to know four objects, because they show up in logs and error messages. The builder's guide lists them as Agent Card, Task, Message and Artifact [11].

### Agent card

The agent card is a JSON document that describes the agent: its identity, capabilities, endpoint locations and authentication requirements [11]. Think of it as the agent's public profile. Clients fetch it before they send work.

In A2A 1.0 the card lives at `/.well-known/agent-card.json`. Version 0.3 used `agent.json`, and version 1.0 replaced the single `url` field with an ordered list called `supportedInterfaces`, where each entry names a protocol binding, a URL and a protocol version [11].

This matters in practice. The Copilot Studio troubleshooting note still tells you to check `/.well-known/agent.json` next to your endpoint [1]. If Copilot Studio does not fill in the name and description, check both paths before you assume the agent is down. If the name stays empty, Copilot Studio still works; you type the name and description by hand [1].

### Task, message and artifact

A task is the unit of work. It has an ID, a context ID, a state, a history and artifacts [11]. The 1.0 guide lists nine states, among them `submitted`, `working`, `input-required`, `auth-required`, `completed`, `failed`, `canceled` and `rejected` [11]. Messages are built from parts: text, bytes, a URL or structured data. Artifacts are what a finished task produces [11].

Two details catch people out:

- By default, sending a message blocks until the task reaches a terminal or interrupted state. Streaming is only available when the agent card says `capabilities.streaming` is on [11].
- Sending a message to a finished task returns an error. It is not silently ignored [11].

### Transports

A2A 1.0 defines three bindings: JSON-RPC, gRPC and HTTP+JSON, and the specification requires them to be functionally equivalent [11]. Not every product supports all three. Foundry, for example, supports only JSON-RPC for version 1.0 [8]. Agent Framework can host an agent over HTTP+JSON in .NET and over JSON-RPC in Python [9]. Check the binding before you blame the network.

## Connect an A2A agent to Copilot Studio: step by step

The steps below follow Microsoft Learn as of December 2026 [1]. The page applies to agents on the standard harness and does not state whether A2A connections are in preview or generally available. The "Add other agents" overview lists A2A agents without a preview label, while it marks Foundry, Fabric and Agents SDK connections as public preview [2].

1. Open your main agent in Copilot Studio and go to the **Agents** page.
2. Select **Add agent**, then **A2A agent**.
3. Enter the **endpoint URL**. "The endpoint URL should be the endpoint for communication with the agent and not the URL for the agent card" [1].
4. If the agent publishes a valid card at the standard location, Copilot Studio fills in **name** and **description**. Otherwise type them yourself.
5. Rewrite the description for routing. The main agent reads it to decide when to delegate, so state what the agent does and what it does not do [1][3].
6. Choose **Authentication**: **None**, **API key** (header or query parameter name) or **OAuth 2.0** (client ID, client secret, authorization URL, token URL, refresh URL) [1].
7. Select **Save**, then pick or create the connection, then **Add and configure** [1].
8. Test in the **Test** pane and check the external agent's logs for the received task [1].

### What Copilot Studio actually sends

Look at one real payload before you go further. Microsoft's sample shows a `message/send` call with a `contextId` and a metadata key `copilotstudio.microsoft.com/a2a/chathistory` that holds the conversation so far, user turns and agent turns, with locale and timestamps [1]. The page states it plainly: A2A messages include "Full chat history, not just the latest user utterance" [1].

That is helpful for the remote agent. It is also a data flow you must approve. If a user pasted a customer's address three turns ago, the remote agent receives it. Make that part of your review, not a surprise in an audit.

### Hosting and network

Microsoft's sample runs an Agent Framework agent locally and exposes it with Dev Tunnels. The page warns: "Use Dev Tunnels only for local development and demonstration purposes" [1]. For production you host the agent on a secure web app or container with proper authentication.

One useful tip from the same page: because A2A connections use the custom connector infrastructure, you can reach A2A agents running on-premises or inside a virtual network [1]. That keeps a line-of-business agent off the public internet.

## The Foundry side: expose and call A2A agents

Many Copilot Studio teams pair with a developer team in Microsoft Foundry (formerly Azure AI Foundry). Foundry speaks A2A in both directions.

### Expose a Foundry agent over A2A

You can enable incoming A2A on a Foundry prompt agent. Foundry then publishes an agent card and accepts A2A requests [8]. As of December 2026:

- Version 1.0 is generally available; version 0.3 is preview. If a request does not name a version, Foundry serves 0.3 by default, so select 1.0 explicitly in production [8].
- "All A2A URLs require Microsoft Entra ID authentication. Anonymous access to the agent card isn't supported" [8].
- The caller needs the **Foundry Agent Consumer** role, scoped to the project or to one agent. Assign it to the object (principal) ID of the calling identity [8].
- The card does not sit at `.well-known`. It sits under the agent endpoint, ending in `/protocols/a2a/agentCard/v1.0` [8].
- Limits: the agent must use the responses protocol; JSON-RPC only for 1.0, text only, no streaming, and tasks and contexts are kept for 60 days from the last write [8].
- The portal cannot switch this on yet. You use a single PATCH call through the REST API or an SDK [8].

The Entra-only rule has a consequence for Copilot Studio. Its A2A dialog offers None, API key and OAuth 2.0 [1]. A Foundry endpoint accepts neither anonymous calls nor keys [8]. So you need an OAuth 2.0 setup with an Entra app registration whose tokens carry the `https://ai.azure.com/.default` scope, or you use the separate Foundry agent connection in Copilot Studio, which is still public preview [2][8]. Microsoft Learn does not show a tested end-to-end recipe for Copilot Studio to Foundry over A2A as of December 2026, so plan a proof of concept.

### Call a remote A2A agent from Foundry

Foundry agents can also call out. The `a2a` tool type uses protocol 1.0 and is generally available; the older `a2a_preview` type uses 0.3 [7]. It supports several authentication types, among them custom keys, OAuth 2.0, project managed identity and agentic identity [7]. The classic connected agents tool is not available in the new Foundry Agent Service; Microsoft names the A2A tool or workflows as replacements [7]. Unit 10 covers what that means for orchestration.

Microsoft adds a warning that applies everywhere: "Microsoft didn't test or verify these A2A agent endpoints." And: "Treat provider-supplied descriptions as untrusted input" [7]. An agent card is text that ends up in your model's context. Treat it like any other input from outside.

### Host your own A2A agent in code

If your agent is code, Microsoft Agent Framework can host it as an A2A server. .NET uses `Microsoft.Agents.AI.Hosting.A2A.AspNetCore` with `MapA2AHttpJson` and `MapWellKnownAgentCard`; Python uses `agent-framework-a2a` with the A2A SDK; Go has a provider package too [9]. The packages install with pre-release flags as of December 2026 [9]. Two lines from that page belong in every design review: "Forwarded metadata isn't an authentication boundary," and use a specific credential such as a managed identity in production instead of `DefaultAzureCredential` [9]. Unit 7 covers [Agent Framework and Semantic Kernel](https://www.m365.fm/learn/course/ai-agent-engineering-professional/microsoft-agent-framework-semantic-kernel/) in depth.

## MCP in Copilot Studio: connect an existing server

Unit 8 showed how to build an MCP server. This section is about plugging one into Copilot Studio. As of December 2026, Copilot Studio supports MCP tools and resources, not prompts, and requires generative orchestration [4].

### Option 1: the MCP onboarding wizard (recommended)

Microsoft recommends the wizard [5]:

1. In your agent, open **Tools**, select **Add a tool**, then **New tool**, then **Model Context Protocol**.
2. Enter **Server name**, **Server description** and **Server URL**. The description matters: "The agent orchestrator uses this information to identify whether to call your server at runtime" [5].
3. Choose authentication: **None**, **API key** (header or query) or **OAuth 2.0** [5].
4. For OAuth 2.0, pick **Dynamic discovery** if the server supports dynamic client registration with a discovery endpoint (the simplest method), **Dynamic** without discovery, or **Manual** with client ID, secret, URLs and scopes. For Manual, copy the callback URL into your identity provider's app registration [5].
5. Select **Create**, choose or create a connection, then **Add to agent** [5].

"Copilot Studio supports the Streamable transport type." SSE is no longer supported after August 2025 [5]. If your server only speaks SSE, upgrade it first.

### Option 2: a custom connector

You can still build a custom connector in Power Apps from an OpenAPI (Swagger 2.0) file. The marker that tells Copilot Studio this is an MCP endpoint is the operation extension `x-ms-agentic-protocol: mcp-streamable-1.0` on the `POST` path, for example `/mcp` [5]. Use this route when you want the connector managed like other custom connectors, shared across environments or certified for other tenants [4][5].

### What changes after you connect

Each tool and resource the server publishes becomes available to the agent with the name, description, inputs and outputs the server provides. When the server adds, changes or removes tools, "Copilot Studio dynamically reflects these changes" [4]. That is convenient. It also means a server operator can change what your agent can do without a new publish on your side. Microsoft therefore says: "Review your connected servers regularly" [4].

Data policies apply too. "If a data policy regulates Power Platform connectors, it also regulates access to the MCP server and its tools for your agent" [5]. Admins can block a server through the same data policy tooling they already use.

### What the second video gets wrong today

The second video of this unit says the MCP filter in Copilot Studio only lists Microsoft's built-in servers, such as Dataverse, and that an external server always needs a custom connector built from a GitHub template. That was true for early builds. As of December 2026 the onboarding wizard connects any Streamable MCP server directly, with OAuth 2.0 dynamic discovery [5]. The video's troubleshooting points still help: wrong host or base URL, schema mismatches and broken streaming are the usual reasons a connector shows up but returns nothing. Microsoft also keeps a dedicated troubleshooting page for MCP integration [4].

## A2A and MCP security checklist for Copilot Studio

Microsoft puts the responsibility on you, for A2A and MCP alike. For A2A, you must check that data flows are appropriate and lawful, that agents meet quality and security standards, that permissions, boundaries and approvals are in place, and that "Proper observability, identity and traceability, and human oversight functions are in place" [1]. For MCP: "you're responsible for the tools and resources you access from within Copilot Studio" [4].

Use this checklist before any external agent or server goes live:

| Check | A2A agent | MCP server |
|---|---|---|
| Operator known and contracted | Who runs the endpoint? | Who runs the server? [4] |
| Authentication | OAuth 2.0 or API key, never None outside a demo [1] | OAuth 2.0 preferred; API key only for internal servers [5] |
| Data sent out | Full chat history goes along; is that acceptable? [1] | Which inputs does each tool receive? |
| Description reviewed | Card text is untrusted input [7] | Tool names and descriptions shape behavior [4] |
| Change control | Version pinned (1.0), card changes reviewed [8][11] | Server changes appear automatically; schedule reviews [4] |
| Policy | Connector data policy applies through custom connector infrastructure [1] | Data policy applies [5] |
| Identity | Agent identity for service calls [12] | Same |
| Logging | Correlate parent and remote sessions [3] | Log tool calls |

Identity deserves a separate note. Microsoft Entra Agent ID gives agents their own identities and blueprints and supports OAuth 2.0, MCP and A2A [12]. Agent ID itself "is available for all Microsoft Entra customers," but extending Entra security features such as Conditional Access to agents requires Microsoft Agent 365, which is included in Microsoft 365 E7 or sold as an add-on to E5, A5 and Business Premium, as of December 2026 [12]. Unit 11 goes deeper on [guardrails for autonomous agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-agent-guardrails/), and unit 18 covers [prompt injection defense](https://www.m365.fm/learn/course/ai-agent-engineering-professional/prompt-injection-defense/), which is the main attack path through agent cards and tool descriptions.

## Worked example 1: HR agent delegates to a payroll agent

A fictional manufacturer runs an HR agent in Copilot Studio. Payroll runs a separate agent built with Agent Framework, hosted in Azure App Service, because it uses a payroll engine on a private network.

**Design.** Payroll exposes its agent over A2A with an agent card that names two skills: "explain a payslip line" and "estimate net pay after a change in hours". The HR agent stays the only agent that talks to employees.

**Setup.**

1. Payroll hosts the agent with `MapA2AHttpJson` and publishes the card with `MapWellKnownAgentCard` [9].
2. The endpoint sits behind the company's network; Copilot Studio reaches it through the custom connector infrastructure [1].
3. In Copilot Studio, the HR maker adds an **A2A agent**, enters the communication endpoint and chooses **OAuth 2.0** against an Entra app registration [1].
4. The maker rewrites the description: "Explains payslip lines and estimates net pay. Does not change payroll data. Does not answer leave or benefits questions."
5. The parent instructions say the HR agent is the only one that replies to the user and combines the payroll answer into one response, following Microsoft's multi-agent guidance [3].

**Review.** The privacy officer reads one payload and notes that the full chat history goes to payroll [1]. The team adds a line to the HR agent instructions to never ask for bank details, and payroll logs only task IDs, not message bodies.

**Result.** Employees get one answer in one place. Payroll keeps its engine, its network and its release cycle.

## Worked example 2: a vendor MCP server for contract data

A legal team wants its Copilot Studio agent to look up contract metadata from a vendor's contract system, which now ships an MCP server.

1. The maker checks the transport. The server supports Streamable HTTP, so the wizard works [5].
2. **Tools > Add a tool > New tool > Model Context Protocol**: name, a precise description ("Looks up contract metadata by contract number or counterparty. Read-only."), server URL [5].
3. Authentication: **OAuth 2.0, Dynamic discovery**, because the vendor supports dynamic client registration [5].
4. Before publishing, the maker lists every tool the server exposes. One tool, `delete_draft`, is not needed. The maker asks the vendor for a read-only server profile instead of hoping the agent never calls it [4].
5. The admin confirms the tenant's data policy classifies the connector as business data and blocks it from non-business connectors [5].
6. The team puts a quarterly review in the calendar, because server changes reach the agent automatically [4].

The point of the example: the wizard takes two minutes. The review takes a day. Both belong in the plan.

## Common mistakes

- **Entering the agent card URL as the endpoint.** Copilot Studio wants the communication endpoint [1].
- **Leaving authentication on None after the demo.** Microsoft's sample uses None only because it has no authentication enabled [1].
- **Assuming a missing name means a broken agent.** It can be a card at a different path, for example `agent-card.json` in A2A 1.0 versus `agent.json` in older guidance [1][11].
- **Using A2A between two Copilot Studio agents in the same environment.** A connected agent is simpler and keeps governance in one place [6].
- **Calling a Foundry agent without the right role or token scope.** Foundry needs Entra ID tokens and the Foundry Agent Consumer role [8].
- **Relying on Foundry's default version.** Without a version, Foundry serves 0.3 preview [8].
- **Connecting an SSE-only MCP server.** Copilot Studio supports Streamable only [5].
- **Approving an MCP server once and never again.** Tools can change without your publish [4].
- **Vague descriptions.** The orchestrator routes on descriptions for both agents and servers [3][5].

## Limits and licensing as of December 2026

| Item | Status as of December 2026 |
|---|---|
| A2A agents in Copilot Studio | Documented for the standard harness; no preview or GA label on the page; no protocol version stated [1][2] |
| Foundry, Fabric and Agents SDK agents in Copilot Studio | Public preview [2] |
| Copilot Studio agent reuse | An agent with connected agents cannot itself be a connected agent of another main agent [2] |
| Fabric data agents | Do not work when the main agent is deployed to Microsoft Copilot (Microsoft's wording) [2] |
| Citations | Might not always be kept when outputs pass back from an agent [2] |
| Foundry incoming A2A | 1.0 GA, 0.3 preview; Entra ID only; JSON-RPC; text only; no streaming; 60-day task retention [8] |
| Foundry A2A tool | `a2a` (1.0) GA, `a2a_preview` (0.3) preview [7] |
| MCP in Copilot Studio | Tools and resources; Streamable transport; generative orchestration required [4][5] |
| Agent Framework A2A hosting | Pre-release packages for .NET and Python [9] |
| Entra Agent ID | Available to all Entra customers; Entra security features for agents need Agent 365 (included in E7 or an add-on) [12] |

Licensing for Copilot Studio usage itself is not covered here. Each delegated call adds orchestration and model work on both sides, so measure consumption in a test environment before you scale.

## FAQ

### What is the A2A protocol in Copilot Studio?

It is the option to add an external agent on the **Agents** page of a Copilot Studio agent. Copilot Studio then uses the open Agent2Agent protocol to delegate tasks to that agent when a user request or a trigger needs it [1].

### What is the difference between A2A and MCP?

MCP connects an agent to tools and resources. A2A connects an agent to another agent that reasons on its own [11]. In Copilot Studio, MCP servers live on the **Tools** page and A2A agents on the **Agents** page [1][5].

### Where is the agent card stored?

In A2A 1.0, at `/.well-known/agent-card.json`; older versions used `agent.json` [11]. Foundry publishes its card under the agent endpoint instead, at a path ending in `agentCard/v1.0` [8].

### Can Copilot Studio call a Microsoft Foundry agent?

Yes, in two ways: the dedicated Foundry agent connection, which is public preview, or A2A against a Foundry agent with incoming A2A enabled, which requires Entra ID authentication [2][8].

### Does Copilot Studio support MCP servers that use SSE?

No. Copilot Studio supports the Streamable transport, and SSE support ended after August 2025 [5].

### Is A2A secure?

The protocol supports authenticated endpoints and, in version 1.0, signed agent cards [10]. Security still depends on your setup: authentication, the data you send, and how you review descriptions. Microsoft treats remote descriptions as untrusted input [7].

### Do I need A2A between two Copilot Studio agents?

Usually not. If both agents are in the same environment, add the other agent as a connected Copilot Studio agent. It must be published and allow connections from other agents [6].

## Conclusion and next steps

A2A and MCP are two plugs on the same agent. MCP brings tools in. A2A hands work out. Copilot Studio supports both with a few clicks, and that is exactly why the clicks are the smallest part of the job. The real work is choosing the right plug, authenticating it properly, knowing that the full chat history travels with an A2A call, and reviewing servers and agents that can change after you connect.

Your next steps:

1. List the systems your agent needs. Mark each one as API, tool server or agent.
2. For each agent, decide between connected Copilot Studio agent and A2A [1][6].
3. Run Microsoft's A2A sample end to end once, and read one payload [1].
4. Replace None with OAuth 2.0 before anything leaves your test environment.
5. Connect one MCP server through the wizard and schedule its first review [4][5].

Continue with unit 10, [multi-agent orchestration](https://www.m365.fm/learn/course/ai-agent-engineering-professional/multi-agent-orchestration/), where the question changes from "how do agents connect" to "how do several agents work together without breaking production". The full course is at **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

1. Connect to an agent over the Agent2Agent (A2A) protocol (last updated August 26, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-agent-agent-to-agent (S)
2. Add other agents overview (last updated November 18, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/microsoft-copilot-studio/authoring-add-other-agents (S)
3. Multi-agent orchestration patterns and best practices (last updated November 4, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/multi-agent-patterns (S)
4. Extend your agent with Model Context Protocol (last updated November 20, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-extend-action-mcp (S)
5. Connect your agent to an existing Model Context Protocol (MCP) server (last updated November 18, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/microsoft-copilot-studio/mcp-add-existing-server-to-agent (S)
6. Connect to an existing Copilot Studio agent (last updated October 30, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-agent-copilot-studio-agent (S)
7. Connect to an A2A agent endpoint from Foundry Agent Service (last updated October 28, 2026). Microsoft Learn (Microsoft Foundry). https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/agent-to-agent (S)
8. Enable incoming A2A on a Foundry agent (last updated September 14, 2026). Microsoft Learn (Microsoft Foundry). https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/enable-agent-to-agent-endpoint (S)
9. Host Agent Framework agents with A2A (last updated October 26, 2026). Microsoft Learn (Agent Framework). https://learn.microsoft.com/en-us/agent-framework/integrations/a2a (S)
10. A2A protocol surpasses 150 organizations, lands in major cloud platforms and sees enterprise production use in first year (April 9, 2026). Linux Foundation. https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year (S)
11. A2A v1.0: a builder's guide, part 1: discovery, tasks and clients (August 27, 2026). Agentic AI Foundation. https://aaif.io/blog/a2a-v1-0-a-builder-s-guide-part-1-discovery-tasks-and-clients (S)
12. What is Microsoft Entra Agent ID? (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id (S)
13. Quickstart: Connect an A2A agent to Copilot Studio (December 2, 2025, updated August 2, 2026). Microsoft Copilot Studio CAT team blog. https://microsoft.github.io/mcscatblog/posts/copilot-studio-a2a-multi-agents (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- No pre-written source article for this course. Written from Microsoft Learn research on December 4, 2026, the English video summaries of KY17X9rTBvw and ZEJKL9Xjx9Y and their German transcripts.
- Scope split: unit 8 builds MCP servers, so this article only covers connecting an existing server to Copilot Studio. Orchestration patterns are left to unit 10; this article only quotes the single-response rule for worked example 1.
- Videos: KY17X9rTBvw says "Azure AI Foundry" (now Microsoft Foundry) and suggests "paste the URL and start delegating", which skips authentication and data review; its Fabric data agent limit is still correct [2]. ZEJKL9Xjx9Y says the MCP filter shows only built-in servers and an external server needs a custom connector from a GitHub template; outdated since the onboarding wizard [5]. Both corrected in the text.
- Inconsistency found: Copilot Studio troubleshooting points to `/.well-known/agent.json` [1], while A2A 1.0 uses `/.well-known/agent-card.json` [11]. Article tells readers to check both.
- Open: the Copilot Studio A2A page states no GA or preview status and no supported A2A version. No Microsoft recipe for Copilot Studio OAuth 2.0 against a Foundry A2A endpoint; flagged as proof of concept. The AAIF guide carries no visible publication date. Copilot Studio billing for delegated calls not sourced (web search budget used up); article avoids prices.
- Our own content without a Microsoft source: comparison table structure, checklist, both worked examples (fictional organizations).
- Volatile, recheck monthly: [1], [2], [5], [7], [8], [9], [12].
- Word count H1 to end of conclusion (`wc -w`): 4361.

### Round A: fact check 2026-12-04

- Re-opened [1], [2], [4], [5], [7], [8], [9], [11], [12]. Confirmed: A2A UI steps, auth options, chat history key, `agent.json` path in Copilot Studio troubleshooting, no GA/preview label or protocol version on [1]; A2A agents unlabeled while Foundry, Fabric and SDK connections are preview [2]; Foundry incoming A2A facts [8]; `a2a` GA / `a2a_preview` preview [7].
- Fixed: Agent Framework .NET package is `Microsoft.Agents.AI.Hosting.A2A.AspNetCore` [9]; Foundry incoming A2A requires the responses protocol [8]; Agent 365 licensing now as stated in [12] (E7 or add-on); Fabric limit uses Microsoft's wording "Microsoft Copilot" [2]; [5] date is November 18, 2026; AAIF guide dated August 27, 2026, AAIF move August 17, 2026 [11].
- Not re-opened (fetch budget): [3], [6], [10], [13]. Copilot Studio billing for A2A calls still unsourced; article keeps avoiding prices.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer tightened to four sentences; it answers "how do I connect an A2A agent in Copilot Studio" with the menu path before the first H2.
- SEO: meta title 54 and description 148 characters confirmed; keyword added to the checklist H2 ("A2A and MCP security checklist for Copilot Studio"); course page linked twice; prev (unit 8) and next (unit 10) links correct; FAQ has 7 questions.
- Expert: no wrong statements found; scope split with unit 8 (build MCP) and unit 10 (orchestration) is clean.
- Open: Copilot Studio billing for delegated A2A calls still unsourced; no Microsoft recipe for Copilot Studio OAuth 2.0 to a Foundry A2A endpoint.
- Word count H1 to end of conclusion (`wc -w`): 4397.
