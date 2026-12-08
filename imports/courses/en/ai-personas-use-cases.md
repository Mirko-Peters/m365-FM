# SEO metadata

| Field | Value |
|---|---|
| Meta title | How to Prioritize AI Use Cases: Personas First (46 characters) |
| Meta description | Pick AI use cases that people keep using: build personas, score value, frequency and feasibility, and test it on a sales team with Copilot. (139 characters) |
| Slug | https://www.m365.fm/learn/course/ai-transformation-leader/ai-personas-use-cases/ |
| Main keyword | how to prioritize AI use cases |
| Search intent | Practical and strategic: "We have many AI ideas and a limited budget. How do we decide which Copilot or agent use cases to fund first, and for whom?" Audience: business and IT leaders, AI program leads, sales and operations heads |
| Secondary keywords | AI personas, Copilot use cases by role, AI use case prioritization matrix, impact effort matrix AI, Copilot Studio agent use case, Copilot in Dynamics 365 Sales, Sales agent Microsoft 365 Copilot, AI use case scoring |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4587 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "how to identify and prioritize AI use cases by persona Copilot" and "how to prioritize AI use cases". The top results are a Microsoft Learn training module, consulting offers on the Microsoft Marketplace, vendor guides (OpenAI, BDO) and short opinion pieces.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn module "Identify and prioritize high-impact AI agent use cases" (updated October 2026) | structured: research, define needs and KPIs, find quick wins | generic; no persona method; no worked example from a business function |
| Copilot Studio guidance "Define value before you build your agent" (updated October 2026) | impact and effort definitions, quadrant, baseline rules, stakeholder personas | written for agent builders; does not cover when standard Copilot or a prebuilt agent is enough |
| OpenAI "Identifying and scaling AI use cases" | good idea-generation prompts | vendor-specific; no Microsoft 365 or CRM context; no data-readiness test |
| Consulting pages (Marketplace offers, BDO) | workshop formats | sales pages, no method you can apply yourself |

**Gaps this article fills:** none of the ranking pages starts from a written persona and ends with a funded shortlist. This article gives a persona card, a scoring sheet for value, frequency, feasibility and data readiness, a rule for choosing between standard Copilot, a prebuilt agent and a custom Copilot Studio agent, and a full sales example that uses what Copilot in Dynamics 365 Sales and the Sales agent really do as of December 2026, including the data limits of lead scoring. ROI measurement is left to unit 3, data integration to unit 6.

---

# How to Prioritize AI Use Cases: Start With Personas, Not Products

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Prioritize AI use cases by starting with a few named personas and the tasks that cost them the most time, not with the tools you already bought. Score each task on value, frequency, feasibility and data readiness, then fund three to five quick wins first. Microsoft's own agent guidance uses the same logic: high impact and low effort first, one or two bigger bets only after a quick win has a baseline [1]. Check whether standard Copilot or a prebuilt agent already covers the task before anyone builds a custom agent [3].

> **Key takeaways**
> - A use case without a persona is a feature demo. Write down who does the work, what they are measured on and where they work.
> - Score each candidate on value, frequency, feasibility and data readiness. A frequent, boring task usually beats a rare, impressive one.
> - Microsoft defines impact as projected annual value at target adoption, and effort as build cost plus change burden in weeks and person-hours [1].
> - Look for out-of-the-box options first: Microsoft 365 Copilot, prebuilt agents such as the Sales agent, then a Copilot Studio agent [3][7].
> - In sales, AI output is only as good as the CRM data. Predictive lead scoring in Dynamics 365 Sales needs at least 40 qualified and 40 disqualified closed leads to train [8].
> - Fund a short list, measure it against a baseline, and retire what does not get used.

> **About this unit:** This is unit 5 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit shows how to pick AI use cases from real people and tasks, with sales as the worked example. The previous unit covers [upskilling and the hidden costs of AI](https://www.m365.fm/learn/course/ai-transformation-leader/ai-upskilling-hidden-costs/). The next unit looks at [AI across CRM, ERP and data](https://www.m365.fm/learn/course/ai-transformation-leader/ai-crm-erp-data-strategy/).

## Why use case selection fails without personas

Most AI programs do not fail because the model is weak. They fail because nobody decided whose work should change. A license rollout gives everyone the same tool and hopes each person finds a use. Many try it on email, find nothing that saves real time, and stop.

The first video of this unit describes this pattern in a sales team. Leadership hands out a generic assistant that rewrites emails and summarizes meetings. It looks good in a demo. Then a seller asks about a pricing exception or whether a customer falls under a specific compliance rule, and the assistant has no answer, because nobody connected it to price lists, CRM data or the sales playbook. Trust drops, and once people stop trusting the answers, they stop asking. The video also claims that studies show projects without role-specific tailoring are used far less six months after launch. It names no study, so treat that as the speaker's experience, not as a statistic.

The lesson is simple. A use case is not "summarize emails". A use case is "an account executive in the mid-market team prepares for a renewal call in 10 minutes instead of 45, using account history, open cases and last quarter's invoices". The second sentence has a person, a task, a measure and a data need. That is what you can prioritize and fund.

Microsoft's own internal program went the same way. Microsoft Digital first gave many employees access to Copilot and let them explore. It then moved to priority roles and built role-specific "hero scenarios" with focus groups of 10 to 20 active users, three scenarios per role, each with six steps and six prompts [4]. Sales, HR and finance were the first roles after the general information worker [4]. The point for leaders is not the exact format. It is that broad access created interest, and role focus created use.

## Two kinds of personas you need

The word "persona" means two different things in AI projects. You need both.

### Work personas: whose work changes

A work persona describes the people who will use the AI in their daily work. The first video of this unit suggests three parts: role, responsibilities and environment. That is a good minimum. A useful persona card for leaders adds a few fields:

| Field | What to write | Example: mid-market account executive |
|---|---|---|
| Role and team | job title, team, number of people | 35 account executives in the mid-market team |
| Measured on | the KPIs this person is paid or judged on | new bookings, renewal rate, pipeline coverage |
| Top recurring tasks | 5 to 8 tasks with rough hours per week | call prep, follow-up emails, CRM updates, quotes |
| Pain points | where time goes or errors happen | searching for account history in three systems |
| Environment | apps, devices, where they work | Outlook, Teams, Dynamics 365 Sales, often on mobile |
| Data they need | systems and documents behind the tasks | CRM records, price list, contract terms, invoices |
| Constraints | rules, approvals, regulated content | discounts above 15% need approval |
| Attitude to AI | early adopter, skeptic, overloaded | mixed: top sellers skeptical, new hires keen |

Write the card with people from the role, not about them. A 60-minute session with four or five people from the team is usually enough for a first version. Ask them to walk through last week, not an ideal week.

Limit yourself to three to five work personas in the first round. Each persona needs its own scenarios, training and measurement. Ten personas at once spreads the program too thin.

### Stakeholder personas: who decides, runs and governs

The second kind of persona is about the project, not the work. Microsoft's Copilot Studio guidance names four: the sponsor who funds and champions the agent, the operator who runs it day to day, the end user who interacts with it, and the governor who oversees risk, compliance and policy [1]. Each has a different KPI, and Microsoft's advice is to settle conflicts between those KPIs now rather than at launch [1].

A common conflict: the sales director (sponsor) wants more proposals per week, the sales operations lead (operator) wants fewer CRM data fixes, and the compliance officer (governor) wants no AI-written text in regulated contract clauses. All three are reasonable. If you do not resolve them before the build, the project stalls in review.

## Finding candidate use cases

With the personas written, collect candidates. Three sources work well.

**1. The persona cards themselves.** Every recurring task with a pain point is a candidate. Ask: what part of this task is reading, searching, summarizing, drafting or checking? Those are the parts where current AI tools help most.

**2. Microsoft's scenario library.** The Microsoft Scenario Library on the adoption site lets you browse AI scenarios by function, including Sales, Finance, Human Resources, Customer Service, Marketing, Operations, Legal and IT, and by industry [5]. It offers scenario kits, scenario guides and day-in-the-life guides as downloads [5]. Use it to fill gaps in your list, not as the list. A scenario that fits a generic seller may not fit your sellers.

**3. A structured research step.** Microsoft's training module on AI agent use cases follows a similar path: research existing use cases, identify business needs and define use cases with KPIs, then find the quick wins [9]. The module frames prioritization around reducing overhead, streamlining resource allocation and improving scalability [9].

Write each candidate in one sentence with four parts: persona, task, expected change and data needed. If you cannot fill all four, the candidate is not ready to score.

## Scoring use cases: value, frequency, feasibility and data readiness

The first video of this unit scores use cases on value, frequency and feasibility. Microsoft's guidance uses impact and effort [1]. Both work. This course combines them into four questions, because in practice data readiness is where most AI use cases break.

### Value

Value is what changes when the task gets better: hours saved, errors avoided, revenue protected, faster response to customers. Microsoft defines impact as "the projected annual value the agent returns once it reaches target adoption" and builds it from four inputs: the volume of work touched, the share the AI can resolve or speed up, the unit value per completed task, and an attribution discount when the AI is one of several contributors [1].

That attribution discount matters. If a seller closes a deal after using an AI summary, the summary did not close the deal. Count only the part you can defend.

### Frequency

Frequency is how often the task happens and for how many people. A task that 35 people do daily beats a task that two people do monthly, even if the second one is more interesting. Frequency also drives habit. People keep using AI for tasks they repeat often enough to remember the prompt or the agent.

### Feasibility

Feasibility is effort. Microsoft defines effort as "the total build cost plus the change burden, measured in engineering weeks and person-hours rather than dollars" [1]. Its inputs are integration complexity, the depth of the knowledge content, the orchestration pattern, and the size of the enablement program [1]. The knowledge part is easy to underestimate. The first video stresses that grounding in your own price lists, playbooks and records is what turns a chatbot into a trusted assistant, and that content needs an owner who keeps it current. Low effort means it can be built, tested and deployed within about a quarter, with no new integrations and training in one cycle. High effort means more than a quarter, a new connector or data pipeline, or several functions involved [1].

### Data readiness

Data readiness is the question many scoring sheets skip. Does the data the task needs exist, is it current, and can the AI reach it with the user's permissions? Copilot in Dynamics 365 Sales, for example, only uses records and files the signed-in user can access [6]. If half the account history sits in a shared mailbox and a spreadsheet, the AI cannot use it, however good the model is.

### A simple scoring sheet

Score each candidate from 1 to 5 on each dimension, then sort.

| Dimension | 1 | 3 | 5 |
|---|---|---|---|
| Value | narrow, would not be missed | clear time saving for one team | moves a named business KPI |
| Frequency | a few times a year | weekly for a team | daily for many people |
| Feasibility | new integrations, more than a quarter | some configuration, one quarter | works with existing tools and data |
| Data readiness | data missing or scattered | data exists, quality uneven | data clean, current, reachable with user permissions |

Do not add the scores blindly. Use them to sort candidates into Microsoft's four quadrants [1]:

| Quadrant | What to do | How to fund |
|---|---|---|
| Quick wins (high impact, low effort) | build first, three to five in parallel so measurement has data within two quarters | operating budget |
| Strategic investments (high impact, high effort) | one or two at a time, after at least one quick win reaches its baseline | dedicated program funding |
| Nice to have (low impact, low effort) | leave to citizen makers or an internal agent store | no central funding |
| Reconsider (low impact, high effort) | do not fund now, review in six months | park |

A low data readiness score should move a candidate to "strategic investment" or "reconsider", even if value and frequency are high. Fix the data first, as unit 8 on [data quality and governance](https://www.m365.fm/learn/course/ai-transformation-leader/ai-data-governance/) explains.

## Standard Copilot, a prebuilt agent or a custom agent?

Once a use case is on the shortlist, decide how to deliver it. The first video of this unit asks "do you really need a custom Copilot Studio agent?" and that is the right question. Microsoft's field guide on agents gives the order: first check whether Microsoft offers the capability out of the box in Microsoft 365 Copilot or as a prebuilt agent; if nothing fits, build or customize [3]. Prebuilt agents take the least effort, Copilot Studio templates need moderate customization, and a custom build fits tailored needs but takes the most effort [3].

| Option | When it fits | Example in sales |
|---|---|---|
| Standard Microsoft 365 Copilot | the task lives in documents, mail, meetings and chats | summarize a customer meeting in Teams, draft a follow-up mail |
| Copilot inside a business app | the task lives in one business system | summarize an opportunity record in Dynamics 365 Sales |
| Prebuilt agent | a common role task across Microsoft 365 and a business system | the Sales agent in Microsoft 365 Copilot, with CRM data |
| Custom Copilot Studio agent | your own rules, knowledge or process steps | a pricing exception assistant grounded in your price list and approval rules |

The field guide also gives a test for the custom route. Look for a "core unit of work": a discrete, measurable task that contributes directly to business outcomes, scoped neither too broad nor too narrow, and ask whether it can be clearly defined with measurable outcomes and delegated to AI [3]. If you cannot describe the unit of work, you are not ready to build.

The full platform choice between Copilot Studio and Microsoft Foundry is covered in unit 18, [choosing platforms and buying solutions](https://www.m365.fm/learn/course/ai-transformation-leader/ai-platform-selection/).

## The sales example: what AI really does for sellers (December 2026)

Sales is the example in this unit for a reason. Sellers have clear KPIs, many repeated tasks, and their work depends on CRM data that is often incomplete. That makes sales a good test of the persona method.

### What Copilot in Dynamics 365 Sales offers

As of December 2026, Microsoft lists these Copilot capabilities in Dynamics 365 Sales [6]:

- record summaries for leads, opportunities and accounts, also shown in the opportunity summary widget and after lead qualification
- answers to questions about sales records and highlights of recent changes
- answers and content suggestions from documents stored in SharePoint
- meeting preparation with relevant opportunity information
- email assistance that drafts emails and summarizes email conversations
- summaries of recent news about customers and prospects

Copilot only uses records and files that the signed-in user can access [6]. Responses follow the user's interface language, and Microsoft warns that output becomes unpredictable, mixing English with the user's language, when the interface language is not supported [6]. For international sales teams this belongs on the feasibility checklist.

### The Sales agent is now the preferred entry point

Microsoft describes the Sales agent in Microsoft 365 Copilot as the evolution of the Copilot experience for sales teams. It works across Microsoft 365 apps and Dynamics 365 Sales and will become the preferred way to access Copilot help for sellers [6]. The Sales agent combines Microsoft 365 Copilot with seller workflows and uses data from the CRM, Microsoft Graph, Microsoft 365 apps and relevant web sources [7].

As of December 2026, a Microsoft 365 Copilot license is required, the Sales agent is available as part of that license, and the CRM administrator must configure which CRM tables users can reach through it [7]. It works with Dynamics 365 Sales and Salesforce Sales Cloud (Professional edition and above), and it requires a CRM connection [7].

The second video of this unit tests "Copilot in Dynamics 365 Sales". Its feature review still holds in substance, but the entry point has moved. When you plan a sales use case today, start with the Sales agent and add in-app Copilot where sellers work inside the CRM.

### What the second video gets right about limits

The second video reviews three features and reaches a sober verdict:

- **Email drafts** remove the blank-page problem but usually need edits for tone, and they repeat outdated CRM data.
- **Opportunity summaries** capture transactional facts reliably but miss context in complex deals, such as a political shift at the customer.
- **Lead scoring** is only as good as the CRM data behind it.

Microsoft's documentation backs the last point with hard numbers. To configure predictive lead scoring, an organization must have created and closed at least 40 qualified and 40 disqualified leads in the training window, which can range from three months to two years [8]. If the minimum is not met, the Get started button stays disabled [8]. Leads that abandoned the selected business process flow are not used for training [8]. Microsoft also says the app flags a model as not ready to publish when its accuracy (the AUC score) is below a threshold, and that you can still publish it, but it "will perform poorly" [8]. With a Dynamics 365 Sales Enterprise license you can enable predictive lead scoring in quick setup and get 1,500 scored records per month, as of December 2026 [8].

For a leader, this turns into a simple rule. If your sellers do not close and disqualify leads properly in the CRM, lead scoring is not a quick win. It is a data project first.

## Worked example 1: a mid-market sales team (illustrative)

The numbers below are illustrative. They show the method, not a promise.

**Persona:** mid-market account executive, 35 people, measured on new bookings and renewal rate. They spend about 6 hours a week on call preparation and follow-up emails and about 3 hours on CRM updates. Account history is spread across Dynamics 365 Sales, Outlook and a contract folder in SharePoint.

**Stakeholders:** sponsor is the sales director (more renewals), operator is sales operations (cleaner pipeline data), governor is legal (no AI-written contract clauses), end users are the account executives.

**Candidates and scores (1 to 5):**

| Candidate | Value | Frequency | Feasibility | Data readiness | Quadrant |
|---|---|---|---|---|---|
| Renewal call prep summary from CRM, mail and contracts | 4 | 5 | 4 | 4 | quick win |
| Follow-up email drafts after customer meetings | 3 | 5 | 5 | 3 | quick win |
| Predictive lead scoring for inbound leads | 4 | 4 | 3 | 1 | strategic, data first |
| Pricing exception assistant with approval rules | 5 | 3 | 2 | 3 | strategic investment |
| AI-generated contract clauses | 3 | 2 | 2 | 3 | reconsider (governor veto) |

**Decision:**

1. Start renewal call prep and follow-up drafts with the Sales agent and in-app Copilot. No custom build, because the prebuilt options cover the tasks [3][7].
2. Put lead scoring on hold. Sales operations checks whether the last two years contain at least 40 qualified and 40 disqualified closed leads with a consistent process flow [8]. If not, the first project is a lead hygiene rule, not an AI model.
3. Scope the pricing exception assistant as the one strategic investment, a Copilot Studio agent grounded in the price list and approval matrix. It starts only after the two quick wins reach their baseline [1].
4. Drop AI-written contract clauses for now and record the reason.

**Baseline before launch:** median and slow-tail call prep time for 20 sampled calls, number of follow-ups sent within 24 hours, and a short seller survey. Microsoft recommends a baseline from a telemetry system, a ticketing export or an ERP extract, and warns that surveys can supplement it but cannot replace it [1]. How to turn that baseline into an honest return is the topic of unit 3, [Is Copilot worth it?](https://www.m365.fm/learn/course/ai-transformation-leader/copilot-roi-business-case/).

## Worked example 2: a finance operations team (illustrative)

The method is not limited to sales. Microsoft's own role program named finance operations managers as an early role, with contract management as a hero scenario [4]. For a team of 8 analysts measured on close time, three candidates show the range: contract summaries with renewal dates are a quick win with standard Microsoft 365 Copilot on the contract library; month-end variance commentary from ERP figures is strategic, because ERP data must first be reachable for AI (unit 6); automatic approval reminders need no AI at all, a rule-based flow solves them. Not every pain point needs AI. Keep the AI budget for tasks that need language understanding.

## From shortlist to pilot

A scored shortlist is not a plan yet. These steps turn it into one.

1. **Write acceptance criteria per use case.** Microsoft's project guidance recommends user stories with acceptance criteria, for example "When a user asks the agent for remaining leave, it returns correct days from the HR system" [2]. For leaders, the same idea applies: define how you will know a use case works.
2. **Capture the baseline.** Microsoft recommends at least 90 days of operational data where possible, with volume, cycle time as median, P90 and P99, error rate, cost per transaction and a customer signal [1]. "Our handle time is too long" is not a baseline; "8 minutes over 90 days with a P90 of 16 minutes" is [1].
3. **Start with a pilot group.** The first video recommends a phased launch with a pilot group, clear success metrics and internal ambassadors. Microsoft's project guidance makes the same case for a minimal viable agent covering the most critical use cases first, then expanding in short iterations [2].
4. **Guard against scope creep.** Once a pilot works, every team asks for "just one more thing". Keep a backlog and review it weekly, as Microsoft suggests for agent projects [2], but do not add new personas until the first ones are measured.
5. **Set a retirement rule at the start.** Microsoft recommends recording a decommission criterion at build time: an adoption floor, a satisfaction floor, a cost ceiling or a regulatory trigger [1]. A use case you can retire calmly is one you can also scale calmly.
6. **Plan reviews.** Microsoft suggests value reviews at 30, 90 and 365 days [1].

The skills side of the pilot, including where AI makes teams slower at first, is covered in unit 4 on [upskilling and hidden costs](https://www.m365.fm/learn/course/ai-transformation-leader/ai-upskilling-hidden-costs/). How to keep a growing number of agents under control is unit 13, [stopping agent sprawl](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/).

## Common mistakes when prioritizing AI use cases

- **Starting from the tool.** "We bought Copilot, what can we do with it?" leads to demo use cases. Start from persona tasks.
- **Picking the most impressive use case.** Rare, complex tasks look good in a steering meeting. Frequent, boring tasks pay back.
- **Skipping data readiness.** Lead scoring without clean closed leads, or ERP commentary without access to ERP data, fails regardless of the model [8].
- **Ignoring the governor.** Legal and compliance concerns raised late stop projects late. Map stakeholder personas first [1].
- **Building custom when prebuilt exists.** Check Microsoft 365 Copilot and prebuilt agents such as the Sales agent first [3][7].
- **No baseline.** Without a before-state, you cannot show change. A survey alone is not enough [1].
- **No exit rule.** Use cases that nobody uses stay on the budget forever unless you set a retirement criterion [1].

## Limits and licensing as of December 2026

- **Sales agent:** included with a Microsoft 365 Copilot license; needs admin setup of CRM tables; Dynamics 365 Sales or Salesforce Sales Cloud Professional and above [7].
- **Copilot in Dynamics 365 Sales:** uses only data the signed-in user can access; output quality depends on a supported interface language; availability by region and language is published on Microsoft's product availability page [6]. The overview page links to the licensing guide but does not state which license includes each feature, so check the current Dynamics 365 licensing guide before budgeting [6].
- **Predictive lead scoring:** minimum 40 qualified and 40 disqualified closed leads in the training window; Sales Enterprise includes 1,500 scored records per month in quick setup; up to 10 models; retrain automatically every 15 days if selected [8].
- **Custom agents in Copilot Studio:** consumption is billed in Copilot Credits. Microsoft recommends forecasting it with the Copilot Studio agent usage estimator [1].

## FAQ

### How do you prioritize AI use cases?

Write personas for the roles whose work should change, list their recurring tasks, and score each task on value, frequency, feasibility and data readiness. Sort the results into quick wins, strategic investments, nice to have and reconsider [1]. Fund three to five quick wins first and one strategic investment after a quick win reaches its baseline.

### What is an AI persona?

In AI projects, a work persona describes the people who will use the AI: role, KPIs, recurring tasks, pain points, tools and data. Microsoft's agent guidance also uses stakeholder personas: sponsor, operator, end user and governor [1]. You need both.

### Do I need a custom Copilot Studio agent?

Only if standard Microsoft 365 Copilot and prebuilt agents do not cover the task. Microsoft's field guide recommends checking out-of-the-box options first and choosing a custom build only for tailored needs [3].

### What is an impact effort matrix for AI use cases?

A two-by-two grid that sorts candidates by expected value and by build plus change effort. Microsoft's quadrants are quick wins, strategic investments, nice to have and reconsider [1]. Add data readiness as a filter: weak data moves a candidate out of the quick wins.

### Is Copilot in Dynamics 365 Sales worth it for sales teams?

It helps with summaries, email drafts and meeting prep, but output quality depends on CRM data quality [6]. Microsoft now positions the Sales agent in Microsoft 365 Copilot as the preferred entry point for sellers [6][7]. Measure it on one or two seller tasks before you scale.

### Why does predictive lead scoring not work for us?

Usually the data. The model needs at least 40 qualified and 40 disqualified closed leads in the training window, ignores leads that abandoned the selected process flow, and Microsoft warns that a model below the accuracy threshold will perform poorly [8].

## Conclusion and next steps

Prioritizing AI use cases is about work, not AI. Start with a few named personas, write down what they are measured on and where their time goes, and turn that into one-sentence use cases with a person, a task, an expected change and a data need. Score them on value, frequency, feasibility and data readiness, and let Microsoft's impact and effort quadrants decide the order [1]. Check standard Copilot and prebuilt agents before you build [3]. In sales, the Sales agent and Copilot in Dynamics 365 Sales cover common seller tasks, but lead scoring and summaries stand or fall with CRM data [6][7][8].

Next steps:

1. Pick three roles and write persona cards with people from those roles this month.
2. Collect candidates, score them and place them in the four quadrants.
3. Choose three quick wins, capture a baseline and set a retirement rule for each.
4. Read the next unit, [AI across CRM, ERP and data](https://www.m365.fm/learn/course/ai-transformation-leader/ai-crm-erp-data-strategy/), to see how to make business system data reachable for the strategic use cases.

Find all units on the **[AI Transformation Leader course page](https://www.m365.fm/learn/course/ai-transformation-leader/)**. For the products used in the example, see the m365.fm entries on [Dynamics 365 Sales](https://www.m365.fm/entity/dynamics-365-sales/), [Microsoft 365 Copilot for Sales](https://www.m365.fm/entity/microsoft-365-copilot-for-sales/) and [Copilot Studio](https://www.m365.fm/entity/copilot-studio/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Define value before you build your agent (last updated October 20, 2026). Microsoft Learn (Copilot Studio guidance). https://learn.microsoft.com/en-gb/microsoft-copilot-studio/guidance/agent-business-value-define-value (S)
2. Plan projects with iterative, user-focused methods (last updated January 20, 2026). Microsoft Learn (Copilot Studio guidance). https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/project-getting-started (S)
3. Kaleen, A.: Simplifying agents in Copilot: A field guide (August 18, 2025). Microsoft Copilot Blog. https://www.microsoft.com/en-us/copilot/blog/copilot-studio/simplifying-agents-in-copilot-a-field-guide/ (S)
4. Velush, L.: Unlocking the potential of Microsoft 365 Copilot at the role level (June 14, 2024). Microsoft Inside Track. https://microsoft.com/insidetrack/blog/unlocking-the-potential-of-copilot-for-microsoft-365-at-the-role-level (S)
5. Microsoft Scenario Library. Microsoft Adoption. https://adoption.microsoft.com/en-us/scenario-library/ (S)
6. Copilot in Dynamics 365 Sales overview (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/sales/copilot-overview (S)
7. Sales agent in Microsoft 365 Copilot FAQ (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-sales-copilot/sales-m365-copilot-faq (S)
8. Configure predictive lead scoring (last updated August 7, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/sales/configure-predictive-lead-scoring (S)
9. Identify and prioritize high-impact AI agent use cases (training module, updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/training/modules/identify-ai-agent-use-case (S)

# Editorial notes

- Facts to recheck before publishing: Sales agent licensing wording [7]; lead scoring minimums and 1,500 records [8] (page last updated August 2025).
- Worked examples are fictional and labeled as illustrative.
- Video flags: video 1 cites unnamed studies on usage after six months (flagged as opinion) and opens with a conference ad; video 2 tests "Copilot in Dynamics 365 Sales", while Microsoft now positions the Sales agent as the preferred entry point (flagged in the text).

## Review log

### Round 1: draft 2026-12-04

- Written without a pre-written source article, from Microsoft Learn research, the English video summaries and the German transcripts of both videos.
- Opened today: [1] to [9]. The Learn module "phase-one-envision / identify-prioritize-scenarios" redirects to adoption.microsoft.com/copilot and was not used.
- Internal links: course page (3x), unit 4 (previous, 2x), unit 6 (next, 2x), units 3, 8, 13, 18; entities dynamics-365-sales, microsoft-365-copilot-for-sales, copilot-studio, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4561.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-opened and checked: [1] (impact/effort definitions, quadrants, 90-day baseline, P90 example, 30/90/365 reviews, decommission criteria, usage estimator; last updated October 20, 2026), [4] (focus groups, roles, finance scenario), [6] (feature list, access and language rules, Sales agent as preferred entry point; November 20, 2026), [7] (Microsoft 365 Copilot license required, Sales agent part of that license, CRM tables, Salesforce Professional and above; October 8, 2026), [8] (40/40 leads, 3 months to 2 years, 1,500 records, 10 models, 15-day retrain, AUC wording; still dated August 7, 2025).
- Fixed: removed "warns that licensing can change" from the Copilot Studio licensing bullet; [1] does not say this.
- Open: [6] still names no license per feature (writer issue stays; text already says so). [2], [3], [5], [9] not re-opened (WebFetch budget).
- Word count (`wc -w`, H1 to end of conclusion): 4555.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer before the first H2 answers "how to prioritize AI use cases" directly; keyword in H1, intro and H2s. Meta title 46, description 139 characters. Prev (unit 4) and next (unit 6) links correct; course page linked 2x in the article.
- Added FAQ "What is an impact effort matrix for AI use cases?" (now 6 questions). Removed the conference-ad aside (filler). Fixed product name "Sales agent in Microsoft Copilot" to "Microsoft 365 Copilot". Shortened the Sales agent licensing bullet, which repeated the body text.
- Open: none beyond Round A.
- Word count (`wc -w`, H1 to end of conclusion): 4587.
