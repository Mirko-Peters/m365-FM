---
title: "Copilot Usage Report vs Entra Sign-in Logs: Which to Trust"
summary: "The Copilot usage report shows who actually used Copilot. Entra sign-in logs only show access. Compare both with the Copilot Dashboard and Purview Audit."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [copilot-analytics, microsoft-entra-sign-in-logs, viva-insights, microsoft-purview-audit, microsoft-365-admin-center, copilot]
video: OM5b9PojSFQ
video_title: "Why Leadership Thinks Copilot Is Useless And Where The Numbers Back Them Up   Entra vs Insights, Rea"
video_date: 2026-12-08
keypoints:
  - "Entra sign-in logs record who signed in, with which client application and to which resource. They don't record Copilot prompts or actions."
  - "In the Copilot usage report, opening the Copilot pane in Word doesn't count as active usage. Submitting a prompt in it does."
  - "The admin center usage report covers 7, 28, 90 or 180 days and typically becomes available within 48 hours of the end of a day in UTC."
  - "The Copilot Dashboard always shows the previous 28 days, with a delay of up to six days, and hides groups below the minimum group size."
  - "Microsoft says Purview audit log data isn't intended as the basis for Copilot usage reporting, so its counts may not match the official reports."
  - "Copilot Chat usage by people without a Copilot license sits in a separate Copilot Chat report in the admin center."
faq:
  - q: "Can I see what users typed into Copilot in the usage report?"
    a: "No. The usage report shows counts and dates, such as prompts submitted and last activity, not the text. Microsoft stores prompts and responses as Copilot activity history, and admins can view that data with Content search or Microsoft Purview. My recommendation: involve privacy and legal before anyone reads prompt content for adoption purposes."
  - q: "Why does the Copilot usage report show hashed or hidden user names?"
    a: "Microsoft 365 usage reports hide user-specific information such as usernames, display names, groups and sites by default. A Global Administrator can change this in the org settings for reports. For leadership slides you rarely need names, because totals by app or department answer the question."
  - q: "Do I need a Viva Insights license to open the Copilot Dashboard?"
    a: "No. Microsoft says users don't need a paid Viva Insights license or a Copilot license to view it. The tenant needs at least 1 assigned Copilot license or 50 Viva Insights licenses before data processing starts, and extras such as benchmarks, trendlines and the group-level view for managers need at least 50 of either license."
  - q: "How far back can I look at Copilot usage?"
    a: "The admin center usage report goes back up to 180 days. The Copilot Dashboard shows the previous 28 days for readiness, adoption and impact, and its week-level export covers the last six months. The export is a preview feature and requires at least 50 Copilot or Viva Insights licenses in the tenant."
  - q: "Can I build a Copilot usage dashboard from the audit log?"
    a: "You can, but Microsoft advises against using it as the basis for usage reporting. It states that counts such as prompts or active users built from audit data might not match its official reports, and it offers no guidance for doing this. Use the usage report or the Copilot Dashboard export instead."
---

The Copilot usage report in the Microsoft 365 admin center is the right source for real Copilot usage, because it counts users who took an intentional AI action. Entra sign-in logs only prove that someone authenticated. Use the Copilot Dashboard in Viva Insights for department trends, and Purview Audit for investigations, not for adoption numbers.

The mix-up matters because leadership can easily mistake thousands of sign-ins for Copilot adoption.

## Which report shows real Copilot usage?

The admin center usage report and the Copilot Dashboard both show real usage, and Microsoft says they share the same underlying definitions of active usage.

| Source | What it counts | Data window and delay | Use it for |
|---|---|---|---|
| Entra sign-in logs | Sign-ins: user, client application, target resource | Kept 7 days on Entra ID Free, 30 days on P1 or P2 | Access and security questions |
| Copilot usage report (admin center) | Enabled users, active users, prompts submitted, last activity | 7, 28, 90 or 180 days; typically available within 48 hours | Tenant totals and per-user license reviews |
| Copilot Dashboard (Viva Insights) | Active users, actions taken, usage levels, by app and group | Previous 28 days; up to six days behind | Department comparison and leadership updates |
| Purview Audit | Individual Copilot interactions with user, time, app and accessed resources | Kept 180 days in Audit (Standard) | Investigations and compliance evidence |

My rule of thumb: Entra answers "could they get in?", the usage report answers "did they use it?", the dashboard answers "which teams use it?", and Audit answers "what did this one interaction touch?".

## Do Entra sign-in logs show Copilot usage?

No. [Entra sign-in logs](https://www.m365.fm/entity/microsoft-entra-sign-in-logs/) describe an authentication, not what happens afterwards. Microsoft defines a sign-in record by three details: who signed in, how (the client application) and what (the target resource). A prompt sent in Word isn't one of them.

Sign-in counts aren't a clean measure of app usage:

- **Background sign-ins inflate the picture.** Non-interactive sign-ins happen on behalf of a user, for example when a client uses a refresh token to get a new access token. The user does nothing.
- **Rows aren't events.** Identical non-interactive sign-ins are aggregated into a single row, so counting rows gives the wrong total.
- **An app name isn't a feature.** A sign-in to an app doesn't show whether Copilot was used in it.

## What counts as an active user in the Copilot usage report?

A user counts as active when they perform an intentional action for an AI-powered capability. In Microsoft's example, selecting the Copilot icon in the Word ribbon to open the chat pane doesn't count, but submitting a prompt in that pane does.

### Where do you find the Copilot usage report?

Open the [Microsoft 365 admin center](https://www.m365.fm/entity/microsoft-365-admin-center/) and go to **Reports** > **Usage** > **Microsoft Copilot** > **Copilot**, then the **Usage** tab. Three numbers matter most:

- **Enabled users:** unique users with a Copilot license in the selected timeframe.
- **Active users:** enabled users who tried a user-initiated Copilot feature in at least one app.
- **Active users rate:** active users divided by enabled users.

Check two details before you quote a number. "Total prompts submitted" refers to prompts sent to Copilot Chat, so it doesn't describe every Copilot feature in every app. And a user who tried Copilot once in the period counts as active, so the rate shows reach, not habit.

### Where is Copilot Chat usage without a license?

It is in a separate report. **Reports** > **Usage** > **Microsoft Copilot** > **Copilot Chat** currently covers only users without a Copilot license. In the admin center, you therefore need both reports for the full picture. The Copilot Dashboard has a consolidated "All" license type view in tenants with at least 50 Copilot or Viva Insights licenses.

## When should you use the Copilot Dashboard instead?

Use the Copilot Dashboard when the question is about teams rather than the tenant. By default, its Organization filter corresponds to the Department field in Microsoft Entra ID. An uploaded .csv file with an Organization attribute replaces it.

A neglected Department field therefore produces a useless breakdown. Check the attribute before you present anything by department.

The dashboard protects privacy by design: metrics aren't shown for groups below the minimum group size. It also separates habits from one-off tries. Power users average 15 or more Copilot actions per week and used Copilot in at least 9 of the past 12 weeks. Access rules and setup are covered in the [Copilot Dashboard and usage report guide](https://www.m365.fm/community/u/mirko-p/blog/copilot-dashboards-excel-and-usage-reports-guide/).

One known issue affects older comparisons. Microsoft lists an underestimation of email draft and email summary metrics, and of Copilot assisted hours and value, from June 1, 2025 through February 18, 2026. A jump in those metrics after that date may be the fix, not growth. Overall Copilot user counts aren't affected.

## Why don't the Copilot usage report and Copilot Dashboard match?

The Copilot usage report and the Copilot Dashboard differ because they use different time windows, delays and populations, not necessarily because one is wrong. Check these causes in order:

1. **Time window.** The dashboard always shows 28 days. Set the admin center report to 28 days before you compare.
2. **Delay.** The dashboard can lag by up to six days, and newly licensed employees can take up to seven more days to appear.
3. **Population.** Microsoft notes that the users included can differ between the two reports.
4. **Late corrections.** The admin center validates the past three days daily and fills gaps, so recent figures can change.
5. **Wrong source.** Someone built a count from sign-in logs or audit records.

## Can Purview Audit prove Copilot usage?

[Purview Audit](https://www.m365.fm/entity/microsoft-purview-audit/) can prove that a specific interaction took place, but it is the wrong basis for adoption metrics. Microsoft says audit data isn't intended for Copilot usage reporting.

A `CopilotInteraction` record shows the user, the time, the host app and the resources Copilot accessed. It doesn't contain the prompt or response text, only message IDs and a prompt flag. To read the text, Microsoft points admins to eDiscovery or Data Security Posture Management (DSPM) for AI.

## Which Copilot report should you show leadership?

Show the active users rate from the usage report first, then the department view from the dashboard. Leave sign-in counts out.

My recommendation for a one-page update:

- Enabled users, active users and active users rate for the last 28 days.
- The three apps with the most active Copilot users.
- Departments with the highest and lowest use, each with one next step.
- A source line with report name, time window and export date.

Keep names off the slide. A list of individual non-users turns an adoption talk into an HR conversation. And don't present usage as return on investment: for that, you need workflow baselines, as described in [how to measure Microsoft 365 Copilot ROI](https://www.m365.fm/community/u/mirko-p/blog/measure-microsoft-365-copilot-roi/).

## Sources

- [Microsoft Copilot usage report (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage)
- [Microsoft Copilot Chat usage report (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-copilot-usage)
- [Microsoft Copilot Dashboard (Microsoft Learn)](https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard)
- [Export Copilot metrics (Microsoft Learn)](https://learn.microsoft.com/en-us/viva/insights/org-team-insights/export-copilot-metrics)
- [What are Microsoft Entra sign-in logs? (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins)
- [Non-interactive user sign-ins (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-noninteractive-sign-ins)
- [Microsoft Entra data retention (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention)
- [Audit logs for Copilot and AI applications (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/audit-copilot)
- [Copilot data protection and auditing (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/plan/architecture-data-protection-auditing)
- [Learn about auditing solutions in Microsoft Purview (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
- [Microsoft 365 reports in the admin center (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/activity-reports)
- [Data, privacy and security for Microsoft Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-privacy)
