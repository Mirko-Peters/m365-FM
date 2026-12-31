---
title: "Connect SharePoint to a Foundry Agent: Setup, Licenses, Limits"
summary: "Connect SharePoint to a Foundry agent with the SharePoint tool (preview): licenses, setup, user identity, limits, and when Foundry IQ or Work IQ fits better."
status: approved
publish: true
author: mirko-p
date: 2027-01-01
render: v2
topics: [foundry-agent-service, microsoft-foundry, sharepoint, on-behalf-of-flow, foundry-iq, fabric-data-agents]
video: fKqbt0tUG3A
video_title: "Agentic RAG: Why Your Microsoft Copilot is Failing (and How to Fix It)"
video_date: 2026-12-31
keypoints:
  - "The SharePoint tool in Foundry Agent Service is in preview, has no service-level agreement and isn't recommended by Microsoft for production."
  - "Developers and end users each need a Microsoft 365 Copilot license or enabled pay-as-you-go for the Copilot Retrieval API."
  - "The SharePoint tool only works with a user identity. Service principals and managed identities aren't supported."
  - "A Foundry agent can have only one SharePoint tool, and the tool doesn't work when the agent is published to Microsoft Teams."
  - "The underlying Copilot Retrieval API returns at most 25 results and allows 200 requests per user per hour."
  - "Microsoft's connections page says SharePoint connections can be created only through code, so the portal may not offer the option."
faq:
  - q: "Can a Foundry agent read SharePoint without a signed-in user?"
    a: "Not with the SharePoint tool, which rejects app-only tokens. For a scheduled or unattended agent, index the content with Azure AI Search instead. Its SharePoint indexer supports application permissions. Decide first who may see the output, because no user's permissions apply to an unattended run."
  - q: "Can I connect several SharePoint sites to one Foundry agent?"
    a: "The agent accepts only one SharePoint tool, and the documented setup enters one site or folder URL in the connection. For several sites, consider a Foundry IQ knowledge base or Work IQ. Test the scope with real questions before you rely on it."
  - q: "Does the SharePoint tool copy my documents into Azure?"
    a: "You don't build or refresh an index of your own. The tool queries Microsoft 365 through the Copilot Retrieval API, which Microsoft says keeps data in place. The returned text extracts do go to your agent's model as context, so include them in your data protection review."
  - q: "Can the agent read Excel files or images in SharePoint?"
    a: "Only in a limited way. Semantic and hybrid retrieval covers .doc, .docx, .pptx, .pdf, .aspx and .one files. Other file types, which include Excel workbooks, get keyword matching only. Images and charts aren't retrieved at all. For numbers, a Fabric data agent is usually the better source."
---

To connect SharePoint to a Foundry agent, add the SharePoint tool in Foundry Agent Service, create a connection to one site or folder, and run the agent as a signed-in user. Every user needs a Microsoft 365 Copilot license or pay-as-you-go access, plus read access to the site. The tool is in preview.

## What do you need to connect SharePoint to a Foundry agent?

You need a license, a Foundry role and SharePoint read access. Microsoft applies all three to developers and end users.

| Requirement | Detail |
|---|---|
| License | Microsoft 365 Copilot, or pay-as-you-go for the Copilot Retrieval API (preview) |
| Foundry role | At least **Foundry User** on the project (formerly Azure AI User) |
| SharePoint access | At least `READ` on the site |
| Tenant | SharePoint and the Foundry project in the same Microsoft Entra tenant |
| Identity | A signed-in user, never a service principal |

Pay-as-you-go needs an Azure subscription and at least one Microsoft 365 Copilot license in the tenant. An admin enables it in the Microsoft 365 admin center under **Copilot** > **Billing & usage** > **Pay-as-you-go** > **Microsoft 365 Copilot Retrieval API**. Allow about two hours for it to take effect. Microsoft lists a preview price of $0.10 per API call.

## How do you set up the SharePoint tool?

1. In your Foundry project, select **SharePoint** and follow the prompts to add the tool.
2. Add a SharePoint connection with a site URL such as `https://contoso.sharepoint.com/sites/policies`, or a folder URL such as `https://contoso.sharepoint.com/sites/policies/Shared%20documents/HR`. Don't paste the full browser address.
3. Save the connection and copy its ID.
4. Attach the tool to the agent.
5. Ask a question as a licensed user who can read a document, and check the citation.
6. Ask again as a licensed user who can't. The content and the citation must be missing.

Microsoft's pages disagree on step 2. The SharePoint tool page tells you to create a connection and enter the URL, while the [connections page](https://learn.microsoft.com/en-us/azure/foundry/how-to/connections-add) says this works only through code. If the portal doesn't offer the option, you need to create the connection through code. The connections page links to Microsoft's sample templates but doesn't name one for SharePoint.

This Python excerpt only looks up an existing connection, then creates the agent. It is shortened from Microsoft's documentation, and I haven't run it. It needs an `AIProjectClient` named `project` and `azure-ai-projects` 2.0.0 or later:

```python
from azure.ai.projects.models import (
    PromptAgentDefinition,
    SharepointPreviewTool,
    SharepointGroundingToolParameters,
    ToolProjectConnection,
)

conn = project.connections.get("my-sharepoint-connection")

tool = SharepointPreviewTool(
    sharepoint_grounding_preview=SharepointGroundingToolParameters(
        project_connections=[ToolProjectConnection(project_connection_id=conn.id)]
    )
)

agent = project.agents.create_version(
    agent_name="MyAgent",
    definition=PromptAgentDefinition(
        model="your-model-deployment",
        instructions="Answer from SharePoint and cite the source.",
        tools=[tool],
    ),
)
```

Older tutorials and the video say Azure AI Agent Service. The product is now [Foundry Agent Service](https://www.m365.fm/community/u/mirko-p/blog/foundry-agent-service-what-it-is-agent-types-costs/), and classic agents retire on March 31, 2027.

## How do SharePoint permissions work in a Foundry agent?

The SharePoint tool uses identity passthrough, also called the [on-behalf-of flow](https://www.m365.fm/entity/on-behalf-of-flow/). SharePoint checks the permissions of the person asking, so two users can get different answers.

Locally, `DefaultAzureCredential` must resolve to your user account, for example through `az login`. In production, your app needs an on-behalf-of flow. The app's managed identity won't work.

Permission trimming doesn't repair bad permissions. If a salary file is shared with everyone, the agent may quote it to everyone. Check for [oversharing](https://www.m365.fm/community/u/mirko-p/blog/what-oversharing-in-sharepoint-online-really-is/) first.

## Why does the SharePoint tool return errors or no results?

| Symptom | Likely cause | Fix |
|---|---|---|
| `AppOnly OBO tokens not supported by target service` | The agent runs as an application | Use a user identity |
| `User does not have valid license` | No Copilot license or pay-as-you-go | Assign or enable one for that user |
| 401 or authentication failure | User and Foundry project are in different tenants | Use the same tenant |
| `Resource not found` | Wrong site URL or library path | Enter the plain site or folder URL |
| No results | User can't read the content, or it isn't indexed yet | Check access, then retry later |
| Slow answers | Scope too broad | Connect a folder instead of a site |

## What are the limits of the SharePoint tool?

The hardest limits are one SharePoint tool per agent and no support for agents published to Microsoft Teams.

- Prompt agents that use the Microsoft Copilot harness can't use it.
- Each query returns at most 25 results and can contain up to 1,500 characters.
- Each user gets 200 requests per hour.

## Should you use the SharePoint tool, Foundry IQ or Work IQ?

Use the SharePoint tool for a pilot on one site. Choose an alternative when you need production support or several sources. For unattended runs, only the indexer fits.

| Option | Status | Choose it when |
|---|---|---|
| SharePoint tool | Preview | One site or folder, licensed users, a quick pilot |
| Foundry IQ, remote SharePoint | Preview | SharePoint is one of several sources and you want no index |
| Foundry IQ, SharePoint indexer | Generally available (REST API `2026-10-01`) | You need control over indexing, file types such as Excel (not OneNote) or no per-user Copilot license |
| Work IQ through MCP | Generally available, `retrieve` tool in preview | The agent also needs mail or other Microsoft 365 data |

The "choose it when" column is my assessment. Three details matter:

- **Remote SharePoint** uses the same Retrieval API, so the same license rule and request limits apply.
- **The indexer** copies content into a search index. Permission filtering must be configured, and Microsoft lists no support for tenants with Conditional Access enabled.
- **Work IQ** is billed with Copilot Credits and needs one-time admin consent.

[What Is Foundry IQ?](https://www.m365.fm/community/u/mirko-p/blog/what-is-foundry-iq-knowledge-bases-limits/) covers knowledge bases. If you build your own index, see [how to connect Foundry agents to Azure AI Search](https://www.m365.fm/community/u/mirko-p/blog/connect-foundry-agents-to-azure-ai-search-hybrid-retrieval/).

For numbers in Microsoft Fabric, add a published data agent through the **Fabric IQ (OneLake Catalog)** tool, also in preview. With an on-behalf-of connection, Fabric applies the signed-in user's permissions.

## How do you test the agent's answers?

My recommendation: start with one agent and 20 real questions with known answers. Check whether each answer is correct and whether the citation opens the right, current document. Include a few questions that SharePoint can't answer, and check that the agent says so.

The video proposes planner, retriever and verifier agents and promises "months to minutes". I found no Microsoft figure for this, so measure your own results. [Knowledge base or multiple agents](https://www.m365.fm/community/u/mirko-p/blog/agentic-rag-explained-knowledge-base-or-multi-agent/) explains when a multi-agent design pays off.

## Sources

- [Use the SharePoint tool with the agent API](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/sharepoint)
- [Add a connection to a Foundry project](https://learn.microsoft.com/en-us/azure/foundry/how-to/connections-add)
- [SharePoint tool for classic agents (deprecated)](https://learn.microsoft.com/en-us/azure/foundry-classic/agents/how-to/tools-classic/sharepoint)
- [Copilot Retrieval API overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/retrieval/overview)
- [Copilot Retrieval API pay-as-you-go (preview)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/retrieval/paygo-retrieval)
- [Remote SharePoint knowledge source](https://learn.microsoft.com/en-us/azure/search/agentic-knowledge-source-how-to-sharepoint-remote)
- [Index SharePoint content](https://learn.microsoft.com/en-us/azure/search/search-how-to-index-sharepoint-online)
- [Connect agents to Work IQ](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/work-iq)
- [Connect agents to Fabric IQ](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/fabric-iq)
- [Fabric data agents in Foundry via Fabric IQ](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-foundry-fabric-iq)
