---
title: "Security Metrics for Executives: 5 Numbers Worth Reporting"
summary: "Five security metrics for executives that show exposure, response speed and money at risk, where to find them in Microsoft tools, and what to skip."
status: approved
publish: true
author: mirko-p
date: 2026-12-25
render: v2
topics: [return-on-security-investment, chief-information-security-officer, microsoft-security-exposure-management, secure-score, defender, microsoft-sentinel]
video: sROiQgwS6-U
video_title: "Stop Selling Security   How to Pitch a Strategic Business Asset"
video_date: 2026-12-05
keypoints:
  - "Five security metrics for executives fit on one page: initiative score, attack paths to critical assets, time to closure, share of admins capable of MFA, and return on security investment."
  - "The Unified security summary in the Defender portal covers the last 90 days by default and exports to PDF or CSV."
  - "Exposure Management initiatives give a score per topic, a target score you can set, and a history with the reason for each change."
  - "A high Secure Score is good, but a high Defender Vulnerability Management exposure score is bad: 70 to 100 means high exposure."
  - "The Security operations efficiency workbook in Microsoft Sentinel shows mean time to triage and mean time to closure."
  - "Return on security investment is exposure before minus exposure after minus security cost, divided by security cost."
faq:
  - q: "How often should you report security metrics to executives?"
    a: "My recommendation is a one-page summary every quarter, plus an immediate update when a serious incident or a missed target needs a decision. The 90-day default of the Unified security summary fits a quarterly rhythm. Keep weekly and monthly operational numbers inside the security team."
  - q: "Do you need Microsoft 365 E5 for these security metrics?"
    a: "Not for all of them. Microsoft lists several licenses with full Exposure Management access, including Microsoft 365 E5, Microsoft 365 Business Premium and Defender for Endpoint. Microsoft 365 E3 on its own gives the Secure Score experience only. The authentication methods activity report needs Microsoft Entra ID P1 or P2."
  - q: "What permissions do you need for the Unified security summary?"
    a: "Microsoft requires Security data basics (read) and Vulnerability management (read), plus permission to view all devices in the organization. The report only shows data from Microsoft products you have provisioned access to, so two people with different access may not see the same report."
  - q: "Should you compare your security metrics with other companies?"
    a: "Only as background. Secure Score can show the average of organizations with a similar seat count, but that says nothing about your critical systems or your risk appetite. Your own trend against an agreed target is a better basis for a budget decision."
  - q: "Can Microsoft tools calculate return on security investment for you?"
    a: "Don't expect a finished figure from the reports covered here. They supply evidence such as response times, exposure and coverage. The probability of an incident and the cost of an hour of downtime have to come from your own finance, risk and operations teams."
---

Security metrics for executives should answer three questions: how exposed are we, how fast do we respond, and what is that worth to the business? Five numbers cover them: initiative scores, attack paths to critical assets, time to closure, the share of admins capable of MFA, and return on security investment. Microsoft Defender, Microsoft Sentinel and Microsoft Entra ID supply the first four. Leave alert counts out.

## Which security metrics should executives see?

Executives should see five metrics, each tied to a question they already ask. Each needs a trend, a target and an owner, because a single value gives leaders nothing to decide.

| Executive question | Metric | Microsoft source | Main trap |
|---|---|---|---|
| Are our most important risks shrinking? | Initiative score against target | Exposure Management, **Initiatives** | Endpoint data follows the viewer's scope |
| Can an attacker reach what matters most? | Attack paths to critical assets | Exposure Management, attack path dashboard | An empty page doesn't prove safety |
| How fast do we contain trouble? | Median and 90th percentile time to closure | Microsoft Sentinel, `SecurityIncident` table | An average hides the slow cases |
| Are the riskiest accounts protected? | Share of admins capable of MFA | Microsoft Entra ID, authentication methods activity | Capable doesn't mean enforced |
| Is the spending worth it? | Return on security investment | Your own finance and risk data | False precision |

This selection is my recommendation, not a Microsoft standard. If a number can't be tied to money, speed or continuity, keep it in the team's operational report.

## Which Microsoft reports show these security metrics?

Use these four Microsoft sources.

### Unified security summary

The Unified security summary is a ready-made report in the Microsoft Defender portal. Open **Reports**, then select **Unified security summary** under **General**. It covers the last 90 days by default, can be switched to 30 days, and exports to PDF (with your logo) or CSV.

Don't forward the PDF as is. Counts of blocked emails and malware show activity, not reduced risk. I would use the CSV as raw material and pick two or three values.

### Exposure Management initiatives

An initiative in [Microsoft Security Exposure Management](https://www.m365.fm/entity/microsoft-security-exposure-management/) groups security work on one topic and gives it an overall score.

In the Defender portal, go to **Exposure management** > **Exposure insights** > **Initiatives**. Two features help with executive reporting:

- **Set target score** records the level you want to reach. Agree on it with the risk owner first.
- **History** shows when the score moved, by how much, and why.

Metrics inside an initiative run from 0 (high exposure) to 100 (no exposure). Someone with Exposure Management (manage) permissions and access to all tenant assets can set a metric's weight to **Risk accepted**. Report those decisions too, because leadership should know which risks were accepted and by whom.

For the second metric, use the attack path dashboard, also in Exposure Management. Report only the paths that lead to critical assets.

### Microsoft Sentinel response times

The **Security operations efficiency** workbook template in Sentinel shows mean time to triage, mean time to closure and percentiles for both. For a slide, I prefer the median and the 90th percentile. This query, adapted from Microsoft's sample, returns both per month for high-severity incidents:

```kusto
SecurityIncident
| where TimeGenerated >= ago(90d)
| summarize arg_max(TimeGenerated, *) by IncidentNumber
| where Severity == "High" and Status == "Closed" and ClosedTime >= ago(90d)
| extend HoursToClose = (ClosedTime - CreatedTime) / 1h
| summarize Median = percentile(HoursToClose, 50),
    P90 = percentile(HoursToClose, 90)
    by Month = startofmonth(ClosedTime)
```

The first and last months are usually partial. The clock starts when the incident is created, not when the attacker gets in. Label it "time to closure", never "time to detect".

### Microsoft Entra ID sign-in protection

In the Microsoft Entra admin center, open **Entra ID** > **Authentication methods** > **Activity**. The **Registration** tab shows how many users are capable of multifactor authentication, meaning they are registered for a strong method and allowed by policy to use it. Work out the share for administrators separately. The data can lag by up to 36 hours, and it doesn't count MFA registered outside Entra ID.

## Which security metrics should you leave out?

Leave out numbers that rise with activity rather than with safety.

| Skip on the executive page | Show instead |
|---|---|
| Alerts triaged, emails blocked | Time to closure for high-severity incidents |
| Secure Score as a security grade | Overdue actions on critical systems, with owners |
| Total number of vulnerabilities | Exposure trend for business-critical systems |

A rising Secure Score is good news. A rising exposure score in Defender Vulnerability Management is bad news: Microsoft rates 0 to 29 as low exposure and 70 to 100 as high. Microsoft is also rolling out an updated calculation model, so check whether the model changed before you explain a jump.

For more on the first score, read [why a high Secure Score isn't enough](https://www.m365.fm/community/u/mirko-p/blog/microsoft-secure-score-limitations-is-a-high-score-enough/).

## How do you translate security metrics into money?

Multiply the yearly probability of an incident by its business impact, then compare that expected loss before and after the investment. [Return on security investment](https://www.m365.fm/entity/return-on-security-investment/) (ROSI) is exposure before, minus exposure after, minus security cost, divided by security cost. Exposure here means the expected yearly loss, not a Microsoft score.

An invented example:

| Input | Before | After |
|---|---|---|
| Yearly probability of a serious identity incident | 20% | 10% |
| Business impact per incident | 2,000,000 | 1,500,000 |
| Expected yearly loss | 400,000 | 150,000 |

With a yearly security cost of 100,000, ROSI is (400,000 − 150,000 − 100,000) ÷ 100,000 = 1.5, or 150 percent.

Three rules for the inputs:

1. **Let the business own the impact.** Finance and operations estimate the cost of an hour of downtime, not the security team.
2. **Show a range.** Calculate a cautious and a pessimistic case.
3. **Keep evidence and assumption apart.** A shorter closure time is measured. A lower incident probability is a judgment.

## What should a one-page executive security report contain?

A one-page executive security report should contain the five metrics, the reason for each change and one decision you need. My recommended order:

1. **Bottom line:** one sentence on whether exposure went up or down, and whether it is within the agreed tolerance.
2. **Five metrics:** current value, previous quarter, target and owner.
3. **What changed:** the two biggest movements and their causes.
4. **Accepted risks:** new ones, with the name of the person who accepted them.
5. **Decision:** what you ask for, what it costs and what happens if the answer is no.

Write the decision as a business choice. "We need more monitoring" is weak. "Approve access reviews for guest and service accounts, so one stolen account can reach fewer finance systems" gives leaders something to weigh. For AI topics, see [how to explain Copilot data risk to executives](https://www.m365.fm/community/u/mirko-p/blog/explain-copilot-data-risk-executives/).

My rule of thumb: if a metric has been on the page for three quarters without prompting a question or a decision, replace it.

## Sources

- [Unified security summary (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/security-summary-report)
- [Exposure insights overview (Microsoft Learn)](https://learn.microsoft.com/en-us/security-exposure-management/exposure-insights-overview)
- [Review security initiatives (Microsoft Learn)](https://learn.microsoft.com/en-us/security-exposure-management/initiatives)
- [Security metrics in Exposure Management (Microsoft Learn)](https://learn.microsoft.com/en-us/security-exposure-management/security-metrics)
- [Overview of attack paths (Microsoft Learn)](https://learn.microsoft.com/en-us/security-exposure-management/work-attack-paths-overview)
- [Exposure Management integration and licensing (Microsoft Learn)](https://learn.microsoft.com/en-us/security-exposure-management/integration-licensing)
- [Manage your SOC with incident metrics in Microsoft Sentinel (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sentinel/manage-soc-with-incident-metrics)
- [Exposure score in Defender Vulnerability Management (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-vulnerability-management/tvm-exposure-score)
- [Secure Score history and trends (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/microsoft-secure-score-history-metrics-trends)
- [Authentication methods activity (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/authentication/howto-authentication-methods-activity)
