# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Monitor vs Log Analytics: Logs, KQL, Alerts, Cost (55 characters) |
| Meta description | How Azure Monitor and Log Analytics fit together: metrics vs logs, workspaces, KQL, alerts, table plans, retention and how to keep the bill under control. (154 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-monitor-log-analytics/` |
| Main keyword | Azure Monitor vs Log Analytics |
| Search intent | Informational with a practical follow-up: "What is the difference between Azure Monitor and Log Analytics, how do I set them up, and how do I keep monitoring costs under control?" Audience: Azure administrators who run VMs and platform services and inherit a workspace or have to build one |
| Secondary keywords | Log Analytics workspace, Azure Monitor metrics vs logs, KQL queries Azure, Azure Monitor alerts, action groups, Azure Monitor Agent, data collection rules, Log Analytics table plans, Basic vs Auxiliary logs, Log Analytics retention, Log Analytics daily cap, commitment tiers |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,574 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Azure Monitor vs Log Analytics explained". Page one is dominated by an old Microsoft Tech Community thread ("Difference between Log Analytics and Monitor", 2020) with several reply pages, a DZone article "Azure Monitor and Azure Log Analytics: when to use", Microsoft Learn's "Azure Monitor Logs overview" and "Log Analytics overview", and an Altaro blog post.

| Page | Strengths | Gaps |
|---|---|---|
| Tech Community thread (2020) | answers the naming confusion in one sentence | six years old, still talks about the Log Analytics agent, no table plans, no cost model |
| DZone "when to use" | simple comparison | outdated product names, no alerts, no retention, no cost control |
| Microsoft Learn "Azure Monitor Logs overview" (September 2, 2026) | current feature table for Analytics, Basic and Auxiliary plans | reference style, no order of work, no worked example, no decision help |
| Altaro blog | hands-on screenshots | predates data collection rules and the agent retirement |

**Gaps this article fills:** Most results still answer "Azure Monitor or Log Analytics?" as if they were two products. This article explains that Log Analytics is the log half of Azure Monitor, then gives an admin the current picture as of December 2026: the Azure Monitor Agent with data collection rules (the old agent is gone), the three table plans and what you lose with each, retention up to 12 years, alert types and action groups, and a cost control checklist with a worked example. Backup monitoring, Update Manager and Azure Arc onboarding have their own units in this course and are only linked.

---

# Azure Monitor vs Log Analytics: Metrics, Logs, KQL, Alerts and Costs

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Azure Monitor is Microsoft's monitoring service for Azure, hybrid and multicloud resources. Log Analytics is not a separate product: it is the log part of Azure Monitor. Logs and traces land in a Log Analytics workspace and you query them with KQL; Prometheus and OpenTelemetry metrics land in a separate Azure Monitor workspace [1]. You pay mainly for the log data you ingest and keep, so table plans, retention and filtering decide your bill [2][5].

> **Key takeaways**
> - "Azure Monitor vs Log Analytics" is a false choice. Azure Monitor is the platform; Log Analytics is the tool and the workspace for its logs [1][9].
> - Metrics tell you that something is wrong. Logs tell you why. Platform metrics come with every Azure resource; logs need a destination and cost money [1][5].
> - The Log Analytics agent was retired on August 31, 2024. After March 2, 2026, its uploads can stop at any time. Use the Azure Monitor Agent with data collection rules [8].
> - Each table has a plan: Analytics, Basic or Auxiliary (also shown as Lake). Cheaper plans lose features such as Insights, and Auxiliary tables cannot drive alerts [2][3].
> - Analytics retention is 30 days by default and up to two years; total retention goes up to 12 years [4].
> - A daily cap stops collection when it is reached. Microsoft says it is a budget safety net, not a way to save money [6].

> **About this unit:** This is unit 19 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit explains how Azure Monitor and Log Analytics work, how to collect the right data, how to alert on it and what it costs. The previous unit covered [Azure Backup](https://www.m365.fm/learn/course/azure-administration-professional/azure-backup-explained/); the next and last unit covers [Azure Migrate and Lighthouse](https://www.m365.fm/learn/course/azure-administration-professional/azure-migrate-lighthouse/).

## Azure Monitor and Log Analytics: what each name means

Microsoft describes Azure Monitor as its "unified observability service for collecting, analyzing, and acting on telemetry from cloud and hybrid environments" [1]. It collects logs and metrics from Azure services, including audit logs from Microsoft Entra ID, and shows them inside each service's portal blade [1]. It also covers virtual machines, Kubernetes clusters and applications through Application Insights, which Microsoft now calls "an OpenTelemetry feature of Azure Monitor" [1].

Behind that sits one data platform with two workspace types [1]:

| Store | What goes in | Query language |
|---|---|---|
| Log Analytics workspace | Logs and traces | Kusto Query Language (KQL) |
| Azure Monitor workspace | Prometheus and OpenTelemetry metrics | PromQL |

Microsoft adds a warning that matters for this search intent: "Despite the similar names, these are separate resource types with different data stores and query languages" [1]. So when someone says "Log Analytics", they mean one of three things: the workspace that stores logs, the query tool in the portal where you write KQL, or the whole log half of Azure Monitor. All three are part of Azure Monitor.

Microsoft Sentinel and Defender for Cloud use Log Analytics workspaces too; a "Microsoft Sentinel workspace" is the same Log Analytics workspace with Sentinel enabled. Microsoft notes that all data in such a workspace is then subject to Sentinel pricing [9]. That one sentence is the reason many teams later split security and operations data into separate workspaces.

The second video in this unit, "What is Log Analytics? A Beginner's Guide to Azure Monitor", calls the workspace a filing cabinet: a single failed sign-in means nothing, while 10,000 failed sign-ins in one hour, sorted by country, are a story. Logs are only useful when they sit in one place and someone queries them.

## Metrics vs logs: two kinds of data

Azure Monitor handles two main kinds of monitoring data, and most design decisions follow from the difference.

| | Metrics | Logs |
|---|---|---|
| Shape | Numbers sampled at regular intervals | Records with a timestamp and many columns |
| Examples | CPU percentage, disk reads per second, available memory | VM restarted by whom, error code of an app, sign-in from which country |
| Arrival | Near real time | Minutes after the event |
| Where they live | Platform metrics store; Prometheus and OpenTelemetry metrics in an Azure Monitor workspace | Log Analytics workspace [1] |
| Typical use | Dashboards, fast alerts, autoscale | Troubleshooting, investigations, correlation, audit |
| Cost driver | Mostly free for platform metrics | Ingestion and retention per GB [5] |

The first video, "Azure Monitor Explained: Metrics, Logs, Alerts and Costs", uses a car: the check engine light is the metric, the mechanic's report is the log. You need both.

Autoscale is part of the metric side. Microsoft lists it as an Azure Monitor feature that adds and removes resources based on metrics, schedules or both [1]. Unit 8 on [VM Scale Sets](https://www.m365.fm/learn/course/azure-administration-professional/azure-vm-scale-sets/) shows autoscale rules in practice.

## Where the data comes from

Data reaches Azure Monitor on several paths. Knowing them prevents the most common gap: a dashboard that is empty because nobody connected the source.

1. **Platform metrics.** Every Azure resource emits them without setup. You see them in metrics explorer right after you create the resource.
2. **Activity log.** Subscription level events, such as who created, changed or deleted a resource. The AzureActivity table is one of the tables that are free of ingestion charges when you send it to a workspace [5].
3. **Resource logs through diagnostic settings.** Most services write detailed logs only when you create a diagnostic setting that sends them to a workspace, a storage account or an event hub.
4. **Guest data from VMs and servers.** The Azure Monitor Agent (AMA) collects event logs, syslog and performance counters inside the operating system "according to your data collection rules" [1]. With Azure Arc, the same agent runs on servers outside Azure. Unit 11 on [Azure Arc and Azure Local](https://www.m365.fm/learn/course/azure-administration-professional/azure-arc-azure-local/) covers that onboarding.
5. **Applications.** Application Insights collects requests, dependencies and exceptions, based on OpenTelemetry [1].
6. **Custom sources.** The Logs ingestion API sends data from your own code, using data collection rules and OAuth [9].

### The agent change you cannot ignore

The old Log Analytics agent (also known as MMA or OMS agent) was retired on August 31, 2024. Microsoft's migration page states that its cloud ingestion services are being shut down and that "after March 2, 2026, data upload from the Log Analytics agent can stop at any time without further notice" [8]. The only exception is an agent connected only to an on-premises System Center Operations Manager installation [8]. If you find a server that still reports through the old agent, treat it as unmonitored. The first video says the backend was switched off on March 2, 2026. Microsoft's wording is softer (uploads "can stop at any time"), but the practical advice is the same.

### Data collection rules

A data collection rule (DCR) says what to collect, how to shape it and which table it goes to. You write it once and associate it with many machines. The ingestion pipeline can filter, transform and route data before it is stored, "to optimize costs, analytics capabilities, and query performance" [2]. The transformation uses KQL. This is the strongest cost lever you have, and we come back to it in the cost section.

## The Log Analytics workspace and its tables

A Log Analytics workspace is "a data store into which you can collect any type of log data from all of your Azure and non-Azure resources and applications" [9]. Inside it, data sits in tables. Azure creates the tables it needs automatically; you create custom tables for data from non-Azure sources [9]. Every record has a timestamp, so every query can be limited to a time range.

### One workspace or several?

Microsoft says you can use a single workspace for all your data collection, and that you may create more for regulatory or compliance needs (data location), split billing or resilience [9]. A practical rule for administrators:

- **Start with one workspace per real boundary.** Production and a sandbox are reasonable; one per resource group is not.
- **Split when data residency, billing owners or Sentinel pricing force you to.** If Sentinel is enabled, all data in that workspace is subject to Sentinel pricing [9].
- **Keep the region close to the resources** you monitor, and note that the Auxiliary plan is not available in every region where Log Analytics exists (Qatar Central is the exception Microsoft names) [2].

Access works through Azure RBAC on the workspace or on individual tables. Viewing a table's plan needs Log Analytics Reader permissions; changing it needs Log Analytics Contributor permissions, for example [3]. Unit 2 on [Azure RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-rbac-explained/) explains scopes and role assignments.

## Table plans: Analytics, Basic and Auxiliary

Each table has a plan. The plan decides cost, query speed, features and retention. This is the most important cost decision in Log Analytics, and the one most admins never touch because all Azure tables start on Analytics [3].

| Feature | Analytics | Basic | Auxiliary / Lake |
|---|---|---|---|
| Best for | High-value data for continuous monitoring, real-time detection, performance analytics | Medium-touch data for troubleshooting and incident response | Low-touch data such as verbose logs and audit or compliance data |
| Ingestion cost | Standard | Reduced | Minimal |
| Queries included in price | Yes | No, billed per GB scanned | No, billed per GB scanned |
| Query performance | Optimized | Optimized | Slower, not for real-time analysis |
| Alerts | Yes | Simple log alerts only | No |
| Insights | Yes | No | No |
| Restore, data export rules | Yes | Yes | No |
| Analytics retention | 30 days default (90 for Sentinel and Application Insights), up to 2 years | Not applicable | Not applicable |
| Total retention | Up to 12 years | Up to 12 years | Up to 12 years |

Source: Microsoft's table feature comparison, as of December 2026 [2]. Basic and Auxiliary plans are not available for workspaces in legacy pricing tiers [2].

Rules that save you trouble when you change a plan [3]:

- All tables support Analytics. DCR-based custom tables support all plans. Support for Basic and Auxiliary varies per Azure table.
- Moving a table from Analytics to Auxiliary stops alerts for that table.
- Moving from Analytics to Basic keeps total retention, but data older than 30 days becomes long-term retention.
- Summary rules break if they use resource query scope.
- You can switch a table's plan only once per week.

### Prices: check them yourself

Both videos quote prices. The first says roughly $2.30 per GB for Analytics, $0.50 for Basic and $0.05 for Auxiliary; the second gives similar figures and about $0.10 per GB per month for keeping Analytics data queryable beyond the included period and about $0.02 for long-term retention. The Azure Retail Prices API confirms these East US list prices as of December 2026 [11]:

| Meter (East US, pay-as-you-go) | List price |
|---|---|
| Analytics Logs ingestion | 2.30 USD per GB, first 5 GB per month free |
| Basic Logs ingestion | 0.50 USD per GB |
| Auxiliary Logs ingestion | 0.05 USD per GB |
| Analytics retention beyond the included period | 0.10 USD per GB per month |
| Long-term retention (Data Archive meter) | 0.02 USD per GB per month |
| Search jobs | 0.005 USD per GB scanned |

Prices differ by region and agreement, so check the pricing calculator before you budget [10]. The relative order matches Microsoft's table comparison: Analytics standard, Basic reduced, Auxiliary minimal [2].

## Retention: how long data stays

Microsoft uses three terms [4]:

- **Analytics retention:** data is available for real-time queries, alerts and dashboards. Default 30 days; some tables, such as Sentinel and Application Insights tables, default to 90 days. You can extend it to two years.
- **Long-term retention:** a low-cost state after analytics retention ends. Analytics and Basic data is retrieved with a search job, which copies the matching records into a new table you can query. Auxiliary data stays queryable for its whole retention period.
- **Total retention:** analytics plus long-term retention, up to 12 years per table.

Three details that surprise people [4]:

1. Ingestion includes 31 days of analytics retention. You can lower analytics retention to as little as four days with the API or CLI, but that does not reduce cost.
2. If you shorten total retention, Azure Monitor waits 30 days before it removes the data, so you can undo a mistake.
3. A workspace with 30-day retention might keep data for 31 days. If a privacy policy requires exactly 30 days, set the `immediatePurgeDataOn30Days` property.

The first video says that you "get 90 days of log retention for free". That is outdated or at least misleading for a normal workspace: the default and the included period are about 30 to 31 days, and 90 days applies to Sentinel and Application Insights tables [2][4]. The second video's numbers (31 days, 90 with Sentinel, up to 12 years) match the documentation.

Set retention per table. A sign-in table might need a year; a chatty debug table a week. Decide before you need the data.

## KQL: asking questions of your logs

Kusto Query Language (KQL) reads like a list of steps separated by a pipe symbol. Each step takes the result of the previous one. You will use the same language in Microsoft Sentinel and Defender advanced hunting, so the effort pays off more than once.

Three queries an administrator can run on day one. Adjust table and column names to your workspace.

**Which machines stopped sending a heartbeat in the last 15 minutes?**

```kusto
Heartbeat
| summarize LastSeen = max(TimeGenerated) by Computer
| where LastSeen < ago(15m)
| sort by LastSeen asc
```

**Who deleted resources in the last seven days?**

```kusto
AzureActivity
| where TimeGenerated > ago(7d)
| where OperationNameValue endswith "DELETE"
| where ActivityStatusValue == "Success"
| project TimeGenerated, Caller, ResourceGroup, _ResourceId
```

**Which tables drive my bill?**

```kusto
Usage
| where TimeGenerated > ago(30d)
| where IsBillable == true
| summarize BillableGB = sum(Quantity) / 1000 by DataType
| sort by BillableGB desc
```

The Usage table reports volume in MB, which is why the last query divides by 1,000. Heartbeat, AzureActivity, Usage and Operation are themselves free of ingestion charges [5].

Tips for faster and cheaper queries:

- Start with the right table and filter on time first. Searching everything at once is slow.
- Use `project` to keep only the columns you need.
- Remember that queries on Basic and Auxiliary tables are billed per GB scanned. Data in Analytics tables within their analytics retention period isn't included in the billable scan [5].

## Visualize: workbooks, dashboards and Grafana

Azure Monitor offers several ways to look at the data [1][2]:

- **Metrics explorer** for quick charts of platform metrics, with no setup.
- **Workbooks** for interactive reports that combine text, metrics, log queries and parameters. The first video's example is one workbook that shows VM status, app response times and unusual sign-ins on one page.
- **Azure dashboards** for pinned tiles, including query results.
- **Grafana dashboards** and **Power BI** for teams outside the Azure portal. Basic and Auxiliary tables support workbooks and Grafana, but not Azure Monitor dashboards [2].
- **Insights** such as VM insights and container insights, which are prebuilt views. They need Analytics tables [2].

Build one workbook per audience, not per resource.

## Alerts and action groups

An alert rule watches a condition. When the condition is met, the rule fires an alert, which starts an action group [7].

| Alert type | Based on | Good for |
|---|---|---|
| Metric alert | Resource metrics at regular intervals; can use multiple conditions and dynamic thresholds | CPU, memory, disk, response time |
| Log search alert | A KQL query run at a set frequency; dynamic thresholds in preview | Patterns such as failed sign-ins from new countries |
| Simple log search alert | A KQL query evaluated per row | Basic table data, single events |
| Activity log alert | New activity log events, including Service Health and Resource Health | Deletions, service incidents |
| Smart detection | Application Insights anomaly detection | Web app failures and slowdowns |
| Prometheus alert | PromQL rules on managed Prometheus metrics | Kubernetes workloads |

Source: Microsoft's alert type list, as of December 2026 [7]. Query-based metric alerts for Prometheus and OpenTelemetry metrics are in public preview [7].

**Action groups** define the response: notifications such as email, SMS or push, and automation such as webhooks, Logic Apps, Azure Functions or Automation runbooks [7]. **Alert processing rules** change alerts as they fire: they can add or suppress action groups, filter, or apply a schedule, for example to silence alerts during a maintenance window [7].

Alerts can be **stateful** or **stateless**. A stateful alert fires once and stays fired until the condition is resolved, then sends a resolved notification. All activity log alerts are stateless [7].

The first video calls dynamic thresholds new and dates them oddly. They are not new; they are an established option on metric alerts and are in preview for log search alerts [7]. What they do is useful: they learn the normal pattern of a metric, including daily and weekly cycles, and alert only on deviations.

### A starter alert set

- Activity log alert on Service Health for the regions you use.
- Activity log alert on deletion of resource groups and key resources.
- Metric alerts on CPU, available memory and disk for production VMs, with dynamic thresholds where load varies.
- Log search alert on missing heartbeats (the first KQL example above).
- A log search alert on the Operation table when the daily cap warning fires (see below).
- One action group per on-call team, plus one for automation.

## Cost control: how to keep the bill predictable

Azure Monitor has no flat monthly fee. For logs you pay for ingestion, for retention beyond the included period, and for queries on Basic and Auxiliary tables [5]. Creating a workspace costs nothing; sending data does.

### How billing is measured

The billed size is generally smaller than the incoming event. Microsoft says that on average across all event types, the billed size is around 25 percent less than the incoming data for Analytics and Basic logs, and up to 50 percent less for small events [5]. Some tables are free from ingestion charges altogether, including AzureActivity, Heartbeat, Usage and Operation [5].

### Commitment tiers

If you ingest a stable volume, commitment tiers save up to 30 percent compared with pay-as-you-go for Analytics logs, starting at 100 GB per day [5]. Rules [5]:

- They apply only to Analytics ingestion, not to Basic or Auxiliary.
- Each tier has a 31-day commitment period. You can move up during the period, which restarts it, but not down or back to pay-as-you-go until it ends.
- The workspace's **Usage and estimated costs** page shows what you would pay at each tier.

The first video's range of 15 to 30 percent is plausible; Microsoft's documentation states "as much as 30 percent" [5].

### The daily cap

A daily cap stops collection of billable data in Analytics and Basic tables for the rest of a 24-hour period once a limit is reached [6]. Microsoft is blunt about the downside: "once the daily cap is reached, data collection stops", which affects monitoring, alerts and dependent services [6]. More details [6]:

- Daily caps "shouldn't be used as a method to reduce costs, but rather as a preventative measure" against exceeding a budget.
- The cap can't stop exactly at the limit; data above the cap is still billed.
- The reset hour differs per workspace and can't be configured.
- When the cap is reached, an event goes to the Operation table, so you can alert before and when it happens.

### Cost control checklist

1. Run the Usage query above monthly and name an owner for each of the top five tables.
2. Filter noise in the data collection rule. A log line you never query should never be ingested.
3. Move verbose, rarely queried tables to Basic or Auxiliary, after checking that no alert or Insight depends on them [2][3].
4. Set retention per table. Keep compliance data long in cheap long-term retention; keep debug data short.
5. Use sampling in Application Insights for high-traffic apps.
6. Set a daily cap well above normal volume as a safety net, plus an alert at a warning level below it.
7. Review commitment tiers once your daily volume is stable above 100 GB.
8. Keep a cost budget alert on the subscription or resource group that holds the workspace.

## Worked example: a 60-VM estate

*Illustrative example, not a customer case.* A mid-size company runs 60 Windows and Linux VMs in Azure, a few App Service apps and a SQL database. Monitoring grew by accident: three workspaces, the old agent on 12 servers, all tables on Analytics and 30-day retention everywhere.

**Week 1: inventory.** The admin lists workspaces and agents with Azure Resource Graph and finds the 12 servers on the old agent. Per Microsoft's guidance, those servers may already have stopped sending data [8]. They are migrated to the Azure Monitor Agent with one Windows DCR and one Linux DCR.

**Week 2: consolidate.** The team keeps one production workspace and one for test.

**Week 3: shape the data.** The Usage query shows that a verbose application log table and Windows security events make up most of the volume. The DCR now collects only the security event IDs the team needs. The application log table is moved to Basic because it is used only during incidents. Nobody had alerts on it, so the Basic limits are acceptable [2][3].

**Week 4: alerts and retention.** The starter alert set above goes live with two action groups. Sign-in and audit data from Entra ID gets one year of total retention; performance counters keep the default.

**Result to measure:** billable GB per day before and after, and servers without heartbeat (target: zero).

## Common mistakes

| Mistake | Why it hurts | Fix |
|---|---|---|
| Servers still on the old Log Analytics agent | Data can stop at any time after March 2, 2026 [8] | Migrate to the Azure Monitor Agent with DCRs |
| Everything on the Analytics plan | Paying full price for data nobody queries | Move low-touch tables to Basic or Auxiliary [2] |
| Moving a table to Auxiliary without checking alerts | Alerts on that table stop working [3] | Check alert rules and Insights first |
| Relying on the daily cap to save money | Monitoring goes blind until reset [6] | Filter at ingestion; use the cap only as a safety net |
| No diagnostic settings on key resources | Resource logs never arrive | Use Azure Policy to deploy diagnostic settings at scale |
| Long retention on everything | Retention cost grows silently | Set retention per table [4] |

## Limits and licensing (as of December 2026)

- **Licensing:** Azure Monitor has no per-user license. You pay for usage: log ingestion, retention, queries on Basic and Auxiliary tables, alert rules and other features, at the rates on the Azure Monitor pricing page [5][10].
- **Free allowances:** platform metrics, the activity log in the portal, free tables such as Heartbeat and AzureActivity [5], and 5 GB per month per billing account on Analytics pay-as-you-go [10].
- **Retention:** analytics retention up to two years; total retention up to 12 years [2][4].
- **Plan changes:** once per table per week [3].
- **Legacy tiers:** workspaces in legacy pricing tiers cannot use Basic or Auxiliary [2].
- **Microsoft Sentinel:** enabling it on a workspace changes the pricing of all data in that workspace [9].

## FAQ

### What is the difference between Azure Monitor and Log Analytics?

Azure Monitor is the whole monitoring service. Log Analytics is its log part: the workspace that stores logs and traces and the portal tool where you query them with KQL. Prometheus and OpenTelemetry metrics go to a separate Azure Monitor workspace [1].

### Is Log Analytics free?

No. Creating a workspace is free, and some tables (AzureActivity, Heartbeat, Usage, Operation) have no ingestion charge [5]. The first 5 GB per month per billing account on Analytics pay-as-you-go are free [10]. Everything else is billed per GB ingested and retained.

### How long does Log Analytics keep data?

Analytics tables keep data for 30 days by default, or 90 days for Sentinel and Application Insights tables. You can extend analytics retention to two years and total retention to 12 years [2][4].

### What is the difference between Basic and Auxiliary logs?

Both cost less to ingest than Analytics and bill queries separately. Basic supports fast queries and simple log alerts. Auxiliary is the cheapest, queries are slower, and alerts are not supported [2].

### Do I still need the Log Analytics agent?

No. It was retired on August 31, 2024, and after March 2, 2026, its uploads can stop at any time. Use the Azure Monitor Agent with data collection rules [8].

### Should I use a daily cap?

Yes, but only as a safety net. When the cap is reached, collection stops for the rest of the day and you lose monitoring. Microsoft says caps shouldn't be used to reduce costs [6]. Filter data at ingestion instead.

### When are commitment tiers worth it?

When your Analytics ingestion is stable at 100 GB per day or more. They save up to 30 percent but lock you in for 31 days at a time [5].

## Conclusion and next steps

Azure Monitor is the platform. Log Analytics is where its logs live and where you ask questions with KQL. Metrics warn you fast; logs explain why. The real admin work is in three decisions: what you collect (data collection rules), how you store it (table plans and retention) and who acts on it (alerts and action groups). Those three decisions also decide your bill.

Start this week:

1. Find every server still on the old Log Analytics agent and move it to the Azure Monitor Agent.
2. Run the Usage query and name an owner for the five biggest tables.
3. Check which low-touch tables can move to Basic or Auxiliary without breaking alerts.
4. Set retention per table for compliance and debug data.
5. Create the starter alert set with one action group per team.

Next, finish the course with [unit 20 on Azure Migrate and Lighthouse](https://www.m365.fm/learn/course/azure-administration-professional/azure-migrate-lighthouse/), where Log Analytics shows up again when a service provider monitors customer tenants. To revisit related units, see [Azure Update Manager and Automation](https://www.m365.fm/learn/course/azure-administration-professional/azure-update-manager-automation/) and [Azure Backup](https://www.m365.fm/learn/course/azure-administration-professional/azure-backup-explained/). Glossary entries on m365.fm: [Azure Monitor](https://www.m365.fm/entity/azure-monitor/), [Log Analytics](https://www.m365.fm/entity/log-analytics/), [KQL](https://www.m365.fm/entity/kql/), [Azure Monitor Agent](https://www.m365.fm/entity/azure-monitor-agent/), [Azure Monitor Workbooks](https://www.m365.fm/entity/azure-monitor-workbooks/) and [Microsoft Sentinel](https://www.m365.fm/entity/microsoft-sentinel/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown in the page metadata.

1. Azure Monitor overview (last updated June 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview (S)
2. Azure Monitor Logs overview, including table plans and table feature comparison (last updated September 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/logs/data-platform-logs (S)
3. Configure a table plan in a Log Analytics workspace (last updated September 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/logs/logs-table-plans (S)
4. Manage data retention in a Log Analytics workspace (last updated September 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/logs/data-retention-configure (S)
5. Azure Monitor Logs cost calculations and options (last updated September 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/logs/cost-logs (S)
6. Set daily cap on Log Analytics workspace (last updated August 29, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/logs/daily-cap (S)
7. What are Azure Monitor alerts? (last updated July 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-overview (S)
8. Migrate to Azure Monitor Agent from Log Analytics agent (last updated October 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/agents/azure-monitor-agent-migration (S)
9. Log Analytics workspace overview (last updated August 29, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/logs/log-analytics-workspace-overview (S)
10. Azure Monitor pricing (no date shown; price cells did not render figures when opened; 5 GB free footnote visible). microsoft.com. https://azure.microsoft.com/en-us/pricing/details/monitor/ (S)
11. Azure Retail Prices API, services "Log Analytics" and "Azure Monitor", region East US (meters Analytics Logs Data Ingestion, Analytics Logs Data Retention, Basic Logs Data Ingestion, Auxiliary Logs Data Ingestion, Data Archive, Search Jobs Scanned). Microsoft. https://prices.azure.com/api/retail/prices (S, December 8, 2026)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Tech Community "Difference between Log Analytics and Monitor" (2020), DZone "Azure Monitor and Azure Log Analytics: when to use", Microsoft Learn "Log Analytics overview", Altaro blog post on Log Analytics.

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 19 "Azure Monitor and Log Analytics". Videos: iq25hgZzIz0 "Azure Monitor Explained: Metrics, Logs, Alerts and Costs" (14:26; English summary and full German transcript read) and fNrE54uUUgM "What is Log Analytics? A Beginner's Guide to Azure Monitor" (14:22; no English summary; full German transcript read).
- Video statements flagged in the text: "90 days of log retention for free" (iq25hgZzIz0) is misleading, default is 30 days, 31 included in ingestion, 90 only for Sentinel and Application Insights tables [2][4]; dynamic thresholds described as new (transcript garbled the year), they are established on metric alerts and in preview for log search alerts [7]; tier prices ($2.30 / $0.50 / $0.05 per GB) and retention prices ($0.10 / $0.02 per GB per month) confirmed as East US list prices with the Azure Retail Prices API in Round A [11]. Confirmed: agent backend shutdown March 2, 2026 [8]; commitment tiers from 100 GB/day, up to 30 percent [5]; billed size about 25 percent smaller [5]; free tables Heartbeat and AzureActivity [5]; 12-year retention [4]; daily cap stops collection [6]; 5 GB free [10].
- Not used: the claim in iq25hgZzIz0 that Microsoft Entra ID authentication becomes mandatory for Application Insights queries with a September 30, 2026 deadline (not checked in a source opened today); Microsoft 365 unified audit log retention details from fNrE54uUUgM (Purview topic, outside this course).
- Analytics retention: data-platform-logs [2] says "30 days" while cost-logs [5] and data-retention-configure [4] say 31 days are included in the ingestion price. Text uses "30 days default, 31 days included".
- Boundaries: Arc onboarding (unit 11), Update Manager (unit 10), Backup reports (unit 18), autoscale (unit 8) only linked. Sentinel and Defender only as workspace context.
- Our recommendation, not from a source: workspace rule of thumb, starter alert set, cost checklist order, worked example (illustrative), metrics in the worked example, KQL examples (written for this article; Usage Quantity in MB is standard schema knowledge, not re-verified today).
- Volatile: prices, preview status of query-based metric alerts and dynamic thresholds for log alerts, Auxiliary region availability. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary of iq25hgZzIz0, the German transcripts of both videos and 10 sources opened today (9 Microsoft Learn pages read from the MicrosoftDocs azure-monitor-docs repository source, 1 microsoft.com pricing page via WebFetch). No pre-written source article existed for this course.
- Internal links: course page (3x), units 18 (previous), 20 (next), 2, 8, 10, 11 (slugs from `artikel-slugs.txt`; articles written in parallel); entities azure-monitor, log-analytics, kql, azure-monitor-agent, azure-monitor-workbooks, microsoft-sentinel, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,529.
- No exam codes, no certification names, no em dashes, no YouTube links.
- Open: official price figures not verifiable today (pricing page rendered placeholders; retail prices API not reachable from this environment).

### Round A: fact check 2026-12-08

- Re-verified against Microsoft Docs source files (azure-monitor-docs repository) today: agent retirement August 31, 2024 and upload stop after March 2, 2026 [8]; retention 30 days default, 31 included, up to two years analytics and 12 years total, four-day minimum, 30-day delay, `immediatePurgeDataOn30Days` [4]; commitment tiers from 100 GB/day, up to 30 percent, 31-day period [5]; billed size about 25 percent smaller, free tables [5]; daily cap wording and reset hour [6]; simple log alerts on Basic, legacy tiers, Qatar Central [2]; plan switch once per week [3]; dynamic thresholds for log search alerts and query-based metric alerts in preview, activity log alerts stateless [7].
- Corrected: the "could not confirm" price paragraph replaced with East US list prices from the Azure Retail Prices API (Analytics 2.30, Basic 0.50, Auxiliary 0.05 USD per GB; retention 0.10 and long-term 0.02 USD per GB per month; search jobs 0.005 USD per GB). New source [11]. Open item from Round 1 closed.
- Consistency: Resiliency, Azure Migrate free 180-day dependency data and pricing method match units 17, 18 and 20.

### Round B: critic/SEO/expert 2026-12-08

- Search intent ("Azure Monitor vs Log Analytics") answered in the short answer before the first H2; meta title 55, description 154 characters; FAQ 7; course page 2x; prev (unit 18) and next (unit 20) links correct.
- Expert: the video's claim that old-agent data "has stopped" is now flagged as stronger than Microsoft's "can stop at any time" wording [8]. KQL intro tightened.
- No overlap with units 18 and 20 beyond short links.
- Word count (`wc -w`, H1 to end of conclusion): 4,574.
