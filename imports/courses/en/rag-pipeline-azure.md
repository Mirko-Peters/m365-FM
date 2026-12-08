# SEO metadata

| Field | Value |
|---|---|
| Meta title | RAG Pipeline on Azure: Build It Step by Step (2026) (51 characters) |
| Meta description | Build a RAG pipeline on Azure with Foundry IQ (Azure AI Search): chunking, embeddings, index, retrieval, citations, security trimming and cost. (143 characters) |
| Slug | https://www.m365.fm/learn/course/ai-agent-engineering-professional/rag-pipeline-azure/ |
| Main keyword | RAG pipeline on Azure |
| Search intent | Practical and informational: developers and architects who want to build a retrieval-augmented generation pipeline on Azure that gives grounded, cited answers, and who need to choose between classic RAG and agentic retrieval now that Azure OpenAI On Your Data is retired |
| Secondary keywords | retrieval augmented generation Azure, Azure AI Search RAG, Foundry IQ RAG, agentic retrieval knowledge base, integrated vectorization, chunking for RAG, document-level access control Azure AI Search, On Your Data migration, RAG citations, RAG cost Azure |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,588 (`wc -w`, H1 to end of conclusion, excluding the further reading line) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "build RAG pipeline Azure AI Search Azure OpenAI tutorial 2026" and "Azure AI Search retrieval augmented generation overview". The pages below were opened and read unless marked otherwise.

| Page | What it covers | Gaps |
|---|---|---|
| learn.microsoft.com "Retrieval-augmented generation (RAG) in Foundry IQ (Azure AI Search)" (updated November 17, 2026) | Classic RAG vs agentic retrieval, content preparation, query types, security options, token limits | Conceptual only, no code, no end-to-end build order, no cost model, no list of failure modes |
| learn.microsoft.com "Agentic retrieval in Foundry IQ" (updated November 23, 2026) | Knowledge bases, knowledge sources, reasoning effort, GA and preview API versions, billing formula | Assumes you already chose agentic retrieval; little on ingestion quality or prompt assembly |
| learn.microsoft.com classic RAG tutorial series (the pipeline step now redirects to the GitHub sample azure-search-classic-rag) | Code for an indexing pipeline | The Learn tutorial page no longer renders; readers land on a repository without the reasoning behind the choices |
| Third-party tutorials (dev.to, Udemy course pages; judged from search snippets, not opened in full) | Portal click paths with older product names | Still say "Azure AI Studio" or "Azure Cognitive Search"; often build on Azure OpenAI On Your Data, which retired on October 14, 2026 |

**Gaps this article fills:** one build order from source documents to cited answer, with the Foundry IQ (Azure AI Search) object for every stage; a decision table for classic RAG vs agentic retrieval as of the stable `2026-10-01` API; what happens to On Your Data solutions; chunking and metadata rules backed by Microsoft numbers; document-level security in the pipeline; the cost meters; two worked examples; and the failure modes that make RAG answers wrong. The retrieval modes themselves (keyword, vector, hybrid, RRF) are covered in unit 6 and only summarized here.

---

# RAG Pipeline on Azure: How to Build Grounded, Cited Answers Step by Step

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** A RAG pipeline on Azure has two halves. The indexing half pulls your documents, splits them into chunks, creates embeddings and stores text, vectors and permissions in a Foundry IQ (Azure AI Search) index. The query half retrieves the best chunks for each question, usually with hybrid search and semantic ranking, and hands them to a model with the rule "answer only from these sources and cite them" [1][8]. For new builds Microsoft recommends agentic retrieval with a knowledge base; classic RAG stays a good choice when you want speed, simplicity or your own orchestration code [1].

> **Key takeaways**
> - Azure AI Search is now shown as Foundry IQ (Azure AI Search). Endpoints, SDKs and role names did not change [10].
> - Azure OpenAI On Your Data retired on October 14, 2026. Existing apps must move to a Foundry IQ knowledge base or to classic RAG [6].
> - Microsoft's starting point for chunking is 512 tokens with 25 percent overlap [3].
> - Integrated vectorization does chunking and embedding inside an indexer and converts query text to vectors at query time with a matching vectorizer [4].
> - Security belongs in the index: document-level permissions from SharePoint, ADLS Gen2 and Blob are enforced at query time in the stable `2026-10-01` API [5].
> - Agentic retrieval is billed in tokens, classic semantic ranking per request. Both have monthly free allowances (as of December 2026) [2][12].
> - Test retrieval and groundedness before release [7].

> **About this unit:** This is unit 5 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The course is for developers and architects who build agents. This unit builds the retrieval pipeline that grounds an agent. The previous unit covers [Foundry IQ and evaluations](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-evaluation/). The next unit compares [keyword, vector and hybrid search](https://www.m365.fm/learn/course/ai-agent-engineering-professional/hybrid-search-azure-ai-search/).

## What a RAG pipeline is, and what it is not

Retrieval-augmented generation means you do not ask a model what it remembers. You first search your own content, then give the model the best passages and ask it to answer from them. The model writes the sentence. Your index decides what is true.

Microsoft's overview names the core constraint: "LLMs accept limited token inputs. Your retrieval system must return highly relevant, concise results - not exhaustive document dumps" [1]. That is why RAG is a pipeline and not a prompt. Most of the work happens before the model sees anything.

The first video of this unit tells the story of a device hardening policy split across three PDFs, one outdated, one on a file server, one correct. The assistant's answer sounded right and was wrong, and tickets went up. The fix was not a bigger model but ingestion, chunking, tagging, citations and a rule to say "I don't know". The video also contrasts Microsoft 365 Copilot, which works inside your tenant's Graph and permissions but does not let you tune chunks or force citations, with a custom pipeline. When knowledge lives outside Microsoft 365, or answers must be repeatable and tied to versioned sources, you build your own.

RAG is not fine-tuning: when a document changes, you re-index it. It is also no guarantee against invented answers. Unit 20, [grounding against hallucinations](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-grounding-hallucinations/), covers that side.

## The pipeline at a glance

Every RAG pipeline on Azure has the same stages. The names of the Azure objects matter, because the documentation and the SDKs use them.

| Stage | What happens | Foundry IQ (Azure AI Search) object | Owner decision |
|---|---|---|---|
| 1. Source | Documents in Blob, ADLS Gen2, SharePoint, OneLake, SQL or pushed by your code | Data source, or knowledge source | Which content is authoritative |
| 2. Extract | Text, tables and images are pulled out of files | Indexer, skills such as OCR and Content Understanding | How to handle scans and tables |
| 3. Chunk | Long documents are split into passages | Text Split skill or Content Understanding skill | Chunk size, overlap, boundaries |
| 4. Enrich | Metadata such as title, owner, version, date, sensitivity | Skillset, field mappings | Which filters you need later |
| 5. Embed | Each chunk becomes a vector | AzureOpenAIEmbedding skill or custom skill | Embedding model and dimensions |
| 6. Store | Text, vectors, metadata and permissions land in the index | Search index | Schema, retrievable vs searchable fields |
| 7. Retrieve | The question becomes a hybrid query, then reranked | Vectorizer, semantic configuration, or knowledge base | Top k, filters, reasoning effort |
| 8. Generate | Chunks plus instructions go to a chat model | Your app, an agent, or answer synthesis | Prompt rules, citation format |
| 9. Evaluate | Retrieval and answer quality are measured | Foundry evaluators | Pass thresholds, test set |

Stages 1 to 6 run on a schedule, 7 and 8 per question, 9 before each release.

## Choose your architecture: classic RAG or agentic retrieval

Foundry IQ (Azure AI Search) offers two ways to run the query half [1].

**Classic RAG** sends one query (often hybrid) to an index and returns a flat result set. Your application builds the prompt and calls the model. Microsoft describes it as "simpler with fewer components, and faster because there's no LLM involvement in query planning" [1].

**Agentic retrieval** adds a knowledge base on top of one or more knowledge sources. A model plans the query, can split a complex question into subqueries, runs them in parallel, reranks each with the semantic ranker and returns merged results with citations and an activity log [2]. Microsoft is direct about the trade-off: "Agentic retrieval adds latency compared to a single-query pipeline, but it handles query complexity that a single query can't" [2].

| Question | Classic RAG | Agentic retrieval |
|---|---|---|
| Who orchestrates? | Your code | The knowledge base |
| Query handling | One query | Model-planned subqueries in parallel |
| Result | Flat list of documents or chunks | Structured result with references, activity log, optional synthesized answer |
| Latency | Lowest | Higher, depends on reasoning effort |
| Billing | Search tier plus semantic ranker per request | Search tier plus retrieval tokens plus model tokens |
| Best for | Simple Q&A, high volume, existing orchestration code | Agents, multi-part and conversational questions, several sources, new builds |

Microsoft's recommendation, as of December 2026: "For new RAG implementations, start with agentic retrieval. For existing solutions, consider migrating to take advantage of improved accuracy and context understanding" [1].

### What is GA and what is preview (as of December 2026)

The stable REST API `2026-10-01` includes minimal, low and medium reasoning effort, model-backed query planning, answer synthesis, citations and streaming [2][10]. At `minimal` effort, no model plans the query and all candidate sources are searched. At `low` and `medium` a configured model plans queries and selects sources [2]. The `2026-11-01-preview` API adds Microsoft Retriever 1, named knowledge base tools and more model identifiers [2]. Microsoft advises setting the reasoning effort explicitly instead of relying on a default [2].

Foundry IQ is also the knowledge layer behind Foundry agents. Unit 3, [Foundry Agent Service and threads](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-service/), shows how an agent connects to a knowledge base as a tool.

### If you built on Azure OpenAI On Your Data

Many older tutorials used the "add your data" feature of Azure OpenAI. That feature is gone. The Learn page now says: "Azure OpenAI On Your Data retired on October 14, 2026, and is no longer supported by Microsoft" [6]. Migration is not automatic. For apps backed by Azure AI Search, Microsoft points to a migration sample that reuses your existing index; the sample relies on preview features, which Microsoft does not recommend for production. For corpus Q&A, call a Foundry IQ knowledge base directly and add Foundry Agent Service when you need tools or workflows. Minimal, extractive knowledge base retrieval and classic RAG are listed as generally available alternatives, but not as feature-equivalent replacements [6].

The second video of this unit still says "Azure AI Foundry". The product is now Microsoft Foundry, and the search service now appears as Foundry IQ (Azure AI Search) [10].

## Step 1: pick and clean your sources

Answer three questions per source before you write code:

1. **Is it authoritative?** If three versions exist, keep only the valid one in the index or tag the others as superseded.
2. **Who may see it?** SharePoint, storage ACLs or your own system. This decides step 6.
3. **How does it change?** Daily changes need a scheduled indexer; rare ones a manual run or the push API.

Foundry IQ indexers "pull from more than 10 Azure data sources"; you can also push content through the API or build custom pipelines with skillsets [1]. Agentic knowledge sources can point to a search index or to a remote source such as a SharePoint site [1]. The SharePoint indexer is generally available with the `2026-10-01` API [10].

Unit 15, [AI-ready content and context engineering](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-ready-content/), covers how to restructure messy content.

## Step 2: extract and chunk

A long document as one vector blurs its meaning. Chunking splits it into passages that can be matched one by one. Microsoft says chunking "is only required if the source documents are too large for the maximum input size imposed by models, but it's also beneficial if content is poorly represented as a single vector" [3]. For reference, the input limit of `text-embedding-3-small` is 8,191 tokens, "around 6,000 words of text" [3].

**Microsoft's starting point:** "We recommend starting with a chunk size of 512 tokens (approximately 2,000 characters) and an initial overlap of 25%, which equals 128 tokens" [3]. Highly structured content may need less overlap; narrative text may need more [3].

The numbers behind that advice come from Microsoft's retrieval tests. Splitting long documents into 512-token chunks raised Recall@50 on long-document queries from 28.2 (one vector per document) to 45.7. Smaller chunks beat very large ones (42.4 at 512 tokens vs 34.9 at 8,191), and 25 percent overlap at sentence boundaries beat a plain token split [13]. The tests date from 2023 and were updated in 2024, so treat them as direction, not as a promise for your data.

| Chunking option | How it splits | Built-in tool [3] | Use when |
|---|---|---|---|
| Fixed size | Fixed length with overlap | Text Split skill (`pages`) | Uniform prose, first prototype |
| Variable size | Sentences, line breaks, headings | Text Split skill (`sentences`) or Content Understanding | FAQs, short articles |
| Semantic | Keeps paragraphs and sections together, can cross pages | Content Understanding skill, Markdown output | Manuals, policies, SOPs with headings and tables |
| Custom | Mix, for example add the document title to every chunk | Custom skill | Domain rules, very long documents |

Semantic chunking is generally available in `2026-10-01` [3]. For the Text Split skill, Microsoft's character-based starting point is `maximumPageLength` 2000 and `pageOverlapLength` 500; the overlap must be less than half of the page length [3].

The first video adds practical rules: keep headings with their steps, tables intact and warnings with their step. Too large chunks drown the model in noise; too small chunks lose context.

## Step 3: add metadata you will filter on

Metadata lets you say "only the current version" or "only HR content for EMEA" at query time.

Minimum fields for each chunk:

- `parent_id` and `title` of the source document
- `chunk_id` and position, so you can cite and show neighbors
- `url` or path for the citation link
- `version` or `effective_date`
- `owner` or department
- `language`
- permission fields (step 6)

Mark fields you show to users or send to the model as retrievable. Microsoft recommends that `select` returns "human-readable text fields if you're showing them to users or sending them to a large language model (LLM)" [8]. A vector field itself is not filterable, so you filter on text or numeric fields that sit next to it [15].

## Step 4: create embeddings with integrated vectorization

You can generate embeddings in your own code and push them, or let the indexer do it. Integrated vectorization adds "vector encoding during indexer-driven indexing" and "vector encoding during queries" [4]. It has four parts [4]:

- an **indexer** that pulls from the data source,
- a **skillset** with a chunking step and an embedding skill (AzureOpenAIEmbedding, a custom skill, or a model from the Foundry catalog),
- a **search index** with both vector and nonvector fields, because "there's no vector-to-text conversion for queries or results",
- a **vectorizer** on the vector field that converts the user's text query to a vector at query time. "The vectorizer you set up must match the embedding model used to encode your content."

Supported Azure OpenAI embedding models for the built-in skill are `text-embedding-ada-002`, `text-embedding-3-small` and `text-embedding-3-large` [4]. Pick one model and keep it. If you change the model, you re-embed the whole index.

Integrated vectorization is available in all regions and tiers; the Text Split skill is free [4]. The embedding calls are billed by the model provider. Token-per-minute quotas are "per model, per subscription", so Microsoft suggests a separate embedding deployment per workload and a schedule (for example every 5 minutes) to catch throttled work [4].

**Index projections** let one indexing run fill a chunk index and a parent index. A match in the chunk index can return the parent document, which helps when the answer needs more context than one chunk [4].

## Step 5: design the index

A practical RAG index has one document per chunk. A minimal schema:

| Field | Type | Attributes | Why |
|---|---|---|---|
| `chunk_id` | string | key | Unique per chunk |
| `parent_id` | string | filterable | Group chunks by source |
| `title` | string | searchable, retrievable | Ranking and citations |
| `content` | string | searchable, retrievable | Text for BM25 and for the model |
| `content_vector` | vector (dimensions of your model) | searchable | Similarity search |
| `url` | string | retrievable | Citation link |
| `version`, `effective_date` | string, date | filterable, sortable | Exclude outdated content |
| `department`, `language` | string | filterable, facetable | Scope queries |
| permission fields | collection | per security approach | Trimming (step 6) |

Add a **semantic configuration** that names the title and content fields, so the semantic ranker can read them. The ranker accepts up to 2,000 tokens per document, with title and keywords capped at 128 tokens each [9].

Watch the limits early (as of December 2026) [11]:

- Up to 4,096 dimensions per vector field, 10 fields per vector query.
- Vector index size is a hard limit per partition, for example 5 GB on Basic and 35 GB on S1 for services created after May 17, 2024. Exceeding it makes indexing fail.
- The Free tier has 50 MB of storage and may be deleted after long inactivity. It is for learning, not for a pilot.

Vector storage grows fast. Built-in scalar or binary quantization compresses vectors in memory and on disk, and turning off `stored` for vectors you never return can cut per-field disk storage by up to 50 percent [14]. Unit 6 covers how these options affect retrieval.

## Step 6: enforce permissions in the index, not in the prompt

"Users and agents must only retrieve authorized content" [1]. A prompt that says "do not show confidential data" is not a control. Trim results before the model sees them.

Foundry IQ offers five approaches for document-level permissions [5]:

| Approach | How it works | Status (December 2026) |
|---|---|---|
| Security filters | Your app passes user or group IDs as a filter string | GA, works with any source |
| ADLS Gen2 ACLs and Blob RBAC scopes | Indexed ACLs are checked against the user's Entra token | GA in `2026-10-01` |
| SharePoint in Microsoft 365 ACLs | Indexer extracts permission metadata for query-time checks | GA in `2026-10-01` |
| Purview sensitivity labels | Labels evaluated at query time against Entra token and Purview policy | Preview |
| OneLake source permissions | Query-time OneLake authorization | Preview |

At query time two headers carry two identities: `Authorization` carries the caller's token for Search RBAC, and `x-ms-query-source-authorization` carries the delegated user's token for the document check [5]. The engine compares the user's claims with the permission metadata and returns only documents the user may see [5].

Know the limits before you promise "real-time" security:

- "Permission refresh doesn't provide immediate revocation or a corpus-wide freshness SLA" [5]. ACLs are indexed snapshots. Plan a re-index after critical permission changes.
- Push ingestion is "customer-managed": your code must keep permission metadata in sync [5].
- With native permission ingestion use default document parsing, not JSON or text modes [5].
- Agentic retrieval inherits SharePoint permissions for remote SharePoint queries and uses knowledge source-level access control [1].

## Step 7: retrieve the right chunks

For most RAG workloads Microsoft names two strategies as the best way to get relevant results: hybrid search with semantic ranker, and agentic retrieval [1]. In classic RAG, a hybrid query sends `search` (text) and `vectorQueries` in one request and merges both lists with Reciprocal Rank Fusion [8]. Add `queryType=semantic` to rerank. Microsoft's guidance: "If you're using semantic ranker, set `k` to 50 to maximize its inputs" [8], because "only the top 50 results progress to semantic ranking" [9].

Then send fewer chunks to the model than you retrieved: retrieve 50, rerank, keep the top 3 to 8 above a reranker score (0 to 4 [9]) that you pick from your own tests. Microsoft does not prescribe a cut-off.

Unit 6, [keyword, vector and hybrid search](https://www.m365.fm/learn/course/ai-agent-engineering-professional/hybrid-search-azure-ai-search/), explains BM25, vectors, RRF, weights and when each mode wins. Read it before you tune step 7.

## Step 8: assemble the prompt and force citations

The generation step turns chunks into an answer. Five rules keep it grounded:

1. **Label every chunk** with ID, title and URL, for example `[doc3] Travel policy v4, section 2.1`.
2. **State the rule:** answer only from the sources, cite IDs, say you do not know when they do not answer.
3. **Limit length.** Long answers drift.
4. **Render citations in the UI** as clickable links.
5. **Log the chunk IDs** per answer for evaluation and complaints.

With agentic retrieval you can let the knowledge base synthesize the answer, or take the extractive results and call your own model [2]. Answer synthesis needs a model regardless of reasoning effort [2].

A compact system prompt pattern:

```text
You answer questions about company policy.
Use only the numbered sources below. After each sentence, cite the source ID in brackets.
If the sources do not contain the answer, say: "I can't find this in the approved sources."
Do not combine facts from different policy versions. Prefer the newest effective date.
Sources:
[doc1] ...
[doc2] ...
```

## Step 9: measure before you ship

The first video ends with the habit that separates a demo from a product: let users flag bad answers, fix the source, re-index and measure again. Microsoft Foundry has evaluators for this [7]:

| Evaluator | What it checks | Inputs |
|---|---|---|
| Retrieval | Are the retrieved chunks relevant to the query? | query, context |
| Document Retrieval | Ranking quality against labeled ground truth (NDCG, XDCG, Fidelity) | ground truth, retrieved documents |
| Groundedness | Does the answer stay inside the context? | response, context, optional query |
| Relevance | Does the answer address the question? | query, response |
| Response Completeness (preview) | Does it cover the expected facts? | ground truth, response |

The LLM-judge evaluators score from 1 to 5 with a default pass threshold of 3 [7]. Microsoft notes that groundedness measures precision and completeness measures recall [7]. You need both: an answer can be fully grounded and still miss the one sentence that matters.

Unit 4 covers test sets and release gates. Measure retrieval and answers separately: if retrieval fails, no prompt fixes it.

## Costs: what you pay for (as of December 2026)

A RAG pipeline has up to four meters. The Azure pricing page did not show list prices for our region on December 4, 2026, so use the pricing calculator for numbers [12].

| Meter | Billed for | Free allowance |
|---|---|---|
| Search service | Dedicated tier (Basic, Standard, Storage Optimized) per scale unit, or Serverless by compute units and storage | Free tier for learning |
| Semantic ranker | Requests with `queryType=semantic` and a non-empty search string | First 1,000 requests per month [12] |
| Agentic retrieval | Retrieval tokens for subqueries and reranking | First 50 million tokens per month for minimal, low and medium effort [12] |
| Azure OpenAI | Embedding tokens at indexing and query time; chat tokens for planning, synthesis or your own generation | None |

Serverless became generally available alongside Dedicated pricing in November 2026 [10]. Serverless cannot be migrated to or from other tiers [11].

Cost levers: re-embed only changed chunks, keep `top` small, remember that an empty search string is not charged for semantic ranking [9], and for agentic retrieval lower the reasoning effort, consolidate knowledge sources and read the activity log [2].

Microsoft's agentic retrieval example (2,000 retrievals, 3 subqueries, 50 chunks of 500 tokens) needs 150 million reranking tokens [2], three times the monthly free allowance.

## Worked example 1: a policy assistant for a manufacturer

A manufacturer with plants on three continents wants employees to ask policy questions in Teams. Policies live in SharePoint and on a file server. Some exist in three versions.

1. **Sources:** SharePoint policy library (authoritative) and a Blob container with exported file-server PDFs. Old versions move to an archive library that is not indexed.
2. **Extraction and chunking:** Content Understanding skill with Markdown output, so headings and tables stay together. Start at 512 tokens with 25 percent overlap [3].
3. **Metadata:** `policy_id`, `version`, `effective_date`, `region`, `owner`.
4. **Embeddings:** `text-embedding-3-small` through integrated vectorization, with a vectorizer on the vector field [4].
5. **Security:** SharePoint ACL ingestion and query-time trimming with the user's token [5]. Blob content gets security filters by group.
6. **Retrieval:** agentic retrieval with `low` reasoning effort, because employees ask follow-up questions in chat [2].
7. **Prompt:** answer only from sources, cite policy ID and version, refuse when nothing matches.
8. **Evaluation:** 150 real questions from the service desk with expected answers. Retrieval and groundedness must pass before go-live [7].

The first video reports a similar case with fewer repeated tickets, "not because the model got smarter, but the library did". It gives no verifiable numbers.

## Worked example 2: migrating an On Your Data chatbot

A support team built a chatbot in 2024 with Azure OpenAI On Your Data on an existing index. Since October 14, 2026 the feature is retired [6]. The team keeps the index, checks that it has a semantic configuration and vector fields, creates a knowledge source and a knowledge base on top of it and calls the retrieve action from the bot [1][6]. The citation and refusal rules move into the bot's own prompt, and the citation rendering is rebuilt because the response format differs. The same test set runs before and after the switch, and retrieval and groundedness scores must not drop [7].

## Common mistakes

- **Indexing everything.** Duplicates and outdated versions make retrieval return confident, wrong context.
- **One vector per document.** Long documents lose their details. Chunk them [3][13].
- **No metadata.** You cannot filter by version, region or owner later without re-indexing.
- **Forgetting deletes.** Retired documents stay retrievable until their chunks leave the index. Use the indexer's deletion detection or delete chunks in push code.
- **Security in the prompt.** Use document-level trimming [5].
- **Sending 20 chunks to the model.** More context is more noise and more tokens [1].
- **Skipping the refusal rule.** Without "say you don't know", the model fills gaps.
- **Measuring only the final answer.** Measure retrieval separately [7].

## Limits and status as of December 2026

| Item | Status |
|---|---|
| Agentic retrieval planning and answer synthesis | GA in REST `2026-10-01` [2][10] |
| Microsoft Retriever 1, knowledge base tools | Preview, `2026-11-01-preview` [2] |
| SharePoint, ADLS Gen2, Blob permissions | GA in `2026-10-01` [5] |
| Purview label and OneLake permission enforcement | Preview [5] |
| Azure OpenAI On Your Data | Retired October 14, 2026 [6] |

## FAQ

### How do I build a RAG pipeline in Azure?

Index your documents in Foundry IQ (Azure AI Search) with chunking, embeddings and metadata, retrieve the best chunks per question with hybrid search and semantic ranking or a knowledge base, and pass them to a chat model with instructions to answer only from the sources and cite them [1][4][8].

### Should I use agentic retrieval or classic RAG?

Microsoft recommends agentic retrieval for new builds, especially for agents and multi-part questions. Use classic RAG when speed, simplicity or existing orchestration code matter more [1].

### What chunk size should I use for RAG on Azure?

Start with 512 tokens and 25 percent overlap, then test with your own questions [3].

### Is Azure OpenAI On Your Data still available?

No. It retired on October 14, 2026. Migrate to a Foundry IQ knowledge base or to classic RAG [6].

### How do I stop a RAG app from showing documents users are not allowed to see?

Store permissions in the index and pass the user's token at query time, or use security filters. SharePoint, ADLS Gen2 and Blob permissions are GA in the `2026-10-01` API [5].

### How much does a RAG pipeline on Azure cost?

You pay for the search service, semantic ranking or agentic retrieval tokens, and Azure OpenAI tokens. Semantic ranking includes 1,000 free requests and agentic retrieval 50 million free tokens per month, as of December 2026 [12].

### How do I know if my RAG answers are grounded?

Run the Retrieval and Groundedness evaluators in Microsoft Foundry on a test set, and measure retrieval and answers separately [7].

## Conclusion and next steps

A RAG pipeline on Azure is an information supply chain. Clean sources, sensible chunks, useful metadata, matching embeddings, permissions in the index, hybrid retrieval with reranking, a strict prompt and measured quality. Skip one link and the answer suffers, no matter how good the model is.

1. List your sources and mark the authoritative ones.
2. Build a small index with integrated vectorization and 512-token chunks.
3. Add document-level permissions before anyone outside the project team uses it.
4. Write 50 to 150 real test questions with expected answers.
5. Decide classic RAG or agentic retrieval based on latency and question complexity.
6. Continue with unit 6, [keyword, vector and hybrid search](https://www.m365.fm/learn/course/ai-agent-engineering-professional/hybrid-search-azure-ai-search/), to tune retrieval.

All units are on the [AI Agent Engineering Professional course page](https://www.m365.fm/learn/course/ai-agent-engineering-professional/).

**Further reading on m365.fm:** Episodes: [RAG on Azure simply explained](https://www.m365.fm/show/episodes/rag-on-azure-simply-explained/), [Azure AI Search simply explained](https://www.m365.fm/show/episodes/azure-ai-search-simply-explained/) · Glossary: [RAG](https://www.m365.fm/entity/rag/), [Agentic RAG](https://www.m365.fm/entity/agentic-rag/), [Foundry IQ](https://www.m365.fm/entity/foundry-iq/), [Embeddings](https://www.m365.fm/entity/embeddings/), [Azure AI Search](https://www.m365.fm/entity/azure-ai-search/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

1. Retrieval-augmented generation (RAG) in Foundry IQ (Azure AI Search) (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/retrieval-augmented-generation-overview (S)
2. Agentic retrieval in Foundry IQ (Azure AI Search) (last updated November 23, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/agentic-retrieval-overview (S)
3. Chunk large documents for RAG and vector search in Foundry IQ (Azure AI Search) (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/vector-search-how-to-chunk-documents (S)
4. Integrated vector embedding in Azure AI Search (last updated January 23, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/vector-search-integrated-vectorization (S)
5. Document-level access control in Foundry IQ (Azure AI Search) (last updated November 23, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/search-document-level-access-overview (S)
6. Azure OpenAI On Your Data (classic) (last updated October 14, 2026). Microsoft Learn. https://learn.microsoft.com/azure/ai-services/openai/concepts/use-your-data (S)
7. Retrieval-Augmented Generation (RAG) evaluators (last updated June 2, 2026). Microsoft Learn (Microsoft Foundry). https://learn.microsoft.com/azure/foundry/concepts/evaluation-evaluators/rag-evaluators (S)
8. Hybrid search using vectors and full-text search in Foundry IQ (Azure AI Search) (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/hybrid-search-overview (S)
9. Semantic ranking in Foundry IQ (Azure AI Search) (last updated August 5, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/semantic-search-overview (S)
10. What's new in Foundry IQ (Azure AI Search) (last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/whats-new (S)
11. Service limits in Foundry IQ (Azure AI Search) (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/search-limits-quotas-capacity (S)
12. Azure AI Search pricing. Microsoft Azure. https://azure.microsoft.com/pricing/details/search/ (S)
13. Azure AI Search: Outperforming vector search with hybrid retrieval and reranking (September 18, 2023, updated November 22, 2024). Microsoft Tech Community. https://techcommunity.microsoft.com/t5/azure-ai-foundry-blog/azure-ai-search-outperforming-vector-search-with-hybrid/ba-p/3929167 (S)
14. Choose an approach for optimizing vector storage and processing (last updated January 21, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/vector-search-how-to-configure-compression-storage (S)
15. Vector search in Azure AI Search (last updated August 5, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/vector-search-overview (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- No pre-written source article for this course. Written from Microsoft Learn research (all 15 sources opened on December 4, 2026), the English video summary of rQP0f_D_TUU and the German transcript of cs9L8iVzcPY (no English summary exists for cs9L8iVzcPY).
- Scope split with neighbors: retrieval modes, BM25, RRF, weights and quantization trade-offs are in unit 6; evaluation workflow in unit 4; content restructuring in unit 15; hallucination defense in unit 20. This article only links to them.
- Videos: cs9L8iVzcPY uses "Azure AI Search" and a fictional manufacturing case without verifiable numbers; only the direction is reported. rQP0f_D_TUU says "Azure AI Foundry" (now Microsoft Foundry; search now Foundry IQ (Azure AI Search) [10]). Neither video mentions the On Your Data retirement [6].
- Our recommendations without a Microsoft source: the nine-stage table as a teaching model, the minimal schema, "retrieve 50, keep 3 to 8" pattern, the prompt template, both worked examples (fictional).
- Not verified: list prices (pricing page showed no prices for the region on December 4, 2026); free allowances are taken from the same page [12]. The 2023/2024 benchmark [13] predates current models.
- Volatile, recheck monthly: API versions and GA status [2][5][10], pricing allowances [12], limits [11].
- Internal links checked in repo data: course page (3x), units 3, 4, 6, 15, 20 (artikel-slugs.txt); episodes rag-on-azure-simply-explained, azure-ai-search-simply-explained (data/quotes.json episode_slug); entities rag, agentic-rag, foundry-iq, embeddings, azure-ai-search, mirko-peters (data/entities.json).
- Word count H1 to end of conclusion (`wc -w`, excluding the "Further reading" line): 4,584.

### Round A: fact check 2026-12-04

- Re-opened [1][2][3][5][6][9][10][11][12][13] today. Confirmed: rename to Foundry IQ (Azure AI Search) in November 2026 with unchanged endpoints, SDKs and roles [10]; On Your Data retired October 14, 2026 and GA alternatives [6]; 512 tokens/25 percent, Text Split 2000/500, semantic chunking GA in `2026-10-01` [3]; minimal/low/medium effort GA in `2026-10-01`, Retriever 1 and KB tools in `2026-11-01-preview`, 150M-token example [2]; permission approaches and statuses [5]; limits [11]; free allowances (1,000 semantic requests, 50M agentic tokens for minimal/low/medium) and no list prices [12]; benchmark numbers [13]; serverless GA November 2026 [10].
- Fixed: the On Your Data migration sample is preview and not recommended for production [6].
- Open: list prices still not shown on [12].

### Round B: critic/SEO/expert 2026-12-04

- Checked: short answer answers the main keyword before the first H2; meta title 51 and description 143 characters; keyword in H1, intro and H2s; 7 search-style FAQ items; course page linked 2x (not 3x as noted in Round 1); prev (unit 4) and next (unit 6) links correct.
- Expert addition: common mistake "Forgetting deletes" (indexer deletion detection or deletes in push code).
- Trimmed to stay under 4,600 words: two limits-table rows that repeated the takeaways and cost section, shorter source and evaluation intros.
- Open: none beyond Round A (list prices).
