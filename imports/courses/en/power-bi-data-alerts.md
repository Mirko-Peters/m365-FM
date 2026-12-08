# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power BI Data Alerts: Dashboards, Activator, Flows (50 characters) |
| Meta description | How report authors set up Power BI data alerts: dashboard tile alerts, Set alert with Activator, subscriptions and Power Automate, with limits and costs. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-data-alerts/` |
| Main keyword | Power BI data alerts |
| Search intent | Practical: "How do I get Power BI to tell people when a number changes, which alert option should I use, and what are the limits?" Audience: Power BI report authors and power users who publish reports in the Power BI service |
| Secondary keywords | Power BI dashboard alerts, Power BI set alert, Power BI alerts on reports, Power BI alert Power Automate, Power BI email subscriptions, dynamic per recipient subscriptions, Power BI alert limitations, proactive reporting Power BI |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,592 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Power BI data alerts how to set up guide" and "Power BI service data alerts dashboard tiles". Page one is almost only Microsoft Learn: "Data alerts in the Power BI service", the tutorial "Set alerts on Power BI dashboards", the mobile alerts page, the Fabric Activator page "Create an alert in Power BI report", a Learn training module and older "Data Activator" URLs. Community threads cover single errors, such as alerts that never fire.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "Data alerts in the Power BI service" (August 2026) | steps, supported tiles, 250-alert limit | dashboard tiles only; no guidance on when to use reports, subscriptions or flows instead |
| Learn "Create an alert in Power BI report" (Activator, February 2026) | Set alert steps, filter and series behavior | no comparison with dashboard alerts, no cost or ownership view |
| Learn "Integrate Power BI data alerts with Power Automate" (April 2026) | template and trigger steps | no design advice on what the message should contain |
| Learn subscriptions pages | formats, schedules, limits | not framed as an alerting option |

**Gaps this article fills:** Microsoft documents each notification feature on its own page, and the two kinds of alert (dashboard tile alerts and report alerts through Activator) look similar but behave differently. Nobody gives a report author one decision table for all four options, explains how to build measures and visuals that are good alert sources, or shows how to write alerts that people act on. This article does that, with a worked example and the limits as of December 2026. The Activator engine itself (objects, rules, eventstreams, capacity math) is covered in the Fabric course and only linked here.

---

# Power BI Data Alerts: Dashboard Alerts, Report Alerts, Subscriptions and Flows

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Power BI has two kinds of data alerts. Classic data alerts watch a single-value tile (card, gauge or KPI) on a dashboard and notify you after a data refresh, at most hourly or daily [1]. Report alerts use the **Set alert** button in a report, which creates a rule in Fabric Activator and can send a Teams message or email to other people [3]. Next to alerts, email subscriptions and Power Automate flows push reports and data to people on a schedule or on an event [6][7]. Pick the option by who needs to know, how fast and what they must do next.

> **Key takeaways**
> - Dashboard data alerts are personal. Only you see the alerts you set, they work only on gauges, KPIs and cards pinned from reports, and you can have up to 250 [1].
> - Report alerts through **Set alert** need a workspace on Fabric capacity and the "Set alert" tenant setting. They notify others by Teams or email and apply the rule per series [3].
> - Alerts only fire on refreshed data. A model that refreshes once a night gives you a once-a-night alert, whatever you configure [1].
> - Subscriptions are the quiet alternative: hourly, daily, weekly, monthly or after data refresh, up to 24 per report or dashboard [7].
> - Power Automate turns an alert into a process: an email to any audience, a Teams post, a task or an approval [6].
> - Neither alert type supports co-ownership. When the owner leaves, you rebuild the alert, and for Activator the ingestion too [1][4].

> **About this unit:** This is unit 17 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [PBIP and Git for Power BI](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-pbip-git/). The next unit covers [Copilot in Power BI](https://www.m365.fm/learn/course/power-bi-reporting-professional/copilot-in-power-bi/).

## From dashboards to notifications

The video in this unit, "Stop Building Dashboards: The Proactive Notification Blueprint", makes one argument: a dashboard waits. It only helps if someone opens it, scans it and spots the problem in time. The video calls this the pull model and argues for a push model, where the system notices a change and brings it to the person who owns it.

That is the right frame for a report author. Your report is good for exploring trends. It is weak at interrupting someone when a number crosses a line. [Power BI data alerts](https://www.m365.fm/entity/power-bi-data-alerts/), subscriptions and flows close that gap.

Two notes on the video. It quotes studies, such as dashboard usage falling to about 20 percent after six months; it does not name them and we could not verify the numbers. It also sketches a six-layer architecture with [Dataverse](https://www.m365.fm/entity/dataverse/) storing alert history. This article starts with the four features a report author can set up today.

## The four ways Power BI can notify people

| Option | Where you set it | Who gets notified | Trigger | Needs |
|---|---|---|---|---|
| Dashboard data alert | Dashboard tile, **Manage alerts** | Only you (Notification center, optional email) [1] | Data refresh crosses a threshold [1] | Pro license, or the dashboard is shared from Premium capacity; My workspace always works [1] |
| Report alert (Set alert) | Report in editing view, **Set alert** or visual **Add alert** | You or others, by Teams or email [3] | Activator queries the visual on a schedule and evaluates a condition [3] | Workspace on Fabric capacity, edit access, tenant setting [3] |
| Email subscription | Report or dashboard, **Subscribe** | You and others, by email [7] | Schedule or "after data refresh" [7] | Pro or PPU, or a Premium capacity workspace [7] |
| Power Automate flow | Power Automate, trigger on a data alert; or the Power Automate visual in a report | Anyone the flow reaches [6][10] | Dashboard data alert fires, or a user clicks a button [6][10] | Power Automate access; run permission for the visual [10] |

The two alert types share a name and little else. A dashboard data alert is a personal reminder on a tile. A report alert is a rule in a Fabric item that can notify a group and watch many series at once [1][3].

### Which option should I use?

| Situation | Best fit | Why |
|---|---|---|
| "Tell me when total open orders go above 500" | Dashboard data alert | Personal, one number, no capacity needed |
| "Tell the sales team in Teams when any region drops below target" | Report alert with Set alert | Group notification, rule per series [3] |
| "Send each regional manager their own region's report every Monday" | Dynamic per recipient subscription | One subscription, filtered per recipient [8] |
| "Email the controller the report after each refresh" | Standard subscription, after data refresh | No threshold needed, once a day [7] |
| "Create a Planner task and notify a shared mailbox when stock is low" | Dashboard alert plus Power Automate flow, or Set alert with a custom action | The message must start a process [6][3] |
| "Let a user push a button in the report to start an approval" | Power Automate visual | User-triggered, passes the filtered data [10] |

If you only remember one rule: alerts are for exceptions, subscriptions are for routines.

## Classic dashboard data alerts, step by step

Dashboard data alerts exist in the Power BI service and mobile apps, not in Power BI Desktop. They work only on gauge, KPI and card tiles pinned from report visuals [1].

### Prerequisites

- A dashboard with a gauge, KPI or card tile pinned from a report [1].
- A Power BI Pro license for tiles in shared workspaces. Without Pro, you can still set alerts in My workspace, or on a dashboard someone shared with you from a Premium capacity [1].
- A semantic model that refreshes. "Alerts only work on refreshed data. They don't work on static data" [1].

### Steps

1. Open the dashboard in the Power BI service.
2. On the tile, select **More options (...)** and then **Manage alerts** [1].
3. Select **+ Add alert rule**, make sure **Active** is set to **On**, and give the alert a clear title, for example "Open orders above 500" [1].
4. Choose the condition (above or below) and the threshold.
5. Choose the maximum frequency: at most once an hour or at most once every 24 hours. Select the email checkbox if you also want an email [1][2].
6. Select **Save and close** [1].

When the data crosses the threshold, Power BI checks the time since the last alert. If the hour or 24 hours have passed, you get the alert in the Notification center and, if selected, by email [1]. You can also set alerts in the mobile apps: open a card or gauge tile in focus mode, tap the bell icon and add a rule [2].

### What to know before you rely on them

- **Only you see them.** Alerts are personal, even on a shared dashboard. The dashboard owner cannot see alerts you set on their dashboard [1].
- **Numbers only.** No text, date or time measures [1].
- **No duplicates for unchanged values.** Alerts are only sent if the data changes [1].
- **Streaming data.** Alerts work on streaming data only if you build a KPI, legacy card or gauge report visual and pin it. Streaming tiles added with **Add tile** on the dashboard are not supported [1].
- **250 per user.** You can create up to 250 alerts across all your models [1].
- **No co-ownership.** To move an alert to another user, that user creates a new alert. A flow built on it must be rebuilt as well [1].

You manage all your alerts in one place under the gear icon > **Settings** > **Alerts**, where you can turn them off or delete them [1].

## Report alerts with Set alert (Fabric Activator)

The **Set alert** button in a report creates a rule in [Fabric Activator](https://www.m365.fm/entity/fabric-data-activator/), the rules engine in Microsoft Fabric. The full engine, with objects, eventstreams, conditions, latency and the capacity math, is the subject of the Fabric course unit [Fabric Activator and real-time alerts](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-activator-real-time/). Here we only cover what a report author needs.

### Prerequisites

- The workspace runs on a Fabric capacity [3].
- You have edit access to the report [3].
- The tenant setting **All Power BI users can see "Set alert" button to create Fabric Activator alerts** is on [3]. According to Microsoft's message center post MC1150124, this setting became enabled by default for all tenants from the week of October 13, 2025, unless an admin turned it off [13].

### Steps for a report author

1. Open the report in the Power BI service in **editing view**.
2. Select **Set alert** on the ribbon, or **More options (...) > Add alert** on a visual.
3. Under **Select save location**, choose the workspace and an Activator item, or create one.
4. Pick the measure and a condition. **Changes** fires on a change by an amount or percentage. **Becomes** fires when the value becomes greater than, less than or equal to a value, or moves into or out of a range.
5. Pick **Teams** or **Email**, add recipients and select **Apply** [3].

### How report alerts read your visual

This is where report alerts differ most from dashboard alerts, and where your report design matters [3]:

- **Per series.** If the visual shows sales per store, the rule applies to each store separately.
- **Time axis.** If the visual has a time axis, Activator checks each point once. If the value for a past day changes later, Activator ignores the update.
- **Tables and matrices.** The Set alert article says the condition applies to each row of a table or each cell of a matrix. The list of supported visuals on the Activator limitations page does not include table or matrix, also in its October 2026 version [4]. Test it before you promise it.
- **Frozen filters.** Activator uses the filters in place when you create the alert. Changing them later "has no effect on the alert logic" [3]. Use **Show applied filters** to check.

Supported visuals on the limitations page include column, bar, line, area, ribbon, combo, pie, donut, gauge, card and KPI, plus map visuals that use the Location field [4]. Reports that use Dynamic M parameters are not supported [4].

### Decide who maintains each alert

The Alerts pane can hand a rule over to the Activator editor for finer conditions or Power Automate actions. After an edit there, the report can no longer change that rule [3]. So agree up front whether the report author keeps the alert simple in the report, or a Fabric developer owns it in Activator.

### Three report-author traps

1. **Owner-bound ingestion.** Activator reads the visual with the identity of the person who set the alert. Only that user can query the metric; if the account loses access, alerts may stop [4]. Our advice: set team alerts from an account that will outlive the project.
2. **Recipients.** Email goes only to internal addresses or verified domains, not to guests or external addresses. Teams group chats must be recently active, and the limitations page says Teams channels are not currently supported [4].
3. **Cost.** Report alerts run on your Fabric capacity. Each active rule costs 0.02222 CU hours per hour, as of December 2026, and stopping a rule does not stop that charge. Only deleting it does [5]. Delete test alerts.

## Build alert-ready measures and visuals

Most broken alerts are modeling problems. As a report author you control the source of every alert.

**Use an explicit measure.** A measure such as `Open Orders = COUNTROWS(FILTER(Orders, Orders[Status] = "Open"))` gives a stable, named number. An implicit sum depends on how someone dragged a column into the visual. See [calculated columns vs measures](https://www.m365.fm/learn/course/power-bi-reporting-professional/calculated-columns-vs-measures/).

**Alert on a deviation, not a raw value.** "Revenue below 100,000" fires every Monday morning if Mondays are always slow. A measure for variance against target or against the same weekday last year is a better alert source. The video makes the same point: raw thresholds without business context create false urgency.

**Return a number, not a date.** Dashboard alerts do not work on card tiles with date or time measures [1]. If you want to know that data is stale, alert on "hours since last load" as a number.

**Build a small alert page.** Put alert visuals on one hidden page with fixed filters and clear titles. For Set alert, the filters at creation time count [3].

**Check the refresh schedule.** Alerts run on refreshed data [1][3]. If the model refreshes at 6 AM, the earliest alert arrives after 6 AM. Refresh design is part of the [semantic model](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-models/) unit.

**Remember row-level security.** A dashboard alert uses the data that the alert owner can see. Subscription images also show data as the subscription owner sees it [7]. If your model uses [row-level security](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-row-level-security/), a manager's alert must be set by that manager or the message can show the wrong scope or leak data.

## Subscriptions: proactive reporting without thresholds

Not every proactive message needs a condition. Often people just need the latest numbers at the right time.

### Standard subscriptions

You can choose "hourly, daily, weekly, monthly, or after data refresh (once daily)" [7]. For Power BI reports, the attachment can be PDF or PowerPoint, limited to 50 pages and less than 25 MB [7]. Key rules, as of December 2026 [7]:

- To subscribe yourself, you need access to the content and a Pro or PPU license, or access to a workspace on paid Premium capacity.
- To subscribe others, you need Pro or PPU and the Contributor, Member or Admin role in the workspace.
- External recipients work only from workspaces on paid Premium capacity, not from trial capacity or PPU workspaces.
- You can set up 24 subscriptions per report or dashboard. Paginated reports have no such limit.
- "The static image sent in the subscription email displays data based on the owner of the subscription."
- Some visuals do not render in subscriptions, including non-certified custom visuals, Power Apps and Power Automate visuals.

### Dynamic per recipient subscriptions

When each manager should get the report filtered to their own data, use a dynamic per recipient subscription. A second semantic model maps recipients to filter values, for example an owners table with emails and regions [8]. Requirements and limits [8]:

- The workspace must be on Power BI Premium or Fabric capacity.
- You need build permission on the recipient model and Contributor, Member or Admin in the workspace.
- The recipient model is limited to 1,000 rows. Above that, only the first 1,000 get the email and the creator gets an error mail.
- Only single-value filters are supported.
- Receiving the email does not grant access to the report.

### Copilot summaries in subscriptions

Standard subscriptions can include a **Summary by Copilot**, in preview as of December 2026 and on by default for new eligible subscriptions. It runs on behalf of the subscription owner, takes no custom prompts, and is not available for dynamic per recipient subscriptions, paginated reports or dashboards [9].

## Power Automate: from alert to action

A notification that nobody acts on is noise. Power Automate turns a dashboard data alert into a process.

### Flow from a dashboard data alert

Two ways [6]:

1. **Template.** In Power Automate, go to **Templates**, search for Power BI, and pick **Send an e-mail to any audience when a Power BI data alert is triggered**. Select your alert in **Alert ID**, enter the recipients and adjust the subject and body.
2. **From scratch.** Create an **Automated flow**, choose the trigger **Power BI - When a data driven alert is triggered**, select the alert in **Alert ID**, then add actions, for example an Outlook event, a Teams message or a Planner task [6].

The template includes the tile value and URL in the message body [6]. This gets around the "only you" limit: you set the alert, the flow notifies the team. If the owner changes, both must be recreated [1].

### The Power Automate visual

The [Power Automate](https://www.m365.fm/entity/power-automate/) visual puts a button in your report that runs a flow with the data the user currently sees [10]. Add it from the Visualizations pane (in Desktop also under **Insert > Power Platform > Power Automate**), drag fields into the **Power Automate Data** area and create the flow from the report, not in the Power Automate portal, because only then does the trigger see the data fields [10].

Limits, as of December 2026 [10]:

- Maximum 1,000 records passed to the flow.
- Not supported in embedded analytics, Publish to web, or Azure Government tenants.
- Users need run permission on the flow, granted directly or through a Microsoft Entra group.
- Test with Ctrl + click in edit mode and check the run history.

The visual is not an alert. It is the "what happens next" button the video asks for. Report alerts can also start a flow through an Activator custom action, explained in the [Fabric Activator unit](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-activator-real-time/).

## Write alerts that people act on

The video's best advice is a design rule: every notification should answer four questions before it is sent.

| Question | What goes in the message | Example |
|---|---|---|
| What changed? | The measure, the value and the threshold | "Gross margin for Region North is 18.2 percent, target 22 percent" |
| Why now? | The comparison that makes it an exception | "Lowest value in 12 weeks; three weeks below target" |
| Who owns it? | A named owner or role | "Owner: Regional controller North" |
| What happens next? | The expected action and a link | "Review the discount report and confirm by Friday: link" |

Built-in messages give you a title, the value and a link; a clear title, a well-named measure or a flow fills in the rest [1][3][6]. The video adds that alert fatigue comes from ambiguity: if six of ten alerts need no action, the seventh is ignored. Four practices help:

1. **Start with one decision that hurts when it is late,** such as budget variance or an SLA at risk.
2. **Use change conditions where you can.** Activator's **Becomes** fires when a value enters a new state, not on every refresh [3]. Dashboard alerts send nothing if the value does not change [1].
3. **Route by how the owner works.** Teams for people who live in Teams, an approval for decisions that need a trail, a ticket for work that belongs in a queue.
4. **Review regularly.** The video suggests reviewing any alert type that nobody acted on within 60 days. That is a good rule of thumb, not a Microsoft rule.

### Two claims in the video to check

- **Teams payload size.** The video says Adaptive Cards in Teams have a 28 KB limit. Microsoft's Teams documentation gives 28 KB for Incoming Webhooks and 100 KB for bot messages [11]. Check which method your flow uses.
- **AI credits.** The video says AI Builder credits move to Copilot Credits in 2026. Microsoft calls them Copilot Studio Credits; AI Builder credits reached end of life on November 1, 2026, with no automatic conversion [12]. Check what AI steps in your alert flows now consume.

## Worked example: budget variance alerts for 40 cost centers

A manufacturing company has a finance report on a semantic model that refreshes every morning at 6 AM. Controllers ask for a warning when a cost center runs more than 10 percent over budget for the month, instead of finding out in the monthly review.

**Step 1: measures.** The report author adds two explicit measures:

- `Budget Variance % = DIVIDE([Actual Cost] - [Budget Cost], [Budget Cost])`
- `Cost Centers Over Budget = COUNTROWS(FILTER(VALUES(CostCenter[CostCenterID]), [Budget Variance %] > 0.10))`

**Step 2: personal alert for the CFO.** The CFO wants one number. The author builds a card visual with `Cost Centers Over Budget`, pins it to the finance dashboard, and the CFO sets a dashboard data alert: above 3, at most once every 24 hours, with email [1].

**Step 3: team alerts per cost center.** The workspace runs on an F-SKU capacity, so the author uses Set alert. She builds a hidden "Alerts" page with a clustered bar chart of `Budget Variance %` by cost center, filtered to the current month. On the visual she selects **Add alert**, saves to a new Activator item "Finance alerts", and sets **Becomes** greater than 0.10, with a Teams message to the controllers' group chat [3]. Because the visual has one bar per cost center, the rule runs for each of the 40 cost centers [3].

**Step 4: routing and action.** Controllers want an approval, not just a message. The author adds a Power Automate visual to the variance detail page with the cost center, owner email and variance in **Power Automate Data**. The flow starts an approval to the cost center owner with the numbers and a link [10].

**Step 5: routine report.** Each department head gets a dynamic per recipient subscription every Monday, filtered to their cost centers from an owners table with 60 rows, well below the 1,000-row limit [8].

**Step 6: check cost and owners.** One active rule bills 0.02222 CU hours per hour, about 0.53 CU hours per day (our calculation from [5]). The author documents three owners in the report description: the CFO (dashboard alert), herself (Set alert ingestion) and the flow owner [1][4].

**Result:** at most one email a day for the CFO, one Teams message per crossing for controllers, and an owner and next step for every message. The example is illustrative.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Setting a dashboard alert and expecting the team to see it | Alerts are personal [1] | Add a flow, or use Set alert with recipients |
| Expecting alerts in Power BI Desktop | Not available there [1] | Set them in the service or mobile app |
| Alerting on a date measure | Not supported [1] | Alert on a numeric "hours since" measure |
| Hourly alert on a daily refresh | Alerts only fire on refreshed data [1] | Match frequency to the refresh |
| Changing filters after Set alert | No effect on the rule [3] | Recreate the alert with the right filters |
| Sending Set alert emails to guests | Not allowed [4] | Use a flow for external notifications |
| Stopping test rules in Activator | Rule uptime still bills [5] | Delete them |
| One person owns all alerts and flows | No co-ownership; alerts stop when they leave [1][4] | Spread owners, document them, rebuild before a leaver's last day |

## Limits and licensing (as of December 2026)

| Topic | Dashboard data alerts | Report alerts (Set alert) | Subscriptions |
|---|---|---|---|
| License or capacity | Pro; My workspace; or Premium-shared dashboard [1] | Workspace on Fabric capacity [3] | Pro or PPU, or Premium capacity workspace [7] |
| Visuals | Gauge, KPI, card tiles [1] | Most charts, gauge, card, KPI, maps with Location [4] | Whole pages; some visuals not rendered [7] |
| Who is notified | Only the owner [1] | Teams or email recipients, internal only [3][4] | Up to the subscriber list; external only from paid Premium [7] |
| Frequency | At most hourly or daily, after refresh [1] | Activator query schedule, after refresh [3] | Hourly to monthly, or after refresh [7] |
| Count limits | 250 per user [1] | 500 rules per Activator item; 30 messages per rule, recipient and hour [4] | 24 per report or dashboard [7] |
| Cost | No capacity use | Rule uptime and events on Fabric capacity [5] | Rendering uses capacity for dynamic subscriptions [8] |

Licensing questions in detail belong to the unit on [Power BI licensing with Premium and Fabric](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/).

## FAQ

### How do I set an alert in Power BI?

On a dashboard, open a card, gauge or KPI tile's **More options (...)**, select **Manage alerts** and add a rule [1]. In a report on Fabric capacity, open editing view and select **Set alert** on the ribbon or **Add alert** on a visual [3].

### Why can't I see Manage alerts on my Power BI tile?

Alerts work only on gauge, KPI and card tiles pinned from report visuals, not on other tile types or on streaming tiles added directly to the dashboard [1]. Outside My workspace you also need a Pro license, unless the dashboard is shared from Premium capacity [1].

### Why is the Set alert button missing in my Power BI report?

Check three things: the report must be in editing view, the workspace must be on Fabric capacity, and the tenant setting for the "Set alert" button must be on [3].

### Can Power BI alerts notify other people?

Dashboard data alerts notify only you [1]. To notify others, connect the alert to a Power Automate flow [6], or use Set alert, which sends Teams messages or emails to internal recipients [3][4].

### Why did my Power BI data alert not fire?

The most common causes: the data did not refresh, the value did not change, the threshold was already crossed within the last hour or 24 hours, or the measure returns a date or non-numeric value [1].

### Can Power BI send alerts to a Teams channel?

Not directly from Set alert: it posts to Teams chats, and the Activator limitations page says Teams channels are not currently supported [4]. For a channel, trigger a Power Automate flow from a dashboard data alert and post the message there [6].

### What is the difference between Power BI alerts and subscriptions?

An alert fires when a value crosses a threshold. A subscription sends a report or dashboard on a schedule or after refresh, whatever the values are [1][7].

## Conclusion and next steps

Power BI data alerts move a report from "someone might look" to "the right person is told". Use dashboard data alerts for personal thresholds, Set alert for team notifications, subscriptions for routines, and Power Automate when a message must start work. The report author makes alerts reliable: explicit measures, deviations instead of raw values, a matching refresh and a named owner.

Next steps:

1. Pick one decision in your area that suffers when it is late. Write down the four answers: what changed, why now, who owns it, what next.
2. Build one alert-ready measure and set a dashboard data alert on it for yourself.
3. If your workspace is on Fabric capacity, create one Set alert rule with **Becomes** for a small group. Delete the test rule when you are done.
4. Replace one manual "can you send me the numbers" request with a subscription.

Continue with the next unit, [Copilot in Power BI](https://www.m365.fm/learn/course/power-bi-reporting-professional/copilot-in-power-bi/), or go back to [PBIP and Git](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-pbip-git/). All units are listed on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, Microsoft Fabric and Power BI.

# Sources

1. Data alerts in the Power BI service (last updated August 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts (S)
2. Set data alerts in the Power BI mobile apps (last updated February 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/explore-reports/mobile/mobile-set-data-alerts-in-the-mobile-apps (S)
3. Create an alert in Power BI report (last updated February 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-get-data-power-bi (S)
4. Activator limitations (last updated October 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-limitations (S)
5. Understand Activator capacity consumption, usage reporting, and billing (last updated January 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-capacity-usage (S)
6. Integrate Power BI data alerts with Power Automate (last updated April 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-flow-integration (S)
7. Email subscriptions for reports and dashboards in the Power BI service (last updated October 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe (S)
8. Dynamic per recipient subscriptions for reports (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/collaborate-share/power-bi-dynamic-report-subscriptions (S)
9. Copilot summaries in email subscriptions (preview) (last updated July 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-summaries-in-subscriptions (S)
10. Create a Power Automate visual for Power BI (last updated December 11, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-automate-visual (S)
11. Format cards in Teams (ms.date October 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftteams/platform/concepts/cards/cards-format (S)
12. End of AI Builder credits (last updated October 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/endofaibcredits (S)
13. MC1150124: New Fabric tenant setting: "Set alert" button visibility for Power BI users (published September 8, 2025). Microsoft 365 Message Center, mirrored at mc.merill.net. https://mc.merill.net/message/MC1150124 (S)

Competitor pages seen in search results for the competitive analysis (not cited separately): Learn tutorial "Set alerts on Power BI dashboards", the Learn training module "Configure data alerts", older "Data Activator" Learn URLs, community threads on alert email issues.

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 17 "Alerts and proactive reporting". Video: _3ATI5dX_Yw "Stop Building Dashboards The Proactive Notification Blueprint" (18:03; German transcript read in full; no English summary in `video_seo/en.json.gz`).
- Flagged in text: the video's unsourced statistics (about 20 percent dashboard usage after six months, more than 100 apps); the 28 KB Teams limit applies to Incoming Webhooks, bots allow 100 KB [11]; AI Builder to Copilot Credits confirmed [12]. The video's "review after 60 days" marked as rule of thumb.
- Overlap: Fabric unit `fabric-activator-real-time` covers the Activator engine, eventstreams, latency and capacity math. Facts reused here kept identical (tenant setting, Changes/Becomes, frozen filters, per series, Open in Activator one-way, owner-bound metric, internal email only, Teams channels not supported per limitations page, 0.02222 CU hours per rule hour, stopped rules still bill, 500 rules per item, 30 messages per rule/recipient/hour). Linked twice, not repeated.
- Conflict in Microsoft's docs: the Set alert page [3] says tables and matrices are supported; the supported-visuals list in [4] does not include them. Both stated, test advised.
- Dashboard data alert license wording follows [1] (Pro for other workspaces; My workspace; Premium-shared dashboard). [2] says Pro or Premium-shared.
- Our calculation: 0.53 CU hours per day for one rule (from [5]). Worked example is illustrative.
- Source [13] is a third-party mirror of the Microsoft 365 Message Center; the tenant setting itself is confirmed in [3].

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of _3ATI5dX_Yw and 13 sources opened today (12 Microsoft Learn pages, read through WebFetch or the fabric-docs source files, plus one Message Center mirror).
- Read first: `fabric-activator-real-time` (Fabric course unit 17) for overlap and identical facts.
- Internal links: course page (3x), units 16 (previous), 18 (next), 5, 9, 14, 15 of this course; Fabric unit fabric-activator-real-time (2x); entities power-bi-data-alerts, dataverse, fabric-data-activator, power-automate, mirko-peters (`data/entities.json`).
- No exam codes, no certification names, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,595.
- Parser check passed (`site_pillars.parse_file`).

### Round A: fact check 2026-12-08

- Re-opened [1], [3], [4], [6], [7], [8], [9], [10], [11], [12]. Confirmed: 250 alerts, tile types, license wording, no Desktop, no co-ownership [1]; Set alert prerequisites, per series, time axis, frozen filters, Changes/Becomes, one-way Open in Activator [3]; subscriptions limits [7]; dynamic subscriptions [8]; Copilot summaries [9]; Power Automate template, trigger and visual limits [6][10].
- Table/matrix conflict confirmed: [3] (February 2026) supports tables and matrices; the supported-visuals list in [4] (now last updated October 13, 2026) still omits them. Kept both, source date corrected.
- Teams: 28 KB for Incoming Webhooks, 100 KB for bot messages confirmed in [11].
- AI Builder: [12] names the target Copilot Studio Credits; wording adjusted.
- Alerts management path corrected to gear icon > Settings > Alerts [1].
- Trimmed one sentence to stay under 4,600. Word count: 4,599. Parser check passed.

### Round B: critic/SEO/expert 2026-12-08

- Overlap with `fabric-activator-real-time` reduced: the Open in Activator and owner-bound passages rewritten in the report author's terms (heading now "Decide who maintains each alert"), with our advice on the alert account.
- Added FAQ "Can Power BI send alerts to a Teams channel?" (Set alert: chats only per [4]; channel via a flow [6]).
- Trimmed video notes, the AI credits flag and the Power Automate intro to stay under 4,600 words.
- Checked: short answer covers the intent before the first H2; meta title 50 and description 153 characters; course page linked twice plus unit links; prev (16) and next (18) links correct.
- Word count (`wc -w`, H1 to end of conclusion): 4,592. Parser check passed. No em dashes, exam codes, certification names or YouTube links.
