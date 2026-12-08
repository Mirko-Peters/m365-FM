---
title: "Azure OpenAI in Power Automate: Enterprise Architecture Guide"
summary: "Azure OpenAI in Power Automate works best behind API Management: a custom connector, managed identity to the model, token limits and data policies."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [azure-openai, power-automate, power-apps, azure-api-management, custom-connectors, microsoft-foundry]
video: "CtV-PbyEqTA"
video_title: "How to Build Enterprise AI with Power Platform & Azure OpenAI"
video_date: 2026-10-28
keypoints:
  - "The Azure OpenAI connector is premium in Power Apps, Power Automate and Copilot Studio and allows 1,000 API calls per connection per 60 seconds."
  - "The connector supports API key and Microsoft Entra ID authentication in Power Platform. Managed identity is available only in Logic Apps."
  - "Azure API Management can export any API it manages to Power Platform as a custom connector, from APIs > Power Platform in the Azure portal."
  - "API Management can call Azure OpenAI with its managed identity, which needs the Cognitive Services OpenAI User role, so no model key sits in a flow."
  - "The llm-token-limit policy caps tokens per minute or per period for each counter key and returns 429 or 403 when a caller goes over."
  - "Azure budgets notify but don't stop spending. Microsoft states that resources aren't affected and consumption isn't stopped when a budget threshold is exceeded."
faq:
  - q: "Can Power Automate call Azure OpenAI without an API key?"
    a: "Yes. With the Microsoft Entra ID Integrated authentication type, each connecting user needs the Cognitive Services OpenAI User role on the resource, but that connection can't be shared. For shared production flows, a custom connector to API Management is cleaner, because API Management authenticates to the model with its own managed identity."
  - q: "Does the Azure OpenAI connector support function calling or images?"
    a: "No. Microsoft lists function calling and images in message content as known limitations of the connector. Its On Your Data action supports only Azure AI Search as a data source. If you need tools or images, call the model through your own API in API Management or use a Copilot Studio prompt with a Foundry model."
  - q: "Can I use my own Foundry model in a Power Platform prompt instead?"
    a: "Yes, Microsoft documents bringing Foundry chat completion models into prompts used in Copilot Studio, Power Apps and Power Automate. The endpoint must end in /chat/completions, and the GPT-5 family isn't currently supported for bring your own model in prompts. Govern it through the Azure AI Foundry connector in your data policy."
  - q: "Should I still install the CoE Starter Kit to track AI flows?"
    a: "Usually not. The kit remains available, but Microsoft states it is no longer actively maintained and won't get new capabilities. Microsoft encourages the Power Platform admin center instead: Inventory shows all apps, flows and agents, and Usage shows top resources and their owners."
  - q: "What happens to a Power App when the token limit is reached?"
    a: "API Management rejects the call with 429 Too Many Requests for a per-minute limit or 403 Forbidden for an exhausted quota. The flow action fails, so add a retry policy for 429 and a clear error message in the app for 403 instead of letting users resubmit the same request."
---

Power Automate can call Azure OpenAI through the premium Azure OpenAI connector, through a custom connector exported from Azure API Management, or through a prompt that uses your own Foundry model. For enterprise use, the flow shouldn't call the model directly: put API Management in front of the model, let it authenticate with managed identity, and enforce token limits and data policies. The built-in connector is fine for pilots, not for thousands of users.

The pattern has four layers: Power Apps or Dynamics 365 collects the input, a Power Automate flow cleans and shapes it, API Management checks and throttles the call, and the model deployment in Microsoft Foundry answers. Most demos skip layers two and three, and that is where production projects fail.

## Which ways can Power Automate call Azure OpenAI?

There are three documented ways to call Azure OpenAI from Power Automate: the built-in Azure OpenAI connector, a custom connector exported from API Management, and a prompt that uses your own Foundry model.

| Option | Authentication | Good for | Main limits |
|---|---|---|---|
| Azure OpenAI connector | API key, or Entra ID per user | Pilots, single team | Premium connector, 1,000 calls per connection per 60 seconds, no function calling, no images |
| Custom connector from API Management | Subscription key or OAuth 2.0 to the gateway, managed identity to the model | Production, many apps and teams | You run and govern API Management |
| Prompt with your own Foundry model | Connection to the Azure AI Foundry connector | Makers who build prompts in Copilot Studio, Power Apps, Power Automate | Chat completion models only, GPT-5 family not supported yet |

The connector offers four actions: chat completion, a single embedding, multiple embeddings, and chat completion with On Your Data grounded on Azure AI Search. It is premium in Power Apps, Power Automate and Copilot Studio and isn't available in GCC, GCC High, DoD or the 21Vianet cloud.

My rule of thumb: if more than one app or more than one team will call the same model deployment, skip the direct connector and go through API Management from day one.

## How do you connect Azure OpenAI to Power Automate through API Management?

Import the model into API Management, secure the backend with managed identity, then export the API to your Power Platform environment as a custom connector. All API Management tiers support the export.

1. **Import the model.** Microsoft recommends importing directly from Microsoft Foundry and choosing the Azure OpenAI client compatibility option. That import configures authentication with the API Management managed identity automatically.
2. **Grant the role.** The managed identity needs the **Cognitive Services OpenAI User** role on the Foundry resource. The policy `authentication-managed-identity` requests a token for `https://cognitiveservices.azure.com`.
3. **Authenticate callers.** Use a subscription key per app, or validate Entra ID tokens with `validate-azure-ad-token`. Microsoft notes that OAuth should complement, not replace, the backend authentication.
4. **Export to Power Platform.** In the Azure portal, open your API Management instance, select **APIs > Power Platform > Create a connector**, pick the API and the environment, and optionally add a subscription key parameter or OAuth 2.0 settings.
5. **Use it in flows.** The connector appears under **Data > Custom connectors** in Power Apps and Power Automate.

The key point is that no model key lives in a flow, a script or a shared document. A leaked subscription key affects one app and can be revoked at the gateway without touching the model.

## How do you limit Azure OpenAI token usage from Power Automate and Power Apps?

Set a token limit per caller in API Management. The `llm-token-limit` policy counts prompt and completion tokens per counter key, for example per subscription, and enforces tokens per minute, a quota per hour, day, week, month or year, or both.

When a caller goes over, API Management returns **429 Too Many Requests** for the per-minute rate and **403 Forbidden** for the quota. A flow that loops on the wrong record hits the limit within minutes instead of running all night. With `estimate-prompt-tokens` set to true, the gateway estimates prompt tokens before forwarding the request, which can avoid unnecessary backend calls. With false, a request can still reach the model before the overage is detected. Microsoft lists the policy for Developer, Basic, Basic v2, Standard, Standard v2, Premium and Premium v2. For the full gateway feature set, see the [Azure API Management entity page](https://www.m365.fm/entity/azure-api-management/).

Shape the request in the flow as well:

- **Classification and sentiment:** send only the text that matters, set a low `max_tokens`, and ask for a single label.
- **Summaries:** strip signatures and formatting, and split long documents before sending them.
- **Generated replies:** cap `max_tokens` and keep a person in the loop before anything is sent to a customer.

My recommendation: give each app its own subscription and counter key. Then the gateway logs tell you which app burned the tokens, not just that someone did. If you outgrow pay-per-token capacity, the trade-offs are in [Foundry PTU vs pay-as-you-go](https://www.m365.fm/community/u/mirko-p/blog/foundry-ptu-vs-pay-as-you-go-choose-size-tune/).

## How do you govern Azure OpenAI flows in Power Platform?

Use data policies to control which connectors makers can combine, and Power Platform admin center inventory to see what is running. Data policies sort connectors into **Business**, **Non-business/Default** and **Blocked**. Connectors in one group can't share data with connectors in another, and custom connectors get their own step in the policy wizard.

Practical settings:

- Put your API Management custom connector in **Business** together with Dataverse and the Microsoft 365 connectors your flows need.
- Block the direct Azure OpenAI connector in production environments if all traffic should pass the gateway.
- Classify the **Azure AI Foundry** connector, which governs bring-your-own-model prompts.

Microsoft states that full enforcement of a data policy usually happens within an hour but can take up to 24 hours, and that violating flows can be suspended. If that happens unexpectedly, [find the policy that suspended the flow](https://www.m365.fm/community/u/mirko-p/blog/power-automate-flow-suspended-dlp-violation-find-the-policy/).

The video recommends the CoE Starter Kit for inventory. Microsoft now states the kit is no longer actively maintained and gets no new capabilities. It remains available, but Microsoft points to **Inventory**, **Usage**, **Monitor** and **Actions** in the Power Platform admin center instead.

## How do you keep Azure OpenAI costs predictable?

Tag the Foundry resource and API Management by team or app, and create budgets in Cost Management with actual and forecasted alerts. Budgets notify but don't enforce. Microsoft is explicit: "Resources aren't affected, and your consumption isn't stopped." A budget can call an action group at subscription or resource group scope, for example to start an automation, but the hard stop has to come from the token quota in API Management.

Budgets are evaluated every 24 hours and cost data can take 8 to 24 hours to arrive, so a budget alert is a daily signal. The token limit is the real-time brake.

My rule of thumb: set a budget and a token quota even for a proof of concept. Pilots that work get used, and usage rarely asks for permission.

## Sources

- https://learn.microsoft.com/en-us/connectors/azureopenai/
- https://learn.microsoft.com/en-us/azure/api-management/azure-openai-api-from-specification
- https://learn.microsoft.com/en-us/azure/api-management/api-management-authenticate-authorize-ai-apis
- https://learn.microsoft.com/en-us/azure/api-management/export-api-power-platform
- https://learn.microsoft.com/en-us/azure/api-management/llm-token-limit-policy
- https://learn.microsoft.com/en-us/ai-builder/byom-for-your-prompts
- https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention
- https://learn.microsoft.com/en-us/power-platform/admin/prevent-data-loss
- https://learn.microsoft.com/en-us/power-platform/guidance/coe/starter-kit
- https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets
