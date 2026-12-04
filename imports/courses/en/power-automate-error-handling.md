# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Automate Error Handling: Try, Catch, Logs (2026) (52 characters) |
| Meta description | Make flows fail loudly: try and catch scopes, retry policies, failure alerts, logs beyond the 30-day run history and Application Insights. As of Dec 2026. (154 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/power-automate-error-handling/` |
| Main keyword | Power Automate error handling |
| Search intent | Practical: "How do I make my production cloud flows report failures reliably, which retry and timeout settings matter, and how do I keep a usable record after the run history expires?" Audience: makers and admins who already build flows and now run them in production |
| Secondary keywords | Power Automate try catch scope, configure run after, result() function, Terminate action failed, retry policy exponential, Power Automate run history retention 30 days, flow failure notification email, Application Insights Power Automate, automation center, resubmit flow run, flow turned off after 14 days |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4591 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Power Automate error handling try catch scope best practices 2026". Page one is led by Microsoft Learn (the error handling guidance and the scopes article), a Microsoft ISE engineering blog post, Matthew Devaney's standards series and several community tutorials (C# Corner, dev.to, LinkedIn posts).

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Employ robust error handling" (last updated July 11, 2025) | 1,200 | run after, scopes, `result()`, `workflow()` run link, retry, Terminate, Application Insights pointer | no retention numbers, no auto-off rules, no alert recipients, no logging design, no ownership |
| matthewdevaney.com "Power Automate Standards: Error-Handling" (modified November 13, 2025) | 1,000 | clean try, catch, finally pattern, error message extraction, run URL, example email | no retention, no logging outside run history, no Application Insights, no auto-off rules |
| devblogs.microsoft.com/ise "Power Automate error handling" (October 4, 2024) | 2,000 | try, catch, finally; Teams channel alerts; Application Insights | logging method described as unofficial; no retention; no ownership; no automation center |

**Gaps this article fills:** No ranking page combines the pattern with the production facts a flow owner needs as of December 2026: the 30-day run history, the 14-day auto-off rule, the 28-day approval wait, who really receives Microsoft's failure emails (and who never does), the native Application Insights export for Managed Environments, the automation center, and how to design a log you can still read in six months. This article covers all of that with Microsoft sources opened on December 4, 2026.

---

# Power Automate Error Handling: Flows That Never Fail Silently

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Good Power Automate error handling has four parts. Put the main actions in a `Try` scope, run a `Catch` scope only when `Try` fails or times out, log the failed action and a link to the run, then end with **Terminate** set to **Failed** [1]. Tune retry policies for transient errors, send alerts to a shared channel instead of one owner's inbox, and keep your own log, because run history is deleted after 30 days [2].

> **Key takeaways**
> - Run history is kept for 30 days from the run's start. A flow that keeps failing is turned off after 14 days [2].
> - Microsoft's per-run failure emails go only to owners and co-owners, only for known fixable causes, with a 28-day cooldown per flow. They are never sent to environment or tenant admins [3].
> - A `Catch` scope that succeeds makes the whole run look successful. End it with **Terminate** and status **Failed** [1].
> - Exponential retry is Microsoft's preferred policy. Medium and High profiles retry up to 12 times, the last interval about an hour, by default [1][2].
> - Native Application Insights export of cloud flow telemetry works for Managed Environments only, and it is not lossless [5].
> - An approval flow can wait 28 days, then the flow fails while the approval stays open in the action center [7].

> **About this unit:** This is unit 9 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers error handling, alerting and logging for production cloud flows. The previous unit covers [governance at scale with Managed Environments](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/). The next unit covers [Adaptive Cards and Copilot in flows](https://www.m365.fm/learn/course/power-platform-advanced/adaptive-cards-power-automate/).

## What this unit covers and what the videos say

A flow stops working and nobody hears about it until someone misses a report or an approval. That is how the first video, "Stop Power Automate Flows From Breaking in Silence", opens.

The first video explains try and catch without code. Its central point still holds: error handling does not prevent errors or repair a renamed column. It decides what happens next, so a broken flow reports itself instead of disappearing.

The second video, "Why Your Power Automate Run History Disappears (And How to Fix It)", covers the other half: run history is temporary, so you need your own record, which then enables restarts, dynamic approvers, reminders and escalation. Two notes:

- It opens with an event promotion for January 2027. That is an ad, not content.
- It says retention "depends on the plan and license". As of December 2026 the limits page lists one value: 30 days from the run's start [2]. The video's advice to check the official limits page is still right, because these numbers do change.

This article assumes you can already build a flow and write expressions. If not, start with [unit 2 on Power Automate and Power Fx](https://www.m365.fm/learn/course/power-platform-advanced/power-fx-in-power-automate/). Notifications as interactive Adaptive Cards are [unit 10](https://www.m365.fm/learn/course/power-platform-advanced/adaptive-cards-power-automate/). Moving flows between environments with pipelines is [unit 19](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/).

## Know the clock: limits that cause silent failures

Many "silent" failures are limits nobody planned for. The ones that matter, as of December 2026 [2]:

| Limit | Value | Why it matters |
|---|---|---|
| Run history retention | 30 days from the run's start | after that, the evidence is gone |
| Run duration | 30 days from the run's start | long waits fail at day 30 |
| Pending steps such as approvals | time out after 30 days | see the 28-day approval note below |
| Flow with continuous errors | turned off after 14 days | the flow stops running at all |
| Consistently throttled flow | turned off after 14 days | a Process license dedicates capacity and avoids throttling |
| Flow with no trigger activity | might be turned off after 90 days; owners and co-owners notified 30 days before | exempt for owners with premium licenses or flows with Process or per-flow capacity |
| Until loop iterations | default 60, maximum 5,000 | an unbounded loop ends early, not forever |

**The 14-day rule.** A flow that fails on every run for two weeks is turned off [2]. If nobody watches the failure emails, the first sign of trouble may be a flow that no longer exists in anyone's mind. Your alerting must reach a person well inside those 14 days.

**The approval clock.** The limits page says pending steps time out after 30 days [2]. The approvals known issues page is stricter: "An approval flow can wait for 28 days. If the wait time exceeds 28 days, that flow fails" [7]. The approval itself stays in the action center and must be removed by hand [7]. Design long approvals with reminders and escalation well before day 28, or split them into a request flow and a separate response flow. Our post on [approvals beyond the 30-day limit](https://www.m365.fm/community/u/mirko-p/blog/power-automate-approvals-beyond-30-day-limit-patterns/) shows patterns for this.

## What Power Automate does on its own when a flow fails

Before you build anything, know what you already get. Microsoft sends two kinds of failure email [3]:

| Email | When | Who gets it |
|---|---|---|
| Per-run alert | shortly after a failed run, only when the system finds a known, fixable cause (broken or expired connection, throttling, AI Builder errors, desktop flow errors, known connector errors) | owner of a personal flow; co-owners of a shared flow (not run-only users); owner and co-owners of a solution-aware flow |
| Weekly failure digest | once a week | summary of failures across your environments, including general action failures |

The details matter more than the table [3]:

- General action failures and cascade failures do not trigger a per-run alert. A failed **Update item** because a column was renamed usually shows up only in the weekly digest.
- After a per-run alert, there is a 28-day cooldown before another per-run alert is sent for the same flow.
- "Failure alert emails are never sent to environment admins or tenant admins."
- Per-run failure alerts are not on for all flows by default. Check the flow settings.

Repair tips emails add a **Fix my flow** link and a retry link [4]. They help a maker who reads email. They are not an operations process: if the owner is on leave or has left, nothing happens.

## Power Automate try catch pattern step by step

Microsoft's guidance uses scopes and **Run after** settings [1]. Every action can run after the previous one has succeeded, failed, been skipped or timed out [1]. Scopes let you apply that to a whole block.

### Build it

1. Add a **Scope** and rename it `Try`. Move the business logic inside.
2. Add a second **Scope** below it and rename it `Catch`. Open its **Settings**, then **Run after**, and select **has failed** and **has timed out** for `Try`. Clear **is successful**.
3. Inside `Catch`, add **Filter array**. Set **From** to `result('Try')` and filter for items whose `status` is `Failed` or `TimedOut`. Microsoft's example filters for `Failed` only [1]; without `TimedOut`, a timeout leaves the filter empty and your alert has no error message.
4. Add a **Compose** that builds a link to this run with `workflow()` [1].
5. Write a log entry and send a notification (next sections).
6. End `Catch` with **Terminate**, **Status** = **Failed**, and a short message such as "Invoice sync failed, see log" [1].
7. Optional: add a `Finally` scope that runs after `Catch` with all four run-after states selected (succeeded, failed, skipped, timed out). Use it for cleanup, such as releasing a lock column.

Step 6 is the one most people skip. If `Catch` handles the error and finishes cleanly, the run shows as **Succeeded**. Your run history, the automation center and any report on failed runs will then look clean while the business process failed.

### Expressions to copy

```text
Filter array, From:   @{result('Try')}
Filter array, Where:  @or(equals(item()?['status'], 'Failed'), equals(item()?['status'], 'TimedOut'))
```

```text
First error message (Compose):
@{first(body('Filter_array'))?['error']?['message']}
```

```text
Run link (Compose):
https://make.powerautomate.com/environments/@{workflow()?['tags']?['environmentName']}/flows/@{workflow()?['tags']?['logicAppName']}/runs/@{workflow()?['run']?['name']}
```

Microsoft's own example parses `workflow()` with **Parse JSON** first and then reads `tags.environmentName`, `tags.logicAppName` and the run [1]. The short form above reads the same properties directly. Test the link once in your tenant before you rely on it in alerts.

`result()` "returns the results only from the top-level actions and not from deeper nested actions such as switch or condition actions" [13]. A failure inside a condition shows up as a failed container. Keep `Try` flat, or call `result()` on the inner scope too.

Put everything that touches another system inside `Try`. If a flow has independent stages, use one `Try` and `Catch` pair per stage, so the log names the stage that failed.

### Child flows

Large solutions often split work into child flows. A child flow that fails returns an error to the parent, but the parent then sees only "the child failed". Give each child its own `Try` and `Catch`, have it return a structured response (status, message, run link) with **Respond to a Power App or flow**, and let the parent decide whether to continue. The automation center shows cloud flow runs grouped by top-level flow, so you can see which child caused a parent failure [6]. Our post on [try and catch logging across child flows](https://www.m365.fm/community/u/mirko-p/blog/power-automate-try-catch-logging-nested-child-flows/) goes deeper.

## Retry policies and timeouts

Many failures are transient: a 429 throttling response, a timeout, a short service outage. Microsoft states: "Exponential retry policies are preferred because they can extend the retry period over time and increase the chances of successfully completing the action" [1].

As of December 2026 the defaults depend on the performance profile [2]:

| Profile | Default retry behavior |
|---|---|
| Low | up to 2 retries at exponentially increasing intervals, last retry after about 10 minutes |
| Medium and High | up to 12 retries at exponentially increasing intervals, last retry after about 1 hour |
| Your own policy | up to 90 attempts, delay between 5 seconds and 1 day |

Practical rules:

- **Do not retry what cannot succeed.** A 400 bad request, a 403 forbidden or a 404 not found fails the same way every time. Microsoft's troubleshooting page treats 400 and 404 as configuration errors to inspect, and 401 and 403 as connection or permission problems to fix [4]. Retrying them only delays the alert.
- **Do retry 429 and 5xx.** Microsoft calls 500 and 502 failures "temporary or transient" [4]. The default policy already covers them in most cases.
- **Watch the total wait.** Twelve retries with intervals growing to an hour, inside a loop of 200 items, can turn one bad afternoon into a flow that runs for days. Lower the retry count inside loops, or move the risky call into a child flow with its own policy.
- **Set an action timeout for anything that waits on a person.** The **Timeout** field in the action settings takes an ISO 8601 duration such as `P3D` (three days); asynchronous waits are capped at 30 days [2]. When it expires, your `Catch` (set to "has timed out") takes over. That gives you reminders and escalation before the 28-day wall [7].

## Log outside the run history

Run history disappears after 30 days [2]. The automation center and the per-run alerts are views on the same short-lived data. If you must prove in March what happened in November, write it down yourself.

### Pick a store

| Store | Good for | Watch out |
|---|---|---|
| SharePoint list | small teams, standard licenses, readable by business users | views over 5,000 items hit the list view threshold; index and filter the date and status columns [9] |
| Dataverse table | audit-grade logs, row-level security, relationships to business records | needs premium licensing and Dataverse capacity; see [unit 5 on Dataverse](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-data-modeling/) |
| Application Insights | many flows, KQL queries, alert rules, dashboards | native export needs a Managed Environment; telemetry is "not 100% lossless" [5] |

A SharePoint list can store up to 30 million items [9], so size is rarely the problem. Views and queries are. Create indexed columns for `Created`, `Status` and `FlowName` before the list grows.

### A minimal log schema

| Column | Type | Example |
|---|---|---|
| FlowName | text | Finance - Invoice sync - Daily |
| RunId | text | 08584... from `workflow()?['run']?['name']` |
| RunLink | hyperlink | built with the Compose above |
| Stage | choice | Read, Transform, Write, Notify |
| Status | choice | Succeeded, Failed, TimedOut, Escalated |
| FailedAction | text | Update_item |
| ErrorMessage | multiline text | the message from `Filter array` |
| BusinessKey | text | invoice number, request ID |
| StartedUtc | date and time | `utcNow()` at the start of the run |

The business key is the column auditors ask for. It turns "what happened to request 4711?" into a filter.

### What to log

Microsoft warns that heavy custom logging "can result in excessive custom logging and an increased number of actions, which might negatively affect your workflow's performance" [1]. Log three things only:

1. **Failures**, always, from `Catch`.
2. **Key business events** that someone may need to prove later: an approval decision, a payment file sent, a record deleted.
3. **Checkpoints** in long flows, so a rerun can start from the last completed stage.

That third point is the basis of the second video's "restart from a known point" pattern. If each stage writes a checkpoint row with the business key, a rerun can check the log first and skip what is already done. Resubmitting a run in Power Automate replays it with the same trigger data [4], so make your actions idempotent: check whether the item already exists before you create it.

## Native monitoring: automation center and Application Insights

### Automation center

The automation center in Power Automate shows end-to-end automation health: total runs, error rate, error trends, runs by status and recent flow run failures [6]. The **Runs** tab groups cloud and desktop flow runs by top-level flow, and the **Errors** area lists top errors and the flows that fail most [6]. As of December 2026, a few things limit it [6]:

- Only owners of a flow (not co-owners) or users with environment-wide data access can see its runs. Co-owned and shared flows are not supported yet.
- Recommendations, such as sudden automation failures, require a Managed Environment.
- Some parts, such as process maps and work queue SLA status, are labeled preview.

Use it as a daily dashboard for the people who own production flows. It does not replace a log, because it reads the same 30-day run data.

### Application Insights

For many flows, Application Insights is the stronger option. Power Automate can export cloud flow telemetry to an Application Insights instance [5]:

- Flow runs land in the **requests** table; triggers and actions land in **dependencies** [5].
- Environment ID, flow ID and action names are in **customDimensions** [5].
- The feature "is turned on and supported for managed environments only" and is not available in GCC, GCC High or DoD [5].
- Telemetry is not transactional and "not 100% lossless". For a complete history, Microsoft points back to run history [5].

A query for failed runs of one flow, adapted from Microsoft's examples [5]:

```kusto
let myFlowId = 'paste-your-flow-id';
requests
| where timestamp > ago(1d)
| where customDimensions['resourceProvider'] == 'Cloud Flow'
| where customDimensions['signalCategory'] == 'Cloud flow runs'
| where customDimensions['resourceId'] == myFlowId
| where success == false
```

To alert on it, open the Application Insights instance, select **Alerts** > **Create an alert rule**, use **Server requests** > **Failed requests** for run failures or **Dependency calls** > **Dependency call failures** for action failures, set a threshold, and attach an action group [5]. Microsoft suggests an action group webhook that triggers a flow, so the alert can post a rich Teams message [5]. Keep that alert flow simple, so it does not fail for the same reason as the flows it watches.

Unit 8 explains [Managed Environments and their license rule](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/); check that before you plan on this export.

## Notifications people actually read

An alert is useful only if it reaches someone who can act and contains enough to act on.

**Where to send it.** Send failures to a shared Teams channel owned by the team that runs the business process, plus the flow's technical owner. Personal inboxes are the default, and they are exactly where alerts die.

**What to put in it.** Flow name, business key, failed action, the first error message, the time, and a "View run" link. Nothing else. Long JSON dumps go into the log, not into the message.

**How often.** For a flow that runs every five minutes, one broken connection produces hundreds of identical alerts. In `Catch`, check the log for an open failure of the same flow in the last hour and skip the notification if one exists. Microsoft calls frequent alerts that degrade the workflow an anti-pattern [1].

**Format.** A plain text post works. An Adaptive Card with a fact set and a **View run** button works better and is the subject of [unit 10](https://www.m365.fm/learn/course/power-platform-advanced/adaptive-cards-power-automate/). If your alerts still come from an old Office 365 connector webhook in a Teams channel, they stopped in May 2026; unit 10 covers the replacement.

## Ownership: the slowest silent failure

Flows run with the connections of the person who created them. When that person leaves, the flow keeps running until their account is disabled or their password changes, then fails on every run. Fourteen days later it is turned off [2]. Per-run alerts go to the owners, who are gone [3].

Plan ownership from the first production release:

- Put production flows in **solutions** with **connection references**, not direct connections. This is also required for clean deployments (see [unit 19 on ALM](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/)).
- Give every production flow at least one co-owner, ideally a security group, so per-run alerts reach more than one person [3].
- Use a service account or a service principal for business-critical flows. Our post on [moving flows to a service principal](https://www.m365.fm/community/u/mirko-p/blog/migrate-power-automate-flows-to-service-principal-ownership/) walks through it.
- Review, once a quarter, which flows are owned by users who left or changed roles.

## Troubleshooting a failed run quickly

When an alert arrives, work in this order:

1. **Open the run link.** Find the action with the red mark [4].
2. **Read inputs and outputs** of the failed action. Most 400 and 404 errors are visible there: a wrong ID, a missing column, an empty value [4].
3. **Check the connection** for 401 and 403. Reconnect under **Connections** and resubmit [4]. If the flow works in Power Automate but fails when started from SharePoint, Teams or Excel, check Conditional Access: Microsoft points to the **Microsoft Flow Service** application as a common mismatch [4].
4. **Use Troubleshoot in Copilot** in the new designer. It gives "a human-readable summary of the error and, when possible, suggests a solution" [4][8]. Treat it as a hint, not a diagnosis; Microsoft says it "might not work in all scenarios" [4].
5. **Fix, then resubmit.** Resubmit replays the run with the same trigger data [4]. If your actions are not idempotent, check the log first so you do not create duplicates.
6. **Close the log entry** with the cause and the fix.

## Worked example: the invoice sync that "worked yesterday"

A finance team runs a scheduled flow every night. It reads new invoices from a SharePoint library, writes a summary row to a Dataverse table and posts a report to a Teams channel. It has no error handling. In November, the finance lead notices that the report has not arrived for nine days.

**What happened.** The flow's creator moved to another team and lost access to the finance site. Every run failed at **Get files** with a 403. Per-run alerts went to his mailbox. On day 14 the flow would have been turned off [2][3].

**The rebuild:**

1. The flow moves into a solution with connection references owned by a finance service account. A security group of three finance analysts becomes co-owner.
2. Three stages, each with its own `Try` and `Catch`: Read, Write, Notify.
3. Each `Catch` writes a row to a SharePoint log list (schema above) and posts a short card to the finance operations channel with the run link.
4. The **Get files** and **Add a new row** actions keep the default exponential retry. The **HTTP** call to the ERP system gets a lower retry count, because a 400 from the ERP means bad data, not a busy server.
5. Each `Catch` ends with **Terminate** set to **Failed**.
6. A second, tiny flow runs every morning, reads the log for yesterday and posts "Invoice sync: OK" or "Invoice sync: no run logged" to the channel. That catches the case where the main flow never started at all, which no `Catch` can see.

A heartbeat check is the only way to detect a flow that is turned off, has a broken trigger, or was deleted.

## Worked example: an approval with reminders and escalation

The second video builds approvals that survive the run history. Here is a compact version that respects the 28-day limit [7]:

1. The trigger creates a row in an **Approvals log** list with the business key, the requester and status "Pending".
2. The approver is looked up dynamically, for example the requester's manager from Office 365 Users, so you never hard-code a person.
3. **Start and wait for an approval** sits in a `Try` scope with a **Timeout** of `P3D`.
4. A `Catch` configured for "has timed out" sends a reminder, increments a counter in the log and loops back with **Do until**, at most three times. The loop needs a clear exit for every outcome; Microsoft warns that loops which do not handle all outcomes can get stuck [7].
5. Each iteration creates a new approval request, and the timed-out one is not withdrawn. Say in the reminder that only the newest request counts.
6. After the third timeout, the flow escalates to the next manager and records "Escalated" in the log.
7. Every decision, with approver, time and comments, is written to the log.

Do not split **Create an approval** and **Wait for an approval** far apart. If someone responds before the flow reaches the wait action, the flow can get stuck [7]. For agent-based approval processes in Copilot Studio, see [unit 16](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-approvals/).

## Power Automate error handling checklist

- [ ] Trigger has a filter condition, so it does not run on every irrelevant change
- [ ] Business logic sits in one or more `Try` scopes
- [ ] Each `Catch` runs on **has failed** and **has timed out**
- [ ] Each `Catch` logs, notifies a channel and ends with **Terminate** set to **Failed**
- [ ] Retry policy reviewed for HTTP, custom connector and premium actions; lower inside loops
- [ ] Human waits have an explicit **Timeout** below 28 days
- [ ] A log outside run history, with a business key and indexed columns
- [ ] A heartbeat check for business-critical scheduled flows
- [ ] Solution with connection references; at least two owners
- [ ] Per-run failure alerts turned on in the flow settings

## Common mistakes

- **`Catch` without Terminate:** the run shows Succeeded [1].
- **Relying on the owner's inbox:** per-run alerts skip general action failures and never reach admins [3].
- **Run history as audit trail:** gone after 30 days [2].
- **Retrying 4xx errors:** only delays the alert.
- **Approvals without a timeout:** the flow fails at day 28 [7].
- **Logging every action:** slows the flow [1].
- **No heartbeat:** a flow that never starts produces no error to catch.

## Limits and licensing (as of December 2026)

- Application Insights export of cloud flow telemetry requires a Managed Environment and is not available in GCC, GCC High or DoD [5]. Application Insights itself is billed in Azure.
- Automation center recommendations require a Managed Environment; work queue data requires Power Automate Premium [6].
- Power Automate Premium lists at $15.00 per user per month (paid yearly), Power Automate Process at $150.00 per bot per month (paid yearly) on the US price page [10]. A Process license also dedicates capacity that helps against throttling [2].
- Troubleshoot in Copilot works only in the new designer [4][8].

## FAQ

### How do I add error handling to a Power Automate flow?

Put the main actions in a scope named `Try`. Add a second scope named `Catch` and set its **Run after** to **has failed** and **has timed out**. Inside `Catch`, read the errors with `result('Try')`, log them, notify someone, and end with **Terminate** set to **Failed** [1].

### How long does Power Automate keep run history?

As of December 2026, 30 days from the run's start [2]. Write important events and failures to your own log in SharePoint, Dataverse or Application Insights if you need them longer.

### Why did my flow turn off by itself?

A cloud flow whose trigger or actions fail continuously for 14 days is turned off, and so is a flow that is consistently throttled for 14 days. Flows without trigger activity for 90 days might be turned off unless the owner has a premium license or the flow has capacity assigned [2].

### Who gets the email when a flow fails?

Owners and co-owners, not run-only users, and never environment or tenant admins. Per-run alerts are sent only for known, fixable causes, with a 28-day cooldown per flow. A weekly digest summarizes other failures [3].

### How do I get the error message from a failed action?

Use **Filter array** on `result('Try')` with the condition `status` equals `Failed` (add `TimedOut` if `Catch` also handles timeouts), then read `error.message` from the first item [1]. Store it in your log and in the notification.

### Can I monitor Power Automate with Application Insights?

Yes, for Managed Environments. Runs arrive in the requests table and actions in dependencies, and you can create alert rules on failed requests or dependency failures [5].

### How do I restart a failed flow from where it stopped?

Power Automate can only resubmit the whole run with the same trigger data [4]. To restart from a known point, write a checkpoint to your log after each stage and let the flow skip stages already marked complete.

## Conclusion and next steps

A flow that fails silently is a design choice, usually an accidental one. The fix is small and repeatable: `Try` and `Catch` scopes, a `Terminate` that tells the truth, sensible retries, alerts to a shared channel, a log that outlives the 30-day run history, and owners who are still in the company.

Next steps:

1. Pick your three most important production flows and run them against the checklist above this week.
2. Create a log list with the schema in this article and wire one `Catch` to it.
3. Build a heartbeat flow for one scheduled process.
4. Continue with [unit 10: Adaptive Cards and Copilot in flows](https://www.m365.fm/learn/course/power-platform-advanced/adaptive-cards-power-automate/) to turn your alerts into cards people act on.

The full course outline is on the [Power Platform Advanced course page](https://www.m365.fm/learn/course/power-platform-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened on December 4, 2026. (S) = opened and checked in this session. Dates are the "last updated" dates shown on the page.

1. Employ robust error handling (last updated July 11, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling (S)
2. Limits of automated, scheduled, and instant flows (last updated November 11, 2026; ms.date November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/limits-and-config (S)
3. Understand flow failure notifications (last updated April 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/understand-flow-failure-notifications (S)
4. Troubleshoot a cloud flow (last updated October 31, 2026). Microsoft Learn. https://learn.microsoft.com/power-automate/fix-flow-failures (S)
5. Set up Application Insights with Power Automate (last updated September 18, 2025). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/app-insights-cloud-flow (S)
6. Automation center (last updated March 7, 2026, per footer). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/automation-center-overview (S)
7. Known issues (approvals) (last updated April 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/approvals-known-issues (S)
8. Get started with Copilot in cloud flows (last updated September 18, 2026). Microsoft Learn. https://learn.microsoft.com/power-automate/get-started-with-copilot (S)
9. Manage large lists and libraries. Microsoft Support. https://support.microsoft.com/en-us/office/manage-large-lists-and-libraries-b8588dae-9387-48c2-9248-c24122f07c59 (S)
10. Power Automate pricing (US). Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing/ (S)
11. Devaney, M.: Power Automate Standards: Error-Handling (modified November 13, 2025). https://www.matthewdevaney.com/power-automate-standards-error-handling/ (S, competitive analysis only)
12. Microsoft ISE Developer Blog: Power Automate error handling (October 4, 2024). https://devblogs.microsoft.com/ise/power-automate-error-handling/ (S, competitive analysis only)
13. Handle errors and exceptions in Azure Logic Apps (last updated July 10, 2026). Microsoft Learn. https://learn.microsoft.com/azure/logic-apps/error-exception-handling (S; Logic Apps is the engine behind cloud flows)

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 9 "Flows that never fail silently". Videos: gq_07XgEPIc "Stop Power Automate Flows From Breaking in Silence" (concepts still valid), ThRtqO9EulE "Why Your Power Automate Run History Disappears (And How to Fix It)" (opens with an event ad; says retention "depends on plan and license", the limits page now lists 30 days [2]). German transcripts of both videos were used; `data/video_seo/en.json.gz` has no entries for these IDs.
- Boundaries: Adaptive Card design and Teams connector retirement are unit 10; Managed Environments and DLP are unit 8; ALM and pipelines are unit 19; agent approvals are unit 16. Sister course Power Platform Foundations is not linked (not live).
- Deviations from `microsoft-power-platform-guide.md` (Unit 9): added the 28-day approval wait [7] (the guide only had 30 days); per-run alert rules, cooldown and "never to admins" [3]; Application Insights export details, Managed Environment requirement and KQL [5]; automation center limits [6]; troubleshooting order and Conditional Access hint [4]; retry defaults per profile with the Low profile value [2].
- Our recommendations, not Microsoft statements: staged `Try` scopes, the log schema, alert throttling, the heartbeat flow, lowering retries in loops, `P3D` timeout example, quarterly ownership review, both worked examples (illustrative).
- `result()` top-level behavior now sourced from the Logic Apps error handling page [13]. Not found in a Microsoft page today: the ISO 8601 format of the action **Timeout** field (the 30-day cap for asynchronous waits is in [2]); standard designer behavior, test before publishing. The `error.message` path in the `Filter array` output is our expression, test it in a tenant.
- Volatile, recheck: limits [2], notification rules [3], Application Insights requirements [5], automation center preview labels [6], prices [10].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 9 section of `microsoft-power-platform-guide.md`, course data (`data/courses.json`, `data/course_videos.json`), German transcripts of gq_07XgEPIc and ThRtqO9EulE, and 10 Microsoft sources opened today (plus two competitor pages).
- Re-verified from the guide: [1][2][9]. New: [3][4][5][6][7][8][10].
- Internal links: course page (3x), units 8 and 10 (previous, next), units 2, 5, 16, 19; blog posts `migrate-power-automate-flows-to-service-principal-ownership`, `power-automate-approvals-beyond-30-day-limit-patterns`, `power-automate-try-catch-logging-nested-child-flows` (keys present in `data/sidebar_related.json`); entity `mirko-peters`. Links not tested live.
- Word count (`wc -w`, H1 to end of conclusion): 4598.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Rechecked today: [1] error handling guidance, [2] limits (30-day retention and duration, 14-day auto-off, 90-day rule, Until 60/5,000, retry defaults, 90 attempts, 5 s to 1 day), [3] failure notifications (owners/co-owners, 28-day cooldown, never admins, not on by default), [5] Application Insights (Managed Environments only, not in GCC/GCC High/DoD, not lossless), [7] approvals known issues (28-day wait), [10] prices ($15 Premium, $150 Process). All confirmed.
- Corrected: the Medium/High retry profile does not retry "over about an hour"; the last interval is about one hour [2] (key takeaway and loop warning reworded).
- Writer open issue `result()` depth: now sourced with an exact quote from the Logic Apps error handling page (new source [13]); wording adjusted to "top-level actions only".
- Writer open issue action timeout `P3D`: ISO 8601 format of the designer Timeout field not found on a Microsoft page today; kept as designer behavior with the 30-day cap for asynchronous waits from [2]. `error.message` path remains our expression (test in tenant).
- Approvals "28 days" confirmed verbatim [7].

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer before the first H2 answers "how do I handle errors in Power Automate" with the four-part pattern; kept.
- SEO: meta title 52, description 154 characters; keyword added to two H2s (try catch pattern, error handling checklist); FAQ 7 questions; course page linked 2x; previous (unit 8) and next (unit 10) links match the slug list.
- Expert fixes: `Catch` filter now includes `TimedOut` as well as `Failed` (a timeout otherwise leaves the filter empty and the alert without a message; our expression, test in a tenant); approval escalation example now notes that each loop iteration creates a new request and the timed-out one stays open.
- Cut filler (intro sentence, two redundant lines). Word count 4,591.
