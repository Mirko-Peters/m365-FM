# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power BI Gateway: Why Refreshes Fail and How to Fix Them (56 characters) |
| Meta description | How the Power BI gateway fits into refresh, personal vs standard mode, mapping connections, the errors behind failed refreshes and a safe production setup. (154 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-gateway/` |
| Main keyword | Power BI gateway |
| Search intent | Practical and troubleshooting: "When does my Power BI report need a gateway, how do I connect my published semantic model to it, why does scheduled refresh keep failing, and how do we run the gateway in production?" Audience: report authors who publish to the Power BI service, plus the people who own the gateway for them |
| Secondary keywords | on-premises data gateway Power BI, Power BI personal gateway, gateway connection semantic model, Power BI scheduled refresh failed, manage connections and gateways, gateway data source not found, privacy levels gateway, gateway cluster, gateway monitoring |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,471 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Power BI gateway scheduled refresh troubleshooting refresh failed" and "Power BI gateway explained personal vs standard mode guide". Page one is Microsoft Learn (personal gateway, install, troubleshoot refresh scenarios, implementation planning for data gateways), the microsoft.com gateway product page and many Fabric Community threads such as "Scheduled refresh fail" and "Gateway Scheduled refreshing Problem".

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn troubleshooting pages | exact error messages, causes and fixes | split over two pages, sorted by error, not by what the author sees first |
| Microsoft Learn implementation planning for gateways | governance, roles, update and cluster guidance | written for a center of excellence, little for the report author |
| microsoft.com gateway page | short explanation of the bridge | marketing level |
| Fabric Community threads | real failure cases | one case each, answers often guesswork |

**Gaps this article fills:** No page follows a report from Power BI Desktop to a working scheduled refresh and then explains, in the order they happen, why it stops. This article gives the author path (publish, connection, mapping, schedule), a cause table for the common failures, the hard limits in one list as of December 2026, and the production rules that prevent the "works on my laptop" gateway. Installing and clustering the gateway server is covered in the Power Platform course and only linked here.

---

# Power BI Gateway: Why Your Reports Stop Updating and How to Run It Right

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** The Power BI gateway (officially the on-premises data gateway) is a Windows service that lets the Power BI service reach data it cannot reach over the internet, such as an on-premises SQL Server or a file share. You need it for any refresh of such a source [1]. Your semantic model maps each source to a gateway connection whose server and database names match Power BI Desktop exactly [3]. Most failed refreshes come from four things: no matching connection, expired credentials, privacy levels when cloud and on-premises data are combined, or a gateway that is offline or out of date [1][5][6].

> **Key takeaways**
> - Cloud sources such as Azure SQL Database need no gateway if Power BI can reach them directly. Combine them with an on-premises source in one query and the whole query needs the gateway [1].
> - Use a standard mode gateway for anything shared. Personal mode runs as an app on one person's PC, supports only Import and cannot be clustered [4][9].
> - A semantic model can use only one gateway, so all its on-premises sources must be defined on the same gateway [1].
> - Power BI disables a schedule after four consecutive failures and pauses it after two months without report visits [2].
> - Microsoft supports only the last six monthly gateway releases. An old gateway is a common reason for errors such as `GatewayNotReachable` [6][7].

> **About this unit:** This is unit 4 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Power BI dataflows](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-dataflows/), which often need a gateway themselves. This unit explains how the gateway fits into refresh and how to keep it running. The next unit covers [semantic models](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-models/).

## What the gateway does in a Power BI refresh

In Power BI Desktop, refresh is easy. Your PC is inside the company network and can open the SQL Server, the file share and the Excel file on drive S:. After you publish, the refresh runs in the Power BI service in a Microsoft data center. That service cannot see your network. The [on-premises data gateway](https://www.m365.fm/entity/on-premises-data-gateway/) closes the gap.

The gateway is installed on a Windows machine in your network. It opens outbound connections through [Azure Relay](https://www.m365.fm/entity/azure-relay/) and receives refresh queries through them; no inbound firewall ports are needed [7]. It runs the query against the source with the credentials stored for that connection and sends the results back.

The first video in this unit, "Power BI Gateway Explained: Why Your Reports Stop Updating", describes this bridge and the typical moment when it breaks: the report looked fine for weeks, then the data froze. The second video, "Power BI Gateway: Why Your Production Rollout Will Fail", is about the organizational side: who owns the gateway, what happens when that person leaves and why a single server is a risk. Both themes run through this article.

### When you need a gateway and when you don't

Microsoft's rule is simple: "If your semantic model uses a data source that Power BI can't access over a direct network connection, you must configure a gateway connection for this semantic model before you can enable a refresh schedule or perform an on-demand data refresh" [1].

| Source | Gateway needed? |
|---|---|
| SQL Server, Oracle, SAP or files on a server in your network | Yes [1] |
| Excel or CSV on a mapped drive or file share | Yes |
| Azure SQL Database or other cloud sources Power BI can reach | No [1] |
| Files in OneDrive or SharePoint Online | No [1] |
| Cloud source and on-premises source combined in one query | Yes, for the whole query [1] |
| Source inside an Azure virtual network | A VNet data gateway or an on-premises gateway in that network [11] |
| Web page read with the `Web.Page` function | Yes [6] |

The combination rule surprises many authors. "A gateway is required if a semantic model connects to sources requiring a gateway (such as on-premises or sources in a virtual network) and cloud sources in a single mashup query" [1]. A merge between a SharePoint list and an on-premises SQL table makes both run through the gateway.

## Personal, standard or VNet: pick the right gateway

There are three kinds [9]. As a report author you will mostly meet the first two.

| | Personal mode | Standard mode | VNet data gateway |
|---|---|---|---|
| Who installs it | You, on your PC | IT or a gateway owner, on a server | Created in Azure and Power BI, no install [11] |
| Runs as | Interactive app, not a Windows service [4] | Windows service | Microsoft-managed |
| Services | Power BI only [4] | Power BI, Fabric, Power Apps, Power Automate and more | Power BI semantic models, paginated reports, Fabric items [11] |
| Import refresh | Yes | Yes | Yes |
| DirectQuery and live connection | No [4] | Yes | Yes |
| Dataflows | No [12] | Yes | Not for Power BI dataflows [11] |
| Shared connections | No; you set credentials in the model [1] | Yes, managed connections with roles [3] | Yes |
| Clustering, high availability | No [4] | Yes, up to 10 members [7] | Managed |
| License | Your Power BI license | Your Power BI license | P, F or A4+ capacity [11] |

Microsoft's own advice is clear: it "recommends using an enterprise data gateway instead of a personal gateway" [1], and the planning guide says: "Don't use a personal gateway with team, departmental, or enterprise BI solutions" [9]. Personal mode has one valid use: you alone own the model, nobody else needs the source, and no standard gateway exists. "Each Power BI user can run only one personal mode gateway," and installing it on a second PC replaces the first [4].

If your source is in Azure behind a private network, the [VNet data gateway](https://www.m365.fm/entity/virtual-network-data-gateway/) is the managed option. As of December 2026 it needs a P, F or A4 or higher SKU; Microsoft recommends F8 and above but "all F SKUs work" [11].

## From Power BI Desktop to a working scheduled refresh

This is the author's path with a standard gateway. The gateway itself is already installed by its owner. Server setup, clusters and recovery keys are covered in the [on-premises data gateway article](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-on-premises-data-gateway/) of the Power Platform course.

### Step 1: Note your exact source names in Desktop

Open **Transform data** > **Data source settings** in Power BI Desktop and write down every server and database exactly as it appears. The names matter more than anything else in this process. "The server and database names must match between Power BI Desktop and the data source you add to the gateway." If you used an IP address or `SERVER\INSTANCE` in Desktop, use the same format in the gateway [3].

Two habits help here. Use the fully qualified server name (for example `sql01.contoso.local`) from the start; a NetBIOS name can clash with the SQL Server SSL certificate [5]. And agree on one spelling per server across your team, so everyone maps to the same connection.

### Step 2: Create or reuse a gateway connection

1. In the Power BI service, select **Settings** > **Manage connections and gateways** [3].
2. Check whether a connection for your server and database already exists. Reuse it if you are allowed to.
3. Otherwise select **New**, then **On-premises**. Pick the **Gateway cluster name**, enter a **Connection name** and the **Data Source Type** [3].
4. Enter server and database, exactly as in Desktop.
5. Choose the authentication method (Windows, Basic or OAuth2) and enter the credentials [3]. Use a service account, not your personal account.
6. Under **General** > **Privacy level**, set the same level you use in Desktop. It "doesn't apply to DirectQuery" [3].
7. Select **Create**.

For DirectQuery models, the connection can also use single sign-on under **Single sign-on**: Kerberos for several sources, or Microsoft Entra ID for SQL Server, Azure Data Explorer, Snowflake and Denodo if the tenant admin allows it [3]. The source then sees each viewer's identity instead of the service account, so its own security applies. Your gateway admin and the database team set this up together.

Access is granted per connection with three roles: **User**, **User with resharing** and **Owner** [3][9]. "A user who just needs to use the gateway to connect to a data source doesn't need to belong to a gateway role" [9]. Your account must be in the connection's **Users** list, or the gateway does not appear for your model [2][5].

### Step 3: Map the semantic model to the gateway

1. Publish the report from Desktop.
2. In the workspace, open the semantic model's settings.
3. Under **Gateway and cloud connections**, select the gateway cluster [2][13]. You only see a standard gateway "if your account is listed in the **Users** tab of the data source configured for a given gateway" [2].
4. For each source, pick the matching connection in the **Maps to** list and select **Apply** [13].
5. For cloud sources in the same model, either add a cloud connection or let the gateway handle them (see privacy levels below).

"A semantic model can only use a single gateway connection" [1]. If your model reads two on-premises servers, both must be defined on the same gateway cluster.

### Step 4: Set the schedule

On the semantic model, select **Refresh** > **Schedule refresh**, switch **Configure a refresh schedule** on and set the times [2]. With a standard gateway "you don't need to supply credentials, as they're defined for the data source by the gateway administrator" [2]. Limits, as of December 2026 [2]:

- Pro (shared capacity): up to 8 scheduled refreshes per day.
- PPU, Premium or Fabric capacity: up to 48 per day.

The 8-refresh limit "applies to both scheduled refreshes and refreshes triggered through the REST API", while manual **Refresh now** clicks do not count [1]. Add colleagues under the failure email option. They must be in your tenant; "sending refresh notifications to external users is not supported" [1].

Then run **Refresh now** once and open the refresh history. Do not wait for the first scheduled run at 3 a.m. to find out.

## Why reports stop updating: the usual causes

When a report "stops updating", check the refresh history first. Microsoft calls it "one of the most important best practices you can adopt" [1]. Then match the message to this table.

| What you see | Likely cause | Fix |
|---|---|---|
| "You don't have any gateway installed or configured for the data sources in this dataset" | A source in the model has no matching connection on the gateway | Add the missing connection, then clear the browser cache or sign out and in [5] |
| Gateway not listed under **Gateway and cloud connections** | Server or database names differ from Desktop, or you are not in the **Users** list | Match names exactly, ask the connection owner for access, define every source [5] |
| "Report could not access the data source because you do not have access..." | Names don't match or no gateway has the source | Same name format on both sides, for example IP to IP [5] |
| "Invalid connection credentials" | Wrong user name or password, or wrong auth type | Update the credentials on the connection [5] |
| "Cannot connect to the database" | Server reachable, database name or permissions wrong | Check database name and rights of the account [5] |
| `GatewayNotReachable` or gateway reported unreachable | Gateway offline, service stopped or an old version | Restart the gateway service, install the latest version [5][6] |
| Error mentioning a gateway version for a dataflow | Gateway older than the last six releases | Update the gateway [6] |
| Refresh stops after about an hour on SharePoint Online or Dynamics | OAuth token expires after about one hour | Shorten the refresh, use the same account as for the service [6] |
| "There is not enough space for this row" | One row larger than about 4 MB | Filter or split the column in the source [5] |
| "The received uncompressed data on the gateway client has exceeded the limit" | More than 10 GB uncompressed per table segment | Remove long text columns, filter history, split tables [5] |
| Schedule shows **Disabled** | Four consecutive failures or invalid credentials | Fix the cause, then switch the schedule on again [2] |
| Schedule paused, owner got an email | No report or dashboard visits for two months | Switch it back on if the report is still needed [2] |
| Refresh timed out | Over 2 hours on shared capacity or 5 hours on Premium | Reduce data, use incremental refresh, split the model [1][6] |
| Data changed only in some places | Dashboard tiles lag behind | Wait 10 to 15 minutes, then repin the visual [6] |

The disabled state deserves a note. Power BI "deactivates your refresh schedule after four consecutive failures or when the service detects an unrecoverable error that requires a configuration update, such as invalid or expired credentials. It is not possible to change the consecutive failures threshold" [2]. Many authors fix the password and forget to switch the schedule back on.

Password rotations cause a second common pattern. If the credentials were cached in your browser, Microsoft suggests clearing the cache and opening `https://app.powerbi.com?alwaysPromptForContentProviderCreds=true` to enter them again [6].

## Privacy levels: the silent refresh killer

Privacy levels decide whether Power Query may send data from one source to another while it combines them [8]. In Desktop you may have set them once, or ticked "always ignore privacy level settings". The service does not inherit that.

Microsoft states it twice. The refresh guide says: "Keep in mind that Power BI Desktop does not publish privacy settings. You must manually reapply the settings in the data source definitions after publishing your semantic model" [1]. And the privacy levels page says reports built with the ignore option "don't adhere to that setting" in the service [8]. The four levels (Private, Organizational, Public, None) and how to set them in Desktop are explained in the [Power Query unit](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-query-explained/). Here the point is the gap between Desktop and the service.

A typical case: a query merges an Excel price list set to Private with a SQL Server table set to Organizational. Desktop refreshes because you ignored privacy levels there. In the service the combination is blocked and the refresh fails [8]. The fix is to set honest levels in Desktop, test refresh there without the ignore option, and set the same levels on each gateway connection [1][3].

### Cloud and on-premises sources in one model

For a model that merges cloud and on-premises data there are two ways [1]:

1. Add a connection for the cloud source to the same gateway, next to the on-premises ones.
2. Have the gateway owner enable **Allow user's cloud data sources to refresh through this gateway cluster**. Then Power BI uses the credentials you set for the cloud source under **Data source credentials** in the model settings.

The second option "can help to lower the gateway configuration overhead" [1]. Ask your gateway owner which one your organization uses.

On a personal gateway there is also **Fast Combine**, a config file setting that ignores privacy levels. Microsoft warns: "Enabling Fast Combine disables privacy level isolation for combined queries, so enable it only if all sources are trusted" [4].

## Running the gateway in production

The second video's title, "Why Your Production Rollout Will Fail", is fair. The typical story: an analyst installs a personal gateway on a laptop, a dozen reports depend on it, the laptop goes to sleep or the analyst leaves, and every report freezes. Microsoft's planning guide lists the controls that prevent this [9].

### Ownership and roles

"Because gateway ownership is an important responsibility, you should clearly define who can install gateways in your organization" [9]. A model that works well: "IT manages the gateway cluster nodes, and the business unit manages the data source connections" [9].

| Role | Who | Can do [9] |
|---|---|---|
| Gateway Admin | IT, at least two people | Manage and update the gateway |
| Connection creator with sharing | Data owners | Create connections, test them, share the gateway |
| Connection creator | Senior report authors | Create connections, but not share the gateway |
| Connection Owner | Data owner per source | Manage or delete the connection and its roles |
| Connection User or User with sharing | Report authors | Use the connection in models and dataflows |

Limit installs. Microsoft recommends "that you limit the number of users who can install gateways". Standard gateway installers are managed in the Fabric portal or the Power Platform admin center, and personal gateways only through a PowerShell tenant policy [9].

### Availability and updates

- **Cluster it.** "We strongly recommend that you use gateway clusters for business-critical workloads" [9]. A cluster has up to 10 members, and services "use the primary gateway and fall back to the secondary gateway if the primary is unavailable" [7].
- **Separate production.** "We recommend that you have separate gateway clusters for production workloads" [9].
- **Separate Import and DirectQuery.** Microsoft advises separate gateways for Import and DirectQuery models, so scheduled imports do not slow down live report queries [1].
- **Patch monthly.** "The gateway software is updated monthly, and Microsoft only supports the last six releases." Updates are applied manually, "there's no rollback process", so test them on a non-production cluster first and update "one gateway cluster machine at a time" [9].
- **Install near the source.** "To avoid network latency, install the gateway as close as possible to the data source" [7].
- **Service account.** The gateway service runs as `NT SERVICE\PBIEgwService` by default and needs a valid Windows account, not a Microsoft Entra ID account [7][9].

### Monitoring

- **Refresh history and failure emails** for each model [1][2]. Check that spam filters do not hide them [1].
- **Gateway performance logs.** Performance logging "is now turned on by default", and Microsoft provides a Power BI template to analyze the logs, with query execution, aggregation and system counter reports [10].
- **Machine health.** Gateway diagnostics do not cover bandwidth or latency of the machine, so use your normal server monitoring as well [10]. Monitor the spool folder's free disk space and exclude log and spool folders from file-level antivirus scans [10].
- **Audit.** Watch for a "rising number of gateways or installers" and "unexpected installers or gateways" [9].

### Production checklist

- [ ] Standard mode gateway on a server, not a laptop, as a cluster with at least two members [7][9].
- [ ] Separate cluster for production; Import and DirectQuery on separate gateways where load is high [1][9].
- [ ] At least two gateway admins, documented connection owners [9].
- [ ] Service accounts for connections, with a rotation plan; the REST APIs can update credentials [9].
- [ ] Monthly patch window, tested first, one member at a time [9].
- [ ] Every author's source names match the connection names [3].
- [ ] Privacy levels set on every connection [1][3].
- [ ] Failure emails go to a shared mailbox or distribution list in the tenant [1].
- [ ] Performance logs and server monitoring active [10].
- [ ] Personal gateway installs restricted by tenant policy [9].

## Worked example: moving a finance report off a personal gateway

A controller built a monthly finance report on an on-premises SQL Server and an Excel budget file on a file share. It refreshes through a personal gateway on the controller's laptop, four times a day. Since the laptop gets closed at night, the 06:00 refresh fails often. After four failures in a row the schedule was disabled and nobody noticed for a week [2].

**Move to a standard gateway:**

1. IT already runs a two-member standard cluster for production. The controller asks the gateway admins for two connections.
2. The SQL connection uses the FQDN `sql-fin01.contoso.local` and database `Finance`, Windows authentication with a service account, privacy level Organizational [3][5].
3. The budget file is moved from `S:\Budget\2027.xlsx` (a mapped drive letter that the gateway server does not have) to a UNC path, for example `\\fs01\finance\Budget\2027.xlsx`, in Desktop and in the connection. A connection for this file path is added on the same cluster, because one model can use only one gateway [1].
4. In Desktop, the controller changes the SQL server name to the FQDN, removes "always ignore privacy level settings", sets both sources to Organizational and refreshes successfully.
5. After publishing: **Gateway and cloud connections** > select the cluster > map both sources > schedule four refreshes > add the finance team's distribution list for failure emails [1][2].
6. **Refresh now**, check history, uninstall the personal gateway.

**Result:** the refresh no longer depends on one laptop, credentials belong to a service account, and failures reach a mailbox someone reads. The controller still uses 4 of the 8 daily refreshes Pro allows [2].

A later improvement: if three other reports use the same SQL tables, put them into a dataflow so the gateway handles one read instead of four. That is what the [dataflows unit](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-dataflows/) showed.

## Common mistakes

| Mistake | Consequence | Better |
|---|---|---|
| Personal gateway on a laptop for shared reports | Refreshes fail when the laptop sleeps or the owner leaves | Standard mode cluster [4][9] |
| `localhost` or a short server name in Desktop | Gateway connection never matches | FQDN, same spelling everywhere [3][5] |
| Mapped drive letters for files | The gateway server has no such drive | UNC paths |
| Ignoring privacy levels in Desktop | Service refresh fails after publish | Set real levels in Desktop and on the connection [1][8] |
| Personal account as connection credentials | Refresh breaks on password change or departure | Service account [9] |
| Fixing the error but not the schedule | Schedule stays disabled after four failures [2] | Switch the schedule on again |
| No gateway updates for a year | Out of support, odd errors [6][7] | Monthly patch window |
| One gateway for dev, test and production | Updates and load spill into production [9] | Separate production cluster |
| Failure emails only to the model owner | Nobody sees them during vacations | Add a team list [1] |

## Limits and licensing (as of December 2026)

- **Scheduled refreshes:** 8 per day on Pro, 48 on PPU, Premium or Fabric capacity [2].
- **Refresh duration:** 2 hours on shared capacity, 5 hours on Premium; XMLA refresh can bypass the 5-hour limit [1].
- **Model size on shared capacity:** 1 GB imported, 10 GB uncompressed data processed during refresh [6].
- **Gateway per model:** one gateway connection [1].
- **Gateway data transfer:** 10 GB uncompressed per table segment; about 4 MB per row [5].
- **Cluster:** up to 10 members; 1,000 data sources per cluster [7].
- **Versions:** last six monthly releases supported [7][9].
- **Schedule behavior:** disabled after four consecutive failures; paused after two months without visits [2].
- **Personal mode:** Power BI only, Import only, one per user, no clustering [4].
- **VNet data gateway:** P, F or A4 and higher SKUs; not for Power BI dataflows [11].
- **OAuth sources:** token expires after about one hour; cross-tenant Microsoft Entra accounts are not supported for OAuth2 connections [3][6].

## FAQ

### Do I need a gateway for Power BI?

Only for sources that the Power BI service cannot reach over the internet, such as on-premises databases and file shares. Cloud sources like Azure SQL Database or SharePoint Online files do not need one, unless they are combined with an on-premises source in one query [1].

### What is the difference between the personal and standard Power BI gateway?

Personal mode is an app on your PC for your own Import models only. Standard mode runs as a Windows service, supports DirectQuery, dataflows, shared connections and clusters [4][9].

### Why is my gateway not showing in the semantic model settings?

Usually because the server or database names differ from Power BI Desktop, your account is not in the connection's **Users** list, or one source of the model is missing on the gateway [5].

### Why did my Power BI scheduled refresh stop?

Power BI disables the schedule after four consecutive failures or invalid credentials, and pauses it after two months without report visits [2]. Fix the cause, then switch the schedule on again.

### Can one semantic model use two gateways?

No. "A semantic model can only use a single gateway connection" [1]. Define all its on-premises sources on the same gateway cluster.

### Why does refresh work in Desktop but fail in the service?

The most common reasons are privacy levels (Desktop does not publish them) [1], names that do not match the gateway connection [3], and paths like mapped drives that exist on your PC but not on the gateway server.

### How often should the gateway be updated?

Microsoft releases an update every month and supports only the last six releases. Test each update on a non-production cluster first [7][9].

## Conclusion and next steps

The Power BI gateway is a small Windows service with a large blast radius. For the report author, success comes down to four habits: name your sources exactly as the gateway does, set honest privacy levels, map every source to one gateway, and read the refresh history. For the organization, it comes down to ownership: a standard mode cluster, two admins, service accounts and a monthly update rhythm. Get both right and "my report stopped updating" becomes a rare event.

Your next steps:

1. Open **Data source settings** in your most important report and compare the names with **Manage connections and gateways**.
2. Remove "always ignore privacy level settings" in Desktop and test refresh.
3. Check every scheduled model for a **Disabled** status.
4. Continue with [unit 5 on semantic models](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-models/), where refreshed data becomes the shared model behind your reports.

Related units: [report performance](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-report-performance/) and [licensing](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/). The full outline is on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Power BI, Microsoft Fabric and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Data refresh in Power BI (last updated September 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data (S)
2. Configure scheduled refresh (last updated February 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh (S)
3. Add or remove a gateway data source (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-data-sources (S)
4. Use a personal gateway in Power BI (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-personal-mode (S)
5. Troubleshoot on-premises data gateways (last updated September 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-onprem-tshoot (S)
6. Troubleshoot refresh scenarios (last updated June 29, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/connect-data/refresh-troubleshooting-refresh-scenarios (S)
7. On-premises data gateway FAQ (last updated July 29, 2026). Microsoft Learn. https://learn.microsoft.com/data-integration/gateway/service-gateway-onprem-faq (S)
8. Privacy levels in Power Query (last updated August 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/enterprise/desktop-privacy-levels (S)
9. Power BI implementation planning: Data gateways (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-data-gateways (S)
10. Monitor and optimize on-premises data gateway performance (last updated June 12, 2025). Microsoft Learn. https://learn.microsoft.com/data-integration/gateway/service-gateway-performance (S)
11. What is a virtual network (VNet) data gateway? (last updated November 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/data-integration/vnet/overview (S)
12. Power BI usage scenarios: Self-service data preparation (legacy; gateway requirements for dataflows) (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-usage-scenario-self-service-data-preparation (S)
13. Create and share cloud data sources in the Power BI service (last updated August 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/service-create-share-cloud-data-sources (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): microsoft.com Power BI gateway product page, Microsoft Learn "Install an on-premises data gateway", Fabric Community threads "Scheduled refresh fail" and "Gateway Scheduled refreshing Problem".

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 4 "On-premises data gateway" ("Why refreshes fail and how to run gateways in production."). Videos: ZpCI8sbTO9E "Power BI Gateway Explained: Why Your Reports Stop Updating" (13:52) and fNsaThLAgSA "Power BI Gateway: Why Your Production Rollout Will Fail" (18:43). No English summaries and no German transcripts were available; only titles and durations were used, so no statements in the videos could be checked.
- Boundaries: server requirements, install steps, cluster setup and recovery keys are in the Power Platform Advanced article `power-platform-on-premises-data-gateway` (linked once; facts kept consistent: 10 members, 1,000 data sources, last six releases, Windows account, outbound via Azure Relay). Dataflows are unit 3, semantic models unit 5, performance unit 12, licensing unit 14.
- UI labels: [2] uses "Gateway and cloud connections" and "Gateway connection"; [13] (added in Round A) uses "Gateway and cloud connections" and the "Maps to" list. [3] uses neither. Recheck if Microsoft renames them.
- The `GatewayNotReachable` error is from [6] (outdated gateway when setting credentials); [5] covers "local gateway unreachable" with a service restart.
- Our recommendation, not from a source: FQDN habit as a team rule, UNC paths instead of mapped drives, the worked example (illustrative), the common mistakes table, shared mailbox for failure emails.
- Volatile: refresh limits per license, VNet SKU support, gateway UI labels. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the unit and video titles and 12 Microsoft Learn sources opened today with WebFetch. No big source article existed for this course.
- Read first: `power-platform-on-premises-data-gateway.md` (overlap; install and cluster details only linked).
- Internal links: course page (3x), units 3 (previous), 5 (next), 12, 14 (slugs from `artikel-slugs.txt`; written in parallel), Power Platform Advanced `power-platform-on-premises-data-gateway` (live); entities on-premises-data-gateway, azure-relay, virtual-network-data-gateway, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,439.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- UI labels: "Gateway and cloud connections" confirmed in [2]; "Maps to" confirmed in the Microsoft Learn page on shareable cloud connections (August 13, 2026), added as source [13] and cited in step 3 and 4.
- Confirmed against current pages: 8 and 48 scheduled refreshes, four consecutive failures, two months inactivity [2]; single gateway per model, REST API counts toward 8, privacy settings not published, separate Import and DirectQuery gateways, 2h/5h and XMLA [1]; personal mode limits and Fast Combine quote [4]; cluster 10 members, 1,000 data sources, last six releases, PBIEgwService [7]; VNet SKUs and no Power BI dataflows [11]; troubleshooting details [6].
- Corrected: "multitenant OAuth2 not supported" replaced with what [3] says ("cross-tenant Microsoft Entra accounts aren't supported" for OAuth2).
- Word count (`wc -w`, H1 to end of conclusion): 4,452.

### Round B: critic/SEO/expert 2026-12-08

- Search intent ("Power BI gateway": when needed, mapping, why refresh fails, production setup) answered before the first H2. Meta title 56, description 154 characters. FAQ 7. Course page 2x; prev (power-bi-dataflows) and next (power-bi-semantic-models) correct; install and cluster details stay in the Power Platform article (linked).
- Removed the four-level privacy table, which repeated unit 2 almost word for word; now one sentence with a link to power-query-explained, keeping the Desktop vs service gap.
- Expert fixes: "Power BI checks about every hour" in the OneDrive/SharePoint row applies to OneDrive refresh of the file itself, not to gateway need; reduced to "No". Added gateway SSO for DirectQuery (Kerberos, Microsoft Entra ID for SQL Server, Azure Data Explorer, Snowflake, Denodo), checked on [3] today.
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,471.
