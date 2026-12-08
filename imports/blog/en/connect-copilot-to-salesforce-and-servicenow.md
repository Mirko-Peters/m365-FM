---
title: "Connect Copilot to Salesforce and ServiceNow: 3 Ways Compared"
summary: "Connect Copilot to Salesforce and ServiceNow with a Copilot connector, a Copilot Studio knowledge source or tool, or an API plugin, and what each needs."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot-connectors, copilot-studio, salesforce, servicenow, api-plugins, premium-connectors]
video: GN2SAigaWj8
video_title: "Why Microsoft Copilot is \"Blind\" (And How to Fix It)"
video_date: 2026-10-21
keypoints:
  - "Microsoft 365 Copilot only answers from data it is grounded on. Salesforce and ServiceNow records stay invisible until you add a connector, knowledge source or action."
  - "The Salesforce CRM and ServiceNow Tickets Copilot connectors index records into Microsoft Graph, with an incremental crawl every 15 minutes and a daily full crawl by default."
  - "Copilot Studio real-time knowledge connectors for Salesforce and ServiceNow index only metadata and query the source at runtime with the user's own token. They are in preview."
  - "The Salesforce and ServiceNow Power Platform connectors are premium in Copilot Studio, which offers premium connectors only in select plans."
  - "API plugins are actions inside declarative agents. Copilot asks before it first sends data to a plugin, and tools that change data need confirmation."
  - "Data policy enforcement applies to every Copilot Studio agent. Connectors used together must be in the same data group, or publishing is blocked."
faq:
  - q: "Does the Salesforce Copilot connector respect Salesforce field-level security?"
    a: "FLS-restricted fields are excluded by default. If you set Include in Crawl to Yes for such a field, Microsoft Learn says it is indexed for all Microsoft 365 users who have access to the record, regardless of Salesforce FLS. Leave sensitive fields out of the crawl."
  - q: "Can an Agent Builder agent read Salesforce or ServiceNow data?"
    a: "Yes, as knowledge, if an admin has deployed the matching Copilot connector. Agent Builder accepts Copilot connectors as knowledge sources. It can't run connector actions, so to query live records or update tickets you copy the agent to Copilot Studio."
  - q: "Why does my ServiceNow connector preview show tickets users shouldn't see?"
    a: "The Preview section in the connector setup displays sample tickets without enforcing access permissions. The permissions you configure apply after deployment. Also note that identity and permission changes only update during full crawls, not incremental ones."
  - q: "Do I need the Teams Toolkit to build an API plugin?"
    a: "Teams Toolkit is now called Microsoft 365 Agents Toolkit. For new professional development, Microsoft Learn currently recommends Work IQ Dev Tools to add an OpenAPI or MCP action to a declarative agent project. Toolkit-based walkthroughs are still documented."
  - q: "What happens if a data policy blocks the Salesforce connector?"
    a: "Copilot Studio enforces data policies in real time. Makers see the capability disabled with a reason on hover, and the Publish button becomes unavailable. Ask your Power Platform admin to move the connector into the same data group as the agent's other connectors, or build in an environment where it's allowed."
---

To connect Copilot to Salesforce and ServiceNow, pick one of three paths: a Copilot connector that indexes records into Microsoft Graph, a Copilot Studio agent with a real-time knowledge source or connector tool, or an API plugin inside a declarative agent. Indexed connectors suit search and summaries, live connectors suit current figures, and plugins suit precise, validated calls.

With a Microsoft 365 Copilot license, Copilot works on the organizational data a user can access in Microsoft 365, such as mail, chats, files and meetings. Ask it for the renewal risk on an account that lives in Salesforce, and it has nothing to cite. That isn't a bug. Copilot can only use data that someone connected.

## Why can't Copilot see Salesforce or ServiceNow data?

Microsoft 365 Copilot uses web data and organizational data via Microsoft Graph, with access scoped by user permissions. Salesforce opportunities and ServiceNow incidents aren't in Microsoft Graph, so they don't exist for Copilot until you add an access path.

There are two kinds of access path. **Knowledge** gives Copilot content to read and cite. **Actions (tools)** let an agent call a system with defined inputs and outputs. For background on these terms, read [Copilot plugins, Graph grounding and connectors explained](https://www.m365.fm/community/u/mirko-p/blog/copilot-plugins-graph-grounding-and-connectors-explained/).

## Which way to connect Copilot to Salesforce fits your use case?

Choose based on data freshness, who builds it and whether the agent must call the system with strict rules.

| | Copilot connector (synced) | Copilot Studio real-time knowledge | Copilot Studio connector tool | API plugin (declarative agent) |
|---|---|---|---|---|
| Who sets it up | Microsoft 365 admin | Agent maker | Agent maker | Developer |
| Data freshness | Crawl: every 15 min incremental, daily full (default) | Queried at runtime | Queried at runtime | Queried at runtime |
| Data copied to Microsoft Graph | Yes | No, metadata only | No | No |
| Whose permissions | Mapped identities or access rules | User's own token | User credentials by default, maker credentials optional | Your API's auth |
| Usable without an agent | Yes, in Microsoft 365 Copilot | No, inside the agent | No, inside the agent | No, inside the agent |
| Preview label on Microsoft Learn | No | Yes | No | No |

My rule of thumb: start with the Copilot connector if people mainly search and summarize records. Use Copilot Studio when the answer has to reflect the record right now. Write an API plugin only when you need input validation, response shaping or policy checks in code.

## How do you set up the Salesforce and ServiceNow Copilot connectors?

Both are in the connector gallery. In the Microsoft 365 admin center, go to **Copilot** > **Connectors**, open the **Gallery** tab and select **Salesforce CRM** or **ServiceNow Tickets**.

**Salesforce CRM** supports OAuth 2.0 only. You need a Salesforce External Client App, the consumer key and secret, and an authorizing account with the required API and object permissions. By default it indexes accounts, contacts, leads, opportunities and cases. Full crawls consume Salesforce API quota, so Microsoft suggests scheduling them off-peak for large orgs. Watch field-level security: a field you set to Include in Crawl is indexed for everyone with access to the record, regardless of Salesforce FLS.

**ServiceNow Tickets** indexes the `incident` table by default, and you can add tables. A ServiceNow admin prepares a service account with read access first. Federated Auth is the recommended authentication. Access is granted through user fields such as Assigned to or through roles such as `itil`, and the **Everyone** option isn't supported.

Both connectors offer **Rollout to limited audience**. Use it. If results show in search but not in Copilot, see [Copilot connector content in search but not in Copilot](https://www.m365.fm/community/u/mirko-p/blog/copilot-connector-content-in-search-but-not-in-copilot/).

## How do you give a Copilot Studio agent live Salesforce or ServiceNow data?

Add Salesforce or ServiceNow as a real-time knowledge source or as a connector tool. Both query the system at runtime instead of reading an index.

For knowledge: open the agent, select **Add knowledge**, pick the real-time connector (under **Advanced** if it isn't featured), sign in, select the tables, name and describe the source, then select **Add to agent**. Microsoft indexes only metadata such as table and column names. Each runtime call uses the user's token, so Salesforce and ServiceNow access controls still apply. This feature is in preview.

For actions: go to **Tools** > **Add a tool** > **Connector**, choose the service, create a connection and select **Add and configure**. By default the tool asks each user for their own credentials. You can switch **Credentials to use** to **Maker-provided credentials**, but then every user acts with your access.

My recommendation: keep tools read-only at first and describe each tool precisely (when to use it, which inputs it needs). Overlapping tool descriptions are the most common reason an agent calls the wrong system.

## What licenses and data policies do you need?

The Salesforce and ServiceNow connectors are **premium** in Copilot Studio, Power Apps and Power Automate. Microsoft states that standard connectors come with all Copilot Studio plans, while premium connectors are only in select plans. Agent usage consumes [Copilot Credits](https://www.m365.fm/entity/copilot-credits/), so check capacity before a pilot.

Data policies are the second gate. Since early 2025, data policy enforcement applies to all Copilot Studio tenants, and exemptions are no longer supported. Connectors an agent uses together must sit in the same data group. In many tenants, connectors in the Non-business group are blocked. A violation disables the **Publish** button, and the details file on the **Channels** page lists each one.

## When should you build an API plugin instead?

Build an API plugin when you need full control over inputs, outputs and policy logic, for example, an internal API or a Salesforce query that must return only five fields.

API plugins are actions inside declarative agents, not standalone features in Copilot Chat. Copilot asks the user before it sends data to a plugin for the first time. After that, read-only calls run without confirmation and calls that change data need it. Microsoft notes that response quality might degrade if more than 10 functions or tools are included. Teams Toolkit is now Microsoft 365 Agents Toolkit, and Microsoft Learn currently recommends Work IQ Dev Tools for new pro-code projects. For a broader comparison of build paths, see [how to build AI agents in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-ai-agents-in-microsoft-365-three-ways-compared/).

My recommendation: return a small, fixed response shape from your API. A short, predictable record leaves the model less to guess.

## Sources

- [Microsoft 365 Copilot overview](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-overview)
- [Microsoft 365 Copilot connectors overview](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/overview-copilot-connector)
- [Salesforce CRM Copilot connector](https://learn.microsoft.com/en-us/microsoftsearch/salesforce-connector)
- [ServiceNow Tickets Copilot connector](https://learn.microsoft.com/en-us/microsoftsearch/servicenow-tickets-connector)
- [Real-time knowledge connectors in Copilot Studio (preview)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-real-time-connectors)
- [Power Platform connectors in Copilot Studio agents](https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-connectors)
- [Salesforce connector reference](https://learn.microsoft.com/en-us/connectors/salesforce/)
- [ServiceNow connector reference](https://learn.microsoft.com/en-us/connectors/service-now/)
- [Data policies for Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention)
- [MCP and API plugins overview](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/overview-api-plugins)
- [Agent Builder in Microsoft 365 Copilot](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/copilot-studio-agent-builder)
- [Microsoft 365 Agents Toolkit fundamentals](https://learn.microsoft.com/en-us/microsoftteams/platform/toolkit/teams-toolkit-fundamentals)
