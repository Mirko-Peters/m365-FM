# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Platform Azure OpenAI Architecture (2026 Guide) (53 characters) |
| Meta description | Connect Power Automate and Power Apps to Azure OpenAI safely: connectors, API Management token limits, quotas, governance and a reporting agent. (144 characters) |
| Slug | `https://www.m365.fm/learn/course/ai-agent-engineering-professional/power-platform-ai-enterprise-architecture/` |
| Main keyword | Power Platform Azure OpenAI architecture |
| Search intent | Practical and architectural: "How do I connect Power Automate, Power Apps and agents to Azure OpenAI so that it scales, stays secure and does not blow the budget?" Audience: developers, solution architects and platform owners who build AI into Power Platform solutions |
| Secondary keywords | Azure OpenAI connector Power Automate, Azure AI Foundry Inference connector, API Management AI gateway, llm-token-limit policy, Azure OpenAI quota 429, bring your own model prompts, Power Platform data policy AI connector, Copilot reporting agent Graph API plugin |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,593 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Azure OpenAI connector Power Automate Microsoft Learn", "API Management llm-token-limit policy Azure OpenAI AI gateway" and "Power Platform prompts bring your own model Azure AI Foundry". A further search for the exact main keyword could not be run because the shared search budget was used up, so this analysis is based on the result pages of the three searches above.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com connector reference "Azure OpenAI" | reference page | exact actions, auth types, throttling, known limits | no architecture, no gateway, no cost or governance view |
| learn.microsoft.com "AI gateway capabilities in Azure API Management" | about 2,500 | full list of gateway policies | Azure-only view; does not show how Power Platform calls the gateway or how connector tiers change licensing |
| learn.microsoft.com "Bring your own model for your prompts" | about 1,200 | steps to connect a Foundry model to prompts | no comparison with connectors, no quota or cost handling |
| Community blogs (for example matthewdevaney.com on Foundry models in Copilot Studio prompts) | 1,000 to 2,000 | screenshots, step by step | single feature, no gateway, no throttling, no governance |
| GitHub custom connector samples for Azure OpenAI | code | ready-made custom connector | often pinned to old API versions, no security guidance |

**Gaps this article fills:** No ranking page puts the whole path in one picture: Power Platform caller, connector choice and its license tier, API Management as gateway, the model deployment with its quota, and the governance layer around it. None of them points out that the Azure AI Foundry Inference connector is a standard connector while the Azure OpenAI connector is premium, which changes both licensing and data policy design. This article adds a decision table for the three ways to call a model, a token-limit design with real policy attributes, a quota and 429 section based on the August 2026 quota model, two worked examples (a ticket triage flow and a project status reporting agent) and a checklist. Foundry basics, the Copilot Studio vs Foundry decision and extension types are left to other units of the course and only linked.

---

# Power Platform Azure OpenAI Architecture: Connectors, API Management and a Reporting Agent

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A production setup has four parts: the Power Platform caller (an app, a flow or an agent), a connector or prompt that sends the request, Azure API Management as the gateway in the middle, and a model deployment in Microsoft Foundry. The gateway is where you authenticate with managed identity, cap tokens per caller, log usage and stop runaway loops. Pick the connector deliberately, because it sets the license tier and the features you get, and it needs its own data policy classification.

> **Key takeaways**
> - Power Platform has three main routes to a model: prompts (with the default model or your own Foundry model), the Azure OpenAI connector, and the Azure AI Foundry Inference connector. A custom connector to your own gateway is the fourth [1][2][3].
> - The Azure OpenAI connector is premium in Power Apps, Power Automate and Copilot Studio. The Azure AI Foundry Inference connector is listed as standard [1][2].
> - The Azure OpenAI connector does not support function calling or images, and its operations use the 2024-02-15-preview API version [1].
> - API Management's `llm-token-limit` policy returns 429 when a tokens-per-minute limit is hit and 403 when a token quota is used up [5].
> - Foundry quota is scoped to the Azure subscription. Subscription-level quota management started after May 7, 2026 and is rolling out model by model [7].
> - The CoE Starter Kit is no longer actively maintained. Inventory and usage now live in the Power Platform admin center [10].
> - As of December 2026, Power Apps Premium lists at $20 per user per month and rises to $22 on January 1, 2027 for new purchases and renewals [11].

> **About this unit:** This is unit 17 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit helped you [choose between Copilot Studio and Microsoft Foundry](https://www.m365.fm/learn/course/ai-agent-engineering-professional/copilot-studio-vs-microsoft-foundry/). This unit shows how Power Platform solutions call Azure OpenAI models safely at scale and how to build a reporting agent on top of Microsoft 365 data.

## Why most Power Platform AI demos fail in production

The first video of this unit names the gap well: many demos stop at a chatbot. They work until a flow loops, a quota runs out or a security review asks who can call the endpoint. The second video builds something more useful: a reporting agent that answers "where are we on Project Apollo?" from Planner, SharePoint and Teams data.

Three things break first in real projects:

1. **Uncontrolled spend.** Every call costs tokens. A flow that retries in a loop can burn a monthly budget in hours.
2. **Shared quota.** One noisy flow uses the tokens-per-minute that another business-critical flow needs. Both start to see 429 errors.
3. **Key sprawl.** API keys get pasted into connections, environment variables and sometimes into flow actions. Nobody knows which key is used where.

Each has an architectural fix, covered below in build order.

## The four building blocks

The video's four-part split still holds; the table uses current names.

| Block | What sits there | Main job | Owned by |
|---|---|---|---|
| Experience | Power Apps, Dynamics 365, Copilot Studio agents, Microsoft 365 Copilot | Collect input, show results, keep the human in the loop | Makers and app teams |
| Orchestration | Power Automate cloud flows, agent flows, prompts | Prepare data, call the model, handle errors, write results back | Makers and automation teams |
| Gateway | Azure API Management | Authenticate, limit tokens, log, route, cache | Platform or integration team |
| Model | Azure OpenAI model deployments in Microsoft Foundry | Generate text, classify, summarize, embed | AI platform team |

The gateway is optional for a prototype and close to mandatory for production: without it, every flow talks to the model with its own credential and you lose the single place to enforce limits. The model block is an Azure resource with its own subscription, quota and bill, so agree early on who owns it and who pays.

If you need a refresher on what Foundry is and how Azure OpenAI differs from consumer ChatGPT, see [unit 1 on Microsoft Foundry and Azure OpenAI](https://www.m365.fm/learn/course/ai-agent-engineering-professional/microsoft-foundry-azure-openai/).

## Four ways to call a model from Power Platform

Power Platform gives you more than one route to a model. They differ in license tier, features and control.

| Route | Tier and billing | What you get | Main limits |
|---|---|---|---|
| Prompts (prompt builder) with the default model | Uses Copilot Credits; Dataverse must be installed in the environment [4] | Reusable prompts with input variables and knowledge, usable in Copilot Studio, Power Automate and apps [4] | Usage limits and capacity throttling may apply; regional availability varies [4] |
| Prompts with your own Foundry model | As above; the model runs in your Foundry resource [3] | Pick a model per prompt from the Foundry catalog [3] | Chat completion models only; GPT-5 and later are not supported; the Responses API endpoint fails [3] |
| Azure OpenAI connector | Premium in Power Apps, Power Automate and Copilot Studio [1] | Chat completions, embeddings, "on your data" with Azure AI Search (check that feature's retirement status first) [1] | No function calling, no images, 2024-02-15-preview API version, 1,000 calls per connection per 60 seconds [1] |
| Azure AI Foundry Inference connector | Standard in Power Apps, Power Automate and Copilot Studio [2] | One action: create a chat completion against a Foundry model endpoint [2] | API key only, chat completions only, 5,000 calls per connection per 60 seconds [2] |
| Custom connector to your API Management gateway | Custom connectors are premium in Power Platform licensing | Any API surface you publish, with your own auth and policies | You build and maintain the OpenAPI definition |

### When to use prompts

Prompts are the fastest route for makers. You write instructions once, test them in the prompt builder and reuse them in flows, apps and agents [4]. With the bring your own model feature, you connect a deployment from Microsoft Foundry by entering its deployment name, base model name and endpoint URL [3].

Watch the limits. The endpoint must end in `/chat/completions`. The Responses API endpoint returns "Resource not found", and GPT-5 family models are not supported for this feature as of December 2026 [3]. If your team has standardized on GPT-5 class models, prompts with your own model are not the route yet.

### When to use the Azure OpenAI connector

The Azure OpenAI connector is the classic route from Power Automate. It supports three authentication types in Power Platform: API key, Microsoft Entra ID integrated and a deprecated "Default" type for old connections [1]. Managed identity is listed for Logic Apps only [1].

Entra ID integrated is not shareable, and each user needs the Cognitive Services OpenAI User role on the resource [1]. That works for personal flows. For shared business flows, most teams fall back to an API key, which brings back the key sprawl problem. A gateway with managed identity solves it.

The connector's feature set is frozen at an older API version: no function calling and no images in message content [1]. If you need tool calls or vision, call the model through your own gateway with a custom connector or move the logic into a Foundry agent.

### The tier surprise with the Foundry Inference connector

The Azure AI Foundry Inference connector is listed as a standard connector in Power Automate, Power Apps and Copilot Studio [2]. That has two consequences.

- **Licensing:** a flow that uses only standard connectors runs under Microsoft 365 rights. A flow that uses the premium Azure OpenAI connector needs a premium license for its users. Switching connectors can change the license bill.
- **Data policy:** standard does not mean safe. New connectors land in the default data policy group, which is Non-Business unless an admin changed it [8]. Decide on purpose whether makers may combine this connector with business connectors such as SharePoint or Dataverse.

The connector authenticates with an API key only [2]. That is fine behind a gateway that issues scoped keys and risky when it points straight at a model endpoint.

## Tune each task, do not share one configuration

The video makes a point that many teams miss: sentiment analysis, summarization and text generation need different settings. The table below is our recommendation, not a Microsoft rule.

| Task | Temperature | Max output tokens | Output format | Deployment hint |
|---|---|---|---|---|
| Classification and sentiment | 0 to 0.2 | Small (for example 20 to 50) | Fixed label list or JSON | Small, fast model; high request volume |
| Summarization | 0.2 to 0.4 | Medium | Plain text with a length rule | Mid-size model |
| Drafting replies or reports | 0.5 to 0.8 | Larger | Template with sections | Larger model; lower volume |

Both connectors expose temperature, top_p and max_tokens on the chat completion action [1][2]. Set them per action, not per environment.

Separate deployments per task type pay off: a classification flow running 20,000 times a day should not compete for tokens-per-minute with a drafting flow running 200 times.

## Azure API Management as the AI gateway

API Management sits between Power Platform and the model. Microsoft documents a set of AI gateway capabilities for language model APIs that use the OpenAI Chat Completions or Responses API, models in Microsoft Foundry, other providers and self-hosted models [6].

| Capability | Policy or feature | What it does [6] |
|---|---|---|
| Token limits | `llm-token-limit` | Tokens-per-minute limit or a token quota per hour, day, week, month or year, keyed by subscription, IP or a custom expression |
| Token metrics | `llm-emit-token-metric` | Sends token counts to Azure Monitor and Application Insights with custom dimensions |
| Semantic caching | `llm-semantic-cache-store` and `llm-semantic-cache-lookup` | Reuses completions for similar prompts; needs Azure Managed Redis or another RediSearch-compatible cache |
| Load balancing | Backend pool | Round-robin, weighted, priority or session-aware; priorities can favor provisioned throughput deployments |
| Circuit breaker | Backend circuit breaker | Stops sending to an unresponsive backend, using its Retry-After header |
| Content safety | `llm-content-safety` | Moderates prompts and responses with Azure AI Content Safety, optionally with Prompt Shields |
| Managed identity | Backend credentials | Authenticates to Foundry without API keys |

### Authentication on both sides

**Gateway to model.** Turn on a managed identity for the API Management instance, give it the Cognitive Services OpenAI User role on the Foundry resource and add the `authentication-managed-identity` policy for the resource `https://cognitiveservices.azure.com` [9]. Importing the API directly from Microsoft Foundry automates these steps [9]. No model key ever leaves Azure.

**Caller to gateway.** Register an app in Microsoft Entra ID for the AI API and validate tokens with `validate-azure-ad-token` before the backend policies run [9]. Microsoft frames this OAuth layer as defense in depth, not as a replacement for backend authentication [9]. In Power Platform, the matching piece is a custom connector with OAuth 2.0 against that app registration. For service flows that run unattended, a subscription key per flow or per environment is the pragmatic option. Store it as a secret, not in plain text.

### A token limit design that stops runaway flows

The `llm-token-limit` policy needs a counter key and either a tokens-per-minute limit, a token quota with a period, or both [5]. The response codes differ, which helps when you debug:

- **429 Too Many Requests** when the tokens-per-minute rate is exceeded [5].
- **403 Forbidden** when the token quota for the period is used up [5].

A sample from Microsoft combines both, keyed by API Management subscription [5]:

```xml
<llm-token-limit
    counter-key="@(context.Subscription.Id)"
    tokens-per-minute="5000"
    token-quota="100000"
    token-quota-period="Monthly"
    estimate-prompt-tokens="false"
    remaining-tokens-header-name="x-remaining-tokens" />
```

Our recommended design for Power Platform:

1. Create one API Management subscription per environment or per critical flow. The subscription ID becomes the counter key.
2. Give classification flows a high tokens-per-minute limit and a modest monthly quota. Give drafting flows a lower rate.
3. Set `estimate-prompt-tokens` to `true` for callers that send very large prompts. The gateway then rejects them before the model is called [5].
4. Read the `x-remaining-tokens` header in critical flows and slow down before you hit 429.

### Logging and chargeback

Add `llm-emit-token-metric` with dimensions such as API ID and a caller header [6]. Ask each flow to send a header with its environment and flow name. Now a workbook in Azure Monitor can show token use per environment, which is the basis for chargeback.

Add tags to the Foundry resource and the API Management instance, such as cost center and owner, so the Azure bill can be split by team. This is standard Azure practice; plan the tag names with your finance team before the first deployment.

## Quotas and 429 errors on the model side

The gateway limits what each caller may use. The model deployment has its own limit, set by Azure.

As of the quota page updated August 20, 2026, quota is scoped to the Azure subscription, not the tenant. Subscription-level quota management started after May 7, 2026, first for a few models and "soon all models". Under it, Global Standard deployments of the same model and version share one quota pool across all regions in a subscription. Data Zone Standard deployments share one pool per data zone, for example the EU [7].

| Deployment type | What it means for Power Platform callers [7] |
|---|---|
| Global Standard | Pay as you go; traffic routed to the data center with the best availability; quota shared across regions |
| Data Zone Standard | Pay as you go; traffic stays in a data zone such as the EU; quota shared per zone |
| Standard | Regional pay as you go |
| Provisioned throughput (PTU) | Dedicated capacity; approved PTU quota is a limit, not a reservation |

Quota comes in tiers that increase automatically with usage and payment history [7]. When you exceed your limit, the model returns 429. Microsoft notes you can see 429s even when the usage metrics look below quota, and that exceeding your tier can more than double latency for bursty traffic [7].

What to do about it [7]:

- Build retry logic. In Power Automate, use the action's retry policy with exponential intervals, and never wrap a model call in an unbounded "Do until" loop.
- Ramp workloads up gradually. A batch flow that starts 5,000 runs at 8:00 is a spike.
- Request more quota in the Foundry portal under **Manage > Quota**, or move quota between deployments.
- For latency-critical, high-volume work, consider provisioned throughput and let the gateway prefer it with a priority backend pool [6][7].

Check data residency before you pick Global Standard; for EU-only processing, discuss Data Zone Standard with an EU zone.

## Worked example 1: a ticket triage flow

A service desk receives about 3,000 tickets a day. A cloud flow reads each new ticket, asks the model for a category, a sentiment and a two-sentence summary, and writes the result to Dataverse.

**Version 1, the demo.** The flow uses the Azure OpenAI connector with an API key. One prompt does all three tasks with temperature 0.7. It works in testing.

**What went wrong.** In the second week, a change in the ticket system re-fired the trigger for old tickets. The flow ran 40,000 times in a day. Each call used about 1,500 tokens, so the day consumed roughly 60 million tokens. Other flows on the same deployment got 429 errors. Nobody noticed until the monthly invoice. The video describes a similar incident with runaway API calls, which is why this pattern deserves a design answer, not just a fix.

**Version 2, the production design.**

1. The flow calls a custom connector that points to API Management, not the model.
2. API Management authenticates to Foundry with managed identity. There is no model key in Power Platform.
3. The triage subscription has a limit of 30,000 tokens per minute and a daily token quota of 6 million tokens. Normal load is about 4.5 million tokens per day (3,000 tickets × 1,500 tokens), so the quota leaves headroom but stops a 40,000-run storm early with a 403.
4. Classification and summary are split. Category and sentiment use a small model, temperature 0, and a JSON output with a fixed label list. The summary uses a second call with a length rule.
5. The flow checks a "processed" flag in Dataverse before calling the model, which removes duplicate runs.
6. Token metrics go to Application Insights with the dimension "flow name". An alert fires when daily tokens exceed 120 percent of the seven-day average.

The quota of 6 million tokens stops a 60-million-token storm after about 4,000 calls. The flip side: once the quota is used up, legitimate tickets also get 403 until the period resets. The flow treats 403 as "park the ticket in a queue and alert the owner", not as a failure to retry.

## Worked example 2: a project status reporting agent

The second video builds an agent that answers "where are we on Project Apollo?" Project data is split across Planner tasks, approvals in a SharePoint list and Teams conversations. The video calls the result a "Copilot plugin". In current Microsoft 365 terms, this is an API plugin action inside a declarative agent.

### What changed since the video

API plugins are actions of declarative agents. Microsoft states they "aren't standalone installable plugin packages: only the containing agent can access their functions and tools" [12]. A plugin needs an OpenAPI description of the REST API and a plugin manifest; the current manifest schema version is 2.4 [12]. The video also says "Azure Active Directory", which is now Microsoft Entra ID.

For a full comparison of declarative agents, plugins and connectors, see [unit 12 on ways to extend Microsoft 365 Copilot](https://www.m365.fm/learn/course/ai-agent-engineering-professional/extend-microsoft-365-copilot/). Here we focus on the reporting design.

### Design steps

1. **Map the data.** List each question the agent must answer and the API that holds the answer. Planner tasks and SharePoint list items are reachable through Microsoft Graph. Decide whether Teams messages are needed at all; they are noisy and sensitive.
2. **Build a thin API.** Do not expose raw Graph to the agent. Build a small API (for example an Azure Function behind API Management) with two or three operations such as `getProjectStatus(projectName)` and `getOpenApprovals(projectName)`. The API calls Graph, filters, and returns a compact JSON summary.
3. **Describe it in OpenAPI.** Short operation descriptions and clear parameter names help Copilot pick the right call. Microsoft notes that response quality may degrade with more than 10 functions in a plugin, and that up to five plugins are always injected into the prompt [12]. Keep it small.
4. **Pick authentication.** API plugins support Microsoft Entra SSO, OAuth 2.0 authorization code flow, API key and anonymous access [13]. For data that must be trimmed to the user's permissions, use Entra SSO or OAuth with delegated scopes. If you use OAuth with the Microsoft identity platform and need token refresh, add `offline_access` to the scope field [13].
5. **Register the auth config.** The auth config lives in the Microsoft Enterprise token store and the manifest references it by ID. You can create it with the Microsoft 365 Agents Toolkit, the Teams Developer Portal or the Work IQ Dev Tools command line [13].
6. **Handle throttling.** Graph returns 429 with a Retry-After header when it throttles. Wait for that interval before retrying, avoid polling, and prefer delta queries or change notifications for repeated scans [14]. Requests inside a JSON batch are throttled one by one, and a 429 can hide inside a batch response that has status 200 [14].
7. **Keep writes explicit.** Copilot asks the user before it first sends data to a plugin. Read-only tools then run without confirmation, while tools that modify data keep asking [12]. If you later add "mark task complete", keep that confirmation on.

### Least privilege in practice

Ask for delegated read scopes only for what the API reads. Avoid application permissions that read all sites or groups. Document every scope with its reason; security reviews ask for this first.

### Where Power Platform fits

The same thin API can be exposed as a custom connector in Power Platform. A scheduled flow then calls `getProjectStatus` every Monday, passes the result to a prompt that writes a status email, and posts it to the project channel. One API, two consumers: the agent for questions on demand, the flow for the weekly report.

## Governance, cost and compliance

The video ends with governance, and that is the right order of importance for scale.

### Power Platform side

- **Data policies.** Classify the Azure OpenAI connector, the Foundry Inference connector and your custom AI connector on purpose. Connectors in different groups cannot share data in one app or flow [8]. Tenant-level policies can classify custom connectors by host URL pattern, so you can allow your gateway's host and block everything else [8].
- **Inventory.** The video recommends the Center of Excellence Starter Kit. As of December 2026, Microsoft states the kit is no longer actively maintained and points to the Power Platform admin center for inventory, usage, monitoring and actions, including agents created across the tenant [10]. Use the admin center first. The video's per-request cost figures are also dated, so we do not repeat them.
- **Environments.** Keep AI flows in dedicated environments with their own data policy. A sandbox for experiments and a production environment with tighter rules is the minimum.

### Azure side

- One Foundry resource per data classification, not per maker.
- API keys on the model resource only as a break-glass option; the gateway uses managed identity [9].
- Token metrics and alerts per caller [6].
- Content safety at the gateway with `llm-content-safety` if prompts come from end users [6]. Prompt injection gets its own unit; see the [next unit on prompt injection defense](https://www.m365.fm/learn/course/ai-agent-engineering-professional/prompt-injection-defense/).

## Architecture checklist

- [ ] The owner of the Foundry resource, its subscription and its budget is named.
- [ ] Each task type has its own model deployment or at least its own gateway subscription.
- [ ] Power Platform callers go through API Management, not straight to the model endpoint.
- [ ] API Management authenticates to Foundry with managed identity [9].
- [ ] `llm-token-limit` is set per caller with a rate and a quota [5].
- [ ] Token metrics flow to Azure Monitor with caller dimensions [6].
- [ ] AI connectors are classified in the data policy on purpose [8].
- [ ] The license impact of premium connectors is calculated before rollout [1][11].
- [ ] Every Graph scope used by a reporting agent is documented and minimal.

## Common mistakes

- **Pasting API keys into flows.** Keys end up in run history and exports. Use a gateway with managed identity.
- **Treating 429 as an outage.** It is a rate signal. Honor Retry-After and smooth the load.
- **Ignoring the connector tier.** Moving a flow from the Foundry Inference connector to the Azure OpenAI connector makes it premium [1][2].
- **Building the reporting agent on raw Graph.** The model sees too much data and too many functions. Put a thin API in front.
- **Assuming prompts support every model.** GPT-5 class models and the Responses API are not supported with your own model in prompts as of December 2026 [3].

## Limits and licensing as of December 2026

| Item | Value | Source |
|---|---|---|
| Azure OpenAI connector tier | Premium in Power Apps, Power Automate, Copilot Studio | [1] |
| Azure OpenAI connector throttling | 1,000 calls per connection per 60 seconds | [1] |
| Azure AI Foundry Inference connector tier | Standard | [2] |
| Azure AI Foundry Inference connector throttling | 5,000 calls per connection per 60 seconds | [2] |
| Prompts billing | Copilot Credits | [4] |
| BYOM in prompts | Chat completion models only, no GPT-5 family | [3] |
| Quota scope | Azure subscription; shared pools per model and version, rolling out since May 2026 | [7] |
| `llm-token-limit` responses | 429 for rate, 403 for quota | [5] |
| Power Apps Premium list price | $20 per user per month; $22 from January 1, 2027 for new purchases, renewals and co-terminations | [11] |

Model token prices vary by model, deployment type and region; check current Azure pricing before you size a budget.

## FAQ

### How do I use Azure OpenAI in Power Automate?

Use the Azure OpenAI connector's chat completion action, the Azure AI Foundry Inference connector, or a prompt. For production, call your own API Management gateway through a custom connector so you can limit tokens and avoid API keys in flows [1][2][6].

### Is the Azure OpenAI connector premium?

Yes. As of December 2026 it is premium in Power Apps, Power Automate and Copilot Studio and standard in Logic Apps [1]. The Azure AI Foundry Inference connector is listed as standard [2].

### Does the Azure OpenAI connector support function calling?

No. Microsoft lists function calling and images in message content as unsupported [1]. Use a Foundry agent or a custom connector to your own API for tool calls.

### How do I stop Power Automate from using too many Azure OpenAI tokens?

Put API Management in front of the model and set `llm-token-limit` with a tokens-per-minute rate and a token quota per caller. The gateway returns 429 for rate and 403 for quota [5]. Add token metrics and alerts per flow [6].

### Why do I get 429 errors from Azure OpenAI?

Your deployment exceeded its rate limit. Retry with backoff, ramp up load gradually, request more quota under Manage > Quota in Foundry, or move to provisioned throughput [7].

### Can I use my own Foundry model in Power Platform prompts?

Yes, with chat completion models from the Foundry catalog. GPT-5 family models and the Responses API endpoint are not supported for this feature as of December 2026 [3].

## Conclusion and next steps

Enterprise AI on the Power Platform is an architecture question, not a prompt question. Pick the route to the model with its license tier in mind. Put API Management in the middle, authenticate with managed identity and cap tokens per caller. Watch quota at the subscription level and design flows that back off instead of looping. For reporting, put a thin API between the agent and Microsoft Graph and keep scopes minimal.

Next steps:

1. Draw your current AI call paths and mark every API key.
2. Stand up an API Management gateway with managed identity and one `llm-token-limit` policy.
3. Move one high-volume flow behind it and compare token use for a week.
4. Classify every AI connector in your data policies.
5. Continue with the [next unit on prompt injection defense](https://www.m365.fm/learn/course/ai-agent-engineering-professional/prompt-injection-defense/), because a gateway and a reporting agent are both new attack surfaces. For the ground rules on answering from sources, see [unit 20 on grounding against hallucinations](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-grounding-hallucinations/).

Watch both videos and take the final test in the [AI Agent Engineering Professional course](https://www.m365.fm/learn/course/ai-agent-engineering-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He helps organizations plan, build and govern solutions on Microsoft 365, the Power Platform and Azure AI.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked today.

1. Azure OpenAI connector reference. Microsoft Learn. https://learn.microsoft.com/connectors/azureopenai/ (S)
2. Azure AI Foundry Inference connector reference. Microsoft Learn. https://learn.microsoft.com/en-us/connectors/azureaifoundryinference (S)
3. Bring your own model for your prompts (last updated August 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/byo-model (S)
4. Overview of prompts (last updated September 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/prompts-overview (S)
5. Limit large language model API token usage, llm-token-limit policy (last updated May 6, 2026). Microsoft Learn. https://learn.microsoft.com/azure/api-management/llm-token-limit-policy (S)
6. AI gateway capabilities in Azure API Management (last updated May 29, 2026). Microsoft Learn. https://learn.microsoft.com/azure/api-management/genai-gateway-capabilities (S)
7. Azure OpenAI in Microsoft Foundry quotas and limits (last updated August 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits (S)
8. Connector classification for data policies (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/dlp-connector-classification (S)
9. Authenticate and authorize access to AI APIs in Azure API Management (last updated December 24, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/api-management-authenticate-authorize-ai-apis (S)
10. Microsoft Power Platform CoE Starter Kit (last updated May 7, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/guidance/coe/starter-kit (S)
11. Power Apps Premium price update, effective January 1, 2027 (announced September 9, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
12. API and MCP plugins for Microsoft 365 Copilot declarative agents (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/overview-api-plugins (S)
13. Configure authentication for API plugins (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/extensibility/plugin-authentication (S)
14. Microsoft Graph throttling guidance (last updated January 15, 2025). Microsoft Learn. https://learn.microsoft.com/graph/throttling (S)

# Editorial notes

- Course: AI Agent Engineering Professional (`ai-agent-engineering-professional`), unit 17 "Enterprise AI with Power Platform". Videos: CtV-PbyEqTA "Enterprise AI with Power Platform and Azure OpenAI" (CoE Starter Kit recommendation flagged as outdated [10]; per-request cost examples not repeated; runaway API call incident only referenced in general terms), K6TsHy0-6oo "Build a Copilot Plugin for Project Status Across Microsoft 365" (no German transcript; "Copilot plugin" and "Azure Active Directory" flagged as outdated terms [12]).
- No pre-written source article existed for this course. Facts researched today on Microsoft Learn and microsoft.com.
- Boundaries: Foundry basics (unit 1), extension types (unit 12), Copilot Studio vs Foundry (unit 16), prompt injection (unit 18), grounding (unit 20) only linked.
- Own recommendations, labeled or phrased as such: task tuning table, token limit design, both worked examples (numbers invented for illustration: 3,000 × 1,500 = 4.5 million; 40,000 × 1,500 = 60 million; 6 million / 1,500 = 4,000 calls), checklist, thin API pattern.
- Statements from general knowledge, not from an opened page: custom connectors are premium in Power Platform licensing; flows with only standard connectors run under Microsoft 365 rights; Azure tagging for chargeback; Key Vault-backed environment variables; Graph scope examples kept generic on purpose.
- The `llm-content-safety` policy element name was confirmed on its policy reference page in Round A.
- [1] shows no last updated date in the fetched content; operations use the 2024Feb15Preview API version. [2] shows no preview label and no date.
- Competitive analysis: the search for the exact main keyword could not be run (shared search budget exhausted); analysis based on three related searches.
- Volatile: connector tiers [1][2], BYOM model support [3], quota model [7], CoE status [10], price [11]. Recheck monthly until March 2027.

## Review log

### Round 1: draft 2026-12-04

- Draft written from Microsoft Learn research and the English video summaries of CtV-PbyEqTA and K6TsHy0-6oo, plus keyword scans of the German transcript of CtV-PbyEqTA.
- Internal links: course page (3x), unit 16 (previous), unit 18 (next, 2x), units 1, 12, 20; author entity mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4,549 after trimming a "what the videos say" section; outdated video statements are flagged inline (worked example 2, governance).
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Rechecked today on Microsoft Learn and microsoft.com: Azure OpenAI connector (premium, auth types, 1,000 calls/60 s, no function calling or images) [1]; Foundry Inference connector (standard, API key, 5,000 calls/60 s, no preview label) [2]; BYOM limits (no GPT-5 family, no Responses API) [3]; `llm-token-limit` 429/403 and `estimate-prompt-tokens` [5]; Power Apps Premium $20 to $22 from January 1, 2027 [11].
- Corrected: the quota page says subscription-level quota management started after May 7, 2026 and rolls out model by model ("soon all models"); the article had stated cross-region sharing for Global Standard as fully in effect since May 7 (takeaway, quota section, limits table) [7].
- Corrected: `llm-content-safety` (element name confirmed on its policy page, updated August 19, 2026) checks prompts and responses, with an optional Prompt Shields setting.
- Softened: "on your data" in the Azure OpenAI connector row now carries a retirement-status caveat. Unit 5 notes report Azure OpenAI On Your Data retired on October 14, 2026; not verified in this round (fetch budget exhausted). Recheck and, if confirmed, drop that feature from the row.
- Not rechecked: [4], [6], [8], [9], [10], [12] to [14] (fetch budget). Word count now 4,582.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer before the first H2 answers the architecture question; keyword in H1, short answer and several H2s. Meta title 53 and description 144 characters (counts corrected). FAQ 6 real-search questions. Course page 2x, unit 16 (previous) and unit 18 (next) correct.
- Expert fix: worked example 1 now explains that a used-up daily quota also blocks legitimate tickets with 403 and that the flow should queue and alert instead of retrying.
- Wording: the connector does not decide the data policy group; it needs its own classification. Removed the "five rows for four routes" filler and shortened the four-part intro.
- Open: Azure OpenAI On Your Data retirement still not verified (fetch budget ran out again); the connector page itself shows no retirement notice. Word count 4,593.
