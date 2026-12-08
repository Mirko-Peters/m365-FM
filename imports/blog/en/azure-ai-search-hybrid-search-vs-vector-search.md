---
title: "Azure AI Search Hybrid Search vs Vector vs Keyword Search"
summary: "Azure AI Search hybrid search runs keyword and vector queries in one request and merges them with RRF. When it beats vector or keyword search alone."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [azure-ai-search, hybrid-search, vector-search, keyword-search, reciprocal-rank-fusion, rag]
video: F2orTsyNZ00
video_title: "Azure AI Search: Why Hybrid Search is the Future of Apps"
video_date: 2026-10-20
keypoints:
  - "Hybrid search in Azure AI Search is a single query request that contains both a search text and vectorQueries, run in parallel."
  - "Full-text search ranks with BM25 on services created after July 2020, while vector search returns the k nearest neighbors by similarity."
  - "Reciprocal Rank Fusion (RRF) scores each document as 1/(rank + k) per result list and sums those scores into one ranked list."
  - "Semantic ranker runs after RRF and reranks only the top 50 results, reporting @search.rerankerScore on a 0 to 4 scale."
  - "Vector search is available in all regions and tiers at no extra charge, but generating embeddings can incur model charges."
  - "Microsoft Learn now names the service Foundry IQ (Azure AI Search); the index, indexer and query APIs of classic search stay the same."
faq:
  - q: "Do I need to generate embeddings myself for hybrid search?"
    a: "No. Azure AI Search offers integrated vectorization, where an indexer and a skillset chunk your content and call an embedding model during indexing. You can also create embeddings outside the service and push them into vector fields. Either way, the index needs both searchable text fields and vector fields."
  - q: "Can I give vector results more influence than keyword results?"
    a: "Yes. Each vector query accepts a weight. The default is 1.0, a value such as 0.5 reduces its influence in RRF and 2.0 increases it. Test weights against real queries before you change them in production."
  - q: "Why does my hybrid query return fewer text matches than expected?"
    a: "Full-text search stops after 1,000 matches, and the text side of a hybrid query uses maxTextRecallSize with a default of 1,000. Without paging, the unified result set returns the top 50 matches. Raise top or use paging if you need more."
  - q: "Does sorting with orderby work in a hybrid query?"
    a: "It works, but it replaces relevance ranking. Microsoft Learn advises omitting orderby if you want BM25 relevance and vector similarity to decide the order. Use filters to narrow results instead of sorting."
  - q: "Is hybrid search the right retrieval for a RAG app?"
    a: "In most cases, yes. Microsoft states that hybrid retrieval with semantic ranker gives significant relevance benefits in benchmark tests. Natural-language questions benefit from vectors, while product codes and error numbers benefit from keyword matching."
---

Azure AI Search hybrid search runs a keyword (full-text) query and a vector query in the same request, then merges both result lists with Reciprocal Rank Fusion into one ranking. Use it when users type natural questions but also search for exact terms such as error codes, product IDs or clause numbers. For most RAG and app search scenarios, hybrid is the safer default.

This article compares keyword, vector and hybrid search, shows where each mode fails, explains how Azure AI Search merges the results and gives practical rules for setting up a first hybrid index.

## Keyword vs vector vs hybrid search: what is the difference?

Keyword search matches words, vector search matches meaning, and hybrid search does both in one query.

| Mode | How it matches | Ranking | Strong at | Weak at |
|---|---|---|---|---|
| Keyword (full-text) | Terms in an inverted index after lexical analysis | BM25 (`@search.score`, no upper limit) | Exact IDs, error codes, names, legal clauses | Synonyms and different wording |
| Vector | Similarity between query and document embeddings | k nearest neighbors (HNSW or exhaustive KNN) | Paraphrased questions, multilingual content | Exact strings that carry little meaning |
| Hybrid | Both in parallel | RRF over both lists, optional semantic ranker on top | Mixed query styles, RAG grounding | Needs vector fields and an embedding model |

Keyword search stores each searchable field as an inverted index: every term points to the documents that contain it. BM25 scores matches with term frequency, inverse document frequency and document length. A query like "laptop keeps freezing during video calls" misses an article titled "System hangs during Teams meetings", because the words differ.

Vector search converts text into embeddings, which are lists of numbers that place similar meanings close together. It finds that article. The flip side: a query for a specific error code can return documents about related errors, because the code itself means little to an embedding model.

### Hybrid vs vector search: which should you use?

- **Vector search alone** fits when queries are natural-language questions and you want conceptually similar results, even without keyword matches.
- **Keyword search alone** fits when users search for product codes, specialized jargon, dates or people's names, and you have no embeddings. Microsoft Learn notes that these queries perform better with keyword search because it finds exact matches.
- **Hybrid search** fits when both query styles occur, which is the normal case in RAG and app search. It needs both searchable text fields and vector fields in the index. Microsoft reports that hybrid retrieval with semantic ranker gives significant relevance benefits in benchmark tests.

## How does hybrid search work in Azure AI Search?

A hybrid query is one request with a `search` parameter for the text query and a `vectorQueries` array for one or more vector queries. Azure AI Search runs both in parallel and returns a single result set.

Requirements for the index:

- At least one searchable plain-text field for the full-text part.
- At least one vector field with embeddings for the vector part.
- Optional filterable and facetable fields. Facets must use nonvector fields and account for both vector and text results. A filter runs before query execution by default (`preFilter`) or after it (`postFilter`), so test which mode works best for your queries.

Text-only client features such as autocomplete and suggestions don't work with vector queries. If you set `orderby`, explicit sorting overrides relevance, so leave it out when you want ranking by BM25 and similarity.

## How does Reciprocal Rank Fusion (RRF) merge results?

RRF scores each document by its position in each result list, not by the raw scores. The formula is `1/(rank + k)`, where `rank` is the position and `k` is a constant. Microsoft notes that the algorithm performs best with a small value for `k`, such as 60. The engine sums these values across all lists.

A document that ranks well in both the keyword and the vector list ends up on top. This matters because BM25 scores have no upper limit while vector similarity scores sit in a fixed range, so you can't simply add them. RRF sidesteps that by working with ranks.

Three details are worth knowing:

- The RRF constant `k` is separate from the `k` in a vector query, which sets how many nearest neighbors return.
- Each vector query can carry a weight (default 1.0) that raises or lowers its influence.
- RRF runs whenever more than one query executes. One text query plus one vector query is two executions.

Without paging, a hybrid query returns the top 50 matches of the unified set. Full-text search stops collecting after 1,000 matches.

## Should you add the semantic ranker to hybrid search?

Add it when answer quality matters more than latency, for example in RAG apps. The semantic ranker runs after RRF and reranks the top 50 results with language models adapted from Bing.

It returns `@search.rerankerScore` from 0 to 4 and can produce captions and answers, which are always verbatim text from your index. Microsoft recommends setting the vector query `k` to 50 when you combine vectors with the semantic ranker, because the ranker uses up to 50 matches as input.

Billing note: semantic ranker has a free plan with a monthly request allowance and a standard plan for usage beyond it. Queries with an empty search string (`search=*`) aren't charged.

My rule of thumb: start with hybrid plus semantic ranker as the baseline, then measure whether removing a layer hurts your results. Removing is easier to justify than adding.

## When is Azure AI Search the wrong tool?

When your data is already structured and users ask precise questions, a database query is simpler. Product tables in SQL or customer records with clean columns don't need an inverted index or embeddings.

Azure AI Search pays off for unstructured content: PDFs, Word files, support tickets, wiki pages and email. It also fits RAG, where it serves as the retrieval layer that finds the passages a language model then answers from. If you build agents in Microsoft Foundry, the [Foundry agent connection guide](https://www.m365.fm/community/u/mirko-p/blog/connect-foundry-agents-to-azure-ai-search-hybrid-retrieval/) shows how an agent queries such an index.

A naming note: Microsoft Learn now titles the service "Foundry IQ (Azure AI Search)". It is the same service: the indexes, indexers and query APIs described here are what Microsoft calls classic search. Agentic retrieval builds on that architecture by adding knowledge bases that orchestrate retrieval across multiple sources. See the [Foundry IQ entity page](https://www.m365.fm/entity/foundry-iq/) for that layer.

## How do you set up a first hybrid index?

The fastest path is the **Import data** wizard in the Azure portal. On the service's **Overview** page, select **Import data**, choose Azure Blob Storage, ADLS Gen2 or OneLake, then select **RAG**. The wizard chunks your documents, vectorizes them with an embedding model such as text-embedding-3-small or text-embedding-3-large, and builds the index and indexer.

Prerequisites from the quickstart:

- Basic tier or higher for managed identity support.
- Public network access on all resources, or the wizard fails.
- Roles: Search Service Contributor, Search Index Data Contributor and Search Index Data Reader for you, and Storage Blob Data Reader for the search service's managed identity.

Avoid Cohere-embed-v3 models for new indexes. Microsoft marks them as deprecated since November 15, 2026, with retirement on February 15, 2027.

My recommendation: before you tune anything, collect 20 to 30 real user queries, half natural language and half exact terms. Run them as keyword, vector and hybrid queries and compare the top five results. Use the `debug` parameter to see the subscores behind each ranking. That small test tells you more than any benchmark.

## Sources

- [Hybrid search overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview)
- [Relevance scoring in hybrid search using RRF (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking)
- [Vector search overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/vector-search-overview)
- [Relevance in keyword search, BM25 (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/index-similarity-and-scoring)
- [Full-text search and inverted indexes (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/search-lucene-query-architecture)
- [Semantic ranker overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/semantic-search-overview)
- [Create a hybrid query (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/hybrid-search-how-to-query)
- [Create a vector query (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-query)
- [Quickstart: vector search in the Azure portal (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/search-get-started-portal-import-vectors)
- [What is Foundry IQ (Azure AI Search)? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/search-what-is-azure-search)
