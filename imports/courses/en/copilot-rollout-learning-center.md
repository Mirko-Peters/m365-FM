# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Rollout Plan: 90 Days and a Learning Center (51 characters) |
| Meta description | A Copilot rollout plan for the first 90 days: five failure modes, champions, leaders who show real work, and a governed learning center on SharePoint. (150 characters) |
| Slug | https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-rollout-learning-center/ |
| Main keyword | Copilot rollout plan |
| Search intent | Practical: "How do we roll out Microsoft 365 Copilot so people actually use it, and how do we keep training current when the product changes every month?" Audience: Copilot program leads, IT and change managers, champions, intranet owners |
| Secondary keywords | Microsoft 365 Copilot rollout, Copilot adoption plan, why Copilot rollouts fail, Copilot champions program, Copilot learning center, Copilot training hub SharePoint, prompt library, agent directory, Copilot adoption phases |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3,928 (`wc -w`, H1 to end of conclusion, after round B) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft 365 Copilot rollout plan 90 days champions training" and "Copilot rollout plan learning center SharePoint adoption hub 2026". Microsoft's own adoption pages rank first. Below them sit partner playbooks and consulting offers.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| adoption.microsoft.com "Your adoption journey: Copilot for IT admins" | link hub | official five phases (Plan, Implement, Adopt, Manage, Improve/Extend), separate Cowork track | mostly links to kits; no timeline, no failure modes, nothing on keeping training current |
| adoption.microsoft.com "Copilot champions" | link hub | champion resources, role charter, 30-day activation sprint | no ratios, no learning center, no metrics beyond "measure champions' impact" |
| techcommunity.microsoft.com FastTrack blog "Move your org from pilot to production" (February 2026) | 300 | plan, build, operate framing; FastTrack pointer | content behind links; no steps, no metrics |
| microsoft.com WorkLab "Our year with Copilot" (February 2024) | 1,500 | Microsoft's own internal lessons: champions, managers, 11 minutes a day, 11 weeks | dated; no plan you can copy; no governance of training content |

**Gaps this article fills:** no ranking page connects a dated rollout plan with a way to keep training current. This article gives five failure modes with countermeasures, a 90-day plan with weekly checks, a champion setup, and a governed learning center: structure, ownership, freshness rules, a single discovery rule against shadow training, and KPIs that use built-in SharePoint page analytics and search reports. It also flags what changed since the course videos (Viva Connections is now the SharePoint app in Teams; learning pathways is community-supported). Measuring ROI is left to the unit 19 article.

---

# Copilot Rollout Plan: 90 Days, Champions and a Governed Learning Center

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** A Copilot rollout plan works when it treats Copilot as a behavior change, not a software install. Start with 3 to 5 named workflows per role, clean up data access, name champions and have leaders show real work with Copilot in public. Run a 90-day pilot along Microsoft's five adoption phases [1]. Then replace static training with a governed learning center on SharePoint that has owners, review dates and one official home for all Copilot guidance.

> **Key takeaways**
> - Deployment is not adoption. Licenses, a launch email and a webinar do not change how people work.
> - Most rollouts stall for five reasons: vague use cases, weak data governance, no change engine, licenses without telemetry, missing skills.
> - Microsoft's adoption journey has five phases: Plan, Implement, Adopt, Manage, Improve/Extend [1]. Cowork has its own track with budgets and spending controls [1].
> - Champions don't need to be AI experts. Microsoft looked for people willing to "test, learn, and be okay with being wrong" [3].
> - Copilot changes monthly. Training content needs owners and review dates, or it goes stale within a quarter.
> - One discovery rule ends shadow training: official Copilot guidance lives in one place; everything else is archived.

> **About this unit:** This is unit 20 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. It is the last unit and turns the course into a rollout plan and a learning center. The previous unit asks [is Microsoft Copilot worth it](https://www.m365.fm/learn/course/copilot-productivity-professional/is-microsoft-copilot-worth-it/) and shows how to measure value. After this unit, take the [final test](https://www.m365.fm/learn/course/copilot-productivity-professional/test/).

## Why Copilot rollouts fail

The first video of this unit opens with a blunt line: your rollout will fail because of people, not technology. Licenses go out, a memo goes out, and three months later little has changed. The video's core idea is simple: deployment is not adoption, and behavior change is the actual product.

Microsoft says the same in its own words. Looking back on its internal rollout, Microsoft called AI adoption "an organizational challenge, not only an IT challenge" [3].

The video names five failure modes. Here they are with what they look like in practice and what to do instead.

| Failure | What it looks like | Countermeasure |
|---|---|---|
| Vague use cases | "Try Copilot and see what it can do" | 3 to 5 named workflows per role, each with a baseline time |
| Weak data governance | A pilot user finds salary data in an answer; the pilot stops | Oversharing review on pilot sites before licenses go out |
| No change engine | Launch email, one webinar, then silence | Champions, office hours, leaders who show real work in public |
| License sprawl without telemetry | Seats assigned by job title, half of them unused | Assign by use case, review usage monthly, reassign |
| Missing skills and workflow fit | People type search terms into Copilot and give up | Training on their own tasks, shared prompts, scheduled tasks |

Two of these need a closer look.

**Vague use cases.** Nobody wakes up wanting to be "more productive in general". They need a first draft of a status email by 10 a.m. The video suggests a "10-30-60" model for pilots: for each role, pick two tasks of about 10 minutes (tighten a paragraph, extract action items), two of about 30 minutes (a customer summary, a meeting agenda) and two of about 60 minutes (a proposal draft, a policy summary). That gives six concrete, weekly scenarios per role. This is the video's own framework, not a Microsoft method, but it is a practical way to avoid "try it and see".

**No change engine.** The video's strongest point is about leaders. If leaders show Copilot use with real work, on screen, including outputs they correct, people get visible permission to try. The video tells a story of a vice president whose live demo turned a stalled rollout around. It is an anecdote without a source, but the principle matches Microsoft's own experience: leaders were encouraged to publicly recognize early adopters, and managers needed their own training before they could support their teams [3].

Further reading: [Microsoft 365 adoption problems: why rollouts stall](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-adoption-problems-why-rollouts-stall-and-what-to-do/) and [Copilot rollout strategy: avoiding the biggest adoption failures](https://www.m365.fm/community/u/mirko-p/blog/copilot-rollout-strategy-avoiding-the-biggest-adoption-failures/).

## Microsoft's five adoption phases

Microsoft's adoption site organizes a Copilot rollout into five phases [1]:

| Phase | Microsoft's label | What it covers [1] |
|---|---|---|
| Plan | "Lay the groundwork" | Technical readiness, a secure data foundation, high-value uses for the first rollout |
| Implement | "Configure and deploy" | Apps, network and tenant, access and security controls, deploy to first users, an enablement kit |
| Adopt | "Support adoption and governance" | Remove technical barriers, collect feedback, manage agent access, identify champions |
| Manage | "Strengthen security and scale" | Data protection, governance, expand Copilot and agent use, a governance kit |
| Improve/Extend | "Track usage and measure value" | Reporting, usage monitoring, future allocation decisions |

A separate Cowork track follows the same five phases. It adds Copilot Credits and an estimator in Plan, "Configure Copilot credits, budgets, and spending controls" in Implement, and a Cowork governance kit with access and spending policies, audit and DLP checks in Manage [1].

The phases are a good checklist. They don't tell you how long each takes or who does what on which day. The 90-day plan below fills that gap.

## A 90-day Copilot rollout plan

The time frames, group sizes and ratios below are our recommendation for a first wave of 50 to 300 users. They map to Microsoft's phases. Adjust them to your size.

### Before day 1: name the people

- **Executive sponsor:** one senior leader who will demo real work with Copilot in week one.
- **Program lead:** owns the plan, the measurements and the learning center.
- **IT and security lead:** licenses, data access, policies.
- **Champions:** about one per 20 pilot users, chosen by managers for curiosity, not technical skill. Microsoft found champions "don't need to be AI experts" [3]. Microsoft's champion page recommends a role charter to "define the role and set clear boundaries and expectations" [2].

### Days 1 to 30: Plan and Implement

- [ ] Pick two or three pilot roles. For each, define 3 to 5 workflows (or six with the 10-30-60 model) and time 10 real cases as a baseline. Unit 19 explains the measurement method.
- [ ] Run an oversharing review on the sites the pilot users can reach. The unit 10 article on [business data and permissions](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-business-data-permissions/) shows the tools.
- [ ] Decide the privacy settings, such as web search and memory, before licenses go out. See [privacy and memory](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-privacy-and-memory/).
- [ ] Assign licenses to 20 to 50 people chosen by use case, not hierarchy. Our post [how to choose users and sites for a safe Copilot pilot](https://www.m365.fm/community/u/mirko-p/blog/copilot-pilot-group-users-and-sites/) helps with the selection.
- [ ] Publish a one-page usage policy: what Copilot is for, what to check, what never to paste.
- [ ] Open a Teams channel for questions and set a weekly office hour.
- [ ] Week one: the executive sponsor shows one real task done with Copilot, on screen, including the edits.

### Days 31 to 60: Adopt

- [ ] Hands-on sessions with the participants' own files and tasks, not demo content.
- [ ] Each participant saves two prompts that worked and shares them with the team.
- [ ] Each participant sets up one scheduled task for a recurring prompt (see [automate reports with Copilot](https://www.m365.fm/learn/course/copilot-productivity-professional/automate-reports-with-copilot/)).
- [ ] Build one team agent for the most frequent question type (see [build your first Copilot agent](https://www.m365.fm/learn/course/copilot-productivity-professional/build-your-first-copilot-agent/)).
- [ ] Day 45: check active users, returning users and usage levels in the Copilot Dashboard [4] and the admin center usage report [5]. Talk to people who stopped.
- [ ] Launch the first version of the learning center (see below).

### Days 61 to 90: Manage and Improve

- [ ] Measure the pilot workflows again: time per case, quality, outcome.
- [ ] Decide per role: expand, hold or change the use case.
- [ ] Reassign unused licenses to people with clear workflows.
- [ ] Put agent governance in place before agents spread: owners, inventory, review rhythm (see [control Copilot agents and their risks](https://www.m365.fm/learn/course/copilot-productivity-professional/control-copilot-agents-risks/)).
- [ ] Plan the second wave, including Cowork for one multi-step process with a spending policy [1].
- [ ] Report to leadership with real numbers and named examples.

### A weekly rhythm that keeps it alive

The first video recommends a fixed weekly cadence. A simple version:

| Day | Ritual | Time |
|---|---|---|
| Monday | One "win of the week" posted in the Copilot channel, with the prompt | 5 minutes |
| Wednesday | Office hour with a champion, bring your own task | 30 minutes |
| Friday | One new or updated prompt in the shared library | 10 minutes |

Consistency matters more than show. Microsoft's own research found that saving 11 minutes a day was enough for people to see value, and that most users saw improvements after about 11 weeks [3]. That is roughly the length of this plan. Expect the effect to build slowly, not on day one.

## Champions: what they do and what they don't

Champions are the change engine. Microsoft's champion resources include a kick-off email template, a 30-day Copilot Activation Sprint, a prompt-a-thon toolkit and guidance to measure champions' impact [2]. For communities, Microsoft suggests Viva Engage for enterprises and Teams or similar tools for small and medium businesses [2].

**What champions do:**

- Run office hours and help colleagues with their own tasks.
- Collect prompts that work and submit them to the library.
- Report what confuses people, so the learning center gets the right pages.
- Share small wins in the team channel.

**What champions don't do:**

- Replace the help desk for license or access problems.
- Decide data policy or approve agents. That stays with IT and compliance.
- Work without time. Give them a few hours a month, written into their role.

See also [inside Microsoft's scale organization driving adoption and champions](https://www.m365.fm/community/u/mirko-p/blog/inside-microsofts-scale-organization-driving-m365-adoption-and-champions/).

## Why static Copilot training fails

The two learning center videos start from the same observation: Copilot changes all the time, and slide decks don't. A training deck from spring describes buttons that moved by summer. People then learn from whatever they find: an old PDF in a chat, a wiki page called "Ultimate Copilot Guide v7 final", a colleague's OneNote. The videos call this "shadow training".

Shadow training causes three problems:

1. **Contradictions.** Search returns three different answers to "how do I share a prompt".
2. **Risk.** Old guidance may recommend things your policy no longer allows.
3. **Tickets.** The same four questions reach the help desk every week: Where do I start? Which Copilot is this? Is it safe to use with this data? Why did it answer that?

The fix is not more training sessions. It is one place where current answers live, with someone responsible for each page.

## A governed Copilot learning center

A governed learning center is a SharePoint site, surfaced in Teams, that is run like a product: it has owners, review dates, a change log and KPIs.

### Building blocks as of December 2026

- **SharePoint communication site or home site.** The learning center itself. A plain communication site is enough to start. A [SharePoint home site](https://www.m365.fm/entity/sharepoint-home-site/) acts as a landing experience and "the gateway to other portals in your organization's intranet" [6].
- **SharePoint app in Teams (formerly Viva Connections).** Brings the site into Teams on desktop and mobile; its dashboard uses cards and can link to training materials [6]. As of December 2026, users with Microsoft 365 E, F or A licenses can create and use one such experience; two or more need Viva licensing [6].
- **Copilot Prompt Gallery.** Built into Copilot and Copilot Chat. Users can save prompts and share them with a team, and admins can report on saved and shared prompts [9].
- **A SharePoint agent.** Create an agent from the learning center's pages library so people can ask "how do I" questions in natural language. You need edit permissions on the site and a Copilot license or pay-as-you-go billing for SharePoint agents, and the agent answers only from content the user can already open [10].
- **Optional: SharePoint Framework web parts and PnP Modern Search.** The videos build the center with custom SPFx web parts and [PnP Modern Search](https://www.m365.fm/entity/pnp-modern-search/), a community project with search box, results, filters and verticals web parts [11]. It gives you faceted search across the center. You don't need it on day one.
- **Optional: Microsoft 365 learning pathways.** A customizable SharePoint training site with playlists [8]. Note: since December 1, 2025, it is fully community-supported and not covered by Microsoft support contracts [8].

**About the videos:** both learning center videos say "Viva Connections". In Microsoft's documentation it is now the SharePoint app in Teams, "formerly Viva Connections" [6]. The architecture idea is unchanged.

### Structure: four areas

| Area | Content | Owner |
|---|---|---|
| Learn | Short how-to pages per task and role, each with a "last reviewed" date | Champions per department |
| Apply | Prompt library by role, agent directory of approved agents with owners | Copilot program lead |
| Govern | Usage policy, data boundaries in plain language, approved connectors, how to request an agent | IT and compliance |
| News | What changed this month, linked to the updated pages | Program lead |

The videos stress one detail in the Govern area: show the data rules at the top of relevant pages, in plain language and with examples. "Don't paste customer personal data into a prompt" with an example helps more than a policy code.

### Ownership and freshness rules

These rules are our recommendation, based on the ideas in the videos:

- **Every page has an owner and a deputy.** Names on the page.
- **Every page has a review date.** Default: 90 days. Pages about fast-moving features: 30 days.
- **Freshness badge.** Green when reviewed within the period, amber within 30 days of the date, red after it. A simple page property is enough.
- **Telemetry drives cleanup.** Pages with few views get merged or retired. Searches with no results trigger new pages.
- **A change log.** One dated, short page: what changed in Copilot this month and which pages were updated.

### The discovery rule against shadow training

Publish one rule: **official Copilot guidance lives in the learning center. Other copies are archived.** Then make it real:

- Set the default help link in your Copilot channel and in Teams to the learning center.
- Ask champions to replace links to old decks with links to the center.
- Archive or label old training files you find.
- Add a "suggest a change" button so people improve the center instead of starting their own guide. Name contributors in the change log.

The video's point is that central does not mean closed. When people know where the standard lives, they contribute to it instead of writing their own.

## Learning center KPIs that SharePoint already gives you

You don't need a custom analytics build to start. SharePoint has two built-in sources.

**Page analytics.** Page owners and site members select **Analytics** at the top of a page to see unique viewers, total views, average time spent per user and traffic over time [7]. Most data can be filtered by 7, 30 or 90 days; some views such as hourly or 365-day data need a Viva license [7].

**Search usage reports.** Site collection admins find them under **Site settings > Site collection administration > Microsoft Search > Configure search settings > Insights** [12]. Three reports matter for a learning center [12]:

- **Top queries:** the most popular searches.
- **Abandoned queries:** popular searches with low click-through.
- **No results queries:** popular searches that returned nothing.

**KPI set (our recommendation)**

| KPI | Source | Why it matters |
|---|---|---|
| Share of pages past their review date | Page properties | Shows whether content is current |
| Copilot "how do I" tickets per month | Help desk | Should fall as the center matures |
| No results and abandoned queries | Search usage reports [12] | Shows missing or badly named pages |
| Unique viewers of the top 10 pages | Page analytics [7] | Shows whether people find the center |
| Approved agents with a named owner | Agent directory | Shows governance health |
| Prompts shared with teams | Prompt Gallery reporting [9] | Shows whether the library is used |

The second learning center video sets targets such as 30 to 40% ticket reduction within 60 to 90 days, 70% of questions answered within three clicks and stale content under 10% by month two. Those are the video's own goals, not measured benchmarks. Set your own after the first month of data.

## Worked example: a 200-person pilot (illustrative)

A professional services firm rolls out Copilot to 200 people in three roles: consultants, project managers and assistants. The organization and figures are illustrative.

**Days 1 to 30.** The program lead and champions (10 people, one per 20 users) define six workflows per role. Consultants: meeting follow-up email (10 minutes), client status summary (30), first proposal draft (60). IT runs an oversharing review on 40 project sites and restricts two old finance sites. The managing partner shows, in the first all-hands, how she prepared a client meeting with Copilot, including two corrections she had to make.

**Days 31 to 60.** Each participant shares two prompts. The learning center launches with 25 pages, a prompt library by role and an agent directory with one agent: a "how do I" agent built on the center's own pages. The day-45 dashboard check shows many novice users among assistants [4]. Interviews show why: their main task, travel booking, runs in a system Copilot cannot reach. The program lead moves the assistant group to a different workflow: drafting meeting minutes.

**Days 61 to 90.** Search reports show "share prompt with client" as a top no-results query [12]. A champion writes a page explaining that prompts are shared with internal teams, not clients [9]. Consultants and project managers show clear time savings in their measured workflows; assistants hold. Leadership approves a second wave of 150 users and one Cowork pilot with a spending limit [1].

## Common mistakes in a Copilot rollout

| Mistake | Why it hurts | Better |
|---|---|---|
| Waiting for perfect governance before any pilot | Months pass, nobody learns | Start with a scoped pilot on reviewed sites while cleanup continues |
| Licenses by hierarchy | Seats go to people without suitable workflows | Assign by use case, reassign monthly |
| Training on demo content | Nobody transfers it to real work | Train on participants' own files and tasks |
| Leaders "support" Copilot on a slide | No visible permission to experiment | Leaders show real work, including corrections |
| Champions without time | Program dies after the launch buzz | Hours written into their role |
| Training as a one-off event | Content stale within a quarter | Learning center with owners and review dates |
| Several unofficial guides | Contradictions, tickets, risk | One discovery rule; archive the rest |
| Building custom web parts first | Months of work before the first page | Start with a communication site; add PnP Modern Search later |

## Limits as of December 2026

- **Microsoft's adoption phases are guidance, not a timeline.** The 90-day plan, group sizes and champion ratio are our recommendation [1].
- **SharePoint app in Teams:** one experience per tenant with E, F or A licenses; more need Viva licensing [6].
- **Page analytics:** some time ranges and metrics need a Viva license [7].
- **Learning pathways:** community-supported since December 1, 2025, no Microsoft support [8].
- **PnP Modern Search:** a community project; plan for your own maintenance [11].
- **SharePoint agents:** need a Copilot license or pay-as-you-go billing and edit rights on the site [10].

## FAQ

### How do you roll out Microsoft 365 Copilot?

Follow Microsoft's five phases: Plan, Implement, Adopt, Manage, Improve/Extend [1]. In practice: name 3 to 5 workflows per role, review data access, assign licenses by use case to a pilot group, name champions, have leaders show real work, then measure after 90 days and decide per team.

### Why do Copilot rollouts fail?

Usually because of people and process, not technology: vague use cases, weak data governance, no change engine, licenses without usage tracking and missing skills. Microsoft calls AI adoption "an organizational challenge, not only an IT challenge" [3].

### How long does Copilot adoption take?

Plan for at least one quarter. Microsoft reported in 2024 that most of its users saw improvements after about 11 weeks [3]. A 90-day pilot gives you enough data to decide.

### How many Copilot champions do we need?

Microsoft gives no ratio [2]. We recommend about one champion per 20 pilot users, chosen for curiosity rather than technical skill, with a role charter and a few hours a month.

### What is a Copilot learning center?

A SharePoint site, surfaced in Teams, that holds all official Copilot guidance: how-to pages, a prompt library, an agent directory and the usage policy. Each page has an owner and a review date, so content stays current.

### How do we stop shadow training on Copilot?

Publish one discovery rule: official guidance lives in the learning center and other copies are archived. Point the default help links there and give people an easy way to suggest changes.

### Can a SharePoint agent answer Copilot questions from our learning center?

Yes. Create an agent from the center's pages library; it answers only from content the user can already access [10]. You need edit permissions on the site and a Copilot license or pay-as-you-go billing [10].

## Conclusion and next steps

A Copilot rollout succeeds when people change how they do specific tasks, and keep doing it after the launch buzz. That takes named workflows, clean data access, champions with time, leaders who show their own work and a learning center that stays current. Technology is the easy part.

**Your next steps:**

- [ ] Name your sponsor, program lead, IT lead and champions
- [ ] Pick 3 to 5 workflows per pilot role and time the baseline
- [ ] Create a communication site with the four areas: Learn, Apply, Govern, News
- [ ] Give every page an owner and a review date
- [ ] Publish the discovery rule and point help links to the center
- [ ] Check search usage reports and page analytics after 30 days [7][12]

This is the last unit of the course. Review how to measure the result in the unit 19 article, [is Microsoft Copilot worth it](https://www.m365.fm/learn/course/copilot-productivity-professional/is-microsoft-copilot-worth-it/), then take the [final test](https://www.m365.fm/learn/course/copilot-productivity-professional/test/) to earn your M365.FM certificate. All videos stay on the **[Copilot Productivity Professional course page](https://www.m365.fm/learn/course/copilot-productivity-professional/)**.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Your adoption journey: Copilot for IT admins (Copilot and Cowork tracks). Microsoft Adoption. https://adoption.microsoft.com/copilot/it-admins (S)
2. Your adoption journey: Copilot champions. Microsoft Adoption. https://adoption.microsoft.com/copilot/champions (S)
3. Our year with Copilot: what Microsoft has learned about AI at work (February 27, 2024). Microsoft WorkLab. https://microsoft.com/en-us/worklab/our-year-with-copilot-what-microsoft-has-learned-about-ai-at-work (S)
4. Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers (updated November 25, 2026). Microsoft Learn (Viva Insights). https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard (S)
5. Microsoft 365 Copilot usage report (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage (S)
6. Overview of the SharePoint app in Teams, formerly Viva Connections (last updated September 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/viva/connections/viva-connections-overview (S)
7. View usage data for SharePoint pages and news. Microsoft Support. https://support.microsoft.com/en-us/SharePoint/sites-pages/view-usage-data-for-sharepoint-pages-and-news (S)
8. Microsoft 365 learning pathways (last updated October 8, 2025). Microsoft Learn. https://learn.microsoft.com/office365/customlearning (S)
9. Copilot Prompt Gallery (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-prompt-gallery (S)
10. Create an agent in SharePoint. Microsoft Support. https://support.microsoft.com/en-us/sharepoint/copilot-in-sharepoint/create-an-agent-in-sharepoint (S)
11. PnP Modern Search (v4) documentation, scenarios. Microsoft 365 & Power Platform Community (PnP). https://microsoft-search.github.io/pnp-modern-search/scenarios/ (S); and Holland, W.: Using the PnP Modern Search web parts (May 27, 2021). PnP Community Blog. https://pnp.github.io/blog/post/using-the-pnp-modern-search-web-parts (S)
12. View search usage reports for modern sites (page shows last updated November 28, 2022; metadata 2026). Microsoft Learn. https://learn.microsoft.com/en-nz/sharePoint/view-search-usage-reports-modern-sites (S)

# Editorial notes

- Course: Copilot Productivity Professional (`copilot-productivity-professional`), unit 20 "Rollout and learning center" (last unit). Videos: ZazMDzAuFDA (five failure modes, 10-30-60 pilot model, C4 prompting, 90-day plan; the 1,200-license VP anecdote has no source and is labeled as such; "Copilot Studio micro-copilots" for simple role agents would today usually start in Agent Builder, see unit 12), judxzhunRio and rec7hLyITmU (governed learning center with SharePoint hub, SPFx, PnP Modern Search, Viva Connections; "Viva Connections" flagged as now "SharePoint app in Teams" [6]; KPI targets 30 to 40% ticket deflection, 70% in three clicks, stale content under 10% labeled as the video's goals).
- Boundary to unit 19: measurement only linked; no break-even math here. Boundary to units 10, 17, 18: oversharing, privacy and agent governance only linked.
- Our recommendations, worded as such: 90-day plan, group sizes, one champion per 20 users, weekly rhythm, freshness rules, KPI set. Microsoft gives no champion ratio [2].
- Worked example: fictional firm, figures illustrative.
- Volatile: SharePoint app in Teams licensing [6], page analytics license limits [7], learning pathways support status [8], Prompt Gallery features [9], SharePoint agent requirements [10].
- Note: [10] says created agents are found in the "Plugin store", which looks outdated on Microsoft's side; not used in the text.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 20 section of the big guide `microsoft-365-copilot-agents.md`, the English video summaries and the German transcripts of all three videos.
- Re-verified online today: five phases and Cowork track wording [1]; champion resources and role charter quote [2]; WorkLab quotes and figures (11 minutes, 11 weeks, champions, managers, leaders) [3]; dashboard metrics [4]; usage report [5]. New against the big guide: [2], [3], [5] to [12].
- Competitors fetched: FastTrack blog (February 2026), Microsoft adoption pages, WorkLab.
- Internal links checked in repo data: course page (3x), units 10, 12, 14, 17, 18, 19 (previous); blog posts microsoft-365-adoption-problems-why-rollouts-stall-and-what-to-do (data/blog_i18n/status.json), copilot-rollout-strategy-avoiding-the-biggest-adoption-failures, copilot-pilot-group-users-and-sites, inside-microsofts-scale-organization-driving-m365-adoption-and-champions (data/sidebar_related.json); entities sharepoint-home-site, pnp-modern-search, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 3909.
- No exam codes, no em dashes, no YouTube links.
- Open: no next unit (last unit of the course); [12] shows an old "last updated" date in the page footer.

### Round A: fact check 2026-12-04

- Re-opened [1], [6], [8]. Confirmed: five phases with labels "Lay the groundwork", "Configure and deploy", "Support adoption and governance", "Strengthen security and scale", "Track usage and measure value", enablement kit (Implement), Identify your Champions (Adopt), governance kit (Manage), Cowork track wording [1]; "The SharePoint app in Teams, formerly Viva Connections", one experience with E, F or A licenses, two or more need Viva Suite or Viva Communications and Communities for every user, home site "gateway" quote, cards for training materials [6]; learning pathways fully community-supported from December 1, 2025, not covered by Microsoft support contracts [8].
- No corrections needed. Consistent with unit 19 on phases and the WorkLab figures (11 minutes, 11 weeks).

### Round B: critic/SEO/expert 2026-12-04

- Added the "Updated / Reading time" line; About box aligned ("unit 20 of 20", prev 19) and now links the final test (`/test/`) as the next step; the conclusion links the final test directly and keeps the course page link.
- Naming: "scheduled prompt" changed to "scheduled task" to match unit 14 (Microsoft's rename).
- Meta title 51, description 150; FAQ 7; course page linked 2x.
- Word count (`wc -w`, H1 to end of conclusion): 3928.
