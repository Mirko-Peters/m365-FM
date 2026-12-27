---
title: "Approval Cycle Time: How to Measure and Reduce It"
summary: "Approval cycle time runs from the first request to the final decision. Learn which timestamps to log, what to report and how to shorten it with Power Automate."
status: approved
publish: true
author: mirko-p
date: 2026-12-28
render: v2
topics: [power-automate, teams-approvals, dataverse, power-bi, process-debt]
video: oXZXodN9Gss
video_title: "The Hidden Process Trap: Why Your Business Is Busy But Slow"
video_date: 2026-12-26
keypoints:
  - "Approval cycle time is the elapsed time from the first submission of a request to its final decision, including waiting and corrections."
  - "Power Automate approvals are saved in Dataverse, where the Approval table has Created On, Completed On and Result columns."
  - "The Created On date of a Power Automate approval misses any delay before the flow ran, so the original submission time needs its own column."
  - "Report the median, the 90th percentile and the return rate together, because an average hides requests that got stuck."
  - "Power Automate limits a flow run to 30 days, including pending approvals, but Microsoft's known-issues page says approval flows fail after waiting 28 days."
faq:
  - q: "What is a good approval cycle time?"
    a: "There is no single benchmark that fits every approval, because amount, risk and number of approvers differ. Set a target per request type from your own baseline. My recommendation is to aim first at the 90th percentile, since the slowest requests cause most of the chasing."
  - q: "Should approval cycle time be measured in calendar or business hours?"
    a: "Use calendar time for the headline number, because that is what the requester experiences. Use business hours for approver targets, so weekends and holidays don't count against a person. Label the unit in every report."
  - q: "Do I need a premium license to track approval cycle time?"
    a: "Not necessarily. The Approvals and SharePoint connectors are standard connectors in Power Automate, so a flow can log timestamps to a SharePoint list. The Microsoft Dataverse connector is premium. Check the current licensing guide before you design around Dataverse tables."
  - q: "Can Power Automate run history serve as the approval record?"
    a: "No. Microsoft lists run retention of 30 days, calculated from the start of the run, so older runs are gone when you want a yearly comparison or an audit answer. Write the timestamps and the decision to a list or table as part of the flow."
  - q: "Does an approver's vacation count toward the cycle time?"
    a: "Yes, because the request is still waiting. Name a deputy for every approval role before the absence. The assigned approver can also reassign a request on the Approvals page in Power Automate, but the requester can't."
---

Approval cycle time is the elapsed time from the first submission of a request to the final decision. To measure it, log a timestamp at every handoff in Power Automate. To reduce it, find the stage with the longest wait and fix that stage first. In email approvals, check for unclear ownership and incomplete requests before you blame slow approvers.

## What is approval cycle time?

The formula is: approval cycle time = final decision time minus first submission time. Every wait, question and correction in between counts. If a request is sent back and resubmitted, the clock keeps running.

Don't confuse it with these terms:

- **Stage wait time:** from assigning a request to one approver until that approver responds.
- **Touch time:** the minutes someone actually spends reviewing the request.
- **Return rate:** the share of requests sent back at least once for missing or wrong information.

An invented example: a purchase request is submitted on Monday at 09:00 and approved the following Monday at 09:00. Three people spent ten minutes each on it. The cycle time is seven days, but the touch time is 30 minutes. Only cutting the wait saves days.

## Why do email approvals take so long?

Email approvals take long because an email thread has no status, no enforced owner and no required fields.

| What you see | Likely cause | First fix |
|---|---|---|
| "Is this the latest version?" | Attachments copied across threads | One record per request, with a link instead of a file |
| Requests bounce back | Missing cost center, supplier or reason | Required fields at submission |
| "Who has this now?" | Routing lives in someone's memory | Written routing rules and a visible current owner |
| Small requests wait as long as large ones | The same path for everything | Fewer stages for low-risk requests |

Problems like these add up to [process debt](https://www.m365.fm/entity/process-debt/). A reminder can't complete an incomplete request.

## How do you measure approval cycle time before automating?

Rebuild the timeline of recent requests from the emails. Without this baseline, you can't show that a new flow improved anything.

1. Choose one request type, such as purchases above a set amount.
2. Pick 30 consecutive completed requests. Thirty is my rule of thumb.
3. Note the first submission, each forward to a new person, each return and the final decision.
4. Calculate the total time and the wait per stage.
5. Mark every request that was sent back, with the reason.

In the video, a fictional manufacturer cuts its average procurement cycle from nine days to two and a half. That is an illustration, not a benchmark.

## Which timestamps should Power Automate record?

Record the first submission, every assignment, every response and the final decision. [Power Automate](https://www.m365.fm/entity/power-automate/) approvals already store part of this in [Dataverse](https://www.m365.fm/entity/dataverse/).

The Approval table (`msdyn_flow_approval`) includes these columns:

| Column | Logical name | Use |
|---|---|---|
| Created On | `createdon` | Start of this approval |
| Completed On | `msdyn_flow_approval_completedon` | End of this approval |
| Result | `msdyn_flow_approval_result` | Final outcome |
| Status Reason | `statuscode` | Separates completed from expired, canceled or abandoned |

**The gap to watch:** Created On is when the approval record was created, not when the requester first asked. If a request sat in a mailbox for two days before the flow ran, those days are missing. A resubmission that starts a new approval also resets the date.

My recommendation is a small log of your own, in a SharePoint list or a Dataverse table, with one row per stage: request ID, first submitted, stage name, assigned to, assigned on, responded on, outcome and return reason. Keep the request ID the same after a correction. For the approval action itself, see [Teams Approvals and Power Automate approval workflows](https://www.m365.fm/community/u/mirko-p/blog/teams-approvals-and-power-automate-approval-workflows/).

If auditors need to see changes to the request itself, Dataverse auditing records who changed a record, when, and the previous value. Turn it on for the environment, table and columns; the logs use Dataverse log capacity.

## How do you report approval cycle time in Power BI?

Report the median (a typical request), the 90th percentile (the slow ones) and the return rate.

This DAX needs a `Requests` table with one row per request, so group the stage log by request ID first. I haven't tested it on a live model:

```dax
-- Calculated column
Cycle Days =
IF (
    NOT ISBLANK ( Requests[DecidedOn] ),
    DATEDIFF ( Requests[SubmittedOn], Requests[DecidedOn], HOUR ) / 24
)

-- Measures
Median Cycle Days = MEDIAN ( Requests[Cycle Days] )
P90 Cycle Days = PERCENTILE.INC ( Requests[Cycle Days], 0.9 )
```

Show open requests separately, sorted by age. Otherwise the stuck ones stay hidden.

## How do you reduce approval cycle time with Power Automate?

Start with the stage that waits longest. I recommend this order:

1. **Stop incomplete requests at the door.** Use a form or app with required fields. This should lower the return rate.
2. **Remove stages that never change the outcome.** If a stage approved every request in your sample, ask its owner which risk it covers. Keep controls that policy or separation of duties requires.
3. **Route by risk.** Put thresholds in a table the process owner can edit, not in someone's memory.
4. **Run independent reviews in parallel.** Sequential waits add up; parallel reviews take as long as the slowest one.
5. **Escalate by age.** A daily scheduled flow can find open stages past their target and notify the approver, then the deputy.

The Power Automate approval type decides how waiting adds up:

| Approval type | When it finishes | Good fit |
|---|---|---|
| First to respond | After any one approver responds | A team where any member may decide |
| Everyone must approve | After all respond, or after one rejection | Independent reviews, such as finance and security |
| Sequential approval | After each approver in order responds | A later decision that depends on an earlier one |

Power Automate limits a run to 30 days, including pending approvals, but Microsoft's known-issues page says an approval flow fails after waiting 28 days. Plan for 28. The approval stays in the action center after the flow fails. For slower processes, use [patterns for approvals beyond the 30-day limit](https://www.m365.fm/community/u/mirko-p/blog/power-automate-approvals-beyond-30-day-limit-patterns/).

## How do you check that approval cycle time really improved?

Compare the same request type, start point and metrics before and after. Then check three side effects:

- **Return rate:** if it rises, you approve faster but receive worse requests.
- **Bypass rate:** count decisions still made by email. They don't appear in your report.
- **Rejection rate:** a sudden drop to zero can mean that people click Approve without reading.

My recommendation: change one stage at a time, name a process owner, and review the numbers monthly. To decide where to begin, use the [checklist for choosing which processes to automate](https://www.m365.fm/community/u/mirko-p/blog/which-processes-to-automate-power-automate/).

## Sources

- [Get started with approvals in Power Automate](https://learn.microsoft.com/en-us/power-automate/get-started-approvals)
- [Top scenarios with approval flows](https://learn.microsoft.com/en-us/power-automate/approvals-howto)
- [Known issues with approvals](https://learn.microsoft.com/en-us/power-automate/approvals-known-issues)
- [Limits of automated, scheduled, and instant flows](https://learn.microsoft.com/en-us/power-automate/limits-and-config)
- [Approval (msdyn_flow_approval) table reference](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/reference/entities/msdyn_flow_approval)
- [Approvals connector reference](https://learn.microsoft.com/en-us/connectors/approvals/)
- [SharePoint connector reference](https://learn.microsoft.com/en-us/connectors/sharepointonline/)
- [Microsoft Dataverse connector reference](https://learn.microsoft.com/en-us/connectors/commondataserviceforapps/)
- [Manage Dataverse auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing)
- [DATEDIFF function (DAX)](https://learn.microsoft.com/en-us/dax/datediff-function-dax)
- [MEDIAN function (DAX)](https://learn.microsoft.com/en-us/dax/median-function-dax)
- [PERCENTILE.INC function (DAX)](https://learn.microsoft.com/en-us/dax/percentile-inc-function-dax)
