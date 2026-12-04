# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Automate Flow Stopped Working? Causes and Fixes (2026) (60 characters) |
| Meta description | Why Power Automate flows stop or turn off, how to spot failed runs early, and how to keep run history beyond 28 days. A beginner guide with checklists. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/power-automate-flows-stop-working/` |
| Main keyword | Power Automate flow stopped working |
| Search intent | Troubleshooting and prevention: "My flow stopped working or was turned off. Why, how do I fix it, how do I find out sooner next time, and how long is run history kept?" Audience: Microsoft 365 users and new makers who own a few flows |
| Secondary keywords | Power Automate flow turned off, flow not triggering, Power Automate run history retention, Power Automate failure notification, fix broken connection Power Automate, flow owner left the company, keep Power Automate run history, run after has failed |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,590 (H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Power Automate flow stopped working turned off run history retention 30 days". The first page holds Microsoft Learn troubleshooting pages ("Missing runs or triggers history for a flow", "Troubleshoot common issues with triggers", "Fix connection failures", "Troubleshoot flow errors"), several old community forum threads ("Microsoft turned off my flow due to failures but there's no run history"), a university IT notice about automatic flow shut-off, a Microsoft Q&A thread on 504 and 429 errors, and a short C# Corner post about the "Your flow has been turned off" email.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn troubleshooting pages | 400 to 1,500 each | official causes and click paths | split over five pages; the retention pages disagree (28 vs 30 days) |
| Community threads | 200 to 800 | real symptoms | from 2019 to 2022, partial answers |
| University notice, C# Corner | 300 to 600 | the 90-day rule in plain words | one cause only, no prevention |

**Gaps this article fills:** No page lists all the reasons a beginner's flow stops, in the order to check them, and then shows how to notice the next failure before a colleague does. This article brings the causes into one table, explains what Microsoft's failure emails do and do not cover, gives a five-minute weekly health check, and shows the beginner ways to keep a record longer than the run history. Deep error handling patterns (scopes, retry policies, logging frameworks) are only introduced. Unit 11 covers Logic Apps, unit 18 covers DLP policies.

---

# Power Automate Flow Stopped Working? Find the Cause and Keep It Running

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A Power Automate flow usually stops for one of six reasons: a broken connection, an owner who left or lost a license, a change in the data it reads, a trigger that no longer fires, a data policy that suspended it, or Power Automate turning it off after 14 days of continuous errors or 90 days without a run [1][3]. Open the flow's run history, find the step with the red mark, and fix the cause. Then make sure the next failure reaches a person: add co-owners, add a failure notification, and save the records you need, because run history disappears after about 28 to 30 days [1][4].

> **Key takeaways**
> - A flow that fails on every run for 14 days is turned off. A flow that is not triggered for 90 days might be turned off, with a warning to owners 30 days before [1].
> - Microsoft's per-run failure email covers only known, fixable causes, such as a broken connection, and is sent at most once every 28 days per flow [2]. A renamed column usually shows up only in the weekly digest [2].
> - Failure emails "are never sent to environment admins or tenant admins" [2]. If the owner is gone, nobody hears about it unless you planned for it.
> - Runs are kept in storage for 30 days [1], but the portal's run history view covers 28 days [3][4]. Plan with 28.
> - Run history is not an archive. If you need proof of an approval next year, write it to a SharePoint list or Dataverse inside the flow.

> **About this unit:** This is unit 10 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. In this unit you learn to spot failed flows early and keep the run history you need. The previous unit explained [who sees which data](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharing-permissions/) in Power Apps. The next unit covers [personalized emails, Dynamics 365 and Logic Apps](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-vs-logic-apps/).

## Why flows break in silence

The first video in this unit opens with a familiar story. A flow you built last month stopped working, and nobody told you. A report is no longer sent. A folder no longer fills up. The first person who notices is the one waiting for the result.

That is the uncomfortable part of Power Automate. By default, a flow stops at the moment one action fails. Every action runs only if the step before it succeeded. One failed step ends the run, nothing continues, and no message goes to the people who depend on the result.

The video uses a weekly report as its example. A flow pulls new rows from a table, builds a summary and emails it to the team every Monday. Someone renames the sheet. The step that reads the rows fails, the email is never sent, and the team assumes the numbers were fine because nobody said otherwise.

Two things are worth knowing before you fix anything:

- **Power Automate retries some failures on its own.** The video points out that this is why some errors take a while to show up. Retries help with short problems, such as a brief network glitch or a busy service. They do not fix a wrong value. An empty column is still empty ten minutes later.
- **Error handling is not error fixing.** A flow cannot rename a sheet back or fill a blank field by itself. What it can do is notice the problem, tell the right person, and stop the damage from spreading.

## Six reasons a Power Automate flow stops working

Most "my flow stopped working" cases fall into one of these groups. Check them in this order.

| # | Cause | What you see | Where to check |
|---|---|---|---|
| 1 | Broken or expired connection | Runs fail on the first action that uses the connection; often 401 or 403 errors | **Connections** page, status column [3] |
| 2 | Owner left, password changed or license removed | Every run fails; email alerts go to someone who no longer reads them | flow **Details**, owners list [2] |
| 3 | Data changed | A step fails with "not found" or a bad value after someone renamed a column, sheet, list or folder | the failed step's inputs and outputs [6] |
| 4 | Trigger no longer fires | No runs at all, not even failed ones | trigger conditions, **All runs** [3] |
| 5 | Suspended by a data policy (DLP) | "Looks like this workflow is disabled by your organization" | save the flow and read the flow checker [3] |
| 6 | Turned off by Power Automate | The flow is off; you may have received an email | flow **Details** [1] |

### Cause 1: a broken connection

Connections are the saved sign-ins a flow uses to reach Outlook, SharePoint, Excel or any other service. They break when "The password for the connection expires" or when a token lifetime policy expires the authentication token [3].

**Fix:** in Power Automate, go to **More** > **Connections**, find the connection, then "select the link next to the **Status** column, and follow the instructions" [3]. Microsoft's troubleshooting page describes the same fix for 401 and 403 errors: select **Reconnect**, sign in, and resubmit as needed [6].

### Cause 2: the owner is gone

A flow runs with the connections of the person who built it. When that person leaves the company, the account is disabled, and every run fails. Microsoft's failure alerts go to the owner and co-owners only, and "Failure alert emails are never sent to environment admins or tenant admins" [2]. So nobody hears about it.

**Fix now:** if the flow still has an active co-owner, it keeps running, but actions that use the departed person's connections "might fail" until someone changes those connections [8]. "If there's no active owner for a flow, ask an administrator to restore access by adding a co-owner" [8]. **Prevent:** add a co-owner to every flow that others depend on (more below). The m365.fm community post on [reassigning orphaned Power Automate flows](https://www.m365.fm/community/u/mirko-p/blog/orphaned-power-automate-flows-reassign/) walks through the admin side.

### Cause 3: the data changed

This is the most common cause in the videos and in real life. A column was renamed in a SharePoint list. An Excel table was moved. A Forms question was deleted. The flow still points to the old name.

**Fix:** open the failed run, select the step with the red mark and read its inputs and outputs. Microsoft points to **Inputs** to see "exactly what was sent, such as the request URL or row ID" and to **Outputs** for the service's "actual error message and status code" [6]. Errors 400 (bad request) and 404 (not found) usually mean the action is configured for something that changed [6]. Re-select the list, table or column in the action, save, and test.

### Cause 4: the trigger no longer fires

If you see no runs at all, the problem sits before the first action. Microsoft's trigger troubleshooting page lists the checks [3]:

- **Trigger conditions.** Open the trigger card, go to the **Settings** tab and look at **Trigger conditions** [3]. A condition that is never true means the flow never starts.
- **Skipped checks.** Under **My flows**, select the flow and **All runs**. "A skipped check means the trigger condition wasn't met, and the flow wasn't initiated" [3].
- **Permissions.** "Verify that you have access to the folders, sites, or mailboxes that the trigger uses" [3].
- **Premium connectors.** "To access premium, on-premises, and custom connectors, you need a standalone Power Apps or Power Automate license" [3]. Check the plan under the flow's **Details** [3].
- **Free plan delay.** On the free plan, a polling trigger that fires less than 15 minutes after the last run is queued until 15 minutes have passed [3]. That looks like a broken trigger but is not.

If none of this helps, Microsoft suggests simple steps: test the flow manually, remove and re-add the trigger, switch the connection, or turn the flow off and on [3]. Note that when you turn a flow back on, a polling trigger may process "all unprocessed or pending events" [3]. If your flow sends emails, that can mean a burst of old messages.

### Cause 5: a data policy suspended it

Your admin can set data loss prevention (DLP) policies that forbid certain connector combinations. "If your flow violates a DLP policy, the service suspends the flow and the trigger doesn't fire" [3]. To find out, edit the flow and save it. The flow checker reports the violation [3]. Only an admin can change the policy. Unit 18 explains [DLP policies](https://www.m365.fm/learn/course/power-platform-foundations/power-platform-dlp-policies/) from the beginning.

### Cause 6: Power Automate turned it off

Power Automate switches off flows in three situations, as of December 2026 [1]:

| Rule | Detail |
|---|---|
| Continuous errors | "A cloud flow that has a trigger or actions that fail continuously is turned off" after 14 days [1] |
| Constant throttling | A flow that is consistently throttled is turned off after 14 days [1] |
| No trigger activity | "A cloud flow that isn't triggered within a 90 day period might be turned off." Owners and co-owners are notified 30 days before and can turn it back on [1] |

The 90-day rule does not apply to "Flows owned by users with premium licenses or assigned capacity licenses (Power Automate Process, per flow)" [1]. It mostly hits flows that run once a quarter or once a year on a standard Microsoft 365 license. If you own such a flow, put a reminder in your calendar to check it a week before it is due.

## Read the run history like a pro

The run history is your first tool. Open **My flows**, select the flow, and look at the list of runs on the details page. Each run shows its start time, duration and status.

Open a failed run. In the **28-day run history** section, select the date of the failed run; "at least one step shows a red exclamation icon" [6]. Open that step to see the error and two panels:

- **Inputs:** what the step received. Look for empty values, wrong IDs or old names.
- **Outputs:** what the service answered, including the error message.

The video groups errors into four kinds, and the grouping is useful:

| Kind | What it means | Typical fix |
|---|---|---|
| Timeout | The service took too long to answer | Retry later; check if the service had an outage |
| Invalid value | The data itself was wrong or missing | Fix the data or make the field required |
| Throttling | The flow asked too much, too fast | Fewer runs, filters on the trigger, or a Process license for heavy flows [1] |
| Permission | The connection has no access | Reconnect, or ask for access to the site or mailbox |

After you fix the cause, select **Resubmit** to try the run again [6]. Errors 500 and 502 are usually temporary, and a resubmit is often all they need [6]. Be careful with flows that create items or send emails: a resubmit can create a duplicate if part of the run already succeeded.

The new designer also offers **Troubleshoot in Copilot**, which gives "a human-readable summary of the error and, when possible, suggests a solution" [6]. Treat it as a hint. Microsoft says it "might not work in all scenarios" [6].

Flow owners can also receive **repair tips** emails with a **Fix my flow** button when a cloud flow fails. They are optional and can be turned off per flow [6].

## What Microsoft tells you on its own

Before you build any alerts, know what you already get. Power Automate sends two kinds of failure emails [2]:

| Email | When it comes | Who gets it |
|---|---|---|
| Per-run failure alert | "Sent shortly after a specific flow run fails, when the system identifies a known, fixable issue" [2] | The owner of a personal flow; all co-owners of a shared flow ("Run-only users aren't included"); owner and co-owners of a solution flow [2] |
| Weekly failure digest | Once a week, "a summary of all flow failures across your environments over the past week, sent regardless of the failure type" [2] | Flow makers |

The fine print matters more than the table:

- Per-run alerts cover a short list of causes: broken or expired connections, throttled actions, AI Builder errors, desktop flow errors and known connector errors. "General action failures and cascade failures" do not trigger an alert [2]. A renamed column usually lands only in the weekly digest.
- "After a per-run alert email is sent for a flow, there's a 28-day cooldown period before another per-run alert can be sent for the same flow" [2].
- "Failure alert emails are never sent to environment admins or tenant admins" [2]. Admins use the **Monitor** area of the Power Platform admin center instead [2].
- Per-run alerts might not be on for every flow. Microsoft says to "verify that failure alerts are turned on in the flow settings" [2].

The result: the built-in emails are a safety net with large holes. For any flow that others depend on, add your own notification.

## Add your own failure notification

You do not need code for a first, useful alert. The idea comes straight from programming and the video explains it well: put the risky steps in one block, and add a second block that runs only when the first one fails. Developers call it try and catch.

A beginner version in the designer:

1. Add a **Scope** action and name it "Try". Move the main actions of your flow into it.
2. Below it, add a **Send an email (V2)** or **Post message in a chat or channel** action. Name it "Notify on failure".
3. On that action, open **Settings** and find **Run after**. Set it to run when the "Try" scope has failed or has timed out, not when it is successful. **Run after** lets you decide "what should happen if an action fails, times out, is skipped, or is successful" [7].
4. In the message, include the flow name and a link to the run, so the reader can open it in one click.
5. Send it to a shared mailbox or a Teams channel, not to yourself only.
6. Test it once: make the "Try" scope fail on purpose, for example by pointing an action at a list that does not exist, and check that the message arrives.

Microsoft's guidance describes the same idea: "Place your main actions in a "Try" scope and create a "Catch" scope for error handling. Configure the "Catch" scope to run if the "Try" scope fails" [7]. It also suggests recording error details in a SharePoint list and then notifying stakeholders [7]. Once this works, you can extend it with retry settings and a log. For a beginner, a message that reaches a channel the whole team reads already closes the biggest gap.

Do not overdo it. A flow that runs every five minutes and fails for a day sends 288 messages. People mute noisy alerts, and a muted alert is no alert. For frequent flows, send to a channel and fix the cause the same day.

## Who owns the flow when you are on holiday?

The slowest failure is the one that starts when the owner leaves. Plan ownership from the first day a flow matters to someone else:

- **Add a co-owner.** In **My flows**, select the flow, select **...** > **Share**, and enter a person or group. "The user or group you selected becomes an owner of the flow" [8]. Owners can view the run history, start or stop the flow, edit it and update connection credentials [8]. Co-owners also receive the per-run alerts; run-only users do not [2].
- **Prefer a group.** Microsoft's advice: "Use a list when the flow is connected to SharePoint, and use a group in all other cases" [8]. A group survives staff changes better than one named person.
- **Write a one-line description.** "Copies new Forms responses to the Room requests list. Owner: Facilities." Your successor will thank you.
- **Use a team connection where you can.** For important flows, ask IT whether a shared service account or solution with connection references is the standard. That is a step beyond this course, but you should know the question.

The m365.fm post on [moving flows to service principal ownership](https://www.m365.fm/community/u/mirko-p/blog/migrate-power-automate-flows-to-service-principal-ownership/) shows the long-term fix.

## Keep the run history you need

The second video in this unit makes one point and makes it hard: run history is not an archive. It compares it to a sticky note on the office fridge. Useful for a while, then it goes in the bin.

How long is "a while"? Microsoft gives two numbers, as of December 2026:

| Source | What it says |
|---|---|
| Limits page | "Run retention in storage: 30 days", calculated from the run's start [1] |
| Troubleshooting page for missing runs | "By default, flow run data is stored for 28 days" [4] |
| Trigger and flow troubleshooting pages | refer to "the 28-day run history" [3][6] |
| Cloud flow run history in Dataverse | "By default, flow run data is stored for 28 days" [5] |

Storage keeps 30 days, the portal shows 28. Plan with 28. The video says retention "depends on plan and license". That is outdated: the current limits page lists one value, 30 days, for all plans [1]. The idea behind it still holds. Do a quick check now: open one flow, scroll to the oldest run, and note the date. That is your window.

Microsoft's advice for anything older is plain: "you need to manually capture the run history before it's deleted" [4].

### Option 1: write your own record inside the flow

This is the beginner answer and usually the best one. Add one action at the end of the flow that writes what you need to a SharePoint list or a Dataverse table:

| Column | Example |
|---|---|
| Flow name | Promotion approval |
| Run date | 2026-12-04 09:14 |
| Item or request | Promotion, Jane Doe, Sales |
| Decision | Approved |
| Decided by | Department head |
| Comment | Budget confirmed |
| Link to run | the run URL |

That record stays as long as the list stays. It is searchable, it can be exported to Excel, and it is structured data rather than screenshots. The video's point about screenshots is fair: they show that something happened, but auditors want dates, names and decisions in a form they can check.

### Option 2: cloud flow run history in Dataverse

If your flow is part of a solution in an environment with Dataverse, every run can also be written to a Dataverse table called **FlowRun**, with start and end time, status, error code and error message [5]. Admins set the retention in the Power Platform admin center under **Settings** > **Product** > **Features** > **Cloud flow run history in Dataverse**, with 28 days (default), 14 days, 7 days or disabled [5]. Longer custom values, such as 60 days, are possible through a setting in the Organization table [5].

Know the limits before you rely on it [5]:

- "Only solution cloud flows, with their definitions in Dataverse, can have their run history stored in Dataverse."
- The data uses Dataverse database storage, which your organization pays for.
- The stream "isn't 100 percent lossless". The Power Automate portal remains the complete view.

So the FlowRun table is a good monitoring source. It is not a replacement for your own business record in option 1.

### Option 3: ask for more than a flow can give

If you need a legal audit trail for years, talk to your compliance team. Microsoft Purview audit and records management exist for that purpose. A flow can feed them, but a beginner's flow should not be the only evidence for a regulated decision.

## A five-minute weekly health check

Put this on your calendar for Monday morning:

1. Open **My flows** and sort by last modified. Look for any flow that shows **Off** or **Suspended**.
2. Open each flow that others depend on and look at the last seven days of runs. Any red?
3. Check your inbox and the team channel for failure messages and the weekly digest [2].
4. Open **Connections** and look for any status other than connected [3].
5. For flows that run rarely, check that the last run is less than 90 days old, or that you own a premium license [1].
6. Check that every important flow still has a co-owner who works here.

Five minutes. It turns "nobody noticed for three weeks" into "fixed on Monday".

## Worked example 1: the Forms flow that stopped on a blank field

A team built a flow in ten minutes: when a Microsoft Forms response arrives, create an item in a SharePoint list. It worked for months. Then one day a respondent skipped an optional question, the "Create item" step failed on a required list column, and the run stopped. No email arrived, because a bad value is a general action failure, not a known fixable issue [2]. The team found out three weeks later.

**What fixed it:**

1. In the run history, the red mark on "Create item" showed the empty value in its inputs.
2. The maker made the form question required and added a default value in the flow for older responses.
3. A "Try" scope and a "Notify on failure" action with **Run after: has failed** now post to the team channel [7].
4. A co-owner was added, so alerts reach two people [2].
5. The three weeks of failed runs were resubmitted from the run history, which still covered them [4][6].

Had they waited another week, the oldest failed runs would have been gone.

## Worked example 2: proving an approval 14 months later

This one comes from the second video. HR asks for proof of a promotion approval from 14 months ago. The director clicked **Approve** in Power Automate at the time. Today the run history is empty, because it only covers the last 28 to 30 days [1][4].

**What the team built for the future:**

1. After the approval action, a "Create item" step writes the decision to a SharePoint list "Approval log" with the columns from the table above.
2. The list sits in a site with restricted access for HR and the process owner.
3. A retention label on the list keeps the records for the period HR defines.
4. Approvals that might wait for weeks get reminders, because pending steps time out after 30 days [1].

**Result:** next time, the answer takes one search in a list, not an awkward meeting.

## Common mistakes

- **Trusting the built-in emails.** They cover only known causes and come at most once every 28 days per flow [2].
- **Sending alerts only to yourself.** When you are away, nobody acts.
- **No co-owner.** Alerts and fixes depend on one person [2].
- **Using run history as an archive.** It is gone after about four weeks [1][4].
- **Resubmitting without checking.** Partly successful runs can create duplicates.
- **Turning a flow off and on without thinking.** Polling triggers can then process old events [3].
- **Renaming list columns without checking flows.** Ask "which flows use this list?" before you change it.
- **Yearly flows on a standard license.** They might be turned off after 90 days without a trigger [1].

## Limits and licensing (as of December 2026)

- Run history: 30 days retention in storage, 28-day run history view in the portal; plan with 28 [1][3][4][6].
- Run duration: 30 days, including pending approvals [1].
- Turn-off rules: 14 days of continuous errors or throttling, 90 days without a trigger with a 30-day warning [1].
- Per-run failure alerts: known causes only, 28-day cooldown, never to admins [2].
- Dataverse run history: solution flows only, uses database storage, 28 days by default [5].
- Premium, on-premises and custom connectors need a standalone Power Apps or Power Automate license [3]. Power Automate Premium lists at $15.00 per user per month, paid yearly, on the US price page [9]. Premium owners are exempt from the 90-day rule [1].

## FAQ

### Why did my Power Automate flow stop working?

Usually because of a broken connection, an owner who left, a changed column or list, a trigger that no longer fires, a DLP policy, or an automatic turn-off [1][3]. Open the run history and look for the step with the red mark.

### Why was my flow turned off automatically?

Power Automate turns off flows that fail continuously for 14 days or are throttled for 14 days. Flows without a trigger for 90 days might be turned off, with a notice 30 days before [1].

### How long does Power Automate keep run history?

Runs are stored for 30 days from the run's start [1], and the portal's run history view covers 28 days [4][6]. Plan with 28 and save anything you need longer.

### Why is my flow not triggering?

Check trigger conditions, skipped checks under **All runs**, your access to the site or mailbox, premium licensing and DLP suspension [3].

### Who gets notified when a flow fails?

The owner, or all co-owners of a shared flow. Run-only users and admins do not get the per-run alert [2].

### How do I keep Power Automate run history longer?

Write a record to a SharePoint list or Dataverse table inside the flow. For solution flows, admins can also store runs in the Dataverse FlowRun table [4][5].

### How do I fix a broken connection in Power Automate?

Go to **More** > **Connections**, select the link next to the status and sign in again [3]. From a failed run you can also select **Reconnect** and then resubmit [6].

## Conclusion and next steps

Flows rarely break loudly. They stop on a renamed column, an expired password or an owner who left, and the first one to notice is often the person waiting for the result. The fix is a small set of habits: read the run history, know the 14-day and 90-day rules, add co-owners, add one failure notification that reaches a team, and write the records you need to a list before the run history expires.

Next steps:

1. Pick your most important flow and add a co-owner today.
2. Add a "Try" scope and a "Notify on failure" action to it.
3. Note the date of its oldest run. That is your history window.
4. If it handles approvals, add an approval log list.
5. Put the five-minute health check in your calendar.

The next unit, [Emails, Dynamics 365 and Logic Apps](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-vs-logic-apps/), shows how to send personalized emails and when a workflow belongs in Azure Logic Apps. If you are new to flows, start with [your first flow](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-for-beginners/). All units are on the [course page](https://www.m365.fm/learn/course/power-platform-foundations/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Limits of automated, scheduled, and instant flows (last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/limits-and-config (S)
2. Understand flow failure notifications (last updated April 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/understand-flow-failure-notifications (S)
3. Troubleshoot common issues with triggers (last updated August 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/triggers-troubleshoot (S)
4. Missing runs or triggers history for a flow (last updated September 4, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/flow-run-issues/missing-runs-or-triggers-history-for-a-flow (S)
5. Manage cloud flow run history in Dataverse (last updated May 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/dataverse/cloud-flow-run-metadata (S)
6. Troubleshoot a cloud flow (last updated October 31, 2026). Microsoft Learn. https://learn.microsoft.com/power-automate/fix-flow-failures (S)
7. Employ robust error handling (last updated July 11, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling (S)
8. Share a cloud flow (last updated November 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/create-team-flows (S)
9. Power Automate pricing (US). Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing/ (S)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 10 "Flows that keep working". Videos: gq_07XgEPIc "Stop Power Automate Flows From Breaking in Silence" and ThRtqO9EulE "Why Your Power Automate Run History Disappears (And How to Fix It)". German transcripts reviewed; no entries in `data/video_seo/en.json.gz`.
- Video flags: ThRtqO9EulE says retention "depends on plan and license"; the limits page now lists 30 days for all [1] (flagged in the text). It opens with an ad for a community event (not used). gq_07XgEPIc defers the exact retry count ("changes with plan"); not used.
- Boundaries: deeper error handling (retry policies, logging frameworks, Application Insights, automation center) belongs to the sister course and is only introduced here. DLP is unit 18 (linked), Logic Apps unit 11 (linked), first flows unit 2 (linked).
- Not from a source: the six-cause order, the health check, both worked examples (illustrative, example 2 based on the video's scenario), the 288-messages arithmetic (12 per hour × 24 hours), the approval log schema, the retention label suggestion in example 2.
- Retention: [1] gives 30 days run retention in storage; [3][4][6] describe the 28-day run history view; [5] is the separate Dataverse FlowRun default (28 days). Text says "plan with 28", consistent with unit 2.
- Volatile: limits [1], notification rules [2], Dataverse run history options [5], price [9].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the German transcripts of both videos and the sources above, all opened today.
- Internal links checked: course page (2x), units 2, 9, 11, 18 (slug list); community posts orphaned-power-automate-flows-reassign and migrate-power-automate-flows-to-service-principal-ownership (approved, publish true in imports/blog/en); entity mirko-peters.
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4589.
- Open: none.

### Round A: fact check 2026-12-04

- Fallback: the shared WebFetch budget was used up (rate limit on the first fetch), so Learn sources were read via curl from the MicrosoftDocs source files on raw.githubusercontent.com (power-automate-docs, powerapps-docs, power-platform).
- Confirmed on the limits page [1] (ms.date November 10, 2026): run retention in storage 30 days; turn-off after 14 days of errors or throttling; 90 days without trigger with 30-day notice and premium/Process exemption. Confirmed [5]: FlowRun 28/14/7 days or disabled, 60 days via Organization table, not lossless.
- Corrected: run history wording aligned with unit 2 ("30 days retention in storage, 28-day run history view, plan with 28") in key takeaways, retention section, FAQ, limits list and editorial notes. Writer's open issue closed.
- Word count (H1 to end of conclusion): 4597.
- Open: none.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer lists the six causes and the fix path before the first H2. Main keyword added to the causes H2. Meta character counts corrected (60, 151).
- Fixed a confusing sentence on the service principal post ("for the moment an owner has already left ... long-term fix").
- Links: course page 2x, previous unit 9 and next unit 11 correct; FAQ 7 questions.
- Word count (H1 to end of conclusion): 4590.
- Open: none.
