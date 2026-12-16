---
title: "Power Automate Scheduled Flow: Recurrence Setup and Pitfalls"
summary: "A Power Automate scheduled flow runs on a Recurrence trigger. Set interval, frequency, start time and time zone, then add actions to automate recurring work."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [power-automate, cloud-flows, power-automate-trigger, power-automate-run-history, premium-connectors]
video: BiQwBkL7bAU
video_title: "Power Automate Scheduled Flows: Beginner's Guide"
video_date: 2026-12-13
keypoints:
  - "A scheduled cloud flow starts on a clock through the Recurrence trigger, not on an event or a button press."
  - "Interval and frequency set the rhythm, for example every 1 day, every 2 weeks or once a month."
  - "In Power Automate, the recurrence interval has a minimum of 60 seconds and a maximum of 500 days."
  - "Set a start time: Microsoft lists a missing start time as the cause when a Recurrence trigger runs ahead of schedule."
  - "The Start time format ends in Z for UTC, so select a time zone if the start time should reflect your local time."
  - "A cloud flow whose trigger or actions fail continuously for 14 days is turned off."
  - "If a scheduled flow uses a premium connector, only the flow owner needs a Premium license."
faq:
  - q: "Can a scheduled flow run only on weekdays?"
    a: "Yes. Set Frequency to Week, then select Monday to Friday in On these days and choose the time in At these hours and At these minutes. The flow then skips Saturday and Sunday without any extra condition."
  - q: "Does a scheduled flow run when my computer is switched off?"
    a: "Yes. A scheduled cloud flow runs in the Microsoft cloud, so your laptop does not need to be on. This is different from a desktop flow, which needs a Windows machine that is available at run time."
  - q: "Can I change the schedule with Copilot?"
    a: "Yes. Microsoft Learn shows that you can open Copilot in the designer and type a request such as changing the interval from every week to every two weeks. Select Undo if the change is not what you wanted."
  - q: "Why did my scheduled flow stop running after a few months?"
    a: "A cloud flow whose trigger or actions fail continuously for 14 days is turned off. A flow that is not triggered for 90 days might be turned off; owners and co-owners are notified 30 days before that suspension. Flows owned by users with premium licenses or capacity licenses (Power Automate Process, per flow) are not subject to the 90-day suspension."
  - q: "How long can one run of a scheduled flow take?"
    a: "A single run can last up to 30 days, counted from its start time, including pending steps such as approvals. Run history is also kept for 30 days. Most scheduled flows finish in seconds, so this limit rarely matters."
---

A Power Automate scheduled flow is a cloud flow that starts at fixed times through the **Recurrence** trigger. You create a scheduled cloud flow, set the interval, frequency, start time and time zone, then add actions such as sending an email or updating a SharePoint list. The flow runs in Microsoft's cloud, even when your computer is off.

## What is a scheduled flow in Power Automate?

A scheduled flow is one of three cloud flow types in Power Automate. Microsoft Learn describes them like this:

| Flow type | Starts when | Microsoft's example | Good fit for |
|---|---|---|---|
| Automated cloud flow | An event happens | An email arrives from a specific person | Reacting to new items, mails, files |
| Instant cloud flow | Someone selects a button | Sending a reminder to the team | On-demand tasks |
| Scheduled cloud flow | A set time is reached | Daily data upload to SharePoint or a database | Reports, reminders, cleanup, checks |

My rule of thumb: if a task recurs because time passed, such as a weekly status email, use a schedule. If it recurs because something changed, such as a new invoice in a folder, use an automated flow. For an overview, see [What is Power Automate?](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-automate/).

## How do you create a Power Automate scheduled flow?

There are two ways to start.

**With Copilot:** sign in to make.powerautomate.com, select **Create with Copilot** on **Home** and describe the flow, for example "Create a flow that runs Monday every week starting next week, which sends an email that the report is due." Review the generated flow, select **Keep it and continue**, check that every connection has a green checkmark and select **Save**.

**Manually:**

1. Create a scheduled cloud flow.
2. Select the **Recurrence** trigger. In the new designer, the configuration pane opens on the left. In the classic designer, select **Show advanced options**.
3. Set **Interval** and **Frequency**.
4. Pick a **Time zone** and enter a **Start time**.
5. For **Day**, set **At these hours** and **At these minutes**. For **Week**, also pick **On these days**.
6. Add your actions and select **Save**.

Start small: one trigger, two or three actions, and a result you can check in the run history. Our [step-by-step guide to building your first flow](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/) covers testing in more detail.

## How do interval and frequency work in the Recurrence trigger?

Interval is a number and frequency is a unit of time. Interval 2 with frequency Week runs every two weeks.

Typical frequencies are **Minute**, **Hour**, **Day**, **Week** and **Month**. Power Automate limits the recurrence interval to a minimum of 60 seconds and a maximum of 500 days. With **Month**, the flow runs on the same date each month.

These Recurrence settings cover the most common schedules:

| Schedule | Interval | Frequency | Extra settings | Typical task |
|---|---|---|---|---|
| Every day at 8:00 | 1 | Day | At these hours: 8, At these minutes: 0 | Team reminder, daily file archive |
| Weekdays only | 1 | Week | On these days: Monday to Friday, plus hours and minutes | Daily check that skips the weekend |
| Every Monday morning | 1 | Week | On these days: Monday, plus hours and minutes | Weekly status report |
| Every two weeks | 2 | Week | On these days, hours and minutes | Sprint or pay-cycle reminder |
| Once a month | 1 | Month | Start time sets the date | Unpaid invoices, contracts about to expire |

## Why does my scheduled flow run at the wrong time?

Most "broken" scheduled flows run exactly as configured. The first row comes from Power Automate's troubleshooting guide. The other timing rows come from the Azure Logic Apps docs for the same Recurrence trigger, so treat them as likely causes.

| Symptom | Cause | Fix |
|---|---|---|
| Flow runs ahead of schedule, for example right after you save it | No start time set | Enter a start time for the first run |
| Runs one hour early or late after a clock change | No time zone selected (Logic Apps docs: daylight saving time can then shift the start time) | Select your time zone in the trigger |
| Run time slowly drifts | No specific hours and minutes (Logic Apps docs: later runs are then based on the last run time) | Set **At these hours** and **At these minutes** |
| Flow stopped running completely | Continuous failures for 14 days, or no trigger for 90 days | Check run history and owner notifications |

The time zone is the setting I see go wrong most often. The **Start time** format ends in Z, the marker for UTC, and the **Time zone** field decides whether the start time reflects local time, UTC or another zone. The Logic Apps docs add that, without a time zone, start times between 2:00 AM and 3:00 AM can become invalid or ambiguous around clock changes. Always select your local time zone and avoid that hour.

## When does a scheduled flow stop running?

Three documented rules can turn a scheduled flow off.

- A cloud flow whose trigger or actions fail continuously for 14 days is turned off.
- A cloud flow that isn't triggered within 90 days might be turned off. Owners and co-owners are notified 30 days before suspension. Flows owned by users with premium licenses or capacity licenses (Power Automate Process, per flow) are not subject to this.
- If the owner leaves the organization, the flow is downgraded to lower performance, all owners are notified, and it is turned off after 14 days if nobody acts.

Scheduled flows run unattended, so read [how to reassign orphaned Power Automate flows](https://www.m365.fm/community/u/mirko-p/blog/orphaned-power-automate-flows-reassign/) before someone leaves, not after.

## Which limits and licenses apply to scheduled flows?

Most limits never touch a simple scheduled flow.

- A run can last up to 30 days, and run history is kept for 30 days.
- A flow can hold up to 500 actions and 250 variables, with a nesting depth of 8.
- An outbound synchronous request times out after 120 seconds. Message size is 100 MB, or 1 GB with chunking.
- Concurrency control on triggers is off by default. Turned on, it accepts 1 to 100 parallel runs and defaults to 25.

On licensing, Microsoft 365 plans include standard connectors only. If a scheduled flow uses a premium connector, only the owner needs a Premium license. With instant flows, every user who runs the flow needs one. Check the connector tier before you build.

If a scheduled job outgrows Power Automate, read [when migrating to Logic Apps is worth it](https://www.m365.fm/community/u/mirko-p/blog/migrate-power-automate-to-logic-apps-when-worth-it/). More on the product is on the [Power Automate entity page](https://www.m365.fm/entity/power-automate/).

## Sources

- [Run flows on a schedule (Microsoft Learn)](https://learn.microsoft.com/en-us/flow/run-scheduled-tasks)
- [Run a Power Automate flow on a schedule (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/use-power-automate/9-schedule)
- [Overview of cloud flows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/overview-cloud)
- [Limits of automated, scheduled, and instant flows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/limits-and-config)
- [Schedule and run recurring workflows with the Recurrence trigger (Microsoft Learn)](https://learn.microsoft.com/azure/connectors/connectors-native-recurrence)
- [Schedules for recurring triggers in Azure Logic Apps (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/logic-apps/concepts-schedule-automated-recurring-tasks-workflows)
- [Power Automate licensing FAQ (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/power-automate-licensing/faqs)
- [Understand platform limits (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/understand-limits)
- [Troubleshoot common issues with triggers (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/triggers-troubleshoot)
