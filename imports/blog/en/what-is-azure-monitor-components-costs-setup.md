---
title: "What Is Azure Monitor? Components, Costs and What to Set Up First"
summary: "What is Azure Monitor? Microsoft's service for metrics, logs, traces and alerts in one place. Its components, what's free and what to set up first."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-monitor, log-analytics, application-insights, azure-monitor-agent, azure-monitor-workbooks]
video: iq25hgZzIz0
video_title: "Azure Monitor Explained: The Ultimate Beginner's Guide"
video_date: 2026-10-21
keypoints:
  - "Azure Monitor is Microsoft's observability service: it collects metrics, logs, traces and events from Azure, other clouds and on-premises, and lets you analyze and act on them."
  - "Platform metrics and the activity log arrive automatically. Resource logs need a diagnostic setting, and data from inside a VM needs the Azure Monitor Agent with a data collection rule."
  - "Logs and traces live in a Log Analytics workspace (KQL); Prometheus and OpenTelemetry metrics live in a separate Azure Monitor workspace (PromQL)."
  - "Platform metrics are free and kept for 93 days. The activity log is free for 90 days. You mainly pay for log ingestion and retention, extra metric samples, alert rules and notifications."
  - "The legacy Log Analytics agent was retired on August 31, 2024; after March 2, 2026 its data upload can stop at any time."
  - "Rule of thumb: start with diagnostic settings on critical resources, a few metric alerts with one action group, and one workbook before adding more data."
faq:
  - q: "Is Azure Monitor free?"
    a: "Partly. Platform metrics, the activity log for 90 days and the first 5 GB of Analytics log ingestion per billing account each month are free. Log data above that, longer retention, most alert rules and notifications beyond the monthly allowance are billed by usage, with no flat monthly fee."
  - q: "Is Application Insights part of Azure Monitor?"
    a: "Yes. Microsoft describes Application Insights as the application performance monitoring feature of Azure Monitor, built on OpenTelemetry. Request rates, response times, exceptions and dependency calls show up next to your infrastructure data."
  - q: "Can Azure Monitor watch servers outside Azure?"
    a: "Yes. Connect on-premises or other-cloud servers with Azure Arc, then deploy the Azure Monitor Agent to them. Collection works with the same data collection rules you use for Azure VMs."
  - q: "Do I need Microsoft Sentinel if I have Azure Monitor?"
    a: "Only for security operations. Azure Monitor covers health and performance. Sentinel adds threat detection, incidents and hunting on top of the same Log Analytics workspace, and it has its own pricing."
  - q: "What happens to data from servers still on the old Log Analytics agent?"
    a: "Microsoft states that after March 2, 2026 data upload from the Log Analytics agent can stop at any time without notice, and the agent is no longer supported. Move those servers to the Azure Monitor Agent with data collection rules now."
---

Azure Monitor is Microsoft's observability service for collecting, analyzing and acting on telemetry from cloud and hybrid environments. It brings metrics, logs, traces and events from Azure resources, applications, other clouds and on-premises servers into one place, so you can chart them, query them and trigger alerts or automation when something goes wrong.

Beginners usually miss three things: it's a set of components, not one screen; some data only arrives after you switch it on; and costs depend mostly on log volume. This guide covers all three, plus what I set up first.

## What is Azure Monitor made of?

Azure Monitor has four layers: data collection, data stores, analysis tools and responses.

| Layer | Component | What it does |
|---|---|---|
| Collection | Diagnostic settings | Route resource logs, the activity log and platform metrics to a destination |
| Collection | Azure Monitor Agent + data collection rules | Collect events, performance counters and logs from inside VMs and Arc servers |
| Collection | Application Insights | Application performance monitoring based on OpenTelemetry |
| Store | Log Analytics workspace | Logs and traces, queried with KQL |
| Store | Azure Monitor workspace | Prometheus and OpenTelemetry metrics, queried with PromQL |
| Analyze | Metrics explorer, Log Analytics, workbooks, Grafana, dashboards | Charts, queries and reports |
| Respond | Alerts, action groups, autoscale | Notify people, run Logic Apps or Automation runbooks, scale resources |
| Curated | Insights (VM insights, container insights, network insights and others) | Prebuilt monitoring views for one service |

Note the two workspace types: separate resources, different query languages. If you monitor VMs and PaaS services, the Log Analytics workspace is the one you need first. For that part, read [What Is Log Analytics? Azure Monitor Logs for Beginners](https://www.m365.fm/community/u/mirko-p/blog/what-is-log-analytics-azure-monitor-beginners-guide/), which covers tables, KQL and table plans in detail.

Microsoft Sentinel and Defender for Cloud use the same data platform, so security and operations can share one workspace.

## What is the difference between metrics and logs in Azure Monitor?

Metrics are numbers sampled at regular intervals; logs are detailed records of individual events. Metrics tell you that something is wrong; logs tell you why.

Platform metrics (CPU percentage, disk operations, request counts) are collected every minute by default, need no configuration and are kept for 93 days. That makes them ideal for dashboards and threshold alerts.

Logs carry the detail: who restarted a VM, which error an app threw, which sign-in failed. They live in a Log Analytics workspace and drive most of your bill.

## Where does Azure Monitor get its data from?

Some sources flow in automatically, others only after you configure them, which is why beginners often find empty tables.

- **Automatic:** platform metrics and the activity log (create, delete, restart and other control-plane events).
- **Needs a diagnostic setting:** resource logs, such as Key Vault access logs or App Service HTTP logs, aren't collected by default. Each resource can have up to five diagnostic settings, sending to a Log Analytics workspace, a storage account, Event Hubs or a partner solution.
- **Needs the Azure Monitor Agent:** what happens inside the operating system, like Windows event logs, Syslog and memory or disk counters. A data collection rule decides what is collected and where it lands.
- **Needs Azure Arc first:** servers on-premises or in other clouds. Once Arc-connected, they use the same agent and rules as Azure VMs. See our guide to [onboarding non-Azure servers with Azure Arc](https://www.m365.fm/community/u/mirko-p/blog/onboard-non-azure-servers-defender-for-cloud-azure-arc-securely/).
- **Needs instrumentation:** applications, through [Application Insights](https://www.m365.fm/entity/application-insights/) and OpenTelemetry.
- **Microsoft Entra ID:** Microsoft lists Entra audit logs among the Azure sources you can collect, so identity events can sit next to your performance data.

One retirement to act on: the legacy Log Analytics agent (MMA/OMS) was retired on August 31, 2024. Microsoft's migration page states that after March 2, 2026, data upload from that agent can stop at any time without further notice. If any server still runs it, migrating to the [Azure Monitor Agent](https://www.m365.fm/entity/azure-monitor-agent/) is your first task.

## How do Azure Monitor alerts work?

An alert rule watches a signal and, when the condition is met, hands off to an action group that emails, texts, calls a webhook or starts a Logic App or runbook. The main rule types:

- **Metric alerts:** for precomputed metrics, such as CPU over 90 percent for five minutes. Fast and simple.
- **Log search alerts:** a KQL query runs on a schedule. Use them for patterns, like failed sign-ins from unexpected countries.
- **Activity log alerts:** for single events like a VM being deleted, plus Service Health and Resource Health alerts.
- **Prometheus alerts:** PromQL rules on metrics in an Azure Monitor workspace.

Metric and log search alerts can use dynamic thresholds, which learn a signal's normal behavior with machine learning instead of a fixed number. My rule of thumb: use a static threshold where you know what "bad" means (disk 95 percent full), and dynamic thresholds for traffic and latency that change by time of day.

## How much does Azure Monitor cost?

Azure Monitor is billed by usage, with no flat monthly fee. A lot is free, and log ingestion is the line that grows fastest.

| Free | Billed |
|---|---|
| Platform metrics | Log ingestion per GB above the free allowance |
| Activity log, kept for 90 days | Retention beyond the included days (up to 12 years total) |
| First 5 GB per month of Analytics log ingestion per billing account | Queries on Basic and Auxiliary logs, per GB scanned |
| 31 days of Analytics log retention (90 days with Sentinel, 90 days for Application Insights) | Advanced platform metrics and Azure Monitor workspace metric samples |
| Monthly allowances for email, push and webhook notifications | Metric and log alert rules, SMS and voice above the allowance |

Prices vary by region. Commitment tiers start at 100 GB per day and lock you in for at least 31 days, so they only pay off when ingestion is steady. The bigger levers are table plans and filtering in data collection rules, covered in the Log Analytics guide.

My recommendation: set a budget alert on the workspace's resource group before you connect the first data source. One verbose diagnostic setting can blow a monthly plan in a week.

## What should you set up first in Azure Monitor?

Start small, in this order, so each step shows value before you pay for more data:

1. Create a Log Analytics workspace. My rule of thumb: one per environment, not one per resource.
2. Add diagnostic settings to your critical resources (Key Vault, App Service, SQL, firewalls) and only enable the log categories you will use.
3. Deploy the Azure Monitor Agent to VMs with one shared data collection rule.
4. Create one action group for your team and a few metric alerts: CPU, available memory, disk space, and Service Health.
5. Build one [workbook](https://www.m365.fm/entity/azure-monitor-workbooks/) that shows VM health, app response times and failed sign-ins on one page.

Only then do I add Application Insights and more log categories. Monitoring nobody looks at is just an invoice.

## Sources

- https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview
- https://learn.microsoft.com/en-us/azure/azure-monitor/metrics/data-platform-metrics
- https://learn.microsoft.com/en-us/azure/azure-monitor/platform/diagnostic-settings
- https://learn.microsoft.com/en-us/azure/azure-monitor/agents/azure-monitor-agent-migration
- https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-types
- https://azure.microsoft.com/pricing/details/monitor/
