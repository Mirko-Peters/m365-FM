# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure OpenAI in Power Platform: Developer Guide 2026 (52 characters) |
| Meta description | Bring Foundry models and AI Builder into Power Apps and flows: prompts, AI functions, BYOM, API Management gateway, confidence scores and Copilot Credits. (154 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-openai-power-platform/` |
| Main keyword | Azure OpenAI Power Platform |
| Search intent | Decision and how-to for developers: "What is the right way to call Azure OpenAI or other Foundry models from Power Apps and Power Automate, what does it cost, and how do I keep it secure and reliable?" Audience: pro developers and architects who own AI features in Power Platform solutions |
| Secondary keywords | AI Builder prompts Power Apps, Run a prompt Power Automate, bring your own model prompts Foundry, Azure OpenAI connector Power Automate, API Management AI gateway token limit, AI Builder credits end, Copilot Credits AI Builder rate, AI Builder confidence score, Power Fx AI functions |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4152 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Azure OpenAI Power Platform integration Power Apps Power Automate custom connector API Management". The first page shows a 2023 Tech Community post on building apps with OpenAI and Power Platform, Microsoft Reactor event pages, a Low-Code blog tag page, the community custom connector for Azure OpenAI on GitHub, the Azure OpenAI connector reference on Learn and forum threads.

| Page | approx. words | Strengths | Gaps for a developer |
|---|---|---|---|
| Tech Community post (2023) | 1,500 | early architecture idea | predates prompts, Copilot Credits, Foundry and the v1 API |
| Azure OpenAI connector reference | 1,200 | actions, auth types, throttling | no guidance on when not to use it |
| GitHub custom connector samples | 500 | quick start | API key in the connection, old preview API versions |
| Forum threads | short | real errors | no structure, no cost model |

**Gaps this article fills:** No ranking page compares all current ways to use a model in Power Platform (Power Fx AI functions, AI Builder prompts, bring your own Foundry model, the Azure OpenAI connector, an API Management gateway to Foundry) with their limits and the new Copilot Credit cost model after the end of AI Builder credits. This article adds a gateway setup with token limits, a confidence-based routing pattern and cost arithmetic, as of December 2026.

---

# Azure OpenAI in Power Platform: Foundry Models and AI Builder in Apps and Flows

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** For most Power Platform scenarios, start with AI Builder prompts or the prebuilt Power Fx AI functions: they run on managed Azure OpenAI models, need no Azure resource and are billed in Copilot Credits [5][6][7][3]. When you need a specific model, your own content filters or your own Azure quota, connect a Microsoft Foundry deployment to a prompt (bring your own model) or call Foundry through Azure API Management and a custom connector [10][13][17]. Put API Management in front of any direct model endpoint so you get managed identity, token limits and usage metrics [13][14][15]. Route low-confidence AI output to a human instead of trusting it blindly [18].

> **Key takeaways**
> - AI Builder credits are ending. Since November 1, 2026, new or renewed licenses no longer include seeded AI Builder credits; AI features then run on Copilot Credits [1][2].
> - Pay-as-you-go: 1 Copilot Credit = $0.01. A standard-tier prompt costs 1.5 credits per 1,000 tokens; document processing costs 8 credits per page [2][3].
> - Default prompt model is GPT-4.1 mini (basic rate). GPT-4.1, GPT-5 chat and GPT-5 reasoning are other managed options [8].
> - Bring your own model in prompts supports chat completion endpoints only, not GPT-5 family models, and no extra Copilot Credits for model processing [10][3].
> - The Azure OpenAI connector is premium, limited to 1,000 calls per connection per minute, and does not support function calling or images [11].
> - An AI Builder action makes a flow premium [2].

> **About this unit:** This is unit 20 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm for professional developers. It covers how to bring Microsoft Foundry models and AI Builder into Power Platform solutions safely and at a known cost. The previous unit covered [declarative agents and API plugins](https://www.m365.fm/learn/course/power-platform-developer-advanced/declarative-agents-api-plugins/). This is the last unit of the course.

## What the unit videos say, and what changed since

This unit has three videos. "How to Build Enterprise AI with Power Platform & Azure OpenAI" describes four building blocks: Power Apps or Dynamics 365, Power Automate, the Azure OpenAI endpoint and Azure API Management. It shows why sentiment, summaries and text generation need different settings, tells of a runaway flow that caused uncontrolled API calls, and recommends throttling, tagging and Azure Cost Management. "AI Builder for Beginners" explains prebuilt and custom models, credits and premium licensing. "The Probability Shift" argues that if-then logic breaks on messy data and recommends confidence scores with green, yellow and red zones, dual-path validation and human review.

The architecture advice in the videos holds. Some details have changed:

- **Names.** The service is now "Azure OpenAI in Microsoft Foundry Models", and Azure AI Foundry is now Microsoft Foundry [12][16].
- **AI Builder pricing.** The beginner video quotes an add-on of about one million credits for about $500 per month and seeded credits in premium licenses. Those AI Builder credits are being phased out: end of sale for add-ons on November 1, 2025, and no seeded credits in new or renewed licenses from November 1, 2026 [1]. Plan with Copilot Credits.
- **Overage.** The beginner video says overage is a grace period and not billed. Learn says something narrower: if AI Builder credit computation is delayed, the resulting overage is not billed. Once computed, runs fall back to Copilot Credits or are blocked [1][2].
- **Governance tooling.** The enterprise video recommends the Center of Excellence Starter Kit. As of December 2026 the kit no longer receives feature updates and issues are no longer reviewed. Microsoft points to Inventory, Usage, Monitor and Actions in the Power Platform admin center instead [23].
- **Prompt model versions.** Some Learn pages still say prompts run on GPT-4o mini and GPT-4o [5]. The current model settings page lists GPT-4.1 mini as default, plus GPT-4.1 and GPT-5 models [8].

## Five ways to use Azure OpenAI models in Power Platform

| Option | Model and hosting | Where you call it | Auth and governance | Billing | Best for |
|---|---|---|---|---|---|
| 1. Power Fx AI functions | Managed by Microsoft | Canvas apps (`Environment.AISummarize` etc.), low-code plug-ins | Platform | Copilot Credits or AI Builder credits | Quick classify, summarize, translate, reply [7] |
| 2. AI Builder prompts | Managed models (GPT-4.1 mini default) | Power Apps `.Predict`, Power Automate "Run a prompt", Copilot Studio | Platform, content moderation settings | Copilot Credits by token tier [3][8] | Reusable, tested prompts with typed inputs [5][6] |
| 3. Prompt with your own Foundry model | Your deployment in Foundry | Same as option 2 | "Azure AI Foundry" connector, DLP policy | Foundry token cost, no extra Copilot Credits for processing [3][10] | Specific model, your own quota and filters |
| 4. Azure OpenAI connector | Your Azure OpenAI resource | Power Automate, Power Apps, Copilot Studio | API key or Entra ID per user | Premium license plus Azure tokens [11] | Simple chat completions and embeddings |
| 5. API Management + custom connector | Any Foundry or compatible endpoint | Any Power Platform host via custom connector | Managed identity to backend, token limits, metrics | Premium license plus Azure tokens plus APIM | Enterprise scale, many apps, cost control [13][17] |

A simple decision path:

1. If a prebuilt AI function does the job, use it. No prompt to maintain.
2. If you need your own instructions, inputs and output format, build a prompt. It stays inside the solution and is reusable.
3. If you need a model the managed list does not have, or your own Azure quota, connect your Foundry deployment to the prompt.
4. If you need full API control (Responses API, tool calling, streaming, structured output, other providers) or many consumers on one endpoint, put API Management in front of Foundry and expose it as a custom connector.
5. Use the Azure OpenAI connector only for simple cases that fit its limits.

## Options 1 and 2: AI functions and prompts

### Power Fx AI functions

Dataverse provides prebuilt AI functions: `AIClassify`, `AIExtract`, `AIReply`, `AISentiment`, `AISummarize`, `AISummarizeRecord` and `AITranslate` [7]. In canvas apps, add the **Environment** data source and call them in the `Environment` namespace with a single record argument. They are behavior functions, so store the result with `Set` [7]:

```powerfx
// Button.OnSelect
Set(
    varCategory,
    Environment.AIClassify(
        { Text: txtTicket.Text, Categories: ["Billing", "Access", "Hardware", "Other"] }
    ).Classification
);
Set(varSummary, Environment.AISummarize({ Text: txtTicket.Text }).SummarizedText)
```

Learn notes that `AIExtract` is still in development and might not work properly [7]. The same functions work in Dataverse low-code plug-ins, for example `Set(Summary, AISummarize(Description))` on the Email table, which is a preview scenario [7].

### Prompts in Power Apps

Prompts need Dataverse in the environment, a region where the models are available and Copilot Credits; usage can be throttled [9]. A prompt is created and tested in the prompt builder and then added as a data source. You call it with `.Predict` [5]:

```powerfx
Set(varResult, 'Ticket triage'.Predict(txtTicket.Text));
// label text
varResult.text
```

If the prompt returns JSON, parse it in the app with `ParseJSON` and typed conversions, so a malformed answer fails in one place and not across the screen. That is practice advice, not a documented requirement.

### Prompts in Power Automate

The action is called **Run a prompt** (renamed from "Create text with GPT using a prompt" in May 2025) [6]. To track cost per run, read the token counts from the action output [4]:

```text
outputs('Run_a_prompt')?['body/responsev2/predictionOutput/promptTokens']
outputs('Run_a_prompt')?['body/responsev2/predictionOutput/completionTokens']
```

Log both values to a Dataverse table or Application Insights with the flow run ID. This gives you real cost data per scenario instead of estimates.

### Which model for which prompt

The model settings page lists these managed and external models as of its September 2026 update [8]:

| Model | Rate tier | Notes |
|---|---|---|
| GPT-4.1 mini | Basic | Default |
| GPT-4.1 | Standard | General |
| GPT-5 chat | Standard | General |
| GPT-5.3 chat | Standard | Managed model |
| GPT-5 reasoning | Premium | Deep reasoning; temperature slider disabled |
| GPT-5.2 reasoning | Premium | Deep reasoning |
| Claude Sonnet 4.6, Claude Opus 4.6 | Standard, Premium | Experimental, external (Anthropic) |
| Grok 4.1 Fast (Non-reasoning) | Standard | Experimental, not recommended for production |

Temperature runs from 0 to 1 with a default of 0. Content moderation can be set to Low, Moderate (default) or High, but only for managed models [8].

This matches the first video's point that sentiment, summaries and generation need different configurations. Classification and extraction: basic model, temperature 0. Long summaries: standard model. Multi-step analysis: reasoning model, only where the extra cost is justified.

Token facts that matter for cost [4]: every run includes a hidden Microsoft system prompt of about 1,200 tokens. Images below 512 x 512 pixels cost 85 tokens; larger images are tiled at 170 tokens per 512 x 512 tile plus 85. PDFs are converted to one image per page.

## Option 3: bring your own Foundry model to a prompt

The prompt builder can connect to a model deployed in Microsoft Foundry. You enter the endpoint, the deployment name and the base model name, which must match Foundry exactly [10]. The feature is available in Copilot Studio, Power Apps and Power Automate [10].

Limits as of December 2026 [10]:

- Only chat completion models. The URL must end in `/chat/completions`, for example `https://<resource>.services.ai.azure.com/openai/deployments/<deployment>/chat/completions`. A Responses API URL fails with "Resource not found".
- GPT-5 family models and later are not supported for bring your own model in prompts.
- With image input, only a fixed list of vision models appears (for example GPT-4o, GPT-4o-mini, Phi-4-multimodal-instruct).
- The content moderation slider is not available; apply responsible AI policies in Foundry [8][10].

Governance: the connection runs through a connector named "Azure AI Foundry", which you can control with a data policy in the Power Platform admin center [10]. Block it in environments where only managed models are allowed.

Billing: Copilot Studio treats the call as an agent action and charges no extra Copilot Credits for processing; you pay Foundry's token price for the deployment [3]. This can be cheaper or more expensive than a managed model, depending on model and volume. Compare both with real token counts.

## Option 4: the Azure OpenAI connector

The Microsoft-published Azure OpenAI connector is premium in Power Apps, Power Automate and Copilot Studio [11]. Facts from the connector reference [11]:

- Actions: chat completions, single and multiple embeddings, and chat completions with extensions. The operation IDs reference the 2024-02-15-preview API version.
- Authentication: API key (shareable), Microsoft Entra ID integrated (not shareable; each user needs the **Cognitive Services OpenAI User** role) and managed identity (Logic Apps only).
- Throttling: 1,000 calls per connection per 60 seconds.
- Known limits: only Azure AI Search as a data source for "on your data", no function calling, no images in message content.

That makes the connector fine for a quick summary or an embedding call. It is a poor base for a production AI feature that needs tool calling, structured output or the current API.

## Option 5: API Management in front of Foundry

This is the architecture from the enterprise video, with current names. The flow calls a custom connector, the connector calls API Management, and API Management calls Foundry with its own managed identity.

```text
Power Apps / Power Automate / Copilot Studio
        |  custom connector (OAuth 2.0 or subscription key)
        v
Azure API Management (AI gateway)
  - llm-token-limit per app
  - llm-emit-token-metric to Application Insights
  - managed identity to backend
        |
        v
Microsoft Foundry deployment (Azure OpenAI v1 API)
```

### Step 1: import the Foundry deployment into API Management

In the Azure portal, open the API Management instance, select **APIs > + Add API**, then **Create from Azure resource > Microsoft Foundry** [16]. The wizard sets up the operations, a backend, a system-assigned managed identity with access to the deployment and authentication through that identity [16]. Choose a client compatibility option:

- **Azure OpenAI**: deployment name in the path (`/openai/deployments/{name}/chat/completions`).
- **Azure AI**: model inference API, deployment name in the body.
- **Azure OpenAI v1**: the v1 API, for example `openai/v1/.../chat/completions` [16].

The v1 API no longer needs an `api-version` parameter. Microsoft recommends the Responses API for Azure OpenAI models, and the v1 endpoint also accepts chat completions for models from other providers [12]. For Entra authentication the token scope is `https://ai.azure.com/.default`, and the caller needs the Cognitive Services OpenAI User role [12]. With the gateway, only API Management's identity needs that role, so no key leaves Azure.

### Step 2: add token limits and metrics

The wizard can add token policies [16]. A per-app limit uses the `llm-token-limit` policy [14]:

```xml
<inbound>
  <base />
  <llm-token-limit
      counter-key="@(context.Subscription.Id)"
      tokens-per-minute="20000"
      token-quota="5000000"
      token-quota-period="Monthly"
      estimate-prompt-tokens="true"
      remaining-tokens-header-name="x-remaining-tokens" />
  <llm-emit-token-metric namespace="powerplatform-ai">
    <dimension name="Subscription ID" />
    <dimension name="API ID" />
  </llm-emit-token-metric>
</inbound>
```

When the per-minute rate is exceeded, callers get **429 Too Many Requests**; when the quota is exceeded, **403 Forbidden** [14]. Both codes reach your flow, so handle them: retry 429 with the `Retry-After` value, and send 403 to an admin alert. The metric policy sends prompt and completion token counts to Application Insights with custom dimensions; it needs Application Insights integration and custom metrics with dimensions enabled [15]. The limit values in the sample are illustrative.

This is the fix for the runaway flow in the enterprise video. A flow stuck in a loop now hits a 429 after a few seconds instead of burning a month of budget.

The AI gateway can also do semantic caching, content safety checks and load balancing across endpoints [13]. Add them when you have the use case; token limits and metrics come first.

### Step 3: export the API as a custom connector

In API Management, select **APIs > Power Platform > Create a connector**, pick the API, the target environment and a display name. You can add a subscription key parameter or OAuth 2.0 settings [17]. The connector then appears under **Custom connectors** in Power Apps and Power Automate [17]. To test from the Power Apps test console, configure a CORS policy in API Management [17].

Give each consuming solution its own APIM subscription or OAuth client. The `counter-key` in the token policy then separates the apps, and the metrics show who used what.

### Step 4: call it from a flow

A request body for a classification call through the gateway (chat completions shape, illustrative):

```json
{
  "model": "gpt-4-1-mini-triage",
  "temperature": 0,
  "messages": [
    { "role": "system", "content": "Classify the IT ticket. Reply only with JSON: {\"category\": \"Billing|Access|Hardware|Other\", \"reason\": \"<max 20 words>\"}" },
    { "role": "user", "content": "@{triggerBody()?['text']}" }
  ]
}
```

Parse the reply with **Parse JSON** against a schema and treat a parse failure as a "red" result (see below). Custom connectors are premium, so the flow owner or caller needs a premium Power Automate license.

## Confidence instead of if-then: the probability shift

The third video makes a point every developer should take seriously: AI output is a probability, not a fact. Design for it.

### Use the confidence scores you get

AI Builder document processing returns a confidence score for each extracted field, from 0 to 1, as `{field} confidence score` in Power Automate dynamic content [19]. General documents also return confidence for tables and table cells [18]. Values close to 1 mean the model is more certain [19].

The video's three zones translate into a flow like this:

| Zone | Example threshold | Flow behavior |
|---|---|---|
| Green | all required fields at 0.85 or higher | Create the record automatically |
| Yellow | any required field from 0.60 to below 0.85 | Create a review task in a Dataverse table or approval |
| Red | any required field below 0.60, or a validation failure | Reject, notify the sender, log the case |

The 0.85 starting point comes from the video's homework; it is not a Microsoft recommendation. Calibrate per field with real documents: count how often values at each score band were wrong, then move the thresholds.

### Dual-path validation

LLM prompts do not return a calibrated confidence score. A model that writes "confidence: 0.9" in its JSON is guessing about itself. Use the video's dual-path pattern instead:

1. **Path A, probabilistic:** the model extracts or classifies.
2. **Path B, deterministic:** your code checks the result. Is the invoice number in the right format? Does the vendor exist in Dataverse? Do line totals add up to the total? Is the category in the allowed list?

If path B fails, the result is red, whatever the model said. Put the checks in a Dataverse plug-in, an Azure Function or flow conditions; [unit 10](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-functions-power-automate/) covers where such code should live.

### Keep humans in the loop

Microsoft's prompt documentation recommends human review of prompt output in automations [6]. A practical setup: a "review queue" table with the input, the AI output, the zone and the reason. A model-driven app lets reviewers approve or correct. Store the correction. These corrections become your test set for the next prompt or model change.

## Worked example: invoice intake and ticket triage, with costs

A shared services team automates two processes.

**Invoice intake.** About 2,000 invoices per month, two pages on average, read with the prebuilt invoice model in AI Builder.

- Rate: invoice analysis is "content processing", 8 Copilot Credits per page [2][3].
- 2,000 x 2 pages x 8 credits = 32,000 Copilot Credits per month.
- Pay-as-you-go: 32,000 x $0.01 = **$320 per month** [2].

**Ticket triage.** About 3,000 tickets per month, classified by a prompt.

- Tokens per run: about 1,200 system tokens [4], about 400 tokens of ticket text and instructions, about 100 output tokens, so roughly 1,700 tokens.
- On GPT-4.1 mini (basic, 0.1 credits per 1,000 tokens): 0.17 credits per run, 510 credits per month, **about $5** [3][8].
- On a standard model (1.5 credits per 1,000 tokens): 2.55 credits per run, 7,650 credits, **about $77**.
- On a premium reasoning model (10 credits per 1,000 tokens): about 51,000 credits, **about $510**, plus reasoning tokens that count as output [4].

The arithmetic shows two things. First, document processing, not text prompts, dominates this budget. Second, the model choice for a high-volume prompt changes cost by a factor of 100. Start with the basic model, measure accuracy against labeled tickets, and move up only if the error rate demands it.

Both flows also need premium licensing, because AI Builder actions and custom connectors are premium [2]. If the solution includes a canvas app, plan Power Apps Premium at $20 per user/month, rising to $22 from January 1, 2027 [21].

## Governance checklist

- **Data policies.** Decide per environment whether the "Azure AI Foundry" connector and the Azure OpenAI connector are allowed [10][11].
- **Credits allocation.** Allocate Copilot Credits to environments in the Power Platform admin center. Credits do not roll over, so size for your peak month [2].
- **One gateway.** Route every direct model call through API Management with a token limit per app [13][14].
- **No keys in connections.** Prefer managed identity from APIM to Foundry, and OAuth from the connector to APIM [16][17].
- **Monitoring.** Use the AI Builder activity page for credit consumption [3] and APIM token metrics for direct calls [15].
- **Tagging and cost.** Tag Azure resources per solution and set budgets in Azure Cost Management, as the enterprise video recommends.
- **ALM.** Keep prompts, flows and connectors in solutions and deploy them with pipelines, as shown in [unit 12](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/).

## Common mistakes

- **Planning with AI Builder credits.** Seeded credits stop with new or renewed licenses from November 1, 2026 [1]. Budget in Copilot Credits.
- **Old preview APIs.** Custom connectors built in 2023 often call `api-version=...-preview` endpoints with an API key in the connection. Move to the v1 API behind APIM [12][16].
- **One prompt for everything.** Separate prompts per task, each with the cheapest model that passes your test set.
- **Trusting model self-confidence.** Only AI Builder extraction models return real confidence scores [19]. For prompts, validate deterministically.
- **No 429 handling.** Without retry logic, a token limit looks like a random failure.
- **Using the deprecated text generation model.** It is no longer visible; use prompts instead [22].
- **Testing with real flow runs.** Testing prompts in the builder is free [4]; testing by running real flows is not.

## Limits and licensing (as of December 2026)

| Item | Value |
|---|---|
| Copilot Credit, pay-as-you-go | $0.01 per credit [2] |
| Prompt, basic / standard / premium | 0.1 / 1.5 / 10 credits per 1,000 tokens [2][3] |
| Document processing, invoices, receipts, ID | 8 credits per page [2] |
| Text recognition, simple text analysis | 0.1 credits per page or 1,000 characters [2] |
| Business card reader, prediction | free [2] |
| Hidden system prompt per prompt run | about 1,200 tokens [4] |
| Azure OpenAI connector throttling | 1,000 calls per connection per 60 seconds [11] |
| Document processing file size | max 20 MB; up to 200 collections per model; start with five documents [20] |
| AI Builder add-on end of sale | November 1, 2025 [1] |
| Seeded AI Builder credits | none in new or renewed licenses from November 1, 2026 [1][2] |
| Power Apps Premium | $20 per user/month; $22 from January 1, 2027 [21] |

Consumption resets monthly and unused credits do not roll over [2]. In Power Apps and Power Automate, AI Builder features use AI Builder credits first, then Copilot Credits; without either, runs are blocked [1][2]. Agents and agent flows always use Copilot Credits [2].

## FAQ

### How do I use Azure OpenAI in Power Automate?

Three ways: the **Run a prompt** action with a managed or bring-your-own Foundry model [6][10], the premium Azure OpenAI connector for simple calls [11], or a custom connector to Azure API Management in front of a Foundry deployment for full control [16][17].

### Is AI Builder being retired?

No. AI Builder features stay supported. The AI Builder credits are ending, and features run on Copilot Credits instead [1].

### How much does an AI Builder prompt cost?

It depends on the model tier and tokens: 0.1, 1.5 or 10 Copilot Credits per 1,000 tokens for basic, standard and premium models, at $0.01 per credit on pay-as-you-go [2][3]. Each run includes about 1,200 hidden system tokens [4].

### Can I use my own Azure OpenAI model in Power Apps prompts?

Yes, with bring your own model. Only chat completion endpoints work, and GPT-5 family models are not supported for this feature as of December 2026 [10].

### Does the Azure OpenAI connector support function calling?

No. The connector reference lists no function calling and no images in message content [11]. Use API Management and a custom connector for those features.

### How do I limit Azure OpenAI token usage from Power Platform?

Put API Management in front of the deployment and use the `llm-token-limit` policy per subscription or app. It returns 429 on rate limits and 403 on quota limits [14].

### What confidence score threshold should I use in AI Builder?

There is no universal value. Scores range from 0 to 1 [19]. Start around 0.85 for automatic processing and calibrate per field with real documents.

## Conclusion and next steps

AI in Power Platform is no longer a question of whether you can call a model. It is a question of which route, which model tier and which guardrails. Prompts and AI functions cover most needs with no Azure resource. Your own Foundry model fills the gaps. API Management turns direct model access into something you can secure, limit and measure. And confidence zones with deterministic checks keep messy data from turning into confident mistakes.

Next steps:

1. List every AI feature in your solutions and map it to one of the five options above.
2. Add token logging to each **Run a prompt** action and calculate real cost per scenario.
3. Put API Management in front of any direct Azure OpenAI call, with a token limit per app.
4. Add a confidence threshold and a review queue to your most failure-prone extraction flow.
5. Move budgets from AI Builder credits to Copilot Credits before your licenses renew.

This was the last unit. Review the full [Power Platform Developer Advanced course](https://www.m365.fm/learn/course/power-platform-developer-advanced/), or go back to [unit 19 on declarative agents](https://www.m365.fm/learn/course/power-platform-developer-advanced/declarative-agents-api-plugins/) to expose the same APIs to Microsoft 365 Copilot. Related topics on m365.fm: [Azure OpenAI](https://www.m365.fm/entity/azure-openai/), [Microsoft Foundry](https://www.m365.fm/entity/microsoft-foundry/), [AI Builder](https://www.m365.fm/entity/ai-builder/), [AI Builder document processing](https://www.m365.fm/entity/ai-builder-document-processing/), [Azure API Management](https://www.m365.fm/entity/azure-api-management/), [Copilot Credits](https://www.m365.fm/entity/copilot-credits/) and [managed identity](https://www.m365.fm/entity/managed-identity/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. Pages marked "GitHub" were read from public source files (MicrosoftDocs/ai-builder via git, MicrosoftDocs/azure-docs and MicrosoftDocs/power-platform via raw.githubusercontent.com); "ms.date" is the date in that file. The URL given is the published Learn page. The other pages were opened with a web fetch.

1. End of AI Builder credits (ms.date October 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/endofaibcredits (S, GitHub)
2. Overview of licensing, including the AI Builder capability rate table (ms.date September 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/administer-licensing (S, GitHub)
3. Licensing and Copilot Credits (ms.date June 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/message-management (S, GitHub)
4. Prompt tokens (ms.date January 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/licensing-prompt-tokens (S, GitHub)
5. Use your prompt in Power Apps (ms.date January 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/use-a-custom-prompt-in-app (S, GitHub)
6. Use your prompt in Power Automate (ms.date January 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/use-a-custom-prompt-in-flow (S, GitHub)
7. AIClassify, AIExtract, AIReply, AISentiment, AISummarize, AISummarizeRecord, and AITranslate (ms.date June 20, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-ai (S, GitHub)
8. Change the model version and settings (last updated September 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/prompt-model-settings (S)
9. Overview of prompts (last updated September 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/prompts-overview (S)
10. Bring your own model for your prompts (last updated August 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/bring-your-own-model-prompts (S)
11. Azure OpenAI connector reference. Microsoft Learn. https://learn.microsoft.com/en-us/connectors/azureopenai/ (S)
12. Azure OpenAI in Microsoft Foundry Models v1 API (last updated May 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/openai/api-version-lifecycle (S)
13. AI gateway in Azure API Management (ms.date May 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities (S, GitHub)
14. Limit large language model API token usage, llm-token-limit policy (ms.date April 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/llm-token-limit-policy (S, GitHub)
15. Emit metrics for consumption of large language model tokens, llm-emit-token-metric policy (ms.date September 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/llm-emit-token-metric-policy (S, GitHub)
16. Import a Microsoft Foundry API (ms.date March 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/azure-ai-foundry-api (S, GitHub)
17. Export APIs from Azure API Management to the Power Platform (ms.date October 7, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/export-api-power-platform (S, GitHub)
18. Interpret confidence score for tables and table cells (ms.date January 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/interpret-confidence-score (S, GitHub)
19. Use a document processing model in Power Automate (ms.date January 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/form-processing-model-in-flow (S, GitHub)
20. Document processing requirements and overview (ms.date January 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/form-processing-model-requirements and https://learn.microsoft.com/en-us/ai-builder/form-processing-model-overview (S, GitHub)
21. Power Apps Premium price update (September 9, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
22. Text generation model (preview) (deprecated) (ms.date January 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/prebuilt-azure-openai (S, GitHub)
23. Microsoft Power Platform Center of Excellence (CoE) Starter Kit transition to Power Platform admin center (ms.date May 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/guidance/coe/starter-kit (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/guidance/coe/starter-kit.md)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`, Advanced), unit 20 "Azure OpenAI and AI Builder in apps". Videos: CtV-PbyEqTA "How to Build Enterprise AI with Power Platform & Azure OpenAI", jlRCrYIBG14 "AI Builder for Beginners: Automate Tasks Without Coding" (no English summary; German transcript reviewed), 8YetKeUFz7A "The Probability Shift: How AI is Rewriting Power Platform Design".
- Scope: developer routes to models (AI functions, prompts, BYOM, connector, APIM gateway), cost and confidence design. Beginner AI Builder walkthroughs are not repeated.
- Video flags: AI Builder add-on price and seeded credits outdated [1]; "overage is not billed" narrowed [1][2]; Azure AI Foundry renamed Microsoft Foundry; CoE Starter Kit no longer updated [23]; prompt model versions changed [5][8].
- Not from a source (practice advice or illustration): the five-option table and decision path, JSON parsing advice, the APIM policy values and request body, per-app subscriptions, zone thresholds (0.85 from the video; 0.60 invented as an example), the dual-path explanation that LLM self-reported confidence is not calibrated, the review queue design, the worked example token estimate (400 input and 100 output tokens assumed), Azure tagging advice.
- The `llm-emit-token-metric` dimensions "Subscription ID" and "API ID" are default dimensions listed in the policy's include file (azure-docs includes/api-management-emit-metric-dimensions-llm.md).
- Ticket-triage numbers: 1,700 tokens x 3,000 runs = 5.1 million tokens; x 0.1 / 1.5 / 10 credits per 1,000 tokens = 510 / 7,650 / 51,000 credits.
- Volatile: model list [8], BYOM limits [10], credit rates [2][3], AI Builder credit calendar [1], Power Apps price [21]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from two English video summaries, the German transcript of jlRCrYIBG14 and 22 sources opened today (AI Builder docs via git clone of MicrosoftDocs/ai-builder; APIM and Power Fx docs via raw.githubusercontent.com; Copilot Studio, connector, Foundry and licensing pages via web fetch).

### Round A: fact check 2026-12-04

- CoE Starter Kit statement now sourced [23] (same page as the Citizen Developer Program unit), wording matched: no feature updates, issues not reviewed, use Inventory, Usage, Monitor and Actions.
- AI Builder prices re-checked in [1][2][3][4] (ai-builder repo, ms.dates 2026-10-02, 2026-09-08, 2026-06-16, 2026-01-14): $0.01 per credit, prompt tiers 0.1 / 1.5 / 10 per 1,000 tokens, 8 credits per page, 0.1 for OCR and simple text analysis, business card reader free, add-on 1 million credits for $500 per month, end of sale 2025-11-01, no seeded credits from 2026-11-01, no roll-over, AI Builder flows premium, ~1,200 system tokens, image token rules, free testing. All confirmed; worked example arithmetic correct.
- [10] BYOM re-checked (2026-08-03): chat completions only, Responses URL fails, GPT-5 family not supported, "Azure AI Foundry" connector policy. Confirmed.
- [21] re-checked: $20 now, $22 from January 1, 2027 for new purchases and renewals. Confirmed.

- Word count (`wc -w`, H1 to end of conclusion): 4152.

### Round B: critic/SEO/expert 2026-12-04

- Short answer answers the intent before the first H2; meta title 52 characters; meta description is 154 characters (was labeled 153, corrected); FAQ 7; course page linked twice; prev (unit 19) link correct, no next unit (last unit).
- SEO: first decision H2 renamed "Five ways to use Azure OpenAI models in Power Platform" to carry the main keyword. Common-mistake label "Testing in production cost" reworded to "Testing with real flow runs".
- Expert pass: option table, APIM `llm-token-limit` sample (429/403), BYOM limits, connector limits and cost arithmetic hold up. No content corrections needed.
- Word count (`wc -w`, H1 to end of conclusion): 4152.
