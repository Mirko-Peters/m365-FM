# SEO metadata

| Field | Value |
|---|---|
| Meta title | Keyword vs Vector vs Hybrid Search in Azure AI Search (53 characters) |
| Meta description | When keyword, vector or hybrid search wins in Foundry IQ (Azure AI Search): BM25, embeddings, RRF, semantic ranker, tuning, limits and cost. (140 characters) |
| Slug | https://www.m365.fm/learn/course/ai-agent-engineering-professional/hybrid-search-azure-ai-search/ |
| Main keyword | keyword vs vector vs hybrid search Azure AI Search |
| Search intent | Decision and how-to: developers and architects who build search or RAG on Azure want to know which retrieval mode to use for which questions, how hybrid search ranks results, and how to tune and pay for it |
| Secondary keywords | hybrid search Azure AI Search, Reciprocal Rank Fusion, RRF k 60, BM25 vs vector search, semantic ranker, vector weight hybrid query, maxTextRecallSize, Foundry IQ hybrid search, vector quantization Azure, when to use vector search |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,209 (`wc -w`, H1 to end of conclusion, excluding the further reading line) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Azure AI Search keyword vs vector vs hybrid search when to use" and "Azure AI Search hybrid search overview Reciprocal Rank Fusion semantic ranker". The pages below were opened and read unless marked otherwise.

| Page | What it covers | Gaps |
|---|---|---|
| learn.microsoft.com "Hybrid search using vectors and full-text search in Foundry IQ" (updated November 17, 2026) | Definition, query structure, `k` and `top`, semantic ranker on top | No guidance on when keyword or vector alone is better; no numbers |
| learn.microsoft.com "Relevance scoring in hybrid search using RRF" (updated November 17, 2026) | RRF formula, score ranges, vector weights, debug | Explains the math, not the decision |
| learn.microsoft.com "Create a hybrid query" (updated November 9, 2026) | Request syntax, filter modes, preview parameters, tuning order | Reference style, no worked decision |
| Tech Community "Outperforming vector search with hybrid retrieval and reranking" (2023, updated 2024) | Benchmark numbers per query type and chunking | Older models; no current API or pricing |
| Microsoft Q&A thread and third-party pages on search modes (judged from search snippets, not opened in full) | Short answers or other products | No Azure-specific tuning, often outdated names |

**Gaps this article fills:** one decision table per query type, backed by Microsoft's numbers; plain explanations of BM25, embeddings, RRF and the semantic ranker with a worked RRF calculation; the knobs that matter (`k`, `top`, weight, `maxTextRecallSize`, filter modes) with current API status; storage, limits and cost as of December 2026; a testing method; and two worked examples. The full RAG pipeline (ingestion, permissions, prompt, evaluation) is in unit 5 and only referenced here.

---

# Keyword vs Vector vs Hybrid Search in Azure AI Search: Which Retrieval Mode to Use

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Keyword search (BM25) wins when users type exact identifiers such as part numbers, codes or names. Vector search wins when users describe what they mean in other words or another language. Hybrid search runs both in one request and merges them with Reciprocal Rank Fusion; with the semantic ranker on top it gave the best overall relevance in Microsoft's tests and is the default to start with for RAG and agents [1][4][7]. It is a strong default, not a universal winner: for pure keyword queries, keyword search alone still scored highest [7].

> **Key takeaways**
> - Azure AI Search now appears as Foundry IQ (Azure AI Search). Endpoints and SDKs are unchanged [10].
> - BM25 ranks exact term matches and rewards rare terms. Vectors rank by closeness of meaning [4][5].
> - Hybrid search is one request with `search` and `vectorQueries`, run in parallel and fused with RRF using `1/(rank + k)` and k = 60 [1][2].
> - The semantic ranker reranks only the top 50 results. It cannot find what the first pass missed [6].
> - Microsoft's benchmark: keyword 40.6, vector 43.8, hybrid 48.4, hybrid plus semantic ranker 60.1 (NDCG@3) [7].
> - Vector queries cost nothing extra in the search service, but vector storage counts against tier limits; embeddings and semantic ranking cost extra (as of December 2026) [5][8][9].
> - Test with your own queries, sorted by query type, before you pick a mode.

> **About this unit:** This is unit 6 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The course is for developers and architects who build agents. This unit explains the retrieval modes behind every grounded agent. The previous unit builds a [RAG pipeline on Azure](https://www.m365.fm/learn/course/ai-agent-engineering-professional/rag-pipeline-azure/). The next unit covers the [Agent Framework and Semantic Kernel](https://www.m365.fm/learn/course/ai-agent-engineering-professional/microsoft-agent-framework-semantic-kernel/).

## Why the retrieval mode decides answer quality

An agent that answers from your documents is only as good as the passages it gets. The first video of this unit says it plainly: a language model does not know your files, it answers from the text you hand it, and that text comes from search. "If search fails, the answer is wrong, no matter how smart the model is."

Search has always been two skills. One matches the exact words a user types. The other matches what the user means. Most tools did only one. That gap explains familiar failures: a search box finds part number XC-4471 instantly but finds nothing for "time off" because the policy page says "vacation".

Foundry IQ (Azure AI Search) can do both, separately or together. Microsoft's relevance overview puts it this way: "Using keyword and vector search together offsets the weaknesses of each approach as a standalone solution" [4]. This unit explains each mode, how they are combined, and when to use which.

A note on names: in November 2026 Microsoft renamed the display name to "Foundry IQ (Azure AI Search)". Resource types, endpoints (`https://{service-name}.search.windows.net`), SDKs and role names keep their names, and no action is required [10]. Both videos of this unit still say "Azure AI Search", which is fine.

## Keyword search: BM25 and the inverted index

Keyword search, also called full-text search, starts at indexing time. Language analyzers split text into terms, remove stop words and reduce word forms to a common stem. The engine records which terms appear in which documents. That map is the inverted index, and it is why keyword search scans millions of documents in milliseconds.

At query time, results are ranked with BM25: "For text queries matching on tokenized strings, results are always initially ranked using the BM25 ranking algorithm" [4]. You do not need the formula to understand it. BM25 gives more weight to a term that appears often in a document and less weight to a term that appears almost everywhere. A rare code like `XC4471` lifts the right document to the top. A common word like "invoice" barely matters.

**Where keyword search is strong:**

- part numbers, SKUs, ticket IDs, error codes
- names of people, products, projects
- legal references and clause numbers
- exact phrases in quotes
- dates and versions

**Where it fails:** it only finds the words you typed. A search for "remote work policy" does not find a page titled "Telecommuting guidelines" because they share no terms. Synonym maps can bridge known terminology gaps [14], but you have to know the synonyms in advance.

BM25 scores have no upper limit [2]. Full-text search stops after 1,000 matches: "Once 1,000 matches are found, the search engine no longer looks for more" [2].

## Vector search: embeddings and nearest neighbors

Vector search turns text into a list of numbers, an embedding, produced by an embedding model. Texts with similar meaning land close together in that space. Microsoft's examples: "dog" and "canine" are "conceptually similar but linguistically distinct", "dog" in English and "hund" in German match, and so can the word "dog" and a picture of a dog with multimodal embeddings [5].

At indexing time, Azure AI Search places similar vectors close together and builds a vector index per vector field [5]. At query time, the query text is embedded with the same model and the engine returns the `k` nearest neighbors [5]. Ranking uses HNSW (fast, approximate) or exhaustive KNN (exact, slower) [4]. Microsoft suggests HNSW with an exhaustive KNN override at query time for comparison testing [4].

**Where vector search is strong:**

- natural-language questions ("how do I get my money back")
- paraphrases and synonyms you did not foresee
- cross-language search with multilingual embeddings [1][5]
- images and text in one space with multimodal embeddings [5]
- typos and loose wording

**Where it fails:** exact identifiers. In Microsoft's benchmark, vector-only search scored 11.7 NDCG@3 on pure keyword queries, against 79.2 for keyword search [7]. Two passages can also sit close in vector space without really answering the same question. Those near misses are what the reranking step is for.

**Two practical points beginners miss:**

1. The embedding model is a separate service with its own cost and rate limits. The search engine stores and compares vectors; the model creates them [5].
2. The query must be embedded with the same model as the content. Integrated vectorization handles this with a vectorizer on the field (unit 5 shows the setup).

Vector search itself "is available in all regions and on all tiers at no extra charge"; generating embeddings may incur charges from the model provider [5].

## Hybrid search: two queries, one ranked list

Hybrid search is "a single query request that includes both `search` and `vectorQueries` query parameters". It "runs full-text search and vector search in parallel" and "merges results from each query by using Reciprocal Rank Fusion (RRF)" [1]. Filters, facets, sorting, scoring profiles and the semantic ranker still work, because text and vector fields live side by side in the same index [1].

### How RRF merges the lists

RRF ignores the raw scores, which are not comparable (BM25 is unbounded, cosine similarity is 0.333 to 1.00). It uses ranks [2]:

1. Each query returns its own ranked list.
2. Each result gets a reciprocal rank score of `1/(rank + k)`. Microsoft notes the algorithm "performs best when you set `k` to a small value, such as 60". This `k` is a constant and has nothing to do with the `k` for nearest neighbors [2].
3. Scores for the same document are summed across lists.
4. Documents are sorted by the sum.

**Worked RRF example (k = 60):**

| Document | Rank in keyword list | Rank in vector list | RRF score |
|---|---|---|---|
| A: "Parental leave policy 2026" | 1 | 3 | 1/61 + 1/63 = 0.0323 |
| B: "Leave request form" | 2 | not found | 1/62 = 0.0161 |
| C: "Time off when your child is born" | not found | 1 | 1/61 = 0.0164 |

Document A wins because both methods found it. That is the whole idea: when two different methods point to the same passage, you can trust it more than either one alone. C, which only the vector side found, still beats B, so meaning-based matches are not lost.

Every parallel query adds to the fusion. Full text plus one vector query is 2 executions; full text plus two vector queries against five vector fields is 11 [2]. Hybrid scores are therefore small numbers, bounded by the number of fused queries [2]. Do not compare them with BM25 scores.

### What Microsoft measured

The best-known numbers come from Microsoft's 2023 benchmark, updated in 2024, on four customer datasets plus public BEIR and multilingual MIRACL sets [7]:

| Mode | NDCG@3, customer datasets [7] |
|---|---|
| Keyword (BM25) | 40.6 |
| Vector (ada-002 embeddings) | 43.8 |
| Hybrid (keyword + vector, RRF) | 48.4 |
| Hybrid + semantic ranker | 60.1 |

By query type, the pattern is clearer [7]:

| Query type | Keyword | Hybrid + semantic ranker |
|---|---|---|
| Pure keyword queries | 79.2 (best) | 66.9 |
| Low term overlap between query and document | 23.0 | 49.1 |
| Queries with misspellings | 28.8 | 54.6 |

The authors conclude that "Hybrid retrieval consistently brings out the best from both retrieval methods across query types" [7]. The Learn page today says the same without numbers: hybrid retrieval with semantic ranker "offers significant benefits in search relevance" [1]. These tests used older embedding models. Treat them as direction and confirm with your data.

## The second pass: semantic ranker

Merging two lists gives a better shortlist, not a perfect one. The semantic ranker is a second ranking pass (L2) that "applies machine reading comprehension to the textual content retrieved by L1 ranking" [4]. It uses multilingual models adapted from Bing and scores each result from 0 to 4 in `@search.rerankerScore` [6].

Three limits define what it can do:

- **Top 50 only.** "Even if results include more than 50 results, only the top 50 results progress to semantic ranking" [6]. It reorders the shortlist; it cannot rescue a document the first pass missed.
- **Text only.** It reads up to 2,000 tokens per document, with title and keywords capped at 128 tokens each [6]. Documents that are mostly numbers, or images without descriptions, give it little to work with.
- **No generation.** "Captions and answers are always verbatim text from your index" [6].

The name suggests it repeats the vector work, but it does something different: it reads query and passage together and judges how well the passage answers the question. A newer option, query rewrite (preview), can create up to 10 variants of the query to catch typos and missing synonyms [6].

Because it only sees 50 results, Microsoft's rule is: "Whenever you use semantic ranking with vectors, make sure `k` is set to 50" [3].

Agentic retrieval adds a third level (L3) on top: a model plans subqueries, each subquery can be keyword, vector or hybrid, and each is reranked with the semantic ranker [4][13]. Unit 5 covers when to use it.

## Decision table: which retrieval mode for which questions

| Your users mostly type | Start with | Why |
|---|---|---|
| Exact codes, part numbers, IDs | Keyword, or hybrid with low vector weight | BM25 beat every other mode on pure keyword queries [7] |
| Natural-language questions | Hybrid + semantic ranker | Best overall in Microsoft's tests [7] |
| Mixed: codes and questions | Hybrid + semantic ranker | RRF keeps exact matches high and adds meaning matches [2][7] |
| Questions in several languages over one corpus | Vector or hybrid with multilingual embeddings | Matches across languages without translation [1][5] |
| Images and text | Vector with multimodal embeddings | Text and images in one embedding space [5] |
| Similar items ("more like this") | Vector | Pure similarity, no query text needed [5] |
| Filter-only lists (all documents of type X) | Filter, no ranking | Filter-only queries are not ranked [4] |
| Autocomplete or suggestions | Keyword | Not supported for vector queries [1] |
| Complex, multi-part chat questions for an agent | Agentic retrieval (hybrid subqueries inside) | Query planning splits and reranks [13] |

The second video of this unit adds a sensible boundary: when the data is structured and the question is a lookup or aggregate ("all orders over 10,000 euros last month"), a database query is the right tool, not a search index.

## Build and tune a hybrid query

A minimal hybrid request with semantic ranking (REST `2026-10-01`) [1][3]:

```json
{
  "search": "parental leave after birth",
  "vectorQueries": [
    { "kind": "text", "text": "parental leave after birth",
      "fields": "contentVector", "k": 50 }
  ],
  "select": "title, content, url",
  "queryType": "semantic",
  "semanticConfiguration": "default",
  "captions": "extractive",
  "top": 10
}
```

The `"kind": "text"` form lets a vectorizer on the field embed the query string for you; without a vectorizer you send `"kind": "vector"` with the numbers [16]. Callers need the Search Index Data Reader role to query [3].

### The knobs that matter

| Parameter | What it does | Starting point | Status (December 2026) |
|---|---|---|---|
| `k` (per vector query) | Nearest neighbors returned by the vector side | 30 to 50; 50 with semantic ranker [3] | GA |
| `top` | Results in the response | 10 to 20 [3]; default 50 [2] | GA |
| `weight` (per vector query) | Multiplies the vector side in RRF; default 1.0 [2] | Leave at 1.0 until tests say otherwise | GA |
| `maxTextRecallSize` | BM25 results fed into RRF; default 1,000, max 10,000 [3] | Lower if vectors dominate; raise for large indexes | Preview |
| `countAndFacetMode` | Counts and facets over the full set or only retrieved results [3] | `countRetrievableResults` for chat apps | Preview |
| `vectorFilterMode` | `preFilter` (default), `postFilter`, `strictPostFilter` [3] | `preFilter`; test `postFilter` with semantic ranker [1] | `strictPostFilter` is preview |
| `exhaustive` | Exact KNN instead of HNSW for this query | `true` only for testing [4] | GA |
| `debug` | Shows subscores per method (`vector`, `semantic`, `all`) [2] | Use while tuning | Check API version |

Microsoft's tuning guidance from the hybrid query page, as of December 2026 [3]:

- "Start with `k` in the 30 to 50 range, `top` in the 10 to 20 range, and enable semantic ranking only when it improves measured relevance."
- "Don't start with maximum vector recall, large text recall, and semantic reranking in the same request."
- "Tune query and vector settings before you add replicas." Scale replicas only if throttling persists.

### Weighting the vector side

If your users type short, vague phrases rather than exact identifiers, raising the vector weight above 1.0 makes the engine trust meaning a little more. Weights below 1.0 reduce the vector influence [2]. The first video makes the right point: the default is an even split, and you change it only after you have seen real queries.

### Filters and security

Filters run on separate structures, so they combine with hybrid results [1]. Two details matter for agents:

- A targeted vector filter (`filterOverride`, preview) "fully overrides the global filter, including any filters used for security trimming" [3]. Do not use it on indexes where filters carry permissions.
- With document-level permissions, permission checks limit which documents are returned, but "they don't change the statistics used for BM25 relevance scoring" [15]. Term rarity is computed over the whole index, including documents the user cannot see.

## Prepare content so every mode works

All modes depend on what you index. Two preparation choices change retrieval quality more than any query parameter.

**Chunking.** One vector cannot hold the meaning of a long document that covers several topics; the details blur. Unit 5 shows Microsoft's numbers behind chunking. The starting point is 512 tokens with 25 percent overlap [12]. Picture an 80-page HR handbook: well chunked, a parental-leave question lands on the four paragraphs that cover it; badly chunked, it pulls a summary of the whole handbook.

**Fields.** Keep a searchable text field next to every vector field, a good title field for the semantic configuration, and filterable metadata. Vector fields are not filterable or facetable [3][5].

Unit 5, [RAG pipelines](https://www.m365.fm/learn/course/ai-agent-engineering-professional/rag-pipeline-azure/), walks through chunking skills, integrated vectorization and index design step by step.

## Storage, limits and cost (as of December 2026)

Vectors are large. A 3,072-dimension float32 vector takes about 12 KB per chunk before overhead. The limits you meet first [8]:

| Limit | Value |
|---|---|
| Dimensions per vector field | 4,096 |
| Fields in one vector query | 10 |
| Vector index size per partition (services created after May 17, 2024) | Basic 5 GB, S1 35 GB, S2 150 GB, S3 300 GB |
| Serverless vector size | 3 GB per index (about 30 percent of index storage) |
| Free tier | 50 MB storage, 3 indexes; may be deleted after long inactivity |
| Semantic ranker concurrency | For example 3 concurrent requests and a queue of 6 per search unit on S1; beyond that requests are rejected |

Vector index limits are hard limits: indexing that exceeds them fails [8]. To stay below them, Microsoft offers four options that combine [11]:

- **Scalar or binary quantization** compresses float vectors to int8 or bits "with no degradation of query performance", and supports reranking and oversampling [11].
- **Truncated dimensions** for MRL-capable `text-embedding-3` models [11].
- **Narrow types** such as float16 [11].
- **`stored: false`** for vectors you never return, which can cut per-field disk storage by up to 50 percent [11].

In Microsoft's sample, scalar quantization shrank vector size from 4.83 MB to 1.22 MB, and all options together cut total storage from 21.36 MB to 4.92 MB [11].

**Cost.** Keyword and vector queries are covered by the search service price. The meters that add up are [5][9]:

- the search service: Dedicated tiers per scale unit, or Serverless by compute units and storage. Serverless became GA in November 2026 [10], so the second video's statement that serverless is still in preview is outdated.
- embeddings, billed by the model provider at indexing and query time [5].
- semantic ranker: first 1,000 requests per month free, then per 1,000 requests [9]. Empty search strings (`search=*`) are not charged [6].

The pricing page showed no list prices for our region on December 4, 2026; use the Azure pricing calculator [9].

## How to test which mode wins for you

Do not choose a mode from a blog post, including this one. Measure.

1. **Collect 100 to 300 real queries** from logs, help desk tickets or user interviews.
2. **Tag each query by type:** exact identifier, natural question, mixed, misspelled, other language.
3. **Label the correct documents** for each query (one to three per query).
4. **Run four configurations** on the same index: keyword only, vector only, hybrid, hybrid plus semantic ranker.
5. **Compare per query type,** not only the average. Use recall at 10 or 50 for RAG (did the right chunk make it into the context?) and NDCG or precision at 3 for user-facing search.
6. **Turn on `debug`** for the losers to see whether the text or vector side failed [2].
7. **Tune one knob at a time:** chunk size, then `k`, then weight, then `maxTextRecallSize`.
8. **Check latency and cost** at expected load, including semantic ranker queueing [8].

The Document Retrieval evaluator in Microsoft Foundry computes NDCG and related metrics against ground truth; unit 4, [Foundry IQ and evaluations](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-evaluation/), shows how to run it.

## Worked example 1: a spare-parts and service portal

A machine builder runs a portal where technicians search 40,000 manuals and a parts catalog. Half the queries are part numbers ("KX-220 seal"), half are symptoms ("pump loses pressure after warm-up").

- **First attempt:** vector only. Symptom questions work well. Part numbers fail, because nearby vectors belong to other parts with similar descriptions. This matches the 11.7 vs 79.2 gap in Microsoft's data [7].
- **Second attempt:** hybrid with semantic ranker, `k` 50, `top` 10. Part numbers come back near the top because BM25 ranks them first and RRF keeps them high. Symptom queries improve further through reranking.
- **Tuning:** the team checks query logs and sees that technicians type many codes. They keep the vector weight at 1.0 rather than raising it, and add a synonym map for old and new part prefixes [14].
- **Cost check:** semantic ranking runs on every query. At 200,000 queries a month, the free 1,000 requests are a rounding error, so the team budgets semantic ranking per 1,000 requests [9] and skips it for queries that are a single code.

## Worked example 2: a multilingual HR agent

A company with staff in Germany, Poland and Spain wants one agent for HR questions. The policies exist mainly in English and German.

- Multilingual embeddings let a Polish question match an English policy without translation [1][5].
- Keyword search still matters for clause numbers and form names, so the team uses hybrid search with the right language analyzers on the text fields [14].
- Questions are often multi-part ("How much parental leave do I get and do I keep my company car?"). The team moves to agentic retrieval at `low` reasoning effort, which splits the question and runs hybrid subqueries [13]. Unit 5 covers that setup.

## Common mistakes

- **Assuming hybrid is better at everything.** On pure keyword queries, keyword search alone scored highest [7].
- **Using vector search for codes and IDs.** Exact identifiers have no useful meaning for an embedding model.
- **Comparing raw scores across modes.** BM25, cosine and RRF scores live on different scales [2].
- **Setting `k` below 50 with the semantic ranker.** It then reranks fewer candidates than it could [3].
- **Expecting the semantic ranker to find missing documents.** It only reorders the top 50 [6].
- **Turning everything on at once.** Maximum recall plus semantic ranking in every request costs latency and money [3].
- **Huge chunks or no chunks.** Long passages blur vector meaning [7][12].
- **Ignoring vector storage limits.** Indexing stops when the vector quota is reached [8].
- **Overriding security filters** with targeted vector filters [3].

## FAQ

### What is the difference between keyword, vector and hybrid search in Azure AI Search?

Keyword search ranks exact term matches with BM25. Vector search ranks by closeness of meaning using embeddings. Hybrid search runs both in one request and merges the results with Reciprocal Rank Fusion [1][4].

### When should I use vector search instead of keyword search?

When users describe things in their own words, use synonyms, make typos or search across languages. For part numbers, codes and names, keyword search is stronger [5][7].

### Is hybrid search always better?

No. It performed best overall in Microsoft's tests, but on pure keyword queries keyword search alone scored higher [7].

### How does Reciprocal Rank Fusion work?

Each result gets `1/(rank + 60)` per list, the scores are summed per document, and the documents are sorted by the sum. Documents found by both methods rise to the top [2].

### Does the semantic ranker replace vector search?

No. It reranks the top 50 results from keyword, vector or hybrid search with a reading-comprehension model. It does not search the whole index [6].

### How much does hybrid search cost?

Hybrid and vector queries are included in the search service price. You pay extra for embeddings and for semantic ranking beyond 1,000 free requests per month, as of December 2026 [5][9].

### What is the maximum vector size in Azure AI Search?

4,096 dimensions per vector field, with vector index size limits per partition that depend on the tier [8].

## Conclusion and next steps

Keyword search knows your exact words. Vector search knows what you mean. Hybrid search uses both and lets RRF reward the passages they agree on, and the semantic ranker polishes the shortlist. For RAG and agents, hybrid with semantic ranking is the right default. Keep keyword search for identifier lookups, use vector-only search for similarity and multimodal cases, and let your own query set decide the rest.

Next steps:

1. Pull 100 or more real queries and tag them by type.
2. Build one index with text and vector fields and a semantic configuration.
3. Compare keyword, vector, hybrid and hybrid plus semantic ranker per query type.
4. Tune `k`, weight and chunk size one at a time, then check storage and cost.
5. Continue with unit 7, [Agent Framework and Semantic Kernel](https://www.m365.fm/learn/course/ai-agent-engineering-professional/microsoft-agent-framework-semantic-kernel/), to call this retrieval from code.

All units are on the [AI Agent Engineering Professional course page](https://www.m365.fm/learn/course/ai-agent-engineering-professional/).

**Further reading on m365.fm:** Episodes: [Azure AI Search simply explained](https://www.m365.fm/show/episodes/azure-ai-search-simply-explained/), [Vector databases simply explained](https://www.m365.fm/show/episodes/vector-databases-simply-explained/), [The billion-vector problem: HNSW vs DiskANN in Azure AI Search](https://www.m365.fm/show/episodes/the-billion-vector-problem-hnsw-vs-diskann-in-azure-ai-search/) · Glossary: [Hybrid search](https://www.m365.fm/entity/hybrid-search/), [Vector search](https://www.m365.fm/entity/vector-search/), [Embeddings](https://www.m365.fm/entity/embeddings/), [Azure AI Search](https://www.m365.fm/entity/azure-ai-search/), [Hybrid RAG](https://www.m365.fm/entity/hybrid-rag/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

1. Hybrid search using vectors and full-text search in Foundry IQ (Azure AI Search) (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/hybrid-search-overview (S)
2. Relevance scoring in hybrid search using Reciprocal Rank Fusion (RRF) (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/hybrid-search-ranking (S)
3. Create a hybrid query in Foundry IQ (Azure AI Search) (last updated November 9, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/hybrid-search-how-to-query (S)
4. Relevance in Foundry IQ (Azure AI Search) (last updated November 9, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/search-relevance-overview (S)
5. Vector search in Azure AI Search (last updated August 5, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/vector-search-overview (S)
6. Semantic ranking in Foundry IQ (Azure AI Search) (last updated August 5, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/semantic-search-overview (S)
7. Azure AI Search: Outperforming vector search with hybrid retrieval and reranking (September 18, 2023, updated November 22, 2024). Microsoft Tech Community. https://techcommunity.microsoft.com/t5/azure-ai-foundry-blog/azure-ai-search-outperforming-vector-search-with-hybrid/ba-p/3929167 (S)
8. Service limits in Foundry IQ (Azure AI Search) (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/search-limits-quotas-capacity (S)
9. Azure AI Search pricing. Microsoft Azure. https://azure.microsoft.com/pricing/details/search/ (S)
10. What's new in Foundry IQ (Azure AI Search) (last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/whats-new (S)
11. Choose an approach for optimizing vector storage and processing (last updated January 21, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/vector-search-how-to-configure-compression-storage (S)
12. Chunk large documents for RAG and vector search in Foundry IQ (Azure AI Search) (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/vector-search-how-to-chunk-documents (S)
13. Agentic retrieval in Foundry IQ (Azure AI Search) (last updated November 23, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/agentic-retrieval-overview (S)
14. Retrieval-augmented generation (RAG) in Foundry IQ (Azure AI Search) (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/retrieval-augmented-generation-overview (S)
15. Document-level access control in Foundry IQ (Azure AI Search) (last updated November 23, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/search-document-level-access-overview (S)
16. Create a vector query in Azure AI Search (last updated April 27, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/vector-search-how-to-query (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- No pre-written source article for this course. Written from Microsoft Learn research (all 16 sources opened on December 4, 2026), the English video summary of F2orTsyNZ00 and the German transcript of S8YM7YYq7QI (no English summary exists for S8YM7YYq7QI).
- Scope split with unit 5: pipeline stages, permissions setup, prompt assembly and On Your Data migration are in unit 5; this article covers retrieval modes, ranking, tuning, limits and the decision.
- Videos: S8YM7YYq7QI says serverless is still in preview; it became GA in November 2026 [10]. Its numbers (4,096 dimensions, 10 vector fields per query, 50 MB free tier, top 50 for semantic ranking, 1,000 text matches) were confirmed [2][6][8]. Its benchmark figures come from the 2023/2024 blog [7]. F2orTsyNZ00 "Azure AI Search vs SQL" is reflected as a general boundary without a Microsoft source; its "get started in an hour" claim is not repeated.
- Our own content without a Microsoft source: the RRF worked example (arithmetic from the formula in [2]), the 12 KB per 3,072-dimension float32 vector estimate (4 bytes x 3,072), the decision table as a teaching aid, the testing method, both worked examples (fictional).
- `"kind": "text"` confirmed on the vector query page [16]; the `"text"` property name follows the REST API (the example tab was not rendered). List prices not shown on [9] for our region.
- Volatile, recheck monthly: preview status of `maxTextRecallSize`, `countAndFacetMode`, `strictPostFilter`, `filterOverride` [3]; pricing [9]; limits [8].
- Internal links checked in repo data: course page (3x), units 4, 5, 7 (artikel-slugs.txt); episodes azure-ai-search-simply-explained, vector-databases-simply-explained, the-billion-vector-problem-hnsw-vs-diskann-in-azure-ai-search (data/quotes.json episode_slug); entities hybrid-search, vector-search, embeddings, azure-ai-search, hybrid-rag, mirko-peters (data/entities.json).
- Word count H1 to end of conclusion (`wc -w`, excluding the "Further reading" line): 4,186.

### Round A: fact check 2026-12-04

- Re-opened [3][6][7][8][9][10][13][15] today. Confirmed: rename and unchanged endpoints [10]; serverless GA November 2026 [10]; `maxTextRecallSize` (preview, default 1,000, max 10,000), `countAndFacetMode` (preview), `strictPostFilter` (preview), `filterOverride` (preview, overrides security filters), `k` 50 with semantic ranker, tuning ranges [3]; semantic ranker top 50, 2,000/128 tokens, 0 to 4 score, query rewrite up to 10 variants (preview), `search=*` not charged [6]; all benchmark figures incl. 11.7 vector-only on keyword queries [7]; limits table incl. serverless 3 GB per index and S1 semantic concurrency [8]; free 1,000 semantic requests, no list prices [9]; BM25 statistics sentence [15].
- No corrections needed.

### Round B: critic/SEO/expert 2026-12-04

- Checked: short answer covers the keyword-vs-vector-vs-hybrid decision before the first H2; meta title 53 and description 140 characters; keyword in H1 and H2s; 7 FAQ items; course page 2x; prev (unit 5) and next (unit 7) links correct.
- Removed the repeated chunking benchmark numbers (they belong to unit 5) and pointed to unit 5 instead.
- Expert fix: key takeaway no longer implies vectors are free; vector storage counts against tier limits [8].
- Open: none.
