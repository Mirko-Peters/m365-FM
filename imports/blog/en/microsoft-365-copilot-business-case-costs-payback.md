---
title: "Microsoft 365 Copilot Business Case: Costs, Break-Even, Payback"
summary: "A Microsoft 365 Copilot business case lists all costs, not just licenses, sets a break-even in hours per user and proves payback with measured workflows."
status: approved
publish: true
author: mirko-p
date: 2026-12-22
render: v2
topics: [copilot, ai-roi, total-cost-of-ownership, copilot-adoption, copilot-credits]
video: Jd4LsBoI4Qo
video_title: "Microsoft 365 Copilot ROI   Why Copilot Pays For Itself In Time, Productivity and Revenue"
video_date: 2026-12-08
keypoints:
  - "Microsoft lists Microsoft 365 Copilot for enterprise at $30.00 per user per month, paid yearly, as an annual subscription that auto-renews."
  - "Microsoft notes that some AI experiences use usage-based billing and may result in charges beyond the license fees."
  - "Microsoft's adoption guidance counts people time, incremental licenses, enablement and other new costs as the actual costs of a Copilot initiative."
  - "Payback period is how long the estimated return takes to cover the actual investment, using a conversion method your finance team already recognizes."
  - "The break-even point per user is the monthly cost per user divided by the loaded hourly rate of that user's time; the article's table is an illustrative example."
  - "The Microsoft-commissioned Forrester TEI study from March 2025 projects 100%+ ROI with potential payback in 10 months for a composite organization."
  - "My rule of thumb: credit only part of the saved time in the business case, because not every saved hour turns into productive work."
faq:
  - q: "Can I buy Microsoft 365 Copilot on a monthly plan to lower the risk of a business case?"
    a: "Microsoft's enterprise pricing page lists Microsoft 365 Copilot as an annual subscription paid yearly and doesn't show a monthly option there. After a paid subscription begins, the page mentions a 7-day cancellation window for a prorated refund. Check the current terms with your licensing partner before you plan a short pilot."
  - q: "Should the business case compare Microsoft 365 Copilot with free Copilot Chat?"
    a: "Yes. Copilot Chat is included at no additional cost for Microsoft Entra account users with an eligible Microsoft 365 subscription. The business case should show which workflows need the paid license, for example work grounded in your mail, files and meetings, and which ones Copilot Chat already covers."
  - q: "Do agents add costs that a Copilot business case must include?"
    a: "They can. Copilot Cowork, Copilot Studio agents and the Work IQ API can consume Copilot Credits from a shared tenant pool, and pay-as-you-go billing runs through an Azure subscription. Add a separate line for metered use if you plan agents, and set spending policies to cap it."
  - q: "What if the pilot shows fewer saved hours than the Forrester study?"
    a: "Use your own numbers. The study models a composite organization, so a gap tells you something about your roles, data or adoption, not that your measurement is wrong. License only the roles that clear the break-even point and fix training or data issues before you expand."
---

A Microsoft 365 Copilot business case compares the full cost per user (license, metered use, enablement and people time) with the value of measured time savings in specific workflows. It states a break-even point in saved hours per user per month and a payback period that finance can check. The license price alone is never the business case.

You build it in five steps: list every cost line, calculate the break-even per role, run a pilot with a measured baseline, convert the measured change into money and decide per role whether to expand.

This guide covers the cost and finance side. For measurement, see [how to measure Microsoft 365 Copilot ROI](https://www.m365.fm/community/u/mirko-p/blog/measure-microsoft-365-copilot-roi/). Before you quote the headline ROI figure, read [how to read the Forrester TEI study](https://www.m365.fm/community/u/mirko-p/blog/forrester-tei-microsoft-365-copilot-study/).

## What belongs in a Microsoft 365 Copilot business case?

Four numbers: actual costs, financial value, payback period and any additional investment for the next phase. Microsoft's adoption guidance uses this structure for the financial assessment of a Copilot initiative.

Use them as a one-page template:

| Block | Definition | Where it comes from in this guide |
|---|---|---|
| Actual costs | People time, incremental licenses, enablement and other new costs tied to the initiative | The five cost lines below |
| Financial value | The measured improvement, converted with a method your finance team already recognizes | Pilot results times the loaded hourly rate |
| Payback period | How long the estimated return takes to cover the actual investment | Actual costs divided by monthly value |
| Additional investment | New resources for the next phase, or a statement that none are needed | The decision per role after the pilot |

Microsoft offers two templates: the AI Leader Strategy Scorecard (workflow, metric, baseline, target) and the AI Leader ROI Worksheet, which adds actual results, financial value, costs and payback.

## What does Microsoft 365 Copilot cost per user?

Microsoft's enterprise pricing page lists Microsoft 365 Copilot at $30.00 per user per month, paid yearly. It is an annual subscription that auto-renews. Microsoft notes that the prices shown are for marketing purposes only and may not reflect the actual list price, so take your real price from your agreement.

Two cost lines are easy to miss:

1. **Usage-based billing.** Microsoft's footnote says some AI experiences require usage-based billing and may cause charges beyond the license fees. Copilot Cowork, Copilot Studio agents and the Work IQ API can draw [Copilot Credits](https://www.m365.fm/entity/copilot-credits/) from a shared tenant pool. Pay-as-you-go bills through an Azure subscription, and spending policies set the limits.
2. **The free alternative.** Copilot Chat is included at no additional cost for Microsoft Entra account users with an eligible Microsoft 365 subscription. Licensing everyone ignores users for whom Copilot Chat may be enough. See [Copilot Chat vs Microsoft 365 Copilot](https://www.m365.fm/community/u/mirko-p/blog/is-copilot-free-in-outlook-and-word-copilot-chat-vs-microsoft-365-copilot/).

| Cost line | What it covers | Where the number comes from |
|---|---|---|
| Licenses | Microsoft 365 Copilot per licensed user | Your agreement or licensing partner |
| Metered use | Copilot Credits for agents, Cowork, Work IQ API | Spending policies and usage reports |
| Enablement | Training, champions, prompt guides per role | Your adoption plan |
| People time | Pilot participants, IT, governance, project lead | Hours times internal rate |
| Readiness work | Permissions cleanup, sensitivity labels, data hygiene | IT and security estimate |

My recommendation: show the license as one line of five. A CFO who sees only the license finds the case cheap at first and expensive later.

## How do you calculate the Copilot break-even point?

Divide the monthly cost per user by the loaded hourly rate of that user's time. The result is the hours Copilot must save each month to pay for the license. Use the loaded rate finance already applies.

**Example calculation (illustrative only).** The table uses the $30.00 per user per month (paid yearly) from Microsoft's US pricing page and counts only the license. The hourly rates are made-up examples, not benchmarks. Replace both with your contract price and loaded rates:

| Loaded hourly rate (example, USD) | Break-even, license only (hours per month) | Break-even if half of saved time counts (hours per month) |
|---|---|---|
| $40 | 0.75 | 1.5 |
| $60 | 0.5 | 1 |
| $100 | 0.3 | 0.6 |

Then add your other cost lines per user and recalculate. Enablement and readiness work usually raise the break-even in year one and fall away later, so payback matters more than one monthly figure.

My rule of thumb: count only part of the saved hours as value. Time that disappears into more email shows up in no budget. If a role clears the break-even with a conservative share, it belongs in the first wave.

## How long does Microsoft 365 Copilot take to pay back?

It depends on adoption speed, which roles get licenses and how you value time. Microsoft defines payback as the time the estimated return takes to cover the actual investment, so calculate it from your own costs and measured results.

The formula: payback in months equals total actual costs divided by measured financial value per month. If the first year carries one-time enablement and readiness work, the payback is longer than the monthly break-even suggests.

The best-known benchmark is the Microsoft-commissioned Forrester Total Economic Impact study from March 2025. Microsoft summarizes it as more than 100% projected ROI with potential payback in 10 months, more than 8 hours of projected time savings per user per month and more than 20% projected acceleration in new employee onboarding. The results are projected over three years for a composite organization built from 12 organizations and 367 survey respondents.

Use that figure as a sanity check, not a forecast. If your pilot saves fewer hours, payback takes longer.

## How do you prove the business case with a pilot?

Run a short pilot on a few workflows with a clear start and end. Record the baseline first and convert only the measured change into money.

The sequence:

1. **Pick one repeated task per role**, such as meeting recaps, first drafts of proposals or contract summaries.
2. **Time the baseline** for that task before people get a license.
3. **License the pilot group** and train them on that task. The [role-based Copilot training plan](https://www.m365.fm/community/u/mirko-p/blog/copilot-training-for-employees-by-role/) shows how.
4. **Measure again** with the same method and compare against the break-even per role.
5. **Decide per role**: expand, adjust or stop.

Keep measured results separate from modeled values in your report: one column for measured hours, one for converted value, one for assumptions.

## Which roles should you license first?

License the roles whose measured savings clear the break-even by the widest margin. They pay back first and provide the evidence to fund the next wave.

My recommendation: don't build the business case on a company-wide average. Build it role by role, so finance sees where the return comes from and where Copilot Chat is enough. Related articles are collected under [AI ROI](https://www.m365.fm/entity/ai-roi/).

## Sources

- [Microsoft 365 Copilot for enterprise: pricing and Forrester TEI summary](https://www.microsoft.com/en-us/microsoft-365/copilot/enterprise)
- [Microsoft 365 Copilot enterprise pricing](https://www.microsoft.com/microsoft-365-copilot/pricing/enterprise)
- [Microsoft Adoption: Measure business impact of Copilot](https://adoption.microsoft.com/en-us/copilot/measure-business-impact/)
- [Microsoft Learn: Cost considerations for Microsoft 365 Copilot extensibility](https://learn.microsoft.com/microsoft-365/copilot/extensibility/cost-considerations)
