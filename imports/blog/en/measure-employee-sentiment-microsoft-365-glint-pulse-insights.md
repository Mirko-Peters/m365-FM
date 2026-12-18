---
title: "Measure Employee Sentiment in Microsoft 365 with Viva Surveys"
summary: "Measure employee sentiment in Microsoft 365 with Viva Glint surveys, Viva Pulse check-ins and the Copilot Dashboard sentiment view, not with activity counts."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [viva-glint, viva-pulse, viva-insights, copilot-analytics, copilot-adoption]
video: PfTUE3FF0VY
video_title: "The Green Dashboard Trap: Why Your KPIs Are Lying to You"
video_date: 2026-12-10
keypoints:
  - "Microsoft 365 measures employee sentiment through surveys: Viva Glint for organization-wide engagement programs and Viva Pulse for short team check-ins."
  - "Viva Glint hides rated scores for groups under 5 respondents by default, and comments for groups under 10, unless an admin changes the thresholds."
  - "Copilot in Viva Glint summarizes open-ended comments into up to 10 themes from up to 8,000 comments and returns nothing below the confidentiality threshold."
  - "The Copilot Dashboard has a sentiment section that shows survey results from Viva Glint, Viva Pulse or an admin-uploaded .csv file."
  - "The Copilot Dashboard satisfaction rate needs at least 30 thumbs reactions from at least five users in a rolling 28-day window."
  - "Viva Pulse is included in Viva Suite, Viva Workplace Analytics and Employee Feedback, and Viva Glint licenses."
  - "My rule of thumb: put one usage number and one sentiment number for the same group side by side, and act on the gap between them."
faq:
  - q: "Can I analyze Teams chats to measure employee sentiment?"
    a: "Microsoft's employee experience tools don't do that. Viva Insights works with aggregated collaboration patterns and minimum group sizes, and Microsoft says it isn't designed for monitoring or profiling individuals. Sentiment in Viva comes from surveys that employees answer knowingly, which keeps the signal honest."
  - q: "How many licenses do I need for Viva Glint?"
    a: "Microsoft Learn states that tenant provisioning requires at least 50 active user licenses. Viva Glint is available through Viva Glint standalone, Viva Suite and existing LinkedIn Glint agreements, and it isn't available in GCC High."
  - q: "Can managers see who wrote a comment in Viva Pulse?"
    a: "Normally no. Authors don't see names or other identifiers unless an employee writes them into a free-text answer, and results only appear after the Pulse closes and a minimum response count is reached. Microsoft notes that administrators and privileged users may be able to identify responses in certain circumstances."
  - q: "Can I use a non-Microsoft survey in the Copilot Dashboard?"
    a: "Yes, through a .csv upload by a Viva Insights admin. The file must contain the four standard Copilot impact statements, converted to a 100-point scale, and the upload replaces any earlier survey import."
  - q: "Is Viva Glint being retired?"
    a: "As of December 2026, Microsoft Learn shows no retirement notice for Viva Glint or Viva Pulse. The Viva app that was retired is Viva Goals, on December 31, 2025, so check the Microsoft 365 message center before you plan a multi-year survey program."
---

To measure employee sentiment in Microsoft 365, use surveys rather than activity logs: Viva Glint for structured engagement programs, Viva Pulse for quick team check-ins, and the sentiment section of the Copilot Dashboard to set those results next to Copilot usage. Login counts, training completion and active users show reach. They don't show whether people trust the tools.

A user who spends three hours fighting a tool that should take ten minutes looks highly engaged in a usage report. This guide shows which tools capture how people actually feel, what each one can show, and where the privacy limits sit.

## Why don't activity KPIs show employee sentiment?

Activity KPIs measure participation, not experience. A struggling user and a successful user generate the same active-user event.

Microsoft's Copilot Dashboard documentation says a group with high usage and low satisfaction "might mean there are employees who are actively trying to use Copilot but struggling." That is the green dashboard trap: high usage alone says nothing about value, and company-wide averages hide the teams where things break.

For workflow and cost metrics, see [how to measure Microsoft 365 Copilot ROI](https://www.m365.fm/community/u/mirko-p/blog/measure-microsoft-365-copilot-roi/). This article covers the other half: the human signal.

## Which Microsoft 365 tools measure employee sentiment?

Two Viva tools collect sentiment, one dashboard brings it together, and Viva Insights adds behavioral context.

| Tool | What it measures | Who runs it | Typical rhythm | Privacy protection |
|---|---|---|---|---|
| [Viva Glint](https://www.m365.fm/entity/viva-glint/) | Engagement surveys with rated and open-ended questions | HR or people analytics team | Recurring or ad hoc programs, lifecycle surveys | Rated scores hidden under 5 respondents, comments under 10 (defaults) |
| [Viva Pulse](https://www.m365.fm/entity/viva-pulse/) | Short feedback requests from a manager or team lead | Managers and project leads | Quick, on demand | Results only after the Pulse closes and a minimum response count is met |
| Copilot Dashboard sentiment section | Copilot-related survey results next to readiness, adoption and impact | Leaders and managers with dashboard access | Follows the survey source | Questions shown only when answered by at least the organization's minimum group size |
| [Viva Insights](https://www.m365.fm/entity/viva-insights/) | Collaboration patterns, not opinions | Analysts and leaders | Ongoing, from collaboration data | Aggregated views need a minimum group size of at least five |

Viva Insights tells you how people work; Glint and Pulse tell you how they feel about it. Don't treat collaboration volume as a stand-in for mood.

## How do you measure employee sentiment in Microsoft 365, step by step?

1. **Pick the survey tool.** Use Viva Glint for recurring, organization-wide engagement surveys and Viva Pulse for short team check-ins. Pulse is included with Viva Suite, Viva Workplace Analytics and Employee Feedback, and Viva Glint licenses.
2. **Keep the default confidentiality thresholds** so results for small groups stay hidden.
3. **Bring the results into the Copilot Dashboard** sentiment section from Glint, Pulse or a .csv upload.
4. **Compare usage and sentiment for the same group** and follow up where usage is high but sentiment is low.

## How does Viva Glint measure employee sentiment?

Viva Glint is Microsoft's survey platform for employee engagement. Microsoft Learn describes it as a way to "create a people-science based measurement strategy to assess employee engagement and translate insights into action."

Copilot in Viva Glint summarizes open-ended comments into up to 10 themes from up to 8,000 comments. Above 8,000, it summarizes the most relevant subset. Microsoft states that raw survey responses and prompts processed by Copilot in Viva Glint aren't used to train foundation LLMs.

Setup requirements to plan for:

- Tenant provisioning requires at least 50 active user licenses.
- Only a Global Administrator with a direct (not group) role assignment can start provisioning, which can take up to five days.
- Glint is available for commercial and GCC tenants, not GCC High, and doesn't support Multi-Geo.

## What are the Viva Glint confidentiality thresholds?

Glint hides results for small groups by default. Rated question scores aren't shown for groups under 5 respondents (adjustable to 3 or 4). Comments aren't shown for groups under 10, and they aren't searchable until the survey has at least 10 responses.

A suppression rule also hides additional groups when simple math could reveal the score of a group that is below the threshold. Copilot respects these limits: if the comment count is below the confidentiality threshold, it returns no summary.

My rule of thumb: don't lower the defaults for a single team. If a team is too small to report on, combine it with its parent team. Lower thresholds cost trust, and trust keeps answers honest.

## How do you add sentiment to Copilot adoption reporting?

Use the sentiment section of the Copilot Dashboard. It sits on the readiness, adoption and impact pages and shows employee survey results from up to three sources: Viva Glint, Viva Pulse or a .csv file uploaded by a Viva Insights admin.

From the adoption page, start a Pulse with **Send a new Copilot adoption survey** and then **Explore Pulse templates**. Managers only see survey results for their own teams plus aggregated tenant-level results. **View all questions** lists all survey responses, and a heat map under **Rating questions by attribute** breaks ratings down by organizational attributes, with filters for license type, organization and job function.

For a .csv upload, the survey must include four statements, in this order:

1. Using Copilot helps improve the quality of my work or output
2. Using Copilot helps me spend less mental effort on mundane or repetitive tasks
3. Using Copilot allows me to complete tasks faster
4. When using Copilot I am more productive

Responses must be converted to a 100-point scale (strongly disagree = 0, strongly agree = 100). In the Viva Insights analyst experience, the upload is under **Survey data > Data connections > Manage data sources > Microsoft Copilot Impact Survey data upload**. Results appear within two days, and each new upload replaces the previous one.

The Impact page adds a behavioral sentiment signal: the satisfaction rate, which is the share of thumbs-up among all thumbs reactions on Copilot responses. It only appears with at least 30 reactions from at least five users in a rolling 28-day period. Setup details are in the [Copilot Dashboard and usage report guide](https://www.m365.fm/community/u/mirko-p/blog/copilot-dashboards-excel-and-usage-reports-guide/).

## Can you measure sentiment without monitoring employees?

Yes, and it's the only kind that keeps working. Once people feel watched, honest conversations move elsewhere.

Microsoft builds this limit into its tools. Viva Insights requires a minimum group size of at least five for aggregated views, and Microsoft says it isn't designed for employee evaluation, tracking, profiling or monitoring. Pulse authors don't see names unless someone types them into a free-text answer. More on this in [what Viva Insights shows managers](https://www.m365.fm/community/u/mirko-p/blog/viva-insights-privacy-what-managers-see/).

Tell employees what you measure, at what group size, and what changed after the last survey. A survey without visible action trains people to stop answering.

## Sources

- [Microsoft Learn: Microsoft Viva Glint documentation](https://learn.microsoft.com/en-us/viva/glint/)
- [Microsoft Learn: Viva Glint tenant provisioning](https://learn.microsoft.com/en-us/viva/glint/setup/viva-glint-tenant-provision)
- [Microsoft Learn: Manage Viva Glint confidentiality thresholds](https://learn.microsoft.com/en-us/viva/glint/setup/manage-confidentiality-thresholds)
- [Microsoft Learn: How managers use Microsoft Copilot in Viva Glint](https://learn.microsoft.com/en-us/viva/glint/setup/copilot-managers)
- [Microsoft Learn: Data, privacy, and security for Microsoft Copilot in Viva Glint](https://learn.microsoft.com/en-us/viva/glint/setup/copilot-privacy)
- [Microsoft Learn: Viva Pulse licensing requirements](https://learn.microsoft.com/en-us/viva/pulse/get-started/licensing-requirements)
- [Microsoft Learn: Viva Pulse privacy and data protection](https://learn.microsoft.com/en-us/viva/pulse/get-started/privacy-and-data-protection)
- [Microsoft Learn: Microsoft Copilot Dashboard](https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard)
- [Microsoft Learn: Viva Insights privacy settings](https://learn.microsoft.com/en-us/viva/insights/advanced/setup-maint/privacy-settings)
- [Microsoft Learn: Viva Insights data protection summary](https://learn.microsoft.com/en-us/viva/insights/privacy/data-protection-summary)
- [Microsoft Learn: Viva Goals retirement](https://learn.microsoft.com/en-us/viva/goals/goals-retirement)
