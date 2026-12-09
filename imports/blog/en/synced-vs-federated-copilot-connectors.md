---
title: "Synced vs Federated Copilot Connectors: Which to Use"
summary: "Synced vs federated Copilot connectors: synced ones index external data into Microsoft Graph, federated ones fetch it live over MCP. Here is when to use which."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [copilot-connectors, federated-connectors, semantic-index, mcp, copilot-researcher-agent, microsoft-365-admin-center]
video: SrBSvmxQaYM
video_title: "Stop Copilot's Blind Spots! How to Use Copilot Connectors"
video_date: 2026-10-21
keypoints:
  - "Copilot connectors, formerly called Microsoft Graph connectors, bring data from systems outside Microsoft 365 into Microsoft 365 Copilot."
  - "Synced connectors ingest and index external content into Microsoft Graph and support semantic indexing."
  - "Federated connectors fetch content in real time over Model Context Protocol (MCP) and don't copy or store data in Microsoft 365."
  - "Federated connectors use each user's own credentials and permissions. Synced connectors are set up by an AI administrator and map source permissions to item ACLs."
  - "Federated connectors work in Copilot Chat, agents, Cowork, Copilot in Word, Excel, PowerPoint and Outlook, and the Researcher agent, which stays read-only."
  - "Both models can coexist in one tenant and appear together in the connector list in the Microsoft 365 admin center."
faq:
  - q: "Do federated Copilot connectors need a Microsoft 365 Copilot license?"
    a: "Yes. Microsoft Learn lists a Microsoft 365 Copilot license as one of the conditions for a user to see a federated connector. The user must also be allowed by the publisher setting, the connector must be enabled, and the user must be in User access and in the connector's staged rollout."
  - q: "Can a federated connector change data in Salesforce or ServiceNow?"
    a: "It can, if the publisher exposes write, update or delete tools. Those tools default to Needs approval, so Copilot asks each time, and Copilot can only change what the user may already change in the source system. In the Researcher agent, federated connectors remain read-only."
  - q: "Why does a synced connector still show content after permissions changed in the source?"
    a: "Incremental crawls don't support permission updates. Changes to access only reach the index during a full crawl, so schedule full crawls regularly for systems where permissions change often. Deletions are also only reflected by full crawls."
  - q: "Do I need the Microsoft Graph connector agent for federated connectors?"
    a: "No. The Microsoft Graph connector agent is for on-premises synced connectors. Federated connectors call an MCP server. If that server filters traffic by IP address, allow the static egress IP addresses that Microsoft 365 Copilot uses."
  - q: "Where is synced connector data stored?"
    a: "Content that enters Microsoft 365 through the Copilot connectors platform is stored in the region of your Microsoft 365 tenant. It is encrypted at rest with Microsoft 365 encryption keys by default, and you can provide your own key."
---

Synced vs federated Copilot connectors is a choice between copying and asking. A synced connector indexes external content into Microsoft Graph, so Copilot can search it semantically. A federated connector fetches content in real time over Model Context Protocol (MCP) with the user's own sign-in and stores nothing in Microsoft 365. Use synced for stable knowledge, federated for live data.

Copilot connectors were previously called Microsoft Graph connectors. The old name still shows up in videos, forum posts, some Microsoft Learn pages and the on-premises Microsoft Graph connector agent. The current connector documentation uses the new name for both models.

## What does Microsoft 365 Copilot see without connectors?

Microsoft 365 Copilot grounds answers in content in Microsoft Graph that the user has permission to access: documents, emails, calendar, chats, meetings and contacts. It is not limited to SharePoint and OneDrive, but it can't see Salesforce, ServiceNow, Confluence or a file server until someone connects them.

Microsoft 365 Copilot (Premium) uses web and organizational data via Microsoft Graph and Work IQ. Copilot Chat (Basic) primarily uses web data and can't use organizational data via Microsoft Graph, so connectors mainly matter for users with a Microsoft 365 Copilot license. That blind spot for line-of-business systems is what Copilot connectors close.

## What is the difference between synced and federated Copilot connectors?

A synced connector copies content into Microsoft Graph on a crawl schedule. A federated connector leaves the data in the source system and queries it at the moment a user asks.

| | Synced Copilot connector | Federated Copilot connector |
|---|---|---|
| Data movement | Content indexed into Microsoft Graph | No data movement, fetched at query time |
| Protocol | Copilot connector APIs, `externalItem` schema | Model Context Protocol (MCP) tools |
| Semantic indexing | Supported | Not supported |
| Authentication | Microsoft Entra ID app registration | User's own credentials (OAuth 2.0 or service-specific) |
| Permissions | ACLs mapped to each item | Whatever the user can see in the source |
| Freshness | As fresh as the last crawl | Live |
| Write actions | No | Possible if the publisher exposes write tools, with approval |
| Best for | Knowledge bases, document stores, wikis | Tickets, inventory, regulated data that must stay in source |

The table follows Microsoft Learn's own comparison, extended with the authentication and write details from the federated connectors overview.

## When should you use a synced Copilot connector?

Use a synced connector when the content changes slowly and people search it by topic, such as policies, wikis, knowledge articles or archived contracts. Semantic indexing means a question about a concept can find an item that doesn't use the same keywords.

Microsoft notes where semantic indexing doesn't help: queries without a topic ("find bugs assigned to"), multi-parameter queries such as topic plus assignee, and count queries. If your users mostly ask "how many open tickets does customer X have", a synced connector is the wrong tool.

Setup happens in the [Microsoft 365 admin center](https://www.m365.fm/entity/microsoft-365-admin-center/) under **Copilot** > **Connectors** > **Gallery**, and you must be an AI administrator. You name the connection, enter the source URL, choose the authentication method and deploy to a subset of users first. The gallery includes prebuilt connectors for sources such as Confluence, Google Drive, Salesforce and ServiceNow.

On the **Users** tab you decide whether indexed data is visible to **Only users with access to the content** or **Everyone in the organization**. Pick the first one unless the content is truly public internally. Incremental crawls don't process permission changes, so plan regular full crawls.

On-premises synced connectors need the Microsoft Graph connector agent on a Windows machine in your network. In the recommended configuration one agent instance handles up to three connections.

## When should you use a federated Copilot connector?

Use a [federated connector](https://www.m365.fm/entity/federated-connectors/) when the answer must be current or the data must not leave the source system. Ticket status, stock levels and CRM pipelines are typical cases.

Federated connectors access data with the user's identity and permissions. Each user connects once in Copilot Chat via **...** > **Settings** > **Sources**, selects the source and chooses **Connect**. That is more friction than a synced connector, but nobody sees a record they couldn't open in the source anyway.

The supported experiences have grown. Microsoft Learn now lists Microsoft 365 Copilot Chat, agents, Cowork, Copilot in Word, Excel, PowerPoint and Outlook, and the [Researcher agent](https://www.m365.fm/entity/copilot-researcher-agent/). Older material that limits federated connectors to Researcher is outdated. Teams isn't on the list.

Federated connectors aren't necessarily read-only. Read tools are always allowed. Where a publisher exposes create, update or delete tools, those default to **Needs approval**, and users can choose **Allow once**, **Allow for conversation** or **Always allow** per tool. In the Researcher agent, federated connectors stay read-only.

My rule of thumb: review the tool list of every federated connector before you enable it, and block write tools under **Agents** > **Tools** unless a business owner asked for them.

## How do admins control who gets which connector?

Both models appear in the same connector list in the Microsoft 365 admin center. For federated connectors a user only sees a connector when all of these are true:

1. The publisher type is allowed under **Agents** > **Settings** > **Agent and plugin access**, or the admin turned the connector on individually.
2. The connector is enabled.
3. The user is in **User access**, which caps the population for every connector.
4. The user is in the connector's staged rollout.
5. The user has a Microsoft 365 Copilot license.

## Synced or federated: which should you choose?

Choose by the question your users ask. If they ask "what does our documentation say", sync the source. If they ask "what is the status right now", federate it. If they ask both, use both: Microsoft states that synced and federated connectors can coexist in a tenant. A common split is synced for the ServiceNow knowledge base and federated for live ServiceNow incidents.

My recommendation: start with one system that already causes copy-and-paste work. Then test with two users who have different source permissions and confirm each sees only their own records. If indexed items show up in search but not in Copilot, work through the [connector checklist for missing Copilot results](https://www.m365.fm/community/u/mirko-p/blog/copilot-connector-content-in-search-but-not-in-copilot/). For how connectors relate to plugins and Copilot Studio connectors, see [Copilot plugins, Graph grounding and connectors explained](https://www.m365.fm/community/u/mirko-p/blog/copilot-plugins-graph-grounding-and-connectors-explained/).

## Sources

- [Microsoft 365 Copilot connectors overview](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/overview-copilot-connector)
- [Federated connectors overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/federated-connectors-overview)
- [Deploy Copilot connectors in the Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/deployment-overview)
- [Copilot connectors FAQ](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/frequently-asked-questions)
- [Microsoft Graph connector agent](https://learn.microsoft.com/en-us/microsoftsearch/graph-connector-agent)
- [Microsoft 365 Copilot overview](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-overview)
- [Microsoft 365 Copilot privacy and permissions](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy)
