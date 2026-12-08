---
title: "Power Automate Run History Retention: Why Runs Disappear"
summary: "Power Automate run history retention is 30 days, so older runs vanish. See what Microsoft documents and how to build a durable approval audit log."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [power-automate, power-automate-run-history, dataverse, multistage-approvals, microsoft-purview-audit, audit-readiness]
video: ThRtqO9EulE
video_title: "Why Your Power Automate Run History Disappears (And How to Fix It)"
video_date: 2026-11-21
keypoints:
  - "Microsoft Learn lists run retention in storage for Power Automate cloud flows as 30 days, calculated from the run's start time."
  - "Cloud flow run history in Dataverse keeps FlowRun records for 28 days by default and only covers solution cloud flows."
  - "The FlowRun time to live can be set to 28, 14 or 7 days or disabled in the admin center, or to a custom value through FlowRunTimeToLiveInSeconds."
  - "Microsoft Purview audit records flow lifecycle and permission events, not individual flow runs or approval responses."
  - "A durable approval log needs your own record per decision: request ID, stage, outcome, approver object ID, timestamp and comments."
  - "My rule of thumb: run history is a debugging tool. Anything an auditor may ask for must be written to a store you control."
faq:
  - q: "Can I increase the 30-day run history retention in Power Automate?"
    a: "Microsoft Learn does not document a setting that extends run retention in the Power Automate portal beyond 30 days. For solution cloud flows, you can store run records in Dataverse and set the FlowRun time to live through FlowRunTimeToLiveInSeconds, which uses Dataverse database capacity. For approvals, write your own log records instead."
  - q: "Does the Microsoft Purview audit log show who approved a flow?"
    a: "No. According to Microsoft Learn, Purview audit captures events such as created, edited and deleted flows and permission changes. It does not include individual flow runs, action executions or connector calls at runtime, so approval decisions are not there."
  - q: "Why is my old flow not showing in Dataverse run history?"
    a: "Only solution cloud flows, whose definitions live in Dataverse, can store run history in the FlowRun table. Flow owners also need at least read access to the FlowRun table. If the owner lacks it, the run is not stored and a FlowEvent with ElasticTableNoRoleForUser appears."
  - q: "Is the Dataverse FlowRun table a complete audit record?"
    a: "Microsoft says the FlowRun data stream is not transactional and not 100 percent lossless. The records also expire after their time to live. Use it for monitoring and reporting, and keep approval decisions in a separate table or list that never expires."
  - q: "Should I export run history to CSV as an archive?"
    a: "Exports are a stopgap. CSV files get lost, renamed and scattered across OneDrive folders, and they are hard to query years later. A structured table that the flow writes to at each decision is easier to protect, back up and report on."
---

Power Automate run history retention is 30 days. Microsoft Learn lists "run retention in storage" for cloud flows as 30 days, counted from each run's start time, so older runs drop out of the run history. If you need proof of approvals months or years later, your flow must write its own log to Dataverse, SharePoint or SQL.

The run history tab looks official, which makes it easy to mistake for the record. It is a debugging aid, and Microsoft documents it as short-lived.

## How long does Power Automate keep run history?

Power Automate keeps cloud flow runs for 30 days. The limits page on Microsoft Learn lists both run duration and run retention in storage as 30 days, and both are calculated from the run's start time.

A run that started 31 days ago is gone from the portal, even if it succeeded. Pending steps such as approvals also time out after 30 days; the [30-day approval limit article](https://www.m365.fm/community/u/mirko-p/blog/power-automate-approvals-beyond-30-day-limit-patterns/) covers that. This article is about keeping evidence.

The Learn page does not list a longer retention for any license or plan. If you see older runs in your tenant, check the date carefully before you rely on it.

## Can you extend Power Automate run history retention?

Not in the Power Automate portal. Microsoft Learn documents no setting that keeps portal run history longer than 30 days. You have two options instead: for solution cloud flows, store run metadata in the Dataverse FlowRun table with a time to live you set yourself, or have the flow write its own log record at each decision. Only the second gives you a durable audit trail.

## Where does Power Automate run history go after 30 days?

It is deleted. Three other places look like alternatives, and each has limits.

| Option | What it keeps | Default retention | Good for audit? |
|---|---|---|---|
| Run history in the Power Automate portal | Full run with inputs and outputs | 30 days | No |
| Cloud flow run history in Dataverse (FlowRun table) | Run metadata: status, start and end time, error code, owner | 28 days, configurable | Partly, for monitoring |
| Microsoft Purview audit | Flow created, edited, deleted, permission changes | Purview audit retention | No, no runs or responses |
| Your own log table or list | Whatever you define per decision | Until you delete it | Yes |

### What does the Dataverse FlowRun table store?

The FlowRun table stores key elements of each run: name, start and end time, duration, status (Success, Failed or Cancelled), trigger type, error code and message, owner and workflow ID. By default, Microsoft stores this data for 28 days (2,419,200 seconds).

In the Power Platform admin center you can change it under **Environments** > your environment > **Settings** > **Product** > **Features** > **Cloud flow run history in Dataverse**. The **FlowRun entity time to live** offers 28 days, 14 days, 7 days or Disabled. For other values, set `Organization.FlowRunTimeToLiveInSeconds` through the table browser or the Dataverse Web API. Learn lists example values from 1 day (86,400 seconds) to 60 days (5,184,000 seconds) and states no maximum.

Limits to know before you plan around it:

- Only solution cloud flows can store run history in Dataverse.
- FlowRun data uses Dataverse database storage capacity.
- Microsoft says the stream isn't transactional and isn't 100 percent lossless.
- Don't use FlowRun or FlowLog as the table for a **When a row is added, modified or deleted** trigger. Microsoft warns this causes an infinite loop.

FlowRun also tells you that a run succeeded, not who approved what. It is monitoring data, not a decision record.

### Does Microsoft Purview audit Power Automate approvals?

No. The Power Platform logging page says Purview audit captures flow lifecycle and permission events, and does not include individual flow runs, action executions or connector calls at runtime. Purview is the right place to answer "who changed this flow?", not "who approved this purchase?".

## How do I keep a permanent audit log for Power Automate approvals?

Add a step after every decision that writes one row to a store you control. That row is your audit trail, and it does not expire unless you delete it.

The approvals connector reference documents a full output schema only for **Start and wait for an approval of text**: approver ID (`responses.responder.id`), approver email, approver name, response date, approver response and comments, plus the overall outcome and the approval ID (`name`). For **Start and wait for an approval**, **Create an approval** and **Wait for an approval**, the reference only says the outputs are dynamic. Check the field names in the designer's dynamic content for your approval type, then map them to your own columns.

A minimal schema:

| Column | Typical field (verify in your flow) | Why |
|---|---|---|
| Request ID | Your business key or the approval ID | Correlates all stages of one request |
| Stage | Your stage field | Shows where the decision happened |
| Outcome | Approver response or outcome | Approve, reject or custom response |
| Approver ID | `responses.responder.id` | Stays valid when an email address changes |
| Approver email | `responses.responder.email` | Readable for auditors |
| Response date | `responses.responseDate` | When the decision was made |
| Comments | `responses.comments` | Reasoning, if given |
| Run link | Link to the flow run | Lets you debug while the run still exists |

Store discrete columns, not one long text note, so a report becomes a simple filter instead of manual reading.

My rule of thumb: log reminders and escalations to the same table with their own outcome value. "We emailed them three times" means nothing in an audit unless a row says so.

### Dataverse, SharePoint list or SQL?

Pick the store your team can run for years.

- **Dataverse:** relational, role-based security, and the place Microsoft already saves approval flows. Microsoft's approvals guidance also recommends storing approvals in Dataverse when a flow might run longer than 30 days.
- **SharePoint list:** quick to start and easy to view. Plan views, indexing and permissions early, because a list without a plan gets messy fast.
- **SQL:** full control if your organization already runs databases, but it needs real database operations.

My recommendation: start with a SharePoint list if you need something this week, keep the schema above, and move to Dataverse when volume or security needs grow. The schema matters more than the platform.

### How do I keep approval flows and logs working when people leave?

Never hard-code an approver's email address. Look up the approver at run time from a Microsoft Entra group, a SharePoint list or a Dataverse table that maps roles to people. When someone leaves, you change the membership, not the flow. Owner changes are a separate risk, covered in [recovering flows after the owner leaves](https://www.m365.fm/community/u/mirko-p/blog/recover-power-automate-flows-after-the-owner-leaves/).

Store the current stage of each request in your log store as well. If a run fails or times out, a new run can read that stage and continue from it, instead of starting the whole approval chain again. Microsoft's pattern for long approvals uses two flows with **Create an approval (v2)**: one sends the request, the other acts on the response.

For reminders, wait with a delay, check whether the approval is still pending, and only then send one specific reminder. If it is still ignored, escalate to a manager or a shared queue. One clear reminder with a due date beats a message every two hours. For error handling around these steps, see [try-catch and logging across child flows](https://www.m365.fm/community/u/mirko-p/blog/power-automate-try-catch-logging-nested-child-flows/).

## How do I check which runs my tenant still holds?

Open **My flows**, pick an approval flow, open its run history and look at the oldest run. Anything older is already gone. Start with your most audited process, add the log step, test it with one department, then roll it out.

## Sources

- [Limits of automated, scheduled, and instant flows](https://learn.microsoft.com/en-us/power-automate/limits-and-config)
- [Manage cloud flow run history in Dataverse](https://learn.microsoft.com/en-us/power-automate/dataverse/cloud-flow-run-metadata)
- [Power Automate activity logging (Power Platform admin)](https://learn.microsoft.com/en-us/power-platform/admin/logging-power-automate)
- [Get started with Power Automate approvals](https://learn.microsoft.com/en-us/power-automate/get-started-approvals)
- [Create and test an approval workflow](https://learn.microsoft.com/en-us/power-automate/modern-approvals)
- [Approvals connector reference](https://learn.microsoft.com/en-us/connectors/approvals/)
