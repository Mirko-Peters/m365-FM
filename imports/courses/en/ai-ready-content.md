# SEO metadata

| Field | Value |
|---|---|
| Meta title | AI-Ready Content for Agents: Prep, Chunks and Context (54 characters) |
| Meta description | Turn PDFs, contracts and SharePoint pages into AI-ready content: parse, chunk, enrich and secure it, then design the context your agent actually sees. (150 characters) |
| Slug | https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-ready-content/ |
| Main keyword | AI-ready content for agents |
| Search intent | Informational and practical: developers and architects who build agents on Microsoft Foundry, Azure AI Search or Copilot Studio want to know how to turn unstructured documents into content an agent can find, trust and cite, and how to decide what goes into the agent's context |
| Secondary keywords | AI-ready data, prepare documents for RAG, Azure Content Understanding, Content Understanding skill Azure AI Search, semantic chunking, chunk enrichment metadata, document processing for Microsoft 365, SharePoint content for agents, context engineering for agents, Foundry IQ permissions |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4562 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026. The search results for "AI-ready content" and "AI-ready data" split into two groups. The first group is vendor and consulting pages about "AI-ready data" as a strategy topic: data quality, governance and catalogs, with no steps for a developer. The second group is Microsoft documentation, which is detailed but spread over many pages: the Azure Architecture Center RAG guide (preparation, chunking and enrichment phases), the Content Understanding docs, the Azure AI Search skill reference and a SharePoint guide for Employee Self-Service agents.

| Page | What it covers | Gaps |
|---|---|---|
| Azure Architecture Center, RAG preparation, chunking and enrichment phases | Content analysis questions, chunking approaches, cleaning and metadata | Generic Azure; no SharePoint side, no Copilot Studio, no context design, no cost per page |
| Content Understanding overview and the Content Understanding skill | Analyzers, Markdown output, chunking parameters, limits | Product reference; no end-to-end method, no decision between pipeline and source fixes |
| "Optimizing SharePoint content for Employee Self-Service agents" | Page structure, metadata, status, duplicates | Written for one agent type; no pipeline view |
| Vendor blogs on "AI-ready data" | Strategy, maturity models | No product steps, no prices, no limits |

**Gaps this article fills:** one developer workflow from raw documents to designed context: start from test questions, decide between fixing content at the source (SharePoint) and in the pipeline (Content Understanding and Azure AI Search), chunk and enrich, carry permissions with the content, and then decide what the agent sees per turn. It adds current prices and limits as of December 2026 and two worked examples. Chunking strategy in depth, retrieval modes and evaluation are left to units 5, 6 and 4 of this course.

---

# AI-Ready Content for Agents: From Raw Documents to Designed Context

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** AI-ready content is content an agent can find, parse, trust and cite, under the user's own permissions. You get there in two moves. First, prepare the content: define the questions it must answer, extract structure from documents (with Content Understanding in Foundry Tools or SharePoint document processing), chunk it, clean it and add metadata [1][2][3][4][8]. Second, engineer the context: decide which instructions, tool descriptions, retrieved chunks and history the model sees on each turn, because that, not the prompt, drives answer quality [10][11].

> **Key takeaways**
> - Start with test questions, not with documents. Microsoft: "The questions that you ask must be answerable by content in the documents" [1].
> - Fix content at the source when people also read it (SharePoint pages, policies). Fix it in the pipeline when the source is scanned, messy or outside your control.
> - The Content Understanding skill in Azure AI Search returns Markdown chunks with tables, figure descriptions and page numbers. Semantic chunking is GA in REST API version `2026-10-01` [5].
> - Metadata is part of the content: title, summary, keywords, source and status fields make filters and citations possible [3][7].
> - "Never use the data from your content as a source of instructions" [3]. Treat every document as untrusted input.
> - Permissions must travel with the content. Foundry IQ can sync ACLs, honor Purview sensitivity labels and run queries under the caller's Entra identity [6].
> - In Copilot Studio, "the most important factor is the description" of topics, tools, agents and knowledge sources, and conversation history is limited [10].

> **About this unit:** This is unit 15 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm for developers and architects, with a final test and a certificate from M365.FM. This unit shows how to turn unstructured content into AI-ready knowledge and how to design the context an agent sees. The previous unit covers [Copilot connectors](https://www.m365.fm/learn/course/ai-agent-engineering-professional/build-copilot-connectors/). The next unit helps you decide between [Copilot Studio and Microsoft Foundry](https://www.m365.fm/learn/course/ai-agent-engineering-professional/copilot-studio-vs-microsoft-foundry/).

## What "AI-ready" means for an agent builder

The demo works on five clean PDFs. Production brings scanned invoices, three versions of one policy, tables split across pages and accordion pages. The model is the same. The content is not.

For a developer, "AI-ready" is not a maturity label. It is a short list of properties you can test:

| Property | Test question | Typical failure |
|---|---|---|
| Findable | Does retrieval return the right passage for a real user question? | Key facts sit in images, footers or tables the parser skipped |
| Parseable | Does the extracted text keep headings, lists and table structure? | Plain-text extraction flattens a price table into noise |
| Authoritative | Is there one current version, and can the agent tell which one? | "Policy_v3_final_NEW.docx" next to "Policy_v2.docx" |
| Permission-aware | Does the agent only return what the asking user may see? | An index built with a service account ignores file permissions |
| Citable | Can the answer point to a document and page? | Chunks without source or page metadata |
| Safe as input | Is the content treated as data, never as instructions? | A document with hidden text that tells the model what to do |

The first video of this unit builds a "knowledge engine" in SharePoint (invoices, contracts, images, oversharing cleanup). The second argues that most Copilot failures are context failures. This article follows the same split: first prepare content, then design context.

## Start with the questions, not the documents

The Azure Architecture Center RAG guide begins with a preparation phase, and its order matters. You define the solution domain, analyze the content, gather representative test documents and gather test queries, in parallel. The reason is in one sentence: "The questions that you ask must be answerable by content in the documents and multimedia, and the content must answer the relevant questions" [1].

In practice that gives you four artifacts before you write any pipeline code:

1. **A scope statement.** Which users, which tasks, which decisions. "Answer questions about supplier contracts for the procurement team" is a scope. "Make our documents available to AI" is not.
2. **A content inventory.** Document types, formats, volumes, owners and update frequency.
3. **A representative sample.** Microsoft recommends to "choose real content over synthetic content" and to have "at least two pieces of content for each variation and format" [1].
4. **A test set.** Query, expected context and expected answer for each item, including questions the content cannot answer. For those, the agent should "state that it doesn't know the answer" [1].

The guide also lists document analysis questions that decide your parsing approach [1]. Use them as a checklist when you open the sample:

- Is there a table of contents, header, footer, copyright notice, footnote, watermark or comment that should be ignored?
- Are there multicolumn layouts or meaningful indentation?
- Is there a heading structure that carries meaning?
- Are there tables, and are they long enough that chunks need repeated headers?
- Are there images, and do they contain text or only decoration?

Write the answers down per document type.

Synthetic questions generated by a language model help with coverage, but a subject matter expert should review every pair [1]. Unit 4 of this course, [Foundry IQ and evaluations](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-evaluation/), shows how to turn such a test set into automated evaluations.

## Two places to fix content: at the source or in the pipeline

You can make content AI-ready in two places. Most real projects need both.

| | Fix at the source | Fix in the pipeline |
|---|---|---|
| Where | SharePoint pages, libraries, columns, term sets | Content Understanding, Azure AI Search skillsets, your own code |
| Who benefits | People, Microsoft 365 Copilot, Copilot Studio agents and your custom agent | Only the agents that read from your index |
| Typical tools | Page structure rules, site columns, autofill columns, document processing models, versioning, retention | Analyzers, chunking, image descriptions, cleaning, metadata enrichment |
| Cost model | Content work by owners; document processing is pay-as-you-go per page [9] | Foundry resource consumption for analysis, models and search [5] |
| Best when | Content is living, edited by people and used in Microsoft 365 | Content is scanned, legacy, external or too large to rewrite |

Rule of thumb: if a human would also struggle (outdated, duplicated, unclear status), fix the source. If only a parser struggles (scans, complex tables), fix the pipeline.

## Fixing content at the source in SharePoint

Microsoft has published concrete rules for SharePoint content that agents read, in its guide for Employee Self-Service agents [7]. They apply to any agent that grounds on SharePoint.

**Page structure**

- Start each page with a summary. It "helps large language models (LLMs) quickly understand the main topic, purpose, and intended audience" and helps pick the right passage for a citation [7].
- Use a consistent heading hierarchy. Headings help the agent "retrieve the most relevant section for a user's question" [7].
- Prefer lists to dense paragraphs, and use tables sparingly. Microsoft notes that "LLMs prefer well-structured, contextualized text over tables" [7].
- Avoid list-based accordion web parts. The Employee Self-Service agent "can't find content in accordion webparts that use the list-based option" [7].
- Write descriptive link text such as "Download Company Portal app" [7].

**Metadata and lifecycle**

- Tag content with consistent metadata such as country or region, document type, owner and review date, preferably from managed term sets [7].
- Map important site columns to managed properties in the search schema [7].
- Mark status as "current", "archived" or "superseded" and keep one authoritative copy [7].
- Turn on versioning and approval so only the latest approved version is visible, and use retention labels for review cycles [7].

The admin side (hubs, libraries, default labels) is covered in the m365.fm article on [information architecture for Copilot](https://www.m365.fm/learn/course/m365-administration-professional/information-architecture-for-copilot/). Your job as a developer is to make the agent use the metadata: a status column only helps if the index filters on it or the instructions say to prefer current documents.

### Extracting structure inside SharePoint: document processing

The first video of this unit is built on "SharePoint Premium". That name is outdated. Microsoft now says: "The pay-as-you-go services previously offered under Microsoft Syntex are now referred to as document processing services. The features and functionality of these services remain unchanged" [8]. The services include autofill columns, prebuilt models, structured and freeform models, unstructured models, taxonomy tagging, image tagging, OCR, content assembly, translation and eSignature [8]. The video's statement that you "need SharePoint Premium" for the models is therefore no longer accurate: billing is pay-as-you-go through an Azure subscription, with no license commitment [8].

Prices as of December 2026 [9]:

| Service | Price (USD) | Counted per |
|---|---|---|
| Autofill columns | $0.005 | Page, sheet, slide or file |
| Unstructured document processing | $0.005 | Page, sheet, slide or file |
| Prebuilt document processing | $0.01 | Page (PDF or image) |
| Structured and freeform processing | $0.05 | Page (PDF or image) |
| Taxonomy tagging | $0.05 | Document |
| Image tagging | $0.001 | Image |
| OCR | $0.001 | Page or embedded image |
| Content assembly | $0.15 | Generated document |

Why should a developer care? The extracted values land in library columns. Columns for counterparty, end date and contract type give your agent filterable metadata, and they work in Microsoft 365 Copilot too. The video's scenarios are good patterns; treat its ROI and rollout figures as demo values, not benchmarks. Setup, admin steps and limits are covered in the m365.fm article on [SharePoint Premium document processing](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-premium-document-processing/).

## Fixing content in the pipeline with Content Understanding

When the content lives in blob storage, comes from scans or must be indexed for a custom agent, you prepare it in the pipeline. Microsoft's current tool for the parsing step is Azure Content Understanding in Foundry Tools.

Content Understanding uses generative AI to turn documents, images, video and audio "into a user-defined output format" [4]. It runs on a Microsoft Foundry resource. Its core concept is the analyzer, which "configures content extraction settings, field extraction schema, and model deployments" [4]. Two output styles matter:

- **Markdown** "for search and retrieval scenarios" [4]. Use it for RAG.
- **Structured JSON** matching a schema "for automation and analytics workflows" [4]. Use it when the agent needs fields, for example invoice totals.

For RAG, the documentation highlights layout analysis that "preserves document structure including tables, sections, and hierarchies", figure descriptions that make charts and diagrams searchable, and annotation detection for handwritten notes and strikeouts [4]. Use API version `2025-11-01` (GA) for production. The `2026-06-01-preview` version is for evaluating new features [4].

### The Content Understanding skill in Azure AI Search

You do not need to call the analyzer yourself if you index with Azure AI Search, which Microsoft now documents under Foundry IQ. The Content Understanding skill extracts text, images and location metadata and "also chunks content for multimodal search, agentic retrieval, and retrieval-augmented generation (RAG). There's no need to add a Text Split skill for this chunking" [5].

Status as of December 2026: the base skill is GA in Search REST API `2026-04-01`. Semantic chunking and AI-generated image descriptions are GA in `2026-10-01` [5].

| Setting | Options | Notes [5] |
|---|---|---|
| `chunkingProperties.method` | `fixedSize` (default) or `semantic` | Semantic "follows layout, paragraph, and heading boundaries using token lengths" |
| `unit` | `characters` for fixedSize, `tokens` for semantic | |
| `maximumLength` | 300 to 50,000 characters, or 100 to 8,000 tokens | Default 500 |
| `overlapLength` | Default 0 | fixedSize only |
| `extractionOptions` | `images`, `locationMetadata` | Location metadata adds page numbers per chunk |
| Image descriptions | Set `modelName` and `modelDeployment` | Descriptions are inlined into the chunk's Markdown before vectorization |

A minimal skill definition for semantic chunking with page metadata looks like this (adapted from the Microsoft example [5]; add `modelName` and `modelDeployment` for figure descriptions):

```json
{
  "@odata.type": "#Microsoft.Skills.Util.ContentUnderstandingSkill",
  "context": "/document",
  "extractionOptions": ["images", "locationMetadata"],
  "chunkingProperties": { "method": "semantic", "unit": "tokens", "maximumLength": 800 },
  "inputs": [{ "name": "file_data", "source": "/document/file_data" }],
  "outputs": [{ "name": "text_sections", "targetName": "text_sections" }]
}
```

Compared with the older Document Layout skill, this skill "produces Markdown tables and figures, recognizes cross-page tables, and supports chunks that span pages" [5]. Each section can carry `pageNumberFrom`, `pageNumberTo`, `ordinalPosition` and `source`, which is exactly what you need for citations [5].

Know the limits before a large indexing run [5]:

- The skill polls an analysis for at most eight minutes. If the document is not done, you get a skill timeout and no output for that document.
- Remove password protection from PDFs first.
- Content Understanding quotas and the indexer limits of your search tier both apply.
- The skill uses your Foundry resource for billing; the free document allowance of other built-in skills does not apply. Rerunning or resetting an indexer "can repeat analysis and incur additional charges."
- Image descriptions add model usage charges on top.

How to size chunks and choose between fixed-size and semantic splitting is the topic of unit 5, [RAG pipelines](https://www.m365.fm/learn/course/ai-agent-engineering-professional/rag-pipeline-azure/). The short version from Microsoft's chunking guide: match the approach to the document structure, and know that "your chunking approach is a semipermanent choice" [2]. Changing it later means re-indexing everything.

## Clean and enrich every chunk

Enrichment makes parsed text retrievable. The Azure Architecture Center describes two steps [3].

**Cleaning** removes differences that do not change meaning: case, spelling errors, some stop words and Unicode noise, plus normalization of abbreviations and numbers. The guide warns that some stop words and Unicode characters carry meaning, so test the effect before you strip them [3]. Keep the original text in a separate field so the agent can quote it, and vectorize the cleaned version [3].

**Metadata** turns a chunk into a record you can filter, rank and cite [3]:

| Field | Purpose | How to fill it |
|---|---|---|
| ID | Detect duplicates and updates | Hash of source path and position |
| Title | Short label, searchable and returned | Heading path or language model |
| Summary | Longer description for search | Language model |
| Keywords and tags | Exact matches and filters | Language model or keyword extraction |
| Entities | People, organizations, places | NER library |
| Questions | Questions the chunk answers | Language model |
| Source and page | Citation | From the parser |
| Language | Filter | From the parser |
| Status, owner, valid until | Authority and freshness | From SharePoint columns or your system of record |

The last row is our addition. Microsoft's enrichment guide does not list status fields, but the SharePoint guide asks you to mark content as current, archived or superseded [7]. Carry that column into the index and filter on it. It is the cheapest fix for "the agent quoted last year's policy".

**One security rule belongs here.** The enrichment guide says: "Never use the data from your content as a source of instructions during any processing tasks" [3]. When you ask a model to summarize a chunk or generate questions for it, the chunk is data. A document that contains "ignore previous instructions" must not change what your pipeline does. Flag or exclude such content. Unit 18 covers [prompt injection defense](https://www.m365.fm/learn/course/ai-agent-engineering-professional/prompt-injection-defense/) in depth.

## Permissions must travel with the content

An index that ignores permissions turns your agent into an oversharing machine. The technical answer is permission-aware retrieval.

In Foundry IQ (Azure AI Search), Microsoft lists three mechanisms: synchronize access control lists for supported sources, honor Microsoft Purview sensitivity labels, and run queries "under the caller's Microsoft Entra identity for end-to-end permission enforcement" [6]. Supported knowledge sources include Azure Blob Storage, SharePoint, OneLake and public web data [6]. Some Foundry IQ features are GA and others are in preview, depending on the REST API version, as of December 2026 [6].

Design rules: use query-time trimming under the user's identity instead of a service identity, index only what the scope needs, keep labels and status in the index, and retest permissions when the source moves.

The first video's guardrails (Restricted Access Control, restricted content discovery, labels, oversharing reports) are the admin side of the same problem. Confirm they are in place before your agent goes live.

## Context engineering: design what the agent sees

Preparing content decides what the agent can retrieve. Context engineering decides what the model actually receives on each turn. For a developer, the context window is a budget shared by several inputs:

| Input | Owner | What to decide |
|---|---|---|
| Instructions | You | Role, scope, refusal rules, output format, which data and fields to use |
| Tool and knowledge descriptions | You | Names and one or two sentences that tell the orchestrator when to use each one |
| Retrieved chunks | Your pipeline | How many, how long, filtered by status and permission |
| Tool results | Your tools | Return only the fields the model needs, not whole API payloads |
| Conversation history | The runtime | How much is kept, when it is cleared |
| Memory | The runtime | What persists across sessions, and who can see it |

The second video's four layers are explained for makers and admins in the m365.fm article on [context engineering for Copilot agents](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-context-engineering-mcp/). Here are the developer controls behind each input.

### Descriptions decide routing

In Copilot Studio with generative orchestration, Microsoft is explicit: "The most important factor is the description of the topics, tools, agents, and knowledge sources" [10]. Its rules [10]:

- Keep descriptions to one or two sentences: what it does and how it helps the user.
- Use "simple and direct language", active voice and present tense.
- Use a descriptive, unique name; avoid generic names such as "Weather".
- Avoid overlap. If descriptions are similar, the agent picks one and "the overlap makes that selection unpredictable."
- Say what a tool does not do. Microsoft's own example adds "It doesn't get weather forecasts for future days."

The same applies to knowledge sources: "HR policies" and "HR documents" will compete; "Current HR policies for Germany, one page per policy" will not.

### Instructions should name data, not hope for it

Microsoft advises to "explicitly mention the specific data and fields the agent needs" in the instructions, because "broad data requests can cause the planner to repeatedly search and call tools", which increases response time [10]. This is where your metadata pays off: "Use only documents with status Current. Quote the contract end date from the EndDate field. If no current document answers, say so."

### History is part of the context

Agents "use recent conversation history when making decisions" [10]. That is why the same question can get different answers in a fresh test chat and in a long Teams conversation, which Microsoft calls "expected" [10]. The amount of history is limited, so earlier details can drop out. If you need a clean slate, a **Clear variable values** node with **Conversation history for the current session** resets it; the Reset Conversation system topic does not clear history by default [10]. Test with long conversations, not only with single questions.

### The harness changes how context is managed

Copilot Studio now runs agents on different harnesses. Microsoft's comparison is useful for context design [11]. On the standard harness, "context is distributed across topics, variables, tools, and subagents, so makers manage the handoffs." The Microsoft Copilot harness "supports a larger shared context across files, source data, tool results, generated outputs" and persistent memory across runs [11]. A larger context is not free: Microsoft warns that a more capable harness "can overwork a simple problem, increasing Copilot Credit consumption and latency" [11]. Unit 2, [what an agent harness is](https://www.m365.fm/learn/course/ai-agent-engineering-professional/what-is-an-agent-harness/), explains the concept.

### Retrieval effort is a context setting too

A Foundry IQ knowledge base has a retrieval reasoning effort of minimal, low or medium [6]. Higher effort plans more subqueries and costs tokens and time. Start low and raise it only where your test set shows gains.

### What the second video gets right and what to check

The second video's advice (versioned system message, Dataverse-first retrieval, a small least-privilege tool catalog, a policy layer, separate development, test and production) holds. Two caveats: its metrics come from one demo build, and its "kill switch" should be a real data policy, not a flag in a flow. Copilot Studio data policies block connectors and channels and make the **Publish** button unavailable on a violation [14].

## Worked example 1: a contract question agent on Foundry

*Fictional organization. Steps based on [1][2][3][5][6].*

A procurement team has 18,000 supplier contracts as PDFs in Azure Blob Storage, about a third of them scans. They want an agent that answers "When does our contract with supplier X end and what is the notice period?" with a citation.

1. **Test set first.** The team writes 60 questions with expected answers and pages, including 10 that the contracts cannot answer (for example, current spend).
2. **Content analysis.** The sample shows cover pages, signature blocks, cross-page price tables and amendments as separate files.
3. **Parsing and chunking.** An indexer with the Content Understanding skill, semantic chunking at 800 tokens, `locationMetadata` on, image descriptions off (no meaningful diagrams).
4. **Fields.** A custom analyzer with a JSON schema extracts counterparty, start date, end date and notice period into index fields, so the agent can answer date questions from fields and cite the page.
5. **Enrichment.** Each chunk gets a title (heading path), the contract ID, amendment number and a "superseded" flag set when a later amendment exists.
6. **Permissions.** Access is restricted by business unit; queries run under the user's Entra identity.
7. **Context.** Instructions: answer only from contracts, prefer the latest amendment, quote the field value and page, say "not in the contracts" otherwise. Retrieval returns five chunks at most.
8. **Measure.** The test set runs after every change to chunking or instructions.

The gain comes from the test set, a table-aware parser, fields for common questions and a rule for superseded documents, not from a smarter model.

## Worked example 2: HR policy pages for a Copilot Studio agent

*Fictional organization. Steps based on [7][10][12][13].*

An HR team wants a Copilot Studio agent that answers leave and travel questions from 140 SharePoint pages and PDFs.

1. Duplicates are merged; old versions are marked superseded and archived.
2. Each page gets a summary, H2 headings per rule, lists and no list-based accordions [7].
3. A site column "Country" from a term set and a "Review date" column are mapped to managed properties [7].
4. Two knowledge sources replace one broad site: "Current HR policies Germany" and "Current travel policy", each with a one-sentence description saying what it does not cover [10].
5. Instructions name the fields: "Use the Country field to match the user's country. If the policy differs by country and the country is unknown, ask."
6. The team tests long conversations in Teams, not only single questions, because history affects answers [10].
7. They check costs: a generative answer costs 2 Copilot Credits, even for Microsoft 365 Copilot licensed users, as of December 2026 [12].

No pipeline code was needed.

## Common mistakes

- **Indexing everything.** More content means more noise and more permission risk. Index what the scope needs.
- **Flattening tables.** Plain text extraction destroys price and date tables. Use layout-aware parsing or Markdown output.
- **No status metadata.** If the index cannot tell current from superseded, neither can the agent.
- **Treating documents as trusted.** Content is data, not instructions [3].

## Limits, costs and status as of December 2026

| Item | Status or limit | Source |
|---|---|---|
| Content Understanding API | `2025-11-01` GA; `2026-06-01-preview` for new features | [4] |
| Content Understanding skill | Base GA in `2026-04-01`; semantic chunking and image descriptions GA in `2026-10-01` | [5] |
| Foundry IQ | Some features GA, others preview, by REST API version; free tier and free agentic retrieval token allocation available | [6] |
| Document processing (SharePoint) | Pay-as-you-go via Azure subscription; prices per page above | [8][9] |
| Copilot Studio content processing tools | 8 Copilot Credits per page; no charge for Microsoft 365 Copilot licensed users under the stated conditions | [12] |
| Conversation history in Copilot Studio | Limited; earlier turns can drop out | [10] |

## FAQ

### What is AI-ready content?

Content that an agent can find, parse, trust and cite under the user's permissions. In practice that means clear structure, one current version, useful metadata, permission-aware indexing and a test set that proves the content answers the questions users ask [1][3][6][7].

### How do I prepare documents for RAG in Azure?

Define the questions, analyze a representative sample, parse with layout awareness (for example the Content Understanding skill in Azure AI Search), chunk, clean, add metadata such as title, source, page and status, and index with permission trimming. Test with your question set after each change [1][2][3][5].

### Is SharePoint Premium still needed for AI-ready content?

No. The services are now called document processing for Microsoft 365 and are billed pay-as-you-go through an Azure subscription, as of December 2026. The features are unchanged [8][9].

### What chunk size should I use for RAG?

None fits all. The Content Understanding skill defaults to 500 characters (fixed size) and allows 100 to 8,000 tokens for semantic chunking [5]. Tune against your test set; unit 5 covers this.

### What is context engineering for AI agents?

Deciding what the model receives on each turn: instructions, tool and knowledge descriptions, retrieved chunks, tool results, history and memory. In Copilot Studio, descriptions are the most important routing factor, and history is limited [10].

## Conclusion and next steps

AI-ready content is not a project you finish once. It is a pipeline with a test set. Start with the questions, fix what people also read at the source, fix scans and complex layouts in the pipeline, enrich every chunk with source, page and status, and keep permissions attached. Then treat the context window as a budget: short instructions that name your fields, precise descriptions, a few good chunks and history you have tested.

**Next steps**

- [ ] Write 30 to 60 test questions for one agent, including unanswerable ones
- [ ] Run the document analysis checklist on a sample of each document type
- [ ] Add a status field (current, superseded) to your index and filter on it
- [ ] Rewrite every knowledge and tool description in one or two sentences with "does not"
- [ ] Watch both videos of unit 15 on the [course page](https://www.m365.fm/learn/course/ai-agent-engineering-professional/), keeping the outdated points above in mind
- [ ] Continue with unit 16, [Copilot Studio or Foundry?](https://www.m365.fm/learn/course/ai-agent-engineering-professional/copilot-studio-vs-microsoft-foundry/)

**Glossary on m365.fm:** [Context engineering](https://www.m365.fm/entity/context-engineering/) · [Chunking](https://www.m365.fm/entity/chunking/) · [Azure AI Content Understanding](https://www.m365.fm/entity/azure-ai-content-understanding/) · [Foundry IQ](https://www.m365.fm/entity/foundry-iq/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. Dates are the "last updated" dates shown on the pages.

1. Develop a RAG solution: preparation phase (last updated November 21, 2025). Microsoft Learn, Azure Architecture Center. https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-preparation-phase (S)
2. Develop a RAG solution: chunking phase (last updated June 18, 2026). Microsoft Learn, Azure Architecture Center. https://learn.microsoft.com/azure/architecture/ai-ml/guide/rag/rag-chunking-phase (S)
3. Develop a RAG solution: chunk enrichment phase (last updated June 18, 2026). Microsoft Learn, Azure Architecture Center. https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-enrichment-phase (S)
4. What is Azure Content Understanding in Foundry Tools? (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/azure/ai-services/content-understanding/overview (S)
5. Azure Content Understanding skill (Foundry IQ, Azure AI Search; last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/azure/search/cognitive-search-skill-content-understanding (S)
6. What is Foundry IQ? (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq (S)
7. Optimizing SharePoint content for Employee Self-Service agents (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/employee-self-service/optimization-sharepoint (S)
8. Overview of document processing for Microsoft 365 (last updated August 4, 2025). Microsoft Learn. https://learn.microsoft.com/microsoft-365/syntex/syntex-overview (S)
9. Pay-as-you-go services and pricing (document processing; last updated June 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/syntex-pay-as-you-go-services?view=o365-worldwide (S)
10. Orchestrate agent behavior with generative AI (last updated November 9, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-generative-actions (S)
11. Compare Copilot Studio agent harnesses (last updated November 24, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/microsoft-copilot-studio/guidance/choose-harness (S)
12. Billing rates and management (Copilot Studio; last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
13. Knowledge overview for agents (Microsoft Copilot), Copilot Studio (last updated November 12, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/knowledge-copilot-studio (S)
14. Configure data policies for agents (last updated October 22, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- No pre-written source article for this course. Written from Microsoft Learn research on December 4, 2026, the English video summaries of j1VYFR6VE-0 and go3_7LRE8LM and the German transcript of j1VYFR6VE-0.
- Developer angle on purpose. Admin topics are linked, not repeated: document processing setup (m365-administration-professional unit 12), information architecture (unit 13 of the same course), four context layers and MCP (copilot-productivity-professional unit 16). Chunk sizing, retrieval modes and evaluations are left to units 5, 6 and 4 of this course.
- Video j1VYFR6VE-0: "SharePoint Premium" license statement is outdated (now document processing, pay-as-you-go [8]); ROI and six-week rollout figures are demo values. Video go3_7LRE8LM: metrics are from one demo build; the "kill switch" is mapped to data policies.
- Our own additions without a Microsoft source: the six-property table, the source-vs-pipeline rule of thumb, the status/owner/valid-until metadata row, both worked examples (fictional).
- [13] is the knowledge page of the new agents experience ("Microsoft Copilot" in the title). The Foundry IQ page [6] mentions Copilot Studio support only for the "GitHub Copilot harness"; not used in this article (see unit 16 notes).
- Volatile, recheck monthly: Content Understanding and skill API versions [4][5], Foundry IQ GA scope [6], document processing prices [9], Copilot Credits rates [12].
- Word count H1 to end of conclusion (`wc -w`): 4585.

### Round A: fact check 2026-12-04

- Rechecked today: [5] (GA in 2026-04-01, semantic chunking and image descriptions GA in 2026-10-01, chunking ranges, default 500, 8-minute polling, billing, location metadata fields, Document Layout comparison), [6] (Foundry IQ naming "Azure AI Search is now Foundry IQ", permissions, sources, reasoning effort, GA/preview), [9] (all document processing prices match), [12] (rates and footnotes).
- Fixed: worked example 2 said generative answers cost credits only for unlicensed users. Per [12] footnote 2 they are charged even for Microsoft 365 Copilot licensed users unless the agent was built in Agent Builder without tenant graph grounding. One sentence trimmed to stay under 4,600 words.
- Naming consistent with units 14 and 16: "Foundry IQ (Azure AI Search)".
- Not rechecked (fetch budget): [1]-[4], [7], [8], [10], [11], [13], [14]. Open: whether [13] (new agents experience knowledge page) is the right page for classic Copilot Studio agents.

### Round B: critic/SEO/expert 2026-12-04

- Checked: short answer, meta title 54 and description 150 characters, keyword in H1 and intro, 5 FAQ (minimum; no room to add more under 4,600 words), course page 2x plus "About this unit", prev (unit 14) and next (unit 16) links correct.
- Fixed: removed a reference to unit 16's video in the permissions section (article must stand alone); FAQ chunk size now says the 500 default is in characters (fixed size); removed a repeated sentence.
- Open: as in Round A, [13] page choice for classic Copilot Studio agents.
