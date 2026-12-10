---
title: "Viva Insights Privacy: What Your Manager Can and Can't See"
summary: "Viva Insights privacy explained: personal insights stay in your own mailbox, managers only see team-level patterns, and leaders see groups of at least five."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [viva-insights, differential-privacy, focus-time, copilot-analytics, exchange-online]
video: 6BDYanmbQdw
video_title: "Microsoft Viva Insights: Is Your Manager Actually Watching You?"
video_date: 2026-11-27
keypoints:
  - "Personal insights in Viva Insights are stored in your own Exchange Online mailbox, and Microsoft states your manager or admin can't view them."
  - "Team insights are computed from the manager's own activity data and don't show individual team members' collaboration habits."
  - "The minimum group size for aggregated Viva Insights views must be set to at least five people."
  - "Opting out removes your behavioral data from future row-level outputs, but not from aggregated insights such as organization insights."
  - "Viva Insights collects up to 27 months of collaboration data, starting with 13 months and growing through weekly refreshes."
  - "Microsoft says Viva Insights isn't designed to enable employee evaluation, tracking, automated decision-making, profiling or monitoring."
faq:
  - q: "Can my IT admin read my Viva Insights personal insights?"
    a: "No. Microsoft's personal insights FAQ states that your manager or system administrator can't view your personal data. The exception is mailbox delegation: someone with access to your mailbox can see personal insights inside your digest emails, but not in the Insights app."
  - q: "Does Viva Insights install tracking software on my computer?"
    a: "No. Microsoft's FAQ states that Viva Insights doesn't have any tracking software running on your computer. It works from Microsoft 365 data such as email, calendar, Teams calls and chats, not from keystrokes or screen activity."
  - q: "Does opting out of Viva Insights delete my data?"
    a: "No. Microsoft states that opting out doesn't delete a person's Viva Insights data. It stops your behavioral data from appearing in future row-level outputs, and opt-out changes take effect after one day. Aggregated insights and Copilot usage data are not covered by the opt-out."
  - q: "Who decides which Viva Insights privacy settings apply in my company?"
    a: "The Insights Administrator role configures settings such as the minimum group size, keyword suppression and domain suppression. Your organization is the data controller and Microsoft acts as the data processor. Ask your Insights Administrator or works council which settings are in place."
  - q: "Can a manager with only one direct report see that person's data?"
    a: "Not as an individual metric. Team insights are calculated from the manager's own email, meetings, chats and calls. Microsoft notes that the 1:1 card works even with a single direct report, but it only shows when the manager's last 1:1 was and when the next one is scheduled."
---

Viva Insights privacy works by level: your personal insights are stored in your own Exchange Online mailbox and only you can see them. Your manager sees team insights, which are computed from the manager's own activity and never show your individual collaboration habits. Leaders and analysts only work with aggregated, de-identified data for groups of at least five people.

This guide covers who sees what at each level, which safeguards enforce it, and where the privacy model has real limits.

## Can my manager see my Viva Insights data?

No. Microsoft states that your manager or system administrator can't view your personal data in [Viva Insights](https://www.m365.fm/entity/viva-insights/). What a manager gets instead is team insights, a mirror of the manager's own habits and their effect on the team.

Team insights are generated entirely from the manager's own account activity: their email, meetings, chats and calls. Microsoft's documentation is explicit: "With team insights, you can't see individual team members' personal collaboration habits." The manager can learn that they often send chats during the team's non-working hours. They can't look up how many meetings you attended last Tuesday.

## Who can see my data in Viva Insights?

Viva Insights shows the same underlying collaboration signals at four levels, and each level up shows less about any single person.

| View | Who uses it | What it shows | Individual data visible? |
|---|---|---|---|
| Personal insights | You | Your meeting, email and focus patterns, focus plan, quiet time | Only to you |
| Team insights | Managers with a Viva Insights subscription and at least one direct report | The manager's own habits, quiet hours impact, 1:1 cadence | No |
| Organization insights and Copilot Dashboard | Business leaders | Aggregated trends and Copilot usage for groups | No, aggregated with minimum group size |
| Advanced analysis | Insights Analysts | Custom queries on aggregated, de-identified metrics | De-identified rows, no download of raw HR data |

Managers get team insights only if they have a premium Viva Insights subscription and at least one person reporting directly to them in Microsoft Entra ID or the uploaded organizational data. Advanced analysis and the Copilot Dashboard require at least 50 assigned Viva Insights licenses, which can come from a mix of Copilot and Viva Insights licenses. If you are evaluating the leader view, my guide on [Copilot dashboards and usage reports](https://www.m365.fm/community/u/mirko-p/blog/copilot-dashboards-excel-and-usage-reports-guide/) covers it in more detail.

## What data does Viva Insights collect?

For aggregated views, Viva Insights uses header information from Microsoft 365 email and calendar items: sender, recipients, date and subject line for email, and organizer, attendees and duration for meetings. Teams calls and chats count as collaboration activities. Teams channel messages are not included.

Personal insights go one step further. Microsoft's personal insights FAQ lists statements people made in email body text as a data source, used to create task cards for your use only. That processing happens inside your mailbox, which is why it stays private.

Microsoft also states that Viva Insights doesn't run tracking software on your computer. It counts collaboration events; it doesn't record your screen, keystrokes or idle time.

My rule of thumb: if you can work it out yourself by scrolling through your calendar and sent items, Viva Insights can calculate it. If you couldn't, it can't.

## How does Viva Insights protect privacy for leaders and analysts?

Three mechanisms keep aggregated views from exposing individuals: a minimum group size, de-identification and [differential privacy](https://www.m365.fm/entity/differential-privacy/).

- **Minimum group size:** The Insights Administrator must set it to at least five. It applies to advanced analysis Power BI templates and to group comparisons in organization insights. An admin can raise it but not lower it below five.
- **De-identification:** Analysts work with aggregated and de-identified metrics. Nobody can download the raw organizational data that was uploaded, and admins and analysts can't see how attribute values map to individual people.
- **Differential privacy:** Viva Insights adds slight variations to the data so group totals stay accurate while no manager or leader can confidently infer anything specific about one person.

Admins can also suppress sensitive keywords in subject lines and meeting titles, so those items don't appear in any surface that uses Viva Insights data, including query output.

## Is de-identified the same as anonymous?

No. De-identified means names and direct identifiers are removed, not that a person can never be inferred. If an organization uploads detailed HR attributes such as job title, location and function, a small slice of data can narrow down to very few people.

My recommendation: treat the Insights Analyst role like access to an HR system. Microsoft itself says Viva Insights "is not meant for the general workforce." Keep the analyst group small, raise the minimum group size above five for sensitive departments, and upload only the HR attributes you actually need for the questions you plan to answer.

## Can you opt out of Viva Insights?

Yes. You can opt out of individual parts or of all of Viva Insights in the app settings, and you can opt back in later. Administrators can also turn off access for individuals or the whole organization.

There is an important limit: opting out excludes your behavioral data from future row-level outputs, and the change takes effect after one day. It doesn't apply to aggregated insights such as organization insights, to query results based on collaboration events like a meeting query, or to Copilot usage data. Opt-out also doesn't delete your existing data.

## How long does Viva Insights keep collaboration data?

Viva Insights initially processes 13 months of collaboration data and grows that history through weekly refreshes until it reaches 27 months. For Copilot metrics it keeps 13 months. Customers can request a shorter retention period, down to one month. For personal insights, daily data is stored for up to 35 days and weekly data for up to nine weeks.

## What should you do with your private view?

Because personal insights are visible only to you, you can use them as a calendar defense tool without anyone watching. The [focus plan](https://www.m365.fm/entity/focus-time/) books up to four hours of focus time on your calendar every day and mutes chats during those blocks. Quiet time silences Outlook and Teams mobile notifications outside the hours you set, and the Wellbeing tab shows how many days you kept it.

Microsoft's own position is that Viva Insights isn't designed for employee evaluation, tracking, profiling or monitoring. The design largely backs that up. The real questions for your organization are who holds the analyst role and which HR data gets uploaded. If you are planning a broader rollout, read why [Microsoft 365 adoption stalls](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-adoption-problems-why-rollouts-stall-and-what-to-do/) before you switch on the leader dashboards.

## Sources

- https://learn.microsoft.com/en-us/insights/teams-app-faq
- https://learn.microsoft.com/en-us/viva/insights/org-team-insights/team-insights
- https://learn.microsoft.com/en-us/viva/insights/use/pm-home
- https://learn.microsoft.com/en-us/viva/insights/advanced/setup-maint/privacy-settings
- https://learn.microsoft.com/en-us/viva/insights/advanced/reference/faq
- https://learn.microsoft.com/en-us/viva/insights/privacy/data-protection-summary
- https://learn.microsoft.com/en-us/viva/insights/Privacy/differential-privacy
- https://learn.microsoft.com/viva/insights/personal/overview/plans-environments
- https://www.microsoft.com/microsoft-viva/privacy
- https://support.microsoft.com/en-us/viva/insights/focus-plan-for-viva-insights
- https://support.microsoft.com/en-us/viva/insights/quiet-time-in-viva-insights
