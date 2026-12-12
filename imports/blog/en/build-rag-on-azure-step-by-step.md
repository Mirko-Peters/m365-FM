---
title: "Build RAG on Azure: Services You Need, Step by Step"
summary: "Build RAG on Azure with three services: storage for your files, Foundry IQ (Azure AI Search) for the index and a Foundry model or agent for answers."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [rag, foundry-iq, azure-ai-search, microsoft-foundry, foundry-agent-service, azure-blob-storage]
video: npVBtAP2zx4
video_title: "RAG on Azure   Simply Explained"
video_date: 2026-12-02
keypoints:
  - "A RAG solution on Azure needs three parts: a data source, a Foundry IQ (Azure AI Search) index, and a chat model deployed in Microsoft Foundry."
  - "The Import data wizard in the Azure portal chunks, embeds and indexes files from Blob Storage, ADLS Gen2 or OneLake in one run."
  - "The wizard's built-in chunking splits text into pages of 2,000 characters with 500 characters of overlap and can't be changed."
  - "The Foundry IQ tool for Foundry agents targets one index, returns the top 5 results by default and uses vector_semantic_hybrid queries by default."
  - "Microsoft recommends agentic retrieval for new RAG implementations. Classic RAG is simpler and faster because no LLM plans the query."
  - "The free search tier is limited to 50 MB of storage, 3 indexes and one free service per subscription."
faq:
  - q: "Can I build RAG on Azure on the free search tier?"
    a: "For a small test, yes. The free tier holds 50 MB, three indexes and three indexers, and AI enrichment is limited to 20 free transactions per indexer per day. The portal quickstart for the Import data wizard needs Basic or higher because it uses a managed identity."
  - q: "Which embedding model should I pick for the Import data wizard?"
    a: "For text, the wizard offers text-embedding-ada-002, text-embedding-3-small and text-embedding-3-large through Azure OpenAI or a Foundry project. Don't select the Cohere embed v3 models for new work: Microsoft deprecated them on November 15, 2026, with retirement on February 15, 2027."
  - q: "Do I need to write code to connect an agent to my index?"
    a: "Not for the basic setup. You create a Foundry IQ connection under Manage > Project details > Connected resources in the Foundry portal and add the tool to the agent. Connecting a Foundry IQ knowledge base through MCP currently uses the Python SDK or REST API."
  - q: "Does my data leave my Azure tenant when I use RAG?"
    a: "RAG doesn't retrain the model on your documents. At question time, the app combines the user's question with the retrieved content into the prompt. The Foundry IQ resource and the Foundry agent must sit in the same tenant, and Microsoft recommends Microsoft Entra ID over API keys for production."
---

To build RAG on Azure you need three services: a store for your files (usually Azure Blob Storage), Foundry IQ, formerly Azure AI Search, to chunk, embed and index them, and a chat model or agent in Microsoft Foundry that answers from the retrieved chunks.

RAG (retrieval augmented generation) is a pattern, not a product. This guide covers which Azure pieces to pick, in what order to wire them, and which prerequisites and limits to check before the first run. If you need the concept itself first, read [what RAG is](https://www.m365.fm/entity/rag/).

The build in five steps:

1. Upload your files to Azure Blob Storage, ADLS Gen2 or OneLake.
2. Create a Foundry IQ (Azure AI Search) service on the Basic tier or higher.
3. Run the **Import data** wizard with the **RAG** option to chunk, embed and index the files.
4. Test retrieval with real questions in the Azure portal.
5. Connect a chat model or Foundry agent to the index.

## Which Azure services do you need to build RAG on Azure?

A basic RAG solution on Azure uses one service per job: storage holds the content, Foundry IQ retrieves it, and a Foundry model generates the answer. Microsoft Learn describes RAG as "a pattern that combines search with large language models (LLMs) so responses are grounded in your data."

| Job | Azure service | What it does |
|---|---|---|
| Store content | Azure Blob Storage, ADLS Gen2 or OneLake | Holds PDFs, Office files and text |
| Index and retrieve | Foundry IQ (Azure AI Search) | Chunks, vectorizes, stores and queries content |
| Create embeddings | Azure OpenAI embedding model, e.g. text-embedding-3-large | Turns each chunk and each question into a vector |
| Generate answers | Chat model deployed in Microsoft Foundry | Answers from the retrieved chunks |
| Orchestrate | Foundry Agent Service | Calls the index as a tool and returns citations |

Naming note: Microsoft Learn now calls Azure AI Search "Foundry IQ (Azure AI Search)". Older tutorials and SDK classes such as `AzureAISearchTool` use the old name.

## How do you index your documents for RAG?

Use the **Import data** wizard. In the Azure portal, open your Foundry IQ service, select **Import data** on the **Overview** page, pick your data source and select **RAG**. It creates a data source, a skillset, an index and an indexer in one run.

The steps are:

1. **Connect to your data.** Pick the storage account and container, and authenticate with the service's system-assigned managed identity.
2. **Vectorize your text.** Select Azure OpenAI or a Foundry project and an embedding model (text-embedding-ada-002, text-embedding-3-small or text-embedding-3-large).
3. **Optional extras.** Vectorize images if your files contain meaningful pictures.
4. **Advanced settings.** Optionally add semantic ranking and choose an indexing schedule.
5. **Review and create.** Enter a prefix for the created objects and select **Create**.

Check the prerequisites before you start. The quickstart needs the Basic tier or higher for managed identity support. You need the Search Service Contributor, Search Index Data Contributor and Search Index Data Reader roles, and the search service's identity needs Storage Blob Data Reader on the storage account. The resources must allow public access, otherwise the wizard fails.

Chunking in the wizard is built in and can't be configured: pages of 2,000 characters with 500 characters of overlap. If your documents need a different split, build the skillset yourself. The article on [improving RAG accuracy with chunking and retrieval](https://www.m365.fm/community/u/mirko-p/blog/improve-rag-accuracy-azure-chunking-retrieval/) covers when that matters.

Index one folder of real documents, not five test files. Retrieval problems only show up with realistic volume and messy formatting.

## How do you test retrieval before adding the model?

Query the index in the Azure portal and read the top results yourself. If the right chunk isn't in the top five, the model won't fix it.

Foundry IQ supports keyword, vector and hybrid queries, plus semantic ranking on top. Hybrid search runs keyword and vector queries together and is a sensible default for business documents full of product names and codes. The comparison of [hybrid, vector and keyword search](https://www.m365.fm/community/u/mirko-p/blog/azure-ai-search-hybrid-search-vs-vector-search/) explains the trade-offs.

My recommendation: write 20 real questions from users, including a few your documents can't answer, and check retrieval for each before you connect any model.

## How do you connect a Foundry agent to the index?

Create a project connection in the Foundry portal, then add the Foundry IQ tool to your agent. The path is **Manage > Project details > Connected resources > Add connection > Foundry IQ**.

What Microsoft Learn says shapes the design:

- The tool can only target **one index**.
- It returns the **top 5** results by default (`top_k`) and uses `vector_semantic_hybrid` as the default query type.
- For citations with links, the index needs a retrievable field with a source URL and optionally a title.
- For keyless authentication, the Foundry account's managed identity needs Search Index Data Contributor and Search Service Contributor on the search service.
- Basic agent setups don't support a private search service. That needs the standard agent setup with virtual network injection.

Then write instructions that tell the agent to answer only from the tool results, cite sources and say "I don't know" when the content isn't there. For the full walkthrough, see [connecting Foundry agents to Azure AI Search](https://www.m365.fm/community/u/mirko-p/blog/connect-foundry-agents-to-azure-ai-search-hybrid-retrieval/).

## Should you start with classic RAG or agentic retrieval?

For new builds, Microsoft Learn says to start with agentic retrieval. Classic RAG is still the simpler option when simplicity and speed matter more than advanced relevance, or when you want to keep your own orchestration code.

| | Classic RAG | Agentic retrieval |
|---|---|---|
| Query | One query from your app | An LLM plans several subqueries and runs them in parallel |
| Components | Index plus your own orchestration | Knowledge base with one or more knowledge sources |
| Speed | Faster, no LLM in query planning | Adds latency |
| Cost unit | Uniform cost per query, semantic ranker billable | Variable cost per token, depends on reasoning effort |
| Best for | Simple questions, speed, existing orchestration code | Complex, multi-part questions and agent workflows |

When Microsoft introduced agentic retrieval in May 2025, it said the feature improves answer relevance to complex questions by up to 40% compared to single-shot RAG. Note the qualifier: complex questions. Agentic retrieval is also only available in select regions.

My recommendation: if your first use case is "answer questions about one document set", ship classic RAG with hybrid search and semantic ranking. Move to a knowledge base when users start asking questions that span several sources.

## What does RAG on Azure cost to run?

You pay for the search service tier, embedding calls during indexing and every chat model call. Agentic retrieval adds retrieval tokens and model tokens for query planning.

The free search tier is fine for a demo, nothing more. It holds 50 MB, three indexes and three indexers, there is one free service per subscription, and a free service might be deleted after extended inactivity. Delete test resources when you're done.

## Sources

- [Retrieval augmented generation in Microsoft Foundry (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/concepts/retrieval-augmented-generation)
- [RAG in Foundry IQ (Azure AI Search) (Microsoft Learn)](https://learn.microsoft.com/azure/search/retrieval-augmented-generation-overview)
- [Quickstart: Vectorize text and images by using the Azure portal (Microsoft Learn)](https://learn.microsoft.com/azure/search/search-get-started-portal-import-vectors)
- [Foundry IQ tool for Foundry agents (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/ai-search)
- [Connect a Foundry IQ knowledge base to an agent (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/foundry-iq-connect)
- [Agentic retrieval overview (Microsoft Learn)](https://learn.microsoft.com/azure/search/agentic-retrieval-overview)
- [Service limits (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/search-limits-quotas-capacity)
- [Introducing agentic retrieval in Azure AI Search (Microsoft Tech Community)](https://techcommunity.microsoft.com/blog/azure-ai-services-blog/introducing-agentic-retrieval-in-azure-ai-search/4414677)
