---
title: "Copilot vs RAG: Use Microsoft 365 Copilot or Build Your Own?"
summary: "Copilot vs RAG: use Microsoft 365 Copilot for daily work on Microsoft 365 data. Build your own RAG when you must control sources, retrieval and testing."
status: approved
publish: true
author: mirko-p
date: 2026-12-29
render: v2
topics: [copilot, rag, foundry-iq, copilot-connectors, microsoft-foundry, copilot-grounding]
video: ZFmKDTSOyZE
video_title: "Microsoft Copilot vs. RAG: Which AI Strategy Wins?"
video_date: 2026-12-28
keypoints:
  - "Microsoft 365 Copilot already uses retrieval: it looks up Microsoft Graph and the semantic index before it sends the prompt to the language model."
  - "The real choice is between Copilot's managed retrieval and a retrieval pipeline that you build, tune and test yourself."
  - "Copilot connectors bring line-of-business data into Microsoft 365 Copilot, so data outside Microsoft 365 is not automatically a reason to build RAG."
  - "In Agent Builder, the 'Only use specified sources' setting prioritizes your sources but doesn't block general AI knowledge."
  - "The Microsoft 365 Copilot Retrieval API gives custom apps text chunks from Copilot's index without a separate vector index."
  - "Custom RAG can still give wrong answers if retrieval returns irrelevant or incomplete passages."
faq:
  - q: "Can a custom RAG solution appear inside Microsoft 365 Copilot?"
    a: "Yes. Microsoft calls this a custom engine agent: you bring your own orchestration and AI models. Agents built in Microsoft Foundry can be published to Microsoft 365 Copilot and Teams, so users don't need to learn a separate app. Plan for licensing, consumption and hosting costs."
  - q: "Does Microsoft train its models on my data when I use Copilot?"
    a: "No. Microsoft states that prompts, responses and data accessed through Microsoft Graph aren't used to train foundation models, including those used by Microsoft Copilot. So model training is not a reason to build your own RAG solution."
  - q: "Can I use the Copilot Retrieval API without a Microsoft 365 Copilot license?"
    a: "Yes, through pay-as-you-go consumption, which is in preview. It covers tenant-level sources such as SharePoint and Copilot connectors, but not OneDrive. For users with a Microsoft 365 Copilot add-on license, the API comes at no extra cost."
  - q: "Should I fine-tune a model instead of building RAG?"
    a: "Usually not for company knowledge. Microsoft recommends RAG for answers grounded in private or frequently changing data, and fine-tuning when you need to change a model's behavior, style or task performance. A changed policy only needs an updated index, not another training run."
---

Copilot vs RAG is a choice between ready-made and self-built retrieval. Use Microsoft 365 Copilot for drafts, summaries and questions about content in Microsoft 365. Build your own RAG solution when you must control which sources count, how they are searched and how answers are tested. Copilot itself already uses retrieval.

## What is the difference between Copilot and RAG?

Microsoft 365 Copilot is a finished product, while RAG is a pattern. [Retrieval augmented generation](https://www.m365.fm/entity/rag/) searches your content first and passes the relevant passages to a large language model (LLM), which writes the answer from them.

An LLM hasn't seen your travel policy, so it needs that text at question time. The two options differ in who runs the search.

| Question | Microsoft 365 Copilot | Your own RAG solution |
|---|---|---|
| Who runs retrieval? | Microsoft | Your team |
| Which data? | Microsoft 365 content, the web and connected sources | Any source you can index or query |
| Can you tune chunking and ranking? | No documented setting for chunk size or ranking logic, only indirect influence | Yes |
| Who enforces permissions? | Copilot, based on the user's existing access | You set it up, at retrieval time |
| How do you test quality? | By reviewing answers | With test sets and evaluators |
| Best for | Everyday work | A defined set of high-stakes questions |

The tuning and testing rows are my summary of the documentation.

## Does Microsoft 365 Copilot already use RAG?

Yes, in substance. According to Microsoft, Copilot receives the prompt, looks up Microsoft Graph and the [semantic index](https://www.m365.fm/entity/semantic-index/), and then sends a modified prompt to the LLM. That is retrieval followed by generation.

This applies to Microsoft 365 Copilot (Premium). Copilot Chat (Basic) can't use organizational data through Microsoft Graph. Users must provide the content, work with open content in Teams and Outlook, or use a pay-as-you-go agent with access to it.

So "Copilot or RAG?" really means "Is Microsoft's managed retrieval good enough for this question?"

## What are the limits of Copilot retrieval?

The main limit of Copilot retrieval is control. Microsoft handles chunking and ranking, so you can only influence the result indirectly:

- **Scope:** Attach a SharePoint library or folder, or paste its URL into the prompt. On the web, Copilot can use the library's column metadata as an extra relevance signal.
- **Exclusion:** Admins can exclude SharePoint sites from the tenant-level index. This also removes them from Microsoft Search.
- **Connector content:** For synced connectors, put meaningful text into the semantically indexed title and content fields. Adding user activities improves item ranking.

The video says Copilot can't reach ERP or CRM data. That is too strict: [Copilot connectors](https://www.m365.fm/entity/copilot-connectors/) bring line-of-business data into Microsoft 365 Copilot. Synced connectors index content into Microsoft Graph, and federated connectors fetch it in real time through the Model Context Protocol (MCP).

These limits remain:

- **Counting and multi-part filters.** Microsoft says semantic indexing of connector data doesn't help with queries that count items or combine several parameters, such as topic plus assignee.
- **Strict grounding.** In Agent Builder, **Only use specified sources** prioritizes your sources. It doesn't block general AI knowledge. Microsoft points to Copilot Studio for stricter control over knowledge sources.
- **Accuracy.** Microsoft states that generated responses "aren't guaranteed to be 100% factual".

For more, see [what Microsoft says Copilot can't do](https://www.m365.fm/community/u/mirko-p/blog/copilot-limitations-what-microsoft-says-it-cant-do/).

## When is Microsoft 365 Copilot the better choice?

Microsoft 365 Copilot is the better choice when the content is already in Microsoft 365 and a person reviews the result. Typical tasks are email summaries, meeting preparation and first drafts.

It also saves you from securing a second index. Copilot only surfaces organizational data that the user has at least view permission for. The downside: overshared files surface too.

If Copilot gives poor answers, check the content first. Two contradictory versions of a policy can confuse a custom RAG solution too.

## When should you build your own RAG solution?

Build your own RAG solution when Copilot, an agent or a connector can't meet a requirement. In my view, these four justify the effort:

1. **You must define the approved sources.** For example, only the current revision of a security baseline may be used.
2. **You need to tune retrieval.** Long procedures and tables may need their own chunking, metadata and filters.
3. **You must prove quality.** Someone asks for repeatable tests before each release.
4. **The app isn't Copilot.** The answers belong in a customer portal or your own product.

On Azure, the usual building blocks are Microsoft Foundry for the model or agent and [Foundry IQ (Azure AI Search)](https://www.m365.fm/entity/foundry-iq/) for retrieval. The video uses older names: Azure AI Foundry is now Microsoft Foundry, and Azure AI Search was [renamed Foundry IQ in November 2026](https://learn.microsoft.com/en-us/azure/search/whats-new). Features, endpoints, APIs and existing indexes stay the same.

Microsoft recommends agentic retrieval for new RAG implementations. Classic RAG fits when simplicity and speed matter more or you need fine-grained control over the query pipeline. For setup, see [build RAG on Azure step by step](https://www.m365.fm/community/u/mirko-p/blog/build-rag-on-azure-step-by-step/).

## Is there an option between Copilot and custom RAG?

Yes, there are three:

- **Add a Copilot connector** if the only problem is that a source is missing.
- **Build an agent** if a team needs fixed instructions and selected knowledge sources.
- **Use the Copilot Retrieval API** if you need your own app but the content is in SharePoint, OneDrive or a Copilot connector. It returns text chunks from the index that powers Microsoft 365 Copilot, so you don't need a second index.

The Retrieval API has limits: 25 results per request, 200 requests per user per hour and one data source per request.

## Is custom RAG more accurate than Copilot?

No, not automatically. Custom RAG is easier to verify because you decide what is indexed, logged and tested. Citations aren't exclusive to it: Copilot responses can include them too.

If retrieval returns irrelevant or incomplete passages, the model can still answer incorrectly. If you don't control access to the source content, answers can leak sensitive information from the index.

The video recommends forcing citations and an "I don't know" answer. A prompt is an instruction, not a guarantee, so test both:

- Ask questions whose answer isn't in the index. The app should decline.
- Run the Microsoft Foundry evaluators for retrieval (are the chunks relevant?) and groundedness (does the answer stick to them?).
- Sign in as two users with different permissions and compare the answers.

## How do you choose between Copilot and RAG?

Try 20 real questions with known answers in Copilot first. This is my rule of thumb, not a Microsoft method:

| What you see | Next step |
|---|---|
| Answers are good enough and a person checks them | Stay with Copilot |
| Answers use outdated or duplicate files | Clean up the content |
| A source is missing | Add a connector |
| The team needs selected sources and fixed instructions | Build an agent |
| The content is in Microsoft 365, but you need your own app | Use the Retrieval API |
| You need approved sources, tuned retrieval and test evidence | Build custom RAG |

## Sources

- [Semantic indexing for Microsoft Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftsearch/semantic-index-for-copilot)
- [Microsoft Copilot architecture (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-architecture)
- [Data, privacy and security for Microsoft Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-privacy)
- [Microsoft 365 Copilot connectors overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/overview-copilot-connector)
- [Add knowledge sources in Agent Builder (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder-add-knowledge)
- [Microsoft 365 Copilot Retrieval API overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/retrieval/overview)
- [Custom engine agents overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/overview-custom-engine-agent)
- [RAG in Foundry IQ (Azure AI Search) (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview)
- [What's new in Foundry IQ (Azure AI Search) (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/whats-new)
- [Chunk documents for vector search (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents)
- [Retrieval augmented generation in Microsoft Foundry (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/concepts/retrieval-augmented-generation)
- [RAG evaluators in Microsoft Foundry (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators)
