---
title: "Connect Copilot Studio to SQL Server via the Data Gateway"
summary: "Connect Copilot Studio to on-premises SQL Server: install the data gateway, create a gateway connection, add SQL Server connector tools. What Learn documents."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot-studio, on-premises-data-gateway, sql-server, connector, knowledge-source]
video: jH5kOhRmNa8
video_title: "How to Connect Copilot to SQL Server: Power Platform Data Gateway"
video_date: 2026-10-26
keypoints:
  - "Learn documents the gateway for the SQL Server connector, and connector tools in Copilot Studio use Power Platform connectors. No Copilot Studio page describes the gateway setup itself."
  - "The on-premises data gateway is a Windows client that bridges local data sources and Microsoft cloud services without inbound firewall ports."
  - "The gateway talks outbound on TCP 443, 5671, 5672 and 9350 to 9354, plus 80 and 1433 for some endpoints."
  - "The SQL Server connector offers SQL Server Authentication and Windows Authentication with a gateway. Windows Authentication requires one."
  - "Execute a SQL query is not supported for on-premises SQL Server or gateway connections, so plan on tables, views and stored procedures."
  - "Through the gateway, requests are capped at 2 MB and responses at 8 MB. Queries and stored procedures time out after 110 seconds."
  - "A gateway cluster holds up to 10 members. Requests go to the primary member and fail over to the next available one."
faq:
  - q: "Does the gateway copy my SQL Server database to the cloud?"
    a: "No. Microsoft describes the gateway as a bridge that runs queries against the source and returns the results. For large queries, results can be spooled temporarily on the gateway machine until all data arrives, then they are sent to the cloud service."
  - q: "Can I install the gateway on the SQL Server itself?"
    a: "Microsoft doesn't forbid it, but it does say the gateway can't run on a domain controller and shouldn't run on a machine that sleeps or goes offline. It recommends an 8-core CPU, 8 GB of memory and a wired network. My rule of thumb: use a dedicated server close to the database so gateway load and SQL load don't compete."
  - q: "Can one gateway serve Copilot Studio, Power Apps and Power Automate at once?"
    a: "Learn says a single standard gateway installation works with all supported services, but its list names Power Apps, Power Automate, Power BI, Fabric, Logic Apps, Data Factory and Analysis Services, not Copilot Studio. A gateway connection used by a SQL Server connector tool is the same Power Platform connection type. The personal mode gateway is for one user and Power BI only, so it is not an option for agents."
  - q: "Why can't my agent run a free-form SQL query against my on-premises server?"
    a: "The SQL Server connector documentation states that Execute a SQL query is not supported for on-premises SQL Server or connections with a gateway. Wrap the logic in a stored procedure or a view and call that instead."
  - q: "What happens if the gateway machine is rebooted during patching?"
    a: "With a single gateway, requests fail until it is back. In a cluster, the gateway cloud service routes requests to the next available member. Members should run the same gateway version, so patch and update them in a planned order."
---

To connect Copilot Studio to SQL Server on-premises, you install the on-premises data gateway on a Windows machine inside your network, create a SQL Server connection that uses that gateway, and add SQL Server connector actions to your agent as tools. The gateway only opens outbound connections, so no inbound firewall port is needed. This connector-tool path is the one Microsoft Learn documents with a gateway; on-premises SQL Server as a knowledge source is not documented.

What Microsoft Learn documents, as of December 2026:

| Path | Gateway documented? |
|---|---|
| SQL Server connector (Power Platform) | Yes. Windows Authentication requires a gateway; SQL Server Authentication can use one. |
| Connector tools in Copilot Studio | Copilot Studio uses Power Platform connectors, but its tool pages don't mention the gateway. |
| SQL tables as knowledge | No. Prerequisites name only Azure SQL Database and Azure SQL Managed Instance. |
| Real-time knowledge connectors (preview) | No. The list names AzureSQL, not SQL Server. |

In my experience, most failed setups break on one of three points: the gateway machine, the authentication type, or the limits of the SQL Server connector through a gateway. This guide covers each step and those limits.

## What is the on-premises data gateway?

The on-premises data gateway is a locally installed Windows client application that acts as a bridge between on-premises data sources and Microsoft cloud services. Learn lists Power BI, Power Apps, Power Automate, Microsoft Fabric, Azure Logic Apps, Azure Data Factory and Azure Analysis Services as services that use it. Copilot Studio isn't on that list. It reaches the gateway through Power Platform connections. One standard installation serves all supported services. The personal mode gateway works only with Power BI.

The gateway doesn't require inbound ports. It polls Azure Relay for pending requests, decrypts the credentials, runs the query against the source and returns the results. For background on the component, see the [on-premises data gateway entity page](https://www.m365.fm/entity/on-premises-data-gateway/).

## How do you install the data gateway for Copilot Studio?

Install the standard gateway (not personal mode) on an always-on Windows machine, sign in with your work account, select **Register a new gateway on this computer**, and give it a tenant-wide unique name and a recovery key.

Microsoft's requirements and recommendations:

- **Operating system:** Windows 10, Windows 11, Windows Server 2019, 2022 or 2025, with .NET Framework 4.8
- **Recommended hardware:** 8-core CPU, 8 GB of memory, SSD storage for spooling
- **Placement:** not on a domain controller, not on a laptop that sleeps or disconnects, preferably wired
- **Network:** outbound TCP 443, 5671, 5672 and 9350 to 9354 to `*.servicebus.windows.net` and related endpoints; **HTTPS mode** under **Network** in the gateway app forces traffic over HTTPS

Store the recovery key safely. Microsoft can't retrieve it, and you need it to recover or move the gateway or to add cluster members.

## How do you make the gateway highly available?

Install a second gateway on another computer and choose **Add to an existing cluster** during registration, using the primary gateway's recovery key. A cluster supports up to 10 members. All requests go to the primary member and switch to the next available member if it is offline. An optional setting distributes requests across all active members.

My recommendation: run at least two members for any agent people rely on during business hours. A single gateway turns every Windows patch day into an agent outage.

## Which authentication should the SQL Server connection use?

The SQL Server connector lists these authentication types with a gateway parameter:

| Authentication type | Gateway | Good fit |
|---|---|---|
| SQL Server Authentication | Optional | A dedicated SQL login with narrow rights |
| Windows Authentication | Required | Gateway machine in your Active Directory domain, service account with database rights |
| Windows Authentication (Non Shared) | Required | Same as above, but the connection can't be shared |

The Microsoft Entra ID types (Integrated, Service principal) have no gateway parameter on the connector page, so they target cloud databases. The connector supports SQL Server 2005 and later.

My rule of thumb: create two connections, one with a read-only login (SELECT on a few views) for lookups and one with a separate login that has INSERT or EXECUTE rights only on the objects your write tools need.

## How do you add SQL Server connector tools through the gateway?

This is the path with the clearest documentation: the SQL Server connector documents gateway connections, and Copilot Studio adds Power Platform connectors as tools. To add it, open the agent's **Tools** page, select **Add a tool**, then **Connector**, then SQL Server, and pick an action such as **Insert row (V2)**, **Update row (V2)** or **Execute stored procedure (V2)**. Select the gateway connection, then select **Add and configure**.

By default, connector tools ask each user for their own credentials. To use your service account instead, open the tool's **Overview** page and set **Details** > **Additional details** > **Credentials to use** to **Maker-provided credentials**. That requires an authenticated channel. My advice: give each input a clear name and description so the agent knows what to ask for.

## Can you add on-premises SQL Server as a knowledge source?

Copilot Studio offers SQL tables as knowledge: open the agent, select the **Build** tab, select **Knowledge**, and in **Add knowledge** choose **Azure SQL** (or **SQL Server**, depending on your environment). Create or select a connection, pick tables and views, add a description and select **Add to agent**.

This path is not documented for on-premises SQL Server. The Learn page says agents "support Azure SQL databases or SQL Server", but its prerequisites name only Azure SQL Database and Azure SQL Managed Instance, and the page doesn't mention the gateway. The real-time knowledge connectors page (preview) lists AzureSQL but not SQL Server. If you need read access to an on-premises database today, use connector tools such as **Get rows (V2)** or a stored procedure, and test the knowledge path in a dev environment before you promise it to users.

What the page does make clear:

- Answers are based on data the maker's connection and database permissions can reach.
- Each table needs a primary key, and clear names such as `CustomerName` instead of `CustNm` improve answers.
- Views appear in the same list as tables. Pre-joined views without sensitive columns are the safest choice.

For an overview of the other database options, see [Copilot Studio updates and database connections](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-updates-database-connections-getting-started/).

## What are the limits of SQL Server through the gateway?

These limits come from the SQL Server connector reference:

- **Execute a SQL query** is not supported for on-premises SQL Server or gateway connections.
- Stored procedures via the gateway return only the first result set, with no OUTPUT parameter values and no return value.
- Queries and stored procedures time out after 110 seconds.
- Request size is limited to 2 MB and response size to 8 MB.
- A primary key is required for get, update and delete operations, and insert or update needs read permission because the connector returns the changed rows.
- Throttling is 100 API calls per connection per 10 seconds.

My recommendation: design for these limits from the start. Use small views for reading and stored procedures that return one compact result set for writing, and don't expose tables with millions of rows to the agent. Guard write tools against misuse as described in [preventing prompt injection and data leakage in Copilot Studio agents](https://www.m365.fm/community/u/mirko-p/blog/prevent-prompt-injection-data-leakage-copilot-studio-agents/).

## Sources

- https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem
- https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem-indepth
- https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-communication
- https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-install
- https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-high-availability-clusters
- https://learn.microsoft.com/en-us/connectors/sql/
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/knowledge-add-azure-sql-tables
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-connectors
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-real-time-connectors
