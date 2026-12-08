# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Business Case: Fund, Gate and Prove the Return (54 characters) |
| Meta description | How leaders build a Microsoft 365 Copilot business case: full cost lines, hard vs soft value, evidence that holds up, stage gates and a worked example. (152 characters) |
| Slug | https://www.m365.fm/learn/course/ai-transformation-leader/copilot-roi-business-case/ |
| Main keyword | Copilot business case |
| Search intent | Commercial investigation and decision support: "How do I build a Microsoft 365 Copilot business case that finance accepts, and how do I decide whether to scale, hold or stop?" Audience: business and IT leaders, CFO staff, transformation and program leads |
| Secondary keywords | Microsoft 365 Copilot ROI, Copilot ROI business case, Copilot investment decision, Copilot hard vs soft savings, Copilot business impact report, Forrester Copilot ROI, Copilot stage gates, Copilot license allocation |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,591 (`wc -w`, H1 to Author box, 2026-12-04, after Round B) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft 365 Copilot business case" and "Copilot ROI business case template".

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| epcgroup.net "Microsoft 365 Copilot Business Case + ROI Enterprise Guide (2026)" | 4,000 | four-pillar structure, excludes soft benefits from NPV, sensitivity scenarios | most benchmarks are unsourced "own measurements"; the scenario math does not reconcile with its own formula; no formal go/no-go gates; promotional |
| forrester.com "Build Your Business Case For Microsoft 365 Copilot" and the business case calculator | paywalled | Forrester structure | not readable without a subscription; no guidance on Microsoft's own outcome reports |
| adoption.microsoft.com "Finance scenario: Build a business case" | 800 | official | about using Copilot to write any business case, not about the Copilot investment itself |
| Microsoft-commissioned Forrester TEI studies (enterprise and SMB) | long | full cost and benefit models | composite organizations; Forrester itself says to use your own estimates |

**Gaps this article fills:** a leader-level business case that separates hard from soft value, ranks the evidence (vendor model, Microsoft's own sales account, the large randomized field study, your own pilot), uses the Copilot Business Outcome report in Viva Insights with its real limits, adds stage gates with stop criteria, and works through two examples at current US prices. The per-user break-even math and the Copilot Dashboard metrics are covered in a separate m365.fm article and only linked here.

---

# Copilot Business Case and ROI: How Leaders Fund, Gate and Prove the Return

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A Copilot business case that holds up has four parts: the full cost (licenses, Copilot Credits, setup, training), value split into hard savings and soft time, evidence you collected yourself, and gates where you decide to scale, hold or stop. As of December 2026 the license is $30 per user per month paid yearly for enterprises [1]. The largest randomized study so far found real but narrow time savings, mostly on email [6]. Fund a pilot on named workflows, not a company-wide rollout on a vendor ROI figure.

> **Key takeaways**
> - The license is not the biggest cost. In Forrester's enterprise model, training and employee discovery cost more than the licenses [4].
> - Treat freed time as soft value. Count only what shows up in a budget or a business report as hard value.
> - Rank your evidence: commissioned models are weakest, your own controlled comparison is strongest.
> - A randomized study of 7,137 workers at 66 firms found 1.4 fewer hours of email per week, but no significant change in documents or meetings [6].
> - The Copilot Business Outcome report in Viva Insights links usage to your outcome data, but its differences are not tested for statistical significance [8].
> - Put stop criteria into the case before the money is spent.

> **About this unit:** This is unit 3 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit shows how leaders fund and judge the Copilot investment. The previous unit maps the [Copilot roadmap from Chat to Cowork and Autopilot](https://www.m365.fm/learn/course/ai-transformation-leader/microsoft-copilot-roadmap-for-leaders/). The next unit looks at [upskilling and the hidden costs](https://www.m365.fm/learn/course/ai-transformation-leader/ai-upskilling-hidden-costs/) that decide whether the return arrives.

## Why the Copilot business case is a leadership decision

Most Copilot debates start with a question about a tool: does it work? Leaders face a different question: is this the best use of the money and the attention of the organization this year?

That question has three parts:

1. **What will it cost, in total?** Not only licenses, but usage-based credits, setup, data cleanup, training and the time people spend checking output.
2. **What will change, and where will we see it?** Which workflows, which teams, which business numbers.
3. **When do we decide again?** A business case without a decision date becomes a subscription that nobody questions.

Microsoft's own Cloud Adoption Framework puts this on leaders. It says an AI strategy or charter "should document organizational priorities and decision rights" and "define how the organization measures the value of AI investments" [10].

The two videos of this unit cover the same ground from two sides. The first one argues that activated licenses and login counts say little and that a feedback loop between usage data and business outcomes is what turns Copilot into an asset. It also says that about seven in ten rollouts report no measurable return. The video names no source for that figure, so treat it as an opinion. It points to Viva Insights for analytics; note that the Copilot Dashboard itself no longer needs a Viva Insights subscription, while the outcome report described below still does [7][8]. The second video walks through Forrester's 116% model. Its figures match the study [4], but it does not stress enough that the model is a commissioned composite.

If you need the per-user break-even math and a walk-through of the Copilot Dashboard metrics, read [is Microsoft Copilot worth it](https://www.m365.fm/learn/course/copilot-productivity-professional/is-microsoft-copilot-worth-it/). This article stays one level higher: how to build, present and govern the investment.

## The cost side: every line, not just licenses

**Current list prices in the US (as of December 2026):**

| Item | Price | Notes |
|---|---|---|
| Microsoft 365 Copilot (enterprise) | $30.00 per user per month, paid yearly | Annual subscription; "Some AI experiences require usage-based billing and may result in charges based on usage, beyond your license fees" [1] |
| Microsoft 365 Copilot Business | $18.00 per user per month paid yearly, list $21.00 | Discount from July 1 to December 31, 2026, first year only, annual commitment, for existing customers on an eligible Business plan [2] |
| Copilot Business, monthly subscription | $25.20 per user per month | Listed on the pricing page as a monthly subscription [11] |
| Copilot Chat | Included | No additional cost with eligible Microsoft 365 plans [11] |
| Copilot Credits (pay-as-you-go) | $0.01 per credit | Used by Copilot Cowork and other usage-based features [3] |
| Copilot Chat agents and SharePoint agents (pay-as-you-go) | $0.01 per message | Billed to an Azure subscription [12] |

Prices differ by country, currency and agreement. Check your own quote.

**The cost lines a complete case needs:**

| Cost line | What goes in | Who knows the number |
|---|---|---|
| Licenses | Seats × price × months | Procurement |
| Usage-based AI | Copilot Credits for Cowork, agent messages | IT, after a pilot |
| Implementation and management | Permission cleanup, sensitivity labels, policies, admin time | IT and security |
| Training and discovery | Course time, champion time, the hours people spend figuring out what works | HR, program lead |
| Review time | Extra checking of AI output, especially early on | Team leads, measured in the pilot |
| Program office | Owner, analyst, communication | Transformation lead |

Two of these lines are routinely missing.

**Training and discovery.** Forrester's enterprise model puts the present value of licenses at $5.7 million, implementation and management at $4.4 million, and training and employee discovery at $6.9 million [4]. Training cost more than the licenses. If your business case shows only the license line, it understates the cost by roughly two thirds in a rollout like that one.

**Usage-based costs.** Copilot Cowork requires the Microsoft 365 Copilot license and is then billed by usage; each task's price comes from "model use, context retrieval, tool calls, and runtime" [3]. Admins can set spending limits at tenant, group and user level and alert thresholds [3]. For a business case this means: price usage per workflow after a pilot, and put a cap in the case. Unit 4 of this course covers the cost of skills and review time in more depth.

## The value side: hard savings, soft time and outcomes

Finance teams usually split value into two buckets. Use the same split, and be strict about it.

**Hard value** shows up in a budget line. Examples:

- Overtime or temporary staff you no longer pay.
- Contractor or agency spend you cut, for example for first drafts, translations or reports.
- A planned hire you defer because the team now handles more volume, if that hire was in the approved budget.
- Software you retire because Copilot covers the use case.

**Soft value** is time freed for other work. It is real, but it only becomes money when someone decides what the time is used for.

**Outcome value** sits between the two: faster sales cycles, more qualified opportunities, quicker case resolution, lower staff turnover. It is measurable in business reports, but you need a comparison to attribute it to Copilot.

Forrester's model shows why this split matters. Its benefits are go-to-market at $14.8 million, operations at $18.8 million (mainly time saved on routine work) and people and culture at $3.2 million, all in present value [4]. Half of the modeled benefit is time. The model assumes 9 hours saved per user per month; interviewees reported 8 to 20 hours "depending on the user's maturity and training" [4].

**A simple rule for your case:** convert soft time to money with a capture rate. Of every freed hour, how much turns into output you can name? Without evidence, 50% is a cautious starting point. This rule is our recommendation, not a Microsoft or Forrester figure. Raise it only when a team shows where the time went.

## How strong is your evidence? A ranking

Every business case leans on evidence. Not all evidence is equal. Here is the ranking we use, weakest first.

| Level | Evidence | What it tells you | What it cannot tell you |
|---|---|---|---|
| 1 | Vendor claims, analyst quotes, video anecdotes | That someone saw a gain | Anything about your teams |
| 2 | Commissioned economic models (Forrester TEI) | A full structure of costs and benefits | Your result; they are composites |
| 3 | Microsoft's own deployment stories | What a large, motivated adopter measured | Whether it transfers; often no control group |
| 4 | Large randomized field studies | Average effect across many firms | Effects on your specific workflows |
| 5 | Your own pilot with a baseline | Minutes per case, rework, outcomes in your context | Long-term effects |
| 6 | Your own comparison with a control group | Effect attributable to Copilot | Little; this is the best you can get |

**Level 2: the Forrester studies.** The enterprise study (March 2025) models a 116% three-year ROI, a net present value of $19.7 million and a 10-month payback for a composite company with 25,000 employees, built from interviews with 16 decision makers at 12 organizations and a survey of 367 users [4]. Benefits were reduced by 10% to 15% and costs increased by 5% to 10% as a risk adjustment [4]. The SMB study (October 2024) projects 132% to 353% ROI for a composite firm with 200 employees and 72 Copilot users by year 3, from 12 interviews and a survey of 266 decision makers [5]. In both, Forrester says it makes no assumptions about the return other organizations will get and "strongly advises that readers use their own estimates" [4][5]. Both were commissioned by Microsoft [4][5]. Use their structure, not their totals.

**Level 3: Microsoft's sales story.** Microsoft reported that a cohort of its own sellers reached a 9.4% higher revenue per seller and 20% more won deals, measured with Copilot Analytics by comparing high-usage and low-usage groups [9]. The same post says business metrics lag because sales cycles run for weeks or months, and recommends more than 100 people per function in the analysis [9]. There is no control group described, and early adopters chose themselves [9]. It is a useful method, not a benchmark.

**Level 4: the randomized field study.** This is the strongest public evidence so far. Researchers from Microsoft and Harvard Business School randomly assigned Microsoft 365 Copilot licenses to 3,684 of 7,137 knowledge workers at 66 large firms and tracked telemetry for six months [6]. Treated workers "reduced their time using Outlook for email by 1.4 hours per week," about 12% [6]. Document output and time in Teams meetings did not change significantly [6]. The authors note that they measured time and activity, not quality or productivity [6].

What does that mean for a business case? It supports a real time effect, concentrated on email and reading. It does not support the claim that meetings or document work shrink on their own. Workflow redesign has to do that.

## Microsoft's tools for proving value at leadership level

Two Microsoft tools matter for a leader. They answer different questions.

### The Copilot Dashboard: health, not value

The Copilot Dashboard shows readiness, adoption, impact and sentiment. A Viva Insights subscription is not required [7]. With 50 or more Copilot licenses you get the full feature set, including benchmarks and trendlines; with 1 to 49 you get the readiness, adoption and impact pages only [7]. Its "assisted hours" are estimates: the length of summarized meetings plus 6 minutes per search, summary or creation action, which Microsoft calls "broad approximations" [7]. The dashboard also warns that "Copilot is not likely to be solely responsible for any metric differences" [7].

For a leader, two dashboard numbers are worth a monthly glance: **returning users** and the share of **habitual and power users**. Power users average 15 or more actions a week and used Copilot in at least 9 of the past 12 weeks; habitual users average 1 to 14 actions a week with the same 9-of-12 rule [7]. If those groups do not grow, the business case will not arrive, whatever the assisted hours say.

### The Copilot Business Outcome report: linking usage to your numbers

The tool closer to a business case is the **Copilot Business Outcome (Copilot Business Impact) report**, a Power BI template in the Viva Insights analyst workbench [8]. It answers questions such as "Which Copilot usage behaviors influence specific business outcomes?" [8].

How it works [8]:

- You upload your own outcome data, one row per user per month, as .csv files or through an Azure blob import.
- You choose up to 5 outcome metrics, for example "average monthly deals closed" or "win rate".
- You set thresholds for what counts as a favorable outcome.
- The report compares outcome scores across low, medium and high usage groups and shows how much more likely top-quartile users of a Copilot behavior are to reach favorable outcomes.

What it needs [8]:

- The Insights Analyst role in Viva Insights.
- Employees in the measured population need both a Viva Insights license and a Copilot license.
- At least 65 Copilot users and 65 non-Copilot users.
- Power BI Desktop.

**The limit you must state in the business case:** Microsoft writes that "these differences have not been evaluated for statistical significance" and that "Copilot usage is unlikely to be the only variable responsible for any metric differences" [8]. Heavy users may simply be your best people. Treat the report as a pointer to where value probably sits, and confirm it with a baseline or control group in at least one team.

## Build the case in seven steps

The following steps are our recommended method for a leadership business case. They match the Cloud Adoption Framework's sequence of setting direction, identifying use cases, estimating costs and building skills [10].

**Step 1: Name the outcome, not the tool.** Write one sentence per target area: "Cut time to first customer reply in service by 20%" or "Free four hours a month per account manager for customer visits". If you cannot name an outcome, you are not ready to license that team.

**Step 2: Pick personas and workflows.** Choose 3 to 5 frequent workflows per persona. Unit 5 of this course, [personas and use cases](https://www.m365.fm/learn/course/ai-transformation-leader/ai-personas-use-cases/), shows how to choose them. Licensing follows the workflows, not the org chart.

**Step 3: Collect every cost line.** Use the table above. Get a real number for training hours and for usage-based credits from a small test, not from a guess.

**Step 4: Set baselines.** For each workflow, time real cases before licenses go out. Note rework and errors. Pull the outcome metric for the last six months from your existing reports.

**Step 5: Build three scenarios.** Low, base and high. Vary the hours freed per user, the capture rate and adoption. Show the break-even point between them.

**Step 6: Define gates and stop criteria.** See the next section. Agree on them with finance before the first license is assigned.

**Step 7: Choose the comparison.** Where you can, keep a comparable group without licenses for 90 days, or license teams in waves and compare the first wave with the second. A wave rollout gives you a control group for free.

## Stage gates: when to scale, hold or stop

A business case should be a series of decisions, not one approval. These gates are our recommendation.

| Gate | When | Question | Evidence | Stop or hold if |
|---|---|---|---|---|
| 0: Fund the pilot | Before rollout | Do we have named outcomes, baselines and owners? | Steps 1 to 4 done | No outcome owner per team |
| 1: Usage health | Day 30 | Are people coming back? | Returning users, habitual and power user share [7] | Most users are still novices after training |
| 2: Workflow proof | Day 90 | Did named workflows get faster at equal quality? | Minutes per case, rework, sample checks | No workflow beats the baseline |
| 3: Outcome proof | Month 6 | Did a business number move? | Outcome report [8] or own BI, compared with a control group | Outcome flat in all pilot teams |
| 4: Renewal | Before the annual renewal | Which seats earn their cost? | Per-team results, credit spend [3] | Seats with no activity or no workflow |

**Gates protect the program, not only the budget.** A team that fails gate 2 is not a failure of Copilot. It is a signal to change the workflow, the training or the data first. Unit 9, [why AI rollouts fail](https://www.m365.fm/learn/course/ai-transformation-leader/why-ai-rollouts-fail/), goes into the patterns behind failed gates.

**Reallocate before you renew.** An unused seat in one team is the cheapest way to start the next team.

## Worked example 1: a 1,000-person company (illustrative)

A company with 1,000 employees wants to license 400 people in sales, service and finance. All numbers below are illustrative assumptions, except the list price [1].

**Year 1 costs:**

| Line | Calculation | Amount |
|---|---|---|
| Licenses | 400 × $30 × 12 | $144,000 |
| Implementation and governance | permission cleanup, labels, admin time (estimate) | $60,000 |
| Training and discovery | 400 people × 8 hours × $60 loaded cost | $192,000 |
| Usage-based credits | capped at $1,500 per month | $18,000 |
| **Total** | | **$414,000** |

Notice that training is the largest line, as in Forrester's model [4].

**Year 1 benefits, three scenarios:**

| Scenario | Net hours freed per user per month | Soft value at $60/h, 50% capture | Hard value | Total benefit | Net |
|---|---|---|---|---|---|
| Low | 1 | $144,000 | $0 | $144,000 | −$270,000 |
| Base | 3 | $432,000 | $130,000 | $562,000 | +$148,000 |
| High | 6 | $864,000 | $130,000 | $994,000 | +$580,000 |

How the soft value is calculated: hours × 400 users × 12 months × $60 × 50%. The hard value of $130,000 is one deferred hire in service, because the team handles more cases with the same staff.

**What the leadership team learns from this table:**

- The case breaks even at about 2 hours of net freed time per user per month, if the hard saving arrives. Without it, the break-even rises.
- The base case returns about 36% in year 1. Year 2 is better, because most training cost does not repeat.
- The low case loses money. That is why gates 1 and 2 exist: if the pilot teams sit at 1 hour after 90 days, the company holds the rollout and fixes the workflows before buying more.

Compare the 3 hours in the base case with the field study: 1.4 hours less email per week is about 6 hours a month [6]. That supports the base case as plausible, but only if the freed email time goes somewhere useful. The capture rate is the honest discount for that.

## Worked example 2: a 120-person firm and the year-end discount (illustrative)

A firm with 120 employees on Microsoft 365 Business Premium considers Copilot Business before the discount ends on December 31, 2026 [2].

**The tempting option:** license everyone at the promotional price.

- 120 × $18 × 12 = $25,920 in year 1.
- At the $21 list price it would be $30,240 [2]. The discount saves $4,320.

**The better option:** license the 40 people with defined workflows (proposals, client reporting, project status) and keep Copilot Chat for the rest [11].

- 40 × $18 × 12 = $8,640 in year 1.

The discount applies to the first year only and requires an annual commitment; the pricing page mentions a 7-day cancellation window for a prorated refund [2]. A discount is not a reason to license people without a use case. Buying 80 unused seats to save on price wastes more than the discount saves.

The firm sets gate 2 at day 90. If the 40 users show clear gains, it adds seats at the then-current price. That price will likely be higher, which the business case should state openly.

## Presenting the case to the board or the CFO

Leaders who get Copilot funded present it like any other investment. A one-page structure that works:

1. **The problem:** which work is slow or expensive today, with the baseline numbers.
2. **The bet:** which teams and workflows, and what outcome you expect.
3. **The full cost:** all lines, including training and credits, with the caps.
4. **The scenarios:** low, base, high, and the break-even point.
5. **The evidence:** what you rely on and how strong it is (use the ranking above).
6. **The gates:** dates, metrics, stop criteria, owners.
7. **The risks:** data exposure, quality, adoption, price changes.

**What to avoid on the slide:** a single ROI percentage from a vendor study, assisted hours as savings, and "productivity" without a unit. CFOs discount all three.

**Who owns what:** the business owns the outcome metric. IT owns the platform, security and usage data. Finance owns the model and the gate decisions. HR owns the skills plan. Write the names down. Unit 16, [control beyond the admin center](https://www.m365.fm/learn/course/ai-transformation-leader/ai-governance-framework/), covers the governance side of these roles.

## Common mistakes in a Copilot business case

| Mistake | Why it hurts | Better |
|---|---|---|
| License line only | Training and setup can cost more than licenses [4] | Show every cost line |
| Vendor ROI as the forecast | Composite models, commissioned [4][5] | Use the structure, fill it with your numbers |
| Freed hours counted as cash | Time is not money until it is used | Capture rate, plus hard savings listed separately |
| Assisted hours as benefit | Estimates at 6 minutes per action [7] | Your own minutes per case |
| No control group | High users may just be top performers [8] | Wave rollout or a 90-day comparison group |
| No usage budget | Usage-based features add cost [3] | Caps per group, priced per workflow |
| No stop criteria | Licenses renew by default | Gates agreed with finance up front |
| Licensing by seniority | Executives get seats, workflows do not | Licenses follow personas and workflows |

## Limits and licensing as of December 2026

- **Enterprise price:** $30.00 per user per month paid yearly in the US; some AI experiences are billed by usage on top [1].
- **Copilot Business:** $18.00 paid yearly until December 31, 2026 for the first year, list $21.00, eligible Business plans only [2]. Recheck the price in January 2027.
- **Usage-based billing:** Copilot Credits at $0.01 on pay-as-you-go, with spending limits and alerts [3]; agent messages in Copilot Chat and SharePoint agents at $0.01 per message billed to Azure [12].
- **Copilot Dashboard:** no Viva Insights subscription needed; full features at 50 or more licenses [7].
- **Copilot Business Outcome report:** needs Viva Insights licenses for the measured users, the Insights Analyst role and at least 65 Copilot plus 65 non-Copilot users; results are not tested for significance [8].
- **No Microsoft tool calculates your ROI.** The tools show usage and correlations. The business case stays your work.

For a deeper revenue, operations and people model, see [proving the business case with a Forrester-based ROI model](https://www.m365.fm/community/u/mirko-p/blog/proving-the-business-case-for-microsoft-365-copilot-a-forrester-based-roi-model-for-revenue-operations-and-people/) and [how to tie Microsoft 365 usage to real business ROI](https://www.m365.fm/community/u/mirko-p/blog/stop-tracking-vanity-metrics-how-to-tie-microsoft-365-usage-to-real-business-roi/). For sales teams in particular, read [maximizing sales team ROI with Microsoft 365 Copilot](https://www.m365.fm/community/u/mirko-p/blog/maximizing-sales-team-roi-with-microsoft-365-copilot/).

## FAQ

### How do I build a business case for Microsoft 365 Copilot?

Name the outcomes, pick personas and workflows, list every cost line (licenses, credits, setup, training), set baselines, build low, base and high scenarios, and agree on gates with stop criteria. Keep hard savings and freed time apart. Base the numbers on your own pilot, not on vendor studies.

### What is a realistic ROI for Copilot?

There is no reliable general figure. Forrester's commissioned models show 116% for an enterprise composite and 132% to 353% for an SMB composite, and both say to use your own estimates [4][5]. The best independent signal is a randomized study that found 1.4 fewer hours of email per week, with no significant change in meetings or documents [6].

### How do I prove Copilot ROI to my CFO?

Show the full cost, separate hard savings from soft time, apply a capture rate to soft time, and present evidence from a pilot with a baseline. Where possible, compare licensed teams with a group that does not yet have licenses. Agree on gates and stop criteria before the money is spent.

### What is the Copilot Business Outcome report in Viva Insights?

It is a Power BI template that joins Copilot usage with outcome data you upload, such as deals closed or win rate, and compares usage groups [8]. It needs Viva Insights licenses for the measured users and at least 65 Copilot and 65 non-Copilot users. Microsoft states that the differences are not tested for statistical significance [8].

### Should we license everyone or only some users?

License the people whose frequent workflows benefit, and give everyone else Copilot Chat, which is included with eligible Microsoft 365 plans [11]. Expand in waves after each gate. Waves also give you a comparison group.

### Is the Copilot Business discount worth taking before December 31, 2026?

Only for seats you would buy anyway. The $18 price applies to the first year, requires an annual commitment and ends on December 31, 2026; the list price is $21 [2]. Buying unused seats to save $3 per month costs more than it saves.

### Which costs are missing from most Copilot business cases?

Training and employee discovery, review time and usage-based credits. In Forrester's enterprise model, training and discovery cost more than the licenses [4]. Usage-based features such as Cowork are billed per task on top of the license [3].

## Conclusion and next steps

A Copilot business case is not a forecast. It is a funded experiment with clear decisions built in. Count every cost, keep soft time apart from hard savings, rank your evidence honestly and decide in gates. The tools from Microsoft help you see usage and correlations. The proof still comes from your own baselines and comparisons.

**Your next steps:**

- [ ] Write one outcome sentence per target team
- [ ] Collect all six cost lines, with a measured number for training hours and credits
- [ ] Set baselines for 3 to 5 workflows per persona
- [ ] Build low, base and high scenarios and mark the break-even point
- [ ] Agree on gates 0 to 4 with finance, including stop criteria
- [ ] Plan a wave rollout so the second wave serves as the comparison group
- [ ] Check whether you meet the requirements for the Copilot Business Outcome report

Next, unit 4 shows why skills decide whether the return arrives, and where AI makes teams slower: [upskilling and hidden costs](https://www.m365.fm/learn/course/ai-transformation-leader/ai-upskilling-hidden-costs/). Before that, unit 2 explains the [Copilot layers, Chat, Cowork and Autopilot](https://www.m365.fm/learn/course/ai-transformation-leader/microsoft-copilot-roadmap-for-leaders/), that you are buying into. Watch all videos and take the final test on the **[AI Transformation Leader course page](https://www.m365.fm/learn/course/ai-transformation-leader/)**.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Microsoft 365 Copilot enterprise pricing. Microsoft. https://www.microsoft.com/microsoft-365/copilot/pricing/enterprise (S)
2. Microsoft 365 Copilot Business pricing (discount July 1 to December 31, 2026). Microsoft. https://www.microsoft.com/en-us/copilot/pricing/business (S)
3. Copilot Cowork is now generally available (June 16, 2026). Microsoft 365 Blog. https://microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available (S)
4. The Total Economic Impact of Microsoft 365 Copilot (Forrester Consulting, commissioned by Microsoft, March 2025). Forrester. https://tei.forrester.com/go/microsoft/M365Copilot (S)
5. New Technology: The Projected Total Economic Impact of Microsoft 365 Copilot for SMB (Forrester Consulting, commissioned by Microsoft, October 2024). Forrester. https://tei.forrester.com/go/microsoft/SMB365Copilot/?lang=en-us (S)
6. Dillon, E. W., Jaffe, S., Immorlica, N., Stanton, C. T.: Shifting Work Patterns with Generative AI (arXiv 2504.11436, version 4). https://arxiv.org/html/2504.11436v4 (S)
7. Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers (updated November 25, 2026). Microsoft Learn (Viva Insights). https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard (S)
8. Copilot Business Outcome (Copilot Business Impact) report (last updated August 5, 2026). Microsoft Learn (Viva Insights). https://learn.microsoft.com/en-us/viva/insights/advanced/analyst/templates/copilot-business-impact (S)
9. Walsh, M.: How we measured the business impact of Copilot on Sales at Microsoft (April 2025). Microsoft Tech Community. https://techcommunity.microsoft.com/blog/microsoft365copilotblog/how-we-measured-the-business-impact-of-copilot-on-sales-at-microsoft/4402144 (S)
10. AI strategy (Cloud Adoption Framework, last updated October 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy (S)
11. Microsoft 365 Copilot pricing (Copilot Business monthly price, Copilot Chat). Microsoft. https://microsoft.com/en-us/microsoft-365-copilot/pricing (S)
12. Pay-as-you-go meters for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-gb/copilot/microsoft-365/pay-as-you-go/meters (S)

# Editorial notes

- Course: AI Transformation Leader (`ai-transformation-leader`), unit 3 "Is Copilot worth it?". Videos: _yy1w6k_YuE (measurement and feedback loop; "seven in ten rollouts without measurable ROI" has no source, flagged as opinion; it points to Viva Insights, while the Copilot Dashboard needs no Viva Insights subscription [7]; the Business Outcome report does need Viva Insights licenses [8]), qXe1YBpiTGg (Forrester model; figures match [4]).
- Same two videos are used in Copilot Productivity Professional unit 19. That article (is-microsoft-copilot-worth-it) owns the per-user break-even tables, the admin center usage report and the dashboard metric walk-through. This article is the leadership business case: cost lines, hard vs soft value, evidence ranking, Business Outcome report, gates, presentation. Linked once in the opening section.
- Boundaries: unit 4 owns skills, review time and digital debt; unit 5 owns personas; unit 9 owns rollout failure patterns; unit 16 owns governance roles. All only linked.
- Our recommendations, worded as such: 50% capture rate, evidence ranking, seven steps, gates and stop criteria.
- Worked example 1 math: 400 × $30 × 12 = $144,000; 400 × 8 × $60 = $192,000; $1,500 × 12 = $18,000; total $414,000. Soft value = h × 400 × 12 × $60 × 0.5: 1 h = $144,000; 3 h = $432,000; 6 h = $864,000. Base: $432,000 + $130,000 = $562,000, net $148,000, ROI 148/414 ≈ 36%. High: $994,000, net $580,000. Low: net −$270,000. Break-even with hard value: (414,000 − 130,000) / (0.5 × 60 × 4,800) ≈ 1.97 h. Field study 1.4 h/week × ~4.3 ≈ 6 h/month [6].
- Worked example 2 math: 120 × 18 × 12 = $25,920; 120 × 21 × 12 = $30,240; difference $4,320; 40 × 18 × 12 = $8,640.
- Volatile: all prices [1][2][11][12], credit price [3], dashboard thresholds [7], report requirements [8]. Copilot Business price after December 31, 2026 to recheck in January 2027. The enterprise pricing page shows no monthly-billing price today, so none is stated.
- Note: the pay-as-you-go meters page [12] states $0.01 per message for Copilot Chat agents and SharePoint agents, and refers Cowork billing to the admin center; Cowork credit price taken from [3].

## Review log

### Round 1: draft 2026-12-04

- Written without a pre-written source article, from the English video summaries, the German transcripts and fresh research.
- Opened today: [1] to [12]; competitors epcgroup.net business case guide, adoption.microsoft.com finance scenario; Forrester business case report (paywalled, only listing seen).
- Internal links checked: course page (3x), units 2 (previous), 4 (next), 5, 9, 16 from the slug list; Copilot Productivity Professional unit 19 article (live, given in the brief); blog posts from data/sidebar_related.json (proving-the-business-case..., stop-tracking-vanity-metrics..., maximizing-sales-team-roi-with-microsoft-365-copilot); entity mirko-peters.
- Word count (`wc -w`, H1 to end of conclusion): 4,586.
- No exam codes, no em dashes, no YouTube links.
- Open: the Copilot Business Outcome report page does not state preview or GA status although its title says "(preview)"; worded neutrally.

### Round A: fact check 2026-12-04

- Re-opened: [1] ($30 paid yearly, annual only, usage-based billing note), [2] ($18 from $21, July 1 to Dec 31, 2026, first year, annual commitment, 7-day prorated refund), [3] ($0.01 per credit, P3, four price inputs, limits and alerts), [7] (no Viva Insights needed; 50-license threshold; 6-minute factors; user levels), [8] (5 metrics, 65 + 65 users, Insights Analyst, licenses, no significance testing), [11] ($25.20 monthly).
- Fixed: removed "up to 300 users" from the Copilot Business discount (the page ties that footnote to another offer, not to Copilot Business).
- Unit 3 open issue resolved: the report page shows no preview label; its H1 is "Copilot business impact report" (last updated Aug 5, 2026).
- Consistency note: the Copilot Chat price page lists Copilot Business at $18.90 paid monthly on an annual subscription and enterprise at $31.50 monthly on an annual commitment; [11] lists $25.20 for a monthly subscription. Not contradictory, but recheck all after Dec 31, 2026.
- Not re-opened (fetch budget): [4], [5], [6], [9], [10], [12].

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered before the first H2 (cost, value, evidence, gates, current price).
- SEO: H1 now carries "ROI" as well ("Copilot Business Case and ROI"), matching the slug and the secondary keyword. Meta title 54, description 151 characters; FAQ 7; course page linked twice plus the course name; previous and next unit links correct.
- Fixed misleading anchor text: unit 2 is the Copilot roadmap (Chat, Cowork, Autopilot), not "the layers of Microsoft's AI offer" (that is unit 1); changed in the About box and the conclusion.
- Expert: a deferred hire counts as hard value only if it was in the approved budget. Removed one filler sentence.
- Final word count: 4,591.
