---
title: "Hybrid RAG: Why Embeddings Alone Are Not Enough"
summary: "Hybrid RAG adds keyword search, rank fusion and a reranker to embeddings, because vector similarity misses exact terms like product codes, dates and names."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [hybrid-rag, embeddings, hybrid-search, azure-ai-search, semantic-caching, rag]
video: ikxHcblu_tA
video_title: "Why Embeddings Are Not Enough: The Future of Hybrid RAG"
video_date: 2026-10-21
keypoints:
  - "Embeddings find content that is conceptually similar, but Microsoft notes that product codes, specialized jargon, dates and people's names work better with keyword search."
  - "Hybrid search in Azure AI Search runs a BM25 full-text query and a vector query in parallel in one request and merges them with Reciprocal Rank Fusion."
  - "RRF combines ranks, not raw scores, because BM25 and vector similarity scores have different ranges."
  - "The semantic ranker reranks only the top 50 results with models adapted from Bing and returns a reranker score from 0 to 4."
  - "Semantic ranker requests are billed when queryType is semantic and the search string is not empty; the standard plan needs the Basic tier or higher."
  - "My rule of thumb: route exact lookups to the cheap keyword or hybrid path and reserve the reranker for ambiguous natural-language questions."
faq:
  - q: "What is the difference between hybrid search and hybrid RAG?"
    a: "Hybrid search is the retrieval step: a keyword query and a vector query run together and Reciprocal Rank Fusion merges the results. Hybrid RAG is the full pipeline around it, including filters, an optional reranker such as the semantic ranker and the language model that answers from the retrieved passages."
  - q: "Do I still need embeddings if keyword search finds exact terms?"
    a: "Yes. Vector search finds content that matches the meaning of a query even when there are no shared keywords, and multilingual embeddings can match across languages without translation. Keyword search alone misses paraphrases. Hybrid RAG keeps both paths and lets rank fusion decide."
  - q: "Can I give the vector side more weight than the keyword side?"
    a: "Yes. Azure AI Search lets you weight vector queries before Reciprocal Rank Fusion. The default weight is 1.0, a value below 1.0 lowers a vector query's influence and a value above 1.0 raises it. Test weights against a set of real questions before you change them in production."
  - q: "Does semantic caching replace the reranker?"
    a: "No. Semantic caching in Azure API Management stores LLM responses and returns them for prompts with similar meaning, so it saves model calls for repeated questions. The reranker improves the order of search results for new questions. They solve different cost and quality problems and work well together."
  - q: "How do I see why a document ranked where it did?"
    a: "Add the debug parameter with the value vector, semantic or all to a hybrid query in Azure AI Search. The response then shows subscores, so you can tell whether a document came in through the keyword side, the vector side or was promoted by the semantic ranker."
---

Hybrid RAG is retrieval-augmented generation that combines vector search over embeddings with keyword search, rank fusion and an optional reranker. Embeddings alone are not enough because vector similarity finds content that sounds related, while exact terms such as product codes, dates and names need keyword matching. Hybrid RAG runs both paths, merges the results and can rerank the top candidates, so the model gets the right passage first.

## Why are embeddings not enough for RAG?

Embeddings rank documents by closeness, not by correctness. That works for "find something about travel rules" and fails for "find policy TR-2025-04".

**Embeddings** are numeric vectors that place similar content close together. Microsoft Learn describes the strength of vector search as finding information that is conceptually similar "even if there are no keyword matches". The same page notes where keyword search is stronger: scenarios "such as querying over product codes, highly specialized jargon, dates, and people's names, perform better with keyword search because it can identify exact matches."

In an enterprise RAG system this shows up in three ways:

- **Exact identifiers get blurred.** Two internal project names or two SKUs can sit in the same semantic neighborhood. The model gets the wrong one and summarizes it confidently.
- **Out-of-domain vocabulary is noise.** A general embedding model has never seen your internal acronyms. A keyword index still matches them literally.
- **Similar is not current.** A vector query has no idea which version of a policy is valid. An older document with more descriptive text can rank above the approved one. Metadata filters fix this; embeddings do not.

The model did not invent the wrong answer. It grounded on the wrong document: a retrieval problem, not a model problem.

## What does hybrid RAG add on top of vector search?

Hybrid RAG adds three layers on top of the vector path: a keyword path, a fusion step and an optional reranker. Each layer fixes a different failure. Hybrid search is the Azure AI Search term for the retrieval part: keyword plus vector, merged. Hybrid RAG is not a Microsoft term. It is common shorthand for the whole pipeline that feeds those results to the model.

| Layer | What it does in Azure AI Search | Fixes | Cost and latency |
|---|---|---|---|
| Vector query | Nearest-neighbor search with HNSW or exhaustive KNN | Paraphrases, synonyms, cross-language matches | Embedding call per query |
| Keyword query (BM25) | Full-text search on the inverted index | Codes, names, dates, jargon | Low |
| Reciprocal Rank Fusion | Merges both result lists by rank | Score ranges that cannot be compared | Included in the hybrid query |
| Semantic ranker | Reranks the top 50 with models adapted from Bing, adds captions | Right document at the wrong position | Billed per semantic query, adds latency |
| Filters and metadata | Restricts results by version, date, department | Outdated or out-of-scope documents | Low |

The term hybrid RAG is also used for routing: simple questions take a fast single-pass retrieval, complex ones take an agentic path that plans several searches. Both share one idea: do not send every question through the same expensive pipeline.

## How does hybrid search in Azure AI Search merge keyword and vector results?

A [hybrid search](https://www.m365.fm/entity/hybrid-search/) query is a single request with both a `search` string and `vectorQueries`. Azure AI Search runs full-text and vector search in parallel and merges the results with Reciprocal Rank Fusion (RRF).

RRF exists because BM25 scores have no upper limit, while cosine similarity in HNSW ranges from 0.333 to 1.00. RRF ignores raw scores, gives each document `1/(rank + k)` per result list with a small constant k such as 60, and sums the values. A document that ranks well in both lists rises to the top.

Settings that matter for RAG:

- **`k` on the vector query:** Microsoft recommends 50 when you use the semantic ranker, so it gets enough candidates.
- **`top`:** the number of fused results returned. Without paging, the default is the top 50.
- **Vector weights:** a multiplier on vector results before fusion. The default is 1.0.

Foundry agents use `vector_semantic_hybrid` by default. See [Connect Foundry agents to Azure AI Search with hybrid retrieval](https://www.m365.fm/community/u/mirko-p/blog/connect-foundry-agents-to-azure-ai-search-hybrid-retrieval/).

## Why does hybrid RAG need a reranker?

Hybrid search improves recall, but the order of the top results can still be wrong. A reranker is a second pass over a short candidate list that reorders it by relevance to the query. The semantic ranker is the reranker in Azure AI Search: it uses language understanding models to promote the most semantically relevant results.

The semantic ranker is a query-side add-on that uses multilingual deep learning models adapted from Microsoft Bing. It does not search the whole index again. It reranks the top 50 results of the BM25 or RRF ranking and writes `@search.rerankerScore`, from 4 (high) to 0 (low). It also returns captions, verbatim text from your index, so the model gets the relevant sentences instead of a whole chunk.

For each document, the summarization model accepts up to 2,000 tokens and ignores anything beyond that limit, so add fields to the semantic configuration in priority order.

My recommendation: do not build custom thresholds on fine differences in the reranker score. Microsoft notes that the score distribution can vary slightly because of infrastructure conditions and ranking model updates.

## What does hybrid RAG cost, and how do you keep it affordable?

The semantic ranker is the layer that changes the bill. It is charged when a request has `queryType=semantic` and a non-empty search string. The free plan has a monthly request allowance; after it is used up, semantic requests return a billing error. The standard plan is pay-as-you-go, needs the Basic tier or higher and applies to all indexes of the service. Check current prices on the Azure AI Search pricing page.

Three controls keep cost in check:

1. **Route by query type.** Short lookups for a document title, ticket number or code go to keyword or hybrid search without `queryType=semantic`. Natural-language questions with unclear intent get the reranker. The billing plan is set per service, but the reranker only runs when the request asks for it.
2. **Split indexes by criticality.** A cafeteria FAQ does not need the same pipeline as regulatory documents.
3. **Cache answers to repeated questions.** [Semantic caching](https://www.m365.fm/entity/semantic-caching/) in Azure API Management uses the `llm-semantic-cache-lookup` and `llm-semantic-cache-store` policies. It returns a stored response for prompts with similar meaning and needs an embeddings deployment plus Azure Managed Redis with the RediSearch module, which can only be enabled when the cache is created.

My rule of thumb: measure accuracy on your 20 most important questions before and after each layer. If a layer does not move the result for a query type, do not pay for it there.

## How do you start fixing a vector-only RAG pipeline?

Start with a retrieval audit, not a model upgrade.

1. Collect real user questions, including ones with codes, names and dates.
2. Run them against your current index and note where the correct document lands.
3. Switch to hybrid queries and compare positions.
4. Add the semantic ranker only for the question types that still fail.
5. Add version and date metadata as filterable fields. Clean metadata matters more than most teams expect; see [why managed metadata matters for search and Copilot](https://www.m365.fm/community/u/mirko-p/blog/managed-metadata-why-it-matters-for-search-and-copilot/).
6. Keep the question set and rerun it after every change to the index, the weights or the semantic configuration.

## Sources

- [Hybrid search using vectors and full text in Azure AI Search](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview)
- [Relevance scoring in hybrid search using Reciprocal Rank Fusion (RRF)](https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking)
- [Semantic ranking in Azure AI Search](https://learn.microsoft.com/en-us/azure/search/semantic-search-overview)
- [Enable or disable semantic ranker](https://learn.microsoft.com/en-us/azure/search/semantic-how-to-enable-disable)
- [Enable semantic caching for LLM APIs in Azure API Management](https://learn.microsoft.com/en-us/azure/api-management/azure-openai-enable-semantic-caching)
- [Understand embeddings](https://learn.microsoft.com/en-us/azure/foundry-classic/openai/concepts/understand-embeddings)
