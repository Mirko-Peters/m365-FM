---
title: "What Is Microsoft Foundry? Formerly Azure AI Foundry Explained"
summary: "Microsoft Foundry, formerly Azure AI Foundry, is Azure's platform for building agents and AI apps: one resource, projects, 10,000+ models, tools and governance."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [microsoft-foundry, foundry-project, foundry-model-catalog, foundry-agent-service, azure-ai-search, copilot-studio]
video: 0Dm9_uTVT7c
video_title: "What is Azure AI Foundry? (2026 Beginner's Guide)"
video_date: 2026-10-20
keypoints:
  - "Microsoft Foundry is the current name of the platform previously called Azure AI Studio and Azure AI Foundry."
  - "Azure AI Services are now called Foundry Tools, and Azure OpenAI resources can be upgraded to Foundry resources while keeping endpoint and API keys."
  - "A Foundry resource is the governance boundary for networking, security and model deployments; projects inside it are the development boundary for teams."
  - "The Foundry Models catalog gives access to more than 10,000 models from Microsoft, OpenAI, Anthropic, Meta and others."
  - "Hub-based projects only appear in the Foundry (classic) portal; new features such as hosted agents and Teams publishing land in Foundry projects."
  - "My rule of thumb: start new work in a Foundry project, never in a new hub, and keep one project per AI solution."
faq:
  - q: "Is Azure AI Foundry the same thing as Microsoft Foundry?"
    a: "Yes. Microsoft renamed Azure AI Foundry to Microsoft Foundry, and before that the platform was called Azure AI Studio. Older tutorials with the Azure AI Foundry name are often still accurate for the classic portal, but menus and features in the current portal can differ."
  - q: "Do I need to migrate my hub-based projects?"
    a: "Hub-based projects keep working in the Foundry (classic) portal, but they are not visible in the current portal. If you want agent features that are only available in the new portal, such as hosted agents or publishing to Microsoft 365 and Teams, Microsoft recommends migrating them to Foundry projects."
  - q: "Can I still use my existing Azure OpenAI resource?"
    a: "Yes. Microsoft documents an upgrade path from an Azure OpenAI resource to a Foundry resource that preserves the endpoint, API keys and existing state. Without the upgrade, the resource stays in the classic experience."
  - q: "Is Microsoft Foundry available in every Azure region?"
    a: "Not every feature is. Microsoft notes that the Responses API and Foundry Agent Service are not available in every region, and a Foundry resource in an unsupported region can't create or run agents in the current portal. Check the supported regions list before you create the resource."
  - q: "Where do agents store conversations and files?"
    a: "It depends on the setup. In the basic agent setup, threads, messages and files sit in Microsoft-managed multitenant storage. In the standard setup, all customer data is stored in your own Azure resources and isolated by project."
---

Microsoft Foundry is Azure's platform for building, testing and running AI agents and AI applications. It was previously called Azure AI Studio and then Azure AI Foundry. Foundry groups models, agents, tools, evaluation and security under one Azure resource, so developers no longer have to wire separate AI services together by hand.

If you know it as Azure AI Foundry: it is the same platform under a new name. This guide explains what Foundry is today, how its resources and projects fit together, and where beginners get stuck.

## Is Azure AI Foundry now Microsoft Foundry?

Yes. Microsoft renamed Azure AI Foundry to Microsoft Foundry. Azure AI Studio became Azure AI Foundry, which is now Microsoft Foundry. Azure AI Services are now called Foundry Tools.

| Older name | Current name |
|---|---|
| Azure AI Studio, then Azure AI Foundry | Microsoft Foundry |
| Azure AI Services | Foundry Tools |
| Hub-based project | Foundry project (hub-based projects remain available only in the Foundry (classic) portal) |

The second source of confusion is that two portals exist side by side at [ai.azure.com](https://ai.azure.com):

- **Foundry (current portal):** shows only Foundry projects and receives new investment.
- **Foundry (classic):** shows hub-based projects and other older resource types.

You switch between them with the **New Foundry** toggle in the top banner. The page reloads and keeps your context, such as the project you were working in.

My recommendation: if you are starting fresh, ignore hubs entirely. Old tutorials that build on a hub still work, but they lead you into the classic portal, where features such as hosted agents and agent publishing to Microsoft 365 and Teams are not available.

## What is Microsoft Foundry used for?

Microsoft Foundry is used to build custom AI solutions with code: chat applications, retrieval over company documents, and agents that call tools and take actions. Microsoft describes it as a platform that unifies agents, models and tools with tracing, monitoring, evaluations and enterprise configuration built in.

Foundry is a developer platform. Teams that write Python, C# or JavaScript and need control over models, hosting and code use Foundry. Makers who prefer a low-code designer for agents in Teams and Microsoft 365 Copilot are usually better served by [Copilot Studio](https://www.m365.fm/entity/copilot-studio/). For a side-by-side of the options, see [How to build AI agents in Microsoft 365: 3 ways compared](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-ai-agents-in-microsoft-365-three-ways-compared/).

| Question | Microsoft Foundry | Copilot Studio |
|---|---|---|
| Primary audience | Developers | Makers, including people without a deep technical background |
| Way of building | SDKs, APIs, portal playgrounds | Graphical, low-code designer |
| Model choice | 10,000+ models in the Foundry Models catalog | A curated list of OpenAI models plus selected external models (Anthropic, xAI, Mistral) |
| Hosting your own agent code | Yes, as hosted agents | No, agents are built in the designer |
| Runs as | An Azure resource in your subscription | A Microsoft-hosted web app (copilotstudio.microsoft.com) |

## How are Foundry resources and projects organized?

A Foundry resource is the top-level governance boundary, and projects inside it are where teams build. Technically, the resource is `Microsoft.CognitiveServices/accounts` with kind `AIServices`, and each [Foundry project](https://www.m365.fm/entity/foundry-project/) is a subresource of it.

The resource holds networking, security and model deployments. A project scopes its own files, agents, evaluations and metrics, and can reuse model deployments and connections from the resource without repeated IT setup. Role assignments can be scoped at the resource or at a single project. Microsoft suggests the **Foundry User** role for each developer as a starting assignment.

Example: a company builds a support agent, an HR assistant and a document processing app. It creates one Foundry resource with central networking and policies, then three projects, with project-scoped roles, so each team's files and agents stay in its own project.

Connected services stay independent Azure resources with their own governance. Connection secrets are stored by default in a Microsoft-managed Key Vault, or in your own Key Vault if you bring one. Knowledge retrieval through Foundry IQ runs on Azure AI Search, which uses its own resource provider.

My rule of thumb: one project per AI solution, one resource per governance boundary. Do not create a new resource for every experiment.

## What is in the Foundry model catalog?

The [Foundry Models catalog](https://www.m365.fm/entity/foundry-model-catalog/) gives access to more than 10,000 models from Microsoft, OpenAI, Anthropic, Meta and others. Microsoft splits them into models sold directly by Azure, with Microsoft support and SLAs, and models from partners and community, supported by their providers.

You can deploy models in three ways:

- **Serverless deployments** through a Microsoft-hosted API, as standard (pay per token) or provisioned (reserved capacity)
- **Managed compute** on dedicated Azure virtual machines, billed by VM core hours (requires a hub-based project in the Foundry (classic) portal)
- **Instant access (preview)** to call supported models by name without a deployment

The model leaderboards compare models on quality, safety, performance (latency and throughput) and cost. Use them before you settle on the largest model by default. A small model is often enough for classification or extraction. If you expect steady high volume, read [Foundry PTU vs pay-as-you-go](https://www.m365.fm/community/u/mirko-p/blog/foundry-ptu-vs-pay-as-you-go-choose-size-tune/).

## How do agents work in Microsoft Foundry?

[Foundry Agent Service](https://www.m365.fm/entity/foundry-agent-service/) is the managed runtime that hosts, scales and runs agents. It handles conversations, tool calls and the agent lifecycle, plus versioning, tracing, evaluation, content filters and network isolation.

Foundry supports three agent types:

1. **Prompt agents:** defined by configuration (model, instructions, tools), with no code or infrastructure to manage.
2. **Voice-based prompt agents:** real-time spoken agents connected through Voice Live.
3. **Hosted agents:** your own code, for example with Microsoft Agent Framework or LangGraph, shipped as a container image or source .zip and run with a managed endpoint and a dedicated Entra identity.

Built-in tools include web search, file search, code interpreter and memory. Agent memory is still in preview, so test it before you rely on it in production. Custom tools come in through functions, OpenAPI specs and MCP servers. You can share published agents through Microsoft Teams and Microsoft Copilot.

## How do you get started with Microsoft Foundry?

Open [ai.azure.com](https://ai.azure.com) with an Azure subscription, create a Foundry resource and a project, deploy one model and test it in the playground. Then build a prompt agent with clear instructions and one tool.

Before you start, check that your region supports Foundry Agent Service. Microsoft notes that a resource in an unsupported region can't create or run agents in the current portal. The full click path is in my [Microsoft Foundry portal tour: build your first agent](https://www.m365.fm/community/u/mirko-p/blog/microsoft-foundry-portal-first-agent-step-by-step/).

My recommendation: pick one narrow use case, such as questions over your employee handbook, get it working with file search, and look at the trace to see which tools the agent called. Add memory, more tools or more agents only after that first version works.

## Sources

- https://learn.microsoft.com/en-us/azure/ai-foundry/what-is-azure-ai-foundry
- https://learn.microsoft.com/en-us/azure/foundry/concepts/architecture
- https://learn.microsoft.com/en-us/azure/foundry/how-to/navigate-from-classic
- https://learn.microsoft.com/en-us/azure/foundry/concepts/foundry-models-overview
- https://learn.microsoft.com/en-us/azure/foundry/concepts/model-benchmarks
- https://learn.microsoft.com/en-us/azure/foundry/agents/overview
