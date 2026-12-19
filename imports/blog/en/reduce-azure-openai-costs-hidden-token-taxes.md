---
title: "Reduce Azure OpenAI Costs: Find the 3 Hidden Token Taxes"
summary: "Reduce Azure OpenAI costs by fixing three hidden token taxes: bloated RAG context, oversized models for simple prompts and agents running without caps."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [azure-openai, rag, finops, autonomous-agent, azure-api-management, microsoft-foundry]
video: rJ4nMZ1x4Ow
video_title: "3 Hidden Taxes Bloating Your Azure OpenAI Bill"
video_date: 2026-12-08
keypoints:
  - "Azure OpenAI cost scales with tokens per call, not with the number of users, so a flat user count can still produce a rising bill."
  - "Azure AI Search semantic ranker reranks only the top 50 results and gives each a reranker score from 4 to 0 that you can use as a cut-off."
  - "Prompt caching is on by default for GPT-4o and newer, needs at least 1,024 tokens and an identical first 1,024 tokens to hit the cache."
  - "Reasoning tokens are billed as output tokens, so a request that thinks longer costs more even when the visible answer is short."
  - "Model router in Balanced mode picks the most cost-effective model within a small quality range of the best model for each prompt."
  - "Azure Cost Management budgets only send alerts. Foundry cost controls (preview) can also block requests when spending or tokens reach a budget."
  - "The Batch deployment type costs 50% less than Global Standard, with a 24-hour target turnaround."
faq:
  - q: "Why does my Azure OpenAI bill grow when the number of users stays the same?"
    a: "Because you pay per token, and tokens per call can grow without any new users. A change to retrieval settings, a longer system prompt, a longer chat history or an agent that loops more often all raise the tokens behind each request. Compare tokens per request over time, not just request counts."
  - q: "Can I set a hard spending limit on Azure OpenAI?"
    a: "An Azure Cost Management budget can't block requests; it only sends alerts. Microsoft Foundry cost controls, in preview, can block requests when spending or tokens reach a budget. With Azure API Management as the AI gateway, the llm-token-limit policy can also enforce a token quota and return 403 Forbidden once it is used up."
  - q: "Does prompt caching need any configuration?"
    a: "No. Prompt caching is enabled by default for supported models, GPT-4o and newer. You only benefit if the first 1,024 tokens of your prompts are identical, so put the system prompt and tool definitions first and keep them stable. Cache hits appear as cached_tokens in the response."
  - q: "Is a provisioned throughput deployment cheaper than pay-as-you-go?"
    a: "It depends on how evenly you use it. Provisioned throughput gives you reserved capacity for a fixed charge, which pays off with steady high volume and wastes money when the capacity sits idle. Fix the token taxes first, then size capacity on the smaller, cleaner workload."
---

To reduce Azure OpenAI costs, cut the tokens each call sends and generates, not the number of users. Most bills grow because of three hidden token taxes: a context tax from bloated retrieval prompts, a reasoning tax from sending every question to the biggest model, and an autonomous tax from agents that run without limits. Each has a specific fix.

Request counts look flat and the invoice still climbs. Microsoft's startup guidance names the cause: "Token spend scales with context length, not user count." This guide shows where each tax comes from and what to change.

## What drives the cost of an Azure OpenAI call?

Every call to Azure OpenAI in Microsoft Foundry Models is billed on the input tokens you send and the output tokens the model returns. A hidden token tax is any token you pay for on every call that doesn't make the answer better.

| Hidden tax | Where the tokens come from | Main fix | Where to measure |
|---|---|---|---|
| Context tax | Too many or too large retrieved chunks, long system prompts, full chat history | Fewer, better chunks; stable prompt prefix for caching | prompt_tokens and cached_tokens per request |
| Reasoning tax | Frontier or reasoning models used for simple prompts | Model router or a small model first; lower reasoning effort | Cost per model deployment |
| Autonomous tax | Agents and scheduled flows that loop, retry or run unattended | Output caps, token quotas, Foundry cost controls | Agent runs, tool calls and tokens per agent |

My rule of thumb: always fix the context tax first. It is often the largest, and a smaller prompt makes every later fix cheaper.

## How do you reduce Azure OpenAI costs from RAG context?

Retrieve fewer chunks and only keep the ones that score well. The context tax is input tokens you pay for even when most retrieved text is irrelevant.

A typical retrieval-augmented generation (RAG) pipeline sends the user question plus every chunk the search step returns. Microsoft warns that "a naive retrieval-augmented generation (RAG) prompt can balloon from 800 to 12,000 tokens after one product change."

Practical levers in Azure AI Search:

- **Use hybrid search with semantic ranking.** Semantic ranker works on hybrid queries and reranks the top 50 results from the first pass.
- **Cut on the reranker score.** Each document gets a `@search.rerankerScore` from 4 to 0. Pass only chunks above a threshold you have tested, not a fixed long list.
- **Filter by metadata before the search.** Scoping by department, document type or date keeps irrelevant chunks out entirely.
- **Trim the rest of the prompt.** Redundant system instructions and full conversation history are sent again on every call.

My recommendation: log prompt token counts per request for a week before and after a retrieval change. If answer quality holds and tokens drop, you have found savings.

### Does prompt caching lower the context tax?

Yes, for the parts of the prompt that repeat. Prompt caching is enabled by default for supported models, which include Azure OpenAI models GPT-4o or newer. A prompt needs at least 1,024 tokens, and the first 1,024 tokens must be identical to hit the cache. Cache reads are billed at a discount on input token pricing for Standard deployment types.

Put the system prompt and tool definitions at the start and keep them stable. Put the user question and retrieved chunks after them. If you inject a timestamp or user name at the top, every prompt is unique and nothing is cached. Cache hits show up as `cached_tokens` under `prompt_tokens_details`, so you can verify hits.

## How do you cut Azure OpenAI model costs for simple prompts?

Route by difficulty. The reasoning tax comes from defaulting every request, including greetings and lookups, to the most capable model.

Three options:

1. **Model router.** Model router in Microsoft Foundry judges how demanding each request is and sends it to a suitable model. In the default Balanced mode it considers models within a small quality range of the best model and picks the most cost-effective one. Cost mode accepts a wider quality band for high-volume, budget-sensitive work. You pay a routing fee per million input tokens plus the selected model's usage. Besides the Foundry endpoint, the `openai.azure.com` host also works for its Chat Completions and Responses APIs, as with your other [Azure OpenAI](https://www.m365.fm/entity/azure-openai/) deployments.
2. **Small model first, escalate on doubt.** Microsoft's guidance suggests a smaller model for first-pass classification or extraction and escalating to a frontier model only when the small model is uncertain.
3. **Turn down reasoning effort.** The `reasoning_effort` parameter controls how much a reasoning model thinks before it answers. Reasoning tokens are billed as output tokens, so a short visible answer can still be expensive.

## How do you stop agents from burning tokens unattended?

Give every agent a ceiling. The autonomous tax comes from agents, flows and scheduled jobs that loop, retry or call tools with no one watching the token count.

Four controls stack well:

- **Cap output per call.** `max_completion_tokens` (Chat Completions) or `max_output_tokens` (Responses API) limits the total the model generates, including reasoning tokens.
- **Enforce token quotas at the gateway.** With Azure API Management as the AI gateway, the `llm-token-limit` policy sets a tokens-per-minute rate, a quota per hour, day, week, month or year, or both. Requests over the rate get 429, requests over the quota get 403.
- **Use Foundry cost controls.** Cost controls (preview) can send alerts or block requests when spending or tokens reach a budget, at resource or project level.
- **Move non-urgent work to Batch.** Nightly summaries and evaluation runs don't need real-time answers. The Batch deployment type costs 50% less than Global Standard, with a 24-hour target turnaround.

Azure Cost Management budgets "can't block requests"; they only alert. If an agent loops at night, an alert in the morning is too late.

To see which agent caused a spike, trace it. [Trace Foundry Agents in Application Insights](https://www.m365.fm/community/u/mirko-p/blog/trace-foundry-agents-application-insights-tokens-latency/) shows where token usage per run appears.

## Where should you start to reduce Azure OpenAI costs?

Start with measurement, then fix in order of size.

1. Break down cost by model deployment and, for agents, by agent in Foundry or in Cost Management cost analysis.
2. Pick the deployment with the highest spend and log prompt tokens, cached tokens and output tokens per request.
3. Fix the context tax: retrieval scope, chunk count, stable prompt prefix.
4. Fix the reasoning tax: router or smaller model for simple prompts.
5. Fix the autonomous tax: output caps, gateway quotas and cost controls that block, not just alert.

Only after that decide on capacity. [Foundry PTU vs Pay-As-You-Go](https://www.m365.fm/community/u/mirko-p/blog/foundry-ptu-vs-pay-as-you-go-choose-size-tune/) explains when reserved throughput pays off. For the organizational side, see [What Is FinOps? Principles, Phases and Azure Tools Explained](https://www.m365.fm/community/u/mirko-p/blog/what-is-finops-azure-microsoft-365/).

My recommendation: treat tokens per request as a product metric. The team that changes retrieval settings should see the effect in the same sprint.

## Sources

- https://learn.microsoft.com/en-us/startups/build/ai/ai-cost-optimization
- https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/prompt-caching
- https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/reasoning
- https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router
- https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/batch
- https://learn.microsoft.com/en-us/azure/search/semantic-search-overview
- https://learn.microsoft.com/en-us/azure/foundry/concepts/manage-costs
- https://learn.microsoft.com/en-us/azure/foundry/control-plane/how-to-enforce-limits-models
