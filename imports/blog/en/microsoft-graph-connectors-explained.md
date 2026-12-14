---
title: "What Are Microsoft Graph Connectors? Now Copilot Connectors"
summary: "Microsoft Graph connectors, now Microsoft 365 Copilot connectors, bring external data into Copilot and Microsoft Search. How they work, limits and licenses."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [copilot-connectors, graph, microsoft-search, semantic-index, federated-connectors, microsoft-365-admin-center]
video: u9Bv6xMoBA0
video_title: "Microsoft Graph Connectors   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Microsoft Graph connectors were renamed Microsoft 365 Copilot connectors. The Graph API and the connector agent still carry the old name."
  - "A synced Copilot connector indexes external items into Microsoft Graph, and each item carries content, metadata and an access control list."
  - "Federated Copilot connectors fetch data live over the Model Context Protocol (MCP) and store nothing in Microsoft Graph."
  - "Admins add prebuilt connectors in the Microsoft 365 admin center under Copilot > Connectors > Gallery and need the AI administrator role."
  - "Any Microsoft 365 plan can use synced connectors in Microsoft Search, but grounding Copilot on them needs a Microsoft 365 Copilot license or Microsoft 365 E7."
  - "The Copilot connectors API allows up to 30 MB per external item, 128 schema properties and 25 concurrent operations per connection for one application."
faq:
  - q: "Do Microsoft Graph connectors still work after the rename?"
    a: "Yes. The rename changed the product name, not the idea: a synced connector still indexes external items with permissions into Microsoft Graph. Microsoft Learn still uses the old name in several places, for example for the Microsoft Graph connector agent that indexes on-premises file shares."
  - q: "Can a user see connector content they cannot open in the source system?"
    a: "Not if the connector is configured with source permissions. Each indexed item carries an access control list, and Search and Copilot only show it to users who have access in the source system. If an admin picks Everyone in the organization on the Users tab, that filtering is switched off."
  - q: "How fresh is the data from a synced connector?"
    a: "As fresh as the last crawl. Incremental crawls can run as often as every 15 minutes and pick up new or changed items, while full crawls catch deletions and permission changes. If you need answers that are correct to the minute, look at a federated connector instead."
  - q: "Can I connect an on-premises file server?"
    a: "Yes, with the Windows file share connector. It needs the Microsoft Graph connector agent installed in your network, indexes up to 20 file shares per connection and skips files larger than 100 MB."
  - q: "Do Copilot connectors cost extra?"
    a: "Microsoft Learn says connector grounding in Copilot is included with Microsoft 365 Copilot licenses at no extra charge. Without a Copilot license, synced connectors still work in Microsoft Search, but not for Copilot grounding."
---

Microsoft Graph connectors are integrations that bring content from systems outside Microsoft 365, such as ServiceNow, Confluence or a file server, into Microsoft Search and Microsoft 365 Copilot. Microsoft has renamed them Microsoft 365 Copilot connectors. They now come in two models: synced connectors index data into Microsoft Graph, and federated connectors query the source live.

Without a connector, Copilot grounds its answers only on your Microsoft 365 content. A customer record in your CRM or a ticket in your service desk stays invisible until a connector brings it in.

## Are Microsoft Graph connectors now called Copilot connectors?

Yes. Microsoft Learn describes "Microsoft 365 Copilot connectors (formerly Microsoft Graph connectors)" on the Copilot connectors API page. The old name survives in places such as the Microsoft Graph connector agent for on-premises sources.

The bigger change is what the term covers. A Graph connector used to mean one thing: content copied into the Microsoft 365 index. A Copilot connector today is either **synced** or **federated**.

| | Synced Copilot connector | Federated Copilot connector |
|---|---|---|
| How data reaches Copilot | Ingested and semantically indexed in Microsoft Graph | Fetched at query time over MCP |
| Data stored in Microsoft 365 | Yes, as external items | No |
| Who connects | An admin, once for the tenant | An admin enables it, then each user signs in with their own credentials |
| Freshness | Last full or incremental crawl | Live |
| Licensing for Copilot use | Microsoft 365 Copilot or E7 (Search works with any Microsoft 365 plan) | Microsoft 365 Copilot or E7 only |

For the decision between the two, see [Synced vs Federated Copilot Connectors](https://www.m365.fm/community/u/mirko-p/blog/synced-vs-federated-copilot-connectors/). The rest of this article focuses on the synced model, which is what most people still mean by "Graph connector".

## How does a Microsoft Graph connector work?

A synced Microsoft Graph connector reads items from an external system, maps them to a schema and writes them into Microsoft Graph as external items with permissions attached.

Every connection is built from three parts, whether it is prebuilt or custom:

- **Connection.** The `externalConnection` resource, with a unique ID, a name and a description. The name is what users see as the source in Copilot and search results.
- **Schema.** The list of properties an item has, such as title, URL, status or owner. Properties are marked searchable, queryable, refinable or retrievable, and semantic labels like **title** and **url** tell Microsoft 365 what each one means.
- **Items.** Each `externalItem` contains content, metadata and an access control list (ACL) that says who may see it.

After the first crawl, the connector keeps the index current. An **incremental crawl** syncs only new or changed items. A **full crawl** syncs everything and is the only way to pick up deleted items, schema changes and permission updates, because incremental crawls don't support permission updates. Admins can schedule crawls daily, weekly, biweekly or monthly, with a repeat interval of 15 minutes to 12 hours within a day.

For on-premises sources, you install the Microsoft Graph connector agent on a server in your network. The Windows file share connector requires it, indexes up to 20 file shares in one connection and only indexes the text of supported formats. For multimedia and other file types, only metadata is indexed. The file share connector supports full crawls only.

## Where does Graph connector content show up?

Indexed connector content shows up in Microsoft Search and in Microsoft 365 Copilot.

In Microsoft Search, external items appear in the **All** results across Office.com, SharePoint, Outlook, Teams and Bing with a work account. Admins can add a custom search vertical for a single connector. In Copilot, Microsoft Learn lists Copilot Chat, Copilot in Excel and the Researcher agent. Copilot Search includes indexed connector content automatically.

Deployed connectors are tenant-wide unless external item security restricts them. My rule of thumb: never choose **Everyone in the organization** on the Users tab for a system that has its own permission model. That setting can expose HR or sales data to the wrong people. If items show up in search but not in Copilot, work through [this checklist](https://www.m365.fm/community/u/mirko-p/blog/copilot-connector-content-in-search-but-not-in-copilot/).

## How do you add a Graph connector in the Microsoft 365 admin center?

You need the AI administrator role. In the Microsoft 365 admin center, go to **Copilot** > **Connectors**, open **Gallery** and pick the data source. Older guides point to **Search & intelligence** > **Data sources**. That path is outdated.

The default setup asks for a name, the source URL, an authentication method and a rollout scope. Microsoft recommends deploying to a subset of users first. **Custom setup** adds three tabs: **Users** for access permissions and identity mapping, **Content** for properties and labels, and **Sync** for the crawl schedule.

The gallery lists more than 100 connectors, among them Box, Confluence, Dropbox, Google Drive, Jira, Salesforce, ServiceNow and Zendesk. Microsoft or certified partners maintain them. If your system is missing, you build a custom connector with the Copilot connectors API, the connector SDK or the Microsoft 365 Agents Toolkit. Microsoft's own advice is to use prebuilt connectors when possible and reserve custom development for unique or critical sources. The custom route is covered in [Build a Copilot Connector](https://www.m365.fm/community/u/mirko-p/blog/build-a-copilot-connector-scope-and-secure-it/).

## What limits and licenses apply to Microsoft Graph connectors?

The Copilot connectors API allows 30 MB per external item, measured as parsed text. Microsoft puts that at about 10,000 pages. A schema can hold 128 properties, one application can run 25 concurrent operations per connection, and a tenant can have 100,000 external groups. Individual connectors add their own limits. The file share connector skips files over 100 MB and stops processing a file at 4 MB of post-processed content, so text past that point isn't searchable.

| License | Synced: Microsoft Search | Synced: Copilot grounding and agents | Federated |
|---|---|---|---|
| Microsoft 365 (any plan) | Yes | No | No |
| Microsoft 365 + Microsoft 365 Copilot | Yes | Yes | Yes |
| Microsoft 365 E7 | Yes | Yes | Yes |
| Microsoft 365 + Copilot Studio | Yes | Agents only | No |
| Microsoft 365 Copilot pay-as-you-go | Yes | Agents only | No |

Microsoft Learn states that connector grounding is included with Microsoft 365 Copilot licenses and that no extra charges apply. Semantic search over connector content needs at least one Microsoft 365 Copilot license in the tenant.

Federated connectors store nothing in Microsoft Graph. They work in Copilot Chat, agents, Cowork, Copilot in Word, Excel, PowerPoint and Outlook, and the Researcher agent.

My recommendation: start with one synced connector for a system people search every day, such as a ServiceNow knowledge base. Pilot it with a small group, test answers as a user who should *not* see certain records, and only then widen the rollout.

## Sources

- https://learn.microsoft.com/graph/api/resources/connectors-api-overview?view=graph-rest-1.0
- https://learn.microsoft.com/en-us/plugins/overview-copilot-connector
- https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/overview
- https://learn.microsoft.com/microsoftsearch/configure-connector
- https://learn.microsoft.com/graph/connecting-external-content-api-limits
- https://learn.microsoft.com/en-us/MicrosoftSearch/licensing
- https://learn.microsoft.com/en-us/MicrosoftSearch/fileshare-connector
- https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/federated-connectors-overview
