# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure AI Gateway: Token Limits, Caching, Load Balancing (55 characters) |
| Meta description | How the AI gateway in Azure API Management and the new Azure AI Gateway control tokens, cache answers and balance Foundry backends before AI scales. (148 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-ai-gateway/` |
| Main keyword | Azure AI gateway |
| Search intent | Informational and practical: "What is the AI gateway on Azure, how do I set token limits, semantic caching and load balancing across Azure OpenAI and Foundry deployments, and what must be true before an AI pilot goes to production?" Audience: cloud architects, platform teams and API owners |
| Secondary keywords | AI gateway in Azure API Management, Azure AI Gateway generally available, llm-token-limit policy, semantic caching API Management, load balancing Azure OpenAI, backend pool circuit breaker, PTU spillover, unified model API, AI pilot to production |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,559 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure API Management AI gateway token limit semantic caching load balancing Azure OpenAI" and "Azure AI Gateway generally available". Page one shows the Microsoft Learn page "AI gateway in Azure API Management", the Microsoft Learn overview "What is AI Gateway?", the Architecture Center gateway guides, Tech Community announcements, an Azure sample for smart load balancing, older Azure Updates entries for the token limit and semantic caching policies, and news coverage (InfoQ) of the Azure AI Gateway launch in November 2026.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "AI gateway in Azure API Management" (ms.date May 29, 2026) | complete feature list with policy links | still labels the unified model API as preview; no decision help between the API Management capability and the new standalone product |
| Learn "What is AI Gateway?" and Tech Community GA post (November 2026) | new standalone product, pricing | no comparison with policies teams already run in API Management; no semantic caching |
| Architecture Center gateway guides | when to use and not to use a gateway, multi-backend topologies | no policy examples, product names in flux |
| Azure samples and older update posts | working code | written for older policy names (`azure-openai-*`) and tiers |

**Gaps this article fills:** It separates the two things now called "AI gateway" on Azure as of December 2026, explains the three controls architects ask about most (token limits, semantic caching, load balancing) with the exact behavior from the policy reference, adds the "when not to use a gateway" view, and closes the course with a production readiness check for AI workloads. General API Management design is covered in [unit 16](https://www.m365.fm/learn/course/azure-architecture-professional/azure-api-management/) and only linked here.

---

# Azure AI Gateway: Token Limits, Semantic Caching and Load Balancing Before AI Goes to Production

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** An AI gateway is one managed entrance for all AI traffic between your apps or agents and the models and tools they call. On Azure there are two options as of December 2026: the **AI gateway capabilities in Azure API Management**, a set of policies and features on top of the API Management gateway [1], and **Azure AI Gateway**, a dedicated product for model and tool traffic that became generally available at Microsoft Ignite in November 2026 [7][8]. Both let you set token limits per consumer, balance load across Azure OpenAI and Microsoft Foundry deployments with failover, apply content safety and log token usage. Semantic caching is documented for API Management [1][3]. Use a gateway once several apps share models; skip it while one app talks to one deployment [9].

> **Key takeaways**
> - The AI gateway in API Management is not a separate service. It extends the existing API Management gateway [1].
> - Azure AI Gateway is a separate product that shares the `Microsoft.ApiManagement` resource provider. Microsoft suggests keeping business APIs in API Management and using AI Gateway for model and tool traffic [7].
> - The `llm-token-limit` policy enforces tokens per minute (429 when exceeded) and token quotas per hour, day, week, month or year (403 when exceeded), keyed by subscription, IP or any expression [2].
> - Semantic caching needs an embeddings deployment and Azure Managed Redis with the RediSearch module, which you can only enable when you create the cache [3].
> - Backend pools support round-robin, weighted, priority-based and session-aware load balancing; lower priority backends only get traffic when circuit breakers trip on the higher ones [5].
> - A gateway adds latency, cost and a possible single point of failure. Microsoft's guidance says to try Global and Data Zone deployments first for throttling [9].

> **About this unit:** This is unit 20 of 20, the final unit of **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers central control for AI traffic and the questions to answer before AI moves from pilot to production. The previous unit covers [platform engineering on Azure](https://www.m365.fm/learn/course/azure-architecture-professional/platform-engineering-azure/).

## Why AI traffic needs one front door

The first video in this unit, "Microsoft AI Gateway: Central Control for AI Traffic", starts with a familiar story. One team adds a support chatbot. Another uses AI to search documents. A workflow reads emails and routes requests. Soon there are several models, agents that take actions, and tools that touch business data. Each team connects directly to a provider with its own keys, limits and safety rules. Costs become hard to trace, a key ends up in the wrong place, and nobody sees what an agent tried to do with a tool.

The Architecture Center lists what goes wrong without a gateway [9]:

- **Reliability:** failover, scale-out and handling of `429 Too Many Requests` are the job of every client. Each app needs its own back-off and retry logic.
- **Security:** authorization works at the Foundry resource or project level, not per model deployment. Clients outside your Microsoft Entra tenant may have to share one full-access API key.
- **Cost:** attributing usage to clients depends on what you can piece together from telemetry.

A gateway moves these concerns to one place. The video compares it to a reception desk and security at the main entrance of an office building: it checks who comes in, applies the rules and logs where each request goes. App teams build the experience; the platform team owns the shared rules. That split fits the previous unit on [platform engineering](https://www.m365.fm/learn/course/azure-architecture-professional/platform-engineering-azure/): model access through a gateway is a classic shared building block.

The video also says what the gateway is not. It is not a model, it does not write answers, and it is not an agent builder. It does not replace Microsoft Foundry, where teams build and manage models and agents. It controls the traffic those models, agents and tools create.

## Two products, one pattern: API Management or Azure AI Gateway

The video calls the product "Microsoft AI Gateway" and describes it as a set of Azure API Management features. That was accurate when it was recorded. As of December 2026, the naming has split.

| | AI gateway in Azure API Management | Azure AI Gateway |
|---|---|---|
| What it is | Set of AI policies and features on the API Management gateway; "not a separate offering" [1] | Dedicated managed gateway for AI model and MCP tool traffic [7] |
| Status (December 2026) | Available; capability availability varies by tier [1] | Generally available since Microsoft Ignite, November 2026; previously the AI Gateway tier of API Management in public preview [8] |
| Model APIs | OpenAI Chat Completions and Responses, Anthropic Messages (v2 tiers), Google Vertex AI; models in Foundry or other providers such as Amazon Bedrock [1] | Foundry, Azure OpenAI, OpenAI, Anthropic, Amazon Bedrock, Google Vertex AI and OpenAI-compatible endpoints [8] |
| Token control | `llm-token-limit` policy, token metrics [1][2] | Token and request limits; budgets that stop new requests at an estimated spend limit [8] |
| Semantic caching | Yes, with an external Redis-compatible cache [1][3] | Not mentioned in the launch material |
| Routing | Backend pools, circuit breaker, unified model API [1][5][6] | Model aliases, routing by priority, weight or custom conditions, failover; Model Router in preview [8] |
| Tools and agents | MCP servers and A2A agent APIs [1] | MCP endpoints combining remote MCP servers, OpenAPI APIs and connectors [7] |
| Pricing | API Management tier pricing | 10,000 free requests per subscription per month, shared across all gateways; beyond that $500 per gateway per month including 10 million requests and $20 per additional million; paid billing starts January 1, 2027 [8] |

Microsoft's own guidance is to use both where it fits: "keep business APIs in API Management service and use AI Gateway for model and tool traffic", and existing AI workloads in other API Management tiers remain supported [7]. For new AI-only workloads, evaluate Azure AI Gateway. If you already run API Management with token limits, caching and custom policies, there is no forced move.

There is also a third entry point. API Management can now be attached to Microsoft Foundry as its AI gateway (preview), so you set token quotas and rate limits for Foundry model deployments from the Foundry portal, and register agents and MCP tools there [1].

The rest of this article uses the API Management policy names, which are documented in detail. The design rules apply to both products.

## Token limits and quotas

Tokens are the main resource of generative AI. Foundry and other providers assign quotas to model deployments as tokens per minute (TPM) [1]. With one app on one deployment, you can set the TPM limit on the deployment itself. Once several apps share a deployment, one app can use the whole quota and block the others [1].

### How the `llm-token-limit` policy works

The policy reference describes these rules [2]:

- **Rate limit:** `tokens-per-minute` caps prompt and completion tokens per minute. When exceeded, the caller receives `429 Too Many Requests`.
- **Quota:** `token-quota` with `token-quota-period` of `Hourly`, `Daily`, `Weekly`, `Monthly` or `Yearly` caps total tokens in a fixed window. When exceeded, the caller receives `403 Forbidden`. Periods start at the UTC timestamp truncated to the unit.
- **Counter key:** any key, for example the subscription ID, the caller IP address or a value from a policy expression such as a team or agent identifier.
- **Prompt estimation:** with `estimate-prompt-tokens="false"`, the policy uses actual usage from the model response, so a request may still reach the backend after the limit is exceeded; later requests are blocked. With `true`, API Management estimates prompt tokens before sending, which saves backend calls but may reduce performance.
- **Streaming:** when the request uses `stream: true`, prompt tokens are always estimated, and completion tokens too.
- **Images:** with streaming or estimation on, each image counts as up to 1,200 tokens, which overcounts.

A combined example for a department-level budget, keyed by subscription:

```xml
<llm-token-limit counter-key="@(context.Subscription.Id)"
    tokens-per-minute="20000"
    token-quota="5000000" token-quota-period="Monthly"
    estimate-prompt-tokens="false"
    remaining-quota-tokens-header-name="x-remaining-quota" />
```

The remaining quota value is an estimate and can be higher than expected; it becomes more accurate as the quota is approached [2]. Do not use it as a billing number.

### Make token use visible

Limits without visibility create angry users. Add the `llm-emit-token-metric` policy with dimensions such as API ID, client IP or a user ID header, so you can filter token use per consumer in Azure Monitor [1]. Enable logging of token usage, prompts and completions for chargeback and audit, and use the built-in dashboard in API Management to see consumption patterns [1]. Decide early whether prompts and completions may be logged at all; they can contain personal data. For the monitoring design itself, see [unit 11 on Azure Monitor architecture](https://www.m365.fm/learn/course/azure-architecture-professional/azure-monitor-architecture/).

### Our recommended limit design

| Consumer type | Counter key | Limit |
|---|---|---|
| Production app | Subscription per app | TPM sized from load tests plus a monthly quota with alert at 80 percent |
| Internal pilot | Subscription per team | Low TPM, small monthly quota |
| Agent | Agent identity or a custom header | TPM plus daily quota, so a looping agent stops the same day |

## Semantic caching

Semantic caching stores completions and returns them for new prompts that are similar in meaning, not only identical [3]. API Management compares the vector proximity of a new prompt to earlier prompts [1]. This reduces calls to the backend, improves response time and can reduce cost [1].

### What you need

From the setup guide [3]:

1. A chat completion deployment for your consumers and a separate **embeddings deployment** used for caching.
2. Managed identity authentication from API Management to the Azure OpenAI APIs.
3. An **Azure Managed Redis** instance with the **RediSearch** module. You can only enable RediSearch when you create a new cache; you cannot add it to an existing one.
4. The Redis instance configured as an external cache in API Management.
5. A backend resource for the embeddings API, then the `llm-semantic-cache-lookup` policy in the inbound section and `llm-semantic-cache-store` in the outbound section [1][3].

The lookup policy takes a `score-threshold` that decides how similar a prompt must be to return a cached answer, an `embeddings-backend-id`, and an optional `vary-by` element to partition the cache [4].

### When caching helps and when it hurts

Caching helps when many users ask the same kinds of questions: HR policies, IT help, product FAQs. It hurts when answers depend on the user, on live data or on the conversation so far. Two rules from practice:

- **Partition the cache.** Use `vary-by` with the user's tenant, department or role where answers differ. Otherwise one user's answer can reach another user who should not see it.
- **Keep a short time to live for changing content.** The Architecture Center warns that caching must be designed so it does not serve stale data [9].

There is also a security detail in the policy reference: linked access is not checked when a backend is referenced through `embeddings-backend-id`. Anyone who can write policies can reference any available backend and send embedding requests through it [4]. Restrict who can edit policies.

## Load balancing across Azure OpenAI and Foundry backends

The video's routing chapter makes the key point: if an app connects straight to one model endpoint, the choice of provider, deployment, region and limits is hard-coded. Changing models becomes a project for every app team. Behind a gateway, the app calls one stable endpoint and the platform team changes routing.

### Backend pools

In API Management, you register each model endpoint as a backend and group them in a **pool** of up to 30 backends [5]. The pool supports these strategies [5]:

| Strategy | Behavior | Typical use |
|---|---|---|
| Round-robin | Even distribution (default) | Several equal standard deployments |
| Weighted | Distribution by weight | Blue-green rollout of a new deployment |
| Priority-based | Higher priority groups first; within a group even or weighted | Provisioned throughput first, standard as overflow |
| Session awareness | Same user session goes to the same backend via a cookie | Chat assistants and conversational agents |

Lower priority groups are used only when all backends in higher priority groups are unavailable because their circuit breakers tripped [5]. That makes the circuit breaker part of the load balancing design, not an add-on.

### Circuit breaker and `Retry-After`

A circuit breaker stops traffic to a backend for a set time after a number or percentage of failures, and returns `503 Service Unavailable` meanwhile [5]. For Azure OpenAI, Microsoft warns that a throttled deployment returns `429` with a `Retry-After` header that can be large, for example one day, and recommends circuit breaker rules that handle `429` and accept the `Retry-After` duration [5]. The AI gateway applies `Retry-After` values dynamically as the trip duration [1]. Limits to know: one rule per backend, rules are approximate because gateway instances do not synchronize, and no circuit breaker in the Consumption tier [5].

### Provisioned throughput with standard overflow

The Architecture Center describes the common pattern: clients first consume all pre-allocated provisioned throughput, then "burst" to a standard deployment for overages [10]. It recommends slightly underprovisioning the provisioned deployment and pairing it with a standard one [10]. In API Management, that is a priority-based pool: provisioned deployment at priority 1, standard deployment at priority 2, circuit breaker on `429` for the first.

Three rules from the multi-backend guide [10]:

- **Standard quota is per subscription, not per instance.** Load balancing across standard instances in the same subscription does not add throughput.
- **Do not build a gateway only to get more quota.** Use Global Standard deployments for that.
- **Do not load balance or fail over between different model versions.** Version X and X+1 can behave differently.

### The unified model API

API Management can also expose several model backends through one OpenAI Chat Completions endpoint and translate requests to OpenAI or Anthropic formats in the background, with model aliases and failover across providers [6]. The video describes this feature as a public preview. That is outdated: as of the November 17, 2026 update of the documentation, the unified model API is generally available in the v2 tiers, and classic tiers get early access through the AI Gateway early release channel [6]. The general capabilities page still says "preview" [1]; trust the feature page.

## Security and safety at the gateway

The video's HR assistant walkthrough shows the security side: the request comes in with an identity, the gateway checks which model and tools that caller may use, applies content safety, logs the call and routes it. Translated into API Management features [1]:

- **Managed identities** from the gateway to Azure AI services, so apps never hold provider keys.
- **OAuth for apps and agents** to reach APIs and MCP servers through credential manager.
- **Content safety** on prompts with the `llm-content-safety` policy and Azure AI Content Safety.
- **MCP servers and A2A agent APIs** behind the same gateway, so each tool call is authorized and logged.

The video's advice for agents is sound: give each agent its own identity, expose small tools for specific tasks instead of broad system access, and treat every prompt and tool response as untrusted. A gateway does not remove the need for checks inside the app and the backend systems. Keep the gateway private where the backends are private; see [unit 14 on Private Link](https://www.m365.fm/learn/course/azure-architecture-professional/azure-private-link-private-endpoints/).

## When not to use a gateway

The Architecture Center is clear that a gateway is a trade-off [9]:

- It can become a **single point of failure**. Multi-region routing adds more domain names, certificates and global routing.
- It **expands the attack surface** and sees raw prompts and responses.
- It **adds latency** to every call and **runtime cost** that grows with each feature.
- Some features **overlap** with what Foundry already provides, such as data zone load distribution.

Microsoft's guidance: do not add a gateway if it puts your service level objectives, data protection or performance targets at risk [9]. Try Global and Data Zone deployments first for throttling problems [9]. If controlling client configuration is as easy as controlling routing at the gateway, the gateway may not be worth it [10]. A single app on a single deployment rarely needs one. Three apps sharing provisioned throughput almost always do.

## Five questions before you scale AI from pilot to production

The second video in this unit, "5 Questions Before Scaling AI From Pilot to Production", argues that AI is not just another workload. It names five checks: scalability, hardware, data intensity, algorithmic complexity and integration. It calls the gap between lab and production the "death zone" and proposes an "AI factory" that brings DataOps, MLOps and GenAIOps together. The video focuses on training and GPUs. Most enterprise generative AI on Azure in 2026 consumes models from Foundry without touching a GPU, so the hardware question becomes a quota question. Here is how each check translates into Azure decisions, with Cloud Adoption Framework guidance.

| Question | What to check on Azure | Guidance |
|---|---|---|
| 1. Will it scale? | Expected TPM at peak, standard or provisioned throughput, Global or Data Zone deployment, gateway with token limits | Monitor TPM and requests per minute to understand usage; budget alerts at several thresholds [13] |
| 2. Is the capacity there? | Quota in the target regions, PTU reservations, failover deployment in a second region | Deploy AI systems across multiple Azure regions and test disaster recovery every quarter [13] |
| 3. Is the data ready? | Data sources, sensitivity, access paths, a golden dataset for evaluation | Identify the data each AI capability needs and make sure it can be accessed securely [11]; maintain golden datasets [13] |
| 4. Can we operate the model? | Evaluation, quality gates, model retirement dates, GenAIOps pipeline | Use GenAIOps for generative AI and MLOps for traditional machine learning; track model retirement dates [13] |
| 5. Does it integrate? | Identity, private networking, business APIs and MCP tools behind the gateway, logging | Grant teams deployment authority within governance boundaries; enforce content filters and block disallowed models with policy [13] |

The Cloud Adoption Framework adds two points that decide whether a pilot ever gets this far. Start with internal, non-customer-facing projects, and add 20 to 30 percent contingency time to estimates [12]. And choose the solution with the least operational responsibility that meets the requirements; more customization needs more specialized skills [11]. If a Microsoft 365 Copilot agent solves the problem, you may not need a custom Azure workload and gateway at all. Microsoft notes that Copilots usually reach a return on investment in days to weeks, while custom Azure AI workloads need weeks to months [12].

## Worked example: HR assistant from pilot to 5,000 users

*Illustrative example, not a customer case.* A company built an HR policy assistant on an Azure OpenAI deployment in Foundry. The pilot ran for 200 users with the app calling the deployment directly with a key. Now HR wants 5,000 users, and IT wants to add two more AI apps on the same models.

1. **Gateway decision.** Three apps will share capacity, so a gateway pays off. The company already runs API Management in a v2 tier for business APIs, so it uses the AI gateway capabilities there and plans to evaluate Azure AI Gateway for later AI-only workloads.
2. **Identity.** API Management authenticates to Foundry with a managed identity. The app's key is removed.
3. **Backends.** One provisioned deployment at priority 1, one standard deployment at priority 2 in the same region, one standard deployment in a second region at priority 3. Circuit breaker on `429` with `Retry-After` accepted.
4. **Token limits.** HR assistant: 30,000 TPM and a monthly quota; other apps get their own subscriptions and smaller limits.
5. **Semantic caching.** General questions such as "What is the parental leave policy?" repeat and are cached. Personal ones such as "How many vacation days do I have left?" call a tool and skip the cache. The cache is partitioned by country, because policies differ, with a short time to live. A new Azure Managed Redis instance with RediSearch is created.
6. **Safety and logging.** `llm-content-safety` on prompts, token metrics per app, prompt logging off for the HR app after a data protection review.
7. **Readiness.** The five questions above are reviewed with HR, security and the works council before go-live. A golden dataset of 150 questions is used to compare answers before and after each model change.

After one month, cost per conversation is visible, a runaway test script was stopped by its daily quota, and the next model upgrade is planned as a weighted rollout instead of a code change in three apps.

## Common mistakes

| Mistake | Why it hurts | Better approach |
|---|---|---|
| Gateway for one app and one deployment | Latency, cost and a new failure point for no gain | Start without; add when apps share models [9][10] |
| Load balancing standard instances in one subscription | No extra throughput; quota is per subscription [10] | Global Standard, more subscriptions or provisioned throughput |
| Mixing model versions in one pool | Inconsistent answers [10] | One version per pool; weighted rollout for upgrades |
| No circuit breaker on Azure OpenAI backends | Requests keep hitting a throttled deployment | Circuit breaker on `429` honoring `Retry-After` [5] |
| Shared semantic cache across tenants or roles | Answers leak between users | Partition with `vary-by` [4] |
| Treating the pilot as production | The "death zone" from the video | Run the five questions and CAF checks first [11][13] |

## Limits, pricing and status (as of December 2026)

- **AI gateway in API Management:** available; feature availability varies by tier [1]. Anthropic Messages API is supported in v2 tiers [1]. The unified model API is GA in v2 tiers and early access in classic tiers [6]. The AI Gateway early release channel is available in classic tiers [1]. AI gateway in Microsoft Foundry is in preview [1].
- **Azure AI Gateway:** generally available since November 2026 [8]. Paid billing starts January 1, 2027: 10,000 free requests per subscription per month, shared across all AI Gateway instances in that subscription; above that, $500 per gateway per month including 10 million requests, plus $20 per additional million [8]. Exact regional prices are published when billing begins [8]. Still in preview: Model Router, Private Link for inbound calls, virtual network integration, the Foundry model connection and threat protection for tool calls [8].
- **Token limit policy:** counts are estimates when streaming or when prompt estimation is on; images may count as up to 1,200 tokens each [2].
- **Semantic caching:** needs Azure Managed Redis with RediSearch enabled at creation time [3].
- **Backend pools:** up to 30 backends; one circuit breaker rule per backend; no circuit breaker in the Consumption tier [5].
- **Model quotas:** TPM and provisioned throughput are set on the model deployments in Foundry, not in the gateway [1].

## FAQ

### What is the AI gateway in Azure API Management?

It is a set of API Management capabilities for AI traffic: importing model APIs, token limits, semantic caching, load balancing with circuit breakers, content safety, token metrics and logging, plus MCP server and A2A agent support. Microsoft states that it extends the existing API Management gateway and is not a separate offering [1].

### What is the difference between Azure AI Gateway and API Management?

Azure AI Gateway is a dedicated product for model and MCP tool traffic, generally available since November 2026 [8]. API Management covers the full API lifecycle and also has AI gateway capabilities. Both share the `Microsoft.ApiManagement` resource provider, and Microsoft suggests keeping business APIs in API Management and AI traffic in AI Gateway [7].

### How do I limit token usage per app in Azure OpenAI?

Put API Management in front of the deployment and add the `llm-token-limit` policy with a counter key per app, for example the subscription ID. Set `tokens-per-minute` for bursts and `token-quota` with a period for budgets. Callers get 429 for the rate limit and 403 for the quota [2].

### Does semantic caching work with Azure OpenAI?

Yes. You need a chat deployment, an embeddings deployment and Azure Managed Redis with RediSearch configured as an external cache in API Management. Then use the `llm-semantic-cache-lookup` and `llm-semantic-cache-store` policies [3][4].

### How do I load balance multiple Azure OpenAI deployments?

Create a backend for each deployment, group them in a backend pool and choose round-robin, weighted or priority-based balancing. Add circuit breaker rules that react to 429 and honor `Retry-After` [5]. For provisioned throughput, put it at the highest priority with a standard deployment as overflow [10].

### Do I need an AI gateway for a single AI app?

Usually not. Microsoft's guidance says a gateway adds latency, cost and a possible single point of failure, and that throttling is often better solved with Global or Data Zone deployments [9]. Add a gateway when several apps or agents share models, or when you need central limits and logging.

## Conclusion and next steps

An AI gateway turns a collection of direct model connections into one controlled path. On Azure, you can build it with the AI gateway capabilities in API Management or with the new Azure AI Gateway; the pattern is the same. The three controls that matter most are token limits per consumer, semantic caching where answers repeat, and priority-based load balancing with circuit breakers across your Azure OpenAI and Foundry deployments. And a gateway is a trade-off: if one app talks to one deployment, you may not need it yet.

The second half of this unit is the bigger lesson. Most AI pilots do not fail on technology. They fail between lab and production, on capacity, data, operations and integration. Answer the five questions before you scale.

Your next steps:

1. List every app and agent that calls a model today, with its keys and deployments.
2. Decide between API Management and Azure AI Gateway for AI traffic, and note the billing start on January 1, 2027.
3. Add token limits and token metrics for the first shared deployment.
4. Design backend pools with circuit breakers before you buy provisioned throughput.
5. Run the five readiness questions with business, security and operations for your next pilot.

This was the last unit of the course. Go back to the [Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/) to review any unit, then take the final test to earn your certificate. Good units to revisit before the test are [API Management](https://www.m365.fm/learn/course/azure-architecture-professional/azure-api-management/) and [FinOps and cost management](https://www.m365.fm/learn/course/azure-architecture-professional/finops-azure-cost-management/). Glossary entries on m365.fm: [AI gateway in Azure API Management](https://www.m365.fm/entity/microsoft-ai-gateway/), [Azure API Management](https://www.m365.fm/entity/azure-api-management/), [semantic caching](https://www.m365.fm/entity/semantic-caching/), [provisioned throughput units](https://www.m365.fm/entity/provisioned-throughput-units/), [Azure Managed Redis](https://www.m365.fm/entity/azure-managed-redis/), [Microsoft Foundry](https://www.m365.fm/entity/microsoft-foundry/), [Model Context Protocol](https://www.m365.fm/entity/mcp/) and [Azure AI Content Safety](https://www.m365.fm/entity/azure-ai-content-safety/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page or in the source file where available. Sources 1 to 6 were read from the public source files of Microsoft Learn on GitHub (MicrosoftDocs/azure-docs, main branch).

1. AI gateway in Azure API Management (ms.date May 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities (S)
2. LLM token limit policy, `llm-token-limit` (ms.date April 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/llm-token-limit-policy (S)
3. Enable semantic caching for LLM APIs in Azure API Management (ms.date August 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/azure-openai-enable-semantic-caching (S)
4. Get cached responses of LLM API requests, `llm-semantic-cache-lookup` (ms.date August 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/llm-semantic-cache-lookup-policy (S)
5. Backends in API Management (ms.date May 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/backends (S)
6. Create and manage a unified model API (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/unified-model-api (S)
7. What is AI Gateway? (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/ai-gateway/overview (S)
8. Azure AI Gateway is now generally available: ship faster, stay in control (November 17, 2026, updated December 4, 2026). Microsoft Tech Community, Azure Integration Services blog. https://techcommunity.microsoft.com/blog/integrationsonazureblog/azure-ai-gateway-is-now-generally-available-ship-faster-stay-in-control/4572644 (S)
9. Access Foundry Models and other language models through a gateway (last updated July 2, 2026). Azure Architecture Center. https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/azure-openai-gateway-guide (S)
10. Use a gateway in front of multiple Azure OpenAI deployments or instances (last updated May 21, 2026). Azure Architecture Center. https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/azure-openai-gateway-multi-backend (S)
11. AI adoption, Cloud Adoption Framework (last updated October 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy (S)
12. AI plan, Cloud Adoption Framework (last updated October 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/plan (S)
13. Manage AI, Cloud Adoption Framework (last updated April 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/manage (S)

Competitor and news pages seen in search results for the competitive analysis (not cited in the article): Azure sample "Smart load balancing for OpenAI endpoints and Azure API Management", Azure Updates posts on the Azure OpenAI token limit and semantic caching policies, Tech Community "New AI gateway capabilities in Azure API Management" (June 2026) and "AI Gateway tier of API Management now in public preview" (July 2026), InfoQ "Azure AI Gateway GA" (November 28, 2026; used only to cross-check preview regions and pricing).

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 20 "AI gateway and AI at scale", final unit. Videos: lE7WW29UHTE "Microsoft AI Gateway: Central Control for AI Traffic" (summary, chapters and German transcript read in parts) and JMEzMxztFPE "5 Questions Before Scaling AI From Pilot to Production" (summary, chapters and German transcript read in parts).
- Outdated in the videos: lE7WW29UHTE calls the product "Microsoft AI Gateway" and the unified model API a public preview. As of December 2026 the API Management feature is called "AI gateway in Azure API Management", a separate product "Azure AI Gateway" is GA, and the unified model API is GA in v2 tiers [1][6][7][8]. JMEzMxztFPE focuses on GPUs and training; reframed as quota and capacity for managed models. Its "AI factory" is the video's own metaphor, not a Microsoft product name.
- Conflict between sources: [1] (May 2026) labels the unified model API as preview; [6] (November 17, 2026) says GA in v2 tiers. Article follows [6]. The GA post [8] is inconsistent on free requests (intro: per gateway; pricing section and footnote: per subscription, shared across instances). Round A resolved it as per subscription, matching the footnote and Microsoft's GA notice in the message center.
- Boundaries: general API Management design is unit 16; Private Link unit 14; monitoring unit 11; FinOps unit 5. Only linked.
- Our recommendation, not from a source: the limit design table, cache partitioning advice beyond `vary-by`, the mapping of the video's five questions to Azure checks, the HR worked example (illustrative), the common mistakes table.
- Volatile: Azure AI Gateway pricing and preview features, unified model API tier coverage, AI gateway in Foundry preview, policy names. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the summaries and German transcripts of lE7WW29UHTE and JMEzMxztFPE and 13 sources opened today. Sources 1 to 6 were read from the MicrosoftDocs/azure-docs GitHub source files (learn.microsoft.com blocks curl); the rest with WebFetch.
- Internal links: course page (3x), units 5, 11, 14, 16 and 19 (slugs from `artikel-slugs.txt`; written in parallel); entities microsoft-ai-gateway, azure-api-management, semantic-caching, provisioned-throughput-units, azure-managed-redis, microsoft-foundry, mcp, azure-ai-content-safety, mirko-peters (all in `data/entities.json`). No next-unit link: final unit points to the course page and final test.
- Word count (`wc -w`, H1 to end of conclusion): 4,539.
- No exam codes, no certification names, no em dashes, no YouTube links.
- Open: the Azure AI Gateway pricing page itself was not opened; pricing is taken from Microsoft's GA post [8] and cross-checked with InfoQ.

### Round A: fact check 2026-12-08

- Verified: Azure AI Gateway GA at Ignite on November 17, 2026; paid billing from January 1, 2027; $500 per gateway per month including 10 million requests, $20 per additional million; preview features (Model Router, Private Link inbound, VNet integration, Foundry model connection, tool threat protection) [8]; shared `Microsoft.ApiManagement` provider and "keep business APIs in API Management" guidance [7]; unified model API GA in v2 tiers and early access in classic tiers (ms.date November 17, 2026) while the capabilities page (May 29, 2026) still says preview [1][6]; `llm-token-limit` 429/403 and 1,200-token image overcount [2]; 30 backends per pool, one circuit breaker rule [5]; RediSearch only at cache creation [3]; CAF AI points [11][12][13].
- Corrected: free tier is 10,000 requests per subscription per month, shared across all AI Gateway instances (GA post pricing section and footnote plus Microsoft's message center GA notice; only the post's intro says per gateway). Source 11 URL updated to the current CAF AI adoption page (`ai/strategy`).
- Note: the GA post's intro says the free requests are "per gateway", its pricing section and footnote say per subscription; per subscription used.
- Open: azure.microsoft.com still has no AI Gateway price list ("exact regional prices will be available when billing begins"); recheck in January 2027.
- Word count (`wc -w`, H1 to end of conclusion): 4,568. No exam codes, no certification names, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Moved the remark on the GA post's inconsistent "per gateway" wording from the Limits section to the Round A notes (editorial detail, not reader content).
- Worked example: caching step rewritten so personal questions clearly bypass the cache.
- Checked: final unit has no next link; conclusion points to the course page and the final test; FAQ (6), course page (2x), previous link (unit 19); no overlap beyond a link with unit 16.
- Open: AI Gateway price list (January 2027), as in Round A.
- Word count (`wc -w`, H1 to end of conclusion): 4,559. No exam codes, no certification names, no em dashes, no YouTube links.
