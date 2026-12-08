---
title: "Foundry Agent Service: What It Is, Agent Types and Costs"
summary: "Foundry Agent Service is Microsoft's managed platform for building, deploying and scaling AI agents: prompt, voice and hosted agents, tools, costs and limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [foundry-agent-service, microsoft-foundry, ai-agent, hosted-agent, foundry-toolbox]
video: lO3hHUfVdac
video_title: "Microsoft Foundry Agent Service: Build AI Agents Without Coding"
video_date: 2026-11-27
keypoints:
  - "Foundry Agent Service is a managed platform in Microsoft Foundry for building, deploying and scaling AI agents with models from the Foundry model catalog."
  - "It offers three agent types: prompt agents (instructions, model, tools, no code), voice-based prompt agents and hosted agents that run your own code."
  - "Built-in tools are web search, file search, code interpreter and memory. Custom tools connect through functions, OpenAPI specs or MCP servers."
  - "In the current API, threads became conversations and runs became responses. Agents (classic) are deprecated and retire on March 31, 2027."
  - "Prompt agents are billed for inference and tool usage. Hosted agents add container compute per session, and suspended sessions aren't billed."
  - "Each agent can have its own Microsoft Entra identity, and published agents can be shared through Microsoft Teams, Microsoft Copilot and the Entra Agent Registry."
faq:
  - q: "Do I need to write code to use Foundry Agent Service?"
    a: "No, not for a prompt agent. You define instructions, pick a model and switch on tools in the Foundry portal, and Foundry runs the agent. Code becomes necessary when you build a hosted agent with Agent Framework, LangGraph or your own framework, or when you call the agent from your own app."
  - q: "How many tools can one Foundry agent use?"
    a: "Microsoft Learn lists a maximum of 128 tools registered per agent and 120 connections per Foundry project. The tool limit is a fixed service limit and can't be increased. If several agents need the same tools, group them in a toolbox instead of registering them again on every agent."
  - q: "How long does Foundry keep conversation history?"
    a: "In the basic setup, conversations sit in a Microsoft-managed Cosmos DB and are deleted after 60 days. In the standard setup, they are stored in your own Cosmos DB with a default time-to-live of 60 days that you can change."
  - q: "Can I swap the model behind an agent later?"
    a: "Yes. Microsoft Learn says you can swap models without changing agent code. Check that the new model supports agents in your region first, because tool and model availability varies by region."
  - q: "What happens to agents I built with the older threads and runs API?"
    a: "Agents (classic) are deprecated and will be retired on March 31, 2027. Microsoft's migration guide maps threads to conversations and runs to responses. Plan the move now, because the SDK already removed the old create_agent() method in version 2.0.0."
---

Foundry Agent Service is Microsoft's managed platform for building, deploying and scaling AI agents in Microsoft Foundry. You pick a model, write instructions and switch on tools, and Foundry runs the agent for you. Prompt agents need no code. Hosted agents run your own code. You pay for model inference, tools and, for hosted agents, compute.

The decisions that matter come after the definition: which agent type you start with, what the tools can reach, what it costs and which limits you hit first. This article covers those, based on the current Microsoft Learn pages.

## What is Foundry Agent Service in Microsoft Foundry?

Foundry Agent Service is the part of [Microsoft Foundry](https://www.m365.fm/entity/microsoft-foundry/) that turns a model into a working agent. An agent is a model plus instructions plus tools: the model decides the next step, the instructions define the job, and the tools let it act.

"Managed" is the important word. Microsoft runs the servers, scaling and endpoints. Learn describes a lifecycle of Create, Test, Trace, Evaluate, Optimize, Publish and Monitor, with versions snapshotted automatically so you can roll back or compare them.

## Which agent type should you start with?

Start with a prompt agent unless you already have agent code. It is the fastest path and needs no infrastructure.

| Agent type | What you build | Code needed | Billed for |
|---|---|---|---|
| Prompt agent | Instructions, a model and tools, defined in the portal, SDK, REST API or `azd` | No | Inference and tool usage |
| Voice-based prompt agent | Real-time spoken agent over Voice Live, also by phone through Teams Phone or Twilio | Little | Voice Live, model usage and connected services |
| Hosted agent | Your own code (Agent Framework, LangGraph, OpenAI Agents SDK, Anthropic Agent SDK, custom) as a container image or .zip file | Yes | Inference, tools and container compute |

The voice experience is generally available, but some voice features, such as telephony campaigns and SIP bindings, are preview and have no SLA. The Microsoft Copilot harness for prompt agents is also preview.

My rule of thumb: if the agent only needs instructions, your documents and a few APIs, a prompt agent is enough. Move to a hosted agent when you need custom orchestration logic, a specific framework or code that must run between model calls. For the first build in the portal, see [build your first Foundry agent step by step](https://www.m365.fm/community/u/mirko-p/blog/microsoft-foundry-portal-first-agent-step-by-step/).

## What tools can a Foundry agent use?

A Foundry agent can use four built-in tools (web search, file search, code interpreter and memory) and custom tools connected through functions, OpenAPI specs or MCP servers. For hosted agents, Learn also names additional platform tools such as SharePoint, Work IQ and Fabric IQ.

Tool authentication supports keys, Microsoft Entra (agent or project managed identity), OAuth identity passthrough (On-Behalf-Of) or unauthenticated access where appropriate. A [toolbox](https://www.m365.fm/entity/foundry-toolbox/) groups tools into one reusable unit behind a single managed MCP-compatible endpoint, with central authentication, governance and versioning. You create a toolbox version, test it and promote it to default.

Tool availability varies by region. Learn notes, for example, that file search isn't available in Italy North or Brazil South. Check the region table before you choose where to create the project.

## How do conversations and responses work?

A conversation holds the history, and a response is what the agent produces from input items. These replace the older threads and runs.

Microsoft's migration guide maps it directly: threads became conversations, and runs became responses. The difference is more than a rename. A conversation stores items, including messages, tool calls and tool outputs, while a thread stored only messages. Tool call loops are managed explicitly in responses.

If you call the Responses API directly from code without a saved agent, Foundry creates an ephemeral agent whose definition lives in your app. Ephemeral agents don't support the Copilot harness or the prompt agent optimizer.

Agents (classic) are deprecated and will be retired on March 31, 2027. If you follow an older tutorial that uses threads and runs, you are learning the retiring API.

## How much does Foundry Agent Service cost?

Prompt agents are billed for model inference per call plus tool usage. Learn lists no separate charge for the agent itself. Hosted agents add container compute, billed on the CPU and memory allocated to each session's sandbox while it runs.

Hosted agent billing has three details that decide your bill:

1. **Per session, not per replica.** Every session gets its own VM-isolated sandbox, so cost grows with concurrent users.
2. **Idle timeout.** You can set it from 2 to 240 minutes; the default is 15. Idle time before suspension is billed, but suspended sessions aren't. State in `$HOME` and `/files` is restored on the next request.
3. **Cleanup.** Sessions are deleted after 30 days of inactivity.

My recommendation: set the idle timeout as short as your users tolerate, and estimate concurrent sessions before you pick CPU and memory per version. Microsoft Learn gives no prices on these pages, so take numbers from the Foundry pricing page.

## Which Foundry Agent Service limits matter in practice?

Learn describes the Agent Service limits as fixed service limits; the file, message and tool limits can't be increased. The ones you hit first:

| Limit | Value |
|---|---|
| Tools registered per agent | 128 |
| Versions per agent | 1,000 |
| Connections per Foundry project | 120 |
| Upload file size (prompt agents) | 512 MB |
| Voice session duration | 60 minutes |
| Conversation retention (basic setup) | 60 days |

Hosted agents also have concurrent session quotas per subscription and region, from 1,000 in most regions to 2,000 in several regions and 5,000 in East US 2. A 429 error with `session_quota_exceeded` means you hit that quota, not a model rate limit.

## How do you secure and publish a Foundry agent?

Each agent can have a dedicated Microsoft Entra identity, and Azure RBAC controls who can create, invoke and manage agents. Prompt agents support private networking. Hosted agents can run each session in a sandbox connected to your own virtual network.

Integrated content filters and guardrails reduce unsafe output and mitigate prompt injection, including cross-prompt injection. The setup is covered in [Foundry guardrails and Prompt Shields](https://www.m365.fm/community/u/mirko-p/blog/foundry-guardrails-prompt-shields-block-prompt-injection/). Tracing records every model call, tool invocation and decision, and evaluations catch regressions before users notice.

When an agent is ready, you publish it as a managed resource with a stable endpoint and distribute it through Microsoft Teams, Microsoft Copilot and the Entra Agent Registry.

## Foundry Agent Service vs. Copilot Studio: which one fits?

Foundry Agent Service is the developer platform: you choose any supported model from the Foundry model catalog, can run your own code as a hosted agent and evaluate agents before you publish them. Microsoft describes Copilot Studio as a graphical, low-code studio for building and managing agents and workflows. Choose Foundry Agent Service when you need model choice, your own code or evaluations. Choose Copilot Studio when makers prefer a low-code tool. The two aren't mutually exclusive. A side-by-side view is in [how to build AI agents in Microsoft 365: three ways compared](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-ai-agents-in-microsoft-365-three-ways-compared/).

Whichever you choose, start with one small, low-risk task, trace every run for a few weeks and only then widen what the agent may touch.

## Sources

- [Foundry Agent Service overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
- [Hosted agents (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents)
- [Quotas, limits and regional support (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/limits-quotas-regions)
- [Migrate to the new Foundry Agent Service (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate)
- [What is Copilot Studio? (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)
- [Connected agents, classic (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry-classic/agents/how-to/connected-agents)
