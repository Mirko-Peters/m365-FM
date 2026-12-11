---
title: "What Is RAG? Retrieval Augmented Generation in Azure and Copilot"
summary: "What is RAG? Retrieval augmented generation looks up your own content and hands it to the model, so answers are grounded. How it works in Azure and Copilot."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [rag, foundry-iq, azure-ai-search, microsoft-foundry, semantic-index, agentic-rag]
video: TkM5wZ1R0wY
video_title: "What is RAG? Retrieval Augmented Generation Explained Simply"
video_date: 2026-10-23
keypoints:
  - "RAG is a pattern, not a model: retrieve relevant content, add it to the prompt, then let the model generate an answer grounded in it."
  - "Use RAG for private or frequently changing knowledge. Use fine-tuning to change model behavior or style, not to add fresh facts."
  - "Azure AI Search was renamed Foundry IQ in November 2026. Endpoints, APIs, SDKs and billing meters stay the same."
  - "Classic RAG sends one hybrid query. Agentic retrieval plans several subqueries with an LLM, which adds latency and token cost."
  - "Microsoft 365 Copilot already does RAG over Microsoft Graph and the semantic index, and only returns content the user can access."
faq:
  - q: "Does RAG train the model on my data?"
    a: "No. The model weights don't change. Your content stays in your index or in Microsoft 365, and only the retrieved snippets for one question are sent to the model as part of the prompt."
  - q: "Does RAG stop hallucinations completely?"
    a: "No. It reduces them by giving the model the right facts, but the model can still misread context or fill gaps. Instruct it to answer only from the retrieved content, cite sources and say when the answer isn't there, then test with questions your data can't answer."
  - q: "Do I need a vector database to build RAG on Azure?"
    a: "Not a separate one. Foundry IQ (Azure AI Search) stores text and vectors in the same index and runs keyword, vector and hybrid queries. Integrated vectorization can create the embeddings during indexing."
  - q: "Is the Microsoft 365 Copilot Retrieval API included in the Copilot license?"
    a: "Yes, for users with a Microsoft 365 Copilot license it comes at no extra cost. Users without one can use pay-as-you-go (preview) for tenant-level sources such as SharePoint and Copilot connectors, but not OneDrive."
---

RAG (retrieval augmented generation) is a pattern that searches your own content first and gives the relevant passages to a large language model together with the question. The model then answers from that content instead of from its training memory. In the Microsoft stack, Foundry IQ (formerly Azure AI Search) and Microsoft 365 Copilot do the retrieval part.

The idea is simple. In practice, what matters is where your content sits, who may see it, and which Microsoft service does the lookup.

## What is RAG used for, and why do LLMs need it?

A model only knows what was in its training data at training time. It has never seen your policies, your price lists or last week's process change, so without help it guesses.

Two problems follow. The knowledge is frozen, and it's public. Ask a model about your travel expense policy and you get a plausible answer about travel policies in general. RAG fixes both by giving the model the right snippets at the moment it answers. Update the document and the next answer changes, with no retraining.

## How does RAG work?

RAG runs in three steps: retrieve, augment, generate, as Microsoft Learn describes them:

1. **Retrieve.** The app queries an index or data store for content that matches the user's question.
2. **Augment.** The app combines the question and the retrieved content (the grounding data) into one prompt.
3. **Generate.** The model answers from that augmented prompt, which reduces made-up answers and allows citations.

Before any of that, the content has to be prepared. Large documents are split into chunks so each part can match on its own, and an embedding model turns each chunk into a vector, a list of numbers that represents its meaning. A question about "budget hotels" can then find a chunk about "affordable accommodation" even though the words differ.

Retrieval quality decides everything. Microsoft's RAG guidance puts it plainly: the retrieval system must return "highly relevant, concise results - not exhaustive document dumps", because sending everything wastes tokens and lowers answer quality.

My rule of thumb: when a RAG answer is wrong, check what was retrieved before you touch the prompt or the model. Most bad answers start with bad chunks.

## What is the difference between RAG and fine-tuning?

RAG adds knowledge at question time. Fine-tuning changes how the model behaves. Microsoft Foundry's guidance is to use RAG for private or frequently changing data, and fine-tuning when you need to change model behavior, style or task performance.

| | RAG | Fine-tuning |
|---|---|---|
| What changes | The prompt (grounding data added per question) | The model weights |
| Fresh data | Visible as soon as the index is updated | Needs another training run |
| Citations | Yes, from the retrieved documents | No source to point to |
| Access control | Applied at retrieval time, per user | None per user once the data is in the model |
| Best for | Policies, manuals, product data, tickets | Tone, output format, specialised tasks |

My recommendation: start with RAG for anything that sounds like "answer questions about our documents". Fine-tuning rarely fixes a knowledge problem.

## How does RAG work in Azure with Foundry IQ and Microsoft Foundry?

On Azure, Foundry IQ handles retrieval and a model deployed in Microsoft Foundry generates the answer. Two renames matter here. Azure AI Studio and Azure AI Foundry are now Microsoft Foundry. In November 2026 Azure AI Search was renamed Foundry IQ, shown as "Foundry IQ (Azure AI Search)". Microsoft states that endpoints, REST APIs, SDKs, role names and billing meters are unchanged, and no action is required.

Foundry IQ offers two ways to build RAG:

- **Classic RAG.** Your app sends one query, usually hybrid (keyword plus vector) with optional semantic ranking, and passes the results to the model itself. It's simpler and faster because no LLM plans the query.
- **Agentic retrieval.** The app calls a knowledge base, which unifies one or more knowledge sources such as a search index, blob storage, OneLake or a remote SharePoint site. At `low` or `medium` reasoning effort an LLM plans several subqueries, runs them in parallel, reranks each with the semantic ranker, and returns grounding data with citations or a synthesized answer. Query planning and answer synthesis are generally available in REST API `2026-10-01`.

Agentic retrieval costs more and is slower. Microsoft says it adds latency compared to a single-query pipeline. It's billed in retrieval tokens on the Foundry IQ side (the free plan includes a monthly token allowance), plus the Azure OpenAI tokens used for planning and synthesis.

In the Foundry portal you can connect an agent to a knowledge base and test it in the playground. For a hands-on setup, see [how to connect Foundry agents to Azure AI Search with hybrid retrieval](https://www.m365.fm/community/u/mirko-p/blog/connect-foundry-agents-to-azure-ai-search-hybrid-retrieval/). If you haven't built an agent yet, start with [your first agent in the Microsoft Foundry portal](https://www.m365.fm/community/u/mirko-p/blog/microsoft-foundry-portal-first-agent-step-by-step/).

A practical default: start with classic RAG for single-topic Q&A ("What is our remote work policy?"). Move to agentic retrieval when users ask multi-part questions that need answers pulled from several sources.

## Does Microsoft 365 Copilot use RAG?

Yes. Microsoft 365 Copilot grounds every prompt in Microsoft Graph and the [semantic index](https://www.m365.fm/entity/semantic-index/) before it calls the LLM. Microsoft describes the flow as: prompt to Copilot, lookup in Graph and the semantic index, modified prompt to the model, then post-processing.

The semantic index honors the user's identity, so grounding only uses content the current user is allowed to open. That's the upside and the risk. If a sensitive SharePoint site is shared too widely, Copilot will find it, because the permissions said it could. Fix oversharing before rollout, not after. The article on [Copilot plugins, Graph grounding and connectors](https://www.m365.fm/community/u/mirko-p/blog/copilot-plugins-graph-grounding-and-connectors-explained/) shows how other data gets into that grounding.

For your own apps there is the Microsoft 365 Copilot Retrieval API. It returns text chunks from the same index that powers Copilot, so you don't need to copy, chunk or secure your SharePoint data in a separate index. Limits worth knowing:

- At most 25 results per request and a query string of up to 1,500 characters.
- Up to 200 requests per user per hour.
- One data source per request (SharePoint, OneDrive or Copilot connectors). Results aren't interleaved.
- Semantic and hybrid retrieval only for .doc, .docx, .pptx, .pdf, .aspx and .one files. Other file types get keyword retrieval only.

## Which RAG option should you choose?

Choose by where the data lives, not by which service sounds newest.

- **Data in SharePoint and OneDrive, users have Copilot licenses:** use Microsoft 365 Copilot, or the Retrieval API for a custom app. Permissions come with it.
- **Data in blob storage, SQL, OneLake or files outside Microsoft 365:** use Foundry IQ with classic RAG first, agentic retrieval when questions get complex.
- **Mixed sources in one agent:** a Foundry IQ knowledge base that combines an index with remote SharePoint.

Whatever you choose, apply access control at retrieval time and treat retrieved content as untrusted input, as Microsoft recommends. A poisoned document in the index is a prompt injection waiting to be retrieved.

## Sources

- [Retrieval-augmented generation (RAG) in Foundry IQ (Azure AI Search) (Microsoft Learn)](https://learn.microsoft.com/azure/search/retrieval-augmented-generation-overview)
- [Retrieval augmented generation in Microsoft Foundry (Microsoft Learn)](https://learn.microsoft.com/azure/foundry/concepts/retrieval-augmented-generation)
- [Agentic retrieval overview (Microsoft Learn)](https://learn.microsoft.com/azure/search/agentic-retrieval-overview)
- [What's new in Foundry IQ (Azure AI Search) (Microsoft Learn)](https://learn.microsoft.com/azure/search/whats-new)
- [What is Microsoft Foundry? (Microsoft Learn)](https://learn.microsoft.com/azure/foundry/what-is-foundry)
- [Semantic index for Copilot (Microsoft Learn)](https://learn.microsoft.com/microsoftsearch/semantic-index-for-copilot)
- [Microsoft 365 Copilot Retrieval API overview (Microsoft Learn)](https://learn.microsoft.com/microsoft-365-copilot/extensibility/api/ai-services/retrieval/overview)
