---
title: "Migrate Power BI Alerts to Activator: A Step-by-Step Plan"
summary: "Migrate Power BI alerts to Activator: list your dashboard data alerts, rebuild them on report visuals, move flows to custom actions, then retire old tiles."
status: approved
publish: true
author: mirko-p
date: 2026-12-22
render: v2
topics: [power-bi-data-alerts, fabric-data-activator, power-automate, power-bi-service, fabric-capacity]
video: xQWnsbewOYE
video_title: "Fabric Data Activator vs Power BI Alerts   How To Escape Dashboard Prison, Kill Script Hacks and Bui"
video_date: 2026-12-08
keypoints:
  - "There is no automatic migration from Power BI data alerts to Activator. Each alert is rebuilt as an Activator rule on a report visual."
  - "Power BI data alerts work only on gauge, KPI and card tiles pinned from report visuals to a dashboard, and only the person who set an alert can see it."
  - "Activator alerts are set on a report in editing view and are saved in an Activator item in a workspace with Fabric capacity."
  - "A Power Automate flow that uses the trigger When a data driven alert is triggered can be replaced by an Activator custom action."
  - "The metric behind a Power BI-based Activator rule is owned by the user who set it up. If that user loses access, alerts may stop triggering."
  - "My rule of thumb: migrate one business process first, run it in parallel for two weeks, then delete the old alert and its dashboard tile."
faq:
  - q: "Can I convert an existing Power BI data alert into an Activator alert?"
    a: "Microsoft Learn doesn't describe a conversion. Data alerts live on dashboard tiles, while Activator alerts are created on report visuals, so you recreate the condition in the report and then delete the old alert under Manage alerts."
  - q: "Do people who receive Activator alerts need a Fabric license?"
    a: "Microsoft Learn doesn't state a license requirement for recipients. It does limit recipients: email addresses must be internal to the creator's domain or another verified domain in the creator's Microsoft Entra tenant, and guest or external addresses aren't allowed."
  - q: "Can I deploy Activator alerts with deployment pipelines or Git?"
    a: "Not when Power BI is the data source. Microsoft lists Activator items that use Power BI as a source among the items that produce an error on deploy or commit. Document these rules manually for now."
  - q: "How many Activator alerts fit in one Activator item?"
    a: "Each Activator item supports up to 500 rules, whatever the source. That limit is separate from the 250 data alerts a user can create on Power BI dashboards. One Activator item per business process keeps ownership easy to read."
  - q: "Why does my Activator alert ignore a later correction to the data?"
    a: "When a visual has a time axis, Activator checks each point once and ignores later updates to that point. If late corrections matter, alert on a measure that reflects the corrected value instead of a single time point."
---

To migrate Power BI alerts to Activator, rebuild each dashboard data alert as an Activator rule on the report visual it came from. Then move any Power Automate flow to an Activator custom action, run old and new alerts in parallel, and delete the old alert and its dashboard tile. There is no one-click conversion.

A data alert needs a dashboard tile, belongs to one person and watches one number. [Fabric Activator](https://www.m365.fm/entity/fabric-data-activator/) watches report visuals per series, row or cell, and can notify other people or start a flow. If you are still deciding whether to switch, read [Power BI alerts: data alerts vs Activator vs Power Automate](https://www.m365.fm/community/u/mirko-p/blog/power-bi-alerts-data-alerts-vs-activator-vs-power-automate/) first. This guide assumes the decision is made.

## What changes when you migrate Power BI alerts to Activator?

The alert moves from a dashboard tile to a report, from a personal setting to a workspace item, and from "notify me" to a rule that can notify others or act.

| Aspect | Power BI data alert | Activator alert |
|---|---|---|
| Where it's set | Gauge, KPI or card tile on a dashboard | Report visual or ribbon, in editing view |
| Where it's stored | In the creator's alert list | Activator item in a workspace |
| Who sees it | Only the creator | Listed in the Activator item in the workspace |
| What it evaluates | One numeric value | Each series, table row or matrix cell |
| Who is notified | The creator (Notification center, optional email) | Specified users via email or Teams |
| Follow-up action | Only through a Power Automate flow | Custom action (Power Automate), Fabric activities |
| License or capacity | Pro license outside My workspace, or a shared dashboard in Premium capacity | Workspace with Fabric capacity |
| Limit | 250 alerts per user across all models | 500 rules per Activator item |

My rule of thumb: if an alert only exists to remind you of something, a data alert is fine. If a team depends on it, it belongs in Activator.

## Which alerts should you migrate first?

Start with alerts that other people rely on and that sit on dashboards built only to carry them.

Each user can review their own alerts through the gear icon > **Settings** > **Alerts**, or on a tile through **...** > **Manage alerts**. Because data alerts are visible only to their creator, the inventory is a people exercise: ask report owners to list their alerts, the threshold, who acts on them and whether a flow uses them.

Sort the list into three groups:

1. **Migrate now:** alerts tied to money, compliance or a service level, especially those with a Power Automate flow behind them.
2. **Keep as data alerts:** personal reminders on one number.
3. **Delete:** alerts nobody acts on. Microsoft notes that alerts don't support co-ownership, so alerts of people who left can't be handed over anyway.

## What do you need before you migrate to Activator?

Activator alerts on a Power BI report need three things: a Fabric workspace with enabled capacity, edit access to a report published to that workspace, and the tenant setting **All Power BI users can see "Set alert" button to create Fabric Activator alerts**.

Fabric capacity means an F SKU, a Fabric trial, or a Power BI Premium P capacity with Fabric enabled. Premium Per User doesn't provision Fabric capacity. Activator is capacity-bound and, according to Microsoft Learn, only incurs cost while rules are actively running. Check the report too: alerts on reports with Dynamic M parameters aren't supported.

## How do you rebuild a data alert in Activator?

Open the source report in the Power BI service in editing view, select the visual, choose **...** > **Add alert** or the bell icon, set the condition and the recipients, and select **Apply**.

Before the first alert, select **Set alert** on the ribbon and use **Select save location** to choose the workspace and the Activator item. My recommendation: one Activator item per business process, named after it, so ownership stays readable.

Map the old threshold to the two condition types:

- **Becomes:** greater than, less than, equal to, or inside or outside a range. This is the direct match for most data alerts.
- **Changes:** a change, increase or decrease by an amount or percentage. Use it for drift that a fixed threshold misses.

You no longer need the card that collapsed a chart into one number. On a visual with several series, the rule applies to each series, for example each store. On a table, it applies to each row, and on a matrix to each cell. Map visuals work only if they use the Location field, not the Latitude and Longitude fields.

Two details catch people. First, Activator uses the filters in place when you create the alert, and later filter changes don't affect the rule. Second, once you upgrade a rule to an advanced alert in Activator, you can no longer edit it from the report.

## How do you replace a Power Automate flow triggered by a data alert?

Flows that start with **Power BI - When a data driven alert is triggered** depend on the old alert's **Alert ID**. Replace them with an Activator custom action, which starts a flow from the new rule.

In the Activator item, open the rule's **Definition** pane, go to **Action** > **Type** and select **New custom action**. Name it, define the input fields, copy the connection string and select **Open flow builder**. Paste the string into the trigger, rebuild the old flow's actions, and read input fields with `triggerBody()?['customProperties/NAME_OF_INPUT_FIELD']`. Then pick the custom action in the rule.

If the old flow only sent an email or a Teams message, skip the flow. Activator sends email and Teams messages to individuals directly. Email recipients must be internal; guest and external addresses aren't allowed.

## How do you retire the old alerts and dashboards?

Run old and new alerts side by side, compare what fired, then remove the old pieces in order: the flow, the data alert, the tile, and the dashboard if nothing else uses it.

My rule of thumb: two weeks of parallel running covers most daily and weekly refresh cycles. Activator follows the semantic model's refresh schedule, so a model that refreshes weekly needs a longer test.

Then fix ownership:

- **Name rules clearly**, for example "Sales - weekly revenue below forecast", and put the owner in the description.
- **Use a service owner on purpose.** The metric behind a Power BI-based rule is owned by the user who set it up. If that user loses access, ingestion may stop and alerts may stop triggering, and moving to another user means recreating the rule.
- **Document outside Git.** Activator items with Power BI as a source don't work with deployment pipelines or Git yet.
- **Watch the action limits:** 30 email or Teams messages per rule, per recipient, per hour, and 500 per Activator item per hour.

For alerts on streaming data instead of reports, see [Fabric Real-Time hub: how to connect sources and set alerts](https://www.m365.fm/community/u/mirko-p/blog/fabric-real-time-hub-connect-sources-set-alerts/).

## Sources

- [Create an alert in a Power BI report (Fabric Activator)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-get-data-power-bi)
- [Activator limitations](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-limitations)
- [Use custom actions to trigger Power Automate flows](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-trigger-power-automate-flows)
- [Activator rule actions](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/rule-actions)
- [What is Fabric Activator?](https://learn.microsoft.com/en-us/fabric/data-activator/data-activator-introduction)
- [Set data alerts on Power BI dashboards](https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts)
- [Integrate Power BI data alerts with Power Automate](https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-flow-integration)
- [Microsoft Fabric licenses](https://learn.microsoft.com/en-us/fabric/enterprise/licenses)
