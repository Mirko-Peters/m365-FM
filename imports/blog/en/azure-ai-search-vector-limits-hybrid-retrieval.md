---
title: "Azure AI Search Vector Limits: What Breaks Hybrid Retrieval"
summary: "Azure AI Search vector limits decide when hybrid retrieval fails: vector quota per partition, 4,096 dimensions, 10 fields per query and semantic ranker queues."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [azure-ai-search, vector-search, hybrid-search, foundry-iq, rag]
video: S8YM7YYq7QI
video_title: "Azure AI Search: Keyword vs Vector vs Hybrid Retrieval"
video_date: 2026-11-23
keypoints:
  - "Vector index size limits in Azure AI Search are hard limits per partition. Indexing that exceeds them fails instead of slowing down."
  - "Vector quota depends on tier and service creation date. Services created after May 17, 2024 get the highest limits, and some older services can be upgraded."
  - "Only HNSW vector fields count against vector quota. Exhaustive KNN fields are loaded into memory in pages and don't consume it."
  - "A vector field can have at most 4,096 dimensions, and a single vector query can target at most 10 vector fields."
  - "Semantic ranker reranks only the top 50 results of the first pass. It can reorder that shortlist but never find documents that weren't retrieved."
  - "Semantic ranker has a per-search-unit concurrency and queue limit. When the queue is full, extra requests are rejected and must be retried."
  - "A hybrid query returns the top 50 fused matches by default, and the text side stops collecting after 1,000 matches."
faq:
  - q: "How do I see how much vector quota my index uses?"
    a: "In the Azure portal, open the search service Overview page and select the Usage tab for service-level vector quota and vector index size. For per-index values go to Search management > Indexes. Microsoft notes the portal pages refresh every few minutes, so a just-finished load may not show immediately."
  - q: "Do deleted documents still count against vector quota?"
    a: "Yes, for a while. When a document with a vector field is deleted or updated, the old entry is marked as deleted and skipped in queries, but it still takes space until it is cleaned up. Microsoft's size estimate therefore multiplies raw size by a deleted-documents ratio, so frequent re-indexing needs extra headroom."
  - q: "Can I raise the semantic ranker concurrency limit?"
    a: "The simplest way is to add search units, because the limit applies per search unit on dedicated tiers. Microsoft also states that the limits depend on regional capacity and that you can ask Microsoft support for an increase."
  - q: "Is the free tier enough to test hybrid retrieval?"
    a: "For learning, yes. The free tier gives you one service per subscription with 50 MB of storage and three indexes. It runs on shared hardware, can't be scaled up, and Microsoft may delete a free service after long inactivity, so don't build anything on it that you need to keep."
---

Azure AI Search vector limits are the caps that stop hybrid retrieval from scaling: vector index size per partition, 4,096 dimensions per vector field, 10 vector fields per query, and a semantic ranker that only reranks the top 50 results with a small per-unit queue. Vector quota is a hard limit, so indexing fails when you exceed it.

Hybrid search itself is easy to switch on. The trouble starts when the index grows, when the embedding model changes, or when real users arrive at the same time. This guide lists the limits Microsoft documents and what each one means in practice. If you still need the basics of keyword, vector and hybrid search, start with the [hybrid-search entity](https://www.m365.fm/entity/hybrid-search/).

A naming note: many Microsoft Learn pages now title the service "Foundry IQ (Azure AI Search)", while others still say Azure AI Search. The URLs, APIs and limits below are the same service.

## Which Azure AI Search vector limits matter most?

The limits that hit hybrid retrieval first are vector quota, field dimensions and semantic ranker concurrency. Index count and document size rarely bite before them.

| Limit | Value | What happens when you hit it |
|---|---|---|
| Vector index size | Per partition for services created after May 17, 2024: 5 GB (Basic), 35 GB (S1), 150 GB (S2, L1), 300 GB (S3, L2); lower in four regions | Indexing fails |
| Dimensions per vector field | 4,096 | Larger embeddings need a model with fewer dimensions |
| Vector fields per vector query | 10 | Split the query or merge fields |
| Semantic ranker input | Top 50 results of the first pass | Documents below 50 are never reranked |
| Semantic ranker concurrency | 2 (Basic), 3 (S1), 4 (S2 and higher) per search unit | Queue fills, then requests are rejected |
| Semantic ranker queue | 4 (Basic), 6 (S1), 8 (S2 and higher) per search unit | Extra requests must be retried |
| Text recall in hybrid queries | 1,000 matches by default (`maxTextRecallSize`, preview) | Text side stops looking for more |
| Free tier storage | 50 MB, 3 indexes | No scale-up possible |

My rule of thumb: check vector quota before you pick an embedding model, and check semantic ranker concurrency before you go live. Those two cause most surprises.

## How big can a vector index get in Azure AI Search?

Vector index size is set per partition and depends on tier and service creation date. A service created after May 17, 2024 gets 5 GB per partition on Basic, 35 GB on S1, 150 GB on S2 and 300 GB on S3. L1 gets 150 GB and L2 gets 300 GB.

Services created before July 1, 2023 have much lower limits, for example 1 GB per partition on S1. Microsoft says some older services in supported regions can be upgraded to the higher limits. Four regions (Israel Central, Qatar Central, Spain Central, South India) currently stay on the July 2023 to April 2024 limits, for example 3 GB per partition on S1. The serverless option caps vector index size at 3 GB per index.

Adding partitions raises total vector quota, because the quota is enforced per partition.

### What counts toward vector quota?

Only vector fields that use the HNSW algorithm count, because they must stay in memory during queries. Fields that use exhaustive KNN are loaded in pages and don't consume vector quota.

Microsoft's size estimate has three parts: raw size (documents × dimensions × bytes per data type), HNSW overhead of roughly 1% to 20% for uncompressed float32 vectors, and space held by deleted or updated documents.

## How do you reduce vector index size?

Use smaller data types, quantization and fewer stored copies of vectors. These are the levers Microsoft lists for lowering vector and storage quota consumption.

- **Narrower types:** `Edm.Single` uses 4 bytes per dimension, `Edm.Half` and `Edm.Int16` use 2, `Edm.SByte` uses 1.
- **Scalar or binary quantization:** compresses vectors inside the index.
- **Eliminate redundant storage:** drop optional vector copies you never return in results.
- **Exhaustive KNN for small fields:** moves a field out of vector quota, at the cost of slower queries on large data.

Decide on data type and quantization before the first big load. Changing them later will most likely mean rebuilding the index and reloading the vectors.

## Why does the semantic ranker miss relevant documents?

Semantic ranker only sees the top 50 results from the first pass. If keyword and vector search together don't place a document in those 50, the ranker can't rescue it.

That is why Microsoft recommends setting the vector query `k` to 50 when you combine vectors with semantic ranker. The ranker reads up to 2,000 tokens per document, split into title, keywords and content, and scores each result from 0 to 4. Captions and answers are always verbatim text from your index.

The fix for misses is upstream: better chunking, better field mapping into the semantic configuration, and checking that the first pass retrieves the right passages. More background on getting retrieval right for agents is in [Connect Foundry agents to Azure AI Search with hybrid retrieval](https://www.m365.fm/community/u/mirko-p/blog/connect-foundry-agents-to-azure-ai-search-hybrid-retrieval/).

## Why are semantic ranker requests rejected under load?

Semantic ranker runs behind a queue with a fixed number of concurrent requests per search unit. When the queue is full, further requests are rejected and the client has to retry.

On S1 that is 3 concurrent requests and a queue of 6 per search unit. A chat app with many simultaneous users can reach that quickly. Microsoft names adding search units as the simplest way to raise throughput and says limits also depend on regional capacity.

Put retry with backoff in the client from day one, and load-test with realistic concurrency before launch. Also skip semantic ranker where it adds little. A filter-only request with an empty search string (`search=*`) isn't charged for semantic ranking, and a type-ahead box usually doesn't need it.

## Which hybrid query defaults should you change?

Change `top`, the vector `weight` and, if needed, the text recall size. The defaults are generous for search pages but not tuned for your users.

- **Result count:** a hybrid query returns the top 50 fused matches unless you set `top`. A chat app usually needs far fewer passages.
- **Text recall:** full-text search stops after 1,000 matches. `maxTextRecallSize` (preview, default 1,000, maximum 10,000) changes that, and Microsoft recommends a recent preview REST API version for it.
- **Vector weight:** each vector query has a `weight`, default 1.0, any positive number. Values above 1.0 make meaning count more in RRF, values below 1.0 less.
- **Sorting:** an explicit sort order overrides relevance, so omit it when you want RRF ranking.

Hybrid is a strong default, not a universal winner. Microsoft notes that product codes, jargon, dates and names often work better with keyword matching. Test with your real query log before changing weights. The [vector-search entity](https://www.m365.fm/entity/vector-search/) has more on the meaning half.

## Sources

- [Service limits for tiers and SKUs](https://learn.microsoft.com/en-us/azure/search/search-limits-quotas-capacity)
- [Vector index size and staying under limits](https://learn.microsoft.com/en-us/azure/search/vector-search-index-size)
- [Hybrid search overview](https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview)
- [Relevance scoring in hybrid search (RRF)](https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking)
- [Create a vector query](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-query)
- [Semantic ranking overview](https://learn.microsoft.com/en-us/azure/search/semantic-search-overview)
