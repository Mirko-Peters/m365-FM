---
title: "Azure AI Search Semantic Ranker: Set It Up to Ground RAG"
summary: "Azure AI Search semantic ranker reorders the top 50 hybrid results by meaning, so RAG gets better grounding data. How to enable, configure and query it."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [azure-ai-search, hybrid-search, rag, ai-hallucination, foundry-iq]
video: rQP0f_D_TUU
video_title: "Stop AI Hallucinations: Grounding RAG with Azure AI Search"
video_date: 2026-10-28
keypoints:
  - "Semantic ranker in Azure AI Search, now documented as Foundry IQ (Azure AI Search), reranks only the top 50 results of a text or hybrid query."
  - "Semantic ranker can't search the whole index again. If the right chunk is not in the first 50 results, reranking can't bring it back."
  - "The @search.rerankerScore runs from 4 (highly relevant, answers the question completely) down to 0 (irrelevant)."
  - "All search services start on the free semantic ranker plan. The Standard pay-as-you-go plan requires the Basic tier or higher."
  - "A semantic configuration allows one title field and any number of content and keyword fields, listed in priority order because lower fields can be truncated."
  - "Captions and answers from semantic ranker are verbatim text from your index. No generative model writes them."
  - "The Foundry groundedness evaluator scores answers from 1 to 5 against the retrieved context, with a default pass threshold of 3."
faq:
  - q: "Does semantic ranker work with vector-only queries?"
    a: "Yes, if the documents also contain string fields and the vector query has a text representation in the document. Use the semanticQuery parameter for that, because queryType=semantic covers plain text and hybrid queries."
  - q: "Why do my semantic queries return no rerankerScore or captions?"
    a: "Microsoft says missing @search.rerankerScore, captions or answers usually means the query is misconfigured. Check that the semantic configuration exists in the index and is named in the query, that the search string is not empty or *, and that the request has no orderby clause, which returns an HTTP 400 error with semantic ranking."
  - q: "What does the CapacityOverloaded message mean?"
    a: "The service throttles semantic ranking when request volume is too high and reports it with a Partial Content status and a semanticPartialResponseReason of CapacityOverloaded. Microsoft says to expect up to 10 concurrent semantic queries per replica and to file a support ticket if you need sustained throughput near or above that level."
  - q: "Do I still need a semantic configuration with agentic retrieval?"
    a: "Not always. From REST API 2026-05-01-preview, supported agentic retrieval knowledge base flows don't need an explicit semantic configuration, and knowledge sources that create an index generate one for you. Classic semantic queries and older API versions still need it."
  - q: "Is semantic ranker charged for every query?"
    a: "No. It is charged when queryType is semantic and the search string isn't empty, so search=* is not billed. Requests inside the monthly free allowance cost nothing. On the free plan, requests after the allowance return a billing error instead of a charge."
---

Azure AI Search semantic ranker reorders the top 50 results of a keyword or hybrid query by meaning, so the passages you hand to the language model are the ones that actually answer the question. To use it for RAG grounding, enable a semantic ranker plan, add a semantic configuration to your index and send hybrid queries with `queryType=semantic`.

Hallucinations in a RAG app usually start in retrieval, not in the model. If the wrong chunk lands in the prompt, the model writes a confident answer around it. This guide covers the setup steps, the limits that decide whether reranking helps, and how to prove that answers stay grounded.

## What is the Azure AI Search semantic ranker?

Semantic ranker is a second ranking pass that rescores results with multilingual deep learning models adapted from Microsoft Bing. It runs after BM25 (keyword) or Reciprocal Rank Fusion (hybrid) has produced a result list.

Microsoft now documents the service as Foundry IQ (Azure AI Search). The feature is the same: it adds a `@search.rerankerScore` per document, plus optional captions and answers. Three facts shape how you use it:

- Only the top 50 results go into semantic ranking, even when the query matches more.
- It reorders that list. It can't rerun the query over the entire index.
- Captions and answers are verbatim text from your index. No generative model composes them.

That last point matters for grounding. Semantic ranker never invents content, so it can't hallucinate. It can only change the order.

## How does semantic ranker reduce AI hallucinations in RAG?

It pushes the chunks that answer the question to the top, so a short context window holds evidence instead of near-misses. Microsoft describes classic RAG in Foundry IQ as "an approach using hybrid search and semantic ranking" and recommends hybrid queries for maximum recall.

The order of operations is the key:

| Stage | What it does | What it can't do |
|---|---|---|
| Keyword (BM25) | Finds exact terms, codes, names | Match paraphrases |
| Vector | Finds similar meaning via embeddings | Match exact IDs reliably |
| Hybrid (RRF) | Merges both lists by rank | Judge which result answers the question |
| Semantic ranker | Rescores the top 50 merged results by meaning | Find documents outside those 50 |
| LLM | Writes the answer from the passages it gets | Know what retrieval missed |

My rule of thumb: semantic ranker fixes ordering problems, not recall problems. If the correct chunk is missing from the first 50 results, look at chunking, fields and filters first. The [hybrid search](https://www.m365.fm/entity/hybrid-search/) entity page explains the recall side.

## How do you enable semantic ranker in Azure AI Search?

Every search service starts on the free plan, which gives a monthly free request allowance. After the allowance is used, semantic requests on the free plan return a billing error.

To switch to pay-as-you-go:

1. Open the search service in the Azure portal and check on **Overview** that the tier is Basic or higher.
2. Go to **Settings** > **Premium features**.
3. Under **Semantic ranker**, choose **Select plan** on the **Standard** card.

The plan applies to the whole service and all its indexes. The free plan is available on all tiers. The Standard plan requires Basic or higher. Your service must also be in a region that supports semantic ranker. You need Owner or Contributor access to change the plan.

## How do you add a semantic configuration for RAG?

A semantic configuration tells the ranker which string fields to read. In the portal, open the index, select **Semantic configurations** > **Add semantic configuration**, pick the fields, then save the configuration and save the index again. No rebuild is needed.

Field rules from Microsoft:

- **Title field:** one only, ideally under 25 words. Leave it blank if you have nothing suitable.
- **Content fields:** natural-language text such as the chunk body. List them in priority order.
- **Keyword fields:** tags or categories.
- Fields must be `searchable` and `retrievable` strings (`Edm.String`, `Collection(Edm.String)` or string subfields of complex types).
- Up to 100 semantic configurations per index.

The model accepts up to 2,000 tokens per document input, with 128 tokens each for title and keywords. Lower-priority fields get truncated first. For RAG, that means your chunk text field belongs at the top of the content list, and metadata fields further down.

My recommendation: keep RAG chunks short enough that the important text fits in the content budget. A long chunk with the answer at the end is exactly where reranking loses.

### Semantic ranker limits at a glance

| Limit | Value |
|---|---|
| Results reranked per query | Top 50 |
| Input per document | Up to 2,000 tokens |
| Title and keyword fields | 128 tokens each |
| Title fields per configuration | One |
| Semantic configurations per index | Up to 100 |
| `@search.rerankerScore` range | 0 (irrelevant) to 4 (answers completely) |
| Concurrent semantic queries | Expect up to 10 per replica |
| Pay-as-you-go (Standard) plan | Basic tier or higher |

## How do you query hybrid search with semantic ranking?

Send a hybrid request (text plus vector query) with `queryType` set to `semantic` and name your configuration. Microsoft's portal example shows the text part of such a request:

```json
{
  "search": "funky or interesting hotel with good food on site",
  "queryType": "semantic",
  "semanticConfiguration": "my-semantic-config",
  "captions": "extractive|highlight-true",
  "answers": "extractive|count-3"
}
```

### Why does a semantic query return no scores or an error?

Three causes explain most failed semantic queries:

- **Empty search string or `search=*`:** there is nothing to measure, so no reranking happens.
- **`orderby` clause:** returns HTTP 400 with semantic ranking.
- **Too much volume:** the service throttles and reports `CapacityOverloaded`. Microsoft says to expect up to 10 concurrent semantic queries per replica.

### Which rerankerScore should you send to the model?

The score runs from 4 to 0: 4 means the passage answers the question completely, 2 means a partial answer, 0 means irrelevant. Microsoft warns that distributions vary slightly and advises against overly fine custom thresholds.

My own rule of thumb, not a Microsoft value: start by dropping passages below about 2 before building the prompt, then tune that cut against your evaluation results. If nothing passes, let the app say it found no source instead of letting the model guess.

## How do you check that RAG answers are grounded?

Use the RAG evaluators in Microsoft Foundry and measure retrieval and answers separately. The groundedness evaluator checks how well a response matches the given context without fabricated content. It scores from 1 to 5 with a default pass threshold of 3.

Other evaluators help locate the failure. Retrieval rates how relevant the retrieved chunks are to the query. Document Retrieval compares results against ground-truth labels with metrics such as NDCG and Fidelity. Groundedness Pro (preview) uses Azure AI Content Safety for a strict true/false check.

If retrieval scores are low, fix the index and queries. If retrieval is good but groundedness fails, fix the prompt and the output format. For wiring this into an agent, see [connect Foundry agents to Azure AI Search with hybrid retrieval](https://www.m365.fm/community/u/mirko-p/blog/connect-foundry-agents-to-azure-ai-search-hybrid-retrieval/) and [trace Foundry agents in Application Insights](https://www.m365.fm/community/u/mirko-p/blog/trace-foundry-agents-application-insights-tokens-latency/). More background on the service: [Azure AI Search](https://www.m365.fm/entity/azure-ai-search/) and [AI hallucination](https://www.m365.fm/entity/ai-hallucination/).

## Sources

- [Semantic ranking in Foundry IQ (Azure AI Search) (Microsoft Learn)](https://learn.microsoft.com/azure/search/semantic-search-overview)
- [Configure semantic ranker in a search index (Microsoft Learn)](https://learn.microsoft.com/azure/search/semantic-how-to-configure)
- [Enable or disable semantic ranker (Microsoft Learn)](https://learn.microsoft.com/azure/search/semantic-how-to-enable-disable)
- [Add semantic ranking to queries (Microsoft Learn)](https://learn.microsoft.com/azure/search/semantic-how-to-query-request)
- [Relevance scoring in hybrid search using RRF (Microsoft Learn)](https://learn.microsoft.com/azure/search/hybrid-search-ranking)
- [RAG in Foundry IQ (Azure AI Search) (Microsoft Learn)](https://learn.microsoft.com/azure/search/retrieval-augmented-generation-overview)
- [Retrieval-augmented generation (RAG) evaluators (Microsoft Learn)](https://learn.microsoft.com/azure/ai-foundry/concepts/evaluation-evaluators/rag-evaluators)
