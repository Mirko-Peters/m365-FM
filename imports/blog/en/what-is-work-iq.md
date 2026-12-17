---
title: "What Is Work IQ? Microsoft 365 Copilot's Context Layer Explained"
summary: "What is Work IQ? It is the intelligence layer that grounds Microsoft 365 Copilot and agents in your work data, permission-trimmed. Layers, APIs, billing."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [work-iq, copilot, copilot-studio, mcp, security-trimming, sharepoint-embedded]
video: HCi-o44X8Fo
video_title: "What is WorkIQ? Microsoft's Secret Layer for Copilot Explained"
video_date: 2026-12-05
keypoints:
  - "Work IQ is a workplace intelligence layer that lets Copilot and agents reason over organizational data, context and tools. It supplies context to models rather than being a separate AI model."
  - "Copilot Studio describes three Work IQ layers: Data, Memory and Inference. A Microsoft Tech Community post groups them as data, context, and skills and tools."
  - "The Work IQ API offers chat, context, tools and workspaces through A2A, a remote MCP server and a REST API. Microsoft announced their general availability for June 16, 2026."
  - "The Work IQ MCP server collapses hundreds of operations into 10 generic tools for mail, calendar, files, people, chat and sites."
  - "Every Work IQ request runs in the context of a specific user and only reaches what that user is allowed to see or do."
  - "Work IQ API access is independent of Microsoft 365 Copilot licensing and uses usage-based billing with Copilot Credits."
  - "In Copilot Studio, Work IQ write operations are on by default. Your organization's permissions and policies still apply."
faq:
  - q: "Do I need a Microsoft 365 Copilot license to use Work IQ?"
    a: "Not for the Work IQ API. Microsoft Learn says API access is independent of Microsoft 365 Copilot licensing and available through usage-based billing. Copilot-licensed users get Work IQ in all Microsoft 365 Copilot experiences, but custom and third-party agents are still billed by usage."
  - q: "Is Work IQ read-only?"
    a: "Not in Copilot Studio. The Copilot Studio documentation says write operations are on by default, while your organization's permissions and policies still apply. Check the actions your agent can take before you publish it."
  - q: "Does Work IQ copy my Microsoft 365 data somewhere else?"
    a: "Microsoft says Work IQ works directly on enterprise data without extracting or duplicating it. The Work IQ CLI documentation also states that it doesn't store your Microsoft 365 data and retrieves information on demand. Agent workspaces use SharePoint Embedded storage inside your tenant boundary."
  - q: "Can I limit Work IQ to specific SharePoint sites in Copilot Studio?"
    a: "No. Copilot Studio limits the Work IQ selection to whole workloads such as SharePoint, OneDrive or Outlook mail. You can't choose individual sites or mailboxes, so access is shaped by the user's existing permissions."
  - q: "Can developers use Work IQ outside Copilot Studio?"
    a: "Yes. The Work IQ CLI and MCP server connect AI assistants such as GitHub Copilot to Microsoft 365 Copilot data. It needs admin consent for the Work IQ application in Microsoft Entra and a usage-based billing plan set up in Copilot Studio."
---

Work IQ is Microsoft's workplace intelligence layer behind Microsoft 365 Copilot and agents. It is not a separate AI model or app. It gives Copilot and agents access to your organization's data, context and tools, builds a semantic understanding across Microsoft 365 and connected systems, and runs every request as a specific user. Answers only include what that user is allowed to see.

## What is Work IQ in Microsoft 365?

Microsoft Learn defines Work IQ as "a workplace intelligence layer that enables agents to access and reason over organizational and business data, context, and tools."

You don't open Work IQ like a chatbot. According to Microsoft's Tech Community post, licensed Microsoft 365 Copilot users experience it in Copilot Chat and in Copilot in Word, Excel, PowerPoint and Teams. Users of Copilot in Dynamics 365 and Power Apps find it enriched with Dataverse data. Developers can also integrate it into their own apps and agents. When Copilot answers a question about a project, Work IQ is the part that knows which files, meetings and chats belong to it.

The key term is **semantic understanding**: the system works with meaning, not only matching keywords. The same post says the semantic index enables meaning-based retrieval and keeps existing security, privacy and governance policies on indexed data.

## How does Work IQ work?

Work IQ combines data signals, a lasting memory of how people work, and reasoning with models and tools. Microsoft describes the structure in two slightly different ways, which is worth knowing when you read documentation.

| Source | Layers named | What sits in them |
|---|---|---|
| Copilot Studio documentation | Data, Memory, Inference | Signals, lasting understanding, reasoning and actions |
| Tech Community post (March 2026) | Data, Context, Skills and tools | Microsoft 365 and business data; Copilot memory; skills plus tools such as MCP server tools, agent flows, APIs and plugins |
| Work IQ API overview | Chat, Context, Tools, Workspaces | The four components a developer connects to |

The data comes from Microsoft 365 productivity data, business and workflow data from Dynamics 365 and Power Platform, and other systems through Copilot connectors. The March 2026 Tech Community post listed Power BI as coming soon. In the Tech Community description, Copilot memory combines explicit memory, such as custom instructions, with implicit memory inferred from chat history.

### What are the Work IQ API components?

The Work IQ API exposes four components through three protocols: A2A, a remote MCP server and a REST API. In a Microsoft 365 Developer Blog post dated June 2, 2026, Microsoft announced general availability of these endpoints for June 16, 2026.

- **Chat:** conversational intelligence, through A2A for agent-to-agent work and REST for web apps.
- **Context:** grounded context that Work IQ assembles internally, so a developer doesn't rebuild retrieval pipelines for each agent.
- **Tools:** the Work IQ MCP "collapses hundreds of operations into just 10 generic tools" for mail, calendar, files, people, chat and sites, using verbs such as fetch, create and update. A getSchema tool lets agents discover how data is structured at runtime.
- **Workspaces:** SharePoint Embedded working storage, a persistent space inside your Microsoft 365 tenant boundary for intermediate data and outputs.

For the protocol side, see [MCP explained for Microsoft 365 admins](https://www.m365.fm/community/u/mirko-p/blog/mcp-explained-for-microsoft-365-admins/).

## Does Work IQ respect permissions?

Yes. Microsoft Learn states that "actions are user scoped, meaning every request runs in the context of a specific user and only accesses what that user is allowed to see or do." This is [security trimming](https://www.m365.fm/entity/security-trimming/): results are filtered before the user sees them.

Instead of hundreds of static OAuth scopes, Work IQ uses a small set of broad permissions plus a Rego-based policy engine. That engine evaluates resource paths, request methods, user identity and data content on every request. Every tool invocation is logged and evaluated for auditability, usage analytics, rate limiting and compliance enforcement.

Microsoft's Work IQ product page also says every response is permission-trimmed and bound by your identity, sensitivity and compliance policies, and that Work IQ works directly on enterprise data without extracting or duplicating it.

My rule of thumb: Work IQ does not fix oversharing, it inherits it. If a user can open a forgotten SharePoint site today, an agent acting as that user can reason over it tomorrow. Clean up permissions before you widen agent use.

## Is Work IQ read-only by default?

No, not in Copilot Studio. The Copilot Studio documentation says: "Write operations are on by default. Your organization's permissions and policies still apply." Some explainers, including the video this article accompanies, describe Work IQ as read-only by default. I could not confirm that on any Microsoft page.

My recommendation: treat write access as on until you have tested what your agent can create or update, and keep a human approval step for actions that change mail, files or calendars.

## How do you add Work IQ to a Copilot Studio agent?

Work IQ is generally available in Copilot Studio and is added by default to every new agent that uses the Microsoft Copilot harness. There it uses Copilot Credits, and no separate spending policy is required. For an existing agent, add it as a tool, then on the **Build** tab select **Work IQ** under **Tools**, review the connection, choose workloads under **Sources** and select **Done**.

Teams, OneDrive, SharePoint, People, Calendar and Outlook mail are selected by default. Business Apps is not. Some workloads are in preview and need **Enable preview workloads** in the agent's Work IQ settings. Preview features aren't meant for production use.

## Does Work IQ need a Copilot license, and how is it billed?

Work IQ API access is independent of Microsoft 365 Copilot licensing and uses usage-based billing. Copilot-licensed users get Work IQ in all Microsoft 365 Copilot experiences and agents, but custom and third-party agents are billed by usage. Usage consumes Copilot Credits shared with other eligible services. You manage governance and costs in the Microsoft 365 admin center. For cost controls, see [Copilot Studio billing and capacity governance](https://www.m365.fm/community/u/mirko-p/blog/audit-copilot-studio-billing-capacity-governance-controls/).

## How is Work IQ different from Foundry IQ and Fabric IQ?

Work IQ covers how employees work, not what your business numbers mean. In Microsoft IQ, Work IQ provides context on how employees work, Foundry IQ on policies and authoritative documents, Web IQ on web context, and Fabric IQ on business entities and data.

| Need | Use |
|---|---|
| Who works on what, recent meetings, mail and files | Work IQ |
| Curated knowledge bases over policies and documents | [Foundry IQ](https://www.m365.fm/community/u/mirko-p/blog/what-is-foundry-iq-knowledge-bases-limits/) |
| Business definitions such as customer, margin or shipment | Fabric IQ |

Two limits matter for planning. In Copilot Studio, you can only select whole workloads, not individual sites or mailboxes. And the MCP servers and tools you see can vary by tenant, region, rollout status, licensing, admin approval and organizational policy.

## Sources

- [Work IQ overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/)
- [Microsoft Work IQ CLI (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/cli)
- [Use Work IQ in Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/use-work-iq)
- [What is Fabric IQ? (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/iq/overview)
- [A closer look at Work IQ (Microsoft Tech Community)](https://techcommunity.microsoft.com/blog/microsoft365copilotblog/a-closer-look-at-work-iq/4499789)
- [Work IQ: production-ready intelligence for every agent (Microsoft 365 Developer Blog)](https://devblogs.microsoft.com/microsoft365dev/work-iq-production-ready-intelligence-for-every-agent/)
- [Work IQ (Microsoft)](https://www.microsoft.com/microsoft-365/work-iq)
- [MCP servers in Microsoft Agent 365 (Microsoft Learn)](https://learn.microsoft.com/microsoft-agent-365/tooling-servers-overview)
