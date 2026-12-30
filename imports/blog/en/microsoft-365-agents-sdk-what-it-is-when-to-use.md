---
title: "Microsoft 365 Agents SDK: What It Is and When to Use It"
summary: "Microsoft 365 Agents SDK is a framework that connects your own AI logic to Teams, Copilot, web and Slack. See what it covers and when to choose it."
status: approved
publish: true
author: mirko-p
date: 2026-12-31
render: v2
topics: [microsoft-365-agents-sdk, custom-engine-agent, azure-bot-service, microsoft-bot-framework, microsoft-agent-framework, copilot-studio]
video: OFUdoTrronA
video_title: "Why Your Custom M365 Agents Fail: The Agent SDK Solution"
video_date: 2026-12-30
keypoints:
  - "The Microsoft 365 Agents SDK is a development framework for conversational agents. It is not an AI model, an orchestration engine or a no-code builder."
  - "The Agents SDK supports C#, JavaScript and Python, and works with any AI model or orchestrator you bring."
  - "User state and conversation state are scoped by channel, so the same person in Teams and web chat appears as two different users."
  - "MemoryStorage loses its data when the agent restarts. Microsoft recommends Azure Cosmos DB or Azure Blob Storage for production."
  - "The Agents SDK is the evolution of the Bot Framework SDK, which is archived on GitHub. Microsoft stopped servicing its support tickets as of December 31, 2025."
  - "The Microsoft Agent 365 SDK is a different product: it extends an existing agent with identity, governed tools and notifications (notifications are limited to the Frontier preview program)."
faq:
  - q: "Is the Microsoft 365 Agents SDK the same as the Microsoft 365 Agents Toolkit?"
    a: "No. The Agents SDK is the code framework your agent runs on. The Agents Toolkit is the tooling for Visual Studio Code and Visual Studio that helps you create and deploy projects, including Agents SDK projects. Microsoft has deprecated the Toolkit for Teams agent and app development and points to the Teams SDK and Teams developer CLI there; it still supports the Toolkit for Copilot extensibility. You can also start without the Toolkit by adding the SDK packages to a plain project."
  - q: "Can I test an Agents SDK agent without an Azure subscription?"
    a: "You can run a first test locally. Microsoft's quickstart starts an echo agent on localhost and opens it in a browser-based test tool installed through npm. To reach real channels such as Teams, the documented setup uses an Azure Bot resource."
  - q: "Can an Agents SDK agent work with a Copilot Studio agent?"
    a: "Yes. Microsoft's sample list includes a Copilot Studio client, a console app that consumes a Copilot Studio agent. That lets you keep a low-code agent for one topic and call it from code instead of rebuilding it."
  - q: "Can I keep my Bot Framework dialogs when I migrate?"
    a: "In .NET, yes, for now. Dialogs remain available in the Microsoft.Agents.Builder.Dialogs package for compatibility, and Microsoft calls them a practical bridge during migration. Adaptive Dialogs and Bot Framework Composer artifacts aren't supported, so bots that use them need an alternative first."
---

The Microsoft 365 Agents SDK is a framework for building conversational agents in C#, JavaScript or Python. It connects your own AI logic to channels such as Teams, Microsoft 365 Copilot, websites and Slack, and it manages conversation state. Use it when you need your own model or orchestrator and more than one channel.

## What is the Microsoft 365 Agents SDK?

The Microsoft 365 Agents SDK is the code layer between a user's message and the logic that answers it. Microsoft Learn calls it "the plumbing layer" and says it isn't an AI model, an orchestration engine or a no-code builder.

| The SDK handles | You provide |
|---|---|
| Receiving and sending messages per channel | The AI model |
| Routing each activity to a handler | Orchestration, prompts and tools |
| Loading and saving state | A durable storage service |
| Authentication building blocks | Configuration, permissions and hosting |

An *activity* is the common message format, defined by the Activity Protocol. A *turn* is one round trip: a message reaches your code, and your code can send a response back.

## How do you get started with the Agents SDK?

Microsoft's quickstart builds an echo agent on your own machine:

1. Install the .NET 8.0 SDK, Node.js 22 or Python 3.11, or a later version.
2. Add the hosting package: `Microsoft.Agents.Hosting.AspNetCore` (.NET), `@microsoft/agents-hosting-express` (JavaScript) or `microsoft-agents-hosting-aiohttp` (Python).
3. Run the sample agent on port 3978 and chat with it in the browser-based Agents Playground.

Then replace the echo handler with a call to your model or orchestrator.

## Which channels does the Agents SDK support?

Microsoft's documentation lists Microsoft 365 Copilot, Teams, web chat, Slack, Facebook Messenger and Twilio, among others. Channels behave differently.

| Channel | What Microsoft documents |
|---|---|
| Teams | Rich Adaptive Cards, message updates and deletions |
| Microsoft Copilot | Requires streaming responses, limited support for rich cards |
| Web Chat / Direct Line | All activity types, custom channel data |
| Slack, Facebook and others | Some activity types may be limited, cards may render differently or not at all |

The video says you don't branch your code per channel. For cards, that goes too far: Azure Bot Service converts an Adaptive Card to an image in Slack.

My rule of thumb: make every answer work as plain text, then add cards where supported.

## How does the Agents SDK handle conversation state and memory?

The SDK loads state before your handler runs and saves it afterward. To make it durable, you must register a persistent storage provider.

| Scope | Visible to | Lifetime |
|---|---|---|
| Conversation | Everyone in that conversation | Persisted between turns |
| User | One user on one channel | Persisted between turns |
| Temp | The current turn | Never persisted |

- **The storage default in samples.** All samples use `MemoryStorage`. Its data disappears on restart and exists on one instance only. For production, Microsoft recommends Azure Cosmos DB or Azure Blob Storage.
- **The channel boundary.** The video promises an agent that knows you across channels. Learn says otherwise: the storage key contains the channel ID, so the same person in Teams and web chat appears as two users. Shared memory needs your own store, keyed to a verified identity.

## Does the Agents SDK solve identity and governance for you?

Only partly. The SDK helps with sign-in and tokens, but it doesn't make an agent compliant.

The video says the SDK routes signals so that Microsoft Purview labels and retention apply. I found no support for that on Learn. For custom AI apps, Microsoft leaves the work to you: call the Purview APIs in Microsoft Graph, or add Purview middleware if you use Agent Framework.

In .NET, the Agents SDK also leaves the validation of incoming HTTP requests to ASP.NET, so you must configure it. For more, see the [security checklist for Agents SDK agents in Teams](https://www.m365.fm/community/u/mirko-p/blog/secure-ai-agents-microsoft-teams-agents-sdk/).

## Is the Agents SDK the successor to the Bot Framework SDK?

Yes. Microsoft calls it "the evolution of the Azure Bot Framework SDK". The old SDK is archived on GitHub, and Microsoft stopped servicing its support tickets as of December 31, 2025.

The Azure Bot resource stays: Microsoft's Azure deployment guide points its messaging endpoint to your agent's `/api/messages` URL.

Before you migrate, look for Adaptive Dialogs, Composer artifacts, LUIS and QnA Maker. The Agents SDK supports none of them.

If your bot runs only in Teams, compare first: the Teams documentation sends Bot Framework users to the Teams SDK instead.

## Agents SDK vs Agent Framework, Teams SDK and Copilot Studio: which one do you need?

Choose the Agents SDK to run your own AI logic on several channels.

| Option | What it is | Choose it when (my recommendation) |
|---|---|---|
| Microsoft 365 Agents SDK | Pro-code channel and state layer | You need your own orchestrator and several channels |
| Teams SDK | Pro-code toolkit for Teams, in TypeScript, C# and Python | The agent lives in Teams; it can also run in Microsoft 365 Copilot |
| Copilot Studio | Fully managed low-code platform | You don't want to run hosting or write an orchestrator |
| Microsoft Agent Framework | Framework for agents and multi-agent workflows in .NET, Python and Go (Go in preview) | You need the reasoning part, alone or behind the Agents SDK |
| Microsoft Agent 365 SDK | Add-on for agents that already exist | You need agent identity, governed tools or, in the Frontier preview program, notifications |

**Agent Framework is complementary.** It builds the logic, and the Agents SDK delivers it to channels. See [what Microsoft Agent Framework is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-agent-framework/).

**The Agent 365 SDK is a different product.** Microsoft states that it doesn't build, host or deploy agents.

For the low-code question, read [Copilot Studio vs Agents Toolkit](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-vs-agents-toolkit/).

## When should you use the Microsoft 365 Agents SDK, and when not?

Use it when you need your own orchestrator and channels beyond Teams and Copilot. Skip it when a managed option is enough, because pro code means running your own hosting. I'd ask in this order:

1. **Is Copilot's or Copilot Studio's own orchestrator good enough?** Then stay with low code.
2. **Are Teams and Copilot the only channels you need?** Compare the Teams SDK first.
3. **Does the agent already run in Foundry and only need Copilot and Teams?** Publish it from there. Foundry provisions the Azure Bot Service for you.
4. **Do you need your own orchestrator and other channels?** Use the Agents SDK.

One limit to check early: Microsoft says publishing agents through the Agents Toolkit isn't supported in Microsoft 365 Government tenants.

For step 4, continue with [how to build a custom engine agent](https://www.m365.fm/community/u/mirko-p/blog/custom-engine-agent-microsoft-365-copilot-build/).

## Sources

- [Microsoft 365 Agents SDK overview](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agents-sdk-overview)
- [Quickstart: Create and test a basic agent](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/quickstart)
- [Activity Protocol](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/activity-protocol)
- [AgentApplication](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agent-application)
- [Manage state in the Agents SDK](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/state-concepts)
- [Use storage in your agent](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/storage)
- [Deploy an agent to Azure](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/deploy-azure-bot-service-manually)
- [Bot Framework SDK migration guidance](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/bf-migration-guidance)
- [Migration guidance for .NET](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/bf-migration-dotnet)
- [Microsoft 365 Agents SDK for .NET reference](https://learn.microsoft.com/en-us/dotnet/api/copilot-sdk-docs-dotnet/overview?view=m365-agents-sdk)
- [Agents SDK Python reference](https://learn.microsoft.com/en-us/python/api/agent-sdk-python/agents-overview?view=agent-sdk-python-latest)
- [What's new in the Bot Service SDKs](https://learn.microsoft.com/en-us/azure/bot-service/what-is-new?view=azure-bot-service-4.0)
- [Azure Bot Service channels reference](https://learn.microsoft.com/en-us/azure/bot-service/bot-service-channels-reference?view=azure-bot-service-4.0)
- [Deprecated tools and SDKs for Teams development](https://learn.microsoft.com/en-us/microsoftteams/platform/deprecated-tools-sdks)
- [Teams SDK overview](https://learn.microsoft.com/en-us/microsoftteams/platform/teams-sdk-overview)
- [Custom engine agents overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/overview-custom-engine-agent)
- [Microsoft 365 Agents SDK in Copilot extensibility](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/m365-agents-sdk)
- [Microsoft Agent Framework overview](https://learn.microsoft.com/en-us/agent-framework/overview/)
- [Microsoft 365 Agents Toolkit overview](https://learn.microsoft.com/en-us/microsoftteams/platform/toolkit/overview-agents-toolkit)
- [Microsoft Agent 365 SDK overview](https://learn.microsoft.com/en-us/microsoft-agent-365/developer/agent-365-sdk)
- [Secure AI with Microsoft Purview](https://learn.microsoft.com/en-us/purview/developer/secure-ai-with-purview)
