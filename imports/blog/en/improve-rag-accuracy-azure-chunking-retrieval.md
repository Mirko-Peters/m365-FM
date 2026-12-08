---
title: "Improve RAG Accuracy on Azure: Chunking, Filters, Evaluation"
summary: "Improve RAG accuracy on Azure by fixing the pipeline, not the model: structure-aware chunking, metadata filters, hybrid search, citations and evaluators."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [rag, foundry-iq, azure-ai-search, hybrid-search, embeddings, microsoft-foundry]
video: cs9L8iVzcPY
video_title: "RAG Explained: How to Build an Accurate AI Knowledge Pipeline"
video_date: 2026-11-20
keypoints:
  - "Most wrong RAG answers start in retrieval. Microsoft points to chunking, embedding model quality and search configuration first."
  - "Microsoft's starting point for chunking is 512 tokens (about 2,000 characters) with 25% overlap, then tuning against your own documents."
  - "Vector fields aren't filterable. Filters run on filterable nonvector fields such as version, owner or effective date in the same index."
  - "Hybrid search runs keyword and vector queries in parallel and merges them with Reciprocal Rank Fusion. Semantic ranking is an optional reranker."
  - "Microsoft Foundry has separate evaluators for retrieval (Retrieval, Document Retrieval) and for answers (Groundedness, Relevance)."
  - "Fixing a source document and reindexing changes the next answer. No retraining is involved."
faq:
  - q: "How many chunks should I send to the model per question?"
    a: "There is no fixed number. When neither `k` nor `top` is set, a vector query in Azure AI Search returns 50 results by default, which is usually too much for a prompt. Start with a small top value, check with the Retrieval evaluator whether the answer is in those chunks, and raise it only if relevant passages are missing."
  - q: "Should I use a minimum similarity threshold to drop weak matches?"
    a: "Only for pure single-vector queries. The threshold parameter is a preview feature, and Microsoft notes that hybrid queries aren't suited to minimum thresholds because RRF score ranges are small and volatile. For hybrid queries, rely on filters, semantic ranking and a smaller top value instead."
  - q: "Do I have to rebuild the whole index when one policy changes?"
    a: "No. Update or replace the affected documents and their chunks, and the next query uses the new content. Keeping a version or effective-date field on every chunk also lets you filter out superseded revisions while old copies still exist."
  - q: "Is fine-tuning a better way to get accurate answers on internal policies?"
    a: "Usually not. Microsoft's guidance is to use RAG for private or frequently changing data and fine-tuning to change model behavior, style or task performance. With RAG, the answer can also cite the passage it came from."
---

To improve RAG accuracy on Azure, fix the retrieval pipeline before you touch the model. Split documents along their structure, tag every chunk with version and owner metadata, filter on it, use hybrid search with semantic ranking, require citations, and measure retrieval and answers separately with Microsoft Foundry evaluators. Most wrong answers come from the wrong chunks.

RAG accuracy has two parts: whether retrieval finds the right passages, and whether the answer stays grounded in them. Each step below improves one of the two.

## Why does my RAG pipeline return wrong answers?

A RAG answer can only be as good as the passages it receives. Microsoft's Foundry guidance says that when an index doesn't return relevant passages, you should review the chunking strategy, embedding model quality and search configuration (keyword, semantic or hybrid).

The typical failure looks harmless. A policy exists in three PDFs: one stale, one on a file share, one correct. Retrieval returns the stale one, the model writes a fluent answer, and nobody notices until tickets pile up.

| Symptom | Likely cause | Fix |
|---|---|---|
| Answer mixes two topics | Chunks too large | Smaller chunks, split on headings |
| Answer misses a step or condition | Chunks too small, no overlap | Larger chunks or more overlap |
| Old revision quoted | No version metadata | Version and effective-date fields plus filter |
| Product code or ID not found | Vector-only search | Hybrid search |
| Confident answer without a source | No grounding rules | Required citations and an "I don't know" instruction |
| Quality drops after content changes | No evaluation loop | Scheduled evaluation runs with a fixed question set |

My rule of thumb: when an answer is wrong, look at the retrieved chunks first. If the right passage isn't there, no prompt will save it.

## What chunk size and chunking strategy work best for RAG?

Chunking splits large documents so each part can match a question on its own. Embedding models also have input limits. For text-embedding-3-small, Microsoft gives 8,191 tokens, or roughly 6,000 words.

Microsoft's starting point is a chunk size of 512 tokens (about 2,000 characters) with 25% overlap, which equals 128 tokens. For the Text Split skill, Microsoft's suggested character-based starting values are `maximumPageLength` 2000 and `pageOverlapLength` 500, and the overlap must be less than half the page length. Token-based splitting in that skill is only available in a preview API version.

For policies and SOPs, structure matters more than size:

- **Semantic chunking** with the Azure Content Understanding skill splits by meaning and outputs markdown. It's generally available in Search REST API `2026-10-01`.
- **Variable chunks by sentence** keep passages intact when documents are dense.
- **Custom skills** cover anything special, such as keeping a numbered procedure together.

My recommendation: chunk SOPs by heading and step, keep warnings and preconditions in the same chunk as the step they apply to, and never split a table row from its header. Microsoft's own sample shows how much the settings matter: without overlap, the same 200-page PDF produced 34 chunks at 5,000 characters and 172 chunks at 1,000.

## Which metadata and filters improve RAG accuracy?

Metadata lets retrieval exclude wrong documents before ranking. Vector fields themselves aren't filterable. Filters run on `filterable` nonvector fields, string or numeric, in the same index, and narrow the documents considered for vector search.

Useful fields to add to every chunk:

- **Version or revision** and **effective date**, so superseded rules drop out.
- **Owner or department**, so a security baseline comes from security.
- **Source system** and **sensitivity**, for scoping and access.
- **Title and URL**, which Microsoft names as examples of fields that improve citation quality.

For vector queries, `preFilter` is the default for indexes created after about October 15, 2023, and Microsoft recommends it for all scenarios, especially when recall is critical or filters are selective. Older indexes default to `postFilter` and must be recreated to use `preFilter`.

Filters also enforce security. Microsoft's guidance is to apply access control at retrieval time. With Foundry IQ as the data source, you can use document-level access control with security filters, so users only get answers from content they're allowed to see.

## Should you use hybrid search and semantic ranking for RAG?

Yes, as the default. [Hybrid search](https://www.m365.fm/entity/hybrid-search/) sends one request with a text query and a vector query, runs BM25 full-text and vector search in parallel, and merges the results with Reciprocal Rank Fusion. Keyword search catches exact codes and names; vector search with [embeddings](https://www.m365.fm/entity/embeddings/) catches paraphrases.

Semantic ranking is an optional second pass that re-scores results by meaning. Microsoft recommends setting `k` to 50 when you use it, so the ranker has enough input. Scoring profiles can boost specific fields or criteria on top of that.

Be careful with the preview `threshold` parameter. It drops vector matches below a minimum score, but Microsoft says hybrid queries aren't suited to minimum thresholds because RRF score ranges are small and volatile. The hands-on wiring for agents is in [connect Foundry agents to Azure AI Search with hybrid retrieval](https://www.m365.fm/community/u/mirko-p/blog/connect-foundry-agents-to-azure-ai-search-hybrid-retrieval/).

## How do you make the model cite sources and say "I don't know"?

Through the system message and the output contract. Microsoft advises enabling citations and using clear system messages that tell the model to stick to retrieved content.

My recommendation for the instructions:

1. Answer only from the provided passages.
2. Cite the title and URL of every passage you use.
3. If the passages don't contain the answer, say so and don't guess.
4. Keep answers short, and render step-by-step content as a checklist.

Log which chunks each answer used. A rising "I don't know" rate on one topic points to a missing or badly chunked document.

Treat retrieved text as untrusted input. Microsoft's guidance is that the system message and application logic should reduce the risk of prompt injection from documents and retrieved passages. [Prompt Shields in Foundry guardrails](https://www.m365.fm/community/u/mirko-p/blog/foundry-guardrails-prompt-shields-block-prompt-injection/) add a second layer.

## How do you measure RAG accuracy in Microsoft Foundry?

Measure retrieval and answers separately, because they fail for different reasons. Microsoft Foundry provides RAG evaluators in two groups:

- **Retrieval** scores how relevant the retrieved chunks are to the query on a 1 to 5 scale, with a default pass threshold of 3. It needs no ground truth.
- **Document Retrieval** compares results with query relevance labels (ground truth) and reports metrics such as NDCG, XDCG, Fidelity and Holes.
- **Groundedness** checks that the answer doesn't go beyond the context. Groundedness Pro (preview) is a stricter true/false check.
- **Relevance** checks whether the answer addresses the question. **Response Completeness** (preview) checks whether the answer misses information from a ground-truth answer.

A practical test set: build 30 to 50 real questions from service desk tickets, including a few your data can't answer, and rerun it after every chunking, filter or index change. If Retrieval drops, fix the index. If Retrieval is fine but Groundedness drops, fix the prompt.

## Sources

- [Chunk large documents for RAG and vector search in Foundry IQ (Microsoft Learn)](https://learn.microsoft.com/azure/search/vector-search-how-to-chunk-documents)
- [Hybrid search using vectors and full-text search (Microsoft Learn)](https://learn.microsoft.com/azure/search/hybrid-search-overview)
- [Filters in vector queries (Microsoft Learn)](https://learn.microsoft.com/azure/search/vector-search-filters)
- [Create a vector query (Microsoft Learn)](https://learn.microsoft.com/azure/search/vector-search-how-to-query)
- [Retrieval-augmented generation in Foundry IQ (Microsoft Learn)](https://learn.microsoft.com/azure/search/retrieval-augmented-generation-overview)
- [Retrieval augmented generation in Microsoft Foundry (Microsoft Learn)](https://learn.microsoft.com/azure/foundry/concepts/retrieval-augmented-generation)
- [RAG evaluators in Microsoft Foundry (Microsoft Learn)](https://learn.microsoft.com/azure/foundry/concepts/evaluation-evaluators/rag-evaluators)
