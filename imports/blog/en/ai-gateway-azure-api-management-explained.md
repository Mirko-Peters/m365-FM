---
title: "AI Gateway in Azure API Management: What It Is, When to Use It"
summary: "The AI gateway in Azure API Management is one control point for model, MCP and A2A traffic: token limits, managed identity, content safety, logging."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [microsoft-ai-gateway, azure-api-management, mcp, a2a-protocol, azure-ai-content-safety, managed-identity]
video: lE7WW29UHTE
video_title: "Microsoft AI Gateway Explained: The Front Door for Your AI"
video_date: 2026-10-20
keypoints:
  - "The AI gateway is a set of Azure API Management capabilities for securing, scaling, monitoring and governing AI models, agents and tools, not a separate product."
  - "It can front language model APIs, remote MCP servers, A2A agent APIs and self-hosted models, from Microsoft Foundry and non-Microsoft providers such as Amazon Bedrock."
  - "The llm-token-limit policy sets tokens per minute or a token quota per counter key and returns 429 or 403 when a caller goes over."
  - "The llm-content-safety policy sends prompts and completions to Azure AI Content Safety and can also check MCP tool and A2A traffic."
  - "The unified model API, which gives clients one OpenAI Chat Completions endpoint across backends, is in preview."
  - "Rule of thumb: put the gateway in place as soon as a second team or a second model shares the same AI capacity."
faq:
  - q: "Is the AI gateway available in every API Management tier?"
    a: "Not every capability is available everywhere. Microsoft states that availability varies by service tier. The llm-token-limit policy is listed for Developer, Basic, Basic v2, Standard, Standard v2, Premium and Premium v2. The Anthropic Messages API schema is supported in v2 tiers only. Check each policy page before you choose a tier."
  - q: "Do apps still need model API keys when they call the AI gateway?"
    a: "Not for Azure backends. API Management can authenticate to Azure AI services with its managed identity, so the provider key never sits in app code. Callers authenticate to the gateway instead, for example with a subscription key or OAuth. In the unified model API, Microsoft documents managed identity for model deployments in Azure; other providers use credentials in headers."
  - q: "Are token limits exact across regions?"
    a: "No. Microsoft states that usage is tracked independently at each gateway, including regional and workspace gateways, and isn't aggregated across the instance. Simultaneous requests can also briefly exceed the limit, because actual usage is only known when responses arrive."
  - q: "What does semantic caching need?"
    a: "Semantic caching uses the llm-semantic-cache-lookup and llm-semantic-cache-store policies. It requires Azure Managed Redis or another RediSearch-compatible external cache and an Embeddings API to compare the meaning of prompts. Only cache answers that don't change per user or over time."
  - q: "Does the AI gateway replace Microsoft Foundry?"
    a: "No. Foundry is where teams build, test and run models and agents. The AI gateway governs the traffic those models, agents and tools create. Microsoft offers an AI gateway integration inside Foundry, in preview, for token quotas, agent registration and MCP tool governance."
---

The AI gateway in Azure API Management is a set of API Management capabilities that puts one control point in front of your AI traffic: model calls, MCP tool calls and agent-to-agent requests. It checks who is calling, enforces token limits, applies content safety, routes to approved backends and logs usage, so each app doesn't have to build those controls itself.

You may see it called Microsoft AI Gateway, but Microsoft Learn describes it as API Management capabilities, not a separate service. It extends the gateway you may already run for normal APIs. In short: use it once more than one team, model or agent shares the same AI capacity.

## What is the AI gateway in Azure API Management?

The AI gateway is a feature set of [Azure API Management](https://www.m365.fm/entity/azure-api-management/), not a model, not an agent builder and not a replacement for Microsoft Foundry. Microsoft Learn describes it as capabilities for securing, scaling, monitoring and governing AI models, agents and tools.

According to Microsoft Learn, it can sit in front of:

- **Language model APIs** in the OpenAI Chat Completions or Responses format, the Anthropic Messages format (v2 tiers only) and the Google Vertex AI format
- **Remote MCP servers**, including existing REST APIs that you expose as MCP servers
- **A2A agent APIs**, where one agent calls another
- **Self-hosted models** and endpoints

Backends can be Microsoft Foundry or non-Microsoft providers such as Amazon Bedrock. The request path stays simple: an app or agent calls the gateway, the gateway applies policies and forwards the call to the approved backend, and the response passes back through the gateway.

## What are the main AI gateway features?

Five capabilities do most of the work. The table maps each one to the policy or feature you configure.

| Problem | AI gateway capability | Policy or feature |
|---|---|---|
| One team uses up shared model capacity | Token rate limits and quotas | `llm-token-limit` |
| Nobody knows who spent the tokens | Token metrics and logging | `llm-emit-token-metric`, logs to Azure Monitor and Application Insights |
| Harmful prompts or prompt attacks | Content safety | `llm-content-safety` |
| Endpoint busy or down | Load balancing and failover | Backend load balancer, circuit breaker |
| Same question asked again and again | Semantic caching | `llm-semantic-cache-lookup`, `llm-semantic-cache-store` |

The backend load balancer supports round-robin, weighted, priority-based and session-aware distribution. The circuit breaker can use the backend's `Retry-After` header to decide how long a backend stays out of rotation. That is how you send customer-facing traffic to your main deployment first and spill over to a second region only when needed.

## How do token limits work in the AI gateway?

The `llm-token-limit` policy limits prompt and completion tokens per counter key, for example per subscription, per app or per caller IP. You can set a rate (`tokens-per-minute`), a quota (`token-quota` with an `Hourly`, `Daily`, `Weekly`, `Monthly` or `Yearly` period), or both.

When a caller exceeds the per-minute rate, the gateway returns **429 Too Many Requests**. When it exceeds the quota, it returns **403 Forbidden**. Two details often trip teams up:

1. With `estimate-prompt-tokens="false"`, the gateway uses the actual usage from the response. A request can reach the model after the limit is already exceeded, and only later requests are blocked. Setting it to `true` estimates prompt tokens up front, at some cost to performance.
2. Counters are tracked per gateway. In a multi-region deployment, each regional gateway counts on its own.

My rule of thumb: give each workload its own counter key and a quota that fits its purpose. A test project and a customer support assistant should never share one bucket. If you also want per-agent traces inside Foundry, see [tracing Foundry agents with Application Insights](https://www.m365.fm/community/u/mirko-p/blog/trace-foundry-agents-application-insights-tokens-latency/).

## How does the AI gateway govern agents and MCP tools?

The gateway governs tools the same way it governs models: every call passes a policy check before it reaches the backend. You can expose an existing MCP server through API Management, or turn a REST API into an MCP server and publish only the operations an agent needs.

Identity is the core control. API Management can authenticate to Azure AI services with a [managed identity](https://www.m365.fm/entity/managed-identity/), so apps don't carry provider keys. When AI apps and agents need OAuth access to APIs or MCP servers, the API Management credential manager handles the authorization. My recommendation: give every agent its own identity, so you can see which agent called a tool and revoke one without breaking the others.

The `llm-content-safety` policy sends prompts and completions to Azure AI Content Safety and blocks content in the Hate, SelfHarm, Sexual and Violence categories at or above a severity threshold you set. With `shield-prompt="true"` it also checks user prompts for prompt attacks. Microsoft states that the policy can check requests and responses of MCP tools and A2A agent APIs too. Blocked requests get HTTP 403; for streamed responses, the gateway stops forwarding events instead. If prompt injection is your main worry, read [Foundry guardrails and prompt shields](https://www.m365.fm/community/u/mirko-p/blog/foundry-guardrails-prompt-shields-block-prompt-injection/) as well.

For discovery, Azure API Center works as the organizational catalog. It registers APIs, MCP servers and skills, and API Management and API Center can synchronize APIs and MCP servers. Whether an agent should use MCP at all is a separate question, covered in [MCP vs API](https://www.m365.fm/community/u/mirko-p/blog/mcp-vs-api-do-enterprises-really-need-mcp/).

## What is the unified model API and is it ready?

The unified model API exposes several model backends through one client endpoint. Clients send requests in the OpenAI Chat Completions format, and API Management translates them to the backend format. Microsoft Learn lists OpenAI Chat Completions and Anthropic Messages as supported backend formats. Aliases let you swap the model behind a name without changing client code, and a `/models` endpoint supports discovery.

The feature is in preview and still rolling out. In classic tiers, early access runs through the AI Gateway Early release channel. My recommendation: use it for new multi-provider pilots, but keep production on standard backends and load balancing until it is generally available. You get most of the "one stable endpoint" benefit without it.

## When should you use the AI gateway in API Management?

The AI gateway makes sense once AI traffic becomes shared traffic: two or more teams on the same model capacity, agents that call business systems, or a finance team asking who caused the AI bill. For a single prototype with one developer, it is extra work you don't need yet.

Start small:

1. Pick one real workload, such as a support assistant that already calls a model.
2. Put its model endpoint behind API Management and switch backend authentication to managed identity.
3. Add `llm-token-limit` with a counter key per app and turn on token logging.
4. Add one `llm-content-safety` rule and test it with real prompts.
5. Add MCP tools one at a time, each with a narrow job.

## Sources

- https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities
- https://learn.microsoft.com/en-us/azure/api-management/unified-model-api
- https://learn.microsoft.com/en-us/azure/api-management/llm-token-limit-policy
- https://learn.microsoft.com/en-us/azure/api-management/llm-content-safety-policy
