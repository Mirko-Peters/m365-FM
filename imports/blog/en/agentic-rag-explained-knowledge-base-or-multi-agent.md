---
title: "Agentic RAG Explained: Knowledge Base or Multiple Agents?"
summary: "Agentic RAG plans several searches, checks the results and retries when evidence is thin. How it works in Foundry IQ and when you need multiple agents."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [agentic-rag, rag, foundry-iq, fabric-data-agents, multi-agent-system, on-behalf-of-flow]
video: NaEg8Z5dWBM
video_title: "Agentic RAG: Build Smarter AI with Multi-Agent Systems"
video_date: 2026-10-23
keypoints:
  - "Agentic RAG lets a model plan the retrieval: it splits a complex question into subqueries, picks sources, runs them in parallel and merges ranked results."
  - "In Foundry IQ, formerly Azure AI Search, a knowledge base orchestrates agentic retrieval across one or more indexed or remote knowledge sources."
  - "Reasoning effort minimal skips model planning, low plans once, and medium can run one extra retrieval pass when the first results aren't relevant enough."
  - "Model-backed query planning and answer synthesis are generally available in Search REST API 2026-10-01. Remote SharePoint and Fabric data agent sources are in preview."
  - "Agentic retrieval adds latency and bills retrieval tokens plus Azure OpenAI tokens for planning and synthesis, so it should be reserved for multi-part questions."
  - "Without a per-user token, permission-enabled knowledge sources return results unfiltered. Per-user authorization is the setting that decides who sees what."
faq:
  - q: "Is agentic RAG the same as a multi-agent system?"
    a: "No. Agentic RAG describes retrieval that a model plans and evaluates. That can happen inside one knowledge base call in Foundry IQ. A multi-agent system adds separate agents with their own instructions and tools, coordinated by an orchestration pattern. You can use agentic retrieval without building several agents."
  - q: "Can agentic RAG query Fabric data and SharePoint in one request?"
    a: "Yes, in Foundry IQ a knowledge base can combine sources such as remote SharePoint and a Fabric data agent. Both source types are in preview, and a knowledge base that mixes source kinds must use an API version that supports all of them. Microsoft warns not to assume the stable October API supports remote SharePoint."
  - q: "Does agentic retrieval respect SharePoint permissions?"
    a: "Remote SharePoint retrieval uses the Copilot Retrieval API and the user's SharePoint permissions. For that to work through an agent, the request must carry the user's identity in the x-ms-query-source-authorization header. Agent Service sets it from the user context when a user calls the agent."
  - q: "Which reasoning effort should I start with?"
    a: "My recommendation: start with low. It adds model-based planning and source selection in a single pass, which covers most multi-part questions. Move to medium only when tests show the first pass regularly misses evidence, because each extra iteration adds latency and cost."
  - q: "How do I see what the agentic retrieval pipeline actually searched?"
    a: "Request the optional activity log and source references alongside the merged content. The activity log records the retrieval steps, and source references support citations. For the whole agent run, Foundry Agent Service offers tracing of model calls and tool invocations."
---

Agentic RAG is retrieval-augmented generation where a language model plans the retrieval instead of running one fixed search. It breaks a complex question into subqueries, chooses the right sources, runs the searches in parallel, reranks the results and can try again when the evidence is weak. In Microsoft's stack, Foundry IQ knowledge bases provide this as a managed pipeline.

Classic RAG follows one straight line: one query, a few chunks, one answer. That works for "What is our travel policy?" It fails when the answer sits in a SharePoint report, a Fabric warehouse and a public source at the same time. Do you need a team of agents for that? Usually not. One knowledge base with several sources handles multi-part retrieval. Multiple agents only pay off when the work goes beyond retrieval: separate tools, actions or human approval between steps.

## What is agentic RAG, and how is it different from classic RAG?

Agentic RAG is a multi-query retrieval pipeline that an LLM steers. Classic RAG sends one query to one index and passes the top results to the model.

Microsoft defines agentic retrieval in Foundry IQ (the new name for Azure AI Search) as "a multi-query pipeline designed for complex questions posed by users or agents in chat and copilot apps." At low or medium effort, a model breaks the question into focused subqueries and selects sources. All subqueries run at the same time as keyword, vector or hybrid search, each result set is semantically reranked, and references are kept for citations.

| | Classic RAG | Agentic RAG (Foundry IQ) | Custom multi-agent RAG |
|---|---|---|---|
| Query planning | None, one query | LLM plans subqueries | Your planner agent |
| Sources per question | Usually one index | Several knowledge sources | Any tool each agent can call |
| Self-check | None | Medium effort: one extra pass if results aren't relevant enough | Verifier agent you design |
| Output | Top chunks | Extractive data with citations or a synthesized answer | Whatever you build |
| Latency and cost | Lowest | Higher, token-based | Highest, several model calls |
| Effort to build | Low | Configuration | Code, testing, operations |

## How does agentic retrieval work in Foundry IQ?

A knowledge base is the top-level resource. It lists one or more knowledge sources and the parameters for retrieval, including the reasoning effort.

Knowledge sources are either indexed (a search index you build) or remote (queried at run time). Microsoft lists indexed sources such as a search index, Azure Blob, Azure SQL, uploaded files, OneLake and indexed SharePoint. Remote sources include remote SharePoint, a Fabric data agent, a Fabric ontology, an MCP server and Work IQ, all in preview, plus the web via Microsoft Bing.

The reasoning effort decides how much "agency" you buy:

- **Minimal:** no model-based planning. It searches all candidate sources. Use it when your own code does the planning.
- **Low:** one pass of LLM planning and source selection, then the results are merged.
- **Medium:** adds a semantic classifier that checks whether the results are good enough. If not, it runs one more iteration, which can use different sources. Microsoft limits this to one retry because each pass adds latency and cost.

Model-backed planning and answer synthesis are generally available in Search REST API `2026-10-01`. Microsoft advises setting the effort explicitly rather than relying on a service default.

## How do you combine SharePoint and Fabric data in agentic RAG?

Add both as knowledge sources to one knowledge base, or give an agent a separate tool for each. The knowledge base route is simpler.

Remote SharePoint retrieval uses the Copilot Retrieval API and the user's SharePoint permissions, and creates no copy of the content. A Fabric data agent answers questions over a warehouse, lakehouse, Power BI semantic model, KQL database or mirrored database. Inside a Foundry agent, you can also add Fabric data agents through the Fabric IQ (OneLake Catalog) tool, which exposes each published data agent as an MCP endpoint and allows more than one.

One deadline matters here: the older Microsoft Fabric tool, which connected a single data agent by workspace and artifact ID, is no longer supported as of November 6, 2026. Agents that still use it must move to Fabric IQ. Setup details for the data agent itself are in [Fabric data agents: what they are and how to set one up](https://www.m365.fm/community/u/mirko-p/blog/fabric-data-agents-what-they-are-and-how-to-set-one-up/).

## Does agentic RAG respect user permissions?

Only if you pass the user's identity through. Foundry IQ can run queries under the caller's Microsoft Entra identity, sync ACLs for supported sources and honor Microsoft Purview sensitivity labels.

The catch is in the agent connection. A Foundry agent reaches a knowledge base through the `knowledge_base_retrieve` MCP tool, and that connection uses the project's managed identity. Per-user filtering needs the `x-ms-query-source-authorization` header. Agent Service sets it when a user calls the agent, or your app passes a token. Microsoft states that without the token, permission-enabled sources return results unfiltered.

Fabric data agents called through Fabric IQ use delegated user authentication, so the query runs as the signed-in user and Fabric applies that user's permissions. Microsoft also notes that responses from a Fabric data agent can leave the Fabric compliance boundary or geographic region.

My rule of thumb: test every agentic RAG setup with two accounts that have different rights before anyone outside the project team sees it. The pattern behind this is the [on-behalf-of flow](https://www.m365.fm/entity/on-behalf-of-flow/).

## When do you need multiple agents instead of one knowledge base?

You need multiple agents when the work goes beyond retrieval: separate tools, different instructions per domain, actions, or human approval between steps.

Microsoft Agent Framework provides five orchestration patterns: sequential, concurrent, handoff, group chat and magentic, where "a manager agent dynamically coordinates specialized agents." The planner, retriever and verifier roles from the video map well onto magentic or a concurrent pattern followed by a review step. The options and their dates are compared in [build a multi-agent orchestrator with Microsoft Foundry](https://www.m365.fm/community/u/mirko-p/blog/build-a-multi-agent-orchestrator-with-microsoft-foundry/).

My recommendation:

1. Start with one agent and one knowledge base at low effort.
2. Add sources before you add agents.
3. Split into several agents only when one agent's instructions start contradicting themselves, or when a step must act rather than answer.

## What does agentic RAG cost and what slows it down?

Agentic retrieval is billed per token, not per query. Foundry IQ bills retrieval tokens for subquery execution and semantic ranking, with a monthly free allowance on the free plan. Azure OpenAI bills input and output tokens for query planning and answer synthesis.

Microsoft says agentic retrieval "adds latency compared to a single-query pipeline." Its cost levers are fewer knowledge sources, lower reasoning effort and content organized so fewer lookups are needed. For a plain single-index setup, see [connect Foundry agents to Azure AI Search with hybrid retrieval](https://www.m365.fm/community/u/mirko-p/blog/connect-foundry-agents-to-azure-ai-search-hybrid-retrieval/).

## Sources

- [Agentic retrieval overview (Microsoft Learn)](https://learn.microsoft.com/azure/search/agentic-retrieval-overview)
- [Set retrieval reasoning effort (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-how-to-set-retrieval-reasoning-effort)
- [Knowledge sources overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/agentic-knowledge-source-overview)
- [What is Foundry IQ? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq)
- [Connect a knowledge base to Foundry Agent Service (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/foundry-iq-connect)
- [Consume a Fabric data agent in Microsoft Foundry (Microsoft Learn)](https://learn.microsoft.com/fabric/data-science/data-agent-foundry)
- [Consume Fabric data agents via Fabric IQ (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-foundry-fabric-iq)
- [Agent Framework orchestrations (Microsoft Learn)](https://learn.microsoft.com/agent-framework/workflows/orchestrations)
- [Foundry Agent Service overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
