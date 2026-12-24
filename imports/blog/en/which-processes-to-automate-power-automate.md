---
title: "Which Processes to Automate First: A Power Automate Checklist"
summary: "Which processes to automate? Start with frequent, rule-based work that has few exceptions and a business owner. Use seven checks to automate, fix or redesign."
status: approved
publish: true
author: mirko-p
date: 2026-12-25
render: v2
topics: [power-automate, automation, process-mining, process-debt, cloud-flows, automation-bias]
video: WclLMtfkjV0
video_title: "Digitizing Chaos: The Psychological Trap of Frictionless Automation"
video_date: 2026-12-05
keypoints:
  - "Good automation candidates are highly procedural, prone to human error, clearly defined and part of normal operations."
  - "Microsoft's Well-Architected guidance advises against prioritizing tasks that rarely occur or need complex scripts to handle variable conditions."
  - "Process mining analyzes event logs from business systems. Task mining records what people do on their desktops."
  - "My rule of thumb: automate now if a process passes all seven checks, fix one or two weak points first, and redesign it if three or more fail."
  - "My conclusion: a successful flow run doesn't prove that the process worked, because workarounds outside the flow don't show up as failed runs."
  - "My recommendation: give every automated process a business owner who can change its rules, not just a maker who maintains the flow."
faq:
  - q: "How many processes should I automate at once?"
    a: "My recommendation: start with one per team. Run it through at least one full business cycle, such as a month-end close, and check the exceptions before you add the next one. Several new flows at once make it hard to see which rule is causing the rework."
  - q: "Do I need process mining before I build my first flow?"
    a: "No. In my view, following ten real cases from start to finish is enough for a small team process. I would use process mining when a process crosses several teams or systems, produces an event log and nobody agrees on how it really runs."
  - q: "What does process mining in Power Automate cost in licenses?"
    a: "Microsoft lists a 90-day trial with 100 MB per process. Each Power Automate Premium license adds 50 MB to a tenant-wide pool, up to 100 GB in total. Beyond that you need the Process Mining add-on, which adds another 100 GB."
  - q: "Can I automate a process that still needs human judgment?"
    a: "Yes, in part. Automate the collection, routing and record keeping, and leave the decision to a person. Microsoft's guidance says to give that person the context and information they need to make an informed decision."
  - q: "What should I do with a process I decide not to automate?"
    a: "Document it. Microsoft's Well-Architected guidance recommends a step-by-step checklist for operators when an operation stays manual. It adds that this documentation also helps you design automation for the process later."
---

The best processes to automate first are frequent, rule-based and stable, have few exceptions and belong to a named person in the business. Fix a process before you automate it if its rules are disputed, its exceptions are common or people need side messages to finish it. A flow makes such a process faster, not better.

## Which processes should you automate first?

Automate highly procedural tasks that are prone to human error. Microsoft's Power Platform Well-Architected guidance calls these "easy wins": they are clearly defined, free from variables that add complexity and part of normal operations. Its examples are admin tasks. Applying the criteria to business processes is my own step.

The same guidance names the opposite group. Don't prioritize tasks that rarely occur or that need complex scripts to handle variable conditions. It also asks for a "shelf-life that yields a return on the automation investment". I conclude that a process due for replacement next quarter is a weak candidate.

### Checklist: automate now or fix first?

Score each candidate process against these seven checks. They combine Microsoft's guidance with my own experience:

| Check | Automate now | Fix first |
|---|---|---|
| Frequency | Daily or weekly | A few times a year |
| Rules | Written down, same for every team | "It depends who you ask" |
| Exceptions | Rare and known by name | Common, handled by email or chat |
| Decision rights | One role decides per step | Several approvers, unclear order |
| Input data | Structured fields | Free text or missing values |
| Owner | A named person in the business | "IT runs it" |
| Lifetime | Stable for the next year | Policy or system change planned |

My rule of thumb for the result:

- **All seven in the left column:** build the flow.
- **One or two in the right column:** fix those points first.
- **Three or more in the right column:** redesign the process.

If several processes pass, I would start with the most frequent one. If a process passes except for one judgment call, automate the collection, routing and record keeping, and leave the decision to a person.

## When should you not automate a process?

Don't automate a process when the people who run it can't agree on how it should work. The flow would lock in one side's version, and everyone else would probably work around it.

These are the warning signs I watch for:

- **Side channels.** People need chats, reminders or phone calls to complete the official process.
- **Exceptions with a sponsor.** Nobody dares to remove one region's special path.
- **Approvals without a decision.** Someone approves every request and can't say when they would reject one.
- **"We already automated that."** Nobody has checked the outcome.

I read the last one as a form of [automation bias](https://www.m365.fm/entity/automation-bias/): people trust the result because a machine produced it. Together, these signs suggest [process debt](https://www.m365.fm/entity/process-debt/): shortcuts in rules and ownership.

## How do you fix a process before automating it?

Remove unnecessary steps, agree on one standard path and assign each decision to one role. I recommend this order, with the people who do the work:

1. Follow ten recent cases from request to result, including the messages around them.
2. Mark every step that nobody can justify and delete it.
3. List every exception. For each one, decide whether to retire it, make it a rule or handle it by hand.
4. Name the role that decides at each approval point.
5. Run the simplified version manually for a few weeks.

Don't skip step 5. If it fails by hand, I expect it to fail as a flow. For the build itself, see [Power Automate best practices: fix the process before the flow](https://www.m365.fm/community/u/mirko-p/blog/power-automate-best-practices-fix-process-first/).

## Can process mining show you what to automate?

Yes, if the process leaves an event log. [Process mining](https://www.m365.fm/entity/process-mining/) in Power Automate uses event logs from your systems to draw a map of how the process really runs. Microsoft lists discovering automation opportunities as one of its uses.

| | Process mining | Task mining |
|---|---|---|
| Looks at | Organization-wide processes | Tasks on a user's desktop |
| Data source | Event log with case ID, activity name and timestamp | Recorded user actions |
| Typical example | Order-to-cash, accounts receivable | Desktop steps in order fulfillment |
| Helps you decide | Where the process stalls or loops | Which manual steps to automate |

I look at two results first. **Rework Cases %** is the share of cases in which an activity or a sequence repeats. **Variants by frequency** shows the most common paths through the process. My reading: a few variants covering most cases plus low rework make a good candidate. If every case takes its own path, standardize first.

## How do you know you automated the right process?

Track the exception rate: divide the cases that needed manual intervention by all cases handled in the same period. This is my definition, not a Power Automate metric. The product reports run results, not workarounds.

**What Power Automate shows.** For a single flow, the **Analytics** page shows success and failure rates with a rolling 30-day history. The automation center has a **Flow runs error rate**, but for cloud flows it covers only solution-based ones.

**What you have to log yourself.** A run can succeed while someone reroutes the request by email. Add a small list or Dataverse table with four columns: case ID, date, reason and who stepped in. For longer storage, see [Power Automate run history retention](https://www.m365.fm/community/u/mirko-p/blog/power-automate-run-history-retention-audit-log/).

My rule of thumb, not a Microsoft threshold:

| Exception rate | What I do |
|---|---|
| Under 5% | Leave it alone and review as planned |
| 5% to 15% | Read the reasons and ask what changed in the business |
| Over 15% | Stop extending the flow and simplify the process |

## Who should own an automated process?

I recommend that a person in the business owns the outcome and a maker or IT team owns the flow. The business owner decides which rules and exceptions are valid. The flow owner keeps the flow running.

Set the review date before go-live. I recommend a monthly look at the exception rate and a full review every 90 days, with one of four results: keep, simplify, pause or remove.

Don't rely on the platform to clean up. Microsoft states that a cloud flow that isn't triggered for 90 days *might* be turned off, but flows owned by users with premium licenses or covered by assigned capacity licenses are exempt. When the owner has already left, start with [reassigning orphaned flows](https://www.m365.fm/community/u/mirko-p/blog/orphaned-power-automate-flows-reassign/).

To begin, list the processes your team has been asked to automate, run each one through the seven checks and build only those that pass all of them.

## Sources

- [Recommendations for implementing automation (Power Platform Well-Architected)](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/automate-tasks)
- [Overview of process mining and task mining in Power Automate](https://learn.microsoft.com/en-us/power-automate/process-advisor-overview)
- [Overview of task mining](https://learn.microsoft.com/en-us/power-automate/task-mining-overview)
- [Prepare processes and data for process mining](https://learn.microsoft.com/en-us/power-automate/process-mining-processes-and-data)
- [Visualize and gain insights from processes](https://learn.microsoft.com/en-us/power-automate/process-mining-visualize)
- [Explore Power Automate's automation center](https://learn.microsoft.com/en-us/power-automate/automation-center-overview)
- [Monitor your flows](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/monitoring-and-alerting)
- [Limits of automated, scheduled, and instant flows](https://learn.microsoft.com/en-us/power-automate/limits-and-config)
