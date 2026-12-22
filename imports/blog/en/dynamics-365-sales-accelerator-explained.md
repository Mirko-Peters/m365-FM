---
title: "Dynamics 365 Sales Accelerator: What It Is and When It Fits"
summary: "Dynamics 365 Sales Accelerator is a guided seller workspace with a prioritized work list and sequences. Learn what it does, its license limits and fit."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [dynamics-365-sales-accelerator, dynamics-365-sales, sales-lead, sales-opportunity, dynamics-365-sales-insights]
video: n3kkmMOypFQ
video_title: "Dynamics 365 Sales Accelerator: Stop Wasting Selling Time"
video_date: 2026-12-11
keypoints:
  - "Sales accelerator is a workspace in Dynamics 365 Sales that helps sellers find the next best lead or opportunity to contact."
  - "Its two main parts are the work list for sellers and the sequence designer that sales managers use to define follow-up activities."
  - "Sales Hub includes sales accelerator with limited functions by default. Full capabilities need an administrator to configure the workspace."
  - "With a Sales Enterprise license you get 1,500 sequence-connected records per environment each month. For more capacity, Microsoft points to Sales Premium."
  - "The work list puts the record with the highest prediction score at the top, which assumes predictive lead and opportunity scoring are enabled."
  - "An organization can have up to 250 active sequences at a time. Sales accelerator is not supported on tablets and smartphones."
faq:
  - q: "Is Sales Accelerator a separate product from Dynamics 365 Sales?"
    a: "No. Sales accelerator is a feature inside Dynamics 365 Sales. It is included in the Sales Hub app, and an administrator turns on the full workspace under Sales Insights settings. Your customer records, opportunities and activities stay in Dynamics 365 Sales."
  - q: "What happens when we reach 1,500 sequence-connected records in a month?"
    a: "Microsoft Learn describes 1,500 records connected to any defined sequence per environment each month as the capacity limit under a Sales Enterprise license. Manual activities that are not connected to a sequence have no capacity limit. If you need more sequence capacity, Microsoft points to an upgrade to Sales Premium."
  - q: "Can sellers use Sales Accelerator on a phone?"
    a: "No. Microsoft Learn states that sales accelerator is not supported on mobile devices such as tablets and smartphones. Plan it as a desktop browser workspace for inside sales and account teams."
  - q: "Do sellers have to follow the order of the work list?"
    a: "No. The work list sorts records by priority, but sellers can filter, sort and group it, and they decide what to do first. A promised callback or an urgent customer issue can still come before the top item."
  - q: "How long do items stay on the work list?"
    a: "The work list shows records with activities due today or pending from earlier dates for the last 30 days. Records older than 30 days are removed automatically, and completed activities disappear after a refresh."
---

Dynamics 365 Sales Accelerator is a workspace inside Dynamics 365 Sales that tells sellers which lead or opportunity to work on next. It combines a prioritized work list, sales sequences that define follow-up steps, and the customer context of each record, so a seller starts the day from one list instead of an inbox, a calendar and a spreadsheet.

## What is Dynamics 365 Sales Accelerator?

Sales accelerator is a feature of Dynamics 365 Sales, not a separate CRM. Microsoft describes it as a tailored experience that reduces the time sellers spend finding the next best customer to contact. It builds a prioritized pipeline, offers context and surfaces recommendations through a sales sequence.

It has two main parts:

- **Work list:** a prioritized list of leads, opportunities, accounts and contacts with activities due, used by sellers.
- **Sequence designer:** used by sales managers to define which activities sellers perform, and in which order. Sellers can also build their own sequences.

The CRM still holds the customer records, the [opportunity pipeline](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-opportunity-management-explained/) and the activity history. Sales accelerator turns that large pool of records into a manageable daily view. The [Sales Accelerator entity page](https://www.m365.fm/entity/dynamics-365-sales-accelerator/) collects related topics.

## How does the Sales Accelerator work list decide priority?

The work list puts the record with the highest prediction score at the top. Microsoft Learn says the work list assumes predictive lead scoring and predictive opportunity scoring are enabled and models are generated, so without them the ordering loses its main signal.

The work list (Sales Hub > Change area > Sales > My Work > Sales accelerator) shows records assigned to you or your security role that have activities due today or pending from earlier dates. Those activities can be created manually or by a sequence. A few behaviors matter in daily use:

- Activities are shown for the last 30 days. Older records are removed automatically.
- Completed activities disappear after you refresh the list.
- Default filters cover Unopened, Followed, Due by (Today, From tomorrow, Overdue), Record type and Activity type (phone calls, email messages, tasks, meetings). Administrators can add custom filters.
- The **Up next** widget on a record shows the next best action for that record on the given date.

A prediction score is a signal, not a decision. In practice, let the list set the default order. A promise made in a meeting or a support escalation on a key account still beats the score.

## What is a sequence in Dynamics 365 Sales?

A sequence is a defined set of activities, in a defined order, that sellers perform as they handle records. It replaces "follow up better" with a concrete plan: for example, an introduction email, a phone call the next day, a wait period, then a second email if there is no reply.

Microsoft Learn groups sequence steps into four categories:

| Category | What it does |
|---|---|
| Steps | Engagement tasks such as email, phone call and task |
| Conditions | Choose the next path depending on whether a completed activity met a condition |
| Commands | Choose the next path based on a field value or a business process stage |
| LinkedIn | Add social selling activities to the sequence |

Sequences are created under **Change area > Sales Insights settings > Sales accelerator > Sequences > New sequence**. A sequence must be activated before sellers can connect records to it, and an organization can have up to 250 active sequences at a time.

My recommendation: start with one short sequence for new inbound leads, built from the steps your best sellers already use. Long, rigid sequences create work instead of removing it, and sellers will start skipping steps.

## What license does Sales Accelerator need?

Sales Hub includes sales accelerator with limited functions by default: sellers can view, search, filter and sort work list items created through the timeline for contact, opportunity, lead and account records. Sequences and the full workspace need configuration, and capacity depends on the license.

| Capability | Sales Hub default (no workspace setup) | Sales Enterprise (after setup) | Sales Premium (after setup) |
|---|---|---|---|
| Work list items created through the timeline | Yes: view, search, filter and sort | Yes | Yes |
| Sequence-connected records | Not available | 1,500 per environment per month | More capacity (upgrade path named by Microsoft) |
| Predictive lead and opportunity scoring | Not available | 1,500 records per environment per month | More capacity (upgrade path named by Microsoft) |
| Manual activities not connected to a sequence | Yes, from the timeline | No capacity limit | No capacity limit |

My sizing check: count how many new leads and opportunities you would put into sequences in a busy month. If that number is near 1,500 per environment, plan for Sales Premium before rollout, not after sellers hit the cap.

## How do you turn on Sales Accelerator?

Quick setup works with a Sales Enterprise license, which comes with the 1,500-record monthly capacity. An administrator opens **Change area > Sales Insights settings > Sales accelerator > Workspace > Quick setup**, adds security roles, optionally adds sample data in non-production environments, and chooses the record types and forms that show the Up next widget. Leads, opportunities, accounts and contacts are selected by default. After that, managers can build sequences and sellers see their items under **My Work > Sales accelerator**.

## Who should use Sales Accelerator, and where are its limits?

Sales accelerator fits teams that handle many leads with repeatable follow-up, such as inside sales, lead qualification and renewal teams. It helps less when deals are few, long and highly individual, because there the value lies in account planning rather than in a daily task order.

Limits to know before you decide:

- **No mobile support:** Microsoft Learn states sales accelerator is not supported on tablets and smartphones.
- **Scoring dependency:** the priority order assumes predictive scoring is set up and has generated models.
- **Process before tool:** a sequence encodes your follow-up rules. If the team has not agreed on what good follow-up looks like, the tool automates inconsistency.
- **Data quality:** the work list only knows the activities and records stored in Dynamics 365 Sales.

Sales accelerator also sits next to AI features in the same app. For a realistic view of those, read [Copilot in Dynamics 365 Sales: value vs hype](https://www.m365.fm/community/u/mirko-p/blog/copilot-in-dynamics-365-sales-value-vs-hype/) and [what relationship intelligence does in Dynamics 365 Sales](https://www.m365.fm/community/u/mirko-p/blog/what-is-relationship-intelligence-dynamics-365-sales/).

## Sources

- https://learn.microsoft.com/en-us/dynamics365/sales/sales-accelerator-intro
- https://learn.microsoft.com/en-us/dynamics365/sales/enable-configure-sales-accelerator
- https://learn.microsoft.com/en-us/dynamics365/sales/prioritize-sales-pipeline-through-work-list
- https://learn.microsoft.com/dynamics365/sales/create-and-activate-a-sequence
- https://learn.microsoft.com/en-za/dynamics365/sales/digital-selling
- https://learn.microsoft.com/en-us/dynamics365/sales/faq-digital-selling
