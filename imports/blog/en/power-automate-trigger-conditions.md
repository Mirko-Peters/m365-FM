---
title: "Power Automate Trigger Conditions: Syntax, Examples and Fixes"
summary: "Power Automate trigger conditions are @ expressions that must be true before a flow starts. See where to add them, the syntax, examples and common fixes."
status: approved
publish: true
author: mirko-p
date: 2026-12-28
render: v2
topics: [power-automate, power-automate-trigger, power-automate-run-history, cloud-flows, sharepoint, dataverse]
video: dX3H6-0zjEE
video_title: "Power Automate: How to Build Flows That Don't Break at 3 AM"
video_date: 2026-12-26
keypoints:
  - "A Power Automate trigger condition is an expression that starts with @ and must be true before the flow starts."
  - "Several trigger conditions on one trigger are combined with AND by default. For OR logic, write one expression that starts with @or."
  - "A trigger condition blocks the run before it starts, while a Condition action inside the flow still uses a run and a Power Platform request."
  - "A condition such as Status equals Approved checks the current value, not the change, so any later edit to an approved item starts the flow again."
  - "The contains function is case-sensitive, so the text in a trigger condition should match the stored value exactly."
faq:
  - q: "Do trigger conditions reduce Power Automate costs?"
    a: "They can. Microsoft Learn calls trigger conditions especially important in pay-as-you-go environments, where each run is charged. In its example, 1,000 incoming invoices cause 1,000 runs without a condition, but only 50 runs if 50 invoices are approved and the trigger checks for that."
  - q: "How long can a trigger condition be?"
    a: "The Power Automate limits page lists 8,192 characters per expression. If you get anywhere near that, move the logic. Use a calculated status column in the source, a Dataverse row filter or a Condition action that a colleague can read."
  - q: "Can a trigger condition look up data in another list?"
    a: "No. The condition is checked before any action runs, so it can only work with what the trigger itself returns. Start the flow, get the other record with an action, check it in a Condition action and end the run early if it doesn't match."
  - q: "Can I use a trigger condition when an item is deleted?"
    a: "Yes, but only on the data that the trigger returns, so check a real run's outputs first. The SharePoint trigger When an item is deleted can also be used only by site collection admins. If you need the item's full data, a status such as Cancelled is easier to work with than a deletion."
---

Power Automate trigger conditions are expressions that must be true before a flow starts. You add them in the trigger's **Settings** under **Trigger conditions**, and each one starts with `@`, for example `@equals(triggerOutputs()?['body/Status/Value'], 'Ready')`. If the expression is false, the event is ignored and none of the flow's actions run.

## How do you add trigger conditions in Power Automate?

Open the trigger's settings, add an expression and save the flow. In the new designer:

1. Select **My flows**, choose the flow and select **Edit**.
2. Select the trigger, then **Settings**.
3. Next to **Trigger conditions**, select **+ Add** and enter the expression.
4. Select **+ Add** again for each further condition, then save.

### How do you build the expression without writing code?

Let the **Filter array** action write it, as Microsoft Learn describes:

1. Add a temporary **Filter array** action and create the condition there, with the trigger's dynamic content on the left side.
2. Select **Edit in advanced mode** and copy the expression.
3. Paste it into the trigger condition.
4. Delete the **Filter array** action.

I recommend this even if you know the syntax, because it picks up the column's internal name.

## What is the syntax for trigger conditions?

A trigger condition consists of `@`, a function that returns true or false, and a reference to the trigger's output. In `@equals(triggerOutputs()?['body/Status/Value'], 'Ready')`, `Status` is the column's internal name and `Value` is the text of the selected choice. The examples below follow documented functions. I haven't run them in a tenant, so replace the column names and test each one.

| Goal | Trigger condition |
|---|---|
| Choice column equals a value | `@equals(triggerOutputs()?['body/Status/Value'], 'Ready')` |
| Number is above a limit | `@greater(coalesce(triggerOutputs()?['body/Amount'], 0), 100)` |
| Column is not empty | `@not(empty(triggerOutputs()?['body/DueDate']))` |
| Email has an exact subject | `@equals(triggerOutputs()?['body/subject'], 'invoice approved')` |
| Skip changes by one account | `@not(equals(triggerOutputs()?['body/Editor/Email'], 'flow@contoso.com'))` |

The `coalesce` function returns the first value that isn't null. In the number example, an empty amount counts as 0.

### How do you combine multiple trigger conditions with AND or OR?

Separate conditions are combined with AND: by default, all of them must be met. For OR, put the tests into one expression:

`@or(equals(triggerOutputs()?['body/Status/Value'], 'Ready'), equals(triggerOutputs()?['body/Status/Value'], 'Urgent'))`

Only the outer function gets the `@`.

## Trigger condition, Dataverse filter or Condition action: which should you use?

Filter as early as you can. Use a trigger condition for most connectors, the built-in filters for [Dataverse](https://www.m365.fm/entity/dataverse/), and a Condition action only when the check needs data the trigger doesn't have.

| Option | Does a run start if the check fails? | Use it when |
|---|---|---|
| Trigger condition | No | The trigger output already contains the value |
| Dataverse **Filter rows** | No | A Dataverse row must match an OData expression, such as `firstname eq 'John'` |
| Dataverse **Select columns** | No, if an update contains none of the listed columns | Only updates to certain columns matter |
| Condition action | Yes, and it counts as a Power Platform request | The check needs a lookup in another source |

**Select columns** has three traps. It applies only to updates, not to created or deleted rows. It reacts when a listed column is part of the update request, even if the value stays the same. Lookup columns aren't supported.

## Why does my flow still run on every edit?

A trigger condition checks the current value, not what changed. With `Status equals Approved`, the condition is still true when someone fixes a typo in the approved item a week later, so the flow runs again.

An equals check on the status column can't detect the change from "not ready" to "ready" on its own. Add one of these:

- **Move the status on.** Let the flow set the status to "Processing" as its first step. Later edits no longer match "Ready".
- **Check which column changed.** In SharePoint, the action **Get changes for an item or a file (properties only)** shows which columns changed in a time window. The list must have versioning turned on, and this check happens inside the flow, so a run does start.
- **Make a second run harmless.** Store the source item's ID in the target record and look for it before you create anything.

### Do trigger conditions stop infinite loops?

Yes, if the flow's own update makes the condition false. A flow that starts on "Ready" and writes "Done" stops itself. A flow that starts on "Ready" and writes "Ready" doesn't.

The account check from the table works only if the flow writes through a dedicated account. If the connection belongs to a person, that person's real edits are skipped too. More patterns are in [how to stop a Power Automate infinite loop](https://www.m365.fm/community/u/mirko-p/blog/power-automate-infinite-loop-fix/).

## Why is my trigger condition not working?

Usually, the expression points to the wrong column name or value type. First, open the 28-day [run history](https://www.m365.fm/entity/power-automate-run-history/) and select **All runs**.

Microsoft's documentation is inconsistent. The troubleshooting page says an unmet condition shows up as a skipped check, while the page on customizing triggers says no run history is logged. So an empty history doesn't prove that the condition is fine.

Then work through this list:

1. **Remove the condition and test.** If the flow now starts, the expression is the problem.
2. **Read the raw trigger output.** Open that test run and copy the exact property name. SharePoint uses internal names, so "Risk Status" can appear as `Risk_x0020_Status` or `field_10`.
3. **Check the column type.** A choice column is an object, so compare its `Value`, not the column itself.
4. **Match the case.** `contains` is documented as case-sensitive, and a Microsoft reply on Q&A says the same about `equals`. Copy the value instead of typing it.
5. **Check the `@`.** Every trigger condition must start with it.
6. **Be careful with `utcNow()`.** Microsoft warns that `utcNow()` in a trigger input is calculated when you save the flow, not on each run. It doesn't say explicitly whether this includes trigger conditions, so I would keep time-based rules in a Condition action.

If the flow doesn't start even without a condition, look for a broken connection, missing permissions or a data policy that suspended the flow.

## How do you test a trigger condition before going live?

Test three cases: an item that matches, an item that doesn't, and a second edit to the item that matched. The third case shows whether later edits start the flow again.

A trigger condition doesn't catch errors after the start. If the flow calls [child flows](https://www.m365.fm/entity/child-flows/), pair it with [try-catch scopes and logging](https://www.m365.fm/community/u/mirko-p/blog/power-automate-try-catch-logging-nested-child-flows/).

## Sources

- [Customize your triggers with conditions (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/customize-triggers)
- [Optimize Power Automate triggers](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/optimize-power-automate-triggers)
- [Troubleshoot common issues with triggers](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/flow-run-issues/triggers-troubleshoot)
- [Trigger flows when a Dataverse row changes](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger)
- [Use expressions in conditions](https://learn.microsoft.com/en-us/power-automate/use-expressions-in-conditions)
- [Reference for functions in workflow expressions](https://learn.microsoft.com/en-us/azure/logic-apps/expression-functions-reference)
- [Limits of automated, scheduled and instant flows](https://learn.microsoft.com/en-us/power-automate/limits-and-config)
- [Power Platform request limits and allocations](https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations)
- [SharePoint connector reference](https://learn.microsoft.com/en-us/connectors/sharepointonline/)
- [Microsoft Q&A: Trigger condition on a SharePoint choice column](https://learn.microsoft.com/en-us/answers/questions/683521/trigger-condition-based-on-drop-down-choice-column)
- [Microsoft Q&A: Flow creates duplicate SharePoint items](https://learn.microsoft.com/en-us/answers/questions/6086584/power-automate-keeps-creating-duplicate-sharepoint)
- [Microsoft Q&A: Exclude a user in a trigger condition](https://learn.microsoft.com/en-us/answers/questions/222265/flow-trigger-condition-user())
