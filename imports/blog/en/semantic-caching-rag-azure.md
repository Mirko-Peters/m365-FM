---
title: "Semantic Caching for RAG on Azure: When to Use It"
summary: "Semantic caching reuses a stored LLM answer when a new prompt means nearly the same. See how it works on Azure, which threshold to use and when to skip it."
status: approved
publish: true
author: mirko-p
date: 2026-12-25
render: v2
topics: [semantic-caching, rag, azure-api-management, azure-managed-redis, cosmos-db, azure-openai]
video: Fx8FvOrLmTk
video_title: "Vector Search Is Not a Strategy: The New Standard for Copilot Accuracy"
video_date: 2026-12-05
keypoints:
  - "Semantic caching compares prompt embeddings and returns a stored LLM response when a new prompt is close enough in meaning to an earlier one."
  - "Prompt caching in Azure OpenAI reuses processed input tokens for identical prompt beginnings; the model still generates a new answer each time."
  - "In Azure API Management a lower score-threshold is stricter, while in Azure Cosmos DB a higher similarity score means a closer match."
  - "Microsoft suggests starting the API Management score-threshold at a low value such as 0.05 and warns that values above 0.2 may lead to cache mismatch."
  - "Semantic caching in Azure API Management needs an external Redis-compatible cache; the built-in cache doesn't support it."
  - "The vary-by element partitions the cache, so it is the control that keeps one user or group from receiving another's cached answer."
faq:
  - q: "Does Azure Managed Redis include semantic caching as a built-in feature?"
    a: "No. Microsoft describes semantic caching as an application or gateway pattern, not a separate managed feature of Azure Managed Redis. Redis stores the vectors and responses. The logic comes from API Management policies or from a library such as RedisVL in your own code."
  - q: "Can I add RediSearch to an existing Azure Managed Redis cache?"
    a: "No. Modules can only be enabled when the instance is created, so an existing cache without RediSearch has to be replaced. Also check the clustering policy: RediSearch works with the Enterprise or Non-clustered policy, not with the OSS policy."
  - q: "What happens if the semantic cache goes down?"
    a: "API Management treats cache availability as best effort. If the cache is unavailable, lookups miss and requests continue to the backend by default. Microsoft recommends a rate-limit or rate-limit-by-key policy directly after the lookup, so a cache outage doesn't overload the model deployment."
  - q: "How long should a semantic cache keep an answer?"
    a: "It depends on how fast the source changes. Microsoft's examples are seconds to minutes for pricing or operational status, minutes to hours with extra review for policy or legal content, and hours to days for product FAQs. In API Management you set the time in seconds with the duration attribute."
  - q: "Can I use semantic caching and prompt caching together?"
    a: "Yes, because they act at different points. The semantic cache is checked first and can avoid the model call. If it misses, the request goes to the model, where prompt caching can still reduce latency and cost if the prompt has at least 1,024 tokens and its first 1,024 tokens are identical. On GPT-5.6 and later model families, cache writes can incur charges."
---

Semantic caching is a technique that stores LLM answers and returns one again when a new prompt has nearly the same meaning as an earlier one. Use it for RAG on Azure when many people ask the same stable questions and may see the same answer. Skip it for personal, permission-dependent or fast-changing content, where a wrong hit costs more than a model call.

## How does semantic caching work?

Semantic caching replaces the exact key match of a normal cache with a vector similarity search:

1. An embedding model turns the incoming prompt into a vector.
2. The cache looks for stored prompts with a similar vector.
3. If the best match passes the threshold, the stored answer is returned and the model isn't called.
4. If not, the request runs normally and the new answer is stored with an expiry time.

"How do I reset my password?" and "I forgot my password, what now?" could share one answer if they pass the threshold.

Every lookup needs an embedding call, even a miss. It saves money only if the avoided model calls cost more than all embedding calls plus the cache. Check your prompt logs for how many questions repeat.

## What is the difference between semantic, exact and prompt caching?

Semantic caching reuses answers for similar prompts, exact caching for identical requests. Prompt caching reuses only input processing; the model still writes a new answer.

| | Exact cache | Semantic cache | Prompt caching (Azure OpenAI) |
|---|---|---|---|
| Matches on | Identical key | Similar meaning | Identical first 1,024 tokens or more |
| What is reused | Stored response | Stored response | Processed input tokens |
| Model is called | No | No | Yes |
| Can return an answer to a different question | No, if the key is complete | Yes | No |
| Setup | Your code or gateway | Embeddings, vector store, threshold | On by default for supported models |

According to Microsoft, prompt caching has no effect on output content. I recommend starting there, with fixed instructions at the start of the prompt. Check pricing, though: on GPT-5.6 and later model families, cache writes can incur charges. Add semantic caching only if repeated questions still cost too much.

## When should you use semantic caching for RAG?

Use it when questions repeat, answers stay valid for a while and everyone in a partition may see them.

Microsoft advises against it for content that is highly personalized, regulated, safety-critical, time-sensitive or dependent on side effects from tools. This table is my own assessment:

| Scenario | Semantic cache? | Why |
|---|---|---|
| Public product FAQ | Yes | Stable, same answer for all |
| Internal IT help from one shared knowledge base | Yes, short expiry | Many repeats, content changes occasionally |
| HR policy across several countries | Only with a partition per country | Similar question, different correct answer |
| Search over documents with individual permissions | No, or per user | A hit can skip the permission check |
| Questions with IDs, versions or dates | No | "Form A12" and "Form A13" look almost alike |
| Agents that perform actions | No | A stored reply doesn't perform the action |

[Hybrid RAG](https://www.m365.fm/community/u/mirko-p/blog/hybrid-rag-why-embeddings-are-not-enough/) handles IDs better because it adds keyword matching. A semantic cache in front can bring the problem back: it compares only embeddings, and a hit skips the keyword search.

## Where does a semantic cache go in a RAG pipeline?

I recommend checking the cache before retrieval, using the user's question. A hit then avoids the search query, the [semantic reranking](https://www.m365.fm/community/u/mirko-p/blog/azure-ai-search-semantic-ranker-rag-grounding/) and the model call.

A gateway cache in API Management only sees the chat completion request. By then, your app has usually paid for the search, and the prompt contains the retrieved text.

Microsoft recommends `ignore-system-messages="true"`, which removes system messages before the similarity check. The default is `false`. If you set it to `true` and your app puts retrieved documents into the system message, the comparison no longer sees them. Two users with different source documents could then match on the question alone. That's my reading of the documentation, so test it.

## How do you set up semantic caching in Azure API Management?

You need a chat completion deployment, an embeddings deployment, managed identity access and Azure Managed Redis with RediSearch as an external cache. The lookup policy goes in the inbound section and the store policy in outbound:

```xml
<inbound>
  <base />
  <llm-semantic-cache-lookup
      score-threshold="0.05"
      embeddings-backend-id="embeddings-backend"
      embeddings-backend-auth="system-assigned">
    <vary-by>@(context.Subscription.Id)</vary-by>
  </llm-semantic-cache-lookup>
  <rate-limit calls="10" renewal-period="60" />
</inbound>
<outbound>
  <llm-semantic-cache-store duration="60" />
  <base />
</outbound>
```

These are Microsoft's sample values, not production settings. The setup guide uses a `score-threshold` of 0.15. Use your own backend ID. For other gateway policies, see [AI gateway in Azure API Management](https://www.m365.fm/community/u/mirko-p/blog/ai-gateway-azure-api-management-explained/).

**Azure Cosmos DB** is an alternative for caching in application code. You store prompt vectors and completions, run a vector query and set a time-to-live. You write the partitioning logic yourself.

## What similarity threshold should you use for semantic caching?

Start strict and loosen the threshold only when a test set shows that answers stay correct. The scales differ, so never copy a value between products:

| Product | Scale | Stricter means |
|---|---|---|
| API Management `score-threshold` | 0.0 to 1.0 | Lower value |
| RedisVL `distance_threshold` | 0 to 2 (cosine distance) | Lower value |
| Cosmos DB similarity score | 0 to 1, where 1 is an exact match | Higher value |

For API Management, Microsoft suggests starting low, such as 0.05, and warns that values above 0.2 may lead to cache mismatch. Build the test set from pairs that look alike but need different answers, such as two countries or product versions.

## What are the risks of semantic caching?

Microsoft warns that semantic caching can return responses that are "incorrect, outdated, or unsafe for the current request".

- **False hits.** Follow-up questions can cause them. "What is the second largest?" means nothing without the earlier messages, so Microsoft's Cosmos DB guidance compares the conversation context too.
- **Outdated answers.** A cached answer doesn't know that the source document changed. Keep the expiry short, and plan how to remove affected entries when a source changes.
- **User separation.** Partition with `vary-by` using user or group identifiers. The sample's subscription ID identifies an API Management subscription, not a person. If your app uses one subscription, all its users share one partition.
- **Sensitive data.** Microsoft advises against semantic caching for highly personalized or regulated content. I'd also exclude any response with personal data.

My rule of thumb: if you can't name the group that may see an answer, don't cache it. Review sample hits before go-live.

## Sources

- [Enable semantic caching for LLM APIs in Azure API Management (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/api-management/azure-openai-enable-semantic-caching)
- [llm-semantic-cache-lookup policy (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/api-management/llm-semantic-cache-lookup-policy)
- [llm-semantic-cache-store policy (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/api-management/llm-semantic-cache-store-policy)
- [Caching overview for Azure API Management (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/api-management/caching-overview)
- [Use Azure Managed Redis as a semantic cache (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/redis/tutorial-semantic-cache)
- [Semantic cache in Azure Cosmos DB (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/semantic-cache)
- [Prompt caching with Azure OpenAI (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/prompt-caching)
