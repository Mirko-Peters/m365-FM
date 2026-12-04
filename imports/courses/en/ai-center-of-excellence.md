# SEO metadata

| Field | Value |
|---|---|
| Meta title | AI Center of Excellence With a Governed Learning Center (54 characters) |
| Meta description | How to set up an AI center of excellence for Microsoft 365: roles, intake, a governed learning center, Viva Learning and Copilot Academy, and KPIs. (148 characters) |
| Slug | https://www.m365.fm/learn/course/ai-transformation-leader/ai-center-of-excellence/ |
| Main keyword | AI center of excellence |
| Search intent | Practical for leaders: "How do we set up an AI center of excellence that actually helps people use Copilot and agents, and how do we keep learning content current and governed?" Audience: business and IT leaders, AI program leads, HR and learning leads |
| Secondary keywords | AI CoE, Copilot center of excellence, AI CoE roles, Copilot learning center, Viva Learning Copilot Academy, Viva Learning licensing, AI skilling program, governed learning hub |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,331 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "AI center of excellence Cloud Adoption Framework Microsoft Learn". Microsoft's own pages dominate the results.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Microsoft Learn, Cloud Adoption Framework "Establish an AI Center of Excellence" (April 2026) | 1,500 | official roles, responsibilities, centralized to advisory model, KPIs | written for Azure AI and model work; nothing on Microsoft 365 Copilot learning, Viva Learning or training content governance |
| Microsoft Learn training module "Introduction to the AI Center of Excellence" | 2,500 | skilling by audience, approaches beyond formal training | generic; no tooling, no budget or licensing view |
| Microsoft Inside Track "How Microsoft Digital is responding with an AI Center of Excellence" | 1,800 | real example with four pillars (strategy, architecture, roadmap, culture) | undated, no templates, internal context only |
| Partner offers on Microsoft Marketplace | short | workshops and envisioning | sales pages, no method |

**Gaps this article fills:** the top results explain what an AI CoE is but not how it runs day to day in a Microsoft 365 organization. This article connects the CoE operating model to the one service users actually meet: a governed learning center. It covers roles with a responsibility table, an intake process, what the learning center must contain and who owns it, Viva Learning and Copilot Academy with current licensing, role-based learning paths, KPIs and a worked example. The SharePoint build of the learning center is left to the linked rollout article.

---

# AI Center of Excellence: How to Run a Governed Learning Center for Copilot and Agents

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** An AI center of excellence (AI CoE) is a small, cross-functional team that sets AI strategy, standards and priorities, builds skills and measures results [1]. In a Microsoft 365 organization, its most visible product is a governed learning center: one official place for Copilot and agent guidance, with owners and review dates, connected to Viva Learning and Microsoft's free Copilot Academy [4]. Start centralized, then move to an advisory model once governance is part of daily operations [1].

> **Key takeaways**
> - Microsoft recommends a centralized AI CoE early in AI adoption, integrated into an existing cloud CoE if you have one [1].
> - The CoE needs an executive sponsor with budget, one accountable leader and a mixed team of business and technical people [1].
> - Training fails when it is a one-off event. A governed learning center treats training as a service with owners, review dates and one discovery rule.
> - Copilot Academy in Viva Learning is available to all Microsoft 365 users by default; admins can restrict it to Copilot-licensed users (as of December 2026) [4].
> - External content providers, LMS connections and completion reports need a paid Viva Learning or Viva Suite license; Viva Learning lists at $4 per user per month (as of December 2026) [5][6].
> - Measure the CoE with adoption, compliance and cycle time, not with the number of courses published [1].

> **About this unit:** This is unit 10 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm for business and IT leaders, with a final test and a certificate from M365.FM. The previous unit explains [why AI rollouts fail](https://www.m365.fm/learn/course/ai-transformation-leader/why-ai-rollouts-fail/) and what workplace analytics can show. The next unit looks at [AI agents as digital coworkers](https://www.m365.fm/learn/course/ai-transformation-leader/ai-agents-digital-coworkers/).

## What an AI center of excellence is, and what it is not

Microsoft describes an AI CoE as an internal team of experts that drives valuable AI outcomes, prevents fragmented or ungoverned adoption, and gives business and technical advice on AI [1]. That definition is useful, but leaders often read it as "a new department." It isn't one, or at least it shouldn't start as one.

A working AI CoE is closer to a product team whose product is "the organization uses AI well." It does four things:

1. **Decides what to do first.** It runs an intake process and keeps a prioritized backlog of AI ideas [1].
2. **Sets the rules.** It defines standards for governance, security, data quality and compliance [1].
3. **Builds skills.** It runs skill assessments and learning pathways [1].
4. **Proves value.** It measures and reports outcomes to leadership [1].

What it is not:

- **Not the help desk.** The CoE designs support; the service desk runs it.
- **Not the only team allowed to build.** Once rules are in place, business teams build their own agents inside guardrails.
- **Not a training department.** It decides what people must learn and keeps that content correct. Delivery can sit with HR or learning teams.

Microsoft's guidance is pragmatic about structure. If you already have a cloud center of excellence, add AI practices to it. Create a standalone AI team only if current teams can't support AI adoption or critical risks exist [1].

## AI center of excellence models: centralized first, advisory later

Microsoft recommends starting centralized for control and consistency, then moving to an advisory model as adoption matures [1]. In the advisory model, the CoE sets guardrails and policy, while product, platform and enabling teams own delivery [1].

How do you know it's time to switch? Microsoft names three signs: approval delays, knowledge bottlenecks and recurring friction over priorities [1]. The switch only works once AI governance is built into platform operations [1]. In Microsoft 365 terms, that means agent approval, sharing limits and data protection run as normal admin processes, not as CoE favors.

| Phase | Typical timing | CoE role | Business teams |
|---|---|---|---|
| Centralized | first 6 to 12 months | approves use cases, builds the first agents, writes all guidance | pilot users, give feedback |
| Hybrid | as the backlog grows | sets standards, reviews higher-risk cases, trains makers | build low-risk agents themselves |
| Advisory | once governance is routine | policy, guardrails, measurement, community | own delivery within guardrails |

The timings are our recommendation, not Microsoft's. Use the three warning signs, not the calendar, to decide.

## Who belongs in the AI CoE

Microsoft names three building blocks: executive sponsors who provide budget and authority, ideally as a steering committee with monthly reviews; one AI CoE leader as the single accountable contact; and a multidisciplinary team of business and technical experts [1]. Microsoft's own list of technical roles leans toward data science and model operations [1]. For a Microsoft 365 Copilot and agent program, the mix looks different.

| Role | Main job in a Microsoft 365 AI CoE | Typical home |
|---|---|---|
| Executive sponsor | budget, priorities, removes blockers, shows AI use in public | business leadership |
| AI CoE lead | backlog, standards, reporting, one point of contact | IT or digital office |
| Business use case owners | define tasks and success metrics per department | each business unit |
| Microsoft 365 platform lead | Copilot settings, agent approval, Copilot Studio and Power Platform environments, licensing | IT |
| Security and compliance lead | data protection, sensitivity labels, incident rules | security |
| Data and knowledge lead | information architecture, SharePoint hygiene, knowledge sources | IT or knowledge management |
| Learning center owner | the governed learning center, content freshness, Viva Learning setup | HR, learning or IT |
| Champions lead | champions network, office hours, community | business or IT |
| HR and works council liaison | analytics agreement, role changes, communication | HR |

In a mid-sized company, one person often holds two or three roles. That's fine. What matters is that each row has a name.

Two roles are often forgotten:

- **The learning center owner.** Without one, content goes stale within months because Copilot and agent features change every month.
- **The HR and works council liaison.** The previous unit showed that analytics without trust kill adoption. This person makes sure measurement and role changes are agreed before they launch.

## The CoE's core processes

A CoE that only holds meetings doesn't last. These five processes give it real work.

### 1. Intake and prioritization

Microsoft recommends an intake and prioritization workflow with a prioritized backlog [1]. Microsoft's own internal CoE runs an idea pipeline open to all employees and ranks ideas by business value and implementation effort [3].

A simple intake form needs six fields: the task, the people who do it, how often, the current time or error rate, the data involved, and the sensitivity of that data. Score each idea on value and effort and do high-value, low-effort ideas first [3]. The unit on [personas and use cases](https://www.m365.fm/learn/course/ai-transformation-leader/ai-personas-use-cases/) shows how to describe tasks well.

### 2. Standards and reusable assets

The CoE writes the standards others follow: which tools are approved, which data may be used where, when an agent needs review. It also builds reusable assets such as compliance checklists and templates [1]. The governance side of agents is covered in the units on [agent sprawl](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/) and the [AI governance framework](https://www.m365.fm/learn/course/ai-transformation-leader/ai-governance-framework/).

### 3. Pilots

The CoE leads pilots and prioritizes them by impact and feasibility [1]. Every pilot needs an end date, a business metric and a decision rule: scale, fix or stop. The previous unit's diagnostic table is a good pilot review template.

### 4. Skills

Microsoft's training module asks the CoE to assess skills, data readiness and adoption maturity, and to turn the gaps into a learning roadmap [2]. The next sections cover how.

### 5. Measurement

Track adoption and business impact, define KPIs such as adoption rates, compliance levels and project cycle times, and report regularly to leadership [1].

## The governed learning center: the CoE's front door

The three videos in this unit focus on one product of the CoE: a governed learning center. Their argument is simple. Copilot changes almost weekly, slides stay the same, so static training is out of date almost as soon as it ships. People then fill the gap with their own decks, wiki pages and Teams posts: shadow training. Some of it is wrong. Some of it describes features that no longer exist.

A governed learning center fixes this by treating training as a service. "Governed" means three things:

1. **Every page has an owner and a review date.** Stale content is flagged or removed.
2. **There is one official home.** One discovery rule says where official Copilot and agent guidance lives. Other copies get archived or link back.
3. **Content is tied to policy.** Approved tools, data boundaries and agent rules are shown where people learn, not hidden in a policy library.

The technical build in the videos uses a SharePoint hub site, SharePoint Framework web parts and PnP Modern Search, surfaced in Teams. One correction: the videos call the Teams entry point Viva Connections. Microsoft now calls it the SharePoint app in Teams, formerly Viva Connections [7]. Users with Microsoft 365 E, F or A licenses can create and use one such experience; two or more need Viva Suite or Viva Communications and Communities licenses for every user in the tenant (as of December 2026) [7].

The step-by-step SharePoint build, structure and freshness rules are in the [Copilot rollout plan and learning center article](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-rollout-learning-center/). This unit stays at the leadership level: what the learning center must contain, who owns it and how it fits the CoE.

### What a leader should require in the learning center

| Section | Content | Owner |
|---|---|---|
| Start here | what AI tools are approved, what they are for, how to get a license | CoE lead |
| Rules | data boundaries, what not to paste, how to report a problem, the analytics explainer | security and HR liaison |
| Role paths | short learning paths per persona, linked to Viva Learning | learning center owner |
| Prompt library | tested prompts per task, with the date last checked | champions lead |
| Agent directory | approved agents, owner, purpose, data used, how to request a new one | platform lead |
| Ideas and intake | the intake form and the current backlog status | CoE lead |
| What changed | monthly changes to Copilot and agents, with impact on your organization | platform lead |

The analytics explainer from the [previous unit](https://www.m365.fm/learn/course/ai-transformation-leader/why-ai-rollouts-fail/) belongs in the rules section. People look for it where they learn.

### Service levels for content

The videos recommend owners and service levels for content. A practical starting point (our recommendation):

- Pages on features: reviewed every 90 days or within two weeks of a relevant Microsoft change.
- Prompt library entries: tested every quarter; untested entries get a "not verified" badge.
- Agent directory: owner confirms each agent every 6 months, or the agent is flagged for retirement.
- Rules pages: reviewed whenever a policy changes, at least once a year.

## Viva Learning: where formal training lives

The third video presents Viva Learning as a learning hub in Teams that pulls content from several sources into one catalog. For a CoE, it is the place where structured courses and paths live, while the SharePoint learning center holds organization-specific guidance. The two should link to each other.

### Content sources and licensing

Microsoft Learn lists these sources and requirements (as of December 2026) [5]:

| Source | On by default | What you need |
|---|---|---|
| Microsoft Learn | yes | nothing extra |
| Microsoft 365 Training | yes | nothing extra |
| LinkedIn Learning, selected free courses | yes | nothing extra |
| LinkedIn Learning, full catalog | no | LinkedIn Learning Enterprise subscription; no Viva license needed |
| SharePoint | no | Viva Learning or Viva Suite license, per this page |
| Third-party LMS and content providers | no | Viva Learning or Viva Suite license plus the provider's subscription |

There is a conflict worth knowing. The Microsoft Learn page on content sources says SharePoint as a source needs a Viva Learning or Viva Suite license [5], but the page carries a last-updated date of November 2024. Microsoft's current Viva Learning product page lists content connections to SharePoint, Microsoft Learn, Microsoft 365 courses and some LinkedIn Learning courses as included with Microsoft 365 [6]. Check in your tenant before you plan the budget. The video's description of SharePoint folders as a source works either way, but the licensing differs.

The product page lists Viva Learning at $4 per user per month and Viva Suite at $12, both paid yearly (as of December 2026) [6]. According to that page, the paid version adds external content and LMS connections, assignment syncing from an LMS, metrics tracking and reports, discovery across Microsoft 365, and learning paths and academies [6].

### Recommendations, assignments and tracking

The video says managers can assign courses and track completion in Teams. Be careful with that promise. Microsoft Learn says users can recommend content to each other, and that tracking (due dates and progress) is turned on by default [5]. Assignments synced from an LMS, completion reports and custom learning paths are paid features [6]. If your leaders expect completion dashboards, budget for the paid license or use your existing LMS.

### Admin setup in five steps

1. **Assign the Knowledge Administrator role.** Microsoft 365 admin center > Roles > Role assignments > Microsoft Entra ID tab > Knowledge Administrator > Assigned admins. A Global Administrator must do this [5].
2. **Make the app available.** Viva Learning availability is managed in the Teams admin center [5].
3. **Configure providers.** In Viva Learning, Admin tab > Manage Providers > Add Provider [5].
4. **Check tracking.** Microsoft 365 admin center > Settings > Org settings > Services > Viva Learning [5].
5. **Pin the app** for the pilot groups and link it from the learning center's "Role paths" section.

Microsoft suggests the knowledge admin should be moderately technical, ideally with SharePoint admin rights, and familiar with the learning or employee experience side of the organization [5]. That describes the learning center owner role above.

## Copilot Academy: free structured Copilot training

Copilot Academy is Microsoft's structured Copilot curriculum inside Viva Learning. As of December 2026 [4]:

- **Access:** all Microsoft 365 users can open it by default. Knowledge admins can restrict it to Copilot-licensed users under Admin tab > Manage academies > Manage Permission.
- **License plans:** users need the Viva Learning Seeded plan, which is included with Microsoft 365, Business and Office 365 products, or the full Viva Learning plan.
- **Languages:** eight languages, including English, German, French and Spanish, with fallback for others.
- **Notifications:** monthly personalized Teams notifications go only to Copilot-licensed users. Admins can switch them off tenant-wide in the Viva Learning admin portal.
- **Providers:** users need access to the AI and Copilot Resources, Microsoft 365 Training and Microsoft Learn providers.
- **Customizing:** admins can duplicate Copilot Academy and replace Microsoft's paths with their own, then publish it to everyone or a group. Duplicating requires a Viva Suite or Viva Learning license.

**Leader decision:** keep access open to everyone or restrict it to licensed users? Our recommendation is to keep it open. People with only free Copilot Chat benefit from learning good habits before they get a license, and the CoE gets a pool of trained candidates for the next rollout wave.

## Role-based learning paths

Microsoft's training module lists the audiences an AI CoE should skill, each with a different focus [2]. Here is how that maps to a Microsoft 365 organization:

| Audience | Focus [2] | In Microsoft 365 terms |
|---|---|---|
| Leaders and business sponsors | strategy, responsible AI, value measurement, change, use case choice | this course; leader demo sessions |
| Low-code makers | Power Platform, Copilot Studio agents and workflows, Copilot extensibility | agent building paths, maker community |
| Developers | building and governing AI apps and agents with Microsoft Foundry | pro-code paths, architecture reviews |
| Data professionals | data quality, governance, analytics, retrieval-augmented generation | knowledge source preparation |
| IT and operations | AI-ready tenants, identity, licensing, monitoring, cost | Copilot and agent admin paths |
| Security, risk and compliance | securing AI, protecting data, monitoring, governance | Purview and agent governance paths |

For most employees, add one more audience: **everyday users by persona** (sales, finance, HR, service). They need short paths of 30 to 60 minutes tied to their three to five named tasks, not a general Copilot course.

Formal courses are only part of it. Microsoft's module recommends short workshops, guided labs, hackathons, scenario exercises on real business problems, a champions network with office hours, peer-learning circles, and sharing of reusable prompts and lessons learned [2]. The skill side, including where AI slows teams down, is covered in the unit on [upskilling and hidden costs](https://www.m365.fm/learn/course/ai-transformation-leader/ai-upskilling-hidden-costs/).

## How Microsoft runs its own AI CoE

Microsoft's internal IT organization runs an AI CoE with four workstreams [3]:

- **Strategy:** sets AI goals with product teams and runs an idea pipeline for all employees, ranked by value and effort.
- **Architecture:** infrastructure, data readiness, security and governance, plus sandboxes for testing.
- **Roadmap:** implementation planning with a focus on employee experience and accessibility.
- **Culture:** responsible AI, an internal data and AI curriculum, and listening systems for feedback.

Its lessons include rethinking processes rather than bolting AI onto them, getting executive sponsorship, starting with high-value low-effort ideas, setting clear guardrails and investing in continuous learning [3]. The article is from 2023 with later updates, so treat specific details as background, not a current blueprint.

## KPIs for the AI CoE and its learning center

Microsoft suggests adoption rates, compliance levels and project cycle times as CoE KPIs [1]. Add learning center measures from the videos. The targets in the last rows are the videos' goals, not benchmarks.

| KPI | Source | Why it matters |
|---|---|---|
| Returning Copilot users per group | Copilot Dashboard [8] | adoption, not just activation |
| Use cases with a business metric | CoE backlog | value, not activity |
| Intake to decision time | CoE backlog | speed of the CoE itself |
| Agents with an owner and review date | agent directory | compliance |
| Copilot and AI tickets per 100 users | service desk | whether self-help works; video goal: 30 to 40% deflection |
| Answers found in three clicks | learning center search reports | findability; video goal: 70% |
| Stale content rate | learning center owner | freshness; video goal: under 10% |
| Copilot Academy completions | Viva Learning (reports need a paid license) [6] | skill coverage |

Report these monthly to the steering committee [1]. Keep the analytics rules from the previous unit: group level only, no individual rankings.

## Worked example: a 3,000-person company sets up its AI CoE (illustrative)

The figures below are invented to show the method.

A logistics company with 3,000 employees has 600 Copilot licenses and a growing number of homemade agents. Training so far: two webinars and a PDF.

**Month 1: set up.** The COO becomes sponsor, with a monthly steering meeting. The head of the digital office becomes CoE lead. Nine roles from the table above are filled by six people. The existing cloud CoE adds AI to its charter instead of creating a new team [1].

**Month 2: front door.** The learning center owner (from HR learning) builds the learning center with the seven sections above. Copilot Academy stays open to all users [4]. The company already has LinkedIn Learning Enterprise, so the full catalog is connected without a Viva license [5]. The team decides against the paid Viva Learning license for now and uses the existing LMS for compliance tracking.

**Month 3: intake.** An intake form collects 46 ideas in four weeks. The CoE scores them on value and effort. Twelve are approved as pilots, each with an owner, a business metric and an end date.

**Month 6: review.** Copilot-related tickets per 100 users drop from 9 to 5. The stale content rate is 7%. Three pilots scale, five continue, four stop. Intake to decision takes 3 weeks, which the steering committee considers too slow. Two business units now build their own low-risk agents with CoE templates: the move toward the hybrid model has started [1].

**What made the difference:** the learning center had owners and dates from day one, and the CoE measured business outcomes per use case instead of course completions.

## Common mistakes when setting up an AI CoE

- **Making it a committee without a backlog.** If the CoE has no intake and no decisions, it becomes a discussion group.
- **Staffing it only with IT.** Business use case owners decide value. Without them, the CoE optimizes technology nobody asked for.
- **Treating training as an event.** A launch webinar is not a learning program. Content needs owners and review dates.
- **Allowing parallel "official" guides.** Without one discovery rule, shadow training returns within months.
- **Promising completion dashboards without the license.** Reports and LMS assignment sync are paid Viva Learning features [6].
- **Keeping the CoE centralized forever.** Approval delays and bottlenecks are signals to move toward the advisory model [1].
- **Measuring courses, not outcomes.** "We published 40 modules" says nothing about better work.

## Limits and licensing as of December 2026

| Item | Status as of December 2026 |
|---|---|
| Copilot Academy | all Microsoft 365 users by default with the Seeded plan; can be restricted to Copilot-licensed users; duplicating needs Viva Learning or Viva Suite [4] |
| Viva Learning paid features | external providers, LMS connections and assignment sync, tracking reports, learning paths and academies [6] |
| Viva Learning price | $4 per user per month standalone; Viva Suite $12, paid yearly [6] |
| SharePoint as a Viva Learning source | license requirement differs between Microsoft Learn [5] and the product page [6]; verify in your tenant |
| LinkedIn Learning full catalog | LinkedIn Learning Enterprise subscription, no Viva license needed [5] |
| SharePoint app in Teams (formerly Viva Connections) | one experience included with E, F or A licenses; more need Viva Suite or Viva Communications and Communities for all users [7] |
| Copilot Dashboard for CoE reporting | no paid Viva Insights license needed for viewers; more features from 50 licenses [8] |

## FAQ

### What is an AI center of excellence?

A cross-functional team that sets AI strategy and standards, prioritizes use cases, builds skills and measures results. Microsoft describes it as a team that prevents fragmented or ungoverned AI adoption [1].

### Who should be in an AI CoE?

An executive sponsor with budget, one accountable CoE lead, and a mixed team of business and technical people [1]. For Microsoft 365, include use case owners, a platform lead, security, a data and knowledge lead, a learning center owner, a champions lead and an HR or works council liaison.

### Do we need a separate AI CoE if we already have a cloud CoE?

Usually not. Microsoft recommends adding AI practices to an existing cloud center of excellence and creating a standalone team only if current teams can't support AI adoption or critical risks exist [1].

### Is Copilot Academy free?

As of December 2026, Copilot Academy is available to all Microsoft 365 users through the Viva Learning Seeded plan included with Microsoft 365, Business and Office 365 products. Customizing it by duplicating needs a Viva Learning or Viva Suite license [4].

### Do I need a Viva Learning license?

Not for Microsoft Learn, Microsoft 365 Training, free LinkedIn Learning courses or Copilot Academy [4][5]. You need it for external content providers, LMS connections, tracking reports and custom learning paths [5][6]. Check the SharePoint source in your tenant, because Microsoft's pages differ [5][6].

### How do we stop shadow training on Copilot?

Set one discovery rule: official Copilot and agent guidance lives in the learning center, every page has an owner and a review date, and other copies are archived or link back.

### How do we measure an AI CoE?

Use adoption rates, compliance levels and cycle times [1], plus business metrics per use case and learning center measures such as ticket deflection and stale content rate.

## Conclusion and next steps

An AI center of excellence works when it is small, has a backlog and owns one visible service: a governed learning center that people actually use. Start centralized, fill the roles with names, run intake and pilots with business metrics, and use Viva Learning and Copilot Academy for structured training while the learning center holds your own rules, prompts and agent directory. Move toward an advisory model when the CoE becomes the bottleneck.

Next steps:

1. Name the sponsor and the CoE lead, and fill the role table with names this month.
2. Publish an intake form and a first scored backlog.
3. Appoint a learning center owner and set review dates for every page.
4. Decide Copilot Academy access and check your Viva Learning licensing, including the SharePoint source.
5. Continue with the next unit, [AI agents as digital coworkers](https://www.m365.fm/learn/course/ai-transformation-leader/ai-agents-digital-coworkers/), and later [leading the coworker transition](https://www.m365.fm/learn/course/ai-transformation-leader/ai-change-management/).

For more background, listen to the episodes [Microsoft AI Center of Excellence](https://www.m365.fm/show/episodes/microsoft-ai-center-of-excellence/) and [Microsoft Viva Learning simply explained](https://www.m365.fm/show/episodes/microsoft-viva-learning-simply-explained/), or read about [Viva Learning](https://www.m365.fm/entity/viva-learning/). All units are on the [AI Transformation Leader course page](https://www.m365.fm/learn/course/ai-transformation-leader/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Establish an AI Center of Excellence (last updated April 10, 2026). Microsoft Learn, Cloud Adoption Framework. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/ai/center-of-excellence (S)
2. Skilling your organization. Microsoft Learn training module "Introduction to the AI Center of Excellence". https://learn.microsoft.com/en-us/training/modules/intro-ai-center-excellence/5-skilling-your-organization (S)
3. The AI revolution: how Microsoft Digital (IT) is responding with an AI Center of Excellence (2023, updated later). Microsoft Inside Track. https://www.microsoft.com/insidetrack/blog/the-ai-revolution-how-microsoft-is-responding-with-an-ai-center-of-excellence (S)
4. Microsoft Copilot Academy (last updated November 2, 2026). Microsoft Learn (Viva Learning). https://learn.microsoft.com/en-us/viva/learning/academy-copilot (S)
5. Manage content sources for Viva Learning (last updated November 25, 2024). Microsoft Learn. https://learn.microsoft.com/viva/learning/content-sources-365-admin-center (S)
6. Microsoft Viva Learning (product and pricing page). Microsoft. https://www.microsoft.com/microsoft-viva/learning?rtc=1 (S)
7. Overview of the SharePoint app in Teams, formerly Viva Connections (last updated September 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/viva/connections/viva-connections-overview (S)
8. Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers (updated November 25, 2026). Microsoft Learn (Viva Insights). https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard (S)

# Editorial notes

- Course: AI Transformation Leader (`ai-transformation-leader`), unit 10 "A governed learning center". Videos: judxzhunRio and rec7hLyITmU (governed learning center on SharePoint hub, SPFx, PnP Modern Search, Viva Connections; Viva Connections flagged as SharePoint app in Teams [7]; KPI targets 30 to 40% deflection, 70% in three clicks, under 10% stale content labeled as the videos' goals), xHYwbaoM-jM (Viva Learning sources, manager assignment and tracking; licensing caveats added from [5][6]).
- No pre-written source article for this course; researched on Microsoft Learn and with the English video summaries.
- Boundary: the SharePoint build, four-area structure and freshness rules of the learning center are in the live article copilot-rollout-learning-center (linked, not repeated). Upskilling is unit 4, change management unit 12, agent governance units 13 and 16.
- Our recommendations, worded as such: phase timings, role table for Microsoft 365, learning center sections, content service levels, keeping Copilot Academy open, worked example (fictional).
- Volatile: Copilot Academy access and languages [4], Viva Learning prices and feature split [6], SharePoint source licensing conflict [5][6], SharePoint app in Teams licensing [7].
- Exam codes in [2] (retirement dates) deliberately not mentioned.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summaries (data/video_seo/en.json.gz) and Microsoft pages opened today.
- Verified today: CoE definition, roles, responsibilities, centralized to advisory, three warning signs, KPIs, integrate into existing cloud CoE [1]; audiences and non-formal approaches [2]; four pillars and lessons [3]; Copilot Academy access, Seeded plan, eight languages, notifications, duplication license, admin path [4]; content source table, Knowledge Admin path, providers path, tracking setting, knowledge admin profile [5]; $4 and $12 prices, included vs paid split [6]; SharePoint app in Teams name and licensing [7]; dashboard licensing [8].
- Internal links checked in repo data: course page (3x), units 4, 5, 9 (previous), 11 (next), 12, 13, 16; live article copilot-rollout-learning-center; episodes microsoft-ai-center-of-excellence and microsoft-viva-learning-simply-explained (data/show_notes/en.json); entities viva-learning, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4319.
- No exam codes, no em dashes, no YouTube links.
- Open: SharePoint as a Viva Learning content source: Microsoft Learn [5] (dated November 2024) says it needs a paid license, the product page [6] lists it as included. Flagged in the text; re-check in a tenant.

### Round A: fact check 2026-12-04

- Re-opened today: Viva Learning product page [6]: $4.00 and $12.00 per user per month, paid yearly; included SharePoint content connections; paid features (external sources and LMS, assignment sync, reports, discovery, learning paths and academies): confirmed. Copilot Academy [4] (updated November 2, 2026): default access for all users, restrict path, Seeded plan, eight languages, notifications for Copilot-licensed users only, required providers, duplication license: confirmed. SharePoint app in Teams [7]: name and one-experience licensing: confirmed.
- No corrections required. The SharePoint source conflict between [5] (November 2024) and [6] remains and stays flagged in the text; [6] is the newer page.
- Not re-opened (fetch budget): [1], [2], [3], [5], [8] ([8] verified the same day for unit 9).

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer defines an AI CoE and the start model before the first H2; no change.
- SEO: meta title 55, description 147 characters; keyword added to an H2 ("AI center of excellence models"); FAQ 7; course page 2x; prev (unit 9) and next (unit 11) links correct.
- Expert: platform lead role now includes Copilot Studio and Power Platform environments, since agent makers work there. SharePoint as a Viva Learning source stays flagged ([5] vs [6]).
- Word count updated: 4331.
