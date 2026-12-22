---
title: "Connect an A2A Agent to Copilot Studio: Setup, Auth and Testing"
summary: "Connect an A2A agent to Copilot Studio via Agents > Add agent > A2A agent: endpoint URL, Agent Card check, authentication, connection and a test."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [copilot-studio, a2a-protocol, connected-agents, agent-card, generative-orchestration]
video: egOhvLtgBCo
video_title: "A2A Protocol: How AI Agents Talk to Each Other"
video_date: 2026-12-07
keypoints:
  - "In Copilot Studio you connect an A2A agent on the main agent's Agents page with Add agent, then A2A agent."
  - "The URL you enter is the A2A communication endpoint, not the Agent Card URL."
  - "If a valid Agent Card is available at the standard .well-known URL, Copilot Studio fills in the agent's name and description automatically."
  - "Copilot Studio offers three authentication options for A2A agents: None, API key and OAuth 2.0."
  - "Copilot Studio sends the full chat history, locale and timestamps to the A2A agent, not only the latest user message."
  - "A2A connections use custom connector infrastructure, so they can also reach agents on-premises or in a virtual network."
faq:
  - q: "Do I need a specific Copilot Studio harness for A2A agents?"
    a: "The Microsoft Learn article on A2A agents describes features of agents and agent flows powered by the standard harness. If you build on a different harness, check its documentation before you plan an A2A integration."
  - q: "Can I use a dev tunnel URL in production?"
    a: "No. Microsoft recommends Dev Tunnels only for local development and demos. For production, deploy the A2A agent as a secured web app or container with proper authentication, and update the Copilot Studio connection to match."
  - q: "Can a Copilot Studio main agent with A2A agents also be connected to another main agent?"
    a: "No. An agent that acts as a main agent with one or more connected agents can't also be a connected agent for a second main agent. Agents without connected agents can be reused across several main agents."
  - q: "How do I temporarily stop Copilot Studio from calling an A2A agent?"
    a: "On the main agent's Agents page, switch the Enabled toggle off. The agent becomes inactive and doesn't respond to users or triggers. To remove it completely, use the three dots menu and select Disconnect agent."
  - q: "Will citations from the A2A agent show up in my Copilot Studio answer?"
    a: "Not reliably. Microsoft lists as a known limitation that citations might not always be kept when outputs pass back from an agent to the calling agent. If citations matter, test this explicitly before you go live."
---

To connect an A2A agent to Copilot Studio, open your main agent's **Agents** page, select **Add agent** > **A2A agent**, enter the agent's A2A endpoint URL, choose an authentication option, save, and pick or create a connection. Copilot Studio reads the Agent Card for the name and description, and the orchestrator can then delegate tasks to the external agent.

An A2A agent in Copilot Studio is a connected agent that runs outside Copilot Studio and talks to your main agent over the open Agent2Agent (A2A) protocol.

## What do you need before you connect an A2A agent to Copilot Studio?

New to the protocol? Read [What Is the A2A Protocol? Agent2Agent Explained](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-a2a-protocol-agent2agent-explained/) first.

Microsoft's sample walkthrough lists these prerequisites:

- An A2A agent. For the sample, that means an Azure OpenAI resource (endpoint, deployment name, API key) and the .NET 10 SDK or higher.
- A Copilot Studio environment with permission to edit agents and configure connections.
- A way to expose the agent: Dev Tunnels for development, or a hosted environment such as Azure App Service or a container.

## When should you use A2A instead of an HTTP connector or MCP?

Use A2A when the other side is an agent with its own reasoning, not a function. Microsoft recommends A2A for agents that already implement the protocol, especially agents built on external frameworks, hosted outside Copilot Studio, or with their own domain logic.

| Integration need | Recommended approach in Copilot Studio |
|---|---|
| Agent that already implements A2A (external framework, hosted outside Copilot Studio) | A2A agent (connected agent) |
| Plain APIs or basic HTTP services | Custom connectors or HTTP tools |
| MCP tools or resources | MCP server |
| Agent built with the Microsoft 365 Agents SDK | Activity Protocol (connection is in preview) |

According to Microsoft's comparison, A2A is designed for agent workflows and supports multiturn interactions. An HTTP connector supports neither and offers only limited contextual metadata. You can mix these models in one agent.

## How do you connect an A2A agent to Copilot Studio step by step?

The setup takes seven steps on the main agent's **Agents** page.

1. Open the main agent, go to **Agents** and select **Add agent**.
2. Select **A2A agent**.
3. Enter the **endpoint URL**. This must be the communication endpoint, not the Agent Card URL.
4. Choose an **Authentication** option and fill in its fields.
5. Select **Save**.
6. Select an existing connection or create a new one between the A2A agent and the Copilot Studio agent.
7. Select **Add and configure**.

In Microsoft's sample, the endpoint is the public tunnel URL plus the A2A path, for example `https://xyz123-5073.dev.tunnels.ms/a2a/botanical`. A common mistake is pasting only the tunnel's base URL.

### Why are name and description empty after you enter the URL?

Copilot Studio couldn't read a valid Agent Card. The card is missing, at a different URL, or unreachable.

First check the endpoint. Copilot Studio looks for the card at the standard `.well-known` URL. Microsoft's tip: browse to your endpoint plus `/.well-known/agent.json`. The current A2A specification names the path `/.well-known/agent-card.json`, so check that path too if your SDK follows the current spec. If the endpoint is right but the card still doesn't load, enter the name and description yourself.

The main agent's [generative orchestration](https://www.m365.fm/entity/generative-orchestration/) uses it to decide when to call the A2A agent. Write it as a scope statement ("Answers questions about plant care and light requirements. Doesn't handle orders.") so it doesn't overlap with other agents.

## Which authentication options does Copilot Studio support for A2A agents?

Copilot Studio supports three options for A2A agents: None, API key and OAuth 2.0.

| Option | What you enter | When to use it |
|---|---|---|
| None | Nothing | The agent needs no authentication, or you use Microsoft's sample agent |
| API key | Name of the header or query parameter for the key | Simple service-to-service calls |
| OAuth 2.0 | Client ID, client secret, authorization URL, token URL, refresh URL | Production agents behind an identity provider |

Use None only with the sample and dev tunnels. Any agent that sees business data should sit behind OAuth 2.0 or at least an API key.

## What data does Copilot Studio send to an A2A agent?

According to Microsoft, a typical A2A message contains:

- A unique `contextId`
- Message IDs
- Locale information
- The full chat history, with timestamps
- Message content parts such as text or tool calls

The chat history travels in the metadata key `copilotstudio.microsoft.com/a2a/chathistory`. That helps continuity, because the remote agent sees earlier turns. It is also a data-protection decision: everything the user typed in the conversation reaches the external agent.

Microsoft states that you are responsible for agents you connect outside Copilot Studio: appropriate data flows, quality and security, permissions and approvals, and observability with human oversight. Treat each A2A agent like a third-party app with an owner and a review date.

## How do you test an A2A agent connection in Copilot Studio?

Open the main agent's **Test** canvas and enter a prompt that clearly belongs to the A2A agent's scope. The orchestrator should delegate the request, and the external agent's answer should appear in the test chat.

Then check the external agent's logs. You should see the received A2A task, the natural-language prompt and the response returned to Copilot Studio.

Common failures and fixes:

| Symptom | Likely cause | Fix |
|---|---|---|
| Name and description stay empty | No valid Agent Card at the expected `.well-known` URL, or the card is unreachable | Check the endpoint and `/.well-known/agent.json`, or enter both fields manually |
| Calls don't reach the agent | Base tunnel URL or the Agent Card URL entered instead of the A2A endpoint | Enter the tunnel URL plus the agent's A2A endpoint, for example `.../a2a/botanical` |
| Agent isn't reachable over a dev tunnel | The dev tunnel port isn't public | In Visual Studio Code, make the A2A port public |
| The main agent doesn't hand off to the A2A agent as expected | The description doesn't make the agent's purpose clear | Rewrite the description so the main agent can tell when this agent should be used |

Our guide [Copilot Studio Multi-Agent Not Working? Causes and Fixes](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-multi-agent-not-working-fixes/) covers routing problems in more depth.

## What are the limits of connected agents in Copilot Studio?

A2A agents are [connected agents](https://www.m365.fm/entity/connected-agents/), so the general limits apply:

- A main agent with connected agents can't also be a connected agent for another main agent.
- Citations might not always survive the trip back to the calling agent.
- Connected agents respect the main agent's **Use general knowledge** setting.
- Performance can degrade when a main agent has more than 30 to 40 choices of action (tools, topics and other agents), or fewer with similar descriptions.

Whether you need a connected agent at all is covered in [Copilot Studio Single vs Multi-Agent](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-single-vs-multi-agent/).

## Sources

- [Connect an agent available over the Agent2Agent (A2A) protocol (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-agent-agent-to-agent)
- [Add other agents: child agents and connected agents (Microsoft Learn)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-add-other-agents)
- [A2A Protocol (a2a-protocol.org)](https://a2a-protocol.org/latest/)
- [Agent discovery: Agent Card well-known URI (a2a-protocol.org)](https://a2a-protocol.org/latest/topics/agent-discovery/)
