---
title: "Custom Engine Agent for Microsoft 365 Copilot: How to Build One"
summary: "A custom engine agent for Microsoft 365 Copilot brings your own model and orchestration: build it with the Agents SDK, host it, add it to the manifest."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [custom-engine-agent, microsoft-365-agents-sdk, teams-app-manifest, foundry-iq, microsoft-agent-framework, copilot-extensibility]
video: ujEbbCyKd5A
video_title: "How to Build Custom Engine Agents for Microsoft 365 Copilot"
video_date: 2026-10-25
keypoints:
  - "A custom engine agent is a Copilot agent that brings its own orchestration and AI models instead of using Copilot's built-in orchestrator."
  - "Custom engine agents require app manifest schema version 1.21 or later and a copilotAgents node with a customEngineAgents entry of type bot."
  - "Microsoft's manifest example gives the bot the copilot scope; a manifest can hold a declarative agent node or a custom engine agent node, not both."
  - "Pro-code options are the Microsoft 365 Agents SDK, the Teams SDK and Microsoft Foundry; hosting and orchestration are your responsibility."
  - "An Agents SDK agent is a web app behind an Azure Bot resource whose messaging endpoint ends in /api/messages and which needs the Microsoft Teams channel."
  - "Internal agents are uploaded in the Microsoft 365 admin center under Settings > Integrated apps > Upload custom apps."
faq:
  - q: "Can I turn an existing declarative agent into a custom engine agent?"
    a: "Yes. Microsoft documents a conversion: you replace the declarativeAgents entry in copilotAgents with a customEngineAgents entry that points to your bot, keep the same app id and raise the version. If the change affects capabilities or permissions, users see an update prompt in Copilot and Teams and must approve it. Anyone who pinned the agent has to pin it again."
  - q: "Do custom engine agents have to run on Azure?"
    a: "Not strictly. Microsoft says deployment depends on your platform and documents Azure App Service with an Azure Bot resource as the standard path. Copilot Studio agents are fully managed, and publishing from the Foundry portal provisions Azure Bot Service and Entra ID for you."
  - q: "Can a custom engine agent use Microsoft 365 data like SharePoint files?"
    a: "Yes, but you wire it in yourself. Microsoft states that pro-code custom engine agents reach Microsoft 365 content through Microsoft Graph APIs and the Retrieval API, while Copilot Studio has native access to Microsoft 365 and Copilot connector content."
  - q: "Can I still use Semantic Kernel or LangChain?"
    a: "Yes. The Agents SDK lets you bring your own orchestrator and Microsoft names Semantic Kernel and LangChain as examples. On the Foundry route, Microsoft now lists the Agent Framework SDK as the successor to Semantic Kernel, so new projects should start there."
  - q: "Why does my custom engine agent show up in Teams but not in Copilot?"
    a: "Check the manifest first. It needs schema 1.21 or later, a copilotAgents.customEngineAgents entry whose id matches the botId, and the copilot scope on the bot. Then check that the Azure Bot resource has the Microsoft Teams channel and that your admin allowed the uploaded app."
---

A custom engine agent for Microsoft 365 Copilot is an agent that brings its own orchestration and AI model and appears inside Copilot Chat and Teams. You build it with the Microsoft 365 Agents SDK, Teams SDK or Microsoft Foundry, host it yourself, and register it with a `copilotAgents.customEngineAgents` entry in an app manifest of version 1.21 or later.

The build comes down to five steps:

1. Pick a pro-code build option: Agents SDK, Teams SDK or Microsoft Foundry. Copilot Studio is the fully managed low-code alternative and skips steps 4 and 5.
2. Ground the agent in your own data, for example with Azure AI Search.
3. Add tools and an orchestrator that chains them.
4. Declare the bot in the app manifest under `copilotAgents.customEngineAgents`.
5. Host it (the standard path is Azure App Service with an Azure Bot resource) and upload the app in the Microsoft 365 admin center.

Build one when Copilot's default answers are too broad. If a question depends on your DLP exceptions, your regional escalation rules or a legal memo, a specialist agent with its own retrieval and actions can answer with citations from your content instead of general guidance.

## What is a custom engine agent in Microsoft 365 Copilot?

A custom engine agent is a Copilot agent where you control the orchestrator, the model and the integrations. Declarative agents, by contrast, run on Copilot's own orchestrator and foundation models.

Microsoft lists three properties: custom orchestration, flexible AI models (foundation, fine-tuned or industry-specific) and proactive automation across enterprise apps. The trade-off is ownership. Hosting, compliance, model choice and cost move to your team. If you are still deciding between agent types, start with [the three ways to build AI agents in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-ai-agents-in-microsoft-365-three-ways-compared/).

| Build option | Orchestrator | Hosting | Typical fit |
|---|---|---|---|
| Copilot Studio | Copilot Studio | Fully managed | Low-code teams, many channels |
| Microsoft 365 Agents SDK | Your own (e.g. Semantic Kernel, LangChain) | You host it | Pro-code, C#, JavaScript or Python, 10+ channels |
| Teams SDK | Built-in Teams AI Action Planner | You host it | Copilot and Teams only |
| Microsoft Foundry | Your own (e.g. Semantic Kernel, LangChain) | Publishing provisions Azure Bot Service and Entra ID | Agents already built in Foundry |

My rule of thumb: if the agent only needs your documents and Copilot's model, a declarative agent is enough. Go custom engine when you need your own model, a deterministic tool chain or logging you fully control.

## How do you ground a custom engine agent in your own data?

Index the governed sources the agent must answer from (policies, SOPs, legal memos, change logs) in Azure AI Search, which Microsoft now documents as Foundry IQ (Azure AI Search). Use hybrid search so messy user questions and precise document terms both match.

Hybrid search is a single query that runs full-text and vector search in parallel and merges the results with Reciprocal Rank Fusion (RRF). Semantic ranker is optional and adds a reranking step on top. For complex questions, agentic retrieval goes further: a knowledge base plans subqueries, runs them in parallel, reranks each one and keeps references for citations. The GA REST API version `2026-10-01` covers planning, answer synthesis and citations.

Practical rules that matter more than the model:

- Chunk documents by headings with overlap so context survives chunk boundaries.
- Store a stable ID per source so citations stay valid after reindexing.
- Automate index refresh. A stale index turns last quarter's policy into today's answer.
- Scope indexes by department, region and sensitivity, so a regional agent never retrieves records it shouldn't see.

The Foundry side of this is covered in [connecting Foundry agents to Azure AI Search with hybrid retrieval](https://www.m365.fm/community/u/mirko-p/blog/connect-foundry-agents-to-azure-ai-search-hybrid-retrieval/). For content that already lives in Microsoft 365, Microsoft points pro-code agents to Microsoft Graph APIs and the Retrieval API.

## How do you add tools and orchestration to a custom engine agent?

Define small tools with narrow, testable behavior and structured return values, then let your orchestrator chain them. With the Agents SDK you bring your own orchestrator. Microsoft names Semantic Kernel and LangChain as examples, and on the Foundry route lists the Agent Framework SDK as the successor to Semantic Kernel.

Typical tools for a policy agent are "get DLP exceptions for a project code", "resolve escalation for region, severity and local time" and "check the approved channel for a notice type". Each one calls an internal API and returns an object, not a paragraph.

My recommendation: build one boring validation tool first, such as a check that returns true or false plus a reason for a project code. One definitive call removes more hallucination than any prompt wording. Protect the APIs with managed identities and grant the agent's identity only the permissions each tool needs.

## How do you make a custom engine agent appear in Copilot Chat?

You make it visible through the app manifest. Use schema version 1.21 or later, add a `copilotAgents` node with a `customEngineAgents` entry of type `bot`, and give the bot the `copilot` scope, as Microsoft's example does.

```json
"copilotAgents": {
  "customEngineAgents": [
    { "type": "bot", "id": "${{BOT_ID}}" }
  ]
},
"bots": [
  {
    "botId": "${{BOT_ID}}",
    "scopes": ["copilot", "personal", "team"],
    "commandLists": [
      {
        "scopes": ["copilot", "personal"],
        "commands": [
          { "title": "How can you help me?", "description": "How can you help me?" }
        ]
      }
    ]
  }
]
```

Three details cause most failures. The `id` under `customEngineAgents` must match the `botId`. A manifest can contain a declarative agent node or a custom engine agent node, never both. And prompt starters live in `commandLists`: Microsoft's Teams documentation allows up to 12 commands per list, and a starter of type `prompt` can carry a prompt of up to 4,000 characters. Use them to show users the three or four questions the agent answers best. Details on the file itself are on the [Teams app manifest](https://www.m365.fm/entity/teams-app-manifest/) page.

## How do you deploy and test a custom engine agent?

An Agents SDK agent is a web app. Microsoft's manual path looks like this:

1. Deploy the agent to Azure App Service (ZIP, Visual Studio publish, container or Agents Toolkit).
2. In the Azure Bot resource, set the messaging endpoint to `https://{yourwebsite}/api/messages` and check it with **Test in Web Chat**.
3. Under **Channels**, make sure **Microsoft Teams** is added.
4. Zip `manifest.json`, `outline.png` and `color.png`.
5. In the Microsoft 365 admin center, go to **Settings** > **Integrated apps** > **Upload custom apps**.

After a short time the agent appears in Teams and Microsoft 365 Copilot. Roll it out to a pilot group first, then test with real questions and check that every answer carries a citation from your index. If answers stay generic, the request probably never reached your agent: recheck the scope, the bot ID mapping and the channel. For a repeatable test set, see [how to test AI agents in a repeatable way](https://www.m365.fm/community/u/mirko-p/blog/test-ai-agents-repeatable-way/).

When you later change the manifest, raise its `version`. For a converted declarative agent, Microsoft notes that changes to capabilities or permissions trigger an update prompt in Copilot and Teams that users must approve, and anyone who pinned the agent has to pin it again.

## What guardrails should a custom engine agent have?

Responsible AI policies, data governance and model selection are your responsibility. Prompts and responses in Copilot Chat and Teams are stored under Microsoft 365 terms, and admins can review them with Content Search or Microsoft Purview.

On top of that, log trace IDs across retrieval, tools and the final answer, redact prompts in logs, and measure latency and citation rate per scenario. The rule I apply: no citation, no claim. If the agent can't point to a source, it should say so and offer the request path instead.

## Sources

- https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/overview-custom-engine-agent
- https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/convert-declarative-agent
- https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/create-deploy-agents-sdk
- https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/ux-custom-engine-agent
- https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/deploy-azure-bot-service-manually
- https://learn.microsoft.com/en-us/microsoftteams/platform/bots/how-to/conversations/prompt-suggestions
- https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview
- https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-overview
