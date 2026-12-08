# SEO metadata

| Field | Value |
|---|---|
| Meta title | Why AI Rollouts Fail and What Analytics Can Show (48 characters) |
| Meta description | Why AI rollouts fail: six failure patterns leaders can spot early, and what Viva Insights and the Copilot Dashboard can and cannot tell you. (139 characters) |
| Slug | https://www.m365.fm/learn/course/ai-transformation-leader/why-ai-rollouts-fail/ |
| Main keyword | why AI rollouts fail |
| Search intent | Diagnostic: "Our Copilot or AI rollout is stalling. What usually goes wrong, how do I see it early, and can workplace analytics tell me without spying on people?" Audience: business and IT leaders, program sponsors, HR and works council partners |
| Secondary keywords | why Copilot rollouts fail, AI adoption failure, Copilot adoption stalls, Viva Insights privacy, Copilot Dashboard limits, workplace analytics employees, Viva Insights minimum group size, AI pilot purgatory |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,111 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "why AI rollouts fail enterprise Copilot adoption 2026". Results are a mix of news analysis, vendor blogs and consulting guides.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Computerworld "Why AI assistants still face barriers at scale" (January 26, 2026) | 1,400 | survey numbers (Gallup, PwC, Gartner, 451 Research), names governance, unclear ROI, oversharing and agent sprawl | no diagnosis method, nothing on how to measure without surveillance |
| Whatfix "Microsoft Copilot Adoption: From Enterprise Rollout to Habitual Usage" | 3,000 | adoption stages, in-app guidance angle | vendor pitch for a digital adoption platform; little on privacy or leadership |
| UC Today "AI Pilot Purgatory" | 1,200 | names pilot purgatory and the ROI trap | generic, no Microsoft 365 specifics |
| The Decision Lab "Why Copilot usage plateaus after launch" | 1,800 | behavioral science view of habit loss | no tooling, no limits of telemetry |

**Gaps this article fills:** none of the ranking pages connects the failure patterns to the signals a leader can actually see in Microsoft 365, and none explains what workplace analytics cannot show. This article gives six failure patterns with early warning signals, a diagnostic table, the four views of Viva Insights with their privacy rules (minimum group size, metadata only, de-identification), what the Copilot Dashboard measures and where it misleads, and how to talk to employees and works councils about it. The 90-day rollout plan and the ROI math are left to the linked articles.

---

# Why AI Rollouts Fail: Six Patterns and What Analytics Can Really Show

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Most AI rollouts fail for organizational reasons, not technical ones. Licenses go out without named tasks, data access is messy, leaders don't use the tool in public, nobody owns adoption, and success is measured as activity instead of better work. Workplace analytics such as Viva Insights and the Copilot Dashboard can show group-level usage trends early. They cannot show quality, cause and effect, or what one person does, and by design they shouldn't.

> **Key takeaways**
> - A stalled rollout usually shows the same six patterns: no named tasks, data not ready, no visible leadership, no owner, activity mistaken for value, and fear of being watched.
> - Each pattern leaves a signal you can check in weeks, not quarters.
> - The Copilot Dashboard is available to Microsoft 365 business and enterprise customers without a paid Viva Insights license, with more features from 50 licenses (as of December 2026) [1].
> - Viva Insights uses metadata only, never email or meeting body text, and hides groups smaller than the minimum group size (default five) [2].
> - "Copilot assisted hours" is an estimate based on fixed factors, not measured time saved [1].
> - If employees believe the analytics are surveillance, usage drops. Explain the privacy rules before you show the first chart.

> **About this unit:** This is unit 9 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm for business and IT leaders, with a final test and a certificate from M365.FM. The previous unit covers [data quality and governance](https://www.m365.fm/learn/course/ai-transformation-leader/ai-data-governance/). The next unit shows how to set up an [AI center of excellence with a governed learning center](https://www.m365.fm/learn/course/ai-transformation-leader/ai-center-of-excellence/).

## What "failure" looks like in an AI rollout

An AI rollout rarely fails loudly. Nothing crashes. Licenses are assigned, the launch email went out, a few enthusiasts post prompts in a Teams channel. Three months later the numbers look flat and nobody can say whether the money was well spent.

The first video in this unit puts it in one line: deployment is not adoption, and the product is behavior change. Adoption happens when a specific person does a specific task in a new way because it is faster, safer or clearer. If you cannot name that person and that task, you are running a rollout on hope.

The wider market shows the same pattern. Computerworld summarized several surveys in January 2026: a Gallup poll found 18% of US workers use AI tools weekly and 8% daily, and a Gartner audience poll found most attendees were still in pilots or had rolled Copilot out to less than 20% of employees [8]. The reasons Gartner named were security and governance concerns, unclear ROI, staff training needs and oversharing [8].

For a leader, "failure" has three practical forms:

| Form | What you see | Why it matters |
|---|---|---|
| Pilot purgatory | the pilot never ends; each review asks for "one more month" | money is spent but no decision is made |
| Shallow adoption | many people try it once, few return | licenses are paid for unused seats |
| Invisible value | people use it, but nobody can say what improved | the budget renewal fails even if the work got better |

Each form has different causes. That is why "we need more training" is rarely the full answer.

## Why AI rollouts fail: six failure patterns

The video names five failure modes: vague use cases, weak data governance, no change engine, licenses without telemetry, and missing skills. For leaders, two more points matter: who owns the outcome, and whether employees trust the measurement. Here is a version that adds ownership and trust and folds skills into the first pattern. Skills themselves are covered in the unit on [upskilling and hidden costs](https://www.m365.fm/learn/course/ai-transformation-leader/ai-upskilling-hidden-costs/).

### 1. Licenses without named tasks

The rollout starts with "everyone in finance gets Copilot" instead of "the AP team drafts supplier replies with Copilot and checks them against the contract." Generic prompts give generic answers. People try "summarize this," get something bland, and quietly stop.

The fix starts before any license is assigned: name three to five recurring tasks per role and write down what "better" means for each. The unit on [personas and use cases](https://www.m365.fm/learn/course/ai-transformation-leader/ai-personas-use-cases/) shows how to do this.

**Early signal:** high first-week activity, then a steep drop in returning users after two to three weeks.

### 2. Data that is not ready

Copilot answers from what a user can already access. If permissions are too broad, it surfaces content people should not see. If content is old, duplicated or badly named, answers get worse and trust drops. Oversharing is one of the barriers Gartner named directly [8].

Leaders often see this second-hand: a security team asks to pause the rollout, or users report "Copilot found the wrong version again." The previous two units on [information architecture](https://www.m365.fm/learn/course/ai-transformation-leader/ai-knowledge-management-strategy/) and [data governance](https://www.m365.fm/learn/course/ai-transformation-leader/ai-data-governance/) cover the fixes.

**Early signal:** support tickets or Teams posts about wrong, outdated or sensitive results; a rollout paused by security.

### 3. No visible leadership

The video describes leaders as an "emotional thermostat." If the message is fear of mistakes, usage drops. If leaders show unfinished drafts made with Copilot and talk about what worked and what didn't, people get permission to try. The video's example of a VP who demoed her real meeting preparation in front of her team is an anecdote without a published source, but the mechanism is well known: people copy what their managers do, not what the launch memo says.

**Early signal:** leaders have licenses but low or no usage in the dashboard's leader groups; no leader has shown real work with AI in a team meeting.

### 4. Nobody owns the outcome

IT owns the licenses. HR owns training. Security owns the risk. Nobody owns "the sales team writes proposals 30% faster." Without one accountable owner per use case, problems fall between teams and the pilot drifts.

**Early signal:** steering meetings that review license counts but not business outcomes; open issues without a named person.

### 5. Activity mistaken for value

Dashboards count actions: prompts sent, summaries generated, meetings recapped. Those numbers rise easily and say little about whether work got better. Leaders who report "assisted hours" as savings set themselves up for a hard budget conversation later. The article [Is Microsoft Copilot worth it?](https://www.m365.fm/learn/course/copilot-productivity-professional/is-microsoft-copilot-worth-it/) covers the ROI math, and unit 3 covers [the Copilot business case](https://www.m365.fm/learn/course/ai-transformation-leader/copilot-roi-business-case/).

**Early signal:** the only success metric in the steering deck comes from a tool's activity counter.

### 6. Fear of being watched

This is the pattern most rollouts miss. When employees hear "we measure Copilot usage," many assume their manager is checking on them. Some stop experimenting. Others use AI only in private tools. Either way, the official numbers look worse and the risk gets bigger.

The second video in this unit, on Viva Insights, opens with exactly this question: is your manager actually watching you? The answer, explained below, is mostly no, but only if you configure and explain it properly.

**Early signal:** questions in town halls about monitoring; works council or HR asking for a data protection review after launch instead of before; usage of unsanctioned AI tools going up.

## A diagnostic table for stalled rollouts

Use this table in your next steering meeting. Each row takes less than an hour to check.

| Question | Where to look | Healthy | Warning |
|---|---|---|---|
| Can each pilot group name its 3 to 5 tasks? | ask the group lead | written, with an owner per task | "use it for everything" |
| Do people come back after week three? | Copilot Dashboard, adoption trend [1] | returning users stable or rising | sharp drop after launch week |
| Are leaders using it? | Copilot Dashboard, filtered by leader group if the group is large enough [1] | at or above team average | leaders below their teams |
| Are there data complaints? | service desk, champion channel | few, handled within a week | repeated "wrong file" or "I shouldn't see this" |
| Who owns each use case? | steering list | one named person each | shared or blank |
| What is the success metric? | steering deck | a business measure (cycle time, rework, quality score) | prompts or assisted hours only |
| Do employees trust the measurement? | pulse survey, works council | privacy explained before launch | rumors, opt-out requests |

Two rows depend on workplace analytics. Before you rely on them, you need to know what those tools can and cannot see.

## Workplace analytics in Microsoft 365: the four views

Viva Insights takes signals from email, meetings, chats and calls and turns them into views for different people. The video explains it as one pile of data with four lenses on top. Each lens belongs to a different person, and each higher lens shows less about individuals and more about groups.

| View | Who sees it | What it shows | License (as of December 2026) |
|---|---|---|---|
| Personal insights | only the employee | own meeting load, focus time, breaks | basic features with many Microsoft 365 and Office 365 plans; more with a Viva Insights subscription [5] |
| Team insights | a manager about their own habits and team patterns | team meeting habits, shared plans, 1:1 time, quiet hours impact; no individual habits of team members [4] | premium Viva Insights subscription plus direct reports [4] |
| Organization insights | leaders, aggregated | trends across groups, filtered by minimum group size [2] | Viva Insights add-on (at least 50 licenses) or Copilot licenses [5] |
| Advanced analysis | Insights Analysts | custom queries on de-identified, aggregated data [2] | Viva Insights add-on or Copilot licenses [5] |

The Copilot Dashboard sits on top of the same platform. It has its own access rules, covered in the next section.

A few points matter for leaders:

- **Personal insights are private.** Only the employee sees them. Neither the manager nor IT can open them. The video stresses this, and it is the strongest argument when employees ask whether they are being watched.
- **Team insights are about the manager.** Microsoft's documentation says team insights don't show individual team members' personal collaboration habits and are generated from the manager's own account activity [4].
- **Roles are separated.** The Insights Administrator manages organizational data and privacy settings. The Insights Analyst runs advanced analysis, and query activity is logged [2].

## What the analytics can show

Used well, workplace analytics answer group-level questions that are otherwise hard to answer.

**Adoption over time by group.** The Copilot Dashboard covers readiness, adoption, impact and sentiment [1]. You can see whether a department's usage holds after launch week, whether a pilot group differs from a comparison group, and which apps people use Copilot in.

**Where the license is not used.** The Microsoft 365 Copilot usage report in the admin center shows license and activity data. By default, all admin center reports hide user names, group names and site names; a Global Administrator can change that under Settings > Org Settings > Services > Reports, and that change is logged in the Purview audit log [6].

**Collaboration load.** Organization insights can show meeting hours, after-hours work and focus time by group. If a team's meeting load stays at 25 hours a week, it is unlikely to find time to learn a new way of working. That is a useful finding for a leader even if it says nothing about Copilot.

**Sentiment, if you ask.** With 50 or more Copilot licenses, the dashboard adds survey-based sentiment, among other features [1]. Survey results appear only when enough people answer to meet the minimum group size [1].

**Agent usage.** From 50 licenses, the dashboard also adds agent insights and benchmarks (as of December 2026) [1]. This becomes important once teams start building agents, the topic of [agent sprawl](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/) later in this course.

## What the analytics cannot show

This is the part most dashboards don't explain, and the part that decides whether you make good decisions with them.

### They cannot show quality

The dashboard counts that a draft was created. It does not know whether the draft was good, whether the user threw it away, or whether a customer was happier. No metadata can tell you that. You need a business measure from the process itself: rework rate, cycle time, error rate, customer score.

### They cannot prove cause and effect

Microsoft says this directly: Copilot isn't solely responsible for changes in metrics; seasonality, role shifts and organizational changes also affect results [1]. If meeting hours drop in December, that is probably the holidays, not Copilot. Use a comparison group and a baseline, and read trends over several months.

### "Assisted hours" is an estimate, not time saved

Copilot assisted hours multiply the number of actions by fixed factors from Microsoft research: 6 minutes per search or summary action, 6 minutes per creation action, and the full meeting length for each meeting summary [1]. The default hourly rate for "assisted value" is $72, based on US Bureau of Labor Statistics data, and changes to the rate are not saved [1]. Microsoft calls these broad approximations [1]. Report them as an activity indicator, never as savings.

### They have blind spots in the data

- Metrics count only actively licensed users; history can change when licenses move [1].
- Copilot Chat metrics exclude the free Copilot Chat used by people without a license [1].
- Some metrics need optional diagnostic data to be turned on [1].
- Data covers the previous 28 days with up to six days of delay, and new users can take up to seven days to appear [1].
- A known issue undercounted "Generate email draft" and "Summarize email thread" from June 1, 2025 to February 18, 2026 [1]. If your baseline falls in that window, your "growth" may partly be a data fix.
- Work done outside Microsoft 365, in other AI tools or on paper, is invisible.

### They cannot (and should not) show individuals

Viva Insights is built so that higher levels see less about individuals. Results are not shown for groups under five people by default, and the Insights Administrator can raise that threshold but not set it below five [2][3]. Additional techniques hide results where "almost all" or "almost none" of a group fit a profile, and differential privacy adds noise so individual results can't be discerned [2]. Microsoft's privacy guidance names profiling and automated decisions about employees as higher-risk uses and says the product is designed to support human decisions, not to automate them [2].

One nuance leaders must know: end-user opt-out does not apply to Copilot usage data, which remains available at row level to analysts [3]. That data is de-identified, but it exists. Say so openly rather than letting someone discover it later.

### They do not read content

Viva Insights uses metadata such as sender, recipient, date, subject line and meeting duration. Attachments and the body text of emails and meetings are never used [2]. Admins can also suppress sensitive keywords in subject lines [3].

## Trust: how to explain analytics to employees

The video ends with the question of whether Viva Insights deserves your trust. For a leader, the better question is whether your employees will trust how you use it. Here is a short checklist.

1. **Decide the purpose first.** Microsoft's guidance is to define a clear analysis purpose and scope and to use the least sensitive data that meets the goal [2]. "Find out which pilot groups need more support" is a purpose. "See who is not using Copilot" is not one you want to defend.
2. **Do the data protection work before launch.** Microsoft recommends a data protection impact assessment where processing could create high risk, and consulting HR, legal and [works councils](https://www.m365.fm/entity/works-council/), especially in the EU [2]. In Germany, this usually means a works council agreement before the first report, not after.
3. **Raise the minimum group size if needed.** Five is the floor [3]. Many organizations choose ten or more for leader reports. The Copilot Dashboard follows your organization's minimum group size [1].
4. **Keep the admin reports concealed.** Leave user names hidden in admin center reports unless there is a documented reason, and know that unhiding them is logged [6].
5. **Publish a one-page explainer.** What is collected (metadata), what is not (content), who sees what, the group size threshold, and the purpose. Put it where people look for Copilot help, for example in the learning center from the [next unit](https://www.m365.fm/learn/course/ai-transformation-leader/ai-center-of-excellence/).
6. **Never use usage data in performance reviews.** Microsoft's adoption guidance says tracking evidence should inform license and enablement decisions "without evaluating individuals" [7]. Make that a written rule.

## Worked example: a sales rollout that stalled (illustrative)

The figures below are invented to show the method.

A manufacturer assigns 400 Copilot licenses: 250 in sales, 150 in finance. After 60 days the CFO asks whether to renew.

**What the steering deck shows.** Copilot assisted hours of 2,100 per month, valued at $151,200 with the default rate. Prompt counts are rising. The deck recommends renewal.

**What the diagnostic table shows.**

| Check | Finding |
|---|---|
| Named tasks | finance has three tasks with owners; sales has "general productivity" |
| Returning users | finance stable; sales drops by half after week three |
| Leaders | finance director demos month-end commentary drafts each Friday; sales leaders have low usage |
| Data complaints | sales reports outdated price lists in answers; three old SharePoint sites hold copies |
| Owner | finance: controller; sales: nobody |
| Success metric | finance tracks days to close; sales has none |
| Trust | sales team asked in a town hall whether "Copilot scores" will be used in reviews |

**Reading it.** The assisted hours are almost all from finance and from meeting recaps across both groups. The valuation is an estimate, not money [1]. Finance shows a real signal: month-end commentary is done one day earlier, measured in the close calendar. Sales shows four of the six failure patterns at once.

**Decision.** Renew finance. Pause sales expansion for 60 days. Name a sales owner, define three tasks (proposal first drafts, account briefings, follow-up emails), archive the old price list sites, have the sales director demo one real proposal, and publish the analytics explainer with a promise that usage data is not used in reviews. Recheck after 60 days with a business metric: proposal turnaround time.

The lesson: the dashboard was right about activity and wrong about value. The diagnosis came from asking the six questions, not from a better chart.

## Common mistakes when diagnosing a stalled rollout

- **Blaming training first.** Training fixes skills. It does not fix missing tasks, bad data or a lack of owners.
- **Reading one month of data.** The dashboard window is 28 days with a delay [1]. Look at a trend across at least three windows.
- **Comparing groups that are too small.** If a group is under the minimum size, the dashboard shows nothing [1]. Don't try to work around it with narrow filters.
- **Unhiding names "just to check."** It is logged [6] and it travels fast through the organization.
- **Turning dashboards into league tables.** Ranking departments by prompts rewards activity, not value, and makes people game the number.
- **Ignoring free Copilot Chat.** Unlicensed users can be active in free Copilot Chat, which the dashboard's Copilot Chat metrics exclude [1]. Your "non-users" may be users.
- **Forgetting the known data issue.** Baselines from mid-2025 to February 2026 undercount two email actions [1].

## Limits and licensing as of December 2026

| Item | Status as of December 2026 |
|---|---|
| Copilot Dashboard access | Microsoft 365 or Office 365 business or enterprise subscription with Exchange Online; no paid Viva Insights or Copilot license needed for viewers [1] |
| Dashboard data processing | starts with 50 assigned Viva Insights licenses or 1 assigned Copilot license [1] |
| Advanced dashboard features | agent insights, benchmarks, summaries, trendlines and sentiment from 50 Copilot or Viva Insights licenses [1] |
| Automatic leader access | tenants with at least 2,500 users in Entra ID and a single main reporting line; global admins can disable automatic access [1] |
| Team, organization and advanced insights | Viva Insights add-on with at least 50 licenses, or included for employees with a Copilot license [5]; team insights need a premium subscription and direct reports [4] |
| Minimum group size | default 5, cannot be lower, can be raised [2][3] |
| Data retention | collaboration data up to 27 months, Copilot metrics 13 months [2] |
| Admin center reports | names concealed by default [6] |

Two corrections to the course videos. The Viva Insights video says personal insights and the Copilot Dashboard come with Microsoft 365 while the other views need a paid subscription. That is broadly right, but Microsoft now includes manager, leader and advanced analysis for employees with a Copilot license [5]. The rollout video's "licence sprawl and telemetry" chapter predates the dashboard's agent insights, which now matter for agent rollouts [1].

## FAQ

### Why do AI rollouts fail?

Mostly for organizational reasons: licenses without named tasks, data that isn't ready, no visible leadership, no owner per use case, activity counted as value, and employees who fear monitoring. Technology problems exist, but they rarely decide the outcome on their own.

### Can my manager see my Copilot usage in Viva Insights?

Not as an individual view. Personal insights are visible only to you. Team insights show the manager's own habits and team patterns, not individual habits of team members [4]. Leaders see aggregated groups that meet the minimum group size [2]. Admins can see named usage in admin center reports only if a Global Administrator unhides names, which is logged [6].

### Does Viva Insights read my emails?

No. It uses metadata such as sender, recipient, time, subject line and meeting duration. Attachments and body text of emails and meetings are never used [2].

### Do I need a Viva Insights license for the Copilot Dashboard?

No, not as of December 2026. Viewers don't need a paid Viva Insights or Copilot license, but data processing starts only with at least one assigned Copilot license or 50 Viva Insights licenses, and several features need 50 licenses [1].

### Is "Copilot assisted hours" the same as time saved?

No. It multiplies actions by fixed factors (6 minutes per search, summary or creation action, full meeting length per meeting summary), and Microsoft calls it a broad approximation [1]. Use it as an activity indicator.

### What is the minimum group size in Viva Insights?

Five people by default. Admins can raise it but not lower it below five [2][3]. Groups below the threshold show no data.

### How do I know if our Copilot pilot is stuck in pilot purgatory?

If the pilot has no end date, no business success metric and no named owner per use case, it is stuck. Set a decision date, pick one business measure per task and decide to scale, fix or stop.

## Conclusion and next steps

AI rollouts fail in predictable ways, and most of them are visible early if you know where to look. Check the six patterns: named tasks, data readiness, visible leadership, ownership, value metrics and trust. Use workplace analytics for what they do well, group-level trends over time, and accept what they cannot do: judge quality, prove cause or watch individuals. That last limit is a feature. It is what lets you measure adoption without losing the trust that adoption depends on.

Next steps:

1. Run the diagnostic table in your next steering meeting.
2. Agree on the purpose of analytics, the minimum group size and the "no performance reviews" rule with HR and your works council.
3. Replace assisted hours in your steering deck with one business metric per use case.
4. Continue with the next unit, [AI center of excellence and a governed learning center](https://www.m365.fm/learn/course/ai-transformation-leader/ai-center-of-excellence/), and for a full 90-day plan read the [Copilot rollout plan](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-rollout-learning-center/).

For more background, listen to the episodes [Why Microsoft Copilot adoption rollouts fail](https://www.m365.fm/show/episodes/why-microsoft-copilot-adoption-rollouts-fail/) and [Microsoft Viva Insights](https://www.m365.fm/show/episodes/microsoft-viva-insights/), or read about [Viva Insights](https://www.m365.fm/entity/viva-insights/). All units are on the [AI Transformation Leader course page](https://www.m365.fm/learn/course/ai-transformation-leader/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers (updated November 25, 2026). Microsoft Learn (Viva Insights). https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard (S)
2. Privacy guide for Viva Insights advanced analysis and organization insights (last updated December 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/viva/insights/advanced/privacy/privacy (S)
3. Customize Viva Insights privacy settings (last updated November 20, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/viva/insights/advanced/setup-maint/privacy-settings (S)
4. Team insights in Viva Insights (last updated July 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/viva/insights/org-team-insights/team-insights (S)
5. Environment requirements for Viva Insights (last updated May 12, 2026). Microsoft Learn. https://learn.microsoft.com/viva/insights/personal/overview/plans-environments (S)
6. Microsoft 365 admin center usage reports overview (last updated August 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports (S)
7. Your adoption journey: Copilot for IT admins. Microsoft Adoption. https://adoption.microsoft.com/copilot/it-admins (S)
8. Finnegan, M.: Why AI assistants still face barriers at scale (January 26, 2026). Computerworld. https://www.computerworld.com/article/4119325/why-ai-assistants-still-face-barriers-at-scale.html (S)

# Editorial notes

- Course: AI Transformation Leader (`ai-transformation-leader`), unit 9 "Why AI rollouts fail". Videos: ZazMDzAuFDA (five failure modes, 10-30-60 pilot, 90-day plan, leaders learning in public; VP anecdote has no published source and is labeled as such), 6BDYanmbQdw (Viva Insights four views, privacy, roles, licensing; licensing statement updated with [5]).
- No pre-written source article for this course; researched on Microsoft Learn and with the English video summaries and German transcripts.
- Boundary: the 90-day plan, champions and learning center build are in the live article copilot-rollout-learning-center (linked, not repeated). ROI math is in is-microsoft-copilot-worth-it and unit 3 (linked). Upskilling is unit 4, personas unit 5, change management unit 12.
- Our recommendations, worded as such: six-pattern model (five from the video plus ownership and trust, skills folded into pattern 1), diagnostic table, minimum group size of ten for leader reports, the worked example (fictional).
- Volatile: dashboard licensing and thresholds [1], Viva Insights plan inclusion [5], data retention [2].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summaries (data/video_seo/en.json.gz), German transcripts of both videos and Microsoft Learn pages opened today.
- Verified today: dashboard access, 1 and 50 license thresholds, assisted hours factors (6 minutes, meeting length, $72 default), 28-day window, six-day delay, known undercount June 1, 2025 to February 18, 2026, free Copilot Chat exclusion [1]; metadata only, minimum group size 5, distribution masking, differential privacy, higher-risk uses, retention 27/13 months, DPIA and works council advice [2]; floor of five, opt-out not applying to Copilot usage data, keyword suppression [3]; team insights content and license [4]; plan inclusion for Copilot licenses and 50-license minimum [5]; concealed names default and admin path, audit logging [6]; "without evaluating individuals" [7]; survey figures and Gartner reasons [8].
- Internal links checked in repo data: course page (3x), units 3, 4, 5, 7, 8 (previous), 10 (next), 13; live articles is-microsoft-copilot-worth-it and copilot-rollout-learning-center; episodes why-microsoft-copilot-adoption-rollouts-fail and microsoft-viva-insights (data/show_notes/en.json); entities viva-insights, works-council, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4107.
- No exam codes, no em dashes, no YouTube links.
- Open: the Microsoft Learn privacy settings page [3] states the floor of five but no default; the default of five is taken from [2].

### Round A: fact check 2026-12-04

- Re-opened today: Copilot Dashboard [1] (updated November 25, 2026): viewer access without paid license, 1 Copilot / 50 Viva Insights licenses, 50-license feature list, 2,500-user leader access rule, 6-minute factors, $72 default rate not saved, 28-day window and six-day delay, undercount June 1, 2025 to February 18, 2026, free Copilot Chat exclusion, causality wording: all confirmed. Privacy guide [2]: groups under five not shown, admin can raise threshold, metadata only, 27/13 months retention, DPIA and works councils: confirmed. Plans page [5]: manager, leader and advanced analysis for Copilot-licensed employees, 50-license minimum: confirmed. Admin reports [6]: concealed by default, Global Administrator, path, audit log: confirmed.
- Writer open issue resolved: default minimum group size of five is stated in [2] ("won't show results for groups with fewer than five people"); [3] gives the floor. No text change needed.
- No corrections required. Not re-opened (fetch budget): [3], [4], [7], [8].

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer before the first H2 answers "why AI rollouts fail" directly; no change.
- SEO: meta title 48, description 140 characters; keyword now in an H2 ("Why AI rollouts fail: six failure patterns"); FAQ 7; course page linked 2x plus the conclusion link text; prev (unit 8) and next (unit 10) links correct.
- Expert: no wrong or misleading statements found; boundaries to units 3, 4, 12 hold.
- Word count updated: 4111.
