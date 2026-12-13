---
title: "Power BI Alerts: Data Alerts vs Activator vs Power Automate"
summary: "Power BI alerts come as dashboard data alerts, Activator alerts on reports, or Power Automate flows. How to set each, what it needs, and which to pick."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [power-bi-data-alerts, fabric-data-activator, power-automate, power-bi-service, teams, dataverse]
video: _3ATI5dX_Yw
video_title: "Stop Building Dashboards   The Proactive Notification Blueprint"
video_date: 2026-12-03
keypoints:
  - "Power BI data alerts work only on dashboard tiles pinned from report visuals, and only on gauges, KPIs and cards with numeric values."
  - "Only the person who sets a Power BI data alert sees it, even on a shared dashboard, and alerts don't support co-ownership."
  - "Set alert on a Power BI report creates a Fabric Activator item that monitors the semantic model and notifies by email or Teams."
  - "Activator alerts on reports need a workspace on Fabric capacity (any F SKU or a trial, not only F64) plus edit access to the report."
  - "The Power Automate trigger When a data driven alert is triggered turns a dashboard data alert into a flow with any follow-up action."
  - "My rule of thumb: an alert without a named owner and a defined next step is noise, whatever tool sends it."
faq:
  - q: "How many Power BI data alerts can one user create?"
    a: "Microsoft Learn states a limit of 250 alerts across all your models. Because alerts are personal and can't be co-owned, a shared team process shouldn't depend on one person's alert list."
  - q: "Do Power BI data alerts fire on every data refresh?"
    a: "They're evaluated on refreshed data. When a threshold is met, Power BI checks whether one hour or 24 hours, depending on your setting, has passed since the last alert. Alerts are sent only when the data changes, so an unchanged value doesn't create duplicates."
  - q: "Can I set a Power BI alert in Power BI Desktop?"
    a: "No. Microsoft Learn says data alerts aren't available in Power BI Desktop. Dashboard alerts are set in the Power BI service, and Activator alerts are set on a published report in editing view."
  - q: "What happens to an alert flow when the alert owner leaves?"
    a: "Data alerts don't support co-ownership. To move ownership you create a new alert under the new user, and if a Power Automate flow uses that alert, you recreate the flow too. Plan the handover before people change roles."
  - q: "Can an Activator alert start a Power Automate flow?"
    a: "Yes. Microsoft Learn says you can customize an Activator alert to launch a Power Automate workflow. You do that in the Activator item through custom actions, not in the Set alert pane of the report."
---

Power BI alerts come in three forms: data alerts on dashboard tiles, Activator alerts set on report visuals, and Power Automate flows triggered by a data alert. Use a data alert for a personal heads-up on one number, Activator when rules span rows or series and must notify others, and Power Automate when an alert must create a task, approval or record.

All three stop you from relying on people to open a dashboard at the right moment. A dashboard is good for exploration, but it doesn't interrupt anyone when a budget drifts or a queue ages past its service level.

## Which Power BI alert option should you use?

Pick by who acts and what happens next.

| Need | Data alert (dashboard tile) | Activator alert (report) | Power Automate flow |
|---|---|---|---|
| Where you set it | Gauge, KPI or card tile on a dashboard | Visual or ribbon on a report, editing view | Automated flow with the Power BI trigger |
| Who is notified | Only the creator | Email or Teams to specified users | Anyone, any connector |
| Evaluates | One numeric value | Each series, row or matrix cell | Whatever the alert passes in |
| Capacity needed | Pro or PPU outside My workspace | Workspace on Fabric capacity (any F SKU, trial, or P with Fabric enabled) | Depends on connectors used |
| Can trigger a process | Only via Power Automate | Yes, via custom actions | Yes, that is its job |

My recommendation: use data alerts for yourself, Activator for monitoring rules that other people rely on, and Power Automate wherever the alert must leave a trace such as a task, an approval or a log entry.

## How do you set up a data alert in Power BI?

A Power BI data alert watches one value on a dashboard tile and notifies you when it crosses a threshold. In the Power BI service:

1. Open the dashboard and select the ellipsis (**...**) on a gauge, KPI or card tile.
2. Select **Manage alerts**, then **+ Add alert rule**.
3. Keep the **Active** slider **On** and give the alert a clear title.
4. Enter the condition, threshold and how often you want to be notified (at most once an hour or once a day), and select the email checkbox if you want an email too.
5. Select **Save and close**.

Alerts work only on tiles pinned from report visuals, and only on gauges, KPIs and cards. They need numeric data, don't work on card tiles with date or time measures, and run only on refreshed data, never on static data.

Triggered alerts land in the Notification center, with email as an option, and link to the tile. Alerts sync to the Power BI mobile apps and Power BI for Teams.

The limits matter for team use:

- Only you see the alerts you set, even on a shared dashboard.
- Alerts don't support co-ownership. Changing the owner means a new alert.
- You can create up to 250 alerts across all your models.
- Tiles created directly with **Add tile > Custom streaming data** can't carry alerts.

On licensing, any user can set alerts in My workspace or on dashboards shared from Premium capacity. Other workspaces need [Power BI Pro](https://www.m365.fm/entity/power-bi-pro/) or Premium Per User.

## How do you set an Activator alert on a Power BI report?

Select a visual in a report, choose **Set alert** (or the bell icon, or **Set alert** on the ribbon), then pick a measure, a condition and a threshold. Power BI creates a [Fabric Activator](https://www.m365.fm/entity/fabric-data-activator/) item connected to your semantic model, which starts monitoring.

Activator suits operational monitoring because the rule covers more than one number:

- If a visual has several series, the rule applies to each series.
- On tables and matrices, the condition applies to each row or cell.
- A time axis, or a timestamp column in a table, becomes part of the alert logic.
- Conditions are **Changes** (by an amount or percentage, up or down) or **Becomes** (greater than, less than, equal to, inside or outside a range).

Requirements: a workspace with Fabric capacity enabled (any F SKU from F2 up or a Fabric trial; a Power BI Premium P capacity works once Fabric is enabled, Premium Per User does not), access to that workspace, edit access to the report, and the tenant setting that lets Power BI users see the **Set alert** button. Watch two details. Activator uses the filters in place when you create the alert, so later filter changes don't affect it. Once you edit a rule in the Activator interface, you can't change it from the report anymore. The full Activator setup is covered in [Fabric Real-Time Intelligence explained](https://www.m365.fm/community/u/mirko-p/blog/fabric-real-time-intelligence-explained/).

## How do you trigger Power Automate from a Power BI alert?

Create an automated flow with the trigger **Power BI - When a data driven alert is triggered** and pick your alert in the **Alert ID** box. Then add any action: an Outlook event, a Planner task, an approval or a Teams card.

Microsoft also offers a template, **Send an e-mail to any audience when a Power BI data alert is triggered**, which puts the tile value and tile URL into the message body. This solves the "only the creator sees it" limit, because the flow can notify a whole group.

For a Teams message people can act on, the Teams connector can post an Adaptive Card as the Flow bot to a user or channel and wait for a response. A wait-for-response card can be submitted only once; later submissions are ignored. [Actionable Teams notifications with Adaptive Cards](https://www.m365.fm/community/u/mirko-p/blog/actionable-teams-notifications-adaptive-cards-lists/) shows that pattern step by step.

## What makes a Power BI alert actionable instead of noise?

An alert is actionable when the recipient knows what changed, why it matters, who owns it and what happens next. Raw thresholds fail when a Monday backlog spike or a month-end queue looks like an exception every time.

My rule of thumb, before any alert goes live:

1. **Signal:** name the exact measure and filter context.
2. **Threshold:** set it where action is needed, not where the number looks unusual.
3. **Owner:** one person or team, not a distribution list.
4. **Route:** Teams for people who live in Teams, an approval when a decision needs a record, a task when work must be tracked.
5. **Response:** the next step is written into the message.

If any of these is unclear, don't automate yet.

## Where should you store alert history?

Data alerts and Activator alerts notify, but they don't keep a shared record of who acted. When a process depends on alerts, write each notification and its outcome to a table, for example in [Dataverse](https://www.m365.fm/entity/dataverse/), from the Power Automate flow.

My recommendation: log at least the alert, the owner, the time, and whether it was handled, dismissed or escalated. Retire alert types nobody responds to. Notifications need owners and a lifecycle, like any product.

## Sources

- https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts
- https://learn.microsoft.com/en-us/power-bi/explore-reports/end-user-alerts
- https://learn.microsoft.com/en-us/power-bi/explore-reports/business-user-set-alerts
- https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-get-data-power-bi
- https://learn.microsoft.com/en-us/fabric/enterprise/licenses
- https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-flow-integration
- https://learn.microsoft.com/power-automate/overview-adaptive-cards
