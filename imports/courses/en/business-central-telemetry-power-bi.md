# SEO metadata

| Field | Value |
|---|---|
| Meta title | Business Central Telemetry in Power BI: Setup Guide (51 characters) |
| Meta description | Send Business Central telemetry to Application Insights, connect the free Power BI apps, read the four reports and build your own KQL reports. (142 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/business-central-telemetry-power-bi/` |
| Main keyword | Business Central telemetry Power BI |
| Search intent | Practical how-to: "How do I get Business Central telemetry into Power BI, which of the two apps do I install, why are my reports empty, and how do I build my own report on top?" Audience: Power BI report authors, Business Central admins and partners who support customers |
| Secondary keywords | Business Central Usage app, Business Central App Usage app, Application Insights application ID, Business Central telemetry app empty, Business Central Application Insights connection string, KQL to Power BI, Business Central telemetry cost, Business Central performance report |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,588 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Business Central telemetry Power BI app Application Insights". Page one is Microsoft Learn (Business Central "Analyze and monitor telemetry with Power BI", the telemetry overview, the telemetry FAQ, the KQL article), the Microsoft Marketplace listing for the app telemetry app, an archived 2022 release plan page and the source file on GitHub.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "Analyze and monitor telemetry with Power BI" (ms.date November 17, 2026) | complete install steps, parameters, report pages, personas, two troubleshooting cases | assumes telemetry already flows; no end-to-end path from Azure to report; no guidance on building your own report |
| Learn telemetry overview and FAQ | architecture, cost, retention, access | spread across many pages |
| Microsoft Marketplace listing | install entry point | no setup help |
| Release plan page (2022) | feature context | archived, no steps |

**Gaps this article fills:** No page walks a report author from an empty Azure subscription to a working report in one order, explains the three IDs that people mix up (connection string, instrumentation key, application ID), gives one troubleshooting checklist for empty reports, and shows how to go beyond the template app with KQL exported to Power BI. This article does all of that and adds cost guidance as of December 2026.

---

# Business Central Telemetry in Power BI: From Application Insights to Working Reports

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Business Central sends telemetry to an Azure Application Insights resource once you add its connection string to an environment in the Business Central admin center (or to an extension's `app.json`) [1][3]. To see it in Power BI, install one of two free, open-source Microsoft apps, **Dynamics 365 Business Central Usage** for environment telemetry or **Dynamics 365 Business Central App Usage** for extension telemetry, and connect it with the Application Insights **Application ID** and a lookback period [2]. Both apps need Power BI Pro licenses [2]. For questions the apps do not answer, export a KQL query from Log Analytics to Power BI and build your own report [9].

> **Key takeaways**
> - Two levels of telemetry exist: environment and app/extension. Each has its own Power BI app, and Microsoft recommends separate Application Insights resources for them [1][4].
> - Three IDs cause most failed setups. Business Central needs the **connection string** to write; Power BI needs the **Application ID** (from **API Access**) to read [2][3].
> - The apps show four reports: Usage, Errors, Performance and Administration [2].
> - After the first connection, an app cannot go back to sample data. Turning off scheduled refresh removes the Application ID [2].
> - Telemetry is not free. Application Insights bills for ingestion and retention; Microsoft quotes one partner at 7.3 USD per customer per month on average [5].
> - Telemetry can be linked to users through the telemetry ID, so it does not by itself guarantee privacy compliance [4].

> **About this unit:** This is unit 20 of 20, the last unit of **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed how to [optimize a semantic model for Copilot](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-model-for-copilot/). This unit applies the course to a concrete data source: Business Central telemetry from Azure Application Insights.

## How the pieces fit together

Business Central "emits telemetry data for various activities and operations on environments and apps/extensions" [1]. That data goes to Azure Application Insights, works for online and on-premises, and lands in the `traces` and `pageViews` tables, which you query with Kusto Query Language (KQL) [1]. With a workspace-based resource, the same data sits in a Log Analytics workspace as `AppTraces` and `AppPageViews` [8].

| Layer | What it is | Who sets it up |
|---|---|---|
| Business Central environment | Sends environment telemetry once a connection string is set | Business Central admin [3] |
| Extension (`app.json`) | Sends extension telemetry to the publisher's resource | Extension publisher [7] |
| Application Insights (workspace-based) | Stores the events; billed for ingestion and retention | Azure admin [1][5] |
| Power BI telemetry apps | Four ready-made reports on top of the data | Report author or partner [2] |
| Your own Power BI report | Built from exported KQL queries | Report author [9] |
| Alerts | Azure Monitor alerts, Logic Apps, Power Automate | Admin [6] |

The video in this unit, an admin walkthrough, follows the same path: enable telemetry, pick the right app, find the Application ID in Azure, switch from sample data to live data, then read the four reports. Its core steps match Microsoft's current documentation. A few details have aged, and we flag them in the sections below.

## Before you start: prerequisites checklist

- [ ] An Azure subscription and a workspace-based Application Insights resource. Classic Application Insights resources are retired [5].
- [ ] The resource can live in any Azure tenant your organization can access, for example the partner's tenant [3].
- [ ] Rights to change the environment in the Business Central admin center. Enabling telemetry restarts the environment [3].
- [ ] A Power BI Pro license for everyone who installs the apps [2]. Power BI Pro lists at $14 per user per month, paid yearly, as of December 2026 [10].
- [ ] Read access to the Application Insights resource for the person who connects the app. The FAQ names the **Reader** role on the resource, and possibly on its resource group [4].
- [ ] A decision on partitioning: one resource per customer or one for many (see below).

### One resource or many?

Microsoft's FAQ describes the trade-off. A one-to-one relationship between customers (or apps) and resources lets you share the Power BI app with a customer "without having to fear that one customer can see data from another customer", and it separates cost per customer [4]. The downside is more Azure resources to manage, including cross-customer alerting [4]. Microsoft also recommends separating per-environment telemetry from per-app telemetry into separate resources [4].

For report authors, this decision sets the security boundary of every report later. The Power BI apps read one Application Insights resource. Filters in the app are not a security boundary. If two customers share one resource and you share the app, both see both.

## Step 1: Send telemetry to Application Insights

### Environment telemetry (Business Central online)

1. In the Azure portal, open the Application Insights resource and copy the **Connection String** from the **Overview** page [3].
2. In the Business Central admin center, select **Environments** and open the environment [3].
3. In the **Telemetry** field, select **Define** (or **Modify**). In the **Logging telemetry** pane, turn on **Enable telemetry** and paste the connection string into **Azure Application Insights Connection String** [3].
4. Select **Save**. The environment restarts automatically, so plan this outside working hours [3].

You can also set it through the admin center API [3]. For on-premises, set the `ApplicationInsightsConnectionString` server setting for single-tenant instances, or pass the connection string when you mount a tenant in multitenant setups [3].

Versions matter. For Business Central 2020 release wave 2 (version 17) or earlier, you use the instrumentation key; for later versions, Microsoft recommends the connection string [3]. Technical support for instrumentation-key-based ingestion ended on March 31, 2025 [3]. The video calls the instrumentation key "outdated", which is correct in spirit: data still arrives, but Microsoft no longer supports that method [3].

### Extension telemetry (publishers)

Extension publishers add the connection string to `app.json` with the `applicationInsightsConnectionString` property (runtime 7.2 and later) [7]. The platform then sends eligible events such as page views, incoming API requests, report runs, error dialogs and threshold-based performance events to the publisher's resource [7]. For your own feature events, Microsoft points to the Feature Telemetry module in the System Application and to `Session.LogMessage` for custom events [7].

### Assign telemetry IDs to users

To follow a single user's events later, each user needs a **Telemetry ID** on the **User Card** in Business Central. Microsoft recommends assigning one to all users so that past situations can be investigated [3]. This matters for privacy too, as discussed below.

### Check that data arrives

If nothing arrives, Microsoft lists the usual causes: wrong connection string, telemetry enabled on the wrong environment, and for on-premises, blocked network traffic, blocked DNS or a server instance that was not restarted [3]. A simple check is to open **Logs** on the Application Insights resource and run `traces | take 10`.

## Step 2: Choose the right Power BI app

Both apps look almost identical. Pick by question, not by name.

| | Dynamics 365 Business Central Usage | Dynamics 365 Business Central App Usage |
|---|---|---|
| Telemetry level | Environment telemetry | App/extension telemetry (defined in `app.json`) |
| Typical user | Admin, partner project manager, supporter | Extension publisher, product owner |
| Install link | aka.ms/bctelemetryreport | aka.ms/bctelemetry-isv-app |
| Extra filter parameter | include list of environments | include list of apps |
| Reports | Usage, Errors, Performance, Administration | Usage, Errors, Performance, Administration |

Sources: [2] for all rows. The environment app has been generally available since October 1, 2022 [11]. Both apps are free and open source and require Power BI Pro licenses to install [2]. The video says Pro is needed for live data and that sample data works without it. Microsoft's page states Pro as an install requirement [2], so plan for Pro either way.

You can install an app more than once. Select **Get it now** again and choose **Install another copy of the app into a new workspace** [2]. That is the clean way to keep one copy per customer resource.

## Step 3: Install and connect

### Install

1. Open the install link and select **Get it now**. Sign in with your Power BI account if asked [2].
2. Follow the steps. The app appears under **Apps** in Power BI, and a workspace with the same name is created for configuration [2].
3. Open the app. It shows sample data by default, which is meant for demos without showing real customer data [2].

### Find the Application ID (not the key)

This is where most setups fail, and the video spends a whole chapter on it for good reason. Three values look alike:

| Value | Where in Azure | Used by | Purpose |
|---|---|---|---|
| Connection string | Application Insights > **Overview** | Business Central | Write telemetry [3] |
| Instrumentation key | Application Insights > **Overview** (part of the connection string) | Older Business Central versions | Write telemetry (legacy) [3] |
| Application ID | Application Insights > **API Access** | Power BI telemetry apps | Read telemetry [2] |

Steps from Microsoft's page [2]:

1. Sign in to the Azure portal.
2. Open the Application Insights resource and select **API Access**.
3. Copy **Application ID**.

### Connect

1. In Power BI, open the app and select **Connect your data** [2].
2. Paste the ID into **Application Insights application id** and choose a **Lookback period** in days [2].
3. Select **Next**, then **Sign in and connect** and sign in with an account that can read the Application Insights resource [2].
4. Keep **Authentication method** set to **OAuth2** [2].

If you see *The OAuth authentication method isn't supported for this data source*, Microsoft says to check the application ID, because that is usually the root cause [2].

**Outdated in the video:** the video suggests an API key as an alternative for cross-tenant access. Microsoft's current app page does not mention API keys and tells you to keep OAuth2 [2]. Microsoft documents Microsoft Entra ID authentication for the Application Insights query API [12], and API keys for querying Application Insights are being retired; the Azure update now gives March 31, 2027 [13]. If the resource sits in another tenant, solve access with a guest account or delegated access to that tenant, not with API keys.

## Step 4: Configure parameters and refresh

After the first connection, change settings in the app's workspace: next to the semantic model, select **More options (...)** > **Settings** > **Parameters** [2].

| Parameter | Required | What it does |
|---|---|---|
| Application Insights Application ID | Yes | Selects the resource to query. It does not change where Business Central sends telemetry [2] |
| Lookback period | Yes | Number of days back to load [2] |
| Microsoft Entra tenant mapping | No | Maps tenant IDs to customer names in JSON [2] |
| Timezone | No | Shifts hour-of-day visuals from UTC to your zone [2] |
| Refresh | No (under **Advanced**) | Default is a nightly refresh around midnight [2] |
| Environment include list | No (Usage app) | Load only listed environments [2] |
| App include list | No (App Usage app) | Load only listed app IDs [2] |

The tenant mapping format from Microsoft's page [2]:

```json
{"map":[{ "AAD tenant id":"aaaabbbb-0000-cccc-1111-dddd2222eeee" , "Domain":"Contoso 1" },{ "AAD tenant id":"bbbbcccc-1111-dddd-2222-eeee3333ffff" , "Domain":"Contoso 2"}]}
```

After any change, refresh the semantic model with **Refresh now** or a scheduled refresh [2].

Three rules worth writing on a sticky note, all from Microsoft's page [2]:

- Once connected, the app cannot switch back to sample data. Install a new copy for demos.
- If you turn off scheduled refresh and go back to the app, it removes the Application ID and you must enter it again.
- Business Central emits telemetry in UTC. Without a timezone, a peak at 17:00 local time may show up at a different hour.

**Choosing the lookback.** The video suggests three days for quick triage and 30 days for adoption trends, and warns that long windows slow the refresh. That is sensible practice, not a Microsoft rule.

## The four reports and what each answers

### Usage report

A "multiperspective view into how Business Central is being used" [2]. Pages: Sessions, Clients, Locations, Page views, Reports, Feature usage, Integrations and Connectors, and Deprecated features [2]. The Deprecated features page shows whether online environments still use features such as basic authentication for integrations [2].

Use it for adoption questions. Microsoft suggests project managers track user acceptance testing through Page views, Reports and Feature usage, and notes that "lack of data typically means lack of usage" [2].

### Errors report

Pages for user errors, integration errors and system errors [2]. Microsoft's scenarios point to **Login Errors** when users cannot sign in, and to **Error Dialogs**, **Permission Errors** and **Feature Errors** when users report many errors; you can filter by extension publisher to see which code path an error comes from [2]. For go-lives, Microsoft suggests driving errors to zero before go-live and watching the dashboard in the first weeks after [2].

### Performance report

The most technical report and the one with fixed thresholds [2]:

| Page | Threshold or content |
|---|---|
| Long Running SQL Queries | SQL queries longer than 750 milliseconds, with calling extension, codeunit and AL call stack |
| Database lock timeouts | queries that waited for a lock longer than 15 seconds |
| Long Running AL methods | AL methods longer than 10,000 milliseconds |
| OnCompanyOpen | timings of the trigger that runs on every new session |
| Page views, Reports | timings by client type and report engine (Word, RDLC, processing only) |
| Web service calls | incoming and outgoing calls, type (SOAP, OData, API), HTTP status |
| Job Queue, Configuration packages, App Updates | timings of background work and updates |

For locking problems, Microsoft combines three pages: **Database Deadlocks** in the Errors report, **Database Lock Timeouts** in the Performance report, and **Long running SQL queries** filtered on `UPDLOCK` [2].

The video tells a story about deadlocks tied to a replication counter update that a single setting fixed. We could not verify that case in Microsoft's documentation. Take it as an example of the method (find a pattern, link it to a process), not as a fix to apply.

### Administration report

The change log of your environments [2]: Inventory, Update Planning, All changes, Environment Changes, Company Changes, Extension Changes, Index Changes, Field Changes (from field monitoring) and Retention Policy. Microsoft's classic scenario is a customer who says "something changed since Friday of last week": open **All changes**, filter to that Friday, and look for lifecycle events that explain the change [2].

## Troubleshooting: empty or partial reports

Work through this list in order. Items 1 to 4 come from the video and Microsoft's page; items 5 to 8 from Microsoft's troubleshooting section [2][3].

1. **Application ID, not the instrumentation key**, pasted without spaces [2].
2. **OAuth2** as authentication method [2].
3. **Read access** to the resource, and the right tenant [4].
4. **Refresh** after every parameter change [2].
5. **Global filters** in the report: clear them [2].
6. **Filters in the app definition** (include lists): check them [2].
7. **Business Central data** only: the apps only work on Business Central telemetry [2].
8. **One page empty, others fine:** use the **Analyze further with KQL** visual at the bottom of the page, copy its KQL and run it in a KQL client. An empty result means checking the time range, the filters and the telemetry configuration [2].

If the Application Insights resource itself has no data, go back to step 1 and the checks Microsoft lists for telemetry setup [3].

## Beyond the template app: build your own report from KQL

A report author usually needs more than the template apps: a KPI for one process, a service desk page, a view combined with business data. The video ends with this tip, and it is where the [course](https://www.m365.fm/learn/course/power-bi-reporting-professional/) skills come in.

### Export a KQL query to Power BI

In the Azure portal, open the Log Analytics workspace, select **Logs**, write and run a KQL query, then select **Export** and one of two Power BI options [9]:

| Option | What you get | Permission needed |
|---|---|---|
| **Power BI (as an M query)** | a .txt file with an M script; open it in Power BI Desktop as a data source | read on the workspace, for example Log Analytics Reader [9] |
| **Power BI (new Dataset)** | a semantic model created directly in the Power BI service | write on the workspace, for example Log Analytics Contributor [9] |

Exports are subject to the Log Analytics Query API limits; if results exceed them, only partial results are exported [9]. Aggregate in KQL before you export instead of pulling raw events. For larger histories, Microsoft names incremental refresh as an option, which needs a datetime column in the result [9]. Dataflows are another option when several models share the same telemetry preparation [9]; see [unit 3 on dataflows](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-dataflows/).

### Table names change with the endpoint

In Application Insights you query `traces` and `pageViews`. In the linked Log Analytics workspace, the tables are `AppTraces` and `AppPageViews` [8], and Microsoft's alerting page adds that `timestamp` becomes `TimeGenerated` and `customDimensions` becomes `Properties` [6]. A query copied from a blog post fails silently if it uses the wrong names for the place you run it.

### A starter query

Microsoft's KQL article shows how to compute the start time of long running SQL queries (event `RT0005`) [8]:

```kql
traces
| where timestamp > ago(30d)
| where customDimensions.eventId == 'RT0005'
| extend executionTime = totimespan(customDimensions.executionTime)
| extend executionTimeInMS = executionTime / 1ms
| project start_time = timestamp - executionTime, executionTimeInMS, end_time = timestamp
```

For a Power BI model, add a `summarize` by day and extension before export, and convert time zones with `datetime_utc_to_local()`, which Microsoft shows in the same article [8]. Then model it like any other source: a date table, explicit measures such as `[Slow Queries]` and `[Avg Duration ms]`, and clear descriptions. The rules from [unit 6 on the star schema](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-star-schema/) and [unit 8 on DAX](https://www.m365.fm/learn/course/power-bi-reporting-professional/dax-for-beginners/) apply unchanged.

## Share, track and alert

**Sharing.** You can share the app's workspace with a coworker or customer, or send them the app URL so it appears under **Apps** [2]. Microsoft suggests sharing with customers so that status meetings are based on data [2]. Check the partitioning decision first. Viewers need a Pro license too, unless the workspace runs on F64 or larger capacity (see [unit 14](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/)).

**Tracking goals.** Microsoft suggests Power BI goals for project managers, product owners and functional consultants: create a scorecard, connect goals to the telemetry report and define status rules [6]. Notifications on telemetry queries are a job for Azure Monitor alerts, Logic Apps or Power Automate [6]. For data alerts on report visuals, see [unit 17 on data alerts](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-data-alerts/).

**Alerts in Azure.** An alert needs a KQL query and a run frequency; Microsoft recommends a time filter such as `| where timestamp > ago(1h)` in the query [6]. Create it under **Alerts** > **Create** > **Alert rule** with **Custom log search** on the Application Insights resource [6]. Microsoft notes that its older Logic Apps samples use the deprecated Application Insights connector with API-key authentication; for new workflows it recommends the Azure Monitor Logs connector with Microsoft Entra authentication [6].

## Cost, retention and privacy (as of December 2026)

**Cost.** Application Insights is billed by ingestion volume and retention [1][5]. One event is typically 2 to 10 KB; at 10 KB per event, 1 GB is about 100,000 events [5]. Microsoft quotes a partner who spends on average 7.3 USD per customer per month, up to 178 USD for large customers without cost controls [5]. Non-interactive sessions such as web service calls and background sessions generate the most data [5].

Cost controls Microsoft lists [5]:

- Sampling or data collection rules (DCR) to filter events before ingestion. DCRs are defined on the linked Log Analytics workspace, for the `AppTraces` and `AppPageViews` tables.
- A daily cap as a safeguard, plus an alert when it is reached. A daily cap "isn't a precise spending limit": ingestion can exceed it, and when it stops collection, monitoring and alerts can miss events.
- Retention settings on the workspace and its tables.

**Retention.** You configure retention in the linked Log Analytics workspace: analytics retention up to two years and total retention up to 12 years [4]. Your Power BI lookback cannot show more than what is retained.

**Privacy.** The video says telemetry captures behavioral signals, not customer data or invoices. Microsoft's FAQ is more careful: telemetry includes tenant identifiers, configuration data and usage data, some events carry a pseudonymous `user_Id` that an admin can associate with a user, and telemetry "doesn't by itself guarantee compliance with privacy laws" [4]. Review custom telemetry from extensions too [4]. When a partner relationship ends, remove the key from the customer's environment and change user telemetry IDs [3].

## Worked example: a go-live with telemetry

**Situation.** A partner takes a customer live on Business Central online. The partner hosts one Application Insights resource per customer in its own Azure tenant.

**Week minus 4.** The admin adds the connection string in the admin center during a maintenance window (the environment restarts) and assigns telemetry IDs to all users [3]. The partner installs a fresh copy of the Usage app, connects it with the Application ID, sets a 30-day lookback, the customer's time zone and a tenant mapping with the customer's name [2].

**Week minus 2.** During user acceptance testing, the project manager checks Page views and Feature usage each morning. Two key users have never opened the purchase pages. Lack of data means lack of usage [2], so their training is moved up.

**Go-live week.** The Errors report shows a cluster of permission errors on one page. The supporter filters by extension publisher, finds a missing permission set in the partner's extension and fixes it before the help desk gets a second call [2].

**Week plus 3.** The customer reports that posting "got slow since Friday". The Administration report shows an extension update on Thursday night; the Performance report shows long running SQL queries from that extension since Friday [2]. The partner rolls back the update.

**Report author's addition.** The customer's controller wants a single page: open sessions per day, error count and slow queries next to posted documents. The author exports a summarized KQL query as an M query [9], combines it with a Business Central sales table, and publishes a small model with explicit measures.

The example is illustrative and shows the order of work.

## Common mistakes

| Mistake | Effect | Better |
|---|---|---|
| Pasting the instrumentation key into Power BI | OAuth error or no data | use the Application ID from **API Access** [2] |
| Expecting sample data back after connecting | impossible | install a second copy [2] |
| Turning off scheduled refresh | Application ID removed | keep refresh on, adjust frequency [2] |
| One resource for many customers, then sharing the app | customers see each other's data | one resource per customer if you share [4] |
| Reading hour-of-day charts without a timezone | peaks at the wrong hour | set the timezone parameter [2] |
| No cost controls | surprise bills from background sessions | DCR, sampling, daily cap plus alert [5] |
| Exporting raw events to Power BI | partial exports, slow refresh | summarize in KQL first [9] |

## Limits and licensing (as of December 2026)

- **Apps:** free and open source; Power BI Pro required to install [2]; Pro lists at $14 per user per month paid yearly [10].
- **Data:** the apps only work on Business Central telemetry [2].
- **Versions:** Application Insights instrumentation exists from Business Central version 15.0; Microsoft does not plan to backport it further [4]. Extension telemetry with a connection string needs runtime 7.2 or later [7].
- **On-premises:** supported, but a few events are not emitted on-premises [4].
- **Azure costs:** by ingestion and retention, prices by region [5].
- **Query access:** Microsoft Entra ID authentication for the Application Insights query endpoint [12].

## FAQ

### Is the Business Central telemetry app in Power BI free?

The two apps are free and open source, but Microsoft requires Power BI Pro licenses to install them [2]. Application Insights in Azure is billed separately by ingestion and retention [1][5].

### Where do I find the Application ID for the Business Central Power BI app?

In the Azure portal, open the Application Insights resource, select **API Access** and copy **Application ID** [2]. It is not the instrumentation key or the connection string.

### Why is my Business Central telemetry report empty?

Check the Application ID, OAuth2, read access and tenant, then refresh. If it still stays empty, clear global filters and include lists, and confirm the resource holds Business Central data [2][4].

### What is the difference between the Business Central Usage and App Usage apps?

Usage reads environment telemetry; App Usage reads extension telemetry defined in `app.json`. Both have the same four reports [2].

### Can I build my own Power BI report on Business Central telemetry?

Yes. Write a KQL query in Log Analytics and export it as an M query for Power BI Desktop or as a new dataset in the service [9]. Use `AppTraces` and `AppPageViews` when you query the workspace [8].

### How much does Business Central telemetry cost?

It depends on volume and region. Microsoft cites one partner at 7.3 USD per customer per month on average and up to 178 USD for large customers without cost controls [5].

### How long is Business Central telemetry kept?

As long as the retention you configure on the linked Log Analytics workspace: up to two years of analytics retention and up to 12 years total [4].

## Conclusion and next steps

Business Central already produces the signals. The work is to send them to a well-partitioned Application Insights resource, connect the right Power BI app with the Application ID, and read the four reports by question: Usage for adoption, Errors for triage, Performance for slowdowns, Administration for "what changed". When the template apps stop being enough, export summarized KQL to Power BI and model it like any other source, with everything this course taught about Power Query, star schemas, DAX and sharing.

This is the last unit of the course. Next steps:

1. Set up the Usage app on one environment and run the troubleshooting checklist once, even if it works.
2. Add cost controls before you add customers.
3. Build one small custom report from an exported KQL query.
4. Go back to the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/), review the units where you felt least sure, and take the final test to earn your certificate from M365.FM.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, Power BI and Microsoft Fabric.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Business Central and Azure Monitor pages were read from their Microsoft Learn source files on GitHub (MicrosoftDocs/dynamics365smb-devitpro-pb and MicrosoftDocs/azure-monitor-docs) because learn.microsoft.com blocks curl; other pages via WebFetch. Dates are the `ms.date` values of the source files.

1. Monitoring and analyzing telemetry (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/telemetry-overview (S)
2. Analyze and monitor telemetry with Power BI (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/telemetry-power-bi-app (S)
3. Turn environment telemetry on or off (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/telemetry-enable-application-insights (S)
4. Telemetry FAQ (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/telemetry-faq (S)
5. Control telemetry costs (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/telemetry-control-cost (S)
6. Alert on telemetry, including "Track telemetry with Power BI goals" (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/telemetry-alert (S)
7. Set up telemetry in an extension (ms.date October 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-application-insights-for-extensions (S)
8. Analyze and monitor telemetry with KQL (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/telemetry-analyze-with-kql (S)
9. Integrate Log Analytics with Power BI (ms.date May 8, 2026). Microsoft Learn (Azure Monitor). https://learn.microsoft.com/en-us/azure/azure-monitor/logs/log-powerbi (S)
10. Power BI pricing. Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-bi/pricing (S)
11. Use Power BI app on telemetry for insights into environments (2022 release wave 2, archived; GA October 1, 2022). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365-release-plan/2022wave2/smb/dynamics365-business-central/tenant-admins-get-power-bi-reports-telemetry-one-click-installation (S)
12. Query Application Insights using Microsoft Entra authentication (last updated September 29, 2026; read in a localized copy). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-azure-ad-api (S)
13. Transition to Microsoft Entra ID to query data from Azure Monitor Application Insights (Azure update; retirement date extended to March 31, 2027). Azure Updates, mirrored at mc.merill.net. https://mc.merill.net/message/AZ-transition-to-azure-ad-to-query-data-from-azure-monitor-application-insights-by-31-march-2026 (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Marketplace listing "microsoftdynsmb.bc_telemetry_pbi_app_isv_version", GitHub source file telemetry-power-bi-app.md.

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 20 "Telemetry reports for Business Central" (last unit). Video: Ql6oua-1_d4 (no English summary in video_seo; German transcript read in full). Title not available in `data/course_videos.json`; the article refers to "the video in this unit".
- No overlapping Fabric article. No next-unit link; conclusion points to the course page and final test.
- Flagged video statements: API key as cross-tenant alternative (current page says keep OAuth2 [2]; query API requires Entra ID [12]); Pro "for live data" (Microsoft: Pro required to install [2]); "telemetry is not spying, no customer data" (FAQ: can be linked to users, no compliance guarantee [4]); replication counter deadlock case (not verified, presented as an example of method only); lookback 3 vs 30 days (presented as practice, not a Microsoft rule).
- Our recommendation, not from a source: the partitioning-as-security note, the troubleshooting order, the Logs `traces | take 10` check, summarize-before-export advice, guest access instead of API keys, the worked example (illustrative), the common mistakes table.
- Volatile: Power BI Pro price, Azure Monitor pricing, partner cost example, retention limits, app names and install links.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of Ql6oua-1_d4 and 12 sources opened today (10 Microsoft Learn, 1 microsoft.com pricing page, 1 archived release plan). No pre-written source article existed for this course.
- Business Central and Azure Monitor pages read from raw GitHub source files (curl), Power BI pricing, release plan and Entra query pages via WebFetch.
- Internal links: course page (3x), unit 19 (previous), units 3, 6, 8, 17; entity mirko-peters. No next link (last unit).
- Word count (`wc -w`, H1 to end of conclusion): 4,557.
- Parser check passed.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Re-read [2], [3], [4], [5] (GitHub source files, ms.date November 17, 2026) and [10], [12]. Confirmed: both apps free and open source but Power BI Pro required to install [2]; Application ID from API Access; keep OAuth2 and the OAuth error hint [2]; sample data, another copy, refresh rules, thresholds 750 ms, 15 s, 10,000 ms [2]; instrumentation key support ended March 31, 2025 and restart on enable [3]; Reader role, retention two/12 years, privacy wording [4]; cost figures 7.3 and 178 USD, daily cap, DCR [5]; Pro $14 per user per month paid yearly [10].
- Entra ID: [12] documents Entra authentication for the query API but does not say API keys are gone. Reworded and added [13]: API keys for querying Application Insights are being retired, date extended to March 31, 2027 (Azure update, third-party mirror).
- Word count: 4,570. Parser check passed.

### Round B: critic/SEO/expert 2026-12-08

- Added under Sharing: viewers of the app also need Pro unless the workspace is on F64 or larger capacity, with a link to unit 14.
- Checked: Power BI goals still documented as current (Learn "Get started with metrics in Power BI", last updated March 5, 2026); no next link, conclusion points to course page and final test; course page linked three times; meta lengths OK.
- No overlapping Fabric article; no repetition with units 18 and 19.
- Word count (`wc -w`, H1 to end of conclusion): 4,588. Parser check passed. No em dashes, exam codes, certification names or YouTube links.
