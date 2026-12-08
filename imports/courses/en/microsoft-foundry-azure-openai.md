# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure OpenAI in Microsoft Foundry vs ChatGPT Explained (54 characters) |
| Meta description | What Microsoft Foundry is, how Azure OpenAI runs inside it and how it differs from ChatGPT: data, deployments, quota, v1 API and guardrails. (140 characters) |
| Slug | https://www.m365.fm/learn/course/ai-agent-engineering-professional/microsoft-foundry-azure-openai/ |
| Main keyword | Azure OpenAI in Microsoft Foundry |
| Search intent | Informational and practical: developers and architects who start building agents on Azure want to know what Microsoft Foundry is, where Azure OpenAI fits, and why it is not the same as using ChatGPT, before they create their first resource |
| Secondary keywords | what is Microsoft Foundry, Azure OpenAI vs ChatGPT, Azure AI Foundry renamed, Foundry resource vs project, Azure OpenAI deployment types, Global Standard vs Data Zone, Azure OpenAI data privacy, Azure OpenAI v1 API, Foundry model catalog, upgrade Azure OpenAI to Foundry |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,573 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Azure OpenAI vs ChatGPT difference" and "what is Microsoft Foundry". The pages below were opened and read.

| Page | What it covers | Gaps |
|---|---|---|
| readynez.com "Azure OpenAI vs ChatGPT: the practical differences that matter" (January 2026, about 2,500 words) | Users, pricing models, data handling, RAG architecture, a decision framework, a short v1 API sample | Training-provider marketing; no quota mechanics, no 429 handling, no guardrail model, no upgrade path from an existing Azure OpenAI resource; policy claims not tied to specific Microsoft terms |
| learn.microsoft.com "What is Microsoft Foundry?" (last updated September 24, 2026) | Rename history, Foundry resource, agents, model catalog, API changes | Reference page; no comparison with ChatGPT, no decision help for deployment types, no worked example |
| learn.microsoft.com Q&A threads on "Azure OpenAI GPT-4o vs OpenAI GPT-4o" | Community answers about model parity | Old model names, scattered answers, no structure |

**Gaps this article fills:** one page that explains Foundry, the Foundry resource and project model, and Azure OpenAI as "models sold by Azure"; a side-by-side comparison with ChatGPT and the OpenAI API grounded in both vendors' own privacy pages; the data-residency effect of each deployment type; quota and 429 handling; the v1 API with keyless Entra ID authentication; the November 2026 change to modified abuse monitoring; and the upgrade path for existing Azure OpenAI resources. Agents themselves are covered in units 2 and 3 and only previewed here.

---

# Azure OpenAI in Microsoft Foundry: What It Is and How It Differs from ChatGPT

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Microsoft Foundry is Azure's platform for building AI apps and agents. It was called Azure AI Studio and then Azure AI Foundry [1]. Azure OpenAI is the part of Foundry that gives you OpenAI models as "models sold by Azure": Microsoft hosts them in your Azure subscription, bills them through Azure, and does not make your prompts and completions available to OpenAI [3][5]. ChatGPT is OpenAI's finished chat app. Azure OpenAI is a building block you call from your own code, with your own deployments, quota, network rules and guardrails [4][7][8].

> **Key takeaways**
> - "Azure AI Foundry" is now **Microsoft Foundry**, and "Azure AI Services" is now **Foundry Tools** [1].
> - A **Foundry resource** is the governance boundary (networking, security, deployments). **Projects** inside it are where teams build agents and run evaluations [2].
> - Azure OpenAI prompts and completions are "NOT available to OpenAI" and are not used to train foundation models without your permission [5].
> - Your **deployment type** decides where prompts are processed. Global may process anywhere the model runs; Data Zone stays in the US, EU or APAC zone [4][5].
> - Start with **Global Standard** unless you need data residency, reserved throughput or batch pricing [4].
> - The **v1 API** works with the standard `OpenAI()` client and needs no monthly `api-version` [6]. Use Microsoft Entra ID instead of keys in production.
> - Existing Azure OpenAI resources can be **upgraded** to Foundry resources while keeping endpoint, keys and state [9].

> **About this unit:** This is unit 1 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit lays the platform foundation: what Foundry is, where Azure OpenAI sits and how it differs from ChatGPT. The next unit explains [agents, automation and the agent harness](https://www.m365.fm/learn/course/ai-agent-engineering-professional/what-is-an-agent-harness/).

## Three names, one platform: what Microsoft Foundry is

If you search for help, you find four or five names for the same thing. The first video of this unit lists the history: Cognitive Services, Azure AI Services, Azure AI Studio, Azure AI Foundry and now Microsoft Foundry. Microsoft Learn confirms the current mapping [1]:

| Old name | Current name (December 2026) |
|---|---|
| Azure AI Studio, Azure AI Foundry | Microsoft Foundry |
| Azure AI Services | Foundry Tools |
| Foundry (classic) portal | Foundry (new portal) |
| Hub + Azure OpenAI + Azure AI Services | Foundry resource with projects |

Microsoft describes [Microsoft Foundry](https://www.m365.fm/entity/microsoft-foundry/) as a platform that "unifies agents, models, and tools under a single management grouping," with tracing, monitoring, evaluations and enterprise setup built in [1]. Role-based access control, networking and policies sit under one Azure resource provider namespace [1].

In practice Foundry gives you five things:

1. **Models.** A catalog of more than 10,000 models from Microsoft, OpenAI, Anthropic, Meta, Mistral, DeepSeek, Cohere and others [3].
2. **Agents.** Foundry Agent Service runs prompt agents, voice agents and hosted agents that you build in code [10].
3. **Tools and knowledge.** Built-in tools, retrieval and memory, grouped through a Foundry toolbox (memory is in preview) [1].
4. **Observability.** Tracing, evaluations and dashboards [1].
5. **Governance.** Microsoft Entra identity, RBAC, content filters, network isolation and Azure Policy [1].

You reach it through the portal at ai.azure.com, SDKs for Python, C#, JavaScript and Java, the Azure Developer CLI and a Visual Studio Code extension [1].

Foundry is a developer platform. Low-code agents inside Microsoft 365 belong to Copilot Studio; unit 16, [Copilot Studio or Foundry?](https://www.m365.fm/learn/course/ai-agent-engineering-professional/copilot-studio-vs-microsoft-foundry/), compares both.

## Foundry resource, projects and the classic hub model

The most common beginner mistake is to follow an old tutorial, create a hub, and then miss the newest features. The first video makes the same point, and the documentation backs it: hub-based projects stay in the Foundry (classic) portal, and "new investments are focused on Foundry projects in the new portal" [1].

The current model has two layers [2]:

| Layer | What it is | Who usually owns it | Typical contents |
|---|---|---|---|
| **Foundry resource** | "Top-level Azure resource where you manage governance settings such as networking, security, and model deployments" | Platform or cloud team | Network rules, keys, model deployments, quota, guardrails |
| **Project** | "Development boundary inside the Foundry resource where teams build and evaluate use cases" | Product or dev team | Agents, files, evaluations, connections |

Projects let teams "reuse existing model deployments and connections without repeated IT setup" [2]. That is the main benefit: one resource, one bill, one security setup, and several isolated workbenches.

Two further points matter for architects:

- **Control plane vs data plane.** Creating deployments and projects is a control plane action. Building agents, running evaluations and uploading files are data plane actions. You can scope RBAC at resource and project level [2].
- **Renamed roles.** The built-in roles are now Foundry User, Foundry Owner, Foundry Account Owner and Foundry Project Manager. They were called Azure AI User and so on, and "the role IDs and core permissions are unchanged" [2]. Microsoft's starter assignment is Foundry User for each developer and for each project managed identity at resource scope [2].

Connected services such as Storage, Key Vault and Foundry IQ remain separate Azure resources "with their own governance boundaries" [2]. If you plan network isolation, choose between a customer-managed virtual network and a managed virtual network. Some fully private setups "aren't configurable through the portal UI" and need the SDK or CLI [2].

**Rule of thumb:** one Foundry resource per environment (dev, test, prod) and per data-classification zone, and one project per use case. The first video's Contoso example (support agent, HR assistant, document processing as three projects under one resource) shows the idea. This is our recommendation, not a Microsoft rule.

## Azure OpenAI vs ChatGPT: same models, different product

The second video opens with the core idea: Azure OpenAI uses the same OpenAI models, but Microsoft hosts them in Azure, "with their own keys, limits and privacy rules."

The Foundry model overview makes this precise. OpenAI models in Foundry are **models sold by Azure**: "Microsoft hosts and sells these models under Microsoft Product Terms," with enterprise SLAs and direct Microsoft support, billed through Azure meters [3]. Partner and community models, by contrast, are billed through Azure Marketplace and supported by their providers [3].

Here is the comparison developers actually need:

| Question | ChatGPT (Business, Enterprise) | OpenAI API platform | Azure OpenAI in Foundry |
|---|---|---|---|
| What is it? | A finished chat app for people | An API from OpenAI | An Azure service you call from your code |
| Who operates it? | OpenAI | OpenAI | Microsoft, in your Azure subscription [3] |
| Contract and billing | OpenAI subscription | OpenAI account | Microsoft Product Terms, Azure invoice [3] |
| Training on your data | Not by default [11] | Not by default, opt-in possible [11] | Not used to train foundation models without your permission [5] |
| Data shared with OpenAI | It is OpenAI's service | It is OpenAI's service | "NOT available to OpenAI" [5] |
| Identity | ChatGPT workspace accounts | API keys | Microsoft Entra ID and Azure RBAC, or keys [6] |
| Network control | Vendor-managed | Vendor-managed | Virtual networks and private endpoints [2] |
| Safety controls | Vendor-defined | Vendor-defined | Configurable guardrails per deployment and agent [8] |
| Other models | OpenAI only | OpenAI only | 10,000+ models in one catalog [3] |

Two caveats keep this table honest:

- OpenAI's business privacy page says "We don't train our models on your organization's data by default" for ChatGPT Business, Enterprise, Edu and the API [11]. So "ChatGPT trains on company data" is not a fair claim for business plans. The difference is operator, contract, network and identity, not just training.
- The consumer ChatGPT app is a different product with its own settings. It is not covered by the business page we cite, so we make no claim about it here. For company data, the question should not be "ChatGPT or Azure OpenAI" but "which governed service fits our controls".

The API shape is almost the same: the v1 API works with the standard `OpenAI()` client against a Foundry endpoint, so most OpenAI tutorial code ports with small changes [6].

## What happens to your data

The data privacy page for Azure Direct Models is the document your security team will ask about. The key statements, as of December 2026 [5]:

- Prompts and completions "are NOT available to OpenAI or other providers of Models sold by Azure."
- They "are NOT used to train any generative AI foundation models without your permission or instruction."
- "The models are stateless: no prompts or completions are stored in the model."
- Prompts and responses are processed within the customer-specified geography, "unless you are using a Global or DataZone deployment type."

### Abuse monitoring

Azure runs abuse monitoring. Automated review does not store prompts for training. A separate data store per geography holds flagged content, and human reviewers can only see prompts and completions that were flagged or are part of a potentially abusive pattern [5].

Customers can apply for **modified abuse monitoring**, which turns off that storage and human review. This is changing: for models made available on or after November 1, 2026, modified abuse monitoring "will no longer be available, beginning on a future date to be announced," with at least 30 days' notice. Existing approvals keep working for models released before that date [5]. If your design depends on "no human review ever," check this before you pick a new model.

### Stateful features

The model is stateless, but some features store data on purpose [5]:

| Feature | What is stored |
|---|---|
| Responses API | Message history needed for multi-turn conversations |
| Assistants API (Threads) | Message history and related content |
| Stored completions | Input-output pairs, shown in the Foundry portal |

Stored data sits at rest in the Foundry resource in your tenant, in the resource's geography, encrypted with AES-256 by default (customer-managed keys optional), and you can delete it at any time [5]. One limit: the Responses API "doesn't currently support bring-your-own-data storage" for its service-managed state [5].

For agents, the storage choice is explicit. A basic agent setup stores threads, messages and files in Microsoft-managed multitenant storage. A standard setup uses your own Azure resources for files, conversations and vector stores [2]. Unit 3, [Foundry Agent Service and threads](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-service/), goes deeper.

## Azure OpenAI deployment types in Foundry

A model in the catalog does nothing until you deploy it. The second video explains a **deployment** as "your own named copy of a model" in your resource; your app calls the deployment name, not the model name. The deployment type is where cost, speed and data location are decided.

Microsoft lists these types [4]:

| Deployment type | Where prompts are processed | Billing | Use it for |
|---|---|---|---|
| Global Standard | Any Azure region | Pay per token | Default start; highest default quota |
| Global Provisioned | Any Azure region | Reserved PTU | Steady high volume with predictable latency |
| Global Batch | Any Azure region | 50% discount vs Global Standard | Large async jobs, 24-hour target |
| Data Zone Standard | Within the US, EU or APAC data zone | Pay per token | Data zone compliance |
| Data Zone Provisioned | Within a data zone | Reserved PTU | Data zone plus predictable throughput |
| Data Zone Batch | Within a data zone | 50% discount | Batch with data zone routing |
| Standard | Within an Azure geography | Pay per token | Geography compliance, low to medium volume |
| Regional Provisioned | Within an Azure geography | Reserved PTU | Geography plus throughput |
| Developer | Any Azure region | Pay per token | Evaluating fine-tuned models only; 24-hour lifetime, no SLA |

Microsoft recommends **Global Standard** as the starting point because it "launches first when a new model releases, has the lowest price, and offers the broadest region coverage" [4]. Batch jobs target 24 hours but have no real-time SLA [4]. Provisioned types reserve provisioned throughput units (PTUs); standard types are best effort [4].

The data effect is easy to miss. For Global types, prompts "may be processed in any geography where the relevant model sold by Azure is deployed." For a Data Zone deployment in a US resource, processing stays in the United States. In both cases, data at rest (uploads, abuse monitoring store) stays in your chosen geography [5].

**Decision path:**

1. Does a regulator or contract require processing inside the EU or US? Use **Data Zone Standard**. If it must stay in one country's Azure geography, use **Standard**.
2. Is the workload an offline job such as classifying 200,000 documents overnight? Use a **Batch** type.
3. Is it user-facing with steady, high traffic and strict latency? Measure on Standard first, then consider **Provisioned**.
4. Otherwise use **Global Standard**.

## Quota, tokens and 429 errors

Every call costs tokens. The second video describes a token as a piece of text smaller than a word; both input and output count, and the context window is shared between input, output and internal reasoning. Long conversations get more expensive with every turn because the history is sent again.

Quota works in **tokens per minute (TPM)**, assigned per region, model and deployment type within a subscription [7]. When you create a deployment, you give it TPM, which reduces what is left for that model in that region. A **requests per minute (RPM)** limit follows from the TPM at a ratio that depends on the model, so you cannot set them separately [7].

Practical consequences [7]:

- RPM is enforced over short windows of about 1 to 10 seconds. A 600 RPM deployment gets throttled if more than 10 requests arrive in one second.
- Failed requests count toward the limit, so retrying without backoff makes throttling worse.
- Honor the `retry-after-ms` header, otherwise use exponential backoff with jitter.
- Watch `x-ratelimit-remaining-requests` and `x-ratelimit-remaining-tokens` to throttle yourself before Azure does.

There are three kinds of 429 [7]:

| Message | Meaning | What to do |
|---|---|---|
| "Rate limit is exceeded" | Your deployment hit its TPM or RPM | Raise TPM, rebalance quota or request more |
| "Temporarily unable to process your request" | Capacity throttling | Retry after `retry-after-ms`; consider PTU if it persists |
| `x-ratelimit-limit-tokens` lower than your TPM | Temporary adjustment | Back off; usually resolves within hours |

**Portal path (new Foundry portal):** open your project, select **Manage** at the upper right, then **Quota** in the left pane. Use the **Token per minute** or **Provisioned throughput unit** tab. **Request quota** at the upper right asks for more. Changes can take up to 15 minutes, and viewing quota needs the Cognitive Services Usages Reader role at subscription scope [7].

## Calling Azure OpenAI in Foundry: v1 API and keyless authentication

The Azure OpenAI v1 API removed the monthly `api-version` parameter. You use the standard OpenAI library, point `base_url` at your resource with `/openai/v1/` appended, and call the deployment by name [6]. Preview features use feature headers or preview paths instead of a new API version [6].

With a key (fine for a first test):

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.getenv("AZURE_OPENAI_API_KEY"),
    base_url="https://YOUR-RESOURCE-NAME.openai.azure.com/openai/v1/"
)

response = client.responses.create(
    model="gpt-4.1-nano",  # your deployment name
    input="This is a test.",
)
print(response.output_text)
```

Keyless with Microsoft Entra ID (use this in production) [6]:

```python
from openai import OpenAI
from azure.identity import DefaultAzureCredential, get_bearer_token_provider

token_provider = get_bearer_token_provider(
    DefaultAzureCredential(), "https://ai.azure.com/.default"
)

client = OpenAI(
    base_url="https://YOUR-RESOURCE-NAME.openai.azure.com/openai/v1/",
    api_key=token_provider,
)
```

The token provider fetches and refreshes tokens, so no secret sits in a config file. The calling identity needs the **Cognitive Services OpenAI User** role [6]. On Azure, `DefaultAzureCredential` picks up a managed identity; on a laptop, your developer sign-in. The `base_url` also accepts the `services.ai.azure.com` form of the endpoint [6].

The broader API shift matters for agent builders. Microsoft lists the change from the Assistants API to the **Responses API**, from threads and runs to conversations and responses, and from several SDK packages to one `azure-ai-projects` 2.x client [1]. Many tutorials from 2024 and 2025 still use `AzureOpenAI()` and the Assistants API. They are not wrong for the classic stack, but new work should start on v1 and Responses.

## Guardrails on models

Foundry applies safety controls through **guardrails**. A guardrail is "a named collection of controls"; each control defines a risk, where to scan and what to do [8]. Model deployments get the **Microsoft.DefaultV2** guardrail by default [8].

| Intervention point | What is scanned |
|---|---|
| User input | The prompt sent to the model or agent |
| Tool call (preview, agents only) | What an agent proposes to send to a tool |
| Tool response (preview, agents only) | What a tool returns to the agent |
| Output | The final completion |

Risks include harmful content (hate, sexual, self-harm, violence), user prompt attacks (jailbreaks), indirect attacks (prompt injection through documents or tools), protected material, and in preview PII, task adherence and groundedness (models only) [8]. An agent without its own guardrail inherits the guardrail of its model deployment; an agent guardrail fully overrides the model's [8]. Agent guardrails are in preview as of December 2026 [8].

For you as a developer, two consequences follow. First, a filtered request returns an error or a filtered response that your code must handle. Second, guardrails are not a replacement for your own input validation. Units 11 and 18 cover [guardrails for autonomous agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-agent-guardrails/) and [prompt injection](https://www.m365.fm/learn/course/ai-agent-engineering-professional/prompt-injection-defense/).

## Beyond Azure OpenAI: the model catalog

Azure OpenAI is one family in a large catalog. Foundry lists "over 10,000 models, with approximately 50 new models published each month" [3]. The first video says 11,000; treat any exact number as a moving target.

The catalog splits into two groups [3]:

- **Models sold by Azure**: hosted and sold by Microsoft, Microsoft support, Azure meters. Azure OpenAI models belong here.
- **Models from partners and community**: "the vast majority" of the catalog, billed through Azure Marketplace, supported by the provider.

Most are deployed serverless (pay per token or provisioned). Some can run on **managed compute**, where you pay for virtual machine core hours; that option still needs hub-based projects in the classic portal [3].

Pick models per task: a large reasoning model for planning, a small model for classification and extraction, an embedding model for search. Compare candidates in the playground before you deploy.

## Set up your first project: a step-by-step path

This path uses the new Foundry portal.

1. **Check permissions.** You need rights to create resources in a subscription and resource group. For upgrading an existing Azure OpenAI resource you need Owner on the subscription or resource group [9].
2. **Create a Foundry resource and project** at ai.azure.com with the new Foundry experience switched on. Pick a region where the models and Agent Service you need are available; Agent Service runs in fewer regions than Azure OpenAI [9].
3. **Assign roles.** Foundry User for developers and for the project's managed identity [2]. Cognitive Services OpenAI User for apps that call the v1 API with Entra ID [6].
4. **Deploy a model.** Choose the deployment type with the decision path above. Name the deployment after its purpose, for example `chat-default` or `extract-small`, so you can swap the model later without code changes.
5. **Set quota.** Give the deployment only the TPM it needs; quota is shared per region and model [7].
6. **Review the guardrail.** Keep Microsoft.DefaultV2 or create a stricter one for sensitive use cases [8].
7. **Test in the playground**, then call the deployment from code with the keyless sample above.
8. **Turn on tracing** before you build agents, so unit 4's evaluations have data to work with.

## Worked example 1: one insurer, three workloads

A fictional EU insurer plans three workloads on one Foundry resource per environment.

| Workload | Requirement | Deployment choice | Why |
|---|---|---|---|
| Claims chat assistant for staff | EU processing, interactive | Data Zone Standard, EU | Prompts stay in the EU data zone [4][5] |
| Nightly classification of 150,000 scanned letters | EU processing, cost-sensitive, not urgent | Data Zone Batch | 50% discount, 24-hour target, EU routing [4] |
| Developer sandbox with public test data | Fast access to new models | Global Standard in a separate dev resource | New models arrive first; no customer data [4] |

The team creates three projects (claims-assistant, letter-classifier, sandbox) and uses separate resources for dev and prod. The claims assistant gets its own guardrail with indirect attack detection on, because it will later read customer emails. Throttling tests run at expected peak traffic, with backoff code honoring `retry-after-ms` [7]. Before choosing a newly released model, the security officer checks the modified abuse monitoring note [5].

## Worked example 2: upgrading an existing Azure OpenAI resource

A team has run an Azure OpenAI resource since 2024. They want Agent Service and evaluations without rebuilding apps.

Microsoft supports an opt-in **upgrade** that converts the resource into a Foundry resource. Name, tags, network and identity settings, endpoint, API key, custom domain and existing state (fine-tuning jobs, batch, stored completions) are preserved [9]. Existing Azure OpenAI usage costs do not change [9].

Checklist before they press the button [9]:

- Enable a system-assigned managed identity on the resource.
- Review wildcard role assignments and policies, because they can grant access to Foundry-only features immediately.
- Check region support for Agent Service.
- For private networking, plan the extra DNS zones and recreate the private link endpoint. Resources with existing private endpoints cannot be upgraded through the portal; use Bicep or Terraform or remove the endpoints first.
- Confirm model deployments in a test resource first. The page does not name deployments as preserved; its rollback steps only ask you to delete non-Azure OpenAI deployments, which implies Azure OpenAI deployments stay [9].
- Know the rollback: delete projects, connections and non-Azure OpenAI deployments first; rollback can fail at the limit of 30 Azure OpenAI instances per subscription and region.

After the upgrade, the resource shows `"previousKind": "OpenAI"`, and the default project is backward compatible with previous work [9].

## Common mistakes

- **Treating "Global" as "EU".** Global deployments may process prompts anywhere the model runs. Use Data Zone or Standard when residency matters [5].
- **Keys in code.** Use Entra ID and managed identities; keep keys for quick tests only [6].
- **Calling model names instead of deployment names.** Your app calls the deployment. Name deployments by role so a model swap is a configuration change.
- **Retry storms.** Retrying 429s without backoff counts against the limit and makes things worse [7].
- **Assuming stateless means nothing is stored.** The Responses API, threads and stored completions keep history in your resource [5].
- **Ignoring model retirement.** GA models get at least 60 days' notice, and retired models return `410 Gone`. Standard deployments are upgraded automatically unless you set `versionUpgradeOption` to `NoAutoUpgrade`; Provisioned deployments are not, so plan the migration yourself [12].
- **Arguing "ChatGPT trains on our data" for business plans.** OpenAI's business products do not train on business data by default [11]. Make the case on control, identity, network and contract.

## Limits, licensing and status as of December 2026

| Topic | Status as of December 2026 |
|---|---|
| Product name | Microsoft Foundry; Azure AI Services renamed Foundry Tools [1] |
| Hub-based projects | Supported in the classic portal; new investment goes to Foundry projects [1] |
| Model catalog | Over 10,000 models, about 50 new per month [3] |
| Billing | Serverless models per token; provisioned per PTU; batch at 50% of Global Standard; partner models via Azure Marketplace [3][4] |
| Modified abuse monitoring | Not available for models released on or after November 1, 2026, from a date still to be announced [5] |
| Responses API state | No bring-your-own storage yet [5] |
| Agent guardrails, tool call and tool response scanning | Preview [8] |
| Memory in Foundry toolbox | Preview [1] |
| Upgrade Azure OpenAI to Foundry | Opt-in; both resource types remain generally available [9] |

No Microsoft 365 license is involved. Foundry is pay as you go in Azure. We quote no token prices because they change with each model; check the Azure pricing pages.

## FAQ

### What is the difference between Azure OpenAI and ChatGPT?

ChatGPT is OpenAI's chat app for people. Azure OpenAI gives developers the same OpenAI models as an Azure service, hosted by Microsoft under Microsoft Product Terms, with Azure identity, networking, quota and guardrails [3][5]. Prompts are not available to OpenAI [5].

### Is Azure AI Foundry the same as Microsoft Foundry?

Yes. Azure AI Studio and Azure AI Foundry were renamed Microsoft Foundry, and Azure AI Services became Foundry Tools [1].

### Does Microsoft use my Azure OpenAI prompts to train models?

No. Prompts and completions are not used to train foundation models without your permission and are not shared with OpenAI. Abuse monitoring can store flagged content for review in your geography [5].

### Which Azure OpenAI deployment type should I use?

Start with Global Standard. Use Data Zone Standard or Standard for data residency, Batch for large offline jobs, and Provisioned for steady high-volume traffic that needs predictable latency [4].

### Does Global Standard keep data in the EU?

No. Global deployments may process prompts in any geography where the model is deployed. Data at rest stays in your resource's geography. For EU processing, use a Data Zone deployment in an EU resource [5].

### Do I need the AzureOpenAI client in Python?

Not for the v1 API. Use the standard `OpenAI()` client with `base_url` set to your endpoint plus `/openai/v1/`, and an Entra ID token provider instead of a key [6].

### Can I move an existing Azure OpenAI resource to Foundry?

Yes. The upgrade keeps endpoint, keys, network settings and existing state, and rollback is possible with some conditions [9].

## Conclusion and next steps

Microsoft Foundry is the home for models, agents, tools and governance on Azure. Azure OpenAI is the OpenAI model family inside it, sold and operated by Microsoft. The difference from ChatGPT is not the model but everything around it: your subscription, your identity, your network, your deployment type, your quota and your guardrails.

Next steps:

1. Create one Foundry resource and one project in a dev subscription, deploy one model with Global Standard, and call it keyless from code.
2. Write down your data residency rule and map it to a deployment type.
3. Add backoff and rate limit header handling to your client before the first demo.
4. Continue with unit 2, [agents, automation and the agent harness](https://www.m365.fm/learn/course/ai-agent-engineering-professional/what-is-an-agent-harness/), to decide when a model call should become an agent at all.

All units are on the **[AI Agent Engineering Professional course page](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened on December 4, 2026 and marked (S). "Last updated" dates are the ones shown on the pages at that time.

1. What is Microsoft Foundry? (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/azure/foundry/what-is-foundry (S)
2. Microsoft Foundry architecture (last updated August 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/concepts/architecture (S)
3. Foundry Models overview (last updated July 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/concepts/foundry-models-overview (S)
4. Deployment types for Microsoft Foundry Models (last updated August 12, 2026). Microsoft Learn. https://learn.microsoft.com/azure/foundry/foundry-models/concepts/deployment-types (S)
5. Data, privacy, and security for Azure Direct Models in Microsoft Foundry (last updated June 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy (S)
6. Azure OpenAI in Microsoft Foundry Models v1 API (API version lifecycle) (last updated May 13, 2026). Microsoft Learn. https://learn.microsoft.com/azure/foundry/openai/api-version-lifecycle (S)
7. Manage Azure OpenAI quota (last updated August 13, 2026). Microsoft Learn. https://learn.microsoft.com/azure/foundry/openai/how-to/quota (S)
8. Guardrails and controls overview in Microsoft Foundry (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview (S)
9. Upgrade from Azure OpenAI to Microsoft Foundry (last updated August 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/how-to/upgrade-azure-openai (S)
10. What is Foundry Agent Service? (last updated October 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/agents/overview (S)
11. Business data privacy, security, and compliance. OpenAI. https://openai.com/en-US/business-data/ (S)
12. Microsoft Foundry Models lifecycle and support policy (last updated July 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- No big source article for this course. Written from Microsoft Learn research (sources 1 to 10), OpenAI's business data page (11), the English summary of 0Dm9_uTVT7c and the German transcripts of 0Dm9_uTVT7c and oONARNehdeE (no English summary exists for oONARNehdeE).
- Videos: 0Dm9_uTVT7c says "over 11,000 models"; Learn says over 10,000 [3], article uses Learn and notes the drift. Its parameter counts for GPT-4 ("over a trillion") and Phi-3 (3.8 billion) and the model names GPT-4o and GPT-4.1 as current examples were not verified and are not repeated. Hub vs project advice confirmed [1]. oONARNehdeE: deployment types, batch 50% and 24 hours, Entra ID, token and context window explanation confirmed [4][6][7]; nothing outdated found in the parts read.
- Our recommendations without a Microsoft source: one resource per environment and classification zone, deployment naming by role, the residency decision path, both worked examples (fictional organizations).
- Consumer ChatGPT training defaults deliberately not stated (no source opened for the consumer product).
- Not verified: whether model deployments are always preserved on upgrade (page does not say explicitly; flagged in text). Portal menu labels change often.
- Volatile, recheck monthly: modified abuse monitoring change [5], agent guardrail preview [8], model catalog size [3], deployment type list [4], role names [2].
- Agents, Agent Service details, evaluations and Copilot Studio comparison left to units 2, 3, 4 and 16.
- Word count H1 to end of conclusion (`wc -w`): 4580.

### Round A: fact check 2026-12-04

- Re-opened sources 1 to 9 on Microsoft Learn. Confirmed: renames and hub note [1], role names and starter roles [2], "over 10,000 models" and about 50 per month [3], nine deployment types, Global Standard advice, batch 50% and 24 hours, Developer type [4], modified abuse monitoring cutoff November 1, 2026 with 30 days' notice and Responses API storage note [5], v1 API Entra sample, scope and role [6], quota windows, 429 types, portal path and Usages Reader role [7], upgrade preservation, private endpoint and rollback limits [9].
- Source 8: locale swapped from en-my to en-us; page date now November 17, 2026. Groundedness risk is preview and models only; text adjusted.
- Writer open issue (deployments on upgrade): still not stated explicitly. Rollback steps only list non-Azure OpenAI deployments for deletion; text now says this implies Azure OpenAI deployments stay, and keeps the advice to test first.
- Catalog size: Learn still says over 10,000 [3]; video's 11,000 kept as a flagged drift.
- Not re-opened: source 10 (checked via unit 3 review, consistent), source 11 (OpenAI).

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer before the first H2; FAQ (7), course links (2), next-unit link checked; meta title 54, description 140 characters.
- Keyword added to two H2s ("Azure OpenAI deployment types in Foundry", "Calling Azure OpenAI in Foundry").
- Expert gap filled: model retirement and auto-upgrade behavior (60-day notice, `410 Gone`, `versionUpgradeOption`, Provisioned not auto-upgraded), new source 12, opened today.
- Removed two video metaphors and a duplicate "starting with a hub" mistake to stay under 4,600 words.
- Word count H1 to end of conclusion (`wc -w`): 4,573.
