---
title: "Measure Microsoft 365 Copilot ROI: Metrics Beyond Usage"
summary: "Measure Microsoft 365 Copilot ROI by comparing workflow baselines with results, then use Copilot Dashboard usage only as context, not as proof of value."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [copilot, copilot-analytics, copilot-adoption, viva-insights]
video: _yy1w6k_YuE
video_title: "Is Microsoft Copilot Actually Worth It? The Truth About ROI"
video_date: 2026-10-28
keypoints:
  - "Microsoft's adoption guidance says usage measures such as active users, prompts sent and features used don't show on their own that work or business results improved."
  - "A Copilot ROI measurement starts before launch: record the workflow, the metric, the starting point and the target, ideally from the same source you will use for the result."
  - "Copilot assisted hours in the Copilot Dashboard are an estimate built from research multipliers, and Microsoft calls them broad approximations."
  - "Copilot assisted value is assisted hours multiplied by an hourly rate you can change, so it is modeled value, not measured savings."
  - "Microsoft states that Copilot is not likely to be solely responsible for metric differences shown in the Copilot Dashboard."
  - "My rule of thumb: report measured workflow results and modeled value in separate columns, and let finance choose the conversion method."
faq:
  - q: "Is the active users rate in the admin center a good ROI metric?"
    a: "No. Microsoft defines the active users rate as active users divided by enabled users, where active means a user tried a user-initiated Copilot feature in the timeframe. It tells you about reach, not about time saved or better output. Use it to find teams that never started, not to prove value."
  - q: "How long should I wait before judging Copilot ROI?"
    a: "Microsoft's guidance doesn't set a fixed period. When results are inconclusive, it asks whether the baseline was accurate, whether the workflow actually changed and whether enough time has passed. Check those three points before you call a pilot a failure."
  - q: "Can I compare Copilot users with non-users in the Copilot Dashboard?"
    a: "The dashboard has a comparison between groups feature that leaders and managers can use to compare two groups. Microsoft warns that seasonality, role shifts and organizational changes also move the numbers, so a difference between groups is a hint, not proof."
  - q: "Do I need Viva Insights licenses to measure Copilot impact?"
    a: "Not to view the Copilot Dashboard. Data processing starts with one assigned Copilot license, but features such as benchmarks, trendlines and the group-level manager view need at least 50 licenses. Microsoft's FAQ adds that leaders with a Viva Insights license can apply filters to adoption and impact metrics."
---

To measure Microsoft 365 Copilot ROI, compare a baseline of specific workflows (time, cycle time, output, errors) with results after rollout, using the business systems that already track that work. Copilot usage data from the admin center and the Copilot Dashboard adds context, but it doesn't prove value on its own. Then convert results with a method finance accepts.

Most Copilot business cases stall at the same point: leadership sees license counts and prompt totals, but nobody can say which piece of work got faster. This guide shows how to set up a measurement that holds up in a budget review, using Microsoft's own tools and guidance.

## Why don't Copilot usage numbers prove ROI?

Usage numbers show reach, not results. Microsoft's adoption guidance for measuring business impact makes the point directly: active users, prompts sent and features used show adoption, but high usage doesn't necessarily mean the work or the business results have improved.

The admin center usage report is useful, but look at what it measures:

- **Enabled users:** unique users with Copilot licenses in the timeframe.
- **Active users:** enabled users who tried a user-initiated Copilot feature in one or more apps.
- **Active users rate:** active users divided by enabled users.
- **Total prompts submitted** to Copilot Chat and the average per active user.

None of these tells you whether a contract review got shorter. A user who asks Copilot to rephrase one sentence a week counts as active, just like someone who prepares every customer meeting with it. If you want to find unused licenses rather than prove value, see [how to find inactive Microsoft 365 Copilot licenses](https://www.m365.fm/community/u/mirko-p/blog/find-inactive-microsoft-365-copilot-licenses-graph-power-bi/).

## What should you measure instead?

Measure workflows, then outcomes, then money, in that order. Microsoft's guidance moves from usage to workflow results, business value and financial terms. This table groups that progression into four layers:

| Layer | What it answers | Examples | Source of data |
|---|---|---|---|
| Usage | Are people using Copilot, and where? | Active users, usage levels, app breakdown | Admin center usage report, Copilot Dashboard |
| Workflow | Did the work itself change? | Days to first draft, selling hours per rep per week, records updated | CRM, ticketing, project or operational reports |
| Business outcome | Did it matter to the business? | Pipeline from extra selling time, cost of producing an asset | Finance and line-of-business reporting |
| Financial | Was it worth the spend? | Actual costs, financial value, payback period | Finance, using its accepted method |

My rule of thumb: if a metric can rise while nobody's work gets easier, it belongs in the usage layer. Keep it, but never put it on the ROI slide alone.

## How do you set a baseline for Copilot ROI?

Record the baseline before or at launch. For each workflow, Microsoft's guidance asks you to write down the workflow, the metric, the starting point and the target. Use the same source and method for baseline and result so the comparison is like-for-like.

A baseline record can be this simple (fill in your own values):

| Workflow | Metric | Starting point | Target | Source |
|---|---|---|---|---|
| First drafts of proposals | Days to first draft | Your current value | Your goal | Project or document tracking |
| Sales rep weekly work | Selling hours per rep per week | Your current value | Your goal | CRM |

Pick two or three workflows with a clear start and end, for example meeting preparation for managers, first drafts of proposals or onboarding packages in HR. Microsoft's Inside Track team, describing its own internal approach, uses the same pattern: define scenarios, measures, targets, baselines and a hypothesis first, then build the initiative and its tracking together.

Also check whether the baseline is accurate. Microsoft warns that a weak baseline can hide real gains or make normal variation look significant. A pilot group is a good place to test this; see [how to choose users and sites for a Copilot pilot](https://www.m365.fm/community/u/mirko-p/blog/copilot-pilot-group-users-and-sites/).

## What does the Copilot Dashboard tell you about impact?

The Copilot Dashboard in Viva Insights estimates impact; it doesn't measure it. Its Impact page shows Copilot actions taken, Copilot assisted hours, Copilot assisted value and a satisfaction rate.

- **Assisted hours** are an estimate of the time employees were assisted over the past 28 days. Meeting summaries count the meeting duration; search, summary and creation actions use fixed minutes per action based on Microsoft research. Microsoft calls these "broad approximations".
- **Assisted value** multiplies assisted hours by an hourly rate. You can change the rate and currency, but Microsoft notes the change isn't saved, so you reenter it each time.
- **Satisfaction rate** is the share of thumbs-up among all thumbs reactions and only appears with at least 30 responses from at least five users in the rolling 28 days.

Microsoft adds a warning worth quoting to any executive: "Copilot is not likely to be solely responsible for any metric differences shown in the dashboard." Seasonality, role shifts and organizational changes also play a part.

The dashboard is still valuable for spotting patterns. Usage levels separate power users (15 or more actions per week, in at least 9 of the past 12 weeks) from habitual and novice users. Uneven levels between departments are an early signal that training or guidance is missing. For setup and access rules, see the [Copilot Dashboard and usage report guide](https://www.m365.fm/community/u/mirko-p/blog/copilot-dashboards-excel-and-usage-reports-guide/).

## How do you calculate Copilot ROI from the results?

Translate measured workflow changes into money with a method your finance team already uses, and keep measured results apart from modeled value. Microsoft's guidance follows this sequence:

1. Confirm the workflow improved against its baseline.
2. Check Copilot usage for context, including assisted hours and value.
3. Link the workflow change to a business outcome without claiming AI alone caused it.
4. Translate results into financial terms with an accepted conversion method.
5. Assess the financials: actual costs, financial value, payback period and any extra investment for the next phase.
6. Recommend expanding, adjusting or stopping.

Microsoft offers an AI Leader Strategy Scorecard that holds the workflow, metric, baseline and target for each workflow, and an AI Leader ROI Worksheet to build the business impact report.

My recommendation: show three columns per workflow on every report: measured change, modeled value and assumptions. That makes it obvious which numbers come from your systems and which come from a multiplier.

## What should you do with Copilot ROI results after launch?

Treat the numbers as a feedback loop, not a quarterly report. When usage shows that most prompts are simple rewrites, target training at scenarios that are still missing. When one team proves a workflow gain, document its prompts and steps and share them with similar teams.

Microsoft's internal lessons point the same way: build measurement in from the start, expect adoption metrics early and outcome metrics later, iterate on scenarios, and accept negative results as useful data. A workflow that shows no gain after a fair test is a reason to adjust or stop, which is a valid ROI decision too. For broader rollout problems, see [why Microsoft 365 adoption stalls](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-adoption-problems-why-rollouts-stall-and-what-to-do/) and the [Copilot Analytics](https://www.m365.fm/entity/copilot-analytics/) overview.

## Sources

- [Microsoft Adoption: Measure business impact of Copilot](https://adoption.microsoft.com/en-us/copilot/measure-business-impact/)
- [Microsoft Learn: Microsoft Copilot Dashboard](https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard)
- [Microsoft Learn: Microsoft 365 Copilot usage report](https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage)
- [Microsoft Inside Track: Measuring the impact of Microsoft 365 Copilot and AI at Microsoft](https://www.microsoft.com/insidetrack/blog/measuring-the-impact-of-microsoft-365-copilot-and-ai-at-microsoft/)
