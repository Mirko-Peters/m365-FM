---
title: "Power Automate Infinite Loop: Stop a Flow Triggering Itself"
summary: "A Power Automate infinite loop happens when a flow updates the item that triggers it. Fix it with trigger conditions, column filters and an exit check."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [power-automate, power-automate-trigger, power-automate-concurrency-control, sharepoint, dataverse]
video: poYsPzmhsog
video_title: "How Runaway AI Agents, Power Automate Flows, and Copilot Drift Outpace Your Governance"
video_date: 2026-10-21
keypoints:
  - "A Power Automate infinite loop starts when a flow's action changes the same item or row that its trigger watches, so every run starts the next one."
  - "Trigger conditions live on the trigger's Settings tab. When a condition is false, the run history records a skipped check and no flow run starts."
  - "In the Dataverse trigger, Select columns limits update triggers to specific columns, but the flow still runs when those columns are sent with unchanged values."
  - "Concurrency control is off by default, which means unlimited parallel runs. Turned on, it allows 1 to 100 runs (25 by default) and can't be undone without re-adding the trigger."
  - "Microsoft turns off a cloud flow after 14 days of consistent throttling, or when its trigger or actions fail continuously for 14 days."
  - "Cloud flows run on an at-least-once design, so a flow should be idempotent and tolerate the same input twice."
faq:
  - q: "How do I stop a Power Automate flow that is looping right now?"
    a: "Open the flow's run history and select Cancel all flow runs. In the confirmation, tick the option to turn off the flow as well. Turning a flow off alone doesn't stop runs already in progress. While the flow is off, canceled runs that are still pending stay Waiting until you turn it back on. Fix the trigger, and turn the flow back on only after you have tested the change."
  - q: "Does a trigger condition use up runs or requests when it is false?"
    a: "When a trigger condition is false, Power Automate records a skipped trigger check instead of a flow run, so none of the flow's actions execute. That makes trigger conditions the cheapest place to stop a loop, because nothing downstream of the trigger runs."
  - q: "Why does my Dataverse flow still loop after I set Select columns?"
    a: "Microsoft Learn says the flow triggers when any listed column is included in the update request, even if its value did not change. If your own Update a row action writes that column back, it re-triggers the flow. Remove the column from the update or add a filter or trigger condition that checks the new value."
  - q: "Can two different flows cause an infinite loop together?"
    a: "Yes. Flow A updates an item that triggers flow B, and flow B updates something that triggers flow A. Microsoft also notes that copies of the same flow active in other environments can fire on the same condition. Look at every flow that writes to the list or table, not only the one that loops."
  - q: "Should I turn on concurrency control to stop a loop?"
    a: "Concurrency control limits how many runs execute at the same time. It slows a loop down but does not end it. Use it together with a trigger condition, and remember that once it is on you can only remove it by deleting and re-adding the trigger."
---

A Power Automate infinite loop happens when a flow changes the same SharePoint item or Dataverse row that its trigger watches, so each run starts another run. The fix is to make the trigger ignore the flow's own change: add a trigger condition, limit the trigger to the columns that matter, and give the flow a clear exit check before it writes anything back. If a flow is looping right now, cancel its runs and turn it off first (see below).

## Why does a Power Automate flow trigger itself?

A flow triggers itself when its action changes something its trigger is listening to. A classic case is a SharePoint flow on **When an item is created or modified** that ends with **Update item** on the same item.

The trigger can't tell a user's change from the flow's own change, so the update fires it again. A rule like "if status changes, update status" has no termination clause.

Two behaviors make loops worse:

- **Unlimited parallelism.** Concurrency control is off by default, and Microsoft Learn lists the concurrent run limit as unlimited in that state.
- **At-least-once delivery.** Actions in a run can execute more than once because Azure Logic Apps, the engine under cloud flows, uses an at-least-once design.

## How do you fix a Power Automate infinite loop?

You fix a Power Automate infinite loop by making the trigger skip the change the flow itself makes. Use one or more of these fixes.

| Fix | Where you set it | Stops the loop? | Best for |
|---|---|---|---|
| Trigger condition | Trigger > Settings > Trigger conditions | Yes, the run never starts | SharePoint and most connectors |
| Select columns | Dataverse trigger | Partly, only if the flow doesn't write those columns | Dataverse update triggers |
| Filter rows (OData) | Dataverse trigger | Yes, if the filter excludes the flow's result | Dataverse status logic |
| Check inside the flow | Condition action at the start | Yes, but a run still starts | Complex logic a trigger expression can't hold |
| Concurrency control | Trigger > Settings | No, it only limits parallel runs | Protecting downstream systems |

My rule of thumb: stop the loop at the trigger whenever you can. A condition inside the flow still creates a run every time, and those runs count toward your request limits.

### How do I add a trigger condition in Power Automate?

Open the flow, select **Edit**, select the trigger card, open the **Settings** tab and find **Trigger conditions**.

A trigger condition is an expression that must be true for the flow to start. When it is false, the run history shows a skipped check and no run starts. Check it under **My flows** > the flow > **All runs** (28-day run history).

Common loop-breaking conditions check one of these:

- **A status the flow sets.** If the flow sets Status to "Processed", the condition only lets items through whose status is not "Processed".
- **The modifying account.** If the flow writes with a dedicated service account, the condition skips changes made by that account.
- **A marker column.** A hidden yes/no column such as "FlowUpdated" that the flow sets and that users never touch.

Prefer the status check when the process already has one; it reads more clearly later than an account check.

## How do you stop a Dataverse flow from looping?

In the Dataverse trigger **When a row is added, modified or deleted**, use **Select columns** and **Filter rows** so the flow's own write doesn't match the trigger.

**Select columns** applies to the Update change type only. The flow triggers when any listed column is included in the update request, even if its value didn't change, and lookup columns aren't supported. If your Update a row action sends that column back, you still have a loop.

**Filter rows** takes an OData expression such as `statuscode ne 2`. The flow runs only when the expression is true after the change is saved, so it is a good place to exclude the state the flow itself writes.

The trigger is evaluated for every update to a row, even with identical values, so expect more runs than changes.

## Does concurrency control prevent infinite loops?

No. Concurrency control limits how many runs execute at the same time; it doesn't decide whether a run starts.

With concurrency control on, you set a degree of parallelism between 1 and 100; the limits page lists 25 as the default. Turning it on can't be undone without deleting and re-adding the trigger, so test it in a copy first. Microsoft's own coding guidance recommends leaving it at the default unless you have a reason.

Its value is a smaller damage radius: one run at a time gives a person time to notice. For throttling, see [Power Automate pagination and throttling limits](https://www.m365.fm/community/u/mirko-p/blog/power-automate-pagination-and-throttling-limits-for-large-datasets/) and the [concurrency control entity page](https://www.m365.fm/entity/power-automate-concurrency-control/).

## How do you stop a flow that is looping right now?

Open the flow's **Run history**, select **Cancel all flow runs**, and tick the option to turn off the flow in the confirmation. Turning the flow off on its own doesn't stop runs already in progress, and Microsoft notes that bulk cancellation can take up to 24 hours. While the flow is off, pending canceled runs stay **Waiting**, and the queue clears only after you turn the flow back on.

If nobody notices, the flow burns through request limits and gets throttled. If it keeps going, Microsoft turns it off. Microsoft Learn lists a limit of 100,000 Power Platform requests per 5 minutes, and states that a cloud flow that is consistently throttled, or whose trigger or actions fail continuously, is turned off after 14 days.

Don't rely on that: two weeks of loops means two weeks of duplicate updates.

### How do you find which flow is looping?

Look for a run count far higher than the number of real changes in the list or table. Then open the trigger and the last action: if the action touches a column the trigger watches, you have found the loop.

Also check:

- **Other environments.** Microsoft notes that copies of the same flow active in different environments can fire on the same condition.
- **Other flows on the same list or table.** Chained loops only show when you compare both flows.
- **Flow ownership.** Loops often live in flows nobody owns anymore. See [how to reassign orphaned Power Automate flows](https://www.m365.fm/community/u/mirko-p/blog/orphaned-power-automate-flows-reassign/).

## How do you design flows that can't loop?

Design every flow that writes back to its own source so a second run with the same input changes nothing. Microsoft calls this idempotent design.

Checklist:

1. Write down the exit state, for example "Status = Processed", before building the flow.
2. Put that exit state into a trigger condition or Dataverse filter.
3. Only write back the columns you actually changed.
4. In SharePoint, use **Get changes for an item or a file (properties only)** when you need to know which columns changed. It requires versioning on the list.
5. Test with two quick edits and check the run history for more runs than edits.

## Sources

- https://learn.microsoft.com/en-us/power-automate/triggers-troubleshoot
- https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/flow-run-issues/triggers-troubleshoot
- https://learn.microsoft.com/en-us/power-automate/limits-and-config
- https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger
- https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/optimize-power-automate-triggers
- https://learn.microsoft.com/en-us/connectors/sharepointonline/
- https://learn.microsoft.com/en-us/power-automate/how-tos-bulk-resubmit
- https://learn.microsoft.com/en-us/power-automate/disable-flow
