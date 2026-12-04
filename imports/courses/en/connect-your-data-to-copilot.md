# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft 365 Copilot Connectors: Connect Your Own Data (55 characters) |
| Meta description | Connect CRM, ticketing and wiki data to Microsoft 365 Copilot: synced vs federated connectors, admin setup, licensing and permission tests. (139 characters) |
| Slug | `https://www.m365.fm/learn/course/copilot-productivity-professional/connect-your-data-to-copilot/` |
| Main keyword | Microsoft 365 Copilot connectors |
| Search intent | Practical and informational: "How do I get data from Salesforce, ServiceNow, Confluence or a file share into Copilot answers, which connector type do I need, and what does it take?" Audience: Copilot champions, team leads who own a business system, Microsoft 365 admins |
| Secondary keywords | connect data to Copilot, synced vs federated connectors, Copilot connectors setup, Copilot connector licensing, Graph connectors Copilot, federated connectors MCP, Copilot connector permissions, Copilot grounding external data |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,298 (`wc -w`, H1 to end of "Conclusion and next steps", after round B) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft 365 Copilot connectors", "connect your data to Microsoft 365 Copilot" and "connect Salesforce ServiceNow to Copilot". The top results are dominated by Microsoft Learn pages (connectors overview, gallery, deployment, federated connectors). They are accurate but split across many pages and written for admins only. They do not tell a business owner how to pick the first workflow or how to test permissions.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com connectors overview | 1,500 | official definitions, synced vs federated, self-serve vs tenant table | no planning guidance, no test plan, licensing on a separate page |
| nbold.com "Microsoft Graph Connectors: Bring Salesforce and ServiceNow into Microsoft 365 Copilot Search" (September 2025) | 2,500 | OAuth setup, testing with the index browser | old naming, no federated connectors, licensing imprecise, admin path likely outdated |
| usecarly.com "Microsoft 365 Copilot + ServiceNow" (July 2026) | 1,800 | clear that connectors are read-only, notes "Everyone" access is for tests only | vendor comparison, no federated connectors, no pricing or licensing table |
| Third-party "turn on Copilot connectors" how-tos | 800 to 1,200 | click paths | no permissions or identity mapping, no choice between connector types |

**Gaps this article fills:** a plain explanation of synced, self-serve and federated connectors in one table; the December 2026 licensing matrix (which license unlocks Copilot grounding); the current admin path (Copilot > Connectors) and federated user path (Settings > Sources); the write-action approvals that federated connectors now support; a six-step plan for the first connector; a two-user permission test; and a worked example. It stays out of SharePoint oversharing and Fabric data agents, which the next unit article covers.

---

# Microsoft 365 Copilot Connectors: How to Connect Your Own Data

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft 365 Copilot connectors bring data from systems outside Microsoft 365, such as Salesforce, ServiceNow, Confluence or a file share, into Copilot answers. A synced connector copies items into the Microsoft Graph index with their permissions. A federated connector fetches live data through the Model Context Protocol (MCP) when a user asks. Admins set up synced connectors in the Microsoft 365 admin center under Copilot > Connectors, and Copilot grounding on connector data needs a Microsoft 365 Copilot license [1][2][3][4].

> **Key takeaways**
> - Out of the box, Copilot with the paid license reaches your Microsoft 365 content through Microsoft Graph and Work IQ. Your CRM, ERP or ticket system stays invisible until it is connected [5].
> - Synced connectors index content with an access control list. Federated connectors stay live in the source system and use each user's own sign-in [1][2].
> - Microsoft offers more than 100 prebuilt connectors. Custom synced connectors need a developer [1].
> - As of December 2026, federated connectors can also write back to the source system where the connector offers write tools. Those tools need the user's approval by default [2].
> - The access setting "Everyone in the organization" and incremental crawls are the two most common permission traps [3].
> - Start with one workflow, the minimum data it needs, and a test with two users who should see different records.

> **About this unit:** This is unit 9 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit shows how data from systems outside Microsoft 365 reaches Copilot. The previous unit covers [Forms, Places and knowledge](https://www.m365.fm/learn/course/copilot-productivity-professional/microsoft-forms-places-copilot/). The next unit covers [business data and permissions](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-business-data-permissions/).

## Why Copilot needs your other systems

Copilot writes from what it can reach. Microsoft describes the paid Microsoft 365 Copilot (Premium) experience as using "both web and organizational data via Microsoft Graph and Work IQ" and pulling information "automatically" [5]. That covers your Microsoft 365 content. It does not cover the systems where much of the business actually lives: the CRM with the pipeline, the ERP with orders, the service desk with open tickets, the Confluence wiki with product decisions.

The cheaper experiences reach even less. Copilot Chat (Basic) "primarily uses web data" and can use organizational content only when "you must explicitly provide that content with your prompt" [5]. If you are not sure which experience you have, [unit 1 on which Copilot you have](https://www.m365.fm/learn/course/copilot-productivity-professional/which-microsoft-copilot-do-i-have/) has a two-minute test.

The result of missing data is not an error message. It is a confident, incomplete answer. Ask "Where do we stand with Contoso?" and Copilot summarizes the last three emails and a meeting recap. It cannot mention the overdue invoice in the ERP or the escalated ticket in ServiceNow, because it has never seen them.

The three videos of this unit make that point from different angles:

- One video shows Copilot in Dynamics 365 giving generic recommendations until it can use the company's own knowledge. It is about Dynamics 365, not Microsoft 365 Copilot, but the lesson is the same: a model without your data answers for an average customer, not for you.
- The second video calls the chat "BizChat" and builds a connector with the "Teams Toolkit". Both names are outdated. BizChat is now Microsoft 365 Copilot Chat, and Microsoft's current guide to building a first connector uses the Microsoft 365 Agents Toolkit [1]. Its six-step checklist is still sound, and this article builds on it below.
- The third video says "Graph connectors" and claims Copilot only sees about 10% of your business. Microsoft now says "Microsoft 365 Copilot connectors" [1], and the 10% figure is the video's own estimate, not a Microsoft number. Its point about access control lists and identity mapping is correct and central.

## What Microsoft 365 Copilot connectors are

Microsoft's definition: "Microsoft 365 Copilot connectors extend the reach of Microsoft Copilot and Microsoft Search experiences by connecting to data beyond Microsoft 365" [1].

Microsoft offers "over 100 prebuilt connectors" [1]. Examples on the overview page include Box, Dropbox, Google Drive, Confluence, MediaWiki and network file shares for content; Salesforce, ServiceNow, Dynamics 365, SQL and Oracle databases and SAP for business apps; and Workday, Zendesk and Jira [1]. The Microsoft-built gallery lists more, for example Aha!, Jira Cloud, GitHub Cloud Issues, Microsoft SQL Server and Amazon S3, and admins find them "in the Connectors gallery in the Microsoft 365 admin center" [6].

Once connected, the content shows up in several places [1]:

- **Copilot Chat** in the Microsoft Copilot app, Teams, Outlook and other apps uses connector content to answer questions. Microsoft's example: "Give me a summary of the Contoso deal" can return Salesforce details.
- **Agents** built with Copilot Studio or the Microsoft 365 Agents Toolkit can use connectors as knowledge sources.
- **Copilot Search** "automatically includes indexed connector content when generating responses, no extra setup required" (wording slightly shortened).
- **Microsoft Search** shows external items in the All results, and admins can add a vertical for one connector.

## Synced, self-serve and federated connectors

There are three ways a connector can work. Most confusion about Copilot connectors comes from mixing them up.

| | Synced, tenant-configured | Synced, self-serve | Federated |
|---|---|---|---|
| Data | Indexed into Microsoft 365 | Indexed into Microsoft 365 | Fetched live |
| Access model | Organization-level | User-level | User-level |
| Setup | Admin configures | Admin enables, users authenticate | Admin enables, users authenticate |
| Typical use | Broad indexing of a wiki, knowledge base or archive | A user indexes content that matters to them | Sensitive, dynamic or live data |
| Custom connectors possible | Yes | No | No |

Source for the table: the comparison table on Microsoft's connectors overview [1].

### Synced connectors

A synced connector copies items into the Microsoft Graph index. Each item "includes content, metadata (like title and URL), and an access control list (ACL) that enforces permissions" [1]. The item then becomes "full-text searchable and processed by semantic indexing AI for relevance" [1]. Connectors "periodically check for changes", and admins can set the sync frequency and trigger full crawls [1].

Self-serve synced connectors are a variant. The admin enables the connector, and each user connects with "the user's own identity, credentials, and consent, not admin credentials" (wording shortened). They "crawl limited recent data per user". If the user disconnects or the admin disables the connector, "the indexed content is removed and synchronization stops" [1].

### Federated connectors

A federated connector does not copy anything. Microsoft: federated connectors "use MCP to access data in real time, so Copilot can retrieve up-to-date information directly from external systems" [2]. The data "remains in the source system and is fetched in real time", and federated access "respects source permissions and authentication (OAuth 2.0)" [1].

MCP, the Model Context Protocol, "is an open-source standard for connecting AI applications to external systems" [7]. You do not need to understand the protocol to use a federated connector. [Unit 16 on context engineering and MCP](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-context-engineering-mcp/) explains it in depth.

Microsoft's federated connector list is long. It groups them by category, for example Salesforce, HubSpot and Zoho CRM for CRM; Slack, Atlassian Rovo and Zoom for collaboration; ServiceNow for IT service management; Asana, Azure DevOps, monday.com and Smartsheet for projects; and GitHub for developers [2]. Some are built by Microsoft, others submitted by partners.

Federated connectors work in more places than chat. As of December 2026, Microsoft lists Copilot Chat, agents, Cowork, Copilot in Word, Excel, PowerPoint and Outlook, and the Researcher agent [2].

### Write actions: the big change of 2026

Many guides, and older Microsoft pages, describe all connectors as read-only. That is no longer the whole story. The connectors overview still says federated connectors "can search and fetch content but can't write data back" and that "write actions will be available starting early October 2026" [1]. The more detailed federated connectors page now documents them: Copilot can "create, update, or delete information in a connected third-party system" on the user's behalf, where the connector offers such tools [2].

The safety rules matter more than the feature:

- Write tools start in **Needs approval**. Read tools need no confirmation [2].
- The user chooses **Allow once**, **Allow for conversation**, **Always allow** or **Cancel**. The approvals apply per tool, not to the whole connector [2].
- Actions run "limited by that user's permissions" [2].
- If a publisher adds or changes a write tool, it falls back to **Needs approval** [2].
- The Researcher agent stays read-only with federated connectors [2].

Our advice: tell users to choose **Allow once** until they have seen a tool behave correctly a few times. "Always allow" on a tool that can delete records is a decision, not a convenience.

## Which connector type fits which data?

| Your data | Better choice | Why |
|---|---|---|
| Confluence wiki, product documentation, policy archive | Synced, tenant-configured | Large, fairly stable content that many people need to search [1] |
| Open service tickets, current stock, live pipeline | Federated | Changes by the minute; the user's own sign-in limits what they see [1][2] |
| A salesperson's own items in a SaaS tool | Self-serve synced or federated | User-level access, no tenant-wide index needed [1] |
| An in-house database with no prebuilt connector | Custom synced connector | Only tenant-configured synced connectors can be custom-built [1] |
| On-premises file share | Synced, with the Microsoft Graph connector agent | The overview points to the connector agent for on-premises sources [1] |

A simple rule of thumb: if the answer must be correct to the minute, use federated. If people need to search across a large body of content, use synced.

## Licensing as of December 2026

Microsoft's connector prerequisites page has a licensing table. The key line for this unit: Copilot grounding on synced connector data needs the Microsoft 365 Copilot add-on (or Microsoft 365 E7), and federated connectors need the same [4].

| License | Synced connectors | Federated connectors |
|---|---|---|
| Microsoft 365 (any plan) | Microsoft Search only. No Copilot grounding, no agents | Not supported |
| Microsoft 365 + Microsoft 365 Copilot add-on | Search, Copilot grounding and agents | Supported |
| Microsoft 365 E7 | Search, Copilot grounding and agents | Supported |
| Microsoft 365 + Copilot Studio license | Search and agents only, no Copilot grounding | Not supported |
| Microsoft 365 Copilot pay-as-you-go | Search and agents only, no Copilot grounding | Not supported |

Source: Prerequisites for deploying connectors, last updated June 2, 2026 [4]. Two more points from the same page: "Indexing of synced connector data incurs no extra cost for tenants with Microsoft 365 licenses", and semantic search "require[s] at least one Microsoft 365 Copilot license in the tenant" [4]. For a federated connector to appear for a user, that user needs a Microsoft 365 Copilot license [2].

Licensing changes often. Check both pages before you budget.

## How an admin sets up a prebuilt synced connector

The current path, as documented on November 30, 2026 [3]. You need the **AI administrator** role.

1. Sign in to the Microsoft 365 admin center.
2. Choose **Copilot** > **Connectors**.
3. On the **Connectors** tab, choose **Gallery** and select the data source, for example ServiceNow Knowledge or Salesforce.
4. Enter a **name** users will recognize in Copilot and search results.
5. Enter the **URL** of the data source.
6. Choose an **authentication method**.
7. Deploy to a **subset of users for validation** first.
8. Choose **Create**. The connector starts indexing with default settings.
9. On the success screen, add a **description**: what content the connection holds, how users refer to it, when they need it and its key characteristics.

Step 9 is easy to skip and should not be. Copilot uses that description to decide when the source is relevant. "Sales data" is weak. "Salesforce opportunities, accounts and contacts for EMEA; use for questions about deal stage, owner and expected close date" is useful.

### Custom setup: where permissions are decided

Under **Custom setup**, three tabs matter [3]:

- **Users.** Under **Access Permissions**, you choose "Only users with access to the content" or "Everyone in the organization". By default, users are matched by email to `UserPrincipalName` or `Mail` in Microsoft Entra ID; **Map Identities** lets you define a custom mapping.
- **Content.** Choose which properties are searchable, queryable or refinable, add semantic labels such as **title** and **url**, and pick a content property for full-text indexing.
- **Sync.** Choose **Full crawl** or **Incremental crawl** and set a frequency between 15 minutes and 12 hours.

Two traps hide here:

1. **"Everyone in the organization"** gives every user access to every indexed item, whatever the source system says. It is fine for a public product wiki. It is wrong for a CRM.
2. **Incremental crawls don't update permissions** [3]. If someone loses access in Salesforce, the index may keep the old permission until the next full crawl. Schedule regular full crawls.

### Federated connectors: what the admin and the user do

For federated connectors, the admin decides which publishers are allowed in the Microsoft 365 admin center under **Agents** > **Settings** > **Agent and plugin access**. Microsoft-built federated connectors are available by default when "Allow agents and plugins built by Microsoft" is on and the user is included in **User access** [2]. Admins can enable or disable each one under **Copilot connectors** > **Your connections** and use a **Staged rollout** to limit it to groups [2].

The user then connects once [2]:

1. Open Microsoft 365 Copilot Chat.
2. Select **...** > **Settings**.
3. Select **Sources**.
4. Find the data source, select **Connect** and sign in.
5. Ask the question.

A user sees a federated connector only if all of these are true: the publisher type is allowed or the connector was turned on individually, the connector is enabled, the user is in **User access** and in the staged rollout, and the user has a Microsoft 365 Copilot license [2]. When a connector "doesn't show up", walk this list from top to bottom.

### Custom connectors

Prebuilt connectors need no code. A custom synced connector "requires a developer to define a schema, register the connection in Microsoft Entra ID, and write code to pull and push data" [1]. Microsoft points developers to the Microsoft 365 Agents Toolkit and the Microsoft Graph connectors API [1]. Custom connectors "require maintenance" [1], so budget for an owner, not just a build. Admins can also add custom federated connectors for their own MCP servers; if such a server filters by IP address, it must allow Copilot's static egress IPs [2].

## Plan your first connector in six steps

This plan follows the checklist of the second video, updated for current tools. It is our recommendation, not a Microsoft procedure.

1. **Pick one workflow, not one system.** "Account managers prepare customer calls" has a finish line. "Connect Salesforce" does not.
2. **Write down the questions.** For the call-prep workflow: open opportunities and their stage, last order, open support tickets, the last three meetings.
3. **Choose the minimum data.** Index only the objects and fields those questions need. Leave out salary, health data, personal notes and anything you would not show in a team meeting.
4. **Choose the connector type.** Stable reference content: synced. Live status: federated. Use the table above.
5. **Prove identity mapping.** Users in the source system must map to their Microsoft Entra accounts, or permissions cannot carry over [3]. Check accounts with different email formats, shared mailboxes and service users.
6. **Name an owner and a test group.** One business owner decides what is in scope. Ten users test it for two weeks before anyone else gets it.

### The two-user permission test

Before you widen the rollout, run this test. It takes 30 minutes and catches most mistakes.

1. Pick two test users who should see different data, for example an account manager for region North and one for region South.
2. Write five questions that should give each of them a different answer: "Which open opportunities over 50,000 do I have?", "Show me open tickets for Fabrikam."
3. Each user asks the questions in Copilot Chat. Each opens the cited sources.
4. Write down every item a user saw that they should not have seen, and every item they should have seen but did not.
5. Remove one user's access in the source system. For a synced connector, run a full crawl, then ask again.

If user North sees South's deals, stop. The cause is usually the "Everyone in the organization" setting, broken identity mapping, or source permissions that were too broad to begin with. Fix it at the source. Do not try to fix it with a prompt.

## Worked example: a service desk and a support wiki

A 400-person company runs ServiceNow for IT tickets and Confluence for its internal how-to articles. The IT lead wants Copilot to answer "How do I reset my VPN token?" and "What is the status of my laptop ticket?"

**Step 1: split the need.** The how-to articles are stable, shared content. Ticket status is live, personal data. That is two connectors, not one.

**Step 2: Confluence as a synced connector.** The admin adds the Confluence connector from the gallery, names it "IT how-to wiki", and writes a description: "Internal IT help articles: VPN, laptops, printers, MFA. Use for how-to questions about company IT." Access permissions: "Only users with access to the content", because two Confluence spaces are restricted to the security team. Full crawl weekly, incremental every few hours.

**Step 3: ServiceNow as a federated connector.** The admin checks that the ServiceNow connector is enabled under **Your connections** and limits it with a staged rollout to the pilot group. Pilot users connect it under **Settings** > **Sources** with their own ServiceNow sign-in.

**Step 4: test.** A normal employee asks: "What is the status of my laptop ticket?" Copilot returns only that user's tickets, because the live call runs with the user's own ServiceNow access. A security analyst asks about a restricted runbook and gets it. A normal employee asks the same and does not.

**Step 5: decide on writing.** The ServiceNow connector offers a tool to add a comment to a ticket. The IT lead keeps it at **Needs approval** and tells users to pick **Allow once**. Creating new tickets in bulk stays out of scope for now; if that is needed, it becomes an agent project (see below).

**Result after two weeks:** fewer "what is the status" messages to the service desk, and one fixed problem found in the test: three Confluence pages had been open to everyone in Confluence itself. The connector did not create that problem. It made it visible.

## Connectors, agents and actions

A connector makes data findable, and a federated connector can now carry out approved writes. A larger process, with its own instructions, several systems and steps, is a job for an agent.

Microsoft describes agents as specialized assistants that "can retrieve information, summarize data, or even take actions like sending emails or updating records" [8]. Declarative agents can use "Copilot connectors" as custom knowledge and "custom actions to integrate with APIs to interact with external systems in real-time" [8].

| Goal | Use |
|---|---|
| Find and cite content from a wiki or file share | Synced Copilot connector |
| See current status in a live system | Federated Copilot connector |
| Make a single change with user approval | Federated connector with a write tool [2] |
| Run a multi-step process with fixed instructions | Agent with knowledge and actions [8] |
| Ask questions of structured business data in Microsoft Fabric | Fabric data agent ([unit 10](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-business-data-permissions/)) |

[Unit 11, what a Copilot agent is](https://www.m365.fm/learn/course/copilot-productivity-professional/what-is-a-copilot-agent/), explains when an agent is the better choice, and [unit 12](https://www.m365.fm/learn/course/copilot-productivity-professional/build-your-first-copilot-agent/) walks through building one.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Connecting a whole system "because we can" | Copilot cites irrelevant or sensitive records | One workflow, minimum fields |
| Access set to "Everyone in the organization" for business data | Every user can find every indexed record [3] | "Only users with access to the content" |
| Relying only on incremental crawls | They don't update permissions [3] | Schedule full crawls |
| No connection description | Copilot does not know when the source is relevant [3] | Describe content, terms and use |
| Testing with an admin account | Admins see too much to notice leaks | Two normal users with different access |
| Buying licenses that don't cover grounding | Copilot Studio or pay-as-you-go do not ground Copilot answers on synced connectors [4] | Check the licensing table first |
| Clicking "Always allow" on write tools on day one | Changes run without a second look [2] | "Allow once" until the tool is trusted |
| Trusting old guides | "Graph connectors", "BizChat", "Teams Toolkit" and "read-only" are outdated | Use current Microsoft Learn pages |

## Limits as of December 2026

- **Not every source has a connector.** Over 100 prebuilt connectors is a lot, but a niche or in-house system needs a custom connector and a developer [1].
- **Freshness of synced data.** A synced index is only as current as the last crawl. Sync frequency ranges from 15 minutes to 12 hours [3].
- **Federated connectors depend on the source.** If the source system is slow or down, so is the answer. Viewing a connector's tools in the admin center "isn't available for all connectors" [2].
- **Status mismatch between pages.** The connectors overview (October 6, 2026) still calls federated connectors read-only, while the federated connectors page (November 16, 2026) documents write tools [1][2]. Test in your own tenant.
- **Permissions come from the source.** Copilot connector data "can be returned in Microsoft Copilot responses if the user has permission to access that information" [9]. If permissions in Confluence or Salesforce are too broad, Copilot inherits that.
- **No numbers on index quotas on the licensing page.** The prerequisites page does not state an item limit [4]. Ask your Microsoft contact if you plan to index millions of items.

## FAQ

### How do I connect Salesforce to Microsoft 365 Copilot?

An admin with the AI administrator role opens the Microsoft 365 admin center, goes to **Copilot** > **Connectors** > **Gallery** and selects Salesforce, or enables the Salesforce federated connector (listed as preview in December 2026) under **Your connections** [3][2]. Users of a federated connector then connect it once under **Settings** > **Sources** in Copilot Chat [2].

### What is the difference between synced and federated Copilot connectors?

A synced connector indexes items into Microsoft Graph with an access control list. A federated connector leaves the data in the source system and fetches it live through MCP when a user asks, using the user's own sign-in [1][2].

### Are Graph connectors the same as Copilot connectors?

Yes. Microsoft now calls them Microsoft 365 Copilot connectors [1]. Older articles and videos, including one in this unit, still say Graph connectors.

### Do Copilot connectors respect permissions?

Synced connectors carry an access control list per item, and federated connectors respect source permissions and OAuth 2.0 sign-in [1]. They are only as safe as the settings: "Everyone in the organization" in the connector setup and incremental-only crawls can break that promise [3].

### Do I need a Microsoft 365 Copilot license to use connectors?

For Copilot answers grounded on connector data, yes: the Microsoft 365 Copilot add-on or Microsoft 365 E7. With any Microsoft 365 plan alone, synced connectors work in Microsoft Search only, and federated connectors are not supported (as of December 2026) [4].

### Can Copilot update records in another system through a connector?

With federated connectors that offer write tools, yes, as of December 2026. Write tools need the user's approval by default and run with the user's permissions [2]. For multi-step processes, build an agent [8].

### Can I build my own Copilot connector?

Yes, as a custom synced connector. It needs a developer to define a schema, register the connection in Microsoft Entra ID and write the code that pulls data [1]. Microsoft points to the Microsoft 365 Agents Toolkit and the Microsoft Graph connectors API [1].

## Conclusion and next steps

Copilot is only as good as the data it can reach. Connectors close the gap between Microsoft 365 and the systems where your customers, orders and tickets live. Synced connectors suit large, stable content. Federated connectors suit live and personal data and now, with approval, simple write-backs. Either way, permissions come from the source system and from a handful of setup choices.

Your next steps:

1. Pick one workflow and write down five questions it needs answered.
2. Check the licensing table with your admin [4].
3. Choose synced or federated for each data source.
4. Run the two-user permission test before you widen access.
5. Continue with [unit 10 on business data and permissions](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-business-data-permissions/), which covers Fabric data agents and the SharePoint permissions that decide what Copilot finds inside Microsoft 365.

Want more depth? Read [Building custom Copilot connectors: a step-by-step extensibility guide](https://www.m365.fm/community/u/mirko-p/blog/building-custom-copilot-connectors-a-step-by-step-extensibility-guide/) and [Copilot plugins, Graph grounding and connectors explained](https://www.m365.fm/community/u/mirko-p/blog/copilot-plugins-graph-grounding-and-connectors-explained/), or look up [Copilot connectors](https://www.m365.fm/entity/copilot-connectors/), [federated connectors](https://www.m365.fm/entity/federated-connectors/) and [Copilot grounding](https://www.m365.fm/entity/copilot-grounding/) in the m365.fm glossary. All 20 units, the final test and the certificate are on the [course page](https://www.m365.fm/learn/course/copilot-productivity-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Microsoft 365 Copilot connectors overview (last updated October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftsearch/connectors-overview (S)
2. Federated connectors overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/federated-connectors-overview (S)
3. Deploy connectors in the Microsoft 365 admin center (last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/microsoftsearch/configure-connector (S)
4. Prerequisites for deploying connectors (licensing table; last updated June 2, 2026). Microsoft Learn. https://learn.microsoft.com/microsoftsearch/licensing (S)
5. What is Microsoft Copilot? (Copilot overview; last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/copilot-overview (S)
6. Microsoft-built connectors gallery (last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/connectors-gallery-microsoft (S)
7. What is the Model Context Protocol (MCP)? Model Context Protocol documentation. https://modelcontextprotocol.io/introduction (S)
8. Agents for Microsoft 365 Copilot overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/extensibility/agents-overview (S)
9. Data, Privacy, and Security for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy (S)

# Editorial notes

- Course: Copilot Productivity Professional (`copilot-productivity-professional`), unit 9 "Connect your own data". Videos: puF5F-2wXB0 (Copilot in Dynamics 365 with company knowledge; used only as an example of ungrounded answers), kSKdmMhPvcM (BizChat, Teams Toolkit: outdated names flagged), dXLr4couMoo (Graph connectors: outdated name; "10% of your business" flagged as the video's own estimate).
- Boundary to unit 10: SharePoint oversharing, Restricted Content Discovery, DLP and Fabric data agent setup are left to unit 10. Boundary to units 11, 12 and 16: agents and MCP only briefly, with links.
- Practical guidance without a source is our recommendation and worded as such: six-step plan, two-user test, "Allow once" advice, worked example (illustrative company).
- Volatile: licensing table [4], write actions for federated connectors [1] vs [2], admin paths [2][3], gallery size [1][6].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 9 section of the big guide `how-to-use-microsoft-365-copilot.md`, the English video summaries (kSKdmMhPvcM, dXLr4couMoo) and the German transcript of puF5F-2wXB0.
- Re-verified online today: connectors overview [1] (definition, 100+ connectors, synced/self-serve/federated table, ACL, read-only and "early October 2026" sentence); federated connectors overview [2] (MCP, admin and user paths, conditions, write tools with Needs approval and approval options, Researcher read-only); new sources [3] deployment steps (AI administrator, Copilot > Connectors > Gallery, Access Permissions options, incremental crawl does not update permissions, 15 minutes to 12 hours), [4] licensing table, [6] gallery; [5] Premium vs Copilot Chat grounding; [7] MCP definition; [8] agents quote; [9] permissions sentence for connector data.
- Correction against the big guide: federated connector write actions are now documented on [2] (updated November 16, 2026); the big guide still says "announced, check your tenant". The connectors overview [1] has not been updated, noted under Limits.
- Internal links checked in repo data: course page (3x), units 1, 8, 10, 11, 12, 16; blog posts building-custom-copilot-connectors-a-step-by-step-extensibility-guide and copilot-plugins-graph-grounding-and-connectors-explained (data/sidebar_related.json); entities copilot-connectors, federated-connectors, copilot-grounding, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4279.
- No exam codes, no em dashes, no YouTube links.
- Open: prices not stated (unit 1 covers them); index quota not documented on [4].

### Round A: fact check 2026-12-04

- Re-opened [2] (write tools, Needs approval, Allow once / for conversation / Always allow / Cancel, Researcher read-only, admin and user paths, five visibility conditions incl. Copilot license; last updated November 16, 2026) and [4] (licensing table incl. Microsoft 365 E7, no index quota, last updated June 2, 2026). All claims confirmed.
- Small addition: the Salesforce federated connector is listed as preview on [2]; noted in the FAQ.
- No third-party sources except [7] (modelcontextprotocol.io, the protocol's own documentation). Consistent with units 1 and 10 on license names.
- `wc -w` H1 to end of conclusion: 4285.

### Round B: critic/SEO/expert 2026-12-04

- Added the "Updated / Reading time" line and aligned the About box with the other units ("unit 9 of 20", one sentence on the unit's scope).
- SEO: meta title 55, description 139 characters; keyword in H1, short answer and H2s; 7 FAQs; course page linked twice; prev unit 8 and next unit 10 links correct.
- No factual changes; round A corrections kept.
- `wc -w` H1 to end of conclusion: 4298.
