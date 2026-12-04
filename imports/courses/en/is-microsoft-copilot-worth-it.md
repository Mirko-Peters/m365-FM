# SEO metadata

| Field | Value |
|---|---|
| Meta title | Is Microsoft 365 Copilot Worth It? Measure Real ROI (51 characters) |
| Meta description | Is Microsoft 365 Copilot worth $30 a month? Break-even math, what the Copilot Dashboard really measures and how to read the Forrester 116% study. (145 characters) |
| Slug | https://www.m365.fm/learn/course/copilot-productivity-professional/is-microsoft-copilot-worth-it/ |
| Main keyword | is Microsoft Copilot worth it |
| Search intent | Commercial investigation and practical: "Is Microsoft 365 Copilot worth the money for us, and how do we prove it with our own numbers instead of vendor claims?" Audience: team leads, IT and finance decision makers, Copilot program leads, champions |
| Secondary keywords | Microsoft 365 Copilot ROI, Copilot break-even, Copilot Dashboard metrics, Copilot assisted hours, Copilot assisted value, Forrester Copilot study 116%, measure Copilot value, Copilot usage report, Copilot license cost |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,047 (`wc -w`, H1 to end of conclusion, after round B) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "is Microsoft 365 Copilot worth it ROI 2026" and "is Microsoft Copilot worth it". The results are dominated by Microsoft-commissioned Forrester studies, short opinion pieces and consultant ROI calculators.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| tei.forrester.com "The Total Economic Impact of Microsoft 365 Copilot" (March 2025, commissioned by Microsoft) | long study | full cost and benefit model, risk adjustment, clear disclaimer | composite organization, not one real deployment; predates usage-based Copilot Credits; no guidance on measuring your own tenant |
| directionsonmicrosoft.com "Executive Focus: Valuing M365 Copilot" (January 2026) | 1,850 (mostly paywalled) | honest framing: gains are incremental and hard to turn into dollars | visible part has no break-even math, no pilot design, no measurement steps |
| dev.to "Microsoft 365 Copilot ROI Calculator: The Honest Math" (2026) | 2,000 | transparent formula, sensitivity analysis, hidden costs | no Copilot Dashboard or admin usage report; cost ranges from a single consultancy; applies a Security Copilot finding to Microsoft 365 Copilot |
| petri.com "Why Microsoft Copilot Adoption Is Lagging: The ROI Dilemma" | 1,000 | names the "productivity proof" problem | no method, no break-even, several unsourced figures |

**Gaps this article fills:** none of the ranking pages combines a break-even calculation with Microsoft's own measurement tools. This article gives break-even tables for the current US prices, explains exactly how the Copilot Dashboard calculates assisted hours and assisted value (and why that is not ROI), shows which dashboard features need 50 licenses, points to the free admin center usage report, reads the Forrester study line by line (including that training cost more than licenses), adds usage-based Copilot Credits to the math, and gives a six-step measurement method with two worked examples. The rollout plan itself is left to the unit 20 article.

---

# Is Microsoft Copilot Worth It? How to Measure Real ROI for Microsoft 365 Copilot

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Microsoft 365 Copilot is worth it when it changes specific, frequent workflows, not when licenses are simply handed out. As of December 2026 the license costs $30 per user per month paid yearly in the US [4]. At a loaded cost of $60 per hour, a user must save 30 minutes a month to cover it, and roughly three times that once training and governance are counted [3]. Prove it with a baseline, a quality check and your own numbers, not with dashboard estimates or vendor studies.

> **Key takeaways**
> - The license is the smallest part of the bill. In Forrester's model, training and employee discovery cost more than the licenses [3].
> - "Copilot assisted hours" and "Copilot assisted value" in the Copilot Dashboard are model estimates: 6 minutes per action, times $72 per hour by default [1]. They show activity, not value.
> - The free usage report in the Microsoft 365 admin center shows enabled users, active users and prompts per user for 7, 28, 90 or 180 days [2].
> - The famous 116% ROI is a modeled composite of 25,000 employees, commissioned by Microsoft. Forrester itself says to use your own estimates [3].
> - Usage-based work such as Cowork adds a second cost line: Copilot Credits at $0.01 each on pay-as-you-go [5].
> - Measure 3 to 5 named workflows: time per case, rework, outcome. Decide per team: expand, hold or change.

> **About this unit:** This is unit 19 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit shows how to measure Copilot value per user and per team. The previous unit covers how to [control Copilot agents and their risks](https://www.m365.fm/learn/course/copilot-productivity-professional/control-copilot-agents-risks/). The next unit turns the measurement into a [rollout plan and a learning center](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-rollout-learning-center/).

## What "worth it" means for Copilot

"Is Copilot worth it?" sounds like one question. In practice it is three:

1. **Does it save time on work we actually do?** Not on demo tasks, on the weekly report, the case summary, the proposal draft.
2. **Does the saved time turn into something?** Faster customer replies, fewer escalations, more proposals out the door. Or does it disappear into more email?
3. **Do the savings exceed the full cost?** License, Copilot Credits for usage-based features, training, data cleanup and the time people spend checking output.

Most debates about Copilot ROI fail because they answer only the first question, and with the wrong data. A login count answers none of them.

The first video of this unit makes the same point from the adoption side: activated licenses and login counts say little, and uneven use across departments is an early warning sign, not a curiosity. The video also claims that about seven in ten Copilot rollouts report no measurable ROI after the first burst of activity. It gives no source for that figure, so treat it as an opinion, not a statistic. The video opens with an ad for a past January conference; you can skip it.

The second video walks through the Forrester model. Its numbers match the study [3]. What it does not stress enough is how much of the result depends on assumptions. Both are covered below.

## The break-even math as of December 2026

Start with the simplest number: how much time must one user save to pay for the license?

As of December 2026, Microsoft lists Microsoft 365 Copilot at $30.00 per user per month paid yearly, or $31.50 paid monthly with an annual commitment [4]. Microsoft 365 Copilot Business, for organizations with up to 300 users, is listed at $18.00 per user per month paid yearly, or $18.90 paid monthly, as a discount from July 1 to December 31, 2026 that applies to the first year only and not to trial subscriptions; the list price is $21.00 [4]. Copilot Chat is included at no additional cost for eligible users [4].

**Break-even on the license alone (illustrative)**

| Loaded cost per hour | $30 license: minutes per month | $21 Business: minutes per month | $18 Business promo: minutes per month |
|---|---|---|---|
| $40 | 45 | 32 | 27 |
| $60 | 30 | 21 | 18 |
| $90 | 20 | 14 | 12 |

The formula is license price divided by hourly cost, times 60. A user at $60 per hour needs 30 minutes a month on the $30 license. That is about 90 seconds per working day.

That looks easy. It is misleading for two reasons.

**Reason 1: the license is not the whole cost.** Forrester's model puts the present value of licenses at about $5.7 million, implementation and management at about $4.4 million, and training and employee discovery at about $6.9 million, for total costs of about $17.1 million [3]. Licenses are only about a third of the total. If your rollout looks anything like that, multiply the license break-even by three. At $60 per hour, a user then needs to save about 1.5 hours a month, not 30 minutes. This multiplier is our reading of Forrester's figures, not a Microsoft number. Your own ratio depends on how much cleanup and training you need.

**Reason 2: saved minutes are not automatically value.** Ten minutes saved on an email only matter if they go into work that produces something. The second video suggests picking one recurring task per role and moving the saved time into higher-value work on purpose. That is good advice, and it is also the only way the time shows up in your business results.

### Usage-based features add a second cost line

Some Copilot features are billed per use. Copilot Cowork, generally available since June 16, 2026, needs the Microsoft 365 Copilot license plus usage-based billing; pay-as-you-go is priced at $0.01 per Copilot Credit [5]. Each task's price depends on model use, context retrieval, tool calls and runtime, and users see the cost of each task in credits as it runs [5]. Admins can set spending limits at tenant, group and user level and configure alerts [5].

For ROI, treat credits as a cost per workflow, not per user. An illustrative case: a weekly Cowork task uses 400 credits per run (a made-up number). That is $4 per run, or about $17 per month. If it replaces two hours of work at $60 per hour each week, it pays off easily. If it saves ten minutes, it does not. Measure credits per run in a pilot before you scale. Unit 15, [Copilot Cowork in practice](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-in-practice/), covers how Cowork tasks and approvals work.

## What Microsoft's tools measure, and what they don't

Microsoft gives you two free places to look at Copilot use. Both are useful. Neither tells you whether Copilot is worth it.

### The Copilot usage report in the admin center

Path: **Microsoft 365 admin center > Reports > Usage > Microsoft Copilot > Copilot > Usage tab** [2].

What you get [2]:

- **Enabled users:** people with a Copilot license in the time frame.
- **Active users:** enabled users who "tried a user-initiated Microsoft Copilot feature" in one or more apps.
- **Active users rate:** active divided by enabled.
- **Total prompts submitted** and **average prompts per user** in Copilot Chat.
- **Adoption by app** with a trend view, and a per-user last activity table you can export to CSV.

Time frames are the last 7, 28, 90 or 180 days [2]. Data for a given day typically appears within 48 hours [2]. User names are hidden by default and can be shown with a tenant setting [2].

Use this report for one decision: who has a license and is not using it. "Tried a feature" is a low bar, so a high active users rate does not prove value.

### The Copilot Dashboard

The Copilot Dashboard in Viva Insights groups its metrics into four areas: "Readiness, adoption, impact, and sentiment" [1]. As of December 2026, a Viva Insights subscription is not required to access it [1].

What you get depends on license counts [1]:

| Your tenant | What the dashboard shows |
|---|---|
| 1 to 49 Copilot licenses | Readiness, Adoption and Impact pages, Copilot and Copilot Chat insights. No agent insights, benchmarks, sentiment, week- and month-level trendlines or manager view |
| 50 or more Copilot licenses (or at least 50 Viva Insights licenses) | All features, including benchmarks and agent insights |

Data covers the previous 28 days with up to a six-day delay and refreshes daily [1]. Access is automatic for senior leaders in qualifying tenants (at least 2,500 users) and for Global Administrators; others, such as managers and Viva Insights analysts, get access when it is assigned [1].

Two metrics are worth knowing well:

- **Returning users:** people who take at least one Copilot action in both the current and the previous period [1]. Retention is a better health signal than active users.
- **Usage levels:** power users average 15 or more actions per week and used Copilot in at least 9 of the past 12 weeks; habitual users average 1 to 14 actions a week with the same 9-of-12 rule; novice users used it but not in 9 of 12 weeks [1]. A growing habitual group means Copilot has become part of the job.

### Why "assisted hours" is not ROI

The impact page shows **Copilot assisted hours**, "an estimate of the total time employees were assisted by using Copilot over the past 28 days" [1]. Microsoft calls these "broad approximations based on the best available research rather than precise calculations" [1]. The calculation is [1]:

- **Meeting summaries:** the length of the meeting summarized or recapped.
- **Search and summaries:** "6 minutes per search or summary action".
- **Creation:** "6 minutes per creation action".

**Copilot assisted value** multiplies those hours by an hourly rate: $72 by default, based on US Bureau of Labor Statistics data [1]. You can change the rate and currency, but the change is not saved and must be repeated each time you reopen the dashboard [1].

So the dashboard assumes every summary saves 6 minutes, whether the summary was useful, wrong or ignored. It cannot see rework. It cannot see whether the saved time went anywhere. Use assisted hours to compare teams and months, never as the savings line in a business case. The unit 4 article, [prioritize tasks with Copilot](https://www.m365.fm/learn/course/copilot-productivity-professional/work-smarter-with-copilot/), shows how unchecked AI output can even create extra work.

## Reading the Forrester 116% study honestly

The number you will hear in every Copilot pitch comes from Forrester's Total Economic Impact study, commissioned by Microsoft and published in March 2025 [3].

**The headline figures (risk-adjusted, three years) [3]:**

| Item | Value |
|---|---|
| ROI | 116% |
| Net present value | $19.7 million |
| Payback | 10 months |
| Total benefits (present value) | about $36.8 million |
| Total costs (present value) | about $17.1 million |
| Time saved | 9 hours per Copilot user per month |
| Qualified opportunities | +2.7% |
| Sales win rate | +2.5% (20% to 20.5%) |

**The fine print [3]:**

- **It is a composite, not a customer.** The model organization has 25,000 employees and $6.25 billion in annual revenue. It was built from interviews with 16 decision makers at 12 organizations and a survey of 367 users.
- **Microsoft paid for it.** Forrester states that Microsoft commissioned and reviewed the study, while Forrester kept editorial control.
- **Forrester does not forecast your ROI.** It "makes no assumptions" about the return other organizations will get and advises readers to use their own estimates.
- **Training is the biggest cost.** Training and employee discovery (about $6.9 million) cost more than the licenses (about $5.7 million).
- **Revenue is not profit.** The second video mentions $159.1 million in extra revenue. In the study that is unadjusted year 3 incremental revenue. The go-to-market benefit that actually enters the ROI is about $14.8 million in present value of net profit.
- **It predates usage-based billing.** The study is from March 2025. Cowork and pay-as-you-go Copilot Credits came later [5], so the model has no line for them.

**How to use the study responsibly:** quote it as "a commissioned model suggests a payback is possible". Then use its structure, not its numbers: costs for licenses, implementation and training; benefits for time saved, revenue effects and people effects; a risk adjustment. Fill it with your own measurements.

## A six-step method to measure Copilot value

The following method is our recommendation. It fits the last phase of Microsoft's adoption journey, "Track usage and measure value", where the goal is to "guide resource allocation and future rollout decisions" [7].

**Step 1: Pick 3 to 5 workflows per team.** Frequent, repeatable, with a clear output. Examples: case summary for escalation, weekly status report, first draft of a proposal, meeting follow-up email. Skip one-off tasks.

**Step 2: Measure a baseline before licenses go out.** For each workflow, time 10 real cases: minutes from start to "ready to send". Note how many needed a second round of review.

**Step 3: Define quality before you measure speed.** One simple rule per workflow: "a reviewer accepts the draft with minor edits" or "no factual error in the summary". Microsoft's own application card warns that Copilot "may include information in its response that isn't present in its input sources" and that overreliance happens "mainly because mistakes in AI outputs may be hard to detect" [6]. Checking costs time. That time belongs in the measurement.

**Step 4: Measure again at day 30 and day 90.** Same workflows, same method, 10 cases each. Include review time.

**Step 5: Convert to money conservatively.** Minutes saved per case × cases per month × loaded hourly rate. Then cut the result in half for your first estimate. Self-reported and short-term savings tend to be optimistic. Add Copilot Credits per workflow where they apply.

**Step 6: Decide per team.** Expand, hold, or change the use case. Microsoft's adoption guidance frames the same choice for Cowork: measure value from group-level usage and credit costs, "then identify where to expand, hold, or optimize" [7].

**A measurement set that holds up**

| Level | Metric | Source |
|---|---|---|
| Usage | Active users rate, returning users, usage levels | Admin center usage report [2], Copilot Dashboard [1] |
| Workflow | Minutes per case for the chosen workflows | Your baseline and follow-up measurements |
| Quality | Share of drafts accepted with minor edits, rework rate | Sample of 10 to 20 outputs per month |
| Outcome | Response time, cycle time, proposals sent, tickets per month | Existing business reports |
| Cost | License, Copilot Credits per workflow, training hours | Billing, Cowork usage reporting [5] |
| Sentiment | "Would you give it up?" and "What still slows you down?" | Short survey every quarter |

## Worked example 1: a service team that pays off (illustrative)

A customer service team of 12 people writes escalation summaries. The organization and numbers are illustrative.

**Baseline:** each agent writes about 20 summaries a month. A summary takes 15 minutes: reading the case history, the emails and the call notes, then writing.

**After 90 days with Copilot:** Copilot drafts the summary from the case thread. The agent reviews and corrects it. Measured time: 8 minutes for the draft step plus 3 minutes of review, so 11 minutes. Quality check: 17 of 20 sampled summaries were accepted by team leads with minor edits.

**The math:**

- Saved per summary: 15 − 11 = 4 minutes.
- Saved per agent per month: 4 × 20 = 80 minutes.
- Value at $55 per hour: 80 / 60 × $55 ≈ $73.
- Conservative estimate (halved): about $37.
- License: $30 [4].

On the license alone, the team just clears break-even with the halved estimate. With a training cost share like Forrester's, it does not yet. So the program lead looks for a second workflow on the same team, for example drafting the first customer reply, before calling it a success. One workflow rarely carries the whole cost.

**What the team also measured:** escalations reached the second-level team about half a day faster, because summaries no longer waited in a queue. That outcome is worth more than the minutes, and it would never show up in assisted hours.

## Worked example 2: a team that doesn't (illustrative)

A finance team of 8 got licenses because "everyone in leadership has one". Nobody defined workflows.

**After 90 days:** the admin center usage report shows an active users rate of 75%. That looks fine. The Copilot Dashboard shows mostly novice users, few returning users week over week, and modest assisted hours [1][2].

**Interviews show why:** people use Copilot to rephrase one email a week. Month-end reporting runs in Excel models that pull from a finance system Copilot cannot reach. Two people tried summarizing a variance file and got figures they did not trust.

**Decision:** hold. Reassign four licenses to the sales operations team, which had a waiting list and clear workflows. Keep four for a targeted test: a weekly variance commentary draft with a defined review step. Re-measure in 60 days.

This is a normal outcome, not a failure. "Worth it" is a decision per team and per workflow, not for the whole company at once.

## Questions to ask before you call it a success

- Which three workflows got faster, and by how many minutes per case?
- Did quality hold? Who checked, and how many outputs?
- Did the saved time turn into an outcome we can see in a business report?
- What did training, data cleanup and governance cost so far?
- Which users stopped using Copilot after the first month, and why?
- What are the Copilot Credits per workflow, and do we have spending limits?
- What would we lose if we removed the licenses tomorrow?

The last question is the most honest one. Ask it in the quarterly survey: "If Copilot were taken away tomorrow, how much would it affect your work?" People who would barely notice are telling you something no dashboard can.

## Common mistakes when judging Copilot ROI

| Mistake | Why it hurts | Better |
|---|---|---|
| Counting licenses assigned as success | Says nothing about use or value | Active users rate and returning users as a floor, workflows as the real measure [1][2] |
| Putting "assisted value" in the business case | It is a modeled estimate at $72 per hour [1] | Your own minutes per case, halved for the first estimate |
| Quoting 116% as your expected return | It is a commissioned composite model [3] | Use the study's structure with your own numbers |
| Ignoring training and cleanup | In Forrester's model they cost more than licenses [3] | Budget them up front and include them in break-even |
| Skipping the baseline | Nothing to compare with after 90 days | Time 10 real cases per workflow before licenses go out |
| Forgetting review time | Errors are hard to detect [6] | Measure draft plus review, and sample quality |
| Judging the whole company at once | Hides teams that win and teams that don't | Decide per team: expand, hold or change |
| No budget for credits | Usage-based features surprise the budget | Spending limits per group and user [5] |

## Limits and licensing as of December 2026

- **Prices:** $30.00 per user per month paid yearly ($31.50 paid monthly with annual commitment) for Microsoft 365 Copilot in the US; Copilot Business $18.00 paid yearly or $18.90 paid monthly until December 31, 2026 (first year only), list price $21.00, for up to 300 users [4]. Prices differ by country and agreement.
- **Credits:** Copilot Credits at $0.01 each on pay-as-you-go for usage-based features such as Cowork [5].
- **Copilot Dashboard:** no Viva Insights subscription required; full features need 50 or more Copilot or Viva Insights licenses [1]. Agent adoption insights are in public preview [1].
- **Admin center usage report:** included, 7 to 180 days, about 48 hours delay [2].
- **No tool measures quality or outcomes for you.** That part stays manual.

For the full license picture, see unit 1, [which Microsoft Copilot do I have](https://www.m365.fm/learn/course/copilot-productivity-professional/which-microsoft-copilot-do-i-have/). For a deeper look at the dashboards, read [Copilot usage analytics explained](https://www.m365.fm/community/u/mirko-p/blog/copilot-usage-analytics-explained/) and [decoding Copilot efficiency numbers](https://www.m365.fm/community/u/mirko-p/blog/decoding-copilot-efficiency-numbers-what-they-mean-for-your-team/). For a full revenue, operations and people model, see [proving the business case with a Forrester-based ROI model](https://www.m365.fm/community/u/mirko-p/blog/proving-the-business-case-for-microsoft-365-copilot-a-forrester-based-roi-model-for-revenue-operations-and-people/).

## FAQ

### Is Microsoft 365 Copilot worth $30 a month?

For a user whose time costs $60 per hour, the license pays for itself at 30 minutes saved per month [4]. Once training and setup are included, plan for about three times that, based on the cost split in Forrester's model [3]. Whether you reach it depends on frequent, well-chosen workflows, so measure them.

### How do I measure Copilot ROI?

Pick 3 to 5 frequent workflows, time 10 real cases before rollout, define a quality rule, and measure again at 30 and 90 days, including review time. Convert saved minutes to money conservatively and add all costs, including Copilot Credits [5]. Decide per team.

### What is Copilot assisted hours in the Copilot Dashboard?

It is Microsoft's estimate of time assisted by Copilot over 28 days: the length of summarized meetings, plus 6 minutes per search or summary action and 6 minutes per creation action [1]. Microsoft calls these "broad approximations" [1]. It measures activity, not real savings.

### Is the Forrester 116% ROI study reliable?

It is a careful model, but it is a composite organization of 25,000 employees, commissioned by Microsoft, built from 16 interviews and a survey of 367 users [3]. Forrester itself advises readers to use their own estimates [3]. Use its structure, not its result.

### Do I need Viva Insights for the Copilot Dashboard?

No. As of December 2026, a Viva Insights subscription is not required [1]. With 1 to 49 Copilot licenses you get readiness, adoption and impact pages; benchmarks, sentiment and agent insights need 50 or more licenses [1].

### Where can I see who is not using their Copilot license?

In the Microsoft 365 admin center under Reports > Usage > Microsoft Copilot > Copilot, Usage tab. The user activity table shows last activity per app and can be exported [2]. User names are hidden by default until an admin changes the setting [2].

### How long before Copilot shows value?

Plan to measure at 30 and 90 days. Microsoft reported in 2024 that most of its own users saw improvements after about 11 weeks, and that saving 11 minutes a day was enough for people to see value [8]. That is one company's experience, not a guarantee.

## Conclusion and next steps

Copilot is worth it for the people and workflows where it saves real minutes on frequent work, with quality that holds and an outcome you can see. It is not worth it as a blanket license for everyone. The license math is easy. The full cost, with training, cleanup, review time and credits, is what decides.

**Your next steps:**

- [ ] Run the admin center usage report for the last 90 days and list licensed users with no activity [2]
- [ ] Pick 3 to 5 workflows per pilot team and time 10 real cases each
- [ ] Write one quality rule per workflow
- [ ] Calculate your break-even with your own hourly rate and a realistic training cost
- [ ] Check returning users and usage levels in the Copilot Dashboard at day 30 [1]
- [ ] Decide per team at day 90: expand, hold or change

The next unit, [Copilot rollout and learning center](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-rollout-learning-center/), turns these measurements into a 90-day plan and a way to keep training current. You can watch both videos of this unit and the rest of the course on the **[Copilot Productivity Professional course page](https://www.m365.fm/learn/course/copilot-productivity-professional/)**.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers (updated November 25, 2026). Microsoft Learn (Viva Insights). https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard (S)
2. Microsoft 365 Copilot usage report (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage (S)
3. The Total Economic Impact of Microsoft 365 Copilot (Forrester Consulting, commissioned by Microsoft, March 2025). Forrester. https://tei.forrester.com/go/microsoft/M365Copilot (S)
4. Microsoft 365 Copilot Chat (US price page with Microsoft 365 Copilot and Copilot Business prices). Microsoft. https://www.microsoft.com/en-us/microsoft-365-copilot/chat (S)
5. Lamanna, C.: Copilot Cowork is now generally available (June 16, 2026). Microsoft 365 Blog. https://microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available (S)
6. Application card: Microsoft Copilot (for organizations), formerly the transparency note (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-transparency-note (S)
7. Your adoption journey: Copilot for IT admins (Copilot and Cowork tracks). Microsoft Adoption. https://adoption.microsoft.com/copilot/it-admins (S)
8. Our year with Copilot: what Microsoft has learned about AI at work (February 27, 2024). Microsoft WorkLab. https://microsoft.com/en-us/worklab/our-year-with-copilot-what-microsoft-has-learned-about-ai-at-work (S)

# Editorial notes

- Course: Copilot Productivity Professional (`copilot-productivity-professional`), unit 19 "Is Copilot worth it?". Videos: _yy1w6k_YuE (measurement and feedback loop; opens with an ad for a past January conference; the "seven in ten rollouts without measurable ROI" claim has no source and is flagged as opinion; it mentions Viva Insights analytics, while the Copilot Dashboard now needs no Viva Insights subscription [1]), qXe1YBpiTGg (Forrester model; figures match [3]; the $159.1M is unadjusted year 3 revenue, not the ROI benefit line, clarified in text).
- Boundary to unit 4: assisted hours only summarized, link to the unit 4 article. Boundary to unit 15: Cowork mechanics only linked. Boundary to unit 20: no rollout plan here, only the measurement method; the 90-day plan lives in unit 20.
- Our recommendations, worded as such: six-step method, "halve the first estimate", the training multiplier (derived from [3]: $17.06M total costs / $5.75M licenses ≈ 3.0).
- Illustrative numbers: break-even table (price / hourly rate × 60: $30/$40 = 45 min, $30/$60 = 30, $30/$90 = 20, $21/$40 ≈ 32, $21/$60 = 21, $21/$90 = 14, $18/$40 = 27, $18/$60 = 18, $18/$90 = 12); Cowork example 400 credits × $0.01 = $4 × 52 / 12 ≈ $17; worked example 1 (4 min × 20 = 80 min; 80/60 × $55 ≈ $73; halved ≈ $37); worked example 2 is a fictional team.
- Volatile: prices and Business promo end date [4], credit price [5], dashboard thresholds and preview status of agent adoption [1], usage report time frames [2].
- Cannibalization: blog post `is-microsoft-copilot-worth-it-for-enterprises` targets a similar query. This unit article focuses on measurement method and break-even; consider linking the blog post to this article with the anchor "is Microsoft Copilot worth it" or the other way round after an SEO decision.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 19 section of the big guide `microsoft-365-copilot-agents.md`, the English video summaries and the German transcripts of both videos.
- Re-verified online today: dashboard categories, no Viva Insights subscription, 1-license and 50-license tiers, 28-day window and six-day delay, assisted hours factors and quote, $72 default rate and non-saved setting, returning users, usage levels, access roles [1]; Forrester ROI, NPV, payback, composite, interviews and survey, cost lines, total benefits and costs, GTM figures, disclaimers [3]; US prices and Business promo [4]; credit price, task cost factors, spending limits [5]; application card quotes [6]; adoption phase wording [7]. New sources against the big guide: [2] admin center usage report, [6] used for quality step, [8] WorkLab 2024 lessons.
- Competitors fetched: Directions on Microsoft (January 2026), dev.to ROI calculator, petri.com; Forrester page itself.
- Internal links checked in repo data: course page (3x), units 1, 4, 15, 18 (previous), 20 (next); blog posts copilot-usage-analytics-explained, decoding-copilot-efficiency-numbers-what-they-mean-for-your-team, proving-the-business-case-for-microsoft-365-copilot-a-forrester-based-roi-model-for-revenue-operations-and-people (data/sidebar_related.json); entity mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4000.
- No exam codes, no em dashes, no YouTube links.
- Open: Copilot Credits report in the admin center not covered (page not opened); Copilot Business price after December 31, 2026 should be rechecked in January.

### Round A: fact check 2026-12-04

- Re-opened [1], [3], [4]. Confirmed: US prices $30.00/$31.50, Copilot Business $18.00/$18.90, list $21.00, discount July 1 to December 31, 2026, first year only, not on trials, up to 300 users [4]; Forrester ROI 116%, NPV $19.7M, payback 10 months, benefits $36.8M, costs $17.1M (licenses $5.7M, implementation $4.4M, training $6.9M), composite 25,000 employees and $6.25B, 16 interviews at 12 organizations, 367 survey, 9 hours, +2.7% and +2.5%, $159.1M year 3 revenue, GTM $14.8M [3]; dashboard tiers, 28 days, six-day delay, $72 default, 6-minute factors, usage levels, agent metrics in preview [1].
- Corrected: Business price wording now matches unit 1 exactly ($18.90 monthly, first year only, not on trials, "list price"). Two adoption-site quotes fixed to the current wording ("guide resource allocation and future rollout decisions", "then identify where to expand, hold, or optimize") [7].
- SEO note (not changed): possible overlap with blog post `is-microsoft-copilot-worth-it-for-enterprises`; decision left to Round B or the editor.
- Word count H1 to end of conclusion: 4026.

### Round B: critic/SEO/expert 2026-12-04

- Added the "Updated / Reading time" line; About box aligned ("unit 19 of 20", prev 18, next 20 checked) and states the focus: value per user and per team.
- Search intent vs. blog post `is-microsoft-copilot-worth-it-for-enterprises`: same head keyword. Not changed here; the article stays on measurement per user/team (break-even, dashboard limits, six-step method). Editor decision on canonical target and cross-links still open.
- Meta description count corrected to 145; meta title 51; FAQ 7; course page linked 2x.
- Word count (`wc -w`, H1 to end of conclusion): 4047.
