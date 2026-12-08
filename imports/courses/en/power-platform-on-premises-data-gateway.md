# SEO metadata

| Field | Value |
|---|---|
| Meta title | On-Premises Data Gateway for Power Platform: 2026 Guide (55 characters) |
| Meta description | Connect Power Apps, Power Automate and Copilot Studio to SQL Server through the on-premises data gateway, and Dataverse to Fabric. As of December 2026. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/power-platform-on-premises-data-gateway/` |
| Main keyword | on-premises data gateway Power Platform |
| Search intent | Practical: "How do I connect Power Apps, Power Automate and Copilot Studio agents to on-premises SQL Server safely, how do I run the gateway in production, and when should I use Link to Microsoft Fabric for Dynamics 365 and Dataverse data instead?" Audience: Power Platform admins, solution architects, data and infrastructure teams |
| Secondary keywords | Power Platform data gateway SQL Server, gateway cluster, gateway recovery key, SQL Server connector gateway limits, Copilot Studio SQL Server on-premises, Link to Microsoft Fabric Dataverse, Dynamics 365 Fabric link, Dataverse OneLake, Fabric link prerequisites, real-time knowledge connectors |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,238 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "on-premises data gateway Power Platform Copilot Studio SQL Server 2026 guide" and "Link to Microsoft Fabric Dataverse prerequisites". Page one mixes Microsoft Learn (gateway overview, gateway FAQ, install article, Fabric link pages), the Microsoft gateway product page, Tech Community threads asking how an agent can talk to on-premises SQL, community blog posts and our own blog post on Copilot Studio and SQL Server.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "What is an on-premises data gateway?" (updated June 10, 2025) | 900 | definition, gateway types, outbound-only design | no Power Platform specifics, no Copilot Studio, no SQL connector limits |
| learn.microsoft.com "Install an on-premises data gateway" (updated August 10, 2026) | 1,800 | hardware, OS, cluster setup, recovery key warning | generic across Power BI and Power Platform; no operating model |
| Tech Community thread "Having Copilot agent talk to on-prem SQL" | n/a | real questions | answers are partial and partly outdated |
| learn.microsoft.com "Link your Dataverse environment to Microsoft Fabric" (updated July 20, 2026) | 1,500 | steps, storage model | prerequisites, latency and limits sit in two other pages |

**Gaps this article fills:** No ranking page tells a Power Platform team in one place how to run a production gateway (cluster, keys, patching, regions), what the SQL Server connector can and cannot do through a gateway, how a Copilot Studio agent reaches on-premises SQL, and when Link to Fabric is the better path for Dynamics 365 and Dataverse data. This article does that with Learn sources opened on December 4, 2026. SharePoint lists as agent knowledge are left to unit 14.

---

# On-Premises Data Gateway for Power Platform: SQL Server, Agents and Fabric

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** The on-premises data gateway is a Windows service that connects Power Apps, Power Automate, Power BI and Fabric to data inside your network, using outbound connections only [1]. Install it on a dedicated server, cluster it, keep the recovery key safe and patch it monthly [2][3]. Copilot Studio agents reach on-premises SQL Server through Power Platform connectors that use the gateway, typically as tools or agent flows [7]. For analytics on Dynamics 365 and Dataverse data, Link to Microsoft Fabric is usually the better path, because it needs no gateway and no exports [8].

> **Key takeaways**
> - The gateway "requires no inbound ports", only outbound connections [1]. It talks to Azure Relay [2].
> - A cluster holds up to 10 members. Microsoft supports only the last six monthly releases [2].
> - The gateway region must match the environment region for Power Platform use [4].
> - Through a gateway, the SQL Server connector does not support "Execute a SQL query", and actions time out after 110 seconds [5].
> - Real-time knowledge connectors in Copilot Studio are in preview and list Azure SQL, not on-premises SQL Server [6].
> - Link to Fabric needs a Fabric or Power BI Premium capacity, the Dataverse system administrator role and tables with Track changes enabled [9][10].

> **About this unit:** This is unit 12 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers two ways to connect business data: on-premises sources through the gateway and Dataverse or Dynamics 365 data in Microsoft Fabric. The previous unit covers [AI Builder document processing](https://www.m365.fm/learn/course/power-platform-advanced/ai-builder-document-processing/). The next unit covers [Copilot Studio basics](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-topics-and-variables/).

## What this unit covers and what the videos say

Apps, flows and agents are only as useful as the data they reach. Most organizations have two kinds of data problems. Operational data still sits in an on-premises SQL Server. Reporting data from Dynamics 365 or Dataverse leaves the system as Excel exports every morning.

The first video, "Stop Exporting Dynamics 365 to Excel! Use Microsoft Fabric", opens with a short conference promotion. Skip to the part about the daily export ritual. Its argument holds: every export creates a private copy that drifts, and analysis belongs on a shared model that refreshes itself. The video then shows embedded Power BI on top of Fabric.

The second video, "How to Connect Copilot to SQL Server: Power Platform Data Gateway", explains the gateway as an outbound-only bridge, clustering, SQL tables as agent knowledge and SQL actions as agent tools, and the split between read and write permissions. Two notes. The official product name is "on-premises data gateway", not "Power Platform Data Gateway" [1]. And the current Learn list of real-time knowledge connectors names Azure SQL, not on-premises SQL Server [6]. The read and write split from the video is still the right design; the mechanics below reflect December 2026.

What this article does not repeat: SharePoint lists as knowledge and agent governance are [unit 14](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-knowledge-sources/). Data loss prevention policies are [unit 8 on managed environments](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/).

## Which path for which data?

Pick the path from the question you need to answer, not from the tool you know.

| Question | Data location | Path |
|---|---|---|
| "Show me order 4711 and let me update it" | On-premises SQL Server | Gateway plus SQL Server connector in an app, flow or agent tool |
| "What was revenue by region over three years?" | Dynamics 365 or Dataverse | Link to Microsoft Fabric |
| "Answer questions from our ServiceNow or Azure SQL data in an agent" | Cloud system | Real-time knowledge connector (preview) [6] |
| "Refresh a Power BI report from an on-premises database" | On-premises | Gateway, standard mode [1] |
| "Reach a database inside an Azure virtual network" | Azure VNet | VNet data gateway, no install [1] |
| "Call SAP BAPIs from an agent" | On-premises SAP | Gateway plus SAP connector [7] |

Record-level, live questions go through connectors. Analytical questions across many tables and years go to Fabric. Mixing them up is the most common design mistake in this area: a sales manager wants today's pipeline in the app, not last night's lakehouse.

## How the on-premises data gateway works

The gateway is "a locally installed Windows client application that acts as a bridge between your local on-premises data sources and services in the Microsoft cloud" [1].

**Traffic.** "The on-premises data gateway initiates outbound connections to the cloud, but requires no inbound connections. All communication from the cloud is received in responses to polling over the outbound connections" [1]. The FAQ adds that the gateway "uses outbound connections to [Azure Relay](https://www.m365.fm/entity/azure-relay/)" [2]. The current communication settings page lists outbound TCP 80, 443, 1433, 5671, 5672 and 9350 to 9354; Relay traffic goes to `*.servicebus.windows.net`, and new installations default to HTTPS mode [12]. Your firewall team opens outbound rules, never inbound.

**Credentials.** When you add a data source to the gateway, you provide credentials, and "all actions to that data source will run using these credentials" [4]. Credentials are encrypted with asymmetric encryption before they are stored in the cloud and decrypted only on the gateway machine [4].

**Services.** The overview lists Azure Analysis Services, Azure Data Factory, Azure Logic Apps, Microsoft Fabric, Power Apps, Power Automate and Power BI [1]. Copilot Studio is not on that list. Microsoft's SAP architecture guidance states that "Copilot Studio has access to the on-premises data gateway" through connectors [7]. In practice an agent uses the gateway through a Power Platform connector connection, so the same gateway serves apps, flows and agents.

**Gateway types** [1]:

| Type | Use it when |
|---|---|
| On-premises data gateway (standard) | Several users and services share connections to several sources. This is the one for Power Platform. |
| Personal mode | One Power BI author. It "can be used only with Power BI" and cannot be shared. |
| Virtual network (VNet) data gateway | The source is secured inside an Azure virtual network. Microsoft-managed, "no installation is required". |

**Licensing.** "Most of the Power Apps and Power Automate licenses have access to use the gateway with the exception of some of the lower end Microsoft 365 licenses (Business and Office Enterprise E1 SKUs)" [4]. The SQL Server connector itself is premium in Power Apps, Power Automate and Copilot Studio [5]. Users of an app that uses it need a premium license (as of December 2026).

## Install a production on-premises data gateway

### Server requirements

As of December 2026 [3]:

| | Minimum | Recommended |
|---|---|---|
| OS | Windows 10, Windows 11, Windows Server 2019, 2022 or 2025 | 64-bit Windows Server 2019, 2022 or 2025 |
| Framework | .NET Framework 4.8 | same |
| CPU and memory | not stated | 8-core CPU, 8 GB memory |
| Disk | 4 GB for performance logs | SSD storage for spooling |

**Where not to install** [3]:

- Not on a domain controller. "The gateway can't be installed on a domain controller."
- Not on Server Core and not in Windows containers.
- Not on "a computer, like a laptop, that might be turned off, asleep, or disconnected from the internet."
- Preferably not on wireless; performance "might suffer".
- Close to the data source. "To avoid network latency, install the gateway as close as possible to the data source" [2].

One computer can run at most two gateways: one in personal mode and one in standard mode [3].

### Install steps (standard mode)

1. Download the standard gateway and install it with the default path [3].
2. Sign in with your organization account.
3. Select **Register a new gateway on this computer**.
4. Enter a name that is unique in the tenant and a recovery key. "Microsoft doesn't have access to this key and it can't be retrieved by us" [3].
5. Check the region. Changing the gateway region restricts where you can use it [3], and for Power Platform "you can use the same gateway in multiple environments as long as the gateway region and the environment region match" [4].
6. Close the wizard, then add co-administrators.

### Build a cluster

A single gateway is a single point of failure. A cluster supports "up to a maximum of **10** gateway members" [2].

1. Install the gateway on a second server.
2. Select **Add to an existing cluster**, pick the primary gateway and enter its recovery key [3].
3. Keep all members on the same version. "Make sure the gateway members in a cluster are running the same gateway version" [3].

The recovery key is needed to add members, migrate, restore or take over a gateway [2]. Store it in your password vault with an owner and a review date.

### Admin checklist for a production gateway

- [ ] Dedicated Windows Server near the data source, not a laptop or domain controller [3].
- [ ] At least two cluster members on the same version [2][3].
- [ ] Recovery key in the password vault [2][3].
- [ ] At least two gateway admins. Microsoft recommends "multiple administrators specified to handle employee events" [4].
- [ ] Windows service runs under a valid Windows account. It "needs a valid Windows account", not a Microsoft Entra ID account [2].
- [ ] Gateway region matches the Power Platform environments that use it [4].
- [ ] Monthly patch window. Updates are "not auto installed" [4], a new release ships every month, and Microsoft "actively supports only the last six releases" [2].
- [ ] Watch the limit of 1,000 data sources per cluster [2].
- [ ] Outbound rules for TCP 443 and the other documented ports [12].

## SQL Server through the gateway: what works and what does not

The [SQL Server](https://www.m365.fm/entity/sql-server/) connector is the workhorse. It supports on-premises SQL Server from version 2005 onward [5]. Through a gateway it uses Windows authentication (gateway required) or SQL Server authentication [5].

**Limits that matter through a gateway** (as of December 2026) [5]:

| Limit | Value |
|---|---|
| Execute a SQL query (raw query action) | "Not supported for on-premises SQL Server or connections with gateway" |
| Request size | 2 MB |
| Response size | 8 MB |
| Query or stored procedure timeout | 110 seconds |
| Stored procedure OUTPUT parameters | Not returned; return value not available; only the first result set |
| Triggers "when an item is modified" | Need a ROWVERSION column; "when an item is created" needs an IDENTITY column |

Throttling per connection in Power Automate is 100 CRUD calls per 10 seconds; Power Apps allows 300 calls per user per 30 seconds [5].

**What this means for design:**

- **Use views and stored procedures, not ad hoc SQL.** Raw queries are not available through the gateway anyway. A view gives the app or agent exactly the columns it needs.
- **Keep stored procedures simple.** Return one result set. Do not rely on OUTPUT parameters.
- **Keep calls short.** Anything near 110 seconds will fail. Move heavy work to a SQL Agent job and let the flow poll a status table.
- **Page large reads.** The 8 MB response cap ends any "load the whole table" approach.
- **Design triggers deliberately.** Add ROWVERSION and IDENTITY columns where you need flow triggers [5].

**Who the app runs as.** In a canvas app, SQL Server authentication and shared Windows authentication are implicitly shared connections: users act with the maker's credentials, not their own. Only Microsoft Entra integrated or nonshared Windows authentication use each user's credentials [13]. Microsoft "strongly encourages" converting older implicit connections to secure implicit connections, which limit the app to a set of actions and tables [13]. Filtering in the app is not security; enforce row rules in SQL [13].

Error handling for these failures (timeouts, throttling) follows the patterns in [unit 9](https://www.m365.fm/learn/course/power-platform-advanced/power-automate-error-handling/).

## Copilot Studio agents and on-premises SQL Server

The second video presents two capabilities: SQL as knowledge (read) and SQL as actions (write). Here is how that maps to Copilot Studio as of December 2026.

### Reading: knowledge versus tools

Copilot Studio offers real-time knowledge connectors that query enterprise systems at runtime. "Microsoft only indexes metadata, such as table names and column names, and there's no data movement between systems" [6]. "All runtime calls are authenticated using the authentication tokens of the users, so access controls configured in the source system are retained at runtime" [6].

The feature is in preview. Its connector list includes Salesforce, ServiceNow, Azure SQL, Azure AI Search, SharePoint, Dataverse, Dynamics 365, Snowflake, Databricks, Zendesk, Confluence (Cloud only), Oracle Database, SAP OData and Google Sheets [6]. On-premises SQL Server is not named, and the page does not mention gateways [6].

So for on-premises SQL Server, the reliable read path is a **tool**: a connector action such as "Get rows" or a stored procedure call, or an agent flow that wraps it. The connection uses the gateway. Test the knowledge path in your tenant before you design around it, and watch the preview status.

### Writing: tools with guardrails

Writes always go through a tool or agent flow, never through knowledge. The video's pattern still holds and maps to these rules:

1. **Separate logins.** A read-only SQL login for read tools. A second login with write rights only on the tables or procedures the write tool needs.
2. **Write through a stored procedure.** The procedure validates input, writes, and logs who asked. The agent calls the procedure with explicit parameters.
3. **Confirm before writing.** The agent shows the values and asks the user to confirm.
4. **Log every write** in a SQL audit table with the user, time and parameters.

**Identity caveat.** Gateway data sources run with the credentials you configure on the data source [4]. Unless you design for per-user credentials, every agent user acts as the same SQL login, just like an implicitly shared connection in an app [13]. Put the user's identity into the procedure as a parameter and enforce row rules in SQL.

**Cost.** Each tool call in an agent counts as an agent action at 5 Copilot Credits, with no charge for users who hold a Microsoft 365 Copilot license and run the agent under their identity (as of December 2026) [11]. A read path that calls three tools per question costs 15 credits per answer for unlicensed users. Billing details are in [unit 17](https://www.m365.fm/learn/course/power-platform-advanced/agent-flows-vs-power-automate/).

Our post [How to connect Copilot Studio to SQL Server using the data gateway](https://www.m365.fm/community/u/mirko-p/blog/how-to-connect-copilot-studio-to-sql-server-using-the-power-platform-data-gateway/) walks through the build.

## Link Dataverse and Dynamics 365 to Microsoft Fabric

The first video's answer to the Excel export habit is Link to [Microsoft Fabric](https://www.m365.fm/entity/fabric/). It "links your Dataverse environment to a Fabric workspace" and makes Dynamics 365 and Power Apps data available in [OneLake](https://www.m365.fm/entity/onelake/) [8].

### How it works

- Dataverse creates "an optimized replica of your data in delta parquet format, the native format of Fabric and OneLake, using Dataverse storage such that your operational workloads aren't impacted" [8].
- Dataverse creates shortcuts to OneLake, so data is not copied again [8].
- You get "an enterprise-ready Microsoft Fabric Lakehouse and SQL endpoint and a Power BI dataset" [8].
- The data "stays within the same region as your Dataverse environment" [8].
- It covers all Dynamics 365 apps, "including Dynamics 365 Finance and Operations apps" [8].

No gateway, no storage account, no ETL pipeline. That is the difference to the on-premises path.

### Prerequisites

As of December 2026 [10]:

- A Fabric capacity or Power BI Premium capacity. "Power BI premium per user capacity isn't sufficient." A Fabric trial capacity works for testing.
- You are a capacity administrator or have contributor access to the capacity. The capacity can sit in a different region from Dataverse.
- You hold the **System Administrator** security role in Dataverse.
- Fabric tenant settings allow you to create workspaces, create Fabric items, and access OneLake data with apps external to Fabric.
- The workspace allows inbound connections from all networks. Workspaces limited to selected networks, workspace-level private links or private endpoints for all traffic are not supported [9].

### Steps

1. In Power Apps (make.powerapps.com), select the environment [8].
2. Go to **Link data** > **+ New link** > **Fabric link**. Or open **Tables** and select **Analyze** > **Analyze in Fabric** [8].
3. The wizard links the environment to a Fabric workspace. All nonsystem tables with **Track changes** enabled are added [8].
4. Wait for the initial sync. Tables show as "unidentified" in the lakehouse until it completes [9].
5. Add or remove tables later in **Manage tables** [8].
6. Grant analysts access to the Fabric workspace and build semantic models and reports there [8].

### Limits and costs

| Topic | As of December 2026 |
|---|---|
| Workspaces | One Fabric workspace per environment; more are planned [8] |
| Freshness | Incremental updates "typically take up to one hour"; schema changes up to one hour [9] |
| Tables | Fails above 2,000 tables with change tracking enabled; tables without change tracking are not supported [9][10] |
| Record size | 200 MiB cap on the uncompressed size of a single record [9] |
| Deleted columns | Not dropped downstream; values arrive as null [9] |
| Column type change | Remove and re-add the table [9] |
| Storage | The replica counts toward Dataverse database capacity [9] |
| Unlink | Removes the lakehouse and all shortcuts; fails while other Fabric items reference the lakehouse [9] |

**Cost control.** "Only selected tables are linked to Fabric and consume storage" [9]. Start with the ten tables your reports need, not the whole environment. Watch database capacity in the Power Platform admin center after you link [8].

**Freshness expectation.** Up to one hour is fine for trends and forecasts. It is not fine for "is this order shipped?". Keep that question in the app.

**Migration note.** Existing Azure Synapse Link profiles can be linked to Fabric only if they use the Parquet/Delta lake option. CSV profiles cannot be linked [9].

## Worked example: a distributor with SQL Server and Dynamics 365

A wholesale distributor with 600 employees runs its warehouse system on SQL Server 2019 on premises and sales in Dynamics 365 Sales. Today the sales team exports pipeline data to Excel every morning, and customer service phones the warehouse to check stock.

**Design (illustrative):**

1. **Gateway.** Two Windows Server 2022 machines in the data center form a cluster. The recovery key sits in the vault. Two admins from infrastructure and one from the Power Platform team. The gateway region matches the Europe environments.
2. **SQL side.** The DBA creates two views (`v_StockByItem`, `v_OrderStatus`) and one stored procedure (`usp_ReserveStock`) that validates quantity and logs the caller. A read-only login reads the views. A second login may only execute the procedure.
3. **App.** A canvas app for customer service reads the two views through the gateway connection.
4. **Agent.** A Copilot Studio agent gets two read tools on the views and one write tool for the procedure. The write tool asks for confirmation and passes the user's email as a parameter.
5. **Fabric.** The Dynamics 365 environment is linked to a Fabric workspace on an existing F-capacity. Twelve tables are selected. A semantic model on the lakehouse replaces the morning Excel export. The sales manager sees a report embedded in Dynamics 365.
6. **ALM.** Connection references and environment variables hold the gateway connection per environment, as covered in [unit 19 on ALM pipelines](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/).

**What the team checks in week one:** gateway CPU and memory during peak hours, SQL action timeouts, the first Fabric sync time, and Dataverse database capacity after linking.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Gateway not visible when creating a connection | Region mismatch between gateway and environment | Use a gateway in the environment's region [4] |
| Connection fails after a server change | Gateway moved without the recovery key | Restore with the recovery key [2] |
| "Execute a SQL query" missing or failing | Not supported through a gateway | Use a view or stored procedure [5] |
| Action fails after about two minutes | 110-second SQL timeout | Shorten the query or move work to a job [5] |
| Large reads fail | 8 MB response limit through on-premises SQL | Filter and page [5] |
| Gateway support case rejected | Version older than the last six releases | Patch monthly [2] |
| "You need a Power BI premium or a Fabric capacity" | Only Premium Per User available | Assign a Fabric or Premium capacity [10] |
| "You need to be a system administrator to link to Fabric" | Missing Dataverse role | Assign System Administrator [10] |
| All tables show as Unidentified in the lakehouse | Initial sync running | Wait; after several hours select **Refresh Fabric Links** [10] |
| Error about more than 2,000 tables | Too many change-tracked tables | Reduce change tracking [10] |

## Common mistakes

- **Gateway on a laptop or a domain controller.** Both are explicitly unsupported or discouraged [3].
- **One gateway member.** Patching or a reboot takes every app, flow and agent down. Cluster it [2].
- **Lost recovery key.** Microsoft cannot retrieve it [3].
- **One SQL login with full rights for everything.** Split read and write and use procedures.
- **Daily Excel exports from Dynamics 365.** Link to Fabric gives a shared, refreshed model [8].
- **Using Fabric for live operational questions.** Freshness is up to one hour [9].
- **Assuming the agent sees on-premises SQL as knowledge.** The preview connector list names Azure SQL only [6]. Use tools.

## Limits and licensing (as of December 2026)

- **Gateway:** up to 10 members per cluster, 1,000 data sources per cluster, last six releases supported [2].
- **Gateway use:** included with most Power Apps and Power Automate licenses, not with Microsoft 365 Business and Office Enterprise E1 [4].
- **SQL Server connector:** premium in Power Apps, Power Automate and Copilot Studio [5].
- **Agent tools:** 5 Copilot Credits per agent action, no charge for Microsoft 365 Copilot licensed users in business-to-employee use [11].
- **Link to Fabric:** Fabric or Power BI Premium capacity; storage counts toward Dataverse database capacity [9][10].
- **Real-time knowledge connectors:** preview [6].

## FAQ

### Does Power Platform need an on-premises data gateway for SQL Server?

Yes, for SQL Server inside your network. The gateway creates outbound connections so Power Apps, Power Automate and agents can reach it without inbound firewall ports [1].

### Can Copilot Studio connect to on-premises SQL Server?

Yes, through the SQL Server connector with a gateway connection, used as a tool or inside an agent flow. The real-time knowledge connector list (preview) names Azure SQL, not on-premises SQL Server [6].

### Do I need a special license for the on-premises data gateway?

No separate gateway license. Most Power Apps and Power Automate licenses include gateway use, except some lower Microsoft 365 licenses (Business and Office Enterprise E1) [4]. The SQL Server connector behind it is premium, so app and flow users need premium licenses [5].

### How many gateways can be in a cluster?

Up to 10 members per cluster [2]. Keep all members on the same version [3].

### Can the gateway run under a Microsoft Entra ID account?

No. The Windows service needs a valid Windows account [2].

### Why does "Execute a SQL query" not work through the gateway?

The SQL Server connector does not support that action for on-premises SQL Server or gateway connections [5]. Use views or stored procedures.

### How often does the Dataverse link to Fabric sync?

Incremental updates typically appear within one hour, depending on table size and load [9].

### What do I need to link Dynamics 365 to Microsoft Fabric?

A Fabric or Power BI Premium capacity (Premium Per User is not enough), the Dataverse System Administrator role, Fabric tenant settings that allow workspace and item creation, and tables with Track changes enabled [8][10].

## Conclusion and next steps

Two paths, two jobs. The [on-premises data gateway](https://www.m365.fm/entity/on-premises-data-gateway/) brings live, record-level data from your network into apps, flows and agents, and it needs to be run like infrastructure. Link to Microsoft Fabric turns Dynamics 365 and Dataverse data into an analytical model without exports. Use each for what it is good at.

Next steps:

1. Check where your gateways run, how many members each cluster has and who holds the recovery keys.
2. Put the monthly gateway update into the patch calendar.
3. Replace raw SQL in flows with views and stored procedures, and split read and write logins.
4. Link one Dynamics 365 or Dataverse environment to a Fabric trial workspace with five tables and retire one Excel export.

Then continue with [unit 13 on Copilot Studio basics](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-topics-and-variables/), where you build and ground your first agent. Our post on [connecting on-premises SQL Server to a Fabric lakehouse through the gateway](https://www.m365.fm/community/u/mirko-p/blog/connect-on-premises-sql-server-to-fabric-lakehouse-gateway/) covers a related pattern. The full course is on the [Power Platform Advanced course page](https://www.m365.fm/learn/course/power-platform-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened on December 4, 2026. (S) = opened and checked in this session. Dates are the "last updated" dates shown on the pages.

1. What is an on-premises data gateway? (last updated June 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem (S)
2. On-premises data gateway FAQ (last updated July 29, 2026). Microsoft Learn. https://learn.microsoft.com/data-integration/gateway/service-gateway-onprem-faq (S)
3. Install an on-premises data gateway (last updated August 10, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/service-gateway-install (S)
4. On-premises data gateway management (Power Platform admin white paper; last updated September 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-gb/power-platform/admin/wp-onpremises-gateway (S)
5. SQL Server connector reference (page metadata updated November 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/connectors/sql/ (S)
6. Add Power Platform connectors as knowledge (preview; last updated August 19, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/knowledge-real-time-connectors (S)
7. On-premises data gateway architecture for SAP and Copilot Studio (last updated May 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/sap/microsoft-ai/copilot-studio/architecture-on-premises-data-gateway (S)
8. Link your Dataverse environment to Microsoft Fabric (last updated July 20, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/data-platform/azure-synapse-link-view-in-fabric (S)
9. Link to Microsoft Fabric FAQ (last updated November 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/fabric-link-faq (S)
10. Troubleshoot Link to Microsoft Fabric (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/fabric-troubleshoot (S)
11. Copilot Credits billing rates and management (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
12. Adjust communication settings for the on-premises data gateway (last updated May 4, 2026). Microsoft Learn. https://learn.microsoft.com/data-integration/gateway/service-gateway-communication (S)
13. Use Microsoft SQL Server securely with Power Apps (last updated May 21, 2025). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/connections/sql-server-security (S)

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 12 "Connect business data". Videos: 73Q0JtMMiGk "Stop Exporting Dynamics 365 to Excel! Use Microsoft Fabric" (opens with a conference promotion; core argument valid); jH5kOhRmNa8 "How to Connect Copilot to SQL Server: Power Platform Data Gateway" (official name is on-premises data gateway [1]; SQL as knowledge not confirmed for on-premises SQL Server in the current preview list [6]). German transcripts and the English summary of jH5kOhRmNa8 (`data/video_seo/en.json.gz`) were used; no summary for 73Q0JtMMiGk.
- Boundaries: SharePoint lists as knowledge and agent governance are unit 14; DLP is unit 8; agent billing is unit 17; ALM is unit 19.
- Deviations from `copilot-studio-guide.md` (Unit 12): adds install requirements and placement rules [3], region match, licensing and ports [4], SQL Server connector gateway limits [5], Copilot Studio gateway access statement [7], Fabric link prerequisites, sync latency and limits [9][10].
- Source conflicts resolved in Round A: the communication settings page [12] says the gateway uses Azure Relay, whose endpoints sit under `servicebus.windows.net` (hence the white paper's "Service Bus" wording [4]). Ports now taken from [12] (May 2026), not from the 2025 white paper.
- The SQL connector page [5] shows no visible "last updated" line; date taken from page metadata.
- Our recommendations, not Microsoft statements: the path decision table, view and stored procedure design, split logins, identity parameter, worked example (illustrative company).
- Open issue: whether on-premises SQL Server can be added as Copilot Studio knowledge through a gateway in other ways (for example classic knowledge or Copilot connectors) was not confirmed in a Learn source today; the article recommends tools.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 12 section of `copilot-studio-guide.md`, course data, German transcripts and 11 Microsoft Learn sources opened today.
- Internal links: course page (3x), units 11 and 13 (previous, next), units 8, 9, 14, 17, 19; entities `azure-relay`, `sql-server`, `fabric`, `onelake`, `on-premises-data-gateway`, `mirko-peters` (present in data/entities.json); blog posts `how-to-connect-copilot-studio-to-sql-server-using-the-power-platform-data-gateway` and `connect-on-premises-sql-server-to-fabric-lakehouse-gateway` (keys present in data/sidebar_related.json). Links not tested live.
- Word count (`wc -w`, H1 to end of conclusion): 4,084.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Rechecked today: [2] FAQ (10 members, 1,000 data sources, last six releases, monthly release, Azure Relay, Windows account, recovery key uses, install near the source), [3] install requirements (OS incl. Windows Server 2025, .NET 4.8, 8 cores/8 GB, no domain controller, Server Core, containers, laptops; two gateways per computer; recovery key; same version in cluster), [5] SQL connector (Execute a SQL query not via gateway, 2 MB/8 MB, 110 s, stored procedure limits, ROWVERSION/IDENTITY, throttling, premium, SQL Server 2005+), [6] real-time knowledge connectors (preview, AzureSQL only, no gateway), [9] Fabric link FAQ (one hour, 2,000 tables, 200 MiB, columns, capacity, unlink, network, CSV profiles), [11] agent action 5 credits and Microsoft 365 Copilot B2E inclusion.
- Corrected: outbound ports. The 2025 white paper list (443, 5671, 5672, 9350 to 9354) is incomplete; the current communication settings page lists TCP 80, 443, 1433, 5671, 5672, 9350 to 9354 and HTTPS mode as default for new installs. New source [12]; checklist now cites [12].
- Writer open issue Azure Relay vs Service Bus: resolved, Relay endpoints use `servicebus.windows.net` [12].
- Not rechecked today: one Fabric workspace per environment [8] (not on the FAQ page).

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer before the first H2 explains what the gateway is, how to run it, how agents use it and when Fabric is the better path; kept.
- SEO: meta title 55, description 152 characters; keyword added to the install H2; FAQ now 8 questions (added the license question, answered from [4][5]); course page linked 2x; previous (unit 11) and next (unit 13) links match the slug list.
- Expert addition: implicitly shared SQL connections in canvas apps (SQL and shared Windows authentication run as the maker; Entra or nonshared Windows authentication per user; convert to secure implicit connections), new source [13] opened today; linked to the agent identity caveat.
- Fixed a typo in the troubleshooting table ("premium or a Fabric capacity"). Word count 4,238.
