---
title: "What Is Microsoft Sentinel? SIEM and SOAR for M365 Admins"
summary: "What is Microsoft Sentinel? A cloud-native SIEM and SOAR that collects logs, correlates them into incidents and automates responses, now in the Defender portal."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [microsoft-sentinel, security-information-and-event-management, security-orchestration-automation-and-response, microsoft-sentinel-data-lake, kql, security-operations-center]
video: "2-eafARvxaA"
video_title: "Microsoft Sentinel Explained: SIEM & SOAR for M365 Admins"
video_date: 2026-10-21
keypoints:
  - "Microsoft Sentinel is a cloud-native SIEM that collects security data across users, devices, apps and clouds and correlates it into incidents."
  - "Sentinel is also a SOAR platform: automation rules handle incidents centrally, and playbooks built on Azure Logic Apps run response actions."
  - "After March 31, 2027, Sentinel is no longer supported in the Azure portal and is available only in the Microsoft Defender portal."
  - "Sentinel works in the Defender portal without Defender XDR or an E5 license, but custom detection rules and the Action center then are limited or unavailable."
  - "The Sentinel data lake mirrors analytics tier data into a cost-effective lake tier with up to 12 years of retention, queryable with KQL, jobs and notebooks."
  - "The Content hub installs solutions in a single step: packages of content such as data connectors, analytics rules, hunting queries, workbooks and playbooks."
faq:
  - q: "Do I need Microsoft Defender XDR or an E5 license to use Microsoft Sentinel?"
    a: "No. Microsoft Learn says Sentinel is generally available in the Defender portal, including for customers without Defender XDR or an E5 license. Without Defender capabilities, Microsoft Security Exposure Management, custom detection rules and the Action center are limited or unavailable."
  - q: "Does moving Sentinel to the Defender portal cost extra?"
    a: "Microsoft Learn says the transition has no extra cost, even for non-E5 customers. You keep being billed as usual for your Sentinel consumption, which is mostly driven by the data you ingest and keep."
  - q: "What happens to the Fusion rule when Sentinel moves to the Defender portal?"
    a: "The Fusion analytics rule is disabled when you onboard a workspace to the Defender portal. The Defender portal then uses Microsoft Defender XDR's incident-creation and correlation functions instead, so you do not lose alert correlation."
  - q: "Can a Sentinel playbook disable a compromised user automatically?"
    a: "Yes. Playbooks are Azure Logic Apps workflows that integrate with internal and external systems, and Microsoft Learn describes playbooks that disable a user in Microsoft Entra ID, including the Block-AADUser template from the Microsoft Entra solution. Learn also notes that in the Defender portal, running a playbook manually on an alert or entity is not currently supported."
  - q: "How long can Microsoft Sentinel keep logs?"
    a: "The data lake tier is designed for cost-effective retention of large volumes of security data for up to 12 years. Data in the analytics tier is mirrored to the lake tier, so you keep a single copy that you can still query with KQL."
---

Microsoft Sentinel is Microsoft's cloud-native SIEM and SOAR: it collects security logs from Microsoft 365, Entra ID, Azure, other clouds and on-premises systems, correlates them into incidents, and runs automated responses. For a Microsoft 365 admin it replaces separate log screens with one investigation view, and from March 31, 2027 it lives only in the Microsoft Defender portal.

A suspicious sign-in in Microsoft Entra ID, a new forwarding rule in Exchange, unusual downloads in SharePoint: each looks harmless alone. Together they describe an account takeover, and connecting such signals is what Sentinel is built for.

## What is Microsoft Sentinel in plain terms?

Microsoft Sentinel is a security platform that stores your security data in one place, detects threats in it with rules and analytics, and responds through automation. Microsoft Learn describes it as "a cloud-native SIEM solution" that supports threat detection, investigation, response and proactive hunting.

Learn organizes its capabilities into four areas:

1. **Collect** data across users, devices, applications and infrastructure, on-premises and in multiple clouds, through data connectors, Syslog, CEF or REST API.
2. **Detect** threats with analytics rules, which group alerts into incidents.
3. **Investigate** incidents with an entity graph and hunt with [KQL](https://www.m365.fm/entity/kql/) queries.
4. **Respond** with automation rules and playbooks.

Under the hood, Sentinel data sits in a Log Analytics workspace. If that term is new, read [what Log Analytics is and how it fits Azure Monitor](https://www.m365.fm/community/u/mirko-p/blog/what-is-log-analytics-azure-monitor-beginners-guide/) first.

## What does a SIEM do?

A SIEM (security information and event management) collects logs from many sources and correlates them, so patterns appear that no single log shows. One failed sign-in is noise. The same IP address failing against five accounts in 30 seconds is a password spray.

The value is correlation, not storage. Sentinel analytics rules run queries across all connected tables and turn matches into alerts, and alerts into incidents. Learn says you can use the out-of-the-box rules as they are or as a starting point for your own.

## What does SOAR mean in Microsoft Sentinel?

SOAR (security orchestration, automation and response) is the part that acts. Microsoft Learn states that Sentinel, "in addition to being a SIEM system, is also a platform for security orchestration, automation, and response (SOAR)", meant to automate recurring enrichment, response and remediation tasks of the SOC.

Two building blocks do the work:

- **Automation rules** manage incident handling centrally. They can tag, assign or close incidents without a playbook, cover several analytics rules at once and create task lists for analysts.
- **Playbooks** are collections of response actions built as workflows in [Azure Logic Apps](https://www.m365.fm/entity/azure-logic-apps/). They integrate with internal and external systems and run automatically on alerts or incidents, or on demand.

Timing matters. Learn notes that in the Defender portal it can take up to 10 minutes from an alert to the automation rule run. When playbooks fail silently, start with [debugging Sentinel playbooks and Logic Apps](https://www.m365.fm/community/u/mirko-p/blog/debug-sentinel-playbooks-logic-apps-automation-failures/).

## Microsoft Sentinel vs. Defender XDR: what is the difference?

Defender XDR protects and correlates signals from Microsoft's own security products. Sentinel is the SIEM that also takes in everything else: firewalls, other clouds, custom apps and long-term logs. In the Defender portal both share one incident queue.

| Question | Microsoft Defender XDR | Microsoft Sentinel |
|---|---|---|
| Main role | Extended detection and response for Microsoft workloads | SIEM and SOAR for any data source |
| Typical data | Endpoints, identities, email, cloud apps from Defender products | Defender alerts plus Entra, Microsoft 365, firewall, Syslog, CEF, other clouds |
| Automation | Response actions in the Action center | Automation rules and Logic Apps playbooks |
| Long-term retention | Product retention | Data lake tier, up to 12 years |
| Portal | Defender portal | Defender portal (Azure portal support ends March 31, 2027) |
| Needs the other? | No | No, but some features need Defender |

My rule of thumb: if all your signals come from Microsoft 365 and Defender, Defender XDR covers most daily work. Add Sentinel when you need non-Microsoft sources, longer retention, custom correlation or SOAR beyond Defender's own actions.

## Where does Microsoft Sentinel run after March 31, 2027?

Only in the Microsoft Defender portal at security.microsoft.com. Microsoft Learn states that after March 31, 2027, Sentinel will no longer be supported in the Azure portal. Since July 2025, new customers with subscription Owner or User Access Administrator permissions (and not Azure Lighthouse-delegated) get their first workspace onboarded to the Defender portal automatically.

Three facts from Learn that admins often get wrong:

- Sentinel works in the Defender portal without Defender XDR or an E5 license. Without Defender capabilities, Microsoft Security Exposure Management, custom detection rules and the Action center are limited or unavailable.
- The transition itself has no extra cost. Billing stays based on Sentinel consumption.
- The Fusion analytics rule is disabled after onboarding, because Defender XDR's incident creation and correlation replace the Fusion engine.

## What is the Microsoft Sentinel data lake?

The [Sentinel data lake](https://www.m365.fm/entity/microsoft-sentinel-data-lake/) is a cloud-native security data lake that separates storage from compute. It adds a data lake tier next to the analytics tier. Data in the analytics tier is mirrored to the lake tier, so one copy exists, retained for up to 12 years.

The analytics tier stays the place for detection, alerting and incidents. The lake tier is for long-term storage, KQL exploration, scheduled jobs that promote data back to the analytics tier, and Jupyter notebooks. This is what makes "low and slow" attacks visible: a password attempt every few weeks only forms a pattern if the older attempts still exist. To keep the analytics tier lean, see [reducing Sentinel ingestion with DCR transformations](https://www.m365.fm/community/u/mirko-p/blog/reduce-sentinel-ingestion-costs-with-dcr-transformations/).

On top of the lake, Microsoft Sentinel graph models relationships between users, devices and data as nodes and edges, for example to show the blast radius of a compromised account. The Sentinel MCP server lets compatible AI clients explore long-term data, analyze entities and triage incidents, with Microsoft Entra for identity.

## How do you get started with Microsoft Sentinel as an M365 admin?

Start small: one workspace, one or two connectors, a handful of rules. The Content hub installs solutions in a single step. A solution is a package of content such as data connectors, analytics rules, hunting queries, workbooks and playbooks, so you do not write KQL on day one.

My recommendation for a first week:

1. Open the Defender portal and onboard a workspace to Sentinel.
2. Install the solutions for Microsoft Entra ID and Microsoft 365 from the Content hub and connect their data.
3. Enable a few analytics rules for risky admin sign-ins and suspicious inbox rules.
4. Add one automation rule that assigns new high-severity incidents to a named person.
5. Review incidents for two weeks and plan retention before you add firewall-scale sources.

## Sources

- [What is Microsoft Sentinel? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sentinel/overview)
- [Automation in Microsoft Sentinel (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sentinel/automation/automation)
- [Microsoft Sentinel in the Microsoft Defender portal (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-sentinel-defender-portal)
- [Transition your Microsoft Sentinel environment to the Defender portal (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sentinel/move-to-defender)
- [Microsoft Sentinel data lake overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-lake-overview)
- [Microsoft Sentinel graph overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-graph-overview)
- [Microsoft Sentinel MCP server overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-overview)
- [Microsoft Sentinel content and solutions (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sentinel/sentinel-solutions)
- [Recommended playbook use cases and templates (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sentinel/automation/playbook-recommendations)
