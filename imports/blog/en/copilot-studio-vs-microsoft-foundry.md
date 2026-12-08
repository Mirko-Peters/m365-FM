---
title: "Copilot Studio vs Foundry: RAG, Governance and Which to Pick"
summary: "Copilot Studio vs Foundry: Copilot Studio wins on low-code speed and Teams reach, Foundry on model choice, evaluations and governance. Many teams use both."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot-studio, microsoft-foundry, rag, foundry-iq, ai-governance, ai-agent]
video: EA5sfnHAF7E
video_title: "Copilot Studio vs Azure AI Foundry   RAG, Governance & How To Pick The Right Enterprise AI Platform"
video_date: 2026-10-29
keypoints:
  - "Copilot Studio is Microsoft's low-code studio for agents and workflows that publish to Teams, Microsoft Copilot, websites and other channels."
  - "Microsoft Foundry, formerly Azure AI Foundry, unifies agents, models and tools as one Azure resource with tracing, monitoring and evaluations."
  - "Both platforms do RAG. Copilot Studio uses knowledge sources such as SharePoint and Dataverse; Foundry uses Foundry IQ knowledge bases."
  - "With user authentication, Copilot Studio knowledge only surfaces content the asking user can access. Foundry IQ can run queries under the caller's Entra identity."
  - "Foundry has built-in evaluators for groundedness and relevance, scheduled red teaming and quality gates in CI/CD pipelines."
  - "You don't have to choose one: a Copilot Studio agent can call a Foundry agent (preview) as a connected external agent."
faq:
  - q: "Is Azure AI Foundry the same as Microsoft Foundry?"
    a: "Yes. Microsoft Learn lists Azure AI Studio and Azure AI Foundry as previous names of Microsoft Foundry. Azure AI Services are now called Foundry Tools, and Microsoft states that Azure AI Search is now Foundry IQ."
  - q: "Can Copilot Studio use Azure AI Search or Foundry IQ as a knowledge source?"
    a: "Yes. Azure AI Search is a featured knowledge source in Copilot Studio. It supports vectorized indexes built with integrated vectorization, and only one vector index can be added. Add it through a data connection; for re-adding a connection, Microsoft Learn advises Entra ID authentication instead of API keys."
  - q: "Can I change the model behind a Copilot Studio agent?"
    a: "Yes, you can pick the primary model on the agent's Overview page, for example GPT-5 Chat, GPT-5 Reasoning or Claude models, depending on region. Experimental and preview models are not intended for production use. Deploying models from a large catalog of providers is a Foundry job."
  - q: "Do Foundry agents work in Microsoft Teams?"
    a: "One documented route is to connect the Foundry agent to a Copilot Studio agent (preview) and publish that Copilot Studio agent to Teams. The Foundry agent needs the Activity protocol endpoint enabled, which currently works only through the REST API or the Python SDK."
---

Copilot Studio vs Microsoft Foundry comes down to who builds and how much control you need. Copilot Studio is a low-code studio that puts a grounded agent into Teams and Microsoft Copilot. Microsoft Foundry is a code-first Azure platform for model choice, evaluations, tracing and network-level governance. Short answer: pick Copilot Studio for fast agents in Microsoft 365, pick Foundry when you need model choice and measurable quality, or use both, with Copilot Studio as the front end and Foundry behind it.

The video behind this article frames the choice as a lifecycle: explore in Copilot Studio, scale and govern in Foundry. That holds up, but the details have moved. Azure AI Foundry is now called **Microsoft Foundry**, Azure AI Search is now **Foundry IQ**, and Copilot Studio can call Foundry agents directly (in preview). Here is the comparison, based on current Microsoft Learn documentation.

## What is the difference between Copilot Studio and Microsoft Foundry?

[Copilot Studio](https://www.m365.fm/entity/copilot-studio/) is "a graphical, low-code studio for building and managing AI-powered agents and workflows." [Microsoft Foundry](https://www.m365.fm/entity/microsoft-foundry/) "unifies agents, models, and tools under a single management grouping with built-in enterprise-readiness capabilities including tracing, monitoring, evaluations, and customizable enterprise setup configurations."

In practice, Copilot Studio is built for makers and IT pros who live in Power Platform and Microsoft 365. Foundry is built for developers who work with SDKs, Azure resources and pipelines.

| Criterion | Copilot Studio | Microsoft Foundry |
|---|---|---|
| Build style | Low-code, graphical | Portal plus SDK, code-first for hosted agents |
| Models | Pick a primary model (GPT, Claude, others by region) | Catalog of more than 10,000 models from Microsoft, OpenAI, Anthropic, Meta and others |
| RAG | Knowledge sources: SharePoint, Dataverse, websites, files, connectors, Azure AI Search | Foundry IQ knowledge bases with agentic retrieval |
| Quality control | Testing in the studio, analytics | Built-in evaluators, continuous and scheduled evaluation, red teaming |
| Governance | Power Platform data policies, environment routing, CMK, Purview audit logs | Entra ID, RBAC, content filters, network isolation, Azure Policy |
| Channels | Teams, Microsoft Copilot, websites, mobile apps | Your own app, or via Copilot Studio |
| Typical owner | Makers, Power Platform team | Developers, AI platform team |

## How does RAG work in Copilot Studio vs Microsoft Foundry?

Both platforms ground answers in your data with [retrieval-augmented generation](https://www.m365.fm/entity/rag/): search first, then let the model write from what was found. The difference is how much of the retrieval pipeline you control.

In Copilot Studio, you add knowledge sources. SharePoint uses Graph search, Dataverse uses a retrieval-augmented technique inside Dataverse, and connectors search data indexed by Microsoft Search. With generative orchestration, SharePoint and public websites are limited to 25 URLs each, and an internal model filters sources when you add more than 25. You can also add Azure AI Search with one vectorized index.

In Foundry, [Foundry IQ](https://www.m365.fm/entity/foundry-iq/) provides knowledge bases: knowledge sources plus parameters that control retrieval, shared by several agents. Sources include Azure Blob Storage, SharePoint, OneLake and public web data. Chunking, vector embeddings and indexer runs are automated, agentic retrieval plans queries and reranks results, and the knowledge base parameters let you tune retrieval behavior. The setup is in [connect Foundry agents to Azure AI Search with hybrid retrieval](https://www.m365.fm/community/u/mirko-p/blog/connect-foundry-agents-to-azure-ai-search-hybrid-retrieval/).

## Do both platforms respect user permissions?

Yes, if you configure them to. In Copilot Studio, agent user authentication means the agent "only surfaces content that the specific user can access." Microsoft lists agent user authentication with Microsoft Entra ID for SharePoint, Dataverse and enterprise data from connectors.

Foundry IQ can synchronize access control lists for supported sources, honor Microsoft Purview sensitivity labels and run queries under the caller's Microsoft Entra identity. Practical tip: if the agent answers from data that different departments may not share, test it with two real accounts from different groups before anyone else sees it.

## Which platform gives better governance and auditability?

Both are governable, at different layers. Copilot Studio governance runs through the Power Platform admin center: data policies control knowledge sources, actions, connectors, HTTP requests, channels and triggers. Admins can enable customer-managed keys, set environment routing, and see maker audit logs in Microsoft Purview.

Foundry governs at the Azure layer: Entra identity, role-based access control, content filters, network isolation and Azure Policy on one resource. Its observability goes deeper. Built-in evaluators cover groundedness, relevance, safety and tool call accuracy. Tracing is built on OpenTelemetry with Application Insights, and you can add automated quality gates to CI/CD pipelines.

If an auditor will ask "how do you know the answers are correct over time," you need evaluation data. Foundry produces that by design; in Copilot Studio you build it around the agent.

## When should you pick Copilot Studio, and when Foundry?

Pick Copilot Studio when the agent mainly answers from Microsoft 365 and Dataverse data, lives in Teams or Microsoft Copilot, and a Power Platform team owns it. HR and IT FAQs, onboarding helpers and internal request intake fit well.

Pick Microsoft Foundry when you need a specific model from the catalog, your own retrieval pipeline over a data lake, repeatable evaluations, private networking, or an agent embedded in your own application.

Signs that an agent has outgrown Copilot Studio and needs Foundry behind it:

1. The agent must reach systems where off-the-shelf connectors need heavy rework.
2. A wrong answer has compliance or financial consequences.
3. Someone asks for evaluation reports, release gates or record-level query logs.

For the wider view including Agent Builder and the Agents SDK, see [how to build AI agents in Microsoft 365: 3 ways compared](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-ai-agents-in-microsoft-365-three-ways-compared/).

## Can you combine Copilot Studio and Microsoft Foundry?

Yes. On the **Agents** page of a Copilot Studio agent, select **Add an agent**, then **Microsoft Foundry** under **Connect to an external agent**, and enter the Foundry project endpoint and agent ID. This feature is in preview. The Foundry agent must have the Activity protocol endpoint enabled, which currently works only through the REST API or the Python SDK, and it must be created in the new Foundry portal.

My recommendation for the combined setup: let Copilot Studio own the conversation and the channel, and let Foundry own the high-risk reasoning and retrieval. Because the connection is in preview, think twice before you route production traffic through it.

## Sources

- [What is Microsoft Foundry? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-foundry/what-is-azure-ai-foundry)
- [What is Copilot Studio? (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)
- [Knowledge sources in Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio)
- [Add Azure AI Search as a knowledge source (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-azure-ai-search)
- [Select a primary AI model in Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-select-agent-model)
- [Connect to a Microsoft Foundry agent (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-agent-foundry-agent)
- [Security and governance in Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-and-governance)
- [Observability in generative AI (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/observability)
- [What is Foundry IQ? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-foundry/agents/concepts/what-is-foundry-iq)
