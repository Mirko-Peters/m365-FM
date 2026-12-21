---
title: "Replace Power BI Data Alerts with Activator: Migration Steps"
summary: "Replace Power BI data alerts with Activator by rebuilding each dashboard alert or polling script as a rule on the report visual, with an owner and an action."
status: review
publish: false
author: mirko-p
date: 2026-12-21
render: v2
topics: [fabric-data-activator, power-bi-data-alerts, power-bi-service, power-automate, fabric-capacity, powershell]
video: xQWnsbewOYE
video_title: "Fabric Data Activator vs Power BI Alerts   How To Escape Dashboard Prison, Kill Script Hacks and Bui"
video_date: 2026-12-08
keypoints:
  - "Power BI dashboard data alerts work only on gauges, KPIs and cards pinned from report visuals, and only on numeric data."
  - "A dashboard data alert is visible only to the person who set it and doesn't support co-ownership, so a transfer means creating a new alert."
  - "Fabric Activator creates alerts directly on Power BI report visuals, including tables and matrix visuals, and applies the rule to each series, row or cell."
  - "Creating an Activator alert on a report needs a workspace with enabled Fabric capacity, edit access to the report and a tenant setting that shows Set alert."
  - "The Power BI ingestion metric in Activator is owned by the user who created it, and alerts can stop if that user loses access."
  - "Activator items that use Power BI as a data source don't currently work with deployment pipelines or Git-integrated workspaces."
  - "My rule of thumb: migrate an alert only when you can name its owner and the action that follows it; delete the rest."
faq:
  - q: "Can I convert existing Power BI data alerts into Activator rules automatically?"
    a: "I found no conversion tool on Microsoft Learn. Dashboard data alerts live on dashboard tiles, Activator rules live in an Activator item, so you recreate each alert on the report visual and then turn off the old one. Plan it as a rebuild, not an import."
  - q: "Do Activator alerts on Power BI reports cost extra?"
    a: "Activator is capacity-bound. Microsoft Learn says you only incur cost when activators are actively running, consumed from the Fabric capacity of the workspace. Stopping rules you no longer need is the simplest cost control."
  - q: "Can Activator send alerts to external partners or a Teams channel?"
    a: "No. Email recipients must have an internal address in the creator's domain or another verified domain of the tenant, and guest or external addresses are not allowed. Teams channels are not currently supported, only users and recently active group chats. Use a Power Automate custom action if you need other targets."
  - q: "What happens if I change the report filters after creating an Activator alert?"
    a: "Nothing changes in the alert. Activator uses the filters that were in place when you created it. If the scope of the alert must change, edit the rule or create a new one."
  - q: "Should I still keep some dashboard data alerts?"
    a: "Yes, for personal reminders on a number you watch yourself. Data alerts are private to the person who sets them and work in the Power BI mobile apps. My recommendation: keep them personal and move anything a team depends on to Activator."
---

To replace Power BI data alerts with Activator, recreate each dashboard data alert or alert script as an Activator rule on the original report visual, give the rule a named owner, connect an email, Teams or Power Automate action, run both in parallel for a short pilot and then delete the old alert. There is no documented one-click conversion.

This guide covers the migration: what to inventory, how to rebuild, and which limits decide whether a rule is safe to depend on. If you are still choosing between the options, read [Power BI alerts: data alerts vs Activator vs Power Automate](https://www.m365.fm/community/u/mirko-p/blog/power-bi-alerts-data-alerts-vs-activator-vs-power-automate/) first.

## Why replace Power BI data alerts with Activator?

Dashboard data alerts are tied to dashboard tiles. Microsoft Learn states that you can only set them on tiles pinned from report visuals, and only on gauges, KPIs and cards. They work only with numeric data and fire only after a data refresh.

That design produces the "dashboard prison" from the video: dashboards built only to hold one card so an alert can exist. Two more limits matter for a team:

- **Private by design.** Only the person who sets a data alert can see it, even on a shared dashboard.
- **No co-ownership.** To transfer an alert to another user, you create a new alert.

[Fabric Activator](https://www.m365.fm/entity/fabric-data-activator/) is the no-code event detection engine in Fabric Real-Time Intelligence. Learn calls it "Fabric Activator" or "Activator". "Data Activator" survives mainly in URLs and older passages. An alert in Activator is called a rule.

## What changes when an alert becomes an Activator rule?

An Activator rule runs on the report visual, not on a pinned tile, and it is stored in an Activator item in a workspace instead of in one person's view of a dashboard.

| Aspect | Power BI data alert | Activator alert on a report |
|---|---|---|
| Where you set it | Dashboard tile (gauge, KPI, card) | Report visual in editing view |
| Visual types | Gauges, KPIs, cards | Report visuals, including tables, matrix and map visuals that use the Location field |
| Per-category alerts | No, one value per tile | Yes, the rule applies to each series, row or cell |
| Who sees it | Only the creator | Stored in an Activator item in a workspace |
| Actions | Notification center, email, Power Automate trigger | Email, Teams, Power Automate custom action, Fabric items |
| Requirement | My workspace; Pro license for other workspaces; or a dashboard shared from Premium capacity | Workspace with enabled Fabric capacity, edit access, tenant setting |
| Limit | 250 alerts across all your models | 500 rules per Activator item |

## How do you inventory existing alerts and scripts?

Start with a list, because only the owner can see a data alert. Ask each dashboard user to list the alerts they set. For scripts, check scheduled tasks, Azure Automation accounts and service accounts that send report emails.

For each entry, record four things: the metric, the condition, the people who must act, and what they do next. My rule of thumb: if nobody can name the next step, the alert is noise. Delete it instead of migrating it.

## How do you rebuild a dashboard alert in Activator?

Rebuild it from the report that fed the dashboard tile. First check three prerequisites from Learn: a workspace with enabled Fabric capacity, edit access to the report, and the tenant setting *All Power BI users can see 'Set alert' button to create Fabric Activator alerts*.

1. Open the report in **editing view** in the Power BI service, not in reading view.
2. Select **Set alert** on the ribbon, or select **... > Add alert** on the visual.
3. Under **Select save location**, pick the workspace and an Activator item. Use one item per business process, not one per person.
4. Choose the measure and a condition. **Becomes** covers greater than, less than, equal to and ranges. **Changes** covers changes, increases or decreases by an amount or percentage.
5. Set the action: **Teams** or **Email**, and the recipients.

On a visual with several series, Activator applies the rule to each series, for example one alert per store. That replaces the old workaround of building one card per region. Activator keeps the filters that were active when you created the alert. Later filter changes on the visual have no effect.

One warning from Learn: after you edit a rule in the Activator interface, you can no longer edit it from the Power BI report.

## How do you replace a PowerShell alert script?

Replace the script's logic with a rule and its side effect with a custom action. The video's "script hangover" is real: a polling script runs under someone's credentials, breaks on a renamed column and has no owner after its author leaves.

In the rule's **Definition** pane, select **Action > Type > New custom action**, define input fields, copy the connection string and select **Open flow builder**. Power Automate opens with Activator as the trigger. Inside the flow, read input fields with `triggerBody()?['customProperties/NAME_OF_INPUT_FIELD']` and add the follow-up step, such as a ticket, a Planner task or a CRM update. Anyone with access to the Activator item can reuse the custom action without knowing Power Automate.

My recommendation: keep [PowerShell](https://www.m365.fm/entity/powershell/) for administration, not for watching business data.

## What limits should you check before you switch off the old alerts?

- **Recipients.** Email goes only to internal addresses in the creator's domain or verified tenant domains. Guests and external addresses are blocked. Teams channels are not currently supported.
- **Action limits.** Email and Teams allow 30 messages per rule per recipient per hour and 500 per Activator item per hour. Power Automate custom actions allow 10,000 flow runs per rule per hour.
- **Ownership.** The metric created during Power BI ingestion is owned by its creator. If that user loses access, alerts can stop, and a new owner means recreating the ingestion and rules.
- **ALM.** Activator items with Power BI as a source don't currently work with deployment pipelines or Git integration.
- **Unsupported sources.** Reports with dynamic M parameters, the Capacity Metrics app and SQL analytics endpoints. Map visuals that use latitude and longitude fields are not supported either.

So Activator alone does not remove single-person risk. My recommendation: create report-based rules with an account that belongs to the team owning the process, and document owner, threshold and retirement date in the rule description.

## How do you roll out the migration?

Pilot one process where a missed alert costs money or creates compliance risk. Run old and new alerts side by side for two weeks, compare what fired, tune thresholds, then turn off the data alert or script. Expand process by process. Cost stays predictable, because Activator only consumes [Fabric capacity](https://www.m365.fm/entity/fabric-capacity/) while rules are running. For streaming sources instead of reports, see [Fabric Real-Time hub: connect sources and set alerts](https://www.m365.fm/community/u/mirko-p/blog/fabric-real-time-hub-connect-sources-set-alerts/).

## Sources

- [Set data alerts on Power BI dashboards](https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts)
- [Create Fabric Activator alerts in Power BI reports](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-get-data-power-bi)
- [What is Fabric Activator?](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-introduction)
- [Activator limitations](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-limitations)
- [Use custom actions to trigger Power Automate flows](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-trigger-power-automate-flows)
