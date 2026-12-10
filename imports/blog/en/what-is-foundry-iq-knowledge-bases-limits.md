---
title: "What Is Foundry IQ? Knowledge Bases, Sources and Limits"
summary: "What is Foundry IQ? It is the knowledge layer in Microsoft Foundry that bundles your data sources into permission-aware knowledge bases agents can cite."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [foundry-iq, azure-ai-search, microsoft-foundry, agentic-rag, work-iq, fabric-iq]
video: 8O9ymaNyXpI
video_title: "Microsoft Foundry IQ: Stop Your AI Assistant From Lying"
video_date: 2026-12-01
keypoints:
  - "Foundry IQ is the knowledge retrieval layer of Microsoft Foundry. Microsoft Learn states that Azure AI Search is now Foundry IQ."
  - "A knowledge base bundles one or more knowledge sources plus retrieval settings, and several agents can share the same knowledge base."
  - "Indexed sources are copied, chunked and embedded through indexer runs. Remote sources such as Remote SharePoint or Web are queried live at question time."
  - "Retrieval reasoning effort has three levels: minimal skips model planning, low adds one planning pass, medium can run one extra retry."
  - "A knowledge base holds up to 10 knowledge sources on most tiers. The Free tier allows 3, and a knowledge source must live on the same service as its knowledge base."
  - "Document permissions are not automatic: indexed SharePoint needs a separately enabled document-permission flow before users see only what they may see."
faq:
  - q: "Is Foundry IQ generally available?"
    a: "Partly. The REST API version 2026-10-01 is the GA contract for knowledge bases, minimal, low and medium effort, planning, answer synthesis and citations. Features such as the auto effort level, Microsoft Retriever 1 and several remote source types are still preview, and the portal experience for agentic retrieval is marked preview."
  - q: "Do I need Azure OpenAI to use Foundry IQ?"
    a: "Not for the minimal effort level, which searches all configured sources without model-based planning. The low and medium levels need a model for query planning, and answer synthesis also needs a model. Those model tokens are billed on your Azure OpenAI bill, separately from Foundry IQ retrieval tokens."
  - q: "Can I use a Foundry IQ knowledge base in Copilot Studio?"
    a: "Yes. Microsoft Learn describes connecting a Foundry IQ knowledge base to a Copilot Studio agent, which then returns grounded answers with source citations while you manage the knowledge base in Foundry. The connection is supported only for agents built with the GitHub Copilot harness, each Copilot agent supports one Foundry IQ connection, and the end user's identity is passed with each request."
  - q: "Which regions support the medium reasoning effort?"
    a: "Medium is available only in select regions, including East US, East US 2, South Central US, West US, West US 2, West US 3, Germany West Central, North Europe, Switzerland North, Sweden Central, Spain Central, UK South, Korea Central, Japan East and Southeast Asia. Check the region list on Microsoft Learn before you plan around it."
---

Foundry IQ is Microsoft's managed knowledge layer for AI agents. It bundles connections to your company data into reusable, permission-aware knowledge bases that agents query through agentic retrieval and answer from with citations. Microsoft Learn now states that Azure AI Search is Foundry IQ, so the search engine you may already know is the foundation underneath.

Foundry IQ solves a grounding problem: a language model has never read your holiday policy or last week's price sheet, so without access to that data it guesses. Foundry IQ gives the agent your actual content to answer from. This article covers the parts, the settings and the limits that decide whether it fits your project.

## What is Foundry IQ made of?

Foundry IQ has three building blocks: knowledge sources, knowledge bases and agentic retrieval.

| Component | What it is | Key fact |
|---|---|---|
| Knowledge source | A connection to one indexed or remote data store | Must exist before the knowledge base that references it |
| Knowledge base | The top-level resource that defines which sources to query and how hard to reason | Several agents can share one knowledge base |
| Agentic retrieval | Multi-query pipeline that plans subqueries, runs them in parallel and reranks results | Returns merged content, citations and an optional activity log |

A knowledge base is not a copy of all your data. It is a configured set of pointers plus retrieval parameters. Foundry Agent Service, Microsoft Agent Framework and custom apps call it through the knowledge base REST API or the Azure AI Search SDKs. For the broader concept of [agentic RAG](https://www.m365.fm/entity/agentic-rag/), Foundry IQ is Microsoft's packaged version.

## What is the difference between indexed and remote knowledge sources?

Indexed sources are copied into a search index; remote sources are queried live when someone asks.

For Azure Blob Storage, OneLake and indexed SharePoint, Foundry IQ generates a complete indexer pipeline: data source, skillset, indexer and a chunked index. Indexer runs keep it current; the indexed content reflects the last completed ingestion and permission sync, not a live check of the source. Azure SQL, existing search indexes and files are also indexed kinds.

Remote kinds include Remote SharePoint (through the Copilot Retrieval API and the user's SharePoint permissions), Web (real-time grounding from Microsoft Bing), Fabric Data Agent, Fabric Ontology, MCP server and Work IQ. Most remote kinds are still preview, and Microsoft notes that remote sources don't return citation URLs.

My rule of thumb: index content that changes weekly or slower, and use a remote source when freshness matters more than speed. Each live call adds latency to every question.

## How does Foundry IQ answer a question?

Foundry IQ answers through agentic retrieval: it plans, searches in parallel, reranks and merges. The app calls the knowledge base with a query and the conversation history. At low or medium effort, a model breaks the question into subqueries and picks sources. All subqueries run at once as keyword, vector or hybrid searches, each result set is semantically reranked, and the best chunks come back as extractive content or a synthesized answer with references.

Microsoft states plainly that agentic retrieval adds latency compared to a single-query pipeline but handles questions a single query can't. If you want the hands-on side of hybrid search, see [connect Foundry agents to Azure AI Search with hybrid retrieval](https://www.m365.fm/community/u/mirko-p/blog/connect-foundry-agents-to-azure-ai-search-hybrid-retrieval/).

## Which Foundry IQ reasoning effort should you choose?

Retrieval reasoning effort decides how much model work goes into each retrieval. Microsoft recommends setting it explicitly instead of relying on a default.

| Effort | What it does | Needs a model? | Sources selected (API 2026-10-01) |
|---|---|---|---|
| minimal | Skips model planning, searches all candidate sources | No (answer synthesis still does) | All configured sources |
| low | One pass of model-based planning and source selection | Yes | Up to 3 by default |
| medium | Deeper retrieval, one retry if results are insufficient | Yes, select regions only | Up to 5 by default |

My recommendation: start with minimal or low, read the activity log that shows the generated queries, and move to medium only when you can show a quality gap on real questions.

## How is Foundry IQ billed?

Billing is token-based, not per query. The free plan (the default) includes a monthly token allowance for agentic retrieval, and the standard plan adds pay-as-you-go pricing once that allowance is used up. Input and output tokens for query planning and answer synthesis are billed separately by Azure OpenAI, based on the model you assign to the knowledge base. A second iteration at medium effort adds more input tokens and cost.

## Does Foundry IQ respect user permissions?

Yes, when you configure it. Queries can run under the caller's Microsoft Entra identity, ACLs can be synchronized for supported sources, and Microsoft Purview sensitivity labels can be honored at query time (preview for Azure Blob Storage, OneLake and indexed SharePoint).

The trap: Microsoft notes that ingestion access does not grant end users access to every indexed item, and that indexed SharePoint needs its document-permission flow enabled separately. Skip that step and an agent can surface content a user should never see. Also, a private connection from the agent to Foundry IQ does not protect the search service's connections to sources or models.

## How does Foundry IQ relate to Work IQ, Fabric IQ and Copilot?

Microsoft Learn describes Foundry IQ alongside two related IQ workloads:

- **Work IQ:** collaboration signals from Microsoft 365 documents, meetings, chats and workflows.
- **Fabric IQ:** business data modeled as ontologies, semantic models and data agents in Microsoft Fabric. See [Fabric IQ and planning explained](https://www.m365.fm/community/u/mirko-p/blog/fabric-iq-and-planning-in-microsoft-fabric-explained/).
- **Foundry IQ:** permission-aware knowledge retrieval across Azure, SharePoint, OneLake and the web.

A Foundry IQ knowledge base can also be connected to a Copilot Studio agent. This works only for agents built with the GitHub Copilot harness, with one Foundry IQ connection per Copilot agent and the end user's identity passed on each request.

## What limits should you plan for?

- A knowledge base holds up to 10 knowledge sources on most tiers; the Free tier allows 3, older Basic services 5.
- A knowledge source and its knowledge base must sit on the same service.
- The medium effort level is limited to select regions.
- Preview features carry no production guarantees, and the portal experience for agentic retrieval is preview.
- The playground is meant for proof of concept; production setups should use managed identities and configured permissions.

A safe way to start: one trusted source, minimal or low effort, three or four real user questions, and a check of every citation. Add the second source only when the first one answers cleanly. If you're new to the portal, start with [your first agent in Microsoft Foundry](https://www.m365.fm/community/u/mirko-p/blog/microsoft-foundry-portal-first-agent-step-by-step/).

## Sources

- [What is Foundry IQ? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq)
- [Knowledge sources overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/agentic-knowledge-source-overview)
- [Agentic retrieval overview (Microsoft Learn)](https://learn.microsoft.com/azure/search/agentic-retrieval-overview)
- [Set retrieval reasoning effort (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-how-to-set-retrieval-reasoning-effort)
- [Service limits for Azure AI Search (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/search-limits-quotas-capacity)
